#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
output="${PERCH_OUTPUT:-Release}"
mkdir -p build/modules "$output"
npm run check
APP="$output/栖羽.app"
BASE="$APP/Contents"
mkdir -p "$BASE/MacOS" "$BASE/Resources/Forest"
flags=(-module-cache-path build/modules -target arm64-apple-macos14.0 -warnings-as-errors)
swiftc "${flags[@]}" -O Sources/Desktop.swift Tests/DesktopTest.swift -o build/desktop-test
build/desktop-test
if [[ ! -f build/Perch.icns || Sources/Mark.swift -nt build/Perch.icns || Tools/Icon.swift -nt build/Perch.icns ]]; then
  swiftc "${flags[@]}" Sources/Mark.swift Tools/Icon.swift -o build/icon
  build/icon
  iconutil -c icns build/Perch.iconset -o build/Perch.icns
fi
cp build/Perch.icns "$BASE/Resources/Perch.icns"
node Tools/bundle.mjs "$BASE/Resources/Forest/habitat.js"
cp Assets/index.html "$BASE/Resources/Forest/index.html"
cp Assets/Info.plist "$BASE/Info.plist"
plutil -lint "$BASE/Info.plist"
bash Tools/licenses.sh "$BASE"
swiftc "${flags[@]}" -O -whole-module-optimization Sources/*.swift -o build/Perch
cp build/Perch "$BASE/MacOS/Perch.new"
mv -f "$BASE/MacOS/Perch.new" "$BASE/MacOS/Perch"
codesign --force --sign - --timestamp=none --identifier local.ygy.perch "$APP"
codesign --verify --strict --deep --verbose=2 "$APP"
ditto -c -k --keepParent --norsrc "$APP" "$output/栖羽-Mac-arm64.zip"
unzip -tq "$output/栖羽-Mac-arm64.zip"
