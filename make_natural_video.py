import cv2
import numpy as np
import glob
import os

images = [
    "/home/kali/.gemini/antigravity-cli/brain/51e8093c-7a85-4f0e-b1de-9bdf9e9cae48/natural_tea_plantation_1785432654346.jpg",
    "/home/kali/.gemini/antigravity-cli/brain/51e8093c-7a85-4f0e-b1de-9bdf9e9cae48/natural_paddy_field_1785432717044.jpg",
    "/home/kali/.gemini/antigravity-cli/brain/51e8093c-7a85-4f0e-b1de-9bdf9e9cae48/natural_estate_landscape_1785432737170.jpg"
]

target_w, target_h = 1280, 720
fps = 30
duration_per_img = 4 # seconds per image
fade_duration = 1.5 # seconds fade transition

total_frames_per_img = int(fps * duration_per_img)
fade_frames = int(fps * fade_duration)

# Load and resize images
loaded_imgs = []
for img_path in images:
    img = cv2.imread(img_path)
    if img is not None:
        img_resized = cv2.resize(img, (target_w, target_h))
        loaded_imgs.append(img_resized)

output_path = "/mnt/c/Users/Adithya Inuri/Documents/Projects/Personal/AI/project-aurora/assets/generated/hero-video.mp4"
fourcc = cv2.VideoWriter_fourcc(*'mp4v')
out = cv2.VideoWriter(output_path, fourcc, fps, (target_w, target_h))

num_imgs = len(loaded_imgs)

for idx in range(num_imgs):
    img_current = loaded_imgs[idx]
    img_next = loaded_imgs[(idx + 1) % num_imgs]

    # Hold & subtle zoom phase
    for f in range(total_frames_per_img - fade_frames):
        scale = 1.0 + 0.05 * (f / total_frames_per_img)
        M = cv2.getRotationMatrix2D((target_w/2, target_h/2), 0, scale)
        zoomed = cv2.warpAffine(img_current, M, (target_w, target_h))
        out.write(zoomed)

    # Crossfade phase
    for f in range(fade_frames):
        alpha = f / fade_frames
        blended = cv2.addWeighted(img_current, 1 - alpha, img_next, alpha, 0)
        out.write(blended)

out.release()
print(f"Successfully generated natural aesthetic video at {output_path}")
