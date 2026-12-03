#!/bin/sh
# Builds the OpenInBrave helper app into ~/Applications and registers the
# openinbrave:// link type with macOS. Run once; rerun after editing the script.
set -eu

here=$(cd "$(dirname "$0")" && pwd)
app="$HOME/Applications/OpenInBrave.app"
plist="$app/Contents/Info.plist"

mkdir -p "$HOME/Applications"
rm -rf "$app"
osacompile -o "$app" "$here/OpenInBrave.applescript"

plutil -replace CFBundleIdentifier -string "local.openinbrave" "$plist"
plutil -replace LSUIElement -bool true "$plist"
plutil -replace CFBundleURLTypes -json \
  '[{"CFBundleURLName":"Open in Brave","CFBundleURLSchemes":["openinbrave"]}]' "$plist"

# Editing Info.plist breaks the applet's signature: sign it again (ad hoc).
codesign --force --deep --sign - "$app"

/System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister -f "$app"

echo "Installed $app"
