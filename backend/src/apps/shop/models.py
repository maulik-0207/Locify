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
from django.contrib.auth import get_user_model
from .validators import shop_image_validator
from .helper_func import get_shop_image_path
from django.conf import settings
from django.contrib.gis.db import models as gis_models
from django.contrib.gis.geos import Point
# Create your models here.


class Shop(models.Model):
    
    id = models.UUIDField(
        default= uuid4,
        primary_key= True,
        unique= True,
        null= False,
        blank= False,
        verbose_name= "ID",        
    )
    
    user = models.OneToOneField(
        to= get_user_model(),
        on_delete= models.CASCADE,
        verbose_name= "User",
        related_name= "shop",
        null= False,
        blank= False,
    )
    
    name = models.CharField(
        max_length= 300,
        blank= False,
        null= False,
        error_messages= {
            "max_length" : "Shop name is too long, Max - 300.",
        },
        verbose_name="Name"
    )
    
    bio = models.TextField(
        max_length= 3000,
        blank= True,
        null= True,
        error_messages= {
            "max_length" : "Too long, Max - 3000.",
        },
        verbose_name="Bio",
    )
    
    address_line_1 = models.CharField(
        max_length= 300,
        blank= False,
        null= False,
        error_messages= {
            "max_length" : "Too long, Max - 300.",
        },
        verbose_name="Address Line 1"
    )
    
    address_line_2 = models.CharField(
        max_length= 300,
        blank= True,
        null= True,
        error_messages= {
            "max_length" : "Too long, Max - 300.",
        },
        verbose_name="Address Line 2"
    )
    
    address_area = models.CharField(
        max_length= 200,
        blank= False,
        null= False,
        error_messages= {
            "max_length" : "Too long, Max - 200.",
        },
        verbose_name="Address Area"
    ) 
    
    address_city = models.CharField(
        max_length= 200,
        blank= False,
        null= False,
        error_messages= {
            "max_length" : "Too long, Max - 200.",
        },
        verbose_name="Address City"
    ) 
    
    address_state = models.CharField(
        max_length= 200,
        blank= False,
        null= False,
        error_messages= {
            "max_length" : "Too long, Max - 200.",
        },
        verbose_name="Address State"
    ) 
    
    address_country = models.CharField(
        max_length= 200,
        default= "India",
        blank= False,
        null= False,
        error_messages= {
            "max_length" : "Too long, Max - 200.",
        },
        verbose_name="Address Country"
    ) 
    
    address_pincode = models.CharField(
        max_length= 10,
        blank= False,
        null= False,
        error_messages= {
            "max_length" : "Too long, Max - 10.",
        },
        verbose_name="Address Pincode"
    ) 
    
    longitude = models.DecimalField(
        max_digits=18, 
        decimal_places=15,
        blank= False,
        null= False,
        verbose_name="Longitude (X Coordinates)"
    )
    
    latitude = models.DecimalField(
        max_digits=18, 
        decimal_places=15,
        blank= False,
        null= False,
        verbose_name="Latitude (Y Coordinates)"
    )
    
    location = gis_models.PointField(srid=4326, null=True, blank=True)
    
    created_at = models.DateTimeField(
        auto_now_add=True,
        help_text="Created At",
    )
    
    updated_at = models.DateTimeField(
        auto_now=True,
        help_text="Updated At",
    )
    
    
    class Meta:
        verbose_name = "Shop"
        verbose_name_plural = "Shops"
        ordering = ["-created_at"]

    def save(self, *args, **kwargs):        
        if self.longitude and self.latitude:
            self.location = Point(float(self.longitude), float(self.latitude), srid=4326)
        super().save(*args, **kwargs)
    
    def __str__(self):
        return f"{self.name} | {self.address_area}, {self.address_city}"

class Shop_Image(models.Model):
    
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
        on_delete= models.CASCADE,
        verbose_name= "Shop",
        related_name= "images",
        null= False,
        blank= False,
    )
    
    image = models.ImageField(
        upload_to=get_shop_image_path,
        blank=False,
        null=False, 
        validators=[shop_image_validator],
        verbose_name="Image"
    )
    
    created_at = models.DateTimeField(
        auto_now_add=True,
        help_text="Created At",
    )
    
    def clean(self,*args, **kwargs):
        count = Shop_Image.objects.filter(shop = self.shop).count()
        if count >= settings.MAX_SHOP_IMAGES:
            raise ValidationError(
                f"A shop can have a maximum of {settings.MAX_SHOP_IMAGES} images."
            )
        super().clean(*args, **kwargs)
    
    class Meta:
        verbose_name = "Shop Image"
        verbose_name_plural = "Shop Images"
        ordering = ["created_at"]
        
    def __str__(self):
        return f"{self.shop.name} | {self.id}"
