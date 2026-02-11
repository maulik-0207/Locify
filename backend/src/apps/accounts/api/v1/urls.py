"""
Maps API endpoints to their respective views.
Example Integration in Project-Level `urls.py`:
    from django.urls import path, include

    urlpatterns = [
        ...
        path('api/v1/your/path/', include('apps.accounts.api.v1.urls')),  # API URLs
    ]
"""
from django.urls import path
from .views import *

urlpatterns = [
    path('register/', register, name='api_register'),
    path('resend-verification-link/', resend_verification_link, name='api_resend_verification_link'),
    path('verify-account/', verify_account, name='api_verify_account'),
    path('login/', login, name='api_login'),
    path('logout/', logout, name='api_logout'),
    path('user/', user, name='api_user'),
    path('edit-profile/', edit_profile, name='api_edit_profile'),
    path('forgot-password/', forgot_password, name='api_forgot_password'),
    path('reset-password/', reset_password, name='api_reset_password'),
]
