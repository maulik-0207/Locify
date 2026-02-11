from django.contrib.auth import get_user_model
from rest_framework_simplejwt.tokens import RefreshToken, AccessToken
from rest_framework_simplejwt.exceptions import TokenError
from django.conf import settings


class JWTCookiesAuthentication:

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        access_token = request.COOKIES.get(settings.SIMPLE_JWT["AUTH_ACCESS_COOKIE"])
        refresh_token = request.COOKIES.get(settings.SIMPLE_JWT["AUTH_REFRESH_COOKIE"])
        new_access_token = None
        
        def get_user_from_token(token):
            """Helper function to extract user from token"""
            try:
                user_id = token["user_id"]
                return get_user_model().objects.filter(id=user_id).first()
            except Exception as e:
                return None
        
        if access_token:
            try:
                validated_access_token = AccessToken(access_token)
                user = get_user_from_token(validated_access_token)
                if user:
                    request.user = user
            except TokenError:
                if refresh_token:
                    try:
                        refresh_token_obj = RefreshToken(refresh_token)
                        new_access_token = str(refresh_token_obj.access_token)
                        user = get_user_from_token(refresh_token_obj)
                        if user:
                            request.user = user
                    except TokenError:
                        pass
        
        if not access_token and refresh_token:
            try:
                refresh_token_obj = RefreshToken(refresh_token)
                new_access_token = str(refresh_token_obj.access_token)
                user = get_user_from_token(refresh_token_obj)
                if user:
                    request.user = user
            except TokenError:
                pass
        
        # Retrieving the response
        response = self.get_response(request)

        # Updating the response
        if new_access_token:
            response.set_cookie(
                key=settings.SIMPLE_JWT["AUTH_ACCESS_COOKIE"],
                value=new_access_token,
                domain=settings.SIMPLE_JWT["AUTH_COOKIE_DOMAIN"],
                path=settings.SIMPLE_JWT["AUTH_COOKIE_PATH"],
                expires=settings.SIMPLE_JWT["ACCESS_TOKEN_LIFETIME"],
                secure=settings.SIMPLE_JWT["AUTH_COOKIE_SECURE"],
                httponly=settings.SIMPLE_JWT["AUTH_COOKIE_HTTP_ONLY"],
                samesite=settings.SIMPLE_JWT["AUTH_COOKIE_SAMESITE"],
            )
        
        # Returning the response
        return response
