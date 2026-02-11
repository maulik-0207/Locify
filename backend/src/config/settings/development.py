from .base import *
import os

DEBUG = True

INSTALLED_APPS += [
    'debug_toolbar',
]

MIDDLEWARE += [
    'debug_toolbar.middleware.DebugToolbarMiddleware',
]

INTERNAL_IPS = [
    "127.0.0.1",
]

CORS_ALLOW_CREDENTIALS = True

SIMPLE_JWT.update( {
    "AUTH_ACCESS_COOKIE": "access_token",  # cookie name
    "AUTH_REFRESH_COOKIE": "refresh_token",  # cookie name
    "AUTH_COOKIE_DOMAIN": None,  # specifies domain for which the cookie will be sent
    "AUTH_COOKIE_SECURE": True,  # restricts the transmission of the cookie to only occur over secure (HTTPS) connections. 
    "AUTH_COOKIE_HTTP_ONLY": True,  # prevents client-side js from accessing the cookie
    "AUTH_COOKIE_PATH": "/",  # URL path where cookie will be sent
    "AUTH_COOKIE_SAMESITE": "None",  # specifies whether the cookie should be sent in cross site requests
})

CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",
]

CSRF_TRUSTED_ORIGINS = [
    "http://localhost:5173",
]

FRONTEND_DOMAIN = "http://localhost:5173"


MAX_SHOP_IMAGES = 5
MAX_PRODUCT_IMAGES = 5
MAX_PRODUCT_FEATURES = 5

GDAL_LIBRARY_PATH = os.getenv("GDAL_LIBRARY_PATH")
GEOS_LIBRARY_PATH = os.getenv("GEOS_LIBRARY_PATH")