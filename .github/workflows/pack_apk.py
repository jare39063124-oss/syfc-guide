import zipfile, os
apk = 'build/demo-unsigned.apk'
base = 'android-demo/app/src/main'
with zipfile.ZipFile(apk, 'a', zipfile.ZIP_DEFLATED) as z:
    z.write('build/dex/classes.dex', 'classes.dex')
    for root, dirs, files in os.walk(base + '/assets'):
        for f in files:
            full = os.path.join(root, f)
            arc = os.path.relpath(full, base).replace(os.sep, '/')
            z.write(full, arc)
print('packed')
