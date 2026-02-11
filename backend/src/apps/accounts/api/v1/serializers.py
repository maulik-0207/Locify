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
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from uuid import uuid4
from ...tasks import send_verification_link


class UserRegisterSerializer(serializers.ModelSerializer):
    confirm_password = serializers.CharField(
        required=True,
    )
    class Meta:
        model = get_user_model()
        fields = ['username', 'email', 'password', 'confirm_password']
    
    password = serializers.CharField(validators=[validate_password])
    
    def validate(self, attrs):
        if attrs['password'] != attrs['confirm_password']:
            raise serializers.ValidationError({"confirm_password": "Passwords do not match"})
        return attrs
    
    def create(self):
        user = get_user_model().objects.create(
            email = self.data['email'],
            is_verified = False,
        )
        user.username = self.data['username']
        user.set_password(self.data['password'])
        user.uuid = uuid4()
        user.save()
        
        send_verification_link(username = user.username,email = user.email, uuid = user.uuid)
        
        return user
    
class UserSerializer(serializers.ModelSerializer):
    
    class Meta:
        model = get_user_model()
        fields = ['username', 'profile_image']
