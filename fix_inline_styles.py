import os

html_files = [f for f in os.listdir('.') if f.endswith('.html')]

replacements = [
    ('class="btn btn--primary" style="padding: 8px 18px; font-size: 0.875rem;"', 'class="btn btn--primary nav__cta"'),
    ('class="text-center js-reveal" style="max-width: 760px; margin: 0 auto;"', 'class="text-center js-reveal max-w-760"'),
    ('class="section-desc" style="max-width: 100%;"', 'class="section-desc max-w-full"'),
    ('class="btn btn--primary" style="margin-top: var(--space-16);"', 'class="btn btn--primary mt-16"'),
    ('class="btn btn--secondary" style="margin-top: var(--space-16);"', 'class="btn btn--secondary mt-16"'),
    ('class="btn btn--accent" style="margin-top: var(--space-24);"', 'class="btn btn--accent mt-24"'),
    ('style="color: var(--color-accent);"', 'class="text-accent"'),
    ('class="footer__link" style="cursor: default;"', 'class="footer__link cursor-default"'),
    ('class="section-desc" style="margin-bottom: var(--space-32);"', 'class="section-desc mb-32"'),
    ('class="btn btn--primary w-full" style="justify-content: center;"', 'class="btn btn--primary w-full justify-center"'),
    ('style="color: var(--color-primary); margin-bottom: var(--space-12);"', 'class="text-primary mb-12"'),
    ('class="contact-info" style="margin-top: var(--space-32);"', 'class="contact-info mt-32"'),
    ('class="container text-center section-header js-reveal" style="margin-bottom: var(--space-48);"', 'class="container text-center section-header js-reveal mb-48"'),
    ('style="display:inline; vertical-align: middle; margin-right: 6px;"', 'class="icon-inline"'),
    ('class="eyebrow" style="color: var(--color-accent);"', 'class="eyebrow text-accent"')
]

for file in html_files:
    with open(file, 'r') as f:
        content = f.read()

    for old, new in replacements:
        content = content.replace(old, new)

    with open(file, 'w') as f:
        f.write(content)

