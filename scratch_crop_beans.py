from PIL import Image

im = Image.open('assets/images/forma_coffee_beans.png').convert('RGBA')
w, h = im.size

# Let's crop individual floating beans from corners
# 1. Top left bean
box1 = (300, 10, 480, 220)
b1 = im.crop(box1)
bbox1 = b1.getbbox()
if bbox1:
    b1 = b1.crop(bbox1)
    b1.save('assets/images/bean_single_1.png')
    print('Bean 1 saved:', b1.size)

# 2. Top right bean
box2 = (560, 20, 720, 240)
b2 = im.crop(box2)
bbox2 = b2.getbbox()
if bbox2:
    b2 = b2.crop(bbox2)
    b2.save('assets/images/bean_single_2.png')
    print('Bean 2 saved:', b2.size)

# 3. Far right bean
box3 = (750, 400, 950, 600)
b3 = im.crop(box3)
bbox3 = b3.getbbox()
if bbox3:
    b3 = b3.crop(bbox3)
    b3.save('assets/images/bean_single_3.png')
    print('Bean 3 saved:', b3.size)

# 4. Far left bean
box4 = (50, 450, 260, 650)
b4 = im.crop(box4)
bbox4 = b4.getbbox()
if bbox4:
    b4 = b4.crop(bbox4)
    b4.save('assets/images/bean_single_4.png')
    print('Bean 4 saved:', b4.size)
