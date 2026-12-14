"""Runs in the GitHub build after `npx cap add android`.
Adds the GrowWWW icons, splash and theme, sets the version, and signs release builds
with the upload key stored in the repository secrets."""
import os, re, shutil, pathlib

root = pathlib.Path(__file__).resolve().parent.parent
android = root / "android"
res_src = root / "android-res"
res_dst = android / "app/src/main/res"

for p in res_src.rglob("*"):
    if p.is_file():
        dst = res_dst / p.relative_to(res_src)
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(p, dst)

version_name = os.environ.get("VERSION_NAME", "1.0.0")
version_code = os.environ.get("VERSION_CODE", "1")

gradle = android / "app/build.gradle"
g = gradle.read_text()
g = re.sub(r"versionCode \d+", f"versionCode {version_code}", g)
g = re.sub(r'versionName "[^"]*"', f'versionName "{version_name}"', g)

signing = '''
    signingConfigs {
        debug {
            // Fixed test key kept in the repo, so each new test APK installs over the last one.
            storeFile file("../../debug.keystore")
            storePassword "android"
            keyAlias "androiddebugkey"
            keyPassword "android"
        }
        release {
            def ks = System.getenv("UPLOAD_KEYSTORE_PATH")
            if (ks) {
                storeFile file(ks)
                storePassword System.getenv("UPLOAD_KEYSTORE_PASSWORD")
                keyAlias System.getenv("UPLOAD_KEY_ALIAS")
                keyPassword System.getenv("UPLOAD_KEY_PASSWORD")
            }
        }
    }
'''
g = g.replace("    buildTypes {", signing + "    buildTypes {", 1)
g = re.sub(r"(release \{\n)(\s*minifyEnabled)", r'\1            if (System.getenv("UPLOAD_KEYSTORE_PATH")) { signingConfig signingConfigs.release }\n\2', g, count=1)
gradle.write_text(g)
print(g)
