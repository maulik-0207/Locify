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
from .serializers import *
from common.helpers import format_serializer_errors
from django.contrib.gis.geos import Point
from django.contrib.gis.db.models.functions import Distance
from django.db.models import Prefetch

@api_view(['GET', 'POST', "PUT"])
@permission_classes([IsAuthenticated])
def shop(request):
    if request.method == 'GET':
        if request.user.is_shop == False:
            return Response({"message" : "Shop Account required."}, status= status.HTTP_403_FORBIDDEN)
        else:
            print(request.user.pk)
            shop_obj = Shop.objects.prefetch_related("images").get(user = request.user.pk)
            serializer = ShopGETSerializer(shop_obj, many= False)
            return Response({"data" : serializer.data}, status= status.HTTP_200_OK)
    
    if request.method == 'POST':
        data = request.data.copy()
        data['user'] = str(request.user.pk)
        
        serializer = ShopSerializer(data = data)
        
        if serializer.is_valid():
            serializer.save(user=request.user)
            request.user.is_shop = True
            request.user.save()
            return Response({"data" : serializer.data}, status= status.HTTP_201_CREATED)
        else:
            return Response(format_serializer_errors(serializer.errors), status= status.HTTP_400_BAD_REQUEST)
        
    if request.method == "PUT":
        if request.user.is_shop == False:
            return Response({"message" : "Shop Account required."}, status= status.HTTP_403_FORBIDDEN)
        
        data = request.data.copy()
        data['user'] = request.user.pk
        
        serializer = ShopSerializer(instance = request.user.shop, data=data, partial=True)
        
        if serializer.is_valid(): 
            serializer.save()
            return Response({"data" :serializer.data}, status= status.HTTP_200_OK)
        else:
            return Response(format_serializer_errors(serializer.errors), status= status.HTTP_400_BAD_REQUEST)
        
@api_view(['POST', 'DELETE'])
@permission_classes([IsAuthenticated])
def shop_images(request):
    if request.user.is_shop == False:
        return Response({"message" : "Shop Account required."}, status= status.HTTP_403_FORBIDDEN)

    if request.method == 'POST':
        data = request.data
        data._mutable = True
        data['shop'] = request.user.shop.pk
        data._mutable = False
        
        serializer = Shop_ImageSerializer(data = data)
        
        if serializer.is_valid():
            serializer.save()
            return Response({"data" : serializer.data}, status= status.HTTP_201_CREATED)
        else:
            return Response(format_serializer_errors(serializer.errors), status= status.HTTP_400_BAD_REQUEST)
        
    if request.method == 'DELETE':
        try:
            shop_image_obj = Shop_Image.objects.get(shop = request.user.shop, id = request.data.get("id"))
        except Exception as e:
            return Response({"message" : "Image didn't found"}, status= status.HTTP_400_BAD_REQUEST)
        
        shop_image_obj.delete()
        
        return Response(status=status.HTTP_204_NO_CONTENT)

@api_view(['GET'])
def near_by_shops(request):
    lon = request.GET.get('lon')
    lat = request.GET.get('lat')
    radius = float(request.GET.get('range', 10000))
    
    if not (lon and lat):
        return Response({"detail": "Latitude, Longitude and query are required."}, status=400)
    
    input_location = Point(float(lon), float(lat), srid=4326)
    
    nearby_shops = Shop.objects.annotate(
        distance=Distance('location', input_location)
    ).filter(distance__lte=radius).order_by('distance')[:8]

    serializer = NearByShopSerializer(nearby_shops, many= True, context={'request': request})
    
    return Response(data={"data" : serializer.data}, status=status.HTTP_200_OK)

@api_view(['GET'])
def user_shop(request, username):
    
    try:
        available_products = Prefetch(
            'products',
            queryset=Product.objects.filter(is_available=True).prefetch_related('images')
        )

        shop_obj = Shop.objects.prefetch_related('images', available_products).select_related('user').get(user__username=username)
    except Shop.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)
    
    serializer = ShopDetailSerializer(shop_obj, many= False, context={'request': request})
    return Response(data={"data": serializer.data}, status=status.HTTP_200_OK)
