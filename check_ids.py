import re
import os

html_files = [f for f in os.listdir('.') if f.endswith('.html')]

for file in html_files:
    with open(file, 'r') as f:
        content = f.read()
    ids = re.findall(r'id="([^"]+)"', content)
    seen = set()
    for i in ids:
        if i in seen:
            print(f"Duplicate ID '{i}' in {file}")
        seen.add(i)

