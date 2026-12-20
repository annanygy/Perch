#!/bin/bash
set -euo pipefail
BASE="$1"
cp ThirdParty/Feather/LICENSE "$BASE/Resources/Feather.txt"
cp node_modules/three/LICENSE "$BASE/Resources/Three.txt"
version=$(plutil -extract CFBundleShortVersionString raw "$BASE/Info.plist")
build=$(plutil -extract CFBundleVersion raw "$BASE/Info.plist")
{
  printf '栖羽 · Perch %s（构建 %s）\n\n' "$version" "$build"
  plutil -extract NSHumanReadableCopyright raw "$BASE/Info.plist"
  printf '\n'
  cat NOTICE.txt
  printf '\n\n栖羽 · Perch\n\n'
  cat LICENSE
  printf '\nFeather\n\n'
  cat "$BASE/Resources/Feather.txt"
  printf '\nThree.js r187\n\n'
  cat "$BASE/Resources/Three.txt"
} > "$BASE/Resources/来源与许可.txt"
