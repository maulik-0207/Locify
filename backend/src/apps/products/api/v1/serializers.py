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
from ...models import Product, Product_Image, Product_Feature
from apps.shop.models import Shop
from django.contrib.auth import get_user_model
from django.conf import settings


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = get_user_model()
        fields = [ 'username', 'profile_image']


class ShopSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    class Meta:
        model = Shop
        fields = [ 'user', 'name', 'address_line_1', 'address_line_2', 'address_area', 'address_city', 'address_state', 'address_country', 'address_pincode', 'longitude', 'latitude']


class ProductImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product_Image
        fields = ['image']


class ProductFeatureSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product_Feature
        fields = ['title', 'value']


class ProductSerializer(serializers.ModelSerializer):
    shop = ShopSerializer(read_only=True)
    images = ProductImageSerializer(many=True, read_only=True)
    features = ProductFeatureSerializer(many=True, read_only=True)

    class Meta:
        model = Product
        fields = [
            'id', 'shop', 'name', 'short_description', 'long_description',
            'mrp', 'selling_price', 'is_available', 'available_at',
            'images', 'features'
        ]

class CreateProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = [
            'id', 'shop', 'name', 'short_description', 'long_description',
            'mrp', 'selling_price'
        ]
        
class GETProductsSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = [
            'id', 'name', 'selling_price', 'is_available', 'created_at'
        ]

class E_ProductImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product_Image
        fields = ['id', 'product', 'image']
    
    def to_representation(self, instance):
        data = super().to_representation(instance)
        data.pop('product')
        return data
    
    def validate(self, attrs):
        product = attrs.get('product')

        if self.instance is None and product:
            current_count = Product_Image.objects.filter(product=product).count()
            if current_count >= settings.MAX_SHOP_IMAGES:
                raise serializers.ValidationError(
                    f"A product can have a maximum of {settings.MAX_SHOP_IMAGES} images."
                )
        return attrs


class E_ProductFeatureSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product_Feature
        fields = ['id', 'product', 'title', 'value']
    
    def to_representation(self, instance):
        data = super().to_representation(instance)
        data.pop('product')
        return data
    
    def validate(self, attrs):
        product = attrs.get('product')

        if self.instance is None and product:
            current_count = Product_Feature.objects.filter(product=product).count()
            if current_count >= settings.MAX_PRODUCT_FEATURES:
                raise serializers.ValidationError(
                    f"A product can have a maximum of {settings.MAX_SHOP_IMAGES} features."
                )
        return attrs

class E_ProductSerializer(serializers.ModelSerializer):
    images = E_ProductImageSerializer(many=True)
    features = E_ProductFeatureSerializer(many=True)
    
    class Meta:
        model = Product
        fields = [
            'id', 'name', 'short_description', 'long_description', 'mrp', 'selling_price', 'is_available', 'images', 'features'
        ]
        
class E_ProductOnlySerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = [
            'id', 'name', 'short_description', 'long_description', 'mrp', 'selling_price', 'is_available'
        ]

class S_UserSerializer(serializers.ModelSerializer):
    class Meta:
            model = get_user_model()
            fields = [
                'profile_image'
            ]
    
class S_ShopSerializer(serializers.ModelSerializer):
    shop_image = serializers.ImageField(source='user.profile_image', read_only=True)
    class Meta:
        model = Shop
        fields = [
            'name', 'shop_image'
        ]

class S_ProductSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()
    shop = S_ShopSerializer(many=False, read_only=True)
    
    class Meta:
        model = Product
        fields = [
           'id', 'name', 'short_description', 'mrp', 'selling_price', 'image', 'shop'
        ]
        
    def get_image(self, obj):
        first_image = obj.images.first()
        if first_image:
            return self.context['request'].build_absolute_uri(first_image.image.url)
        return None
