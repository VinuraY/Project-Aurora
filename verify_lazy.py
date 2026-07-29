import os
import re

html_files = [f for f in os.listdir('.') if f.endswith('.html')]

for file in html_files:
    with open(file, 'r') as f:
        content = f.read()

    # Find all <img tags with their full content until >
    for match in re.finditer(r'<img[^>]+>', content, re.IGNORECASE | re.DOTALL):
        img_tag = match.group(0)
        # Check if it's not a hero image or lightbox
        if 'hero-home__image' not in img_tag and 'hero__image' not in img_tag and 'lightbox__img' not in img_tag:
            if 'loading="lazy"' not in img_tag:
                print(f"File {file} missing lazy load: {img_tag}")

