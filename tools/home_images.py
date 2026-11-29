# 홈페이지 사진을 반응형 webp 로 만든다. (원본 폴더는 저장소 밖: /home/claude/hires)
import json, os, sys, time
from PIL import Image, ImageFilter
H = '/home/claude/hires'
A = '/mnt/user-data/attachments/527f3595-b6ac-5f2a-96ad-02fc6a736e0f'
OUT = os.path.join(os.path.dirname(__file__), '..', 'static', 'img', 'home')
MAN = os.path.join(os.path.dirname(__file__), '..', 'home', 'images.json')
SRC = {
 'hero': f'{H}/pdf/i-015-037.jpg', 'forum': f'{A}/bc8b9434-3_______6.jpg',
 'group': f'{H}/up/group.png', 'booth': f'{H}/up/booth.png', 'kids': f'{H}/up/kids.jpg', 'expo': f'{H}/up/expo.png',
 'naenara': f'{H}/up/naenara.png', 'dragon': f'{H}/up/dragon.png', 'jobs': f'{H}/up/jobs.png', 'gender': f'{H}/up/gender.png',
 'social': f'{H}/up/social.png', 'danyang': f'{H}/up/danyang.png',
 'gimje': f'{H}/pdf/i-035-113.jpg', 'cheorwon': f'{H}/pdf/i-035-114.jpg', 'gimje2': f'{H}/pdf/i-035-115.jpg', 'buyeo': f'{H}/pdf/i-036-121.jpg',
 'ceo': f'{A}/13b56902-_______.png', 'instagram': f'{H}/pdf/i-010-020.jpg', 'kogemcon': f'{H}/pdf/i-010-021.jpg',
}
FALLBACK = {'group': f'{H}/pdf/i-016-040.jpg', 'booth': f'{H}/pdf/i-017-044.jpg', 'expo': f'{H}/pdf/i-021-061.jpg', 'naenara': f'{H}/pdf/i-023-068.jpg',
 'dragon': f'{H}/site/07.jpg', 'jobs': f'{H}/site/08.jpg', 'gender': f'{H}/site/09.jpg', 'social': f'{H}/pdf/i-031-099.jpg', 'danyang': f'{H}/pdf/i-036-119.jpg'}
WIDTHS = [480, 800, 1200, 1600, 2000, 2400]
os.makedirs(OUT, exist_ok=True)
man = {}
for k, src in SRC.items():
    if not os.path.exists(src):
        src = FALLBACK[k]; print('임시 원본 사용:', k)
    im = Image.open(src).convert('RGB')
    W, Hh = im.size
    ws = [w for w in WIDTHS if w < W] + [min(W, 2400)]
    ws = sorted(set(ws))
    for f in os.listdir(OUT):
        if f.startswith(k + '-'): os.remove(os.path.join(OUT, f))
    for w in ws:
        h = round(Hh * w / W)
        r = im.resize((w, h), Image.LANCZOS) if w != W else im
        if w < W: r = r.filter(ImageFilter.UnsharpMask(radius=0.8, percent=40, threshold=2))
        r.save(os.path.join(OUT, f'{k}-{w}.webp'), 'WEBP', quality=84, method=6)
    man[k] = {'w': ws, 'width': ws[-1], 'height': round(Hh * ws[-1] / W)}
    print(k, (W, Hh), ws)
man['__v'] = time.strftime('%Y%m%d%H%M')
json.dump(man, open(MAN, 'w'), indent=1)
