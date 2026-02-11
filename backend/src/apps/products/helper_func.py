import os
from common.helpers import generate_number

def get_product_image_path(instance, filename):
    file = filename.split(".")
    random_number = generate_number(3)
    pk = str(instance.pk).replace("-", "")[:10]
    new_filename = f"Product_Image_{pk}_{random_number}.{file[-1]}"
    return os.path.join('product_images', new_filename)
