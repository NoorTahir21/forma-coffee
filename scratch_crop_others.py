from PIL import Image

# Oats
im_oat = Image.open('assets/images/forma_oats_cream.png').convert('RGBA')
w, h = im_oat.size
# crop small oat flake from top-right
box_o1 = (w * 0.65, h * 0.1, w * 0.95, h * 0.35)
o1 = im_oat.crop(box_o1)
bb = o1.getbbox()
if bb:
    o1 = o1.crop(bb)
    o1.save('assets/images/oat_single_1.png')
    print('Oat 1 saved:', o1.size)

# crop small oat flake from bottom-left
box_o2 = (w * 0.05, h * 0.6, w * 0.35, h * 0.9)
o2 = im_oat.crop(box_o2)
bb = o2.getbbox()
if bb:
    o2 = o2.crop(bb)
    o2.save('assets/images/oat_single_2.png')
    print('Oat 2 saved:', o2.size)

# Vanilla
im_van = Image.open('assets/images/forma_vanilla_caramel.png').convert('RGBA')
w, h = im_van.size
# crop top right
box_v1 = (w * 0.6, h * 0.05, w * 0.95, h * 0.4)
v1 = im_van.crop(box_v1)
bb = v1.getbbox()
if bb:
    v1 = v1.crop(bb)
    v1.save('assets/images/vanilla_single_1.png')
    print('Vanilla 1 saved:', v1.size)

# crop bottom left
box_v2 = (w * 0.05, h * 0.65, w * 0.4, h * 0.95)
v2 = im_van.crop(box_v2)
bb = v2.getbbox()
if bb:
    v2 = v2.crop(bb)
    v2.save('assets/images/vanilla_single_2.png')
    print('Vanilla 2 saved:', v2.size)
