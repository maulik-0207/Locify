import os
from common.helpers import generate_number

def get_profile_image_path(instance, filename):
    file = filename.split(".")
    random_number = generate_number(4)
    new_filename = f"Profile_Image_{instance.username}_{random_number}.{file[1]}"
    return os.path.join('profile_imgs', new_filename)
