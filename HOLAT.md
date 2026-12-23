# Loyiha holati va o'yinlar bo'yicha topshirish

Holat: 2026-yil 22-dekabr. Bu fayl ikkinchi Claude akkaunti uchun: u o'yinlar dizaynini tuzatadi va 2D kasblarni 3D qiladi. Avval `CLAUDE.md` ni o'qing (qoidalar), keyin shu faylni.

## Nima tayyor

**Bilga platformasi** (`docs/index.html`, manbasi `manba/bilga`): yoshlar uchun onlayn amaliyot platformasi. Uch tilda (o'zbek, rus, ingliz). Talaba va ish beruvchi alohida ro'yxatdan o'tadi. Sahifalar: Dashboard, Dasturlar (Explorer, Pro, Advanced bosqichlari), Bilim (sertifikatlar katalogi, o'quv markazlari reklamasi), Hamkorlar uchun, Biz haqimizda, talabaning «Sizga mos ishlar» sahifasi, admin bo'limlari. Bu qism 1-akkauntniki.

**Kasb sinovi** (`docs/oyinlar/`, manbasi `manba/kasb-sinovi` va `manba/hokim`): 11 kasb.

| Kasb (`id`) | Hozirgi ko'rinishi | Fayllar |
|---|---|---|
| Tuman hokimi (`hokim`) | 3D, «Hokim: 5 yil» | `game.js`, `world.js`, `office.js`, `home.js`, `hot.js`, `map.js`, `sim.js`, `data.js`, hikoya `story/*.ink` |
| Moliya vaziri (`moliya`) | 3D, «Vazir: 5 yil» | `vgame.js`, `ministry.js`, `trip.js`, `airport.js`, `vstage.js`, `vsim.js`, `vdata.js`, hikoya `vstory/` |
| Chegarachi (`chegarachi`) | 3D, «Chegarachi: 5 yil», YPX grafikasi va odamlari bilan | `cgame.js` (o'yin), `chpost.js` (post), `chuy.js` (uy va yotoqxona), `chodam.js` (odamlar, forma), `chstage.js`, `cdata.js`, hikoya `cstory/`; YPX ning `shahar-*.js` fayllaridan foydalanadi |
| Taksi haydovchisi (`taksi`) | 3D, haqiqiy Toshkent markazi (YPX shahri), Chevrolet Cobalt, «5 kunlik ish haftasi», uch tilda | `taksi.js`, `taksidata.js`, `shtaksi.js` va shahar `sh*.js`; fayllari `docs/oyinlar/taksi.js` va `shahar-*.js` |
| YPX xodimi (`ypx`) | 3D, haqiqiy Toshkent markazi, «5 kunlik smena», uch tilda | `ypx.js`, `ypxdata.js`, `ypxhome.js` va shahar: `sh*.js` (quyida «YPX o'yini» bo'limida); fayllari `docs/oyinlar/ypx.js` va `shahar-*.js` |
| Ta'lim vaziri, O'qituvchi, Shifokor, Soliq inspektori, Bank kredit mutaxassisi, Tadbirkor | 2D: hujjat va vaziyat bo'yicha vazifalar | `manba/kasb-sinovi`: vazifalar `d1.js`–`d3.js` (`PROFS`), sahnalar `scenes.js`, `sc.js`, dvigatel `engine.js`, sahifa `src.html` |

Foydalanuvchi qarori (2026-yil 22-dekabr): YPX xodimi qo'shildi, Dasturchi ro'yxatdan olib tashlandi, boshqa yangi kasb qo'shilmaydi. Hokim o'yinidagi avtobus va piyodalar 3-pull requestda tuzatilgan. YPX haqiqiy Toshkentga 8-pull requestda ko'chirilgan (4-sini ham o'z ichiga oladi). Taksi o'yinini shu Toshkent shahriga foydalanuvchi qarori bilan (2026-yil 22-dekabr) 1-akkaunt ko'chirdi: branch `oyin/taksi-toshkent`, 9-pull request, mashina Chevrolet Cobalt. Eski katakli shahar (`tkcity.js`, `tkcar.js`, `tkgrid.js`, `tktraffic.js`, `tkdata.js`) va uning testlari olib tashlandi. Pull request `main` ga qo'shilguncha 2-akkaunt taksi fayllariga (`taksi.js`, `taksidata.js`, `shtaksi.js`, `build-taksi.mjs`, `test/tk/`) tegmasin, umumiy shahar fayllarini o'zgartirsa, avval foydalanuvchiga aytsin. Keyingi ish (2-akkaunt): qolgan 2D kasblarni bittadan 3D qilish, avval Shifokor (har biri alohida branch va pull request).

