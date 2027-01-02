#!/bin/sh
# Publishes the app sites built by build.py. Without arguments: all of them.
cd "$(dirname "$0")/../_sites" || exit 1
for s in ${*:-imsakiye qiblacompass yagia-radio yagia-iptv patmos-bible sinefilm}; do
  case $s in
    imsakiye) p=cami-90dcb ;; qiblacompass) p=qiblafinder-5f9d0 ;; yagia-radio) p=radio-yagia ;;
    yagia-iptv) p=iptv-e6d6a ;; patmos-bible) p=the-holy-bible-a8969 ;; sinefilm) p=sinefilm-app ;; *) echo "unknown site $s"; exit 1 ;;
  esac
  firebase deploy --only "hosting:$s" --project "$p" --non-interactive | grep -E "release complete|rror" &
done
wait
