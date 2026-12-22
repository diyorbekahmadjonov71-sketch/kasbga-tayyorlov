# Loyiha qoidalari (Claude uchun)

Bu repoda ikkita Claude akkaunti ishlaydi. Chatlar va Claude xotirasi akkauntlar o'rtasida o'tmaydi, shuning uchun loyiha haqida bilish kerak bo'lgan hamma narsa shu faylda, `HOLAT.md` da (nima tayyor, 3D o'yinlar qanday tuzilgan, 2D kasbni 3D qilish yo'li) va `README.md` da. Ishni boshlashdan oldin uchalasini ham o'qing.

Foydalanuvchi bilan o'zbek tilida (lotin yozuvida) gaplashing.

## Tuzilma qisqacha

- `docs/` — tayyor sayt: `index.html` (Bilga platformasi), `oyinlar/` (Kasb sinovi o'yinlari). Bu yig'ilgan natija, qo'lda tahrirlanmaydi.
- `manba/bilga/` — Bilga platformasi manbasi (`src/`, `i18n/`, `test/`, `build.py`).
- `manba/kasb-sinovi/` — Kasb sinovi menyusi va 2D kasb sinovlari (`src.html`, `d1.js`–`d3.js`, `engine.js`, `sc.js`, `scenes.js`). `kasb-sinovi.html` shulardan yig'iladi, uni qo'lda tahrirlamang.
- `manba/hokim/` — 3D o'yinlar: hokim, vazir, chegarachi (`build.mjs`) va taksi haydovchisi (`build-taksi.mjs`; manbasi `src/taksi.js`, `tkcity.js`, `tkcar.js`, `tkdata.js`), YPX xodimi (`build-ypx.mjs`; `src/ypx.js`, `ypxdata.js`). Shahar, mashinalar va harakat (`tkgrid.js`, `tktraffic.js`, `tkcity.js`, `tkcar.js`) taksi va YPX uchun umumiy: o'zgartirsangiz, ikkala o'yinni ham yig'ib sinang.
- `server/` — Bilga serveri (yig'ilgan).

## Yig'ish va tekshirish

- Hammasini yig'ish: `./build.sh` (Bilga, Kasb sinovi, 3D o'yinlar, keyin `docs/` yangilanadi).
- Faqat Bilga: `python3 manba/bilga/build.py docs server`.
- Faqat Kasb sinovi menyusi: `python3 manba/kasb-sinovi/build.py`, keyin `cp manba/kasb-sinovi/kasb-sinovi.html docs/oyinlar/index.html`.
- Faqat taksi o'yini: `cd manba/hokim && npm install && node build-taksi.mjs`, keyin `cp dist/taksi.js ../../docs/oyinlar/taksi.js`.
- Faqat YPX o'yini: `cd manba/hokim && npm install && node build-ypx.mjs`, keyin `cp dist/ypx.js ../../docs/oyinlar/ypx.js`.
- Bilga testlari (Playwright, Chrome): saytni `python3 -m http.server 8766` bilan oching, so'ng `manba/bilga/test/*.py`; mantiq testlari `node manba/bilga/test/tiers-core.cjs`, server testi `node manba/bilga/test/server-test.mjs .` (avval `server/data` ni o'chiring), AI tekshiruvi testi `node manba/bilga/test/ai-test.mjs .`.
- 3D o'yinlarni sinash sahifalari `manba/hokim/test/pages/` da: ularni `manba/hokim/dist/` ga ko'chirib, o'sha yerda `python3 -m http.server 8777` ni oching.
- Taksi o'yini testlari: `manba/hokim/test/tk/t2.py` (buyurtma, jarima, yoqilg'i, kun yakuni), `car.py`, `walk.py`.
- Shahar harakati testi (brauzersiz): `cd manba/hokim && node test/tk/harakat.mjs 30`: to'qnashuv, piyodaning binoga kirishi, avtobusning yo'nalishdan chiqishi 0 bo'lishi kerak.
- YPX testlari: `manba/hokim/test/yp/hafta.py` (butun hafta), `sahna.py` (bitta sahna), `tugma.py` (klaviatura va telefon tugmalari).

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
6. Jarima, tarif, narx va statistika faqat manbasi va sanasi bilan beriladi; taxminiy raqam «taxminiy» deb yoziladi. Taksi o'yinining raqamlari manbalari bilan `manba/hokim/src/tkdata.js` da va o'yindagi «Qoidalar» oynasida.
7. Foydalanuvchi so'ramagan bo'lim, ustun yoki element qo'shilmaydi. Taklif bo'lsa, chatda aytiladi.
8. Ish beruvchilar sahifasidagi Bilga jamoasi emaili hali yo'q (`BILGA_EMAIL` bo'sh). Foydalanuvchi bergandan keyin qo'yiladi.
9. O'yinlar uch tilda bo'ladi: o'zbek (lotin, asosiy), rus va ingliz. Til tanlovi Bilga bilan bir xil kalitda saqlanadi (`localStorage` dagi `bilga-lang`: `uz`, `ru`, `en`), shuning uchun Bilga'dan ochilgan o'yin o'sha tilda boshlanadi.
10. O'yinlarda odamlar bino ichidan o'tmaydi, avtobus faqat o'z yo'nalishida yuradi va mahalla ko'chalariga kirmaydi, mashinalar bir-birining ichidan o'tmaydi.
11. Bilga boshqa platforma va firmalarning dasturlarini ko'rsatmaydi va reklama qilmaydi (Forage, EPAM va shunga o'xshashlar), ulardan nusxa ham olinmaydi.
12. Bilga menyusidagi «Dashboard» bosh sahifani ochadi (logotip bilan bir xil). «Menga mos» menyuda yo'q: u talabaning shaxsiy profilida turadi.
13. Bilga modeli. Explorer dasturlarini Bilga o'zi tuzadi: har biri 5–6 topshiriqli, yoshlarga kasbni o'rgatadi. Pro bosqichiga imtihon orqali o'tiladi: imtihon topshiriqlari Bilga shartnoma tuzgan firmalardan olinadi, javoblarni AI tekshirib aniqlik foizini chiqaradi va shu foiz bo'yicha Pro'ga o'tkaziladi.
    - Pro'ga o'tish faqat imtihon aniqligi bilan: kamida 70% (`RULES.pro.pass`, `manba/bilga/src/data.js`); Explorer sertifikati sharti qoladi. Firma topshiriqlarini admin `#/admin/topshiriqlar` sahifasida kiritadi (hisob, test, yozma). Yo'nalishda faol topshiriq bo'lmasa, Bilga'ning o'z `EXAMS` topshiriqlari beriladi.
    - Yozma javoblarni server `ANTHROPIC_API_KEY` bo'lsa AI bilan tekshiradi (`AI_MODEL`, standart `claude-sonnet-5-5`); kalit bo'lmasa admin va firma mentorlari baholaydi. Foydalanuvchi kalitni keyin beradi.
    - Hozircha keyslar va mavjud dasturlarga tegilmaydi (foydalanuvchi qarori, 2026-12-22).

