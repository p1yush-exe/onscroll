import cv2
import os

# Input and output folders
input_folder = "frames"
output_folder = "frames_copy"
os.makedirs(output_folder, exist_ok=True)

# Target resolution
target_size = (1920, 1080)

# Loop through files
for filename in os.listdir(input_folder):
    if filename.lower().endswith(('.png', '.jpg', '.jpeg', '.bmp', '.tiff')):
        input_path = os.path.join(input_folder, filename)
        output_path = os.path.join(output_folder, filename)

        # Read image
        img = cv2.imread(input_path)
        if img is None:
            print(f"Skipping {filename} (couldn’t read file)")
            continue

        # Resize to 1920x1080
        resized = cv2.resize(img, target_size, interpolation=cv2.INTER_AREA)

        # Save
        cv2.imwrite(output_path, resized)
        print(f"Saved {output_path}")

print("✅ All images downscaled to 1080p in 'frames_copy/'")
