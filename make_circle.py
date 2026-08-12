import PIL.Image
import PIL.ImageDraw
import os

img = PIL.Image.open("public/profile.jpg")
# Make it square first
size = min(img.size)
img = img.crop(((img.size[0] - size) // 2, (img.size[1] - size) // 2, (img.size[0] + size) // 2, (img.size[1] + size) // 2))

# Resize to something reasonable for a favicon
img = img.resize((256, 256), PIL.Image.Resampling.LANCZOS)

mask = PIL.Image.new("L", img.size, 0)
draw = PIL.ImageDraw.Draw(mask)
draw.ellipse((0, 0) + img.size, fill=255)

result = PIL.Image.new("RGBA", img.size, (0,0,0,0))
result.paste(img, (0,0), mask=mask)

result.save("app/icon.png")
if os.path.exists("app/icon.jpg"):
    os.remove("app/icon.jpg")
