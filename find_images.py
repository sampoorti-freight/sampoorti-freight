import os
def find_images(start_path):
    for root, dirs, files in os.walk(start_path):
        for file in files:
            if file.lower().endswith(('.png', '.jpg', '.jpeg', '.svg', '.webp')):
                print(os.path.join(root, file))

find_images('/home/arun/sampoorti')
