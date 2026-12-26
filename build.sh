#!/usr/bin/env bash
# Butun saytni manbadan yig'ib, docs/ papkasiga joylaydi (GitHub Pages shu papkani ko'rsatadi).
# docs/index.html        Bilga platformasi (keyslar, sohalar, profil)
# docs/oyinlar/          MyNextJob o'yinlari (hokim, sudya, chegarachi, taksi haydovchisi, YPX xodimi, shifokor, o'qituvchi, ta'lim vaziri, soliq inspektori, bank kredit mutaxassisi, tadbirkor)
set -e
cd "$(dirname "$0")"
python3 manba/bilga/build.py docs server
python3 manba/kasb-sinovi/build.py
cp manba/kasb-sinovi/kasb-sinovi.html docs/oyinlar/index.html
mkdir -p docs/oyinlar/kasb && rm -f docs/oyinlar/kasb/*.webp && cp manba/kasb-sinovi/rasm/*.webp docs/oyinlar/kasb/   # MyNextJob: kasb egalarining rasmlari
( cd manba/hokim && npm install --no-audit --no-fund && node build.mjs && node build-taksi.mjs --faqat && node build-ypx.mjs && node build-shifokor.mjs && node build-oqituvchi.mjs && node build-talim.mjs && node build-soliq.mjs && node build-bank.mjs && node build-tadbirkor.mjs && node build-sudya.mjs )
cp manba/hokim/dist/hokim.js docs/oyinlar/hokim.js
rm -f docs/oyinlar/vazir.js   # moliya vaziri o'yini o'rniga sudya o'yini (foydalanuvchi qarori, 2026-12-24); uning manbasi (manba/hokim: src/vgame.js, vdata.js, vsim.js, vstage.js, ministry.js, vstory/) repoda qoldi
cp manba/hokim/dist/chegara.js docs/oyinlar/chegara.js
cp manba/hokim/dist/taksi.js docs/oyinlar/taksi.js
cp manba/hokim/dist/ypx.js docs/oyinlar/ypx.js
cp manba/hokim/musiqa-kalit.json docs/oyinlar/musiqa-kalit.json   # taksi va YPX musiqasi: YouTube qidiruvi kaliti (bo'sh bo'lsa, qidiruv o'chiq)
cp manba/hokim/firebase.json docs/oyinlar/firebase.json         # guruh bilan o'ynash: Firebase manzili (apiKey maxfiy emas; bo'sh bo'lsa, guruh o'yini o'chiq)
cp manba/hokim/dist/shifokor.js manba/hokim/dist/shifokor-*.js docs/oyinlar/   # shifokor: o'yin, xonalar va odamlar
cp manba/hokim/dist/oqituvchi.js manba/hokim/dist/oqituvchi-*.js manba/hokim/dist/kasb-odam.js docs/oyinlar/   # o'qituvchi: o'yin, maktab, hovli va odamlar; kasb-odam: bir nechta kasb uchun umumiy kattalar
cp manba/hokim/dist/talim.js manba/hokim/dist/talim-*.js manba/hokim/dist/idora-odam.js docs/oyinlar/   # ta'lim vaziri: o'yin, vazirlik, bog'cha va vazirlar; idora-odam: bir nechta kasb uchun umumiy idora xodimlari (maktab sahnalari o'qituvchi fayllaridan)
cp manba/hokim/dist/soliq.js manba/hokim/dist/soliq-xona.js manba/hokim/dist/dokon-xona.js manba/hokim/dist/sex-xona.js manba/hokim/dist/savdo-odam.js manba/hokim/dist/kiyim-odam.js docs/oyinlar/   # soliq inspektori: o'yin, inspeksiya, do'kon, sex; savdo-odam: bir nechta kasb uchun umumiy savdo odamlari
cp manba/hokim/dist/bank.js manba/hokim/dist/bank-xona.js docs/oyinlar/   # bank kredit mutaxassisi: o'yin va filial; do'kon, sex va odamlari soliq inspektoridan, uy xonasi shifokordan, o'quvchilari o'qituvchidan
cp manba/hokim/dist/tadbirkor.js manba/hokim/dist/kafe-xona.js manba/hokim/dist/kafe-odam.js docs/oyinlar/   # tadbirkor: o'yin, kafe (bo'sh xona va tayyor kafe) va odamlari; bank filiali bankdan, uy xonasi shifokordan
cp manba/hokim/dist/sudya.js manba/hokim/dist/sud-xona.js manba/hokim/dist/sud-odam.js docs/oyinlar/   # sudya: o'yin, sud binosi (zal, sudyaning xonasi, advokatlik byurosi, yo'lak) va libosdagi odamlari; uy xonasi shifokordan, qolgan odamlari shahar, kasb, idora, savdo, talim, oqituvchi fayllaridan
rm -f docs/oyinlar/shahar-*.js
cp manba/hokim/dist/shahar-*.js docs/oyinlar/   # YPX va taksi: haqiqiy Toshkent xaritasi, rasmlar va modellar (shifokor ham odam va uy modellarini shundan oladi)
echo "Tayyor: docs/ yangilandi"
