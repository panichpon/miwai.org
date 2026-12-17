#!/usr/bin/env python3
"""Build clean production dist/ folder for MIWAI.ORG with automatic cache-busting and optional versioned ZIP."""
import argparse
import hashlib
import os
import re
import shutil
import xml.etree.ElementTree as ET
import zipfile

ROOT = os.path.dirname(os.path.abspath(__file__))
DIST = os.path.join(ROOT, 'dist')
RELEASES = os.path.join(ROOT, 'releases')
HTML_FILES = ['index.html', 'about.html', 'committee.html', 'previous.html', 'news.html']


def short_hash(filepath: str) -> str:
    h = hashlib.md5()
    with open(filepath, 'rb') as f:
        h.update(f.read())
    return h.hexdigest()[:8]


def build():
    if os.path.exists(DIST):
        shutil.rmtree(DIST)

    os.makedirs(os.path.join(DIST, 'css'), exist_ok=True)
    os.makedirs(os.path.join(DIST, 'js'), exist_ok=True)
    os.makedirs(os.path.join(DIST, 'assets', 'images'), exist_ok=True)

    # Copy CSS, JS, robots.txt, sitemap.xml
    shutil.copy2(os.path.join(ROOT, 'css', 'style.css'), os.path.join(DIST, 'css', 'style.css'))
    shutil.copy2(os.path.join(ROOT, 'js', 'main.js'), os.path.join(DIST, 'js', 'main.js'))
    for f in ('robots.txt', 'sitemap.xml'):
        shutil.copy2(os.path.join(ROOT, f), os.path.join(DIST, f))

    # Compute content hashes for cache-busting
    css_hash = short_hash(os.path.join(DIST, 'css', 'style.css'))
    js_hash = short_hash(os.path.join(DIST, 'js', 'main.js'))

    # Collect & copy only actively referenced images (including onerror fallbacks)
    referenced_assets = set()
    for f in HTML_FILES:
        txt = open(os.path.join(ROOT, f), encoding='utf-8').read()
        for val in re.findall(r'assets/images/[A-Za-z0-9._-]+', txt):
            referenced_assets.add(val)

    asset_hashes = {}
    for rel in sorted(referenced_assets):
        src = os.path.join(ROOT, rel.replace('/', os.sep))
        dst = os.path.join(DIST, rel.replace('/', os.sep))
        assert os.path.exists(src), f'Missing referenced asset: {src}'
        shutil.copy2(src, dst)
        asset_hashes[rel] = short_hash(dst)

    # Copy HTML files into dist/ with ?v=<hash> cache-busting on CSS, JS, and key images
    bust_targets = {
        'css/style.css': css_hash,
        'js/main.js': js_hash,
        'assets/images/miwai-logo-dark.svg': asset_hashes.get('assets/images/miwai-logo-dark.svg', ''),
        'assets/images/miwai-logo-light.svg': asset_hashes.get('assets/images/miwai-logo-light.svg', ''),
        'assets/images/miwai-favicon.svg': asset_hashes.get('assets/images/miwai-favicon.svg', ''),
        'assets/images/ai-robot-face.jpg': asset_hashes.get('assets/images/ai-robot-face.jpg', ''),
    }

    for f in HTML_FILES:
        txt = open(os.path.join(ROOT, f), encoding='utf-8').read()
        for path_str, h in bust_targets.items():
            if not h:
                continue
            # Replace href/src="path" (with or without an existing ?v=...)
            pattern = re.compile(r'((?:href|src)=")' + re.escape(path_str) + r'(?:\?v=[a-f0-9]+)?(")')
            txt = pattern.sub(rf'\1{path_str}?v={h}\2', txt)
        with open(os.path.join(DIST, f), 'w', encoding='utf-8') as out:
            out.write(txt)

    # Verify all local links, assets, anchors, and sitemap.xml inside dist/
    ids_by_file = {}
    for f in HTML_FILES:
        txt = open(os.path.join(DIST, f), encoding='utf-8').read()
        ids_by_file[f] = set(re.findall(r'id="([^"]+)"', txt))

    errors = []
    checked = 0
    for f in HTML_FILES:
        txt = open(os.path.join(DIST, f), encoding='utf-8').read()
        for attr in ('href', 'src'):
            for val in re.findall(attr + r'="([^"]+)"', txt):
                checked += 1
                if val.startswith(('http://', 'https://', 'mailto:', '#')):
                    continue
                path_part, _, frag = val.partition('#')
                path_clean = path_part.split('?')[0]
                full = os.path.join(DIST, path_clean.replace('/', os.sep))
                if not os.path.exists(full):
                    errors.append(f'{f}: missing {attr}={val}')
                elif frag and path_clean in ids_by_file and frag not in ids_by_file[path_clean]:
                    errors.append(f'{f}: missing anchor #{frag} in {path_clean}')

    ET.parse(os.path.join(DIST, 'sitemap.xml'))

    total_files = 0
    total_bytes = 0
    for dirpath, _, filenames in os.walk(DIST):
        for fn in filenames:
            total_files += 1
            total_bytes += os.path.getsize(os.path.join(dirpath, fn))

    print(f'Built dist/ cleanly: {total_files} files, {total_bytes/1024:.1f} KB total')
    print(f'Cache-bust hashes: style.css?v={css_hash} | main.js?v={js_hash}')
    print(f'Checked {checked} href/src links in dist/ -> Errors: {len(errors)}')
    for e in errors:
        print('  -', e)
    assert not errors, 'Verification failed!'


def package_zip(version: str) -> str:
    os.makedirs(RELEASES, exist_ok=True)
    safe_ver = re.sub(r'[^A-Za-z0-9._-]', '-', version.strip())
    zip_name = f'miwai-org-{safe_ver}.zip'
    zip_path = os.path.join(RELEASES, zip_name)
    with zipfile.ZipFile(zip_path, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        for dirpath, _, filenames in os.walk(DIST):
            for fn in sorted(filenames):
                full_path = os.path.join(dirpath, fn)
                arcname = os.path.relpath(full_path, DIST).replace(os.sep, '/')
                zf.write(full_path, arcname)
    size_kb = os.path.getsize(zip_path) / 1024
    print(f'Packaged release zip: releases/{zip_name} ({size_kb:.1f} KB)')
    return zip_path


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description='Build clean dist/ for MIWAI.ORG')
    parser.add_argument('--version', '-v', help='Version tag for zip package (e.g. v1.0.0)')
    parser.add_argument('--zip', action='store_true', help='Also package dist/ into releases/miwai-org-<version>.zip')
    args = parser.parse_args()

    build()
    if args.zip or args.version:
        package_zip(args.version or 'latest')
