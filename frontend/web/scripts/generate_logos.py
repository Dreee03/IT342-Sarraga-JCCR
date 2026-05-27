from PIL import Image
import shutil
import os

PUBLIC = os.path.join(os.path.dirname(__file__), '..', 'public')
BUILD = os.path.join(os.path.dirname(__file__), '..', 'build')
src = os.path.join(PUBLIC, 'CarRental Logo Bold.png')
if not os.path.exists(src):
    raise SystemExit('Source logo not found: ' + src)

im = Image.open(src).convert('RGBA')
im512 = im.resize((512,512), Image.LANCZOS)
im512.save(os.path.join(PUBLIC, 'logo512.png'), 'PNG')
im192 = im.resize((192,192), Image.LANCZOS)
im192.save(os.path.join(PUBLIC, 'logo192.png'), 'PNG')
im64 = im.resize((64,64), Image.LANCZOS)
im64.save(os.path.join(PUBLIC, 'favicon.ico'), format='ICO', sizes=[(64,64)])

shutil.copy(os.path.join(PUBLIC, 'logo512.png'), os.path.join(BUILD, 'logo512.png'))
shutil.copy(os.path.join(PUBLIC, 'logo192.png'), os.path.join(BUILD, 'logo192.png'))
shutil.copy(os.path.join(PUBLIC, 'favicon.ico'), os.path.join(BUILD, 'favicon.ico'))

print('Generated logo512.png, logo192.png, favicon.ico and copied to build/')
