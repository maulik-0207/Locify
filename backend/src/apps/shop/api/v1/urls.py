"""
Maps API endpoints to their respective views.
Example Integration in Project-Level `urls.py`:
    from django.urls import path, include

    urlpatterns = [
        ...
        path('api/v1/your/path/', include('apps.shop.api.v1.urls')),  # API URLs
    ]
"""
from django.urls import path
from .views import *

urlpatterns = [
    # Function-Based API View
    path('', shop, name='api_shop'),
    path('near-by/', near_by_shops, name='api_near_by_shops'),
    path('images', shop_images, name='api_shop'),
    path('<username>/', user_shop, name='api_user_shop'),
]
