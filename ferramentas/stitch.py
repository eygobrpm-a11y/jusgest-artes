import sys
from PIL import Image
# usage: stitch.py out W H x,y:path ...
out,W,H=sys.argv[1],int(sys.argv[2]),int(sys.argv[3])
c=Image.new('RGB',(W,H))
for a in sys.argv[4:]:
    xy,p=a.split(':',1);x,y=map(int,xy.split(','))
    c.paste(Image.open(p).convert('RGB'),(x,y))
c.save(out,quality=95);print(out,c.size)
