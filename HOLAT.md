# Loyiha holati va o'yinlar bo'yicha topshirish

Holat: 2026-yil 22-dekabr. Bu fayl ikkinchi Claude akkaunti uchun: u o'yinlar dizaynini tuzatadi va 2D kasblarni 3D qiladi. Avval `CLAUDE.md` ni o'qing (qoidalar), keyin shu faylni.

## Nima tayyor

**Bilga platformasi** (`docs/index.html`, manbasi `manba/bilga`): yoshlar uchun onlayn amaliyot platformasi. Uch tilda (o'zbek, rus, ingliz). Talaba va ish beruvchi alohida ro'yxatdan o'tadi. Sahifalar: Dashboard, Dasturlar (Explorer, Pro, Advanced bosqichlari), Bilim (sertifikatlar katalogi, o'quv markazlari reklamasi), Hamkorlar uchun, Biz haqimizda, talabaning «Sizga mos ishlar» sahifasi, admin bo'limlari. Bu qism 1-akkauntniki.

**Kasb sinovi** (`docs/oyinlar/`, manbasi `manba/kasb-sinovi` va `manba/hokim`): 11 kasb.

| Kasb (`id`) | Hozirgi ko'rinishi | Fayllar |
|---|---|---|
| Tuman hokimi (`hokim`) | 3D, «Hokim: 5 yil» | `game.js`, `world.js`, `office.js`, `home.js`, `hot.js`, `map.js`, `sim.js`, `data.js`, hikoya `story/*.ink` |
| Moliya vaziri (`moliya`) | 3D, «Vazir: 5 yil» | `vgame.js`, `ministry.js`, `trip.js`, `airport.js`, `vstage.js`, `vsim.js`, `vdata.js`, hikoya `vstory/` |
| Chegarachi (`chegarachi`) | 3D, «Chegarachi: 5 yil» | `cgame.js`, `checkpoint.js`, `cdata.js`, hikoya `cstory/` |
| Taksi haydovchisi (`taksi`) | 3D, «5 kunlik ish haftasi» | `taksi.js`, `tkcity.js`, `tkcar.js`, `tkdata.js`, `tkkit.js` |
| YPX xodimi (`ypx`) | 3D, «5 kunlik smena», uch tilda | `ypx.js`, `ypxdata.js`, `ypxcar.js`, `ypxhome.js`, `home.js`, `tkgrid.js`, `tktraffic.js`, `tkui.css`; shahar va mashina taksi bilan umumiy |
| Ta'lim vaziri, O'qituvchi, Shifokor, Soliq inspektori, Bank kredit mutaxassisi, Tadbirkor | 2D: hujjat va vaziyat bo'yicha vazifalar | `manba/kasb-sinovi`: vazifalar `d1.js`–`d3.js` (`PROFS`), sahnalar `scenes.js`, `sc.js`, dvigatel `engine.js`, sahifa `src.html` |

Foydalanuvchi qarori (2026-yil 22-dekabr): YPX xodimi qo'shildi, Dasturchi ro'yxatdan olib tashlandi, boshqa yangi kasb qo'shilmaydi. Keyingi ish: hokim o'yinidagi avtobus va piyodalarni tuzatish, so'ng qolgan 2D kasblarni bittadan 3D qilish (har biri alohida branch va pull request).

3D fayllarning hammasi `manba/hokim/src/` da.

## 3D qanday ishlaydi

