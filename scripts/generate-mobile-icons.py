import os
import json
from PIL import Image

ICON_SRC = 'public/art/app-icon.png'
img = Image.open(ICON_SRC).convert('RGBA')

# Android mipmap icons
android_sizes = {
    'mipmap-mdpi': 48,
    'mipmap-hdpi': 72,
    'mipmap-xhdpi': 96,
    'mipmap-xxhdpi': 144,
    'mipmap-xxxhdpi': 192,
}
android_res = 'android/app/src/main/res'
if os.path.isdir(android_res):
    for folder, size in android_sizes.items():
        out_dir = os.path.join(android_res, folder)
        os.makedirs(out_dir, exist_ok=True)
        resized = img.resize((size, size), Image.Resampling.LANCZOS)
        resized.save(os.path.join(out_dir, 'ic_launcher.png'))
        resized.save(os.path.join(out_dir, 'ic_launcher_round.png'))
        resized.save(os.path.join(out_dir, 'ic_launcher_foreground.png'))
    print('ANDROID ICONS UPDATED')

# iOS AppIcon.appiconset
ios_icon_dir = 'ios/App/App/Assets.xcassets/AppIcon.appiconset'
if os.path.isdir(ios_icon_dir):
    resized = img.convert('RGB').resize((1024, 1024), Image.Resampling.LANCZOS)
    resized.save(os.path.join(ios_icon_dir, 'AppIcon-512@2x.png'))
    contents = {
        "images": [
            {
                "filename": "AppIcon-512@2x.png",
                "idiom": "universal",
                "platform": "ios",
                "size": "1024x1024"
            }
        ],
        "info": {"author": "xcode", "version": 1}
    }
    with open(os.path.join(ios_icon_dir, 'Contents.json'), 'w', encoding='utf-8') as f:
        json.dump(contents, f, indent=2)
    print('IOS ICON UPDATED')
