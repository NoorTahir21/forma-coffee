import os
import glob
from PIL import Image, ImageFilter

def make_transparent(input_path, output_path, white_threshold=245, feather=3):
    img = Image.open(input_path).convert("RGBA")
    data = img.load()
    w, h = img.size

    # We want to identify the background from corners
    # Sample corner pixels to determine background color
    corners = [
        data[0, 0], data[w - 1, 0],
        data[0, h - 1], data[w - 1, h - 1]
    ]
    bg_r = sum(c[0] for c in corners) / 4.0
    bg_g = sum(c[1] for c in corners) / 4.0
    bg_b = sum(c[2] for c in corners) / 4.0

    # Create an alpha mask based on distance from white/bg color
    # For studio shots on pure white (r > 240, g > 240, b > 240)
    alpha_mask = Image.new("L", (w, h), 255)
    mask_data = alpha_mask.load()

    for y in range(h):
        for x in range(w):
            r, g, b, a = data[x, y]
            # Minimum brightness across channels
            # If all channels are very bright white:
            min_c = min(r, g, b)
            avg_c = (r + g + b) / 3.0
            
            if min_c >= white_threshold:
                # Fully transparent
                mask_data[x, y] = 0
            elif avg_c > white_threshold - 25:
                # Soft transition / antialiased edge
                factor = max(0.0, min(1.0, (white_threshold - avg_c) / 25.0))
                mask_data[x, y] = int(255 * (factor ** 1.5))
            else:
                mask_data[x, y] = 255

    # Refine mask: Flood fill from borders to make sure inner white elements (like white text on label) don't get keyed out!
    # Flood-fill background mask from (0,0)
    from collections import deque
    is_bg = [[False] * h for _ in range(w)]
    q = deque()

    # Seed all edges
    for x in range(w):
        if mask_data[x, 0] < 255:
            q.append((x, 0))
            is_bg[x][0] = True
        if mask_data[x, h - 1] < 255:
            q.append((x, h - 1))
            is_bg[x][h - 1] = True
    for y in range(h):
        if mask_data[0, y] < 255:
            q.append((0, y))
            is_bg[0][y] = True
        if mask_data[w - 1, y] < 255:
            q.append((w - 1, y))
            is_bg[w - 1][y] = True

    while q:
        cx, cy = q.popleft()
        for nx, ny in ((cx+1, cy), (cx-1, cy), (cx, cy+1), (cx, cy-1)):
            if 0 <= nx < w and 0 <= ny < h and not is_bg[nx][ny]:
                # If pixel is near-white or light
                r, g, b, _ = data[nx, ny]
                if min(r, g, b) >= (white_threshold - 35):
                    is_bg[nx][ny] = True
                    q.append((nx, ny))

    # Any pixel not reached from outer edges retains full alpha! (Protects labels, text, reflection)
    final_mask = Image.new("L", (w, h), 255)
    f_data = final_mask.load()
    for y in range(h):
        for x in range(w):
            if is_bg[x][y]:
                f_data[x, y] = mask_data[x, y]
            else:
                f_data[x, y] = 255

    img.putalpha(final_mask)
    
    # Auto-crop bounding box with 10px margin
    bbox = img.getbbox()
    if bbox:
        crop_box = (
            max(0, bbox[0] - 10),
            max(0, bbox[1] - 10),
            min(w, bbox[2] + 10),
            min(h, bbox[3] + 10)
        )
        img = img.crop(crop_box)

    img.save(output_path, "PNG")
    print(f"Saved {output_path} ({img.size[0]}x{img.size[1]})")

if __name__ == "__main__":
    targets = [
        ("assets/images/forma_black_bottle.jpg", "assets/images/forma_black_bottle.png"),
        ("assets/images/forma_oat_bottle.jpg", "assets/images/forma_oat_bottle.png"),
        ("assets/images/forma_vanilla_bottle.jpg", "assets/images/forma_vanilla_bottle.png"),
        ("assets/images/forma_coffee_beans.jpg", "assets/images/forma_coffee_beans.png"),
        ("assets/images/forma_oats_cream.jpg", "assets/images/forma_oats_cream.png"),
        ("assets/images/forma_vanilla_caramel.jpg", "assets/images/forma_vanilla_caramel.png"),
        ("assets/images/forma_croissant.jpg", "assets/images/forma_croissant.png"),
        ("assets/images/forma_experience.jpg", "assets/images/forma_experience.png"),
    ]
    for inp, out in targets:
        if os.path.exists(inp):
            make_transparent(inp, out)