- three.js 0.170. Har bir 3D o'yin esbuild bilan bitta IIFE faylga yig'iladi va `window` ga bitta obyekt chiqaradi: `HokimGame`, `VazirGame`, `ChegaraGame` (`build.mjs`), `TaksiGame` (`build-taksi.mjs`), `YpxGame` (`build-ypx.mjs`).
- Menyuda karta bosilganda `engine.js` dagi `launchHokim`, `launchVazir`, `launchChegara` yoki `launchTaksi` faylni yuklaydi va `X.start(document.body, { onExit, onFinish })` ni chaqiradi. `onFinish({ score, stars })` natijani menyudagi profilga yozadi.
- Bilga'dan to'g'ridan-to'g'ri ochish: `oyinlar/index.html#p&kasb=<id>` (`engine.js` dagi `deepLink`).
- Umumiy qismlar: `people.js` (odamlar: o'zbek kiyimlari, yurish, o'tirish), `cars.js` (mashinalar), `kit.js` va uning yengil nusxasi `tkkit.js` (materiallar, matn teksturalari, geometriyani birlashtirish), `voice.js` (ovoz), `style.css` (o'yin interfeysi, `hk-` klasslari).
- `assets/` dagi Kenney modellari faqat hokim tumanida ishlatiladi (litsenziyasi `LICENSES.txt` da).
- Ovozlar `ovoz/` da: oldindan yaratilgan mp3 fayllar ro'yxati `index.json`. Hozir ro'yxat bo'sh, shuning uchun brauzerning o'z ovozi ishlaydi.
- O'zbekcha tutuq belgisi: manbada oddiy `'` yoziladi, build uni ʻ va ʼ ga aylantiradi (`scripts_compile.cjs`, `build-taksi.mjs`).

## 2D kasbni 3D qilish: tavsiya etilgan yo'l

1. Namuna sifatida taksi o'yinini oling: u eng yengili (815 KB) va boshqa o'yinlarga bog'liq emas.
2. Yangi fayllar: `src/<kasb>.js` (o'yin: sahna, kamera, interfeys, kunlar), `src/<kasb>data.js` (raqamlar, matnlar, manbalar), `build-<kasb>.mjs` (`build-taksi.mjs` nusxasi), natija `dist/<kasb>.js` va `window.<Kasb>Game`.
3. Menyuga ulash (`manba/kasb-sinovi/engine.js`): `launch<Kasb>()` funksiyasi (`launchTaksi` nusxasi) va `pick` dagi `if(v === "<id>") return launch<Kasb>();`. Kasbning `d*.js` dagi yozuvi qoladi: karta matni, avatar (`av`), ko'rsatkichlar (`ms`).
4. `build.sh` ga yig'ish va `docs/oyinlar/` ga nusxa ko'chirish qatorlarini qo'shing.
5. Bilga'dagi o'yin kartasi `manba/bilga/src/data.js` dagi `GAMES` ro'yxatida (3D o'yinlarda `big: true`). Bu 1-akkaunt qismi: o'zgartirish kerak bo'lsa, foydalanuvchiga ayting.

Talablar: real amaldorlarning ismi ishlatilmaydi; jarima, maosh, narx kabi raqamlar faqat manbasi va sanasi bilan, taxminiy raqam «taxminiy» deb yoziladi (`tkdata.js` dagi kabi). O'yin ichida «Qoidalar» oynasida manbalar ko'rsatiladi.

## Tekshirish

- Kompyuterda GPU bo'lmasa, Chrome'ni dasturiy grafika bilan ishga tushiring: `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader`. Sekin (4–5 kadr/s), lekin to'g'ri ishlaydi.
- Sinov sahifalari `manba/hokim/test/pages/` da. Ularni `dist/` ga ko'chirib, `dist` ichida `python3 -m http.server 8777` ni ishga tushiring. Taksi uchun `tk.html` (`?fast` animatsiyalarni o'tkazib yuboradi, `?touch` telefon tugmalarini ko'rsatadi). Test rejimida `window.TKG` bor: `sim(soniya)`, `D` (kun), `S` (saqlangan holat), `car`, `camAt` (kamerani qo'lda qo'yish).
- Taksi testlari: `test/tk/t2.py` (to'liq kun: buyurtma, yo'lovchi, jarima, yoqilg'i, kun yakuni), `car.py` (mashina to'rt tomondan), `walk.py` (haydovchi uydan chiqib mashinaga o'tirishi).
- Hokim, vazir va chegarachi uchun eski test skriptlari `test/` da.

## Foydalanuvchi talab qilgan va bajarilgan narsalar (taksi)

- Haydovchi erkak yoki ayol. Har kuni uydan chiqib mashinasigacha yuradi, eshikni ochib o'tiradi.
- Ikki xil buyurtma: yo'lovchi (orqa o'rindiqqa o'tiradi) va taom yetkazish (haydovchi oshxonaga kirib sumkani oladi).
- Benzin va metan shoxobchalari, haqiqiy narxlar, jarimalar BHM bo'yicha, 15 kun ichida to'lansa 50% chegirma.
- Kun oxirida sarflangan yoqilg'i hisoblanadi (bakda qolgani ertangi kunga o'tadi).

## YPX o'yini: bilish kerak bo'lganlar

- Patrul mashinasi `ypxcar.js` da kod bilan chizilgan (Malibu 2 shakli va YPX bezagi fotosuratlarga qarab; ishlab chiqaruvchi belgisi yo'q, tashqi model olinmagan). «Kamera» tugmasi (C) kabinani ochadi: rul, asboblar, xarita ekrani va ko'zgu ishlaydi.
- Tartibga soluvchi ishoralari: qo'l tepada bo'lsa, hamma to'xtaydi; qo'llar yonga yozilsa, yelkasi tomondagilar yuradi, ko'kragi va orqasi tomondagilar kutadi. Yo'nalish almashganda 2 soniya qo'l tepada turadi.
- Har kuni ish tugagach uydagi kechqurun ochiladi (`ypxhome.js`: 5 kechqurun, 2 tadan suhbat), «Oila» ko'rsatkichi hafta yakunida ko'rinadi.
- Matnlar `ypxdata.js` da `[uz, ru, en]` ko'rinishida; yangi vaziyat `CASES` ga, kun rejasi `DAYS` ga yoziladi.
- `tktraffic.js`: mashinalar bo'lakda yuradi, chorrahani band qilib o'tadi, avtobus faqat o'z halqasida; `kind: "flee"` qochayotgan mashina. Piyodalar `tkcity.js` da, faqat yashil chiroqda va mashina yo'q paytda o'tadi.
- Sinov sahifasi `test/pages/yp.html` (`dist/` ga ko'chiriladi), test rejimida `window.YPG`: `sim(soniya)`, `jump(kun, tartib)`, `mute`, `camAt`.
- Senat 2026-yil 27-noyabrda ma'qullagan qattiqroq jarimalar o'yinga kiritilmagan: kuchga kirgani tasdiqlansa, `FINES` yangilanadi.

## YPX haqiqiy Toshkent ko'chalarida (branch `oyin/toshkent`, 2026-yil 22-dekabr, hali `main` da va saytda emas)

Foydalanuvchi so'rovi: o'yin grafikasi va haydash GTA 6 ga imkon qadar yaqin, shahar esa haqiqiy Toshkentga maksimal o'xshash bo'lsin. Higgsfield'dan foydalanishga ruxsat bergan. Shu branch'da YPX o'yini to'liq qayta yozildi va butun hafta boshidan oxirigacha o'ynaladi. `docs/` hali yangilanmagan, pull request ochilmagan.

**Tayyor:**
- Shahar: OpenStreetMap'dan markaziy Toshkent (taxminan 5,4 × 5,6 km, 20 mingdan ortiq bino, haqiqiy ko'cha nomlari). Manba yozuvi kichik xarita ostida turadi (ODbL talabi, o'chirilmasin).
- Haydash fizikasi (`shfizika.js`), kabina va qo'llar (`shkabina.js`), eshigi ochiladigan patrul mashinasi (`shpatrul.js`), navigator (`shyol.js`), ovozlar (`shovoz.js`), haqiqiy ko'rinishdagi odamlar (`shodam.js`) va mashinalar (`shmashina.js`).
- Harakat (`shharakat.js`): 60 mashina bilan 2 soatlik sinovda to'qnashuv 0, binoga kirish 0, avtobusning yo'nalishdan chiqishi 0. Sirena yoqilsa, oldindagilar o'ngga chiqadi, chorraha bo'shatiladi.
- Hamma chaqiruvlar ko'chirilgan: to'xtatish, ta'qib, YTH, chorraha, maktab, tug'uruqxonaga kuzatuv, posta, uydagi kechqurun.
- Butun hafta sinovi: yaxshi (uz, en), yomon (ru), pora (en), telefon o'lchami. Konsolda xato yo'q.

**Qolgan ishlar (tartib bilan):**
1. Tun va kech juda qorong'i. O'rta va past sifatda (telefon) tungi suhbatda odamlar deyarli ko'rinmaydi: `shosmon.js` (`env.set`), `ypx.js` dagi `face` chirog'i faqat yuqori sifatda ishlaydi.
2. Telefon ekrani: «Bodikamera» yorlig'i ratsiya ostida qoladi, ko'cha nomi osmonda turadi, xabarlar ratsiyani yopadi, suhbat kamerasi juda yaqin.
3. Uy: xona eski uslubda, burun ostida qattiq soya, sana yozuvi suhbatda «08:00» ga qaytadi.
4. Ko'rinish: mahalla devorlari va darvozalari, Toshkentning taniqli binolari (MIT litsenziyali `diy0r/tashkent-3d`), chetda turgan mashinalar.
5. Fayl hajmi: `shahar-rasm.js` 2,4 MB va `shahar-mashina.js` 1,6 MB, har biri 1,5 MB dan oshmasligi kerak.
6. «Qoidalar» oynasidagi manba matni: «shahar xaritasi to'qima» degan joy noto'g'ri bo'lib qoldi, xarita OpenStreetMap'dan (`ypxdata.js`, `SOURCES`).
7. `build.sh` ga `shahar-*.js` fayllarini qo'shish, `docs/` ni yig'ish, `LICENSES.txt` (OpenStreetMap ODbL, CC0 teksturalar, MIT qismlar, Higgsfield modellari), eski sinovlar (`sahna.py`, `tugma.py`, `yangi.py`, `ypxcar.js`) ni olib tashlash yoki yangilash.
8. Haqiqiy telefon va videokartali kompyuterda tezlikni tekshirish: bu muhitda videokarta yo'q.
9. Pull request (o'zbekcha, rasmlar bilan). `main` ga faqat foydalanuvchi aytganda birlashtiriladi.

**Yig'ish va sinash:** `cd manba/hokim && npm install && node build-ypx.mjs` (faqat o'yin: `--faqat`, siqilmagan: `--ochiq`), `test/pages/yp.html` ni `dist/` ga ko'chirib, o'sha yerda `python3 -m http.server 8777`. Sinovlar: `test/yp/hafta.py` (butun hafta), `test/yp/qadam.py` (bitta sahna), `test/yp/uy.py` (uy), `node test/yp/harakat2.mjs 10` (harakat).

**Xom materiallar repoda yo'q** (600 MB): Higgsfield'da yaratilgan 3D modellar foydalanuvchining Higgsfield tarixida (22-dekabr, 3D bo'limi), siqilgan holati `assets/shahar/` da. Xarita `xarita/xarita.py` bilan yig'ilgan, natijasi `assets/shahar/xarita.bin`. O'yinni yig'ish uchun repodagi fayllar yetarli.

**Ochiq pull requestlar:** 3 (hokim harakati) va 4 (YPX, eski shahar) foydalanuvchining «birlashtir» degan javobini kutmoqda.

## Ochiq takliflar (foydalanuvchi hali javob bermagan)

- Taksi: Toshkentning taniqli joylari (teleminora, Amir Temur xiyoboni), mashina tanlash.
- Taksi: telefonda tugma yozuvlaridagi klaviatura harflarini (B, E, Q) yashirish.
- Bilga (1-akkaunt): talaba menyusidan «Keyslar» ni olib tashlash, o'yin qahramonlari qatoriga Tadbirkorni qo'shish, ish beruvchilar sahifasidagi 3-qadamni qoldirish yoki olib tashlash.
