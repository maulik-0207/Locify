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
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from ...models import *
from common.helpers import format_serializer_errors
from .serializers import *
from django.contrib.gis.geos import Point
from django.contrib.gis.db.models.functions import Distance

@api_view(['GET'])
def product(request, id):
    try:
        product_obj = Product.objects.select_related('shop', 'shop__user').prefetch_related('images', 'features').get(id=id, is_available= True)
    except:
        return Response({"message": "Product not found."}, status=status.HTTP_404_NOT_FOUND)

    serializer = ProductSerializer(product_obj)
    return Response({"data" : serializer.data}, status=status.HTTP_200_OK)

@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def products(request):
    if request.user.is_shop == False:
        return Response({"message" : "Shop Account required."}, status= status.HTTP_403_FORBIDDEN)
    
    if request.method == 'GET':
        
        products_objs = Product.objects.filter(shop = request.user.shop.pk)
        serializer = GETProductsSerializer(products_objs, many = True)
        return Response({"data" : serializer.data}, status= status.HTTP_200_OK)
        
        
    if request.method == 'POST':
        data = request.data.copy()
        data['shop'] = request.user.shop.pk
        
        serializer = CreateProductSerializer(data = data)
        
        if serializer.is_valid():
            serializer.save()
            return Response({"data" : serializer.data}, status= status.HTTP_201_CREATED)
        else:
            return Response(format_serializer_errors(serializer.errors), status= status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([IsAuthenticated])
def e_products(request, id):
    if request.user.is_shop == False:
        return Response({"message" : "Shop Account required."}, status= status.HTTP_403_FORBIDDEN)
    
    if request.method == 'GET':
        try:
            product_obj = Product.objects.prefetch_related('images', 'features').get(id=id, shop = request.user.shop.pk)
        except:
            return Response({"message": "Product not found."}, status=status.HTTP_404_NOT_FOUND)
        
        serializer = E_ProductSerializer(product_obj)
        return Response({"data" : serializer.data}, status=status.HTTP_200_OK)
    
    if request.method == 'PUT':
        try:
            product_obj = Product.objects.get(id=id, shop = request.user.shop.pk)
        except:
            return Response({"message": "Product not found."}, status=status.HTTP_404_NOT_FOUND)
        
        data = request.data.copy()
        
        serializer = E_ProductOnlySerializer(instance = product_obj, data=data, partial=True)
        
        if serializer.is_valid(): 
            serializer.save()
            return Response({"data" : data}, status= status.HTTP_200_OK)
        else:
            return Response(format_serializer_errors(serializer.errors), status= status.HTTP_400_BAD_REQUEST)
        
    if request.method == 'DELETE':
        try:
            product_obj = Product.objects.get(id=id, shop = request.user.shop.pk)
        except:
            return Response({"message": "Product not found."}, status=status.HTTP_404_NOT_FOUND)
        
        product_obj.delete()
        return Response(status= status.HTTP_204_NO_CONTENT)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def product_images(request, id):
    if request.user.is_shop == False:
        return Response({"message" : "Shop Account required."}, status= status.HTTP_403_FORBIDDEN)
    
    try:
        product_obj = Product.objects.prefetch_related('images').get(id=id, shop = request.user.shop.pk)
    except:
        return Response({"message": "Product not found."}, status=status.HTTP_404_NOT_FOUND)
    
    if request.method == 'POST':
        data = request.data
        data._mutable = True
        data['product'] = product_obj.pk
        data._mutable = False
        
        serializer = E_ProductImageSerializer(data = data)
        
        if serializer.is_valid():
            serializer.save()
            return Response({"data" : serializer.data}, status= status.HTTP_201_CREATED)
        else:
            return Response(format_serializer_errors(serializer.errors), status= status.HTTP_400_BAD_REQUEST)

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def product_image(request, prod_id, img_id):
    if request.user.is_shop == False:
        return Response({"message" : "Shop Account required."}, status= status.HTTP_403_FORBIDDEN)
    
    try:
        product_obj = Product.objects.prefetch_related('images').get(id=prod_id, shop = request.user.shop.pk)
    except:
        return Response({"message": "Product not found."}, status=status.HTTP_404_NOT_FOUND)
    
    try:
        product_img_obj = product_obj.images.get(id = img_id)
    except:
        return Response({"message": "Product Image not found."}, status=status.HTTP_404_NOT_FOUND)
    
    if request.method == 'DELETE':
        product_img_obj.delete()
        return Response(status= status.HTTP_204_NO_CONTENT)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def product_features(request, id):
    if request.user.is_shop == False:
        return Response({"message" : "Shop Account required."}, status= status.HTTP_403_FORBIDDEN)
    
    try:
        product_obj = Product.objects.prefetch_related('features').get(id=id, shop = request.user.shop.pk)
    except:
        return Response({"message": "Product not found."}, status=status.HTTP_404_NOT_FOUND)
    
    if request.method == 'POST':
        data = request.data.copy()
        data['product'] = product_obj.pk
        
        serializer = E_ProductFeatureSerializer(data = data)
        
        if serializer.is_valid():
            serializer.save()
            return Response({"data" : serializer.data}, status= status.HTTP_201_CREATED)
        else:
            return Response(format_serializer_errors(serializer.errors), status= status.HTTP_400_BAD_REQUEST)

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def product_feature(request, prod_id, feature_id):
    if request.user.is_shop == False:
        return Response({"message" : "Shop Account required."}, status= status.HTTP_403_FORBIDDEN)
    
    try:
        product_obj = Product.objects.prefetch_related('features').get(id=prod_id, shop = request.user.shop.pk)
    except:
        return Response({"message": "Product not found."}, status=status.HTTP_404_NOT_FOUND)
    
    try:
        product_feature_obj = product_obj.features.get(id = feature_id)
    except:
        return Response({"message": "Product Feature not found."}, status=status.HTTP_404_NOT_FOUND)
    
    if request.method == 'DELETE':
        product_feature_obj.delete()
        return Response(status= status.HTTP_204_NO_CONTENT)

@api_view(['GET'])
def search(request):
    lon = request.GET.get('lon')
    lat = request.GET.get('lat')
    q = request.GET.get('q')
    radius = float(request.GET.get('range', 10000))
    
    if not (lon and lat and q):
        return Response({"detail": "Latitude, Longitude and query are required."}, status=400)
    
    input_location = Point(float(lon), float(lat), srid=4326)
    
    nearby_shops = Shop.objects.annotate(
        distance=Distance('location', input_location)
    ).filter(distance__lte=radius).order_by('distance')
    
    shop_ids = nearby_shops.values_list('id', flat=True)
    
    product_objs = Product.objects.select_related('shop', 'shop__user').prefetch_related('images').filter(shop_id__in=shop_ids, name__search = q, is_available= True)
    serializer = S_ProductSerializer(product_objs, many=True, context={'request': request})
    return Response(data={"data" : serializer.data}, status=status.HTTP_200_OK)

@api_view(['GET'])
def near_by_products(request):
    lon = request.GET.get('lon')
    lat = request.GET.get('lat')
    radius = float(request.GET.get('range', 10000))
    
    if not (lon and lat):
        return Response({"detail": "Latitude, Longitude and query are required."}, status=400)
    
    input_location = Point(float(lon), float(lat), srid=4326)
    
    nearby_shops = Shop.objects.annotate(
        distance=Distance('location', input_location)
    ).filter(distance__lte=radius).order_by('distance')
    
    shop_ids = nearby_shops.values_list('id', flat=True)
    
    product_objs = Product.objects.select_related('shop', 'shop__user').prefetch_related('images').filter(shop_id__in=shop_ids, is_available= True)[:8]
    serializer = S_ProductSerializer(product_objs, many=True, context={'request': request})
    return Response(data={"data" : serializer.data}, status=status.HTTP_200_OK)