## Ikki akkaunt bilan ishlash tartibi

- Ishni boshlashdan oldin `git pull`.
- 1-akkaunt: Bilga (`manba/bilga`). 2-akkaunt: o'yinlar (`manba/hokim`, `manba/kasb-sinovi`). Boshqa qismga tegish kerak bo'lsa, avval foydalanuvchi bilan kelishiladi.
- Har bir ish alohida branch'da (`bilga/...` yoki `oyin/...`), tugagach `main` ga pull request.
- Ikkala branch ham `docs/` ni o'zgartirgan bo'lsa, birlashtirishda ziddiyat chiqadi: `main` da `./build.sh` ni qayta ishga tushirib, natijani commit qiling.
- Muhim qaror yoki yangi qoida chiqsa, shu faylga yozing, aks holda ikkinchi akkaunt uni bilmaydi.

## Ko'rib chiqish uchun artefaktlar

Claude'dagi «Bilga platformasi» va «Kasb sinovi» artefaktlari 1-akkauntga tegishli va ularni faqat shu akkaunt yangilaydi: `main` dan yig'ilgan fayllarni yuklaydi. Artefaktdagi `oyinlar/index.html` shriftlarni Google Fonts'dan oladi, repodagi versiya esa `docs/oyinlar/fonts/` dan; farqi faqat `<head>` dagi shrift qatorlarida.

Artefaktni yangilashda `publish_files` 409 qaytarsa, avval `read_file` ni `paths: ["index.html"]` bilan chaqiring (fayl diskka saqlanadi, kontekstga tushmaydi), sha256 oxirgi yig'ilgan versiyaga tengligini tekshiring, keyin qayta yuboring.
