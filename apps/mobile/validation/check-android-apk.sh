#!/bin/sh
# Validate the packaged release manifest, including permissions from merged libraries.
set -eu
: "${ANDROID_HOME:?Set ANDROID_HOME to the installed Android SDK}"
apk=${1:?Usage: check-android-apk.sh path/to/app-release.apk}
aapt="$ANDROID_HOME/build-tools/36.0.0/aapt"
permissions=$($aapt dump permissions "$apk")
manifest=$($aapt dump xmltree "$apk" AndroidManifest.xml)
if printf '%s\n' "$permissions" | grep -E "uses-permission: name='android\.permission\.(INTERNET|READ_EXTERNAL_STORAGE|WRITE_EXTERNAL_STORAGE|SYSTEM_ALERT_WINDOW|VIBRATE)'"; then
  echo 'Forbidden permission found in release APK' >&2
  exit 1
fi
if ! printf '%s\n' "$manifest" | grep -E 'android:allowBackup\([^)]*\)=\(type 0x12\)0x0' >/dev/null; then
  echo 'Android backup is not explicitly disabled' >&2
  exit 1
fi
printf '%s\n' 'Android release manifest security checks passed.'
