import re

with open("css/main.css", "r") as f:
    css = f.read()

# Replace hardcoded colors
css = css.replace("color: #fff;", "color: var(--color-surface);")
css = css.replace("background: #d4920a;", "background: var(--color-accent);\n  filter: brightness(0.9);")
css = css.replace("background: #3B82F6;", "background: var(--color-accent);")
css = css.replace("background: #F2A900;", "background: var(--color-accent);")

# Replace spacing
replacements = {
    "4px": "var(--space-4)",
    "8px": "var(--space-8)",
    "12px": "var(--space-12)",
    "16px": "var(--space-16)",
    "24px": "var(--space-24)",
    "32px": "var(--space-32)",
    "48px": "var(--space-48)",
    "64px": "var(--space-64)",
    "96px": "var(--space-96)",
    "128px": "var(--space-128)",
}
def replace_px(match):
    px = match.group(0)
    return replacements.get(px, px)

# We want to replace matching px values for padding, margin, width, height, top, bottom, left, right, gap
pattern = r"(margin|padding|width|height|gap|top|bottom|left|right)(-[\w]+)?:\s*([^;]+);"
def process_declaration(match):
    prop = match.group(1) + (match.group(2) or "")
    val = match.group(3)
    if prop in ["width", "height", "max-width", "min-height", "max-height", "min-width"]:
        # Only replace if it matches exactly
        if val in replacements:
            val = replacements[val]
    else:
        for px, token in replacements.items():
            val = re.sub(rf"\b{px}\b", token, val)
    return f"{prop}: {val};"

css = re.sub(pattern, process_declaration, css)

with open("css/main.css", "w") as f:
    f.write(css)

