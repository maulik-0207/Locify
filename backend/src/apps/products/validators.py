"""
def validate_even(value):
    if value % 2 != 0:
        raise ValidationError(
            f'number({value}) is not even',
            code='invalid_number'
        )
"""
from django.core.exceptions import ValidationError
from django.core.files.images import get_image_dimensions
# Create your Validators here.


def product_image_validator(image):
    dimensions = get_image_dimensions(image)
    extension = image.name.split('.')[-1]
    allowed_extensions = ['jpg','png','jpeg']
    
    if image.size > 4000000:  # bytes - approx 4 mb
        raise ValidationError(
            "Image size must be less than 4MB.",
            code='invalid_image_size',
        )
    
    if dimensions[0] < 360:
        raise ValidationError(
            "Minimun width is 360px.",
            code='invalid_image_width',
        )
    
    if dimensions[0] != dimensions[1]:
        raise ValidationError(
            "Width and Height of Image must be same.",
            code='invalid_image_dimensions',
        )
    
    
    if extension not in allowed_extensions:
        raise ValidationError(
            "Only jpg, jpeg and png extensions are allowed.",
            code='invalid_image_extension',
        )