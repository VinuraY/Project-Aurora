import os
import re

html_files = [f for f in os.listdir('.') if f.endswith('.html')]

for file in html_files:
    with open(file, 'r') as f:
        content = f.read()

    def replace_img(match):
        img_tag = match.group(0)
        if 'hero' in img_tag.lower() or 'lightbox__img' in img_tag:
            return img_tag
        if 'loading="lazy"' not in img_tag:
            return img_tag.replace('<img', '<img loading="lazy"')
        return img_tag

    new_content = re.sub(r'<img[^>]*>', replace_img, content, flags=re.DOTALL | re.IGNORECASE)

    if new_content != content:
        with open(file, 'w') as f:
            f.write(new_content)
        print(f"Updated {file}")

