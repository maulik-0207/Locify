"""
Maps API endpoints to their respective views.
Example Integration in Project-Level `urls.py`:
    from django.urls import path, include

    urlpatterns = [
        ...
        path('api/v1/your/path/', include('apps.products.api.v1.urls')),  # API URLs
    ]
"""
from django.urls import path
from .views import *

urlpatterns = [
    path('', products, name='api_products'),
    path('near-by/', near_by_products, name='api_near_by_products'),
    path('search/', search, name='api_search'),
    path('<id>/', product, name='api_product'),
    path('e/<id>/', e_products, name='api_e_products'),
    path('e/<id>/images/', product_images, name='api_product_images'),
    path('e/<prod_id>/images/<img_id>/', product_image, name='api_product_image'),
    path('e/<id>/features/', product_features, name='api_product_features'),
    path('e/<prod_id>/features/<feature_id>/', product_feature, name='api_product_feature'),
]