3D fayllarning hammasi `manba/hokim/src/` da.

Foydalanuvchi qarori (2026-yil 23-dekabr): chegarachi o'yini YPX dagi grafika va odamlar bilan qayta qilindi. Foydalanuvchi buni to'g'ridan-to'g'ri 1-akkauntdan so'ragani uchun bu ishni 1-akkaunt qildi (`oyin/chegara-real` branch). Ruscha va inglizcha tarjima keyingi alohida ish.

## Chegarachi o'yini: bilish kerak bo'lganlar

- Grafika YPX bilan bir xil: osmon (`shosmon.js`), odamlar (`shodam.js`, `shahar-odam.js`), mashinalar (`shmashina.js`), rasmlar (`shahar-rasm*.js`), uy (`shxona.js`, `shahar-uy.js`). `cgame.js` bu fayllarni o'yin boshida `chegara.js` yonidan yuklaydi: `shahar-odam.js`, `shahar-mashina.js`, `shahar-mashina2.js`, `shahar-rasm.js`, `shahar-rasm-k1.js` (telefonda `shahar-rasm-s.js`), `shahar-uy.js`. Artefaktga ham shular yuklanadi.
- `chodam.js`: chegarachi (yashil, `chg`/`chgf`) va bojxonachi (to'q ko'k, `boj`/`bojf`) formasi YPX xodimi modelidan bo'yab olinadi; qiz, erkak va yigit modellariga yana 5, 5 va 4 xil kiyim rangi qo'shiladi (`qiz1`… `yigit4`). `lookOf(spec)` eski o'yindagi odam tavsifidan model, kiyim va bo'yni tanlaydi. Soxta pasportdagi surat har doim boshqa yuzli modeldan olinadi.
- `chpost.js`: zal (beshta kabina, ilonsimon navbat, bojxona), smena boshlig'i xonasi (T shaklidagi stol, hamma o'tiradi), qo'shimcha tekshiruv xonasi (tik turib ishlanadigan stol, oltita joy) va besh punktning tashqi manzarasi. Xonalarda yaqin kadr odamlar orasidan to'siqsiz burchakni o'zi tanlaydi (`roomShot`). Pasport va panel rasmlari shu sahnaning uzoqdagi studiyasida chiziladi (`portrait`).
- `chuy.js`: oila YPX uyida o'tiradi. Dovut-ota yili inspektor postdagi yotoqxonada, oila bilan planshetda video qo'ng'iroq. YPX dagi kabi, ishdan formada keladi.
- Sinash: `cscene.html#scene=@shift&m=12&fast=1` (smena), `#scene=cg_attest,ct_kinolog&m=11` (xonalar), `#scene=@eve&m=24` (yotoqxona). Sinov sahifasida `window.ChegaraDebug` bor: kim qayerda turgani, `shot(...)`, `setSite(...)`. Odam va kiyim ro'yxati: `test/ch/odamtest.js` (`dist/odamtest.html`). Hikoya sahnalarini bosib o'tib, xatolarni yig'adigan test: `python3 test/ch/sahna.py <knotlar> <oy> <nom>`.

## 3D qanday ishlaydi

