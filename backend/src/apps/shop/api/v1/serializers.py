"""
class MyModelSerializer(serializers.ModelSerializer):
    class Meta:
        model = ModelName
        fields = '__all__'
    
    def validate(self, attrs):
        if attrs['password'] != attrs['confirm_password']:
            raise serializers.ValidationError({"confirm_password": "Passwords do not match"})
        return attrs
"""
from rest_framework import serializers
from ...models import *
from django.conf import settings
from django.contrib.auth import get_user_model
from apps.products.models import *
from apps.products.api.v1.serializers import *

class Shop_ImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Shop_Image
        fields = ['id', 'shop', 'image']

    def validate(self, attrs):
        shop = attrs.get('shop')

        if self.instance is None and shop:
            current_count = Shop_Image.objects.filter(shop=shop).count()
            if current_count >= settings.MAX_SHOP_IMAGES:
                raise serializers.ValidationError(
                    f"A shop can have a maximum of {settings.MAX_SHOP_IMAGES} images."
                )
        return attrs
    
    def to_representation(self, instance):
        data = super().to_representation(instance)
        data.pop('shop')
        return data

class ShopGETSerializer(serializers.ModelSerializer):
    images = Shop_ImageSerializer(many=True, read_only=True)
    class Meta:
        model = Shop
        fields = ['user', 'name', 'bio', 'address_line_1', 'address_line_2', 'address_area', 'address_city', 'address_state', 'address_country', 'address_pincode', 'longitude', 'latitude', 'images']
        
        
    def to_representation(self, instance):
        data = super().to_representation(instance)
        data.pop('user')
        return data
    
class ShopSerializer(serializers.ModelSerializer):
    class Meta:
        model = Shop
        fields = ['user', 'name', 'bio', 'address_line_1', 'address_line_2', 'address_area', 'address_city', 'address_state', 'address_country', 'address_pincode', 'longitude', 'latitude']
        
        
    def to_representation(self, instance):
        data = super().to_representation(instance)
        data.pop('user')
        return data

class NearByShopSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()
    shopDP = serializers.ImageField(source='user.profile_image', read_only=True)
    username = serializers.CharField(source='user.username', read_only=True)
    
    class Meta:
        model = Shop
        fields = [ 'name', 'address_line_1', 'address_line_2', 'address_area', 'image', 'shopDP', 'username']
        
    def get_image(self, obj):
        first_image = obj.images.first()
        if first_image:
            return self.context['request'].build_absolute_uri(first_image.image.url)
        return None

class ShopImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Shop_Image
        fields = ['id', 'image']


class ShopDetailSerializer(serializers.ModelSerializer):
    shopDP = serializers.ImageField(source='user.profile_image', read_only=True)
    username = serializers.CharField(source='user.username', read_only=True)
    images = ShopImageSerializer(many=True, read_only=True)
    products = S_ProductSerializer(many=True, read_only=True)

    class Meta:
        model = Shop
        fields = [
            'id', 'name', 'bio', 'username', 'shopDP', 'address_line_1', 'address_line_2', 'address_area', 'address_city', 'address_state', 'address_country', 'address_pincode', 'longitude', 'latitude', 
            'images', 'products',
        ]