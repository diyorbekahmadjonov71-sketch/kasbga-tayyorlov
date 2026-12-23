# Loyiha qoidalari (Claude uchun)

Bu repoda ikkita Claude akkaunti ishlaydi. Chatlar va Claude xotirasi akkauntlar o'rtasida o'tmaydi, shuning uchun loyiha haqida bilish kerak bo'lgan hamma narsa shu faylda, `HOLAT.md` da (nima tayyor, 3D o'yinlar qanday tuzilgan, yangi 3D kasb qo'shish yo'li) va `README.md` da. Ishni boshlashdan oldin uchalasini ham o'qing.

Foydalanuvchi bilan o'zbek tilida (lotin yozuvida) gaplashing.

## Tuzilma qisqacha

- `docs/` — tayyor sayt: `index.html` (Bilga platformasi), `oyinlar/` (MyNextJobs o'yinlari). Bu yig'ilgan natija, qo'lda tahrirlanmaydi.
- `manba/bilga/` — Bilga platformasi manbasi (`src/`, `i18n/`, `test/`, `build.py`).
- `manba/kasb-sinovi/` — MyNextJobs menyusi (kasb egalari aylanasi) va 2D kasb sinovlari (`src.html`, `d1.js`–`d3.js`, `mnj.js`, `engine.js`, `sc.js`, `scenes.js`, rasmlar `rasm/`). Papka nomi eskicha qolgan. `kasb-sinovi.html` shulardan yig'iladi, uni qo'lda tahrirlamang.
- `manba/hokim/` — 3D o'yinlar: hokim, vazir, chegarachi (`build.mjs`; faqat chegarachi: `node build.mjs --chegara`; chegarachi YPX ning `shahar-*.js` fayllarini ishlatadi, batafsil `HOLAT.md` da), YPX xodimi (`build-ypx.mjs`; `src/ypx.js`, `ypxdata.js`, `ypxhome.js` va haqiqiy Toshkent shahri `src/sh*.js`; rasm va modellari `assets/shahar/`, tushuntirish `HOLAT.md` da), taksi haydovchisi (`build-taksi.mjs`; `src/taksi.js`, `taksidata.js`, Cobalt mashinasi `shtaksi.js`; shahri YPX bilan umumiy), shifokor (`build-shifokor.mjs`; `src/shif*.js`, xonalari `shklinika.js`, `shmahalla.js`, ichki xona asbobi `shichki.js`, `shichyur.js`, `shui.js`; rasm va yorug'ligi `assets/klinika/`, `assets/mahalla/`) va o'qituvchi (`build-oqituvchi.mjs`; `src/oq*.js`, maktab va hovli `shmaktab.js`, `shmhovli.js`; `assets/maktab/`). Ta'lim vaziri (`build-talim.mjs`; `src/talim.js`, `tv*.js`, vazirlik `shvazir.js`, bog'cha `shbogcha.js`; maktab sahnalari o'qituvchidan: `oqxona.js`, `oqsinf.js`; `assets/vazirlik/`, `assets/bogcha/`). Soliq inspektori (`build-soliq.mjs`; `src/soliq.js`, `sol*.js`, xonalari `shsoliq.js`, `shdokon.js`, `shsex.js`; `assets/soliq/`, `assets/dokon/`, `assets/sex/`, `assets/savdo/`, `assets/kiyim/`). Bank kredit mutaxassisi (`build-bank.mjs`; `src/bank.js`, `bk*.js`, filiali `shbank.js`; do'kon, sex va odamlari soliqdan, mijozning uyi shifokordan (`shmahalla.js`), o'quvchilari o'qituvchidan; `assets/bank/`). Tadbirkor (`build-tadbirkor.mjs`; `src/tadbirkor.js`, `kf*.js`, kafesi `shkafe.js` ikki holatda; bank filiali bankdan; `assets/kafe/`). `src/shhafta.js` — o'qituvchi va undan keyingi kasblar uchun umumiy dvigatel, `src/kasbish.js` — soliq va undan keyingi kasblar uchun umumiy vaziyat turlari.
- `server/` — Bilga serveri (yig'ilgan).

## Yig'ish va tekshirish

- Hammasini yig'ish: `./build.sh` (Bilga, MyNextJobs menyusi, 3D o'yinlar, keyin `docs/` yangilanadi).
- Faqat Bilga: `python3 manba/bilga/build.py docs server`.
- Faqat MyNextJobs menyusi: `python3 manba/kasb-sinovi/build.py`, keyin `cp manba/kasb-sinovi/kasb-sinovi.html docs/oyinlar/index.html` va `cp manba/kasb-sinovi/rasm/*.webp docs/oyinlar/kasb/`.
- Faqat taksi o'yini: `cd manba/hokim && npm install && node build-taksi.mjs`, keyin `cp dist/taksi.js dist/shahar-*.js musiqa-kalit.json ../../docs/oyinlar/`.
- Faqat YPX o'yini: `cd manba/hokim && npm install && node build-ypx.mjs`, keyin `cp dist/ypx.js dist/shahar-*.js musiqa-kalit.json ../../docs/oyinlar/`.
- Faqat shifokor o'yini: `cd manba/hokim && npm install && node build-shifokor.mjs`, keyin `cp dist/shifokor*.js ../../docs/oyinlar/`.
- Faqat o'qituvchi o'yini: `cd manba/hokim && npm install && node build-oqituvchi.mjs`, keyin `cp dist/oqituvchi*.js dist/kasb-odam.js ../../docs/oyinlar/`.
- Faqat ta'lim vaziri o'yini: `cd manba/hokim && npm install && node build-talim.mjs`, keyin `cp dist/talim*.js dist/idora-odam.js ../../docs/oyinlar/` (o'qituvchi fayllari ham kerak).
- Faqat soliq inspektori o'yini: `cd manba/hokim && npm install && node build-soliq.mjs`, keyin `cp dist/soliq*.js dist/dokon-xona.js dist/sex-xona.js dist/savdo-odam.js dist/kiyim-odam.js ../../docs/oyinlar/` (o'qituvchi va ta'lim vaziri fayllari ham kerak).
- Faqat bank o'yini: `cd manba/hokim && npm install && node build-bank.mjs`, keyin `cp dist/bank.js dist/bank-xona.js ../../docs/oyinlar/` (soliq, shifokor, o'qituvchi va ta'lim vaziri fayllari ham kerak; `assets/kiyim` o'zgargan bo'lsa, `kiyim-odam.js` ni `build-soliq.mjs` yig'adi).
- Faqat tadbirkor o'yini: `cd manba/hokim && npm install && node build-tadbirkor.mjs`, keyin `cp dist/tadbirkor.js dist/kafe-xona.js dist/kafe-odam.js ../../docs/oyinlar/` (bank, soliq, shifokor, o'qituvchi va ta'lim vaziri fayllari ham kerak).
- Bilga testlari (Playwright, Chrome): saytni `python3 -m http.server 8766` bilan oching, so'ng `manba/bilga/test/*.py`; mantiq testlari `node manba/bilga/test/tiers-core.cjs`, server testi `node manba/bilga/test/server-test.mjs`.
- 3D o'yinlarni sinash sahifalari `manba/hokim/test/pages/` da: ularni `manba/hokim/dist/` ga ko'chirib, o'sha yerda `python3 -m http.server 8777` ni oching.
- Taksi o'yini testlari (`tk.html` ni `dist/` ga ko'chiring): `manba/hokim/test/tk/hafta.py` (butun hafta), `qoida.py` (yoqilg'i, haydash, kamera jarimasi), `korinish.py` (ekran rasmlari: tashqari, kabina, telefon, tun), `musiqa.py` (musiqa: qidiruv, navbat, kichik pleyer, kabinadagi ekran; YPX ham; `tk-csp.html` ham kerak).
- YPX testlari: `manba/hokim/test/yp/hafta.py` (butun hafta; `TEZKOR=1` tezkor mashinada, `HAFTA=1..3` qaysi hafta rejasi), `tezkor.py` va `node test/yp/tezkor-fizika.mjs` (tezkor patrul mashinasi), `tugma.py` (klaviatura va telefon tugmalari), `qadam.py` (bitta sahna), `uy.py` (uydagi kechqurun), `node test/yp/harakat2.mjs 40` (harakat: to'qnashuv 0 bo'lishi kerak); batafsil `HOLAT.md` da.
- Shifokor testlari (`sf.html` ni `dist/` ga ko'chiring): `manba/hokim/test/sf/hafta.py` (butun hafta; `YAXSHI=1|0.6|0`, `TIL`, `AYOL`), `korinish.py` (ekran rasmlari); batafsil `HOLAT.md` da.
- O'qituvchi va `shhafta.js` dvigatelidagi keyingi kasblar testlari: `manba/hokim/test/umum/hafta.py` va `korinish.py` (`OYIN=oq`, `tv`, `sq`, `bk` yoki `kf`; `oq.html`, `tv.html`, `sq.html`, `bk.html`, `kf.html` ni `dist/` ga ko'chiring); batafsil `HOLAT.md` da.
- Hokim o'yini harakati: `cd manba/hokim && node test/hokim/yol.mjs` (yo'l topish) va `python3 test/hokim/avtobus.py 14` (avtobus sayohatlari, piyodalar): hamma xato 0 bo'lishi kerak.

## Kod qoidalari

- Bilga JS kodida bitta tirnoq (`'`) ishlatilmaydi: build matndagi `'` belgisini o'zbekcha ʻ va ʼ ga aylantiradi. Satrlar uchun `"..."` yoki `` `...` `` ishlating.
- Bilga'ga yangi matn qo'shsangiz, ruscha va inglizcha tarjimasini `manba/bilga/i18n/extra.txt` ga `uz|ru|en` qatori qilib qo'shing. Son uchun `{0#}`, ko'plik shakllari uchun `{0#|bir|ikki|besh}`.
- `docs/` dagi fayllarni qo'lda o'zgartirmang, manbani o'zgartirib qayta yig'ing.

## Mazmun qoidalari

1. O'ylab topilgan narsa haqiqiy deb ko'rsatilmaydi. Misol yoki namuna bo'lsa, «namuna» deb belgilanadi.
2. Real firmalar «hamkor» deb ko'rsatilmaydi. O'quv firmalari «o'quv firmasi» deb yozilgan; namuna dasturlar ommaga ko'rinmaydi (faqat administrator va `@bilga.demo` hisoblari ko'radi).
3. Dastur necha hafta davom etishi yozilmaydi. Tashqi vakansiyalarda maosh ko'rsatilmaydi.
4. BILGA: Believe, Identify, Learn, Grow, Achieve. Shior: «Sinovdan — tanlovga».
5. O'yinlarda real amaldorlarning ismi ishlatilmaydi.
6. Jarima, tarif, narx va statistika faqat manbasi va sanasi bilan beriladi; taxminiy raqam «taxminiy» deb yoziladi. Taksi o'yinining raqamlari manbalari bilan `manba/hokim/src/taksidata.js` da va o'yindagi «Qoidalar» oynasida.
7. Foydalanuvchi so'ramagan bo'lim, ustun yoki element qo'shilmaydi. Taklif bo'lsa, chatda aytiladi.
8. Ish beruvchilar sahifasidagi Bilga jamoasi emaili hali yo'q (`BILGA_EMAIL` bo'sh). Foydalanuvchi bergandan keyin qo'yiladi.
9. O'yinlar uch tilda bo'ladi: o'zbek (lotin, asosiy), rus va ingliz. Til tanlovi Bilga bilan bir xil kalitda saqlanadi (`localStorage` dagi `bilga-lang`: `uz`, `ru`, `en`), shuning uchun Bilga'dan ochilgan o'yin o'sha tilda boshlanadi.
10. O'yinlarda odamlar bino ichidan o'tmaydi, avtobus faqat o'z yo'nalishida yuradi va mahalla ko'chalariga kirmaydi, mashinalar bir-birining ichidan o'tmaydi.
11. YPX o'yinidagi Toshkent xaritasi OpenStreetMap'dan: «© OpenStreetMap contributors» yozuvi o'yinda qoladi. Yandex yoki Google xaritalaridan ko'chirilmaydi (litsenziyasi ruxsat bermaydi). Yangi model yoki rasm faqat ochiq litsenziyali yoki shu loyiha uchun yaratilgan bo'ladi va `LICENSES.txt` ga yoziladi.
12. O'yinlar to'plamining nomi MyNextJobs (foydalanuvchi qarori, 2026-12-23; avval «Kasb sinovi», keyin «MyNextJob»). Havola ulashilganda ham shu nom chiqadi: sahifa sarlavhasi, `og:title` va Claude'dagi artefakt nomi MyNextJobs. Bosh sahifada kasb egalari aylana bo'lib turadi, chapga-o'ngga surib tanlanadi, yonida kasb haqida ma'lumot va «O'yinda nimalarni o'rganasiz» chiqadi. Papka nomlari va natijalar kaliti (`localStorage` dagi `kasb-sinovi-v1`) eskicha qoladi, aks holda o'yinchilarning natijalari yo'qoladi.

## Ikki akkaunt bilan ishlash tartibi

- Ishni boshlashdan oldin `git pull`.
- 1-akkaunt: Bilga (`manba/bilga`). 2-akkaunt: o'yinlar (`manba/hokim`, `manba/kasb-sinovi`). Boshqa qismga tegish kerak bo'lsa, avval foydalanuvchi bilan kelishiladi.
- Taksi o'yinini haqiqiy Toshkent shahriga 1-akkaunt ko'chirgan edi (foydalanuvchi qarori, 2026-12-22; 9-pull request `main` ga qo'shilgan, istisno tugadi). `shdunyo.js` dagi `car` va `patrol: false` sozlamalari YPX'ni o'zgartirmaydi. `shodam.js`, `shuy.js`, `shxona.js` ni YPX, taksi va hamma xona o'yinlari (shifokor, o'qituvchi, ta'lim vaziri, soliq inspektori, bank, tadbirkor) birga ishlatadi, `shichki.js`, `shichyur.js`, `shui.js`, `ichki.css` ni hamma xona o'yinlari, `shhafta.js`, `shmebel.js`, `shbelgi.js`, `kasb.css` ni o'qituvchi, ta'lim vaziri, soliq inspektori, bank va tadbirkor, `shvkrasm.js` ni ta'lim vaziri, soliq inspektori, bank va tadbirkor, `kasbish.js`, `kasbish.css`, `shxizmat.js`, `shsrasm.js`, `shbosh.js` ni soliq inspektori, bank va tadbirkor, `shbank.js`, `shbkrasm.js` ni bank va tadbirkor, `shdokon.js`, `shsex.js` ni soliq inspektori va bank, `shmahalla.js` ni shifokor va bank, `oqsinf.js`, `oqxona.js` ni o'qituvchi va ta'lim vaziri: o'zgartirsangiz, hammasini qayta yig'ib sinang.
- Istisno (foydalanuvchi qarori, 2026-12-23): taksi va YPX o'yinlariga musiqa pleyerini (`src/musiqa.js`) 1-akkaunt qo'shdi (branch `oyin/musiqa`). `taksi.js` va `ypx.js` da faqat uch qator o'zgargan: import, `createMusic(...)` va `labels()` ichida `music.labels()`. 2026-12-23 kechqurun (foydalanuvchi so'rovi, branch `oyin/musiqa-2`): pleyer kichik (200×200), kabinada markaziy ekran ustida (`drawWorld()` oxirida `music.follow(...)`, `shkabina.js` dagi `screen`), o'yin ichida qo'shiq qidirish va navbat. Qidiruv kaliti `manba/hokim/musiqa-kalit.json` da, `build.sh` uni `docs/oyinlar/` ga ko'chiradi; Bilga serverining CSP'si YouTube'ga ruxsat beradi.
- Istisno (foydalanuvchi so'rovi, 2026-12-23): MyNextJobs menyusini (`manba/kasb-sinovi/src.html`, `engine.js`, `build.py`, `mnj.js`, `rasm/`) va kasb egalari rasmlarini chizuvchi `manba/hokim/src/kasbrasm.js`, `build-kasbrasm.mjs`, `ichki/kasbrasm.py` ni 1-akkaunt qildi (branch `oyin/mynextjob`, 2-akkauntning 12–19-pull requestlari ustiga qurilgan). U `main` ga qo'shilguncha 2-akkaunt menyuning shu qismlariga tegmaydi. Taksi, YPX va shifokor o'yinlari sarlavhasidagi «Kasb sinovi» so'zi ham «MyNextJobs» ga almashtirildi. 2026-12-23 kechqurun (foydalanuvchi so'rovi) 1-akkaunt aylanadagi rasmlarni qayta chizdi: yelkalar va pozasi tuzatildi, yuzi g'alati chiqqan besh model boshqasiga almashtirildi (`ichki/kasbrasm.py` dagi `KASB`, batafsil `HOLAT.md` da).
- Istisno (foydalanuvchi so'rovi, 2026-12-23): YPX patrul mashinasining davlat raqamini 1-akkaunt o'zgartirdi (branch `oyin/ypx-raqam`): o'yinchining mashinasi `01 A 021 FB`, raqam O'zbekiston namunasida chiziladi (chapda viloyat kodi, o'ngda bayroq va UZ, `src/shpatrul.js`). Sherik mashinasi `01 117 YPX` qoldi.
- Istisno (foydalanuvchi so'rovi, 2026-12-23): YPX'ga tezkor patrul mashinasini 1-akkaunt qo'shdi (branch `oyin/ypx-tezkor`): 20 ta chaqiruvdan keyin beriladi, eng yuqori tezlik 300 km/soat, kuchli dvigatel ovozi (`src/shsport.js`, `src/shmotor.js`; `shfizika.js`, `shdunyo.js`, `shovoz.js`, `shkabina.js` ga qo'shimchalar, patrul mashinasi va taksi o'zgarmagan). Haqiqiy mashina markasining nomi, belgisi va dizayni ishlatilmaydi: model va ovoz shu loyihaning o'zida yaratilgan. Batafsil `HOLAT.md` da.
- Istisno (foydalanuvchi so'rovi, 2026-12-23 kechqurun): YPX chaqiruvlarini butun shahar bo'ylab tarqatishni va 3 haftalik 54 ta vaziyatni 1-akkaunt qildi (branch `oyin/ypx-tumanlar`; `src/ypxdata2.js` yangi, `ypx.js` va `ypxdata.js` ga qo'shimchalar), tezkor mashina ham qayta bo'yaldi (xira grafit, yashirin chiroqlar, `src/shsport.js`). Foydalanuvchi BMW M5 ga o'xshatishni so'ragan, lekin haqiqiy mashina dizayni ko'chirilmaydi. Batafsil `HOLAT.md` da.
- Har bir ish alohida branch'da (`bilga/...` yoki `oyin/...`), tugagach `main` ga pull request.
- Ikkala branch ham `docs/` ni o'zgartirgan bo'lsa, birlashtirishda ziddiyat chiqadi: `main` da `./build.sh` ni qayta ishga tushirib, natijani commit qiling.
- Muhim qaror yoki yangi qoida chiqsa, shu faylga yozing, aks holda ikkinchi akkaunt uni bilmaydi.

## Ko'rib chiqish uchun artefaktlar

Claude'dagi «Bilga platformasi» va «MyNextJobs» (avvalgi nomi «Kasb sinovi») artefaktlari 1-akkauntga tegishli va ularni faqat shu akkaunt yangilaydi: `main` dan yig'ilgan fayllarni yuklaydi. YPX, taksi, shifokor, o'qituvchi, ta'lim vaziri, soliq inspektori, bank va tadbirkor o'yinlari uchun `oyinlar/ypx.js`, `oyinlar/taksi.js`, `oyinlar/shifokor*.js` (4 ta), `oyinlar/oqituvchi*.js` (4 ta), `oyinlar/talim*.js` (4 ta), `oyinlar/soliq.js`, `oyinlar/soliq-xona.js`, `oyinlar/dokon-xona.js`, `oyinlar/sex-xona.js`, `oyinlar/savdo-odam.js`, `oyinlar/kiyim-odam.js`, `oyinlar/bank.js`, `oyinlar/bank-xona.js`, `oyinlar/tadbirkor.js`, `oyinlar/kafe-xona.js`, `oyinlar/kafe-odam.js`, `oyinlar/kasb-odam.js`, `oyinlar/idora-odam.js` bilan birga `oyinlar/shahar-*.js` fayllarining hammasi yuklanadi, aks holda o'yin ochilmaydi. Menyudagi kasb egalarining rasmlari `oyinlar/kasb/*.webp` (11 ta) ham yuklanadi. Artefaktdagi `oyinlar/index.html` shriftlarni Google Fonts'dan oladi, repodagi versiya esa `docs/oyinlar/fonts/` dan; farqi faqat `<head>` dagi shrift qatorlarida.
