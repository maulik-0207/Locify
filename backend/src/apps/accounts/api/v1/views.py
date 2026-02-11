"""
-------------------------------
Function-Based API Views (FBV)
-------------------------------
@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def sample_api_view(request):
    
    if request.method == 'GET':
        data = {"message": "This is a GET response"}
        return Response(data, status=status.HTTP_200_OK)
    
    elif request.method == 'POST':
        data = {"message": "This is a POST response"}
        return Response(data, status=status.HTTP_201_CREATED)

-------------------------------
Class-Based API Views (CBV)
-------------------------------
class SampleAPIView(APIView):
    def get(self, request, *args, **kwargs):
        data = {"message": "This is a GET response from CBV"}
        return Response(data, status=status.HTTP_200_OK)

    def post(self, request, *args, **kwargs):
        ...

    def put(self, request, *args, **kwargs):
        ...

    def delete(self, request, *args, **kwargs):
        ...
"""
from rest_framework.response import Response
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from ...models import *
from django.contrib.auth import authenticate, get_user_model
from .serializers import *
from django.conf import settings
from rest_framework_simplejwt.tokens import AccessToken, RefreshToken
from ...tasks import send_verification_link, send_reset_password_link
from common.helpers import format_serializer_errors
from django.views.decorators.csrf import ensure_csrf_cookie

@api_view(["POST"])
def register(request):
    serializer = UserRegisterSerializer(data = request.data)
    
    if serializer.is_valid():   
        user_obj = serializer.create()
        data = {
            "message" : "User Created",
            "email" : user_obj.email
        }
        return Response(data, status= status.HTTP_200_OK)

    else:
        return Response(format_serializer_errors(serializer.errors), status= status.HTTP_400_BAD_REQUEST)

@api_view(["POST"])
def resend_verification_link(request):
    
    email = request.data.get("email")
    if not email:
        data = {
            "errors" : {
                "fields" : {
                    "email" : "This field is required."
                }
            }
        }
        return Response(data = data, status= status.HTTP_400_BAD_REQUEST)
    
    user_obj = get_user_model().objects.filter(email = email, is_verified = False).first()
    
    if user_obj:
        user_obj.uuid = uuid4()
        user_obj.save()
        
        send_verification_link(username = user_obj.username,email = user_obj.email, uuid = user_obj.uuid)
        
        return Response(data = {"message" : "Verification Link has been sent to the Email."}, status= status.HTTP_200_OK)
    else:
        data = {
            "errors" : {
                "non_field" : "Could not find an unverified Account with this Email.",
            }
        }
        return Response(data=data, status=status.HTTP_400_BAD_REQUEST)

