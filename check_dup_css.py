import re

with open('css/main.css', 'r') as f:
    content = f.read()

def clean(s):
    return re.sub(r'\s+', ' ', s).strip()

contexts = {}
current_context = "root"

# This is a naive parser. Let's just look at line by line duplicate exact blocks.
pass