- three.js 0.170. Har bir 3D o'yin esbuild bilan bitta IIFE faylga yig'iladi va `window` ga bitta obyekt chiqaradi: `HokimGame`, `VazirGame`, `ChegaraGame` (`build.mjs`), `TaksiGame` (`build-taksi.mjs`), `YpxGame` (`build-ypx.mjs`).
- Menyuda karta bosilganda `engine.js` dagi `launchHokim`, `launchVazir`, `launchChegara` yoki `launchTaksi` faylni yuklaydi va `X.start(document.body, { onExit, onFinish })` ni chaqiradi. `onFinish({ score, stars })` natijani menyudagi profilga yozadi.
- Bilga'dan to'g'ridan-to'g'ri ochish: `oyinlar/index.html#p&kasb=<id>` (`engine.js` dagi `deepLink`).
- Umumiy qismlar: `people.js` (odamlar: o'zbek kiyimlari, yurish, o'tirish), `cars.js` (mashinalar), `kit.js` va uning yengil nusxasi `tkkit.js` (materiallar, matn teksturalari, geometriyani birlashtirish), `voice.js` (ovoz), `style.css` (o'yin interfeysi, `hk-` klasslari).
- `assets/` dagi Kenney modellari faqat hokim tumanida ishlatiladi (litsenziyasi `LICENSES.txt` da).
- Hokim o'yinidagi harakat (`world.js`: `lineBus`, `takeBus`): hokim minadigan avtobus oddiy shahar avtobusi, o'z yo'lagida va qizil chiroqqa qarab yuradi, yo'lda vaqt tezlashadi. Piyodalar bino ichidan o'tmaydi, chorrahalar tuzatilgan.
- Ovozlar `ovoz/` da: oldindan yaratilgan mp3 fayllar ro'yxati `index.json`. Hozir ro'yxat bo'sh, shuning uchun brauzerning o'z ovozi ishlaydi.
- O'zbekcha tutuq belgisi: manbada oddiy `'` yoziladi, build uni ʻ va ʼ ga aylantiradi (`scripts_compile.cjs`, `build-taksi.mjs`, `build-ypx.mjs`).

## 2D kasbni 3D qilish: tavsiya etilgan yo'l

1. Namuna sifatida taksi yoki YPX o'yinini oling: ikkalasi ham haqiqiy Toshkent shahri (`shdunyo.js`) ustida qurilgan, taksi soddaroq (o'yin fayli ≈1 MB, shahar fayllari umumiy).
2. Yangi fayllar: `src/<kasb>.js` (o'yin: sahna, kamera, interfeys, kunlar), `src/<kasb>data.js` (raqamlar, matnlar, manbalar), `build-<kasb>.mjs` (`build-taksi.mjs` nusxasi), natija `dist/<kasb>.js` va `window.<Kasb>Game`.
3. Menyuga ulash (`manba/kasb-sinovi/engine.js`): `launch<Kasb>()` funksiyasi (`launchTaksi` nusxasi) va `pick` dagi `if(v === "<id>") return launch<Kasb>();`. Kasbning `d*.js` dagi yozuvi qoladi: karta matni, avatar (`av`), ko'rsatkichlar (`ms`).
4. `build.sh` ga yig'ish va `docs/oyinlar/` ga nusxa ko'chirish qatorlarini qo'shing.
5. Bilga'dagi o'yin kartasi `manba/bilga/src/data.js` dagi `GAMES` ro'yxatida (3D o'yinlarda `big: true`). Bu 1-akkaunt qismi: o'zgartirish kerak bo'lsa, foydalanuvchiga ayting.

Talablar: real amaldorlarning ismi ishlatilmaydi; jarima, maosh, narx kabi raqamlar faqat manbasi va sanasi bilan, taxminiy raqam «taxminiy» deb yoziladi (`taksidata.js` dagi kabi). O'yin ichida «Qoidalar» oynasida manbalar ko'rsatiladi.

## Tekshirish

- Kompyuterda GPU bo'lmasa, Chrome'ni dasturiy grafika bilan ishga tushiring: `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader`. Sekin (4–5 kadr/s), lekin to'g'ri ishlaydi.
- Sinov sahifalari `manba/hokim/test/pages/` da. Ularni `dist/` ga ko'chirib, `dist` ichida `python3 -m http.server 8777` ni ishga tushiring. Taksi uchun `tk.html` (`?fast` animatsiyalarni o'tkazib yuboradi, `?touch` telefon tugmalarini ko'rsatadi, `?lang=ru`). Test rejimida `window.TKG` bor: `sim(soniya, tugmalar)`, `D` (kun), `S` (saqlangan holat), `car`, `taxi`, `park()` (mashinani joriy buyurtma yoki shoxobcha yoniga qo'yadi), `act()`, `accept()`, `jump(kun)`, `shotNow()`, `camAt` (kamerani qo'lda qo'yish).
- Taksi testlari: `test/tk/hafta.py [urug']` (butun hafta: hamma buyurtmalar, suhbatlar, unutilgan telefon, yoqilg'i), `qoida.py` (yoqilg'i quyish, haydash va sarf, qizil chiroq va kamar jarimasi), `korinish.py` (ekran rasmlari). Rasmlar `/tmp/tk` da.
- Hokim va vazir uchun eski test skriptlari `test/` da. Chegarachi hikoyasining mantiq testi: `node test/cwalk.mjs` (200 ta avtomatik o'yin).

## Foydalanuvchi talab qilgan va bajarilgan narsalar (taksi)

- Haydovchi erkak yoki ayol. Har kuni trotuardan mashinasigacha yuradi, eshikni ochib o'tiradi.
- Ikki xil buyurtma: yo'lovchi (orqa o'rindiqqa o'tiradi) va taom yetkazish (haydovchi oshxonaga kirib sumkani oladi va mijozga o'zi topshiradi).
- Benzin va metan shoxobchalari, haqiqiy narxlar, jarimalar BHM bo'yicha, 15 kun ichida to'lansa 50% chegirma.
- Kun oxirida sarflangan yoqilg'i hisoblanadi (bakda qolgani ertangi kunga o'tadi).
- 2026-yil 22-dekabr: o'yin YPX o'yinidagi haqiqiy Toshkent shahriga, o'sha grafika va odamlar bilan ko'chirildi; mashina Chevrolet Cobalt (shahar mashinalarining modeli, kabina patrul mashinasi qismlaridan, haydovchi eshigi ochiladi). Xaritadagi beshta shoxobcha OpenStreetMap'dan, ikkitasi o'yin uchun metan deb olingan (o'yindagi «Qoidalar» da yozilgan). Telefonda tugmalardagi klaviatura harflari ko'rinmaydi.

## YPX o'yini: bilish kerak bo'lganlar

Foydalanuvchi so'rovi (2026-yil 22-dekabr): grafika va haydash GTA 6 ga imkon qadar yaqin, shahar esa haqiqiy Toshkentga maksimal o'xshash bo'lsin; Higgsfield'dan foydalanishga ruxsat bergan. Shuning uchun o'yin qayta yozildi va haqiqiy xaritaga ko'chirildi.

**Shahar.** OpenStreetMap'dan markaziy Toshkent (taxminan 5,4 × 5,6 km, 20 mingdan ortiq bino, haqiqiy ko'cha nomlari). Kichik xarita ostidagi «© OpenStreetMap contributors» yozuvi ODbL talabi, o'chirilmasin. Binolarning ko'rinishi, balandligi va chiroqlar taxminiy, YPX posti to'qima: bu o'yindagi «Qoidalar» oynasida yozilgan (`ypxdata.js`, `SOURCES`).

| Fayl (`manba/hokim/src/`) | Vazifasi |
|---|---|
| `shdunyo.js` | hammasini yig'adi (`createWorld`), quvib boruvchi kamera. Taksi ham shu orqali: `createWorld({ car: COBALT, patrol: false })` |
| `shahar.js`, `shxarita.js` | xarita bo'laklarini o'yinchi atrofida quradi; sifat darajalari `QUALITY` (high, mid, low) |
| `shyer.js`, `shkoprik.js`, `shbino.js`, `shjoy.js`, `shdevor.js`, `shpark.js` | yer va yo'l, ko'prik va tunnel, binolar, taniqli joylar (mehmonxona, muzey, Chorsu, sirk...), mahalla devorlari, turgan mashinalar |
| `shdaraxt.js`, `shjihoz.js`, `shchiroq.js`, `shosmon.js`, `shtex.js` | daraxtlar, svetofor, fonar va belgilar, tungi yorug'lik, osmon va vaqt, teksturalar |
| `shharakat.js`, `shpiyoda.js`, `shfizika.js` | mashinalar va avtobuslar, piyodalar, o'yinchi mashinasining fizikasi |
| `shpatrul.js`, `shkabina.js`, `shmashina.js`, `shodam.js`, `shmodel.js` | patrul mashinasi va kabinasi, boshqa mashinalar, odamlar, modellarni ochish |
| `shyol.js`, `shovoz.js` | navigator va kichik xarita, ovozlar |
| `shuy.js`, `shxona.js`, `ypxhome.js` | uydagi kechqurun: odamlar, xona va jihozlar, suhbat matnlari |

**Fayllar.** O'yin `ypx.js` va `shahar-*.js` larga bo'lingan, har biri 1,5 MB dan kichik (`build-shahar.mjs` kattasini ogohlantiradi). `shahar-uy.js` faqat birinchi ish kuni oxirida yuklanadi, `rasm-k*` yoki `rasm-s` sifatga qarab tanlanadi. Rasm va modellar `assets/shahar/` da siqilgan holda; ularni tayyorlaydigan skriptlar `xarita/` da. Asl 3D modellar (600 MB) repoda yo'q, ular foydalanuvchining Higgsfield tarixida.

**O'yin.**
- Tartibga soluvchi ishoralari: qo'l tepada bo'lsa, hamma to'xtaydi; qo'llar yonga yozilsa, yelkasi tomondagilar yuradi, ko'kragi va orqasi tomondagilar kutadi. Yo'nalish almashganda 2 soniya qo'l tepada turadi.
- Sirena yoqilsa, oldindagi mashinalar o'ngga chiqadi, chorraha bo'shatiladi. Mashinalar hech qachon bir-biriga kirmaydi; juda uzoq turib qolganlari ko'rinmaydigan joyda olib tashlanadi.
- Kamera oldidagi daraxt va ustun shaffoflashadi (`shdaraxt.js`, `cutIn`), kamera uy ichiga kirmaydi.
- Matnlar `ypxdata.js` da `[uz, ru, en]` ko'rinishida; yangi vaziyat `CASES` ga, kun rejasi `DAYS` ga yoziladi. Kechqurunlar `ypxhome.js` da (5 kechqurun, 2 tadan suhbat), «Oila» ko'rsatkichi hafta yakunida ko'rinadi.
- Senat 2026-yil 27-noyabrda ma'qullagan qattiqroq jarimalar o'yinga kiritilmagan: kuchga kirgani tasdiqlansa, `FINES` yangilanadi.

**Yig'ish va sinash.** `cd manba/hokim && npm install && node build-ypx.mjs` (faqat o'yin: `--faqat`, siqilmagan: `--ochiq`). `test/pages/yp.html` ni `dist/` ga ko'chirib, o'sha yerda `python3 -m http.server 8777`. Test rejimida `window.YPG`: `sim(soniya)`, `jump(kun, tartib)`, `shotNow()`, `mute`. Sinovlar:
- `test/yp/hafta.py [good|bad|bribe] [uz|ru|en] [papka] [phone]`: bot butun haftani o'ynaydi (6–8 daqiqa).
- `test/yp/tugma.py [papka]`: haqiqiy klaviatura va telefon tugmalari. `test/yp/qadam.py`: bitta sahna. `test/yp/uy.py <kun>`: uy.
- `node test/yp/harakat2.mjs 40`: harakat (brauzersiz); `tegish`, `binoda`, `avtobus_chiqdi`, `piyoda_binoda` 0 bo'lishi kerak. `fizika.mjs`, `navigator.mjs`.
- `test/yp/shahar.py papka "v1:x,y,z,h,qiyalik,soat"`: shaharning istalgan joyidan rasm (`npx esbuild src/shtest.js --bundle --format=iife --target=es2020 --outfile=dist/shtest.js` va `test/pages/shahar.html`).

**Tekshirilmagan:** haqiqiy telefon va videokartali kompyuterdagi tezlik (bu muhitda videokarta yo'q). Kadr sekin bo'lsa, o'yin sifatni o'zi pasaytiradi (`tuneQuality`).

## Ochiq takliflar (foydalanuvchi hali javob bermagan)

- Taksi: mashina tanlash (hozir faqat Cobalt), orqa eshiklarning ochilishi, yo'lovchilarning old o'rindiqqa ham o'tirishi.
- Bilga (1-akkaunt): talaba menyusidan «Keyslar» ni olib tashlash, o'yin qahramonlari qatoriga Tadbirkorni qo'shish, ish beruvchilar sahifasidagi 3-qadamni qoldirish yoki olib tashlash.
