"""
def validate_even(value):
    if value % 2 != 0:
        raise ValidationError(
            f'number({value}) is not even',
            code='invalid_number'
        )
"""
from django.core.exceptions import ValidationError
import re
from django.core.files.images import get_image_dimensions
# Create your Validators here.

def username_validator(username):
    pattern = r"^[a-zA-Z0-9_]+$"
    
    if not re.match(pattern, username):
        raise ValidationError(
            'Username must contain only letters, numbers, and underscores.',
            code='invalid_username_pattern'
        )
    
    if len(username) < 3 or len(username) > 30:
        raise ValidationError(
            'Length of username must be 3 to 30.',
            code='invalid_username_length'
        )
        
def profile_image_validator(image):
    dimensions = get_image_dimensions(image)
    extension = image.name.split('.')[-1]
    allowed_extensions = ['jpg','png','jpeg']
    
    if image.size > 2000000:  # bytes - approx 2 mb
        raise ValidationError(
            "Image size must be less than 2MB.",
            code='invalid_image_size',
        )
    
    if dimensions[0] < 360:
        raise ValidationError(
            "Minimun width and height is 360px.",
            code='invalid_image_dimension',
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

class NumberValidator:
    def validate(self, password, user=None):
        if not re.findall('\d', password):
            raise ValidationError(
                "The password must contain at least 1 digit, 0-9.",
                code='password_no_number',
            )

    def get_help_text(self):
        return "Your password must contain at least 1 digit, 0-9."
        

class UppercaseValidator:
    def validate(self, password, user=None):
        if not re.findall('[A-Z]', password):
            raise ValidationError(
                "The password must contain at least 1 uppercase letter, A-Z.",
                code='password_no_upper',
            )

    def get_help_text(self):
        return "Your password must contain at least 1 uppercase letter, A-Z."

class LowercaseValidator:
    def validate(self, password, user=None):
        if not re.findall('[a-z]', password):
            raise ValidationError(
                "The password must contain at least 1 lowercase letter, a-z.",
                code='password_no_lower',
            )

    def get_help_text(self):
        return "Your password must contain at least 1 lowercase letter, a-z."

class SymbolValidator:
    def validate(self, password, user=None):
        if not re.findall('[()[\]{}|\\`~!@#$%^&*_\-+=;:\'",<>./?]', password):
            raise ValidationError(
                "The password must contain at least 1 symbol: " +
                  "()[]{}|\`~!@#$%^&*_-+=;:'\",<>./?",
                code='password_no_symbol',
            )

    def get_help_text(self):
        return "Your password must contain at least 1 symbol: " + "()[]{}|\`~!@#$%^&*_-+=;:'\",<>./?"
