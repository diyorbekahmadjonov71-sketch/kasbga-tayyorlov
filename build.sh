#!/usr/bin/env bash
# Butun saytni manbadan yig'ib, docs/ papkasiga joylaydi (GitHub Pages shu papkani ko'rsatadi).
# docs/index.html        Bilga platformasi (keyslar, sohalar, profil)
# docs/oyinlar/          Kasb sinovi o'yinlari (hokim, vazir, chegarachi, taksi haydovchisi, YPX xodimi, shifokor, o'qituvchi, ta'lim vaziri va boshqalar)
set -e
cd "$(dirname "$0")"
python3 manba/bilga/build.py docs server
python3 manba/kasb-sinovi/build.py
cp manba/kasb-sinovi/kasb-sinovi.html docs/oyinlar/index.html
mkdir -p docs/oyinlar/kasb && cp manba/kasb-sinovi/rasm/*.webp docs/oyinlar/kasb/   # MyNextJob: kasb egalarining rasmlari
( cd manba/hokim && npm install --no-audit --no-fund && node build.mjs && node build-taksi.mjs --faqat && node build-ypx.mjs && node build-shifokor.mjs && node build-oqituvchi.mjs && node build-talim.mjs )
cp manba/hokim/dist/hokim.js docs/oyinlar/hokim.js
cp manba/hokim/dist/vazir.js docs/oyinlar/vazir.js
cp manba/hokim/dist/chegara.js docs/oyinlar/chegara.js
cp manba/hokim/dist/taksi.js docs/oyinlar/taksi.js
cp manba/hokim/dist/ypx.js docs/oyinlar/ypx.js
cp manba/hokim/dist/shifokor.js manba/hokim/dist/shifokor-*.js docs/oyinlar/   # shifokor: o'yin, xonalar va odamlar
cp manba/hokim/dist/oqituvchi.js manba/hokim/dist/oqituvchi-*.js manba/hokim/dist/kasb-odam.js docs/oyinlar/   # o'qituvchi: o'yin, maktab, hovli va odamlar; kasb-odam: bir nechta kasb uchun umumiy kattalar
cp manba/hokim/dist/talim.js manba/hokim/dist/talim-*.js manba/hokim/dist/idora-odam.js docs/oyinlar/   # ta'lim vaziri: o'yin, vazirlik, bog'cha va vazirlar; idora-odam: bir nechta kasb uchun umumiy idora xodimlari (maktab sahnalari o'qituvchi fayllaridan)
rm -f docs/oyinlar/shahar-*.js
cp manba/hokim/dist/shahar-*.js docs/oyinlar/   # YPX va taksi: haqiqiy Toshkent xaritasi, rasmlar va modellar (shifokor ham odam va uy modellarini shundan oladi)
echo "Tayyor: docs/ yangilandi"