@api_view(["POST"])
def verify_account(request):
    
    uuid = request.data.get("uuid")

    if not uuid:
        data = {
            "errors" : {
                "fields" : {
                    "uuid" : "This field is required."
                }
            }
        }
        return Response(data=data, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        user_obj = get_user_model().objects.filter(is_verified = False, uuid = uuid).first()
    except Exception as e:
        user_obj = None
    
    if user_obj:
        user_obj.is_verified = True
        user_obj.uuid = None
        user_obj.save()
        return Response(data={"message" : "Account verified successfully. You may login now."}, status=status.HTTP_200_OK)
    
    else:
        data = {
            "errors" : {
                "non_field" : "Unable to verify your account.",
            }
        }
        return Response(data=data, status=status.HTTP_400_BAD_REQUEST)

@api_view(["POST"])
def login(request):
    if request.user.is_authenticated:
        return Response(status= status.HTTP_400_BAD_REQUEST)
    
    username = request.data.get("username")
    password = request.data.get("password")
    
    field_errors = dict()
    
    if not username:
        field_errors['username'] = "This field is required."
    if not password:
        field_errors['password'] = "This field is required."
    
    if not username or not password:
        data = {
            "errors" : {
                "fields" : field_errors
            }
        }
        return Response(data=data, status=status.HTTP_400_BAD_REQUEST)
    
    valid_user = authenticate(username = username, password = password)
    if valid_user and valid_user.is_verified:
        accessToken = AccessToken.for_user(valid_user)
        refreshToken = RefreshToken.for_user(valid_user)

        data = {
            "username" : valid_user.username,
            "email" : valid_user.email,
            "is_shop" : valid_user.is_shop
        }
        
        if valid_user.profile_image:
            data['profile_image'] = valid_user.profile_image.url
        
        res = Response({"data": data}, status= status.HTTP_200_OK)
        
        res.set_cookie(
            key=settings.SIMPLE_JWT["AUTH_ACCESS_COOKIE"],
            value=accessToken,
            domain=settings.SIMPLE_JWT["AUTH_COOKIE_DOMAIN"],
            path=settings.SIMPLE_JWT["AUTH_COOKIE_PATH"],
            max_age=int(settings.SIMPLE_JWT["ACCESS_TOKEN_LIFETIME"].total_seconds()),
            secure=settings.SIMPLE_JWT["AUTH_COOKIE_SECURE"],
            httponly=settings.SIMPLE_JWT["AUTH_COOKIE_HTTP_ONLY"],
            samesite=settings.SIMPLE_JWT["AUTH_COOKIE_SAMESITE"],
        )
        
        res.set_cookie(
            key=settings.SIMPLE_JWT["AUTH_REFRESH_COOKIE"],
            value=refreshToken,
            domain=settings.SIMPLE_JWT["AUTH_COOKIE_DOMAIN"],
            path=settings.SIMPLE_JWT["AUTH_COOKIE_PATH"],
            max_age=int(settings.SIMPLE_JWT["REFRESH_TOKEN_LIFETIME"].total_seconds()),
            secure=settings.SIMPLE_JWT["AUTH_COOKIE_SECURE"],
            httponly=settings.SIMPLE_JWT["AUTH_COOKIE_HTTP_ONLY"],
            samesite=settings.SIMPLE_JWT["AUTH_COOKIE_SAMESITE"],
        )
        
        return res
    
    elif valid_user and not valid_user.is_verified:
        data = {
            "errors" : {
                "non_field" : "Account with this username is not verified.",
            }
        }
        return Response(data=data, status=status.HTTP_400_BAD_REQUEST)
    else:
        data = {
            "errors" : {
                "non_field" : "Invalid credentials.",
            }
        }
        return Response(data=data, status=status.HTTP_400_BAD_REQUEST)

@api_view(["POST"])
def logout(request):
    data = {
        "message" : 'Successfully logged out.'
    }
    res = Response(data, status= status.HTTP_200_OK)
    res.delete_cookie(settings.SIMPLE_JWT["AUTH_ACCESS_COOKIE"])
    res.delete_cookie(settings.SIMPLE_JWT["AUTH_REFRESH_COOKIE"])
    return res

@ensure_csrf_cookie
@api_view(["GET"])
@permission_classes([IsAuthenticated])
def user(request):
    data = {
        "username" : request.user.username,
        "email" : request.user.email,
        "is_shop" : request.user.is_shop
    }
    
    if request.user.profile_image:
        data['profile_image'] = request.user.profile_image.url
    
    return Response({"data": data}, status= status.HTTP_200_OK)

@api_view(['PUT', 'PATCH'])
@permission_classes([IsAuthenticated])
def edit_profile(request):
    serializer = UserSerializer(instance = request.user, data=request.data, partial=True)
    
    if serializer.is_valid(): 
        serializer.save()
        return Response({"data" :serializer.data}, status= status.HTTP_200_OK)
    else:
        return Response(format_serializer_errors(serializer.errors), status= status.HTTP_400_BAD_REQUEST)

@api_view(["POST"])
def forgot_password(request):
    email = request.data.get("email")
    
    if not email:
            data = {
                "errors" : {
                    "fields" : {
                        "email" : "This field is required."
                    }
                }
            }
            return Response(data=data, status=status.HTTP_400_BAD_REQUEST)
        
    user = get_user_model().objects.filter(email = email, is_verified = True).first()
    
    if user:
        user.uuid = uuid4()
        user.save()
        
        send_reset_password_link(username = user.username, email = user.email, uuid = user.uuid)
        return Response(data={"message" : "Reset Password link has been sent to your email successfully."}, status=status.HTTP_200_OK)
    else:
        data = {
            "errors" : {
                "non_field" : "Unable to find verified account with this email.",
            }
        }
        return Response(data=data, status=status.HTTP_400_BAD_REQUEST)
        
@api_view(["POST"])
def reset_password(request):
    
    uuid = request.data.get("uuid")
    password = request.data.get("password")
    confirm_password = request.data.get("confirm_password")

    field_errors = dict()
    
    if not uuid:
        field_errors['uuid'] = "This field is required."
    if not password:
        field_errors['password'] = "This field is required."
    if not confirm_password:
        field_errors['confirm_password'] = "This field is required."
    
    if not uuid or not password or not confirm_password:
        data = {
            "errors" : {
                "fields" : field_errors
            }
        }
        return Response(data=data, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        user_obj = get_user_model().objects.filter(is_verified = True, uuid = uuid).first()
    except Exception as e:
        user_obj = None
        
    if user_obj:
        data = {
            "password" : password,
            "confirm_password" : confirm_password,
        }
        serializer = UserRegisterSerializer(instance = user_obj, data=data, partial=True)
        if serializer.is_valid():
            user_obj.set_password(password)
            user_obj.uuid = None
            user_obj.save()
            return Response(data={"message" : "Password reset successfully."}, status=status.HTTP_200_OK)
        else:
            return Response(format_serializer_errors(serializer.errors), status= status.HTTP_400_BAD_REQUEST)
    else:
        data = {
            "errors" : {
                "non_field" : "Unable to reset the password with the provided link.",
            }
        }
        return Response(data=data, status=status.HTTP_400_BAD_REQUEST)
