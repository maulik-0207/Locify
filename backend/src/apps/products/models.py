"""
class ExampleModel(models.Model):
    
    char_field = models.CharField(
        max_length=255,  # Maximum length for the field
        unique=True,  # Ensures uniqueness at the database level
        null=False,  # Allows NULL in the database
        blank=False,  # Allows empty values in forms
        default="",  # Default value for the field
        help_text="A short description for the field.",  # Provides additional information for forms
        validators=[],
        verbose_name="Character Field",  # Human-readable name for the field
        error_messages= {
           "unique":"Username is not available.",
           "max_length":"Username is too long, Max - 30."
        },
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
        help_text="Timestamp when this object was created.",
    )
    updated_at = models.DateTimeField(
        auto_now=True,
        help_text="Timestamp when this object was last updated.",
    )

    related_model = models.ForeignKey(
        "AnotherModel",  # Replace with the actual related model
        on_delete=models.CASCADE,  # Action to take when the related object is deleted
        related_name="examples",  # Name for reverse relation
        null=True,
        blank=True,
        help_text="A foreign key to AnotherModel.",
    )

    image_field = models.ImageField(
        upload_to="images/",  # Directory to store uploaded images or
        # upload_to=function_name,  # function to get directory path
        null=True,
        blank=True,
        help_text="An image file field.",
    )

    class Meta:
        verbose_name = "Example Model"
        verbose_name_plural = "Example Models"
        ordering = ["-created_at"]  # Default ordering for querysets
        unique_together = ["char_field", "integer_field"]  # Unique together constraint

    def save(self, *args, **kwargs):
        if self.char_field:
            self.char_field = self.char_field.capitalize()

        super().save(*args, **kwargs)

    def clean(self):
        super().clean()

        if self.integer_field and self.integer_field % 2 != 0:
            raise ValidationError({"integer_field": "Integer field must be an even number."})

    def __str__(self):
        return f"ExampleModel ({self.char_field})"

"""
from django.db import models
from django.core.exceptions import ValidationError
from uuid import uuid4 
from apps.shop.models import Shop
from .helper_func import get_product_image_path
from django.conf import settings
from .validators import product_image_validator
# Create your models here.

class Product(models.Model):
    
    id = models.UUIDField(
        default= uuid4,
        primary_key= True,
        unique= True,
        null= False,
        blank= False,
        verbose_name= "ID",        
    )
    
    shop = models.ForeignKey(
        to= Shop,
        null= False,
        blank= False,
        on_delete= models.CASCADE,
        verbose_name= "Shop",
        related_name= 'products',      
    )
    
    name = models.CharField(
        max_length= 150,
        null= False,
        blank= False,
        error_messages= {
            "max_length" : "Name is too long, Max - 150.",
        },
        verbose_name= "Name"
    )
    
    short_description = models.CharField(
        max_length= 500,
        null= False,
        blank= False,
        error_messages= {
            "max_length" : "Too long, Max - 500.",
        },
        verbose_name= "Short Description",
    )
    
    long_description = models.TextField(
        null= False,
        blank= False,
        verbose_name= "Long Description",
    )
    
    mrp = models.DecimalField(
        max_digits= 10,
        decimal_places= 2,
        blank= False,
        null= False,
        verbose_name= "MRP",
    )
    
    selling_price = models.DecimalField(
        max_digits= 10,
        decimal_places= 2,
        blank= False,
        null= False,
        verbose_name= "Selling Price",
    )
    
    is_available = models.BooleanField(
        default= False,
        verbose_name= "Is Available?",
    )
    
    available_at = models.DateTimeField(
        blank= True,
        null= True,
        verbose_name= "Available At"
    )
    
    created_at = models.DateTimeField(
        auto_now_add=True,
        help_text="Created At",
    )
    
    updated_at = models.DateTimeField(
        auto_now=True,
        help_text="Updated At",
    )
    
    class Meta:
        verbose_name = "Product"
        verbose_name_plural = "Products"
        ordering = ["-created_at"]


    def __str__(self):
        return f"{self.name}"
    
class Product_Image(models.Model):
    
    id = models.UUIDField(
        default= uuid4,
        primary_key= True,
        unique= True,
        null= False,
        blank= False,
        verbose_name= "ID",        
    )
    
    product = models.ForeignKey(
        to= Product,
        on_delete= models.CASCADE,
        verbose_name= "Products",
        related_name= "images",
        null= False,
        blank= False,
    )
    
    image = models.ImageField(
        upload_to=get_product_image_path,
        blank=False,
        null=False, 
        validators=[product_image_validator],
        verbose_name="Image"
    )
    
    created_at = models.DateTimeField(
        auto_now_add=True,
        help_text="Created At",
    )
    
    class Meta:
        verbose_name = "Product Image"
        verbose_name_plural = "Product Images"
        ordering = ["created_at"]

    def clean(self,*args, **kwargs):
        count = Product_Image.objects.filter(product = self.product).count()
        if count >= settings.MAX_PRODUCT_IMAGES:
            raise ValidationError(
                f"A product can have a maximum of {settings.MAX_PRODUCT_IMAGES} images."
            )
        super().clean(*args, **kwargs)

    def __str__(self):
        return f"{self.product.name} | {self.id}"
    
class Product_Feature(models.Model):
    
    id = models.UUIDField(
        default= uuid4,
        primary_key= True,
        unique= True,
        null= False,
        blank= False,
        verbose_name= "ID",        
    )
    
    product = models.ForeignKey(
        to= Product,
        null= False,
        blank= False,
        on_delete= models.CASCADE,
        related_name='features',
        verbose_name= "Product",        
    )
    
    title = models.CharField(
        max_length= 20,
        null= False,
        blank= False,
        error_messages= {
            "max_length" : "Too long, Max - 20.",
        },
        verbose_name= "Title"
    )
    
    value = models.CharField(
        max_length= 50,
        null= False,
        blank= False,
        error_messages= {
            "max_length" : "Too long, Max - 50.",
        },
        verbose_name= "Value"
    )
    
    created_at = models.DateTimeField(
        auto_now_add=True,
        help_text="Created At",
    )
    
    class Meta:
        verbose_name = "Product Feature"
        verbose_name_plural = "Product Features"
        ordering = ["created_at"]

    def clean(self,*args, **kwargs):
        count = Product_Feature.objects.filter(product = self.product).count()
        if count >= settings.MAX_PRODUCT_FEATURES:
            raise ValidationError(
                f"A product can have a maximum of {settings.MAX_PRODUCT_FEATURES} features."
            )
        super().clean(*args, **kwargs)

    def __str__(self):
        return f"{self.title} | {self.value}"
