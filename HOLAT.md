# Loyiha holati va o'yinlar bo'yicha topshirish

Holat: 2026-yil 28-dekabr. Bu fayl ikkinchi Claude akkaunti uchun: u o'yinlar dizaynini tuzatadi va 2D kasblarni 3D qiladi. Avval `CLAUDE.md` ni o'qing (qoidalar), keyin shu faylni.

## Nima tayyor

**Bilga platformasi** (`docs/index.html`, manbasi `manba/bilga`): yoshlar uchun onlayn amaliyot platformasi. Uch tilda (o'zbek, rus, ingliz). Talaba va ish beruvchi alohida ro'yxatdan o'tadi. Sahifalar: Dashboard, Dasturlar (Explorer, Pro, Advanced bosqichlari), Bilim (sertifikatlar katalogi, o'quv markazlari reklamasi), Hamkorlar uchun, Biz haqimizda, talabaning «Sizga mos ishlar» sahifasi, admin bo'limlari. Bu qism 1-akkauntniki.

**MyNextJob** (avvalgi nomi «Kasb sinovi»; `docs/oyinlar/`, manbasi `manba/kasb-sinovi` va `manba/hokim`): 11 kasb. Bosh sahifasi quyidagi «MyNextJob menyusi» bo'limida.

| Kasb (`id`) | Hozirgi ko'rinishi | Fayllar |
|---|---|---|
| Tuman hokimi (`hokim`) | 3D, «Hokim: 5 yil», odamlari boshqa o'yinlardagi haqiqiy modellar, hokimning qora sedani, uch tilda | `game.js`, `world.js`, `office.js`, `home.js`, `hot.js`, `map.js`, `sim.js`, `data.js`, odamlar `hkodam.js`, mashina `hkmalibu.js`, tarjimalar `til.js`, `htil.js`, hikoya `story/*.ink` (tarjimasi `story/til/`); boshqa o'yinlardan `shahar-odam.js`, `talim-odam.js`, `idora-odam.js`, `kasb-odam.js`, `savdo-odam.js`, `shahar-uy.js` (uydagi mehmonxona) |
| Sudya (`sudya`) | 3D sud binosi va advokatlik byurosi, «5 kunlik ish haftasi» (1-kun yordamchi, 2-kun advokat, 3–5-kunlar sudya), 22 ta ish, uch tilda | `sudya.js`, `sddata.js`, `sddata2.js`, `sdhome.js`, `sdnarsa.js`, binosi `shsud.js`, rasmlari `shsdrasm.js`, umumiy `kasbish.js` va dvigatel `shhafta.js` (quyida «Sudya o'yini» bo'limida); fayllari `docs/oyinlar/sudya.js`, `sud-xona.js`, `sud-odam.js`; boshqa o'yinlardan: `kasb-odam.js`, `idora-odam.js`, `savdo-odam.js`, `kiyim-odam.js`, `shahar-odam.js`, `shahar-uy.js` |
| Chegarachi (`chegarachi`) | 3D, «Chegarachi: 5 yil», YPX grafikasi va odamlari bilan, uch tilda | `cgame.js` (o'yin), `chpost.js` (post), `chuy.js` (uy va yotoqxona), `chodam.js` (odamlar, forma), `chstage.js`, `cdata.js`, tarjimalar `til.js`, `ctil.js`, hikoya `cstory/` (tarjimasi `cstory/til/`); YPX ning `shahar-*.js` fayllaridan va `kasb-odam.js` dan foydalanadi |
| Taksi haydovchisi (`taksi`) | 3D, haqiqiy Toshkent markazi (YPX shahri), Chevrolet Cobalt, «5 kunlik ish haftasi», uch tilda | `taksi.js`, `taksidata.js`, `shtaksi.js` va shahar `sh*.js`; fayllari `docs/oyinlar/taksi.js` va `shahar-*.js` |
| YPX xodimi (`ypx`) | 3D, haqiqiy Toshkent markazi, «5 kunlik smena», uch tilda | `ypx.js`, `ypxdata.js`, `ypxhome.js` va shahar: `sh*.js` (quyida «YPX o'yini» bo'limida); fayllari `docs/oyinlar/ypx.js` va `shahar-*.js` |
| Shifokor (`shifokor`) | 3D poliklinika va mahalla uyi, «5 kunlik ish haftasi», uch tilda | `shifokor.js`, `shifdata.js`, `shifdata2.js`, `shifhome.js` va boshqalar (quyida «Shifokor o'yini» bo'limida); fayllari `docs/oyinlar/shifokor*.js`, `shahar-odam.js`, `shahar-uy.js` |
| O'qituvchi (`oqituvchi`) | 3D maktab va hovli, «5 kunlik ish haftasi», uch tilda | `oqituvchi.js`, `oqdata.js`, `oqdata2.js`, `oqhome.js`, `oqsinf.js` va umumiy dvigatel `shhafta.js` (quyida «O'qituvchi o'yini va umumiy dvigatel» bo'limida); fayllari `docs/oyinlar/oqituvchi*.js`, `kasb-odam.js`, `shahar-odam.js`, `shahar-uy.js` |
| Ta'lim vaziri (`talim`) | 3D vazirlik, qishloq maktabi va bog'cha, «5 kunlik ish haftasi», uch tilda | `talim.js`, `tvdata.js`, `tvdata2.js`, `tvhome.js`, `tvnarsa.js`, xonalari `shvazir.js`, `shbogcha.js` va umumiy dvigatel `shhafta.js` (quyida «Ta'lim vaziri o'yini» bo'limida); fayllari `docs/oyinlar/talim*.js`, `idora-odam.js`, `kasb-odam.js`, `oqituvchi-xona.js`, `oqituvchi-hovli.js`, `oqituvchi-odam.js`, `shahar-odam.js`, `shahar-uy.js` |
| Soliq inspektori (`soliq`) | 3D soliq inspeksiyasi, minimarket va mebel sexi, «5 kunlik ish haftasi», uch tilda | `soliq.js`, `soldata.js`, `soldata2.js`, `solhome.js`, `solnarsa.js`, xonalari `shsoliq.js`, `shdokon.js`, `shsex.js`, umumiy `kasbish.js` va dvigatel `shhafta.js` (quyida «Soliq inspektori o'yini» bo'limida); fayllari `docs/oyinlar/soliq.js`, `soliq-xona.js`, `dokon-xona.js`, `sex-xona.js`, `savdo-odam.js`, `kiyim-odam.js`, `idora-odam.js`, `kasb-odam.js`, `oqituvchi-odam.js`, `shahar-odam.js`, `shahar-uy.js` |
| Bank kredit mutaxassisi (`bank`) | 3D bank filiali, minimarket, mebel sexi va mijozning uyi, «5 kunlik ish haftasi», uch tilda | `bank.js`, `bkdata.js`, `bkdata2.js`, `bkhome.js`, `bknarsa.js`, xonasi `shbank.js`, umumiy `kasbish.js` va dvigatel `shhafta.js` (quyida «Bank kredit mutaxassisi o'yini» bo'limida); fayllari `docs/oyinlar/bank.js`, `bank-xona.js`; boshqa o'yinlardan: `dokon-xona.js`, `sex-xona.js`, `savdo-odam.js`, `kiyim-odam.js`, `shifokor-mahalla.js`, `idora-odam.js`, `kasb-odam.js`, `oqituvchi-odam.js`, `shahar-odam.js`, `shahar-uy.js` |
| Tadbirkor (`tadbirkor`) | 3D kafe (bo'sh xona va tayyor kafe) va bank, «5 muhim kun», uch tilda | `tadbirkor.js`, `kfdata.js`, `kfdata2.js`, `kfhome.js`, `kfnarsa.js`, xonasi `shkafe.js`, rasmlari `shkfrasm.js`, umumiy `kasbish.js` va dvigatel `shhafta.js` (quyida «Tadbirkor o'yini» bo'limida); fayllari `docs/oyinlar/tadbirkor.js`, `kafe-xona.js`, `kafe-odam.js`; boshqa o'yinlardan: `bank-xona.js`, `savdo-odam.js`, `idora-odam.js`, `kasb-odam.js`, `shahar-odam.js`, `shahar-uy.js` |

Foydalanuvchi qarori (2026-yil 22-dekabr): YPX xodimi qo'shildi, Dasturchi ro'yxatdan olib tashlandi, boshqa yangi kasb qo'shilmaydi. Hokim o'yinidagi avtobus va piyodalar 3-pull requestda tuzatilgan. YPX haqiqiy Toshkentga 8-pull requestda ko'chirilgan (4-sini ham o'z ichiga oladi). Taksi o'yinini shu Toshkent shahriga foydalanuvchi qarori bilan (2026-yil 22-dekabr) 1-akkaunt ko'chirdi: branch `oyin/taksi-toshkent`, 9-pull request, mashina Chevrolet Cobalt. Eski katakli shahar (`tkcity.js`, `tkcar.js`, `tkgrid.js`, `tktraffic.js`, `tkdata.js`) va uning testlari olib tashlandi. 9-pull request 2026-yil 22-dekabrda `main` ga qo'shildi. Shifokor 3D qilindi (branch `oyin/shifokor`, 12-pull request), O'qituvchi 3D qilindi (branch `oyin/oqituvchi`, 13-pull request, shifokor branch'i ustida), Ta'lim vaziri 3D qilindi (branch `oyin/talim-vaziri`, 14-pull request, o'qituvchi branch'i ustida), Soliq inspektori 3D qilindi (branch `oyin/soliq`, 16-pull request, ta'lim vaziri branch'i ustida), Bank kredit mutaxassisi 3D qilindi (branch `oyin/bank`, 18-pull request, soliq branch'i ustida), Tadbirkor 3D qilindi (branch `oyin/tadbirkor`, 19-pull request, bank branch'i ustida). Bu oltita pull request (12, 13, 14, 16, 18, 19) va taksidagi kichik tuzatish (10-pull request) 2026-yil 23-dekabrda foydalanuvchi ruxsati bilan `main` ga qo'shildi. Shu bilan ro'yxatdagi 11 kasbning hammasi 3D: 2D dvigatel (`scenes.js`, `sc.js`, `engine.js` dagi vazifa oynalari) hozir hech qaysi kasbda ishlatilmaydi, lekin fayllari turibdi.

3D fayllarning hammasi `manba/hokim/src/` da.

Foydalanuvchi qarori (2026-yil 24-dekabr): **Moliya vaziri o'rniga Sudya** (branch `oyin/sudya`, 30-pull request, 29-pull request ustida). «Vazir: 5 yil» o'yini menyudan va saytdan olindi (`docs/oyinlar/vazir.js` va `kasb/moliya.webp` yo'q), manbasi esa repoda turibdi: `vgame.js`, `ministry.js`, `trip.js`, `airport.js`, `vstage.js`, `vsim.js`, `vdata.js`, hikoya `vstory/`; `build.mjs` uni `dist/vazir.js` ga hali ham yig'adi. Qaytarish kerak bo'lsa: `build.sh` ga nusxa qatori, `d1.js` ga karta, `mnj.js` ga qator va rasm (hammasi Git tarixida, `oyin/sudya` dan oldin). Uning ruscha va inglizcha tarjimasi yarmida to'xtatilgan (branch `oyin/vazir-tillar`). O'yinchilarning eski `moliya` natijasi `kasb-sinovi-v1` da qoladi, lekin ko'rinmaydi.

Foydalanuvchi qarori (2026-yil 23-dekabr): chegarachi o'yini YPX dagi grafika va odamlar bilan qayta qilindi. Foydalanuvchi buni to'g'ridan-to'g'ri 1-akkauntdan so'ragani uchun bu ishni 1-akkaunt qildi (`oyin/chegara-real` branch). Ruscha va inglizcha tarjimasi 2026-12-29 da qilindi (branch `oyin/chegara-til`, quyida «Uch tilli hikoyali o'yinlar» bo'limida).

## Tezlik va qotishlar (hamma o'yinlar, 2026-12-25)

Foydalanuvchi so'rovi: «o'yinning har bir qismini sinab ko'r, topilgan hamma lag va xatoni tuzat» (2-akkaunt, branch `oyin/silliq`). O'lchov: har kadrning protsessor vaqti, kech yig'ilgan shaderlar soni, chizish chaqiruvlari. Qotishning asosiy sababi kadr og'irligi emas, birinchi marta ko'rinadigan narsa edi: shader o'sha paytda yig'ilar, rasm o'sha paytda videokartaga chiqardi (birinchi patrul, birinchi kabina, yangi xona, kechqurun: 0,3–3 soniya).

- `src/isit.js`: `warm(renderer, scene, camera, { all, root })` sahnaning hamma shader va rasmlarini boshlash oynasi ortida tayyorlaydi (yashirin narsalar ham), `rehearse` soya va kichik chizishlarni bir marta «mashq» qiladi, `createPace` sekin qurilmada rasm aniqligini bosqichma-bosqich pasaytiradi (tiniqlik qaytib ko'tariladi). **Yangi sahna, xona yoki narsa qo'shsangiz, u ham `warm` dan o'tsin**: chiroqlar soni, soya, `toneMapping` yoki chiqish rangi o'zgarsa, hamma shader qayta yig'iladi, shuning uchun chiroqni o'yin ichida qo'shib-olmang, kuchini 0 qiling.
  - `warm` ning o'zi yetmaydi (2026-12-28, foydalanuvchining Mac'ida o'lchandi): videokarta har bir dastur uchun rasm turiga qarab alohida «pipeline» yasaydi va buni birinchi chizishda qiladi (5–20 ms dan). YPX'da mashina ichiga birinchi qarashda orqa ko'zgu 19 tasini birdan so'rardi: 0,33 soniya qotish. Shuning uchun `warm` dan keyin `rehearse(renderer, scene, camera, nobody)` ham chaqiriladi: hamma narsa 4×4 nuqtaga bir marta chiziladi (yashirinlari, hozir yo'qlari va har xil odam dasturidan bittadan ham).
  - Rasm ichidagi rasm (ko'zgu, televizor) uchun `rehearse(..., rt)`: mashinalarda `ready()` (`shkabina.js`, boshlash oynasi ortida), hokim xonasidagi televizorda `W.rehearseTo(rt, kamera)`.
  - Xona o'yinlarida yangi xona `room()` oxirida (`tryRoom`), kechqurungi uy `h.warm()` da tayyorlanadi. Sahna shu zahoti almashsa, xona `G.room(nom, true)` bilan so'raladi: parda avval yopiladi (`U.dark()`), xona uning ortida quriladi, keyingi `U.fade()` ochadi.
  - Kelib-ketadigan narsaning (bosh ustidagi belgi, hokimdagi manzil belgisi, lunapark attraksionlari, muz maydoni) bittasi sahnada yashirin turadi: hammasi `dispose` qilinsa, dasturi ham o'chadi va keyingi safar qaytadan yig'iladi.
  - Sinov: `test/umum/silliq.py` (`OYIN=yp,tk,hk,...`, `VAQT=120`): bot o'ynaydi, o'yin ichida videokartadan birinchi marta so'ralgan narsalar sanaladi; bitta kadrda 4 tadan ko'p bo'lsa, FAIL.
- `src/yukla.js`: fayllar ketma-ket emas, birdaniga yuklanadi (`fayllar`), uzilsa qayta urinadi. Sekin internetda (`slowLine`) avval kichik rasmlar (`shahar-rasm-s.js`), kattasi keyin; bir marta yuklangan bo'lsa (`localStorage` `mnj-hd`), keyingi safar darrov kattasi.
- `src/boshoyna.js`: boshlash oynasi darrov ochiladi, o'yin uning ortida yuklanadi (`.md.start.yuk`, «Yangi o'yin» tugmasida foiz). Testlar `.md.start:not(.yuk)` ni kutadi.
- Menyu (`engine.js`): kasb tanlab turilganda o'yin fayllari oldindan so'raladi.
- Tekshirilgan natija (dasturiy grafikali 2 yadroli kompyuter, eng sekin kadr): YPX 68–143 dan 25–42 ms ga, taksi 301–540 dan 35–59 ms ga, hokim 333–398 dan 40–46 ms ga, xona o'yinlari 170–290 dan 30–142 ms ga, chegarachi 223 dan 39–54 ms ga tushdi.

## Chiqish, xotira va ovoz (hamma o'yinlar, 2026-12-25)

Avval o'yindan chiqilganda uning bir qismi sahifada qolib ketardi: klaviatura tinglovchilari ishlayverardi, har ochib-yopishda 7–33 MB ish xotirasi va 27–49 MB rasm qo'shilardi. Endi 11 ta o'yinni ketma-ket ikki marta ochib-yopganda xotira o'smaydi (`test/umum/ikki.py`).

- `src/yop.js` dagi `letGo(...)`: chiqishda chaqiriladi va o'yindan o'yinga saqlanadigan narsalarni (modul darajasidagi geometriya, material, rasm keshlari) bo'shatadi. three.js har bir shu narsaga «dispose» tinglovchisini qo'yadi va u yopilgan o'yinni ushlab turadi. **Yangi modul darajasidagi kesh qo'shsangiz**, uni `...Kept()` funksiyasi bilan chiqaring va `letGo` ga bering (hozir: `kitKept`, `carsKept`, `peopleKept`, `malibuKept`, `lampKept`, `closePeople`).
- Sahifaga qo'yilgan tinglovchi va taymerlar chiqishda to'xtashi kerak. Hokim, chegarachi, YPX, taksi: `off_` (`AbortController`), tinglovchiga `{ signal: off_.signal }`, takroriy ish uchun `every(...)`. Xona o'yinlari: `U.gone` (`shui.js`), asbob oynalaridagi halqa `U.gone.aborted` ni tekshiradi (`shifasbob.js` dagi `run`).
- Ovoz: brauzerning boshqa oynasiga o'tilganda to'xtab turadi, qaytganda davom etadi (`shovoz.js`, `shtovush.js`, `shifovoz.js`, `visibilitychange`).
- Boshlash oynasida saqlangan hafta bo'lsa, asosiy tugma (Enter ham) — «Davom ettirish» (`boshoyna.js`, `contFirst`). Avval «Yangi hafta» edi va Enter bosilsa, saqlangan hafta o'chib ketardi.
- Natija: har o'yin `onFinish({ score, stars })` ga **0–1000** ball beradi. Avval hokim va chegarachi 0–100, taksi 3000 gacha berardi; eski natijalar bir marta o'zi aylantiriladi (`engine.js`, `G.b1000`).

## Ekran o'lchamlari (hamma o'yinlar, 2026-12-25)

- Yotiq telefon (balandligi 500 px dan past): tepadagi ko'rsatkich va tugmalar bitta qatorda (42–49 px, avval hokimda 211 px edi), gap pufagi karta va yuzni to'smaydi, uzun oynalarda «Davom etish» tugmasi doim ko'rinib turadi (`style.css` dagi `max-height:500px` bloklari). Planshet va kichik oynada (761–1279 px) ham bitta qator.
- Shahar o'yinlarida yotiq telefonda ilova (ratsiya) kartasi past va ixcham, rul tugmalari ustiga chiqmaydi, xabarlar va navigator karta bilan xarita orasida (`tkui.css` oxiridagi blok). Avval buyurtmani qabul qilish tugmasi rul strelkasi ostida qolardi.
- Tik planshetda (761–930 px) va kichik telefonda ko'rsatkichning nomi ustida, qiymati ostida: ruscha uzun nomlar qiymatga yopishmaydi (`style.css` oxiri, `ichki.css` oxiri). Uzun nom uchun `METERS` da uchinchi element, qisqa nom bor.
- Chegarachida hujjat oynasi o'ng tomonda turadi: `C.setRightInset` (`chpost.js`) kamerani suradi, yo'lovchi bo'sh qolgan joyda ko'rinadi.
- Oynalar tartibi (hokim): «Tuman» paneli `.hk-side` ish kartasining ustida ochiladi, aks holda yopish tugmasi bosilmaydi.
- Yangi oyna yoki tugma qo'shsangiz, 390×844, 844×390, 667×375 va 1024×768 da ham ko'ring: `python3 test/umum/oyna.py` hamma tugmani bosib, har oynaning rasmini oladi va chetdan chiqqan yozuvni aytadi.

## Tiniq yuzlar (hamma o'yinlar, 2026-12-25)

O'yindagi odamlarning teksturasi butun tanaga bitta va kichik, shuning uchun yuz yaqindan loyqa va qiyshiq chiqardi. Endi har odamning yuzi alohida kichik rasmda (3–8 KB):

- `assets/yuz/<model>.webp` va `yuz.json` (rasmning modeldagi o'rni, metrda). `ichki/yuz.py ASL ENGIL [nomlar]` yasaydi: modelning asl (og'ir) nusxasidan oldindan chizilgan yuz olinadi, terisi o'yindagi teksturaga moslanadi. Boshqa kiyimli nusxalar (`man2`, `opa3`, `oshpaz`) asosiy modelning yuzidan bo'yab olinadi, soqol qilchalari chiziladi. Asl nusxalar repoda yo'q (og'ir), yangi model qo'shsangiz, uning GLB sidan `ASL` rasmini Blender'da chizing: skript boshidagi izoh.
- Model o'yin faylida boshqa bo'yga cho'zilgan bo'lsa (hamma `kasb`, `shifokor`, `oqituvchi` modellari 1,70 m), rasm o'rni ham shuncha cho'ziladi (`heights`).
- `yuz.mjs` (`faces([...])`) rasmlarni odamlar fayliga qo'shadi (`f_<model>`, `f_box`). `shmodel.js` (`faceOf`, `dressed` ning 4-argumenti) o'qiydi, `shodam.js` shaderi rasmni yuzning old tomoniga tushiradi (`tF`, `uF`), chetlarida eski teksturaga silliq o'tadi. `soft: .85` bilan boshga yorug'lik yumshoq tushadi, burun ostida qora dog' chiqmaydi.
- `src/shalmash.js`: `swapFace(gavda, kim)` — bitta gavda boshqa odamning yuzi bilan (hamma yuz rasmida ko'z va og'iz bir joyda). Chegaradagi zobitlar shu bilan har xil; `atHome` — xodim uyda o'z yuzi bilan, furajkasiz (`uyda`, `uydaf`: YPX va chegarachi).
- Odamlar fayli o'zgarsa (`*-odam.js`), uni ishlatadigan hamma o'yinni tekshiring. Yaqindan ko'rish: har o'yin sahifasida odamlarni birma-bir chizib ko'ring (old va yon).

## Hokim o'yini: odamlar va mashina

2026-12-25 da (branch `oyin/silliq`) 2-akkaunt o'zgartirdi:
- Uy endi boshqa o'yinlardagi haqiqiy mehmonxona (`shxona.js`, `shahar-uy.js`; `home.js` `opts.room`). Fayl o'yin boshlangandan keyin so'raladi, xona parda ortida quriladi (`game.js` `livingRoom`). Eski chizilgan xona (`drawnRoom`) vazir o'yini va fayl kelmagan holat uchun qoldi.
- Ko'chadagi sahnalar: `LOCS` dagi `ss: [x, z, burchak]` — gapiruvchilar turadigan nuqta va kamera tomoni. Ular nurlar bilan o'lchab topilgan: hech kim yo'lda yoki devor ichida turmaydi, kadrni devor to'smaydi. Avval 22 joydan 14 tasida kimdir to'silgan yoki mashina yo'lida edi. Kamera gapiruvchilar soniga qarab yaqin yoki uzoq turadi (`frameStage`). Yangi joy qo'shsangiz, `ss` ni ham bering.
- Tirbandlik: «Ortga qaytib, aylanma yo'ldan boraman» javobi o'yinni qotirardi (to'siq yo'lni yopgan, yo'l topilmasdi). Endi orqadagi oxirgi ko'chadan aylanadi (`wayRound`, `canDetour`), baribir yo'l bo'lmasa, 1,5–3 soniyada o'zi ochiladi (`WK.noWay`).
- Avtobus (tirbandlikda «avtobusga chiqish»): avtobus probka oldidagi chorrahada boshqa mashinalar navbatini kutib, ba'zan umuman kelmasdi va o'yinchi bekatda qolib ketardi. Endi yonma-yon to'g'ri ketayotgan mashina unga xalaqit bermaydi (`onward`), 40 soniyadan ko'p turib qolgan yoki bekatini o'tkazib yuborgan avtobus bekat oldiga qo'yiladi (`toStop`), burilayotganda yonida turgan mashinaning ichidan o'tmaydi (`into`).
- Video qo'ng'iroq: hokim qo'l ko'tarmaydi, ekranga qarab o'tiradi, qo'ng'iroq qilgan odam butun ko'rinadi. Kabinet va uyda gapiruvchining yuzi suhbat pufagidan pastda turadi (`setTopInset`).
- Hikoyaning 187 ta tugunining hammasi bosib o'tildi: `scene.html#scene=@none`, keyin `HK.runKnot(nom)`.

1-akkaunt qildi (foydalanuvchi so'rovi, 2026-12-24, branch `oyin/hokim-odamlar`): «hokimlar multik bo'lib qolmasin», «mashina Malibu, faqat qorasi».

- Odamlar (`src/hkodam.js`): hokim o'yini boshida `shahar-odam.js`, `talim-odam.js`, `idora-odam.js`, `kasb-odam.js`, `savdo-odam.js` yuklanadi (`hokim.js` yonidan), `chodam.js` ning kiyim variantlari qo'shiladi. `hkodam.js` da `people.js` bilan bir xil funksiyalar bor (`makePerson`, `animPerson`, `setMood`, `setTalking`, `setUmbrella`, `addSign`, `setPose`): `makePerson` bo'sh langar (`THREE.Group`) qaytaradi, `world.js`, `office.js`, `home.js` uni avvalgidek joylaydi. `drawPeople(scene, camera, dt, { H, floor })` har kadrda langarlarni o'qib, bitta umumiy odamlar tizimidan (`shodam.js`) modellarni o'sha joyga qo'yadi; qaysi sahna chizilsa, odamlar o'sha sahnada. `H`: katta odamning bo'yi sahna birligida (tumanda 1,75 metr, xonalarda 1,84). O'tirganda orqa tik, oyoq polda, qo'l tizzada (`shichyur.js` dagidek); `walk` — yurish, `happy` — qo'l ko'tarib sakrash, `angry` — `jahl`, gaplashganda `gap`, soyabon chap qo'lda, plakat ikki qo'lda.
- Kim qaysi model: `hkodam.js` dagi `CAST` (hikoyadagi har bir odam, `data.js` dagi `CHARS`), hokim erkak `vaz`, ayol `ayol` (`vazf` ning yuzi yaqindan g'alati), Nodira `solf`; qolganlar yoshi, kiyimi va `seed` bo'yicha (`lookOf`). Hokim va Nodira yuzlari boshqa hech kimga berilmaydi.
- Portretlar (yuqoridagi rasm, boshlash oynasi, suhbat) `portraitOf`: shu modellardan studiyada chiziladi.
- Moliya vaziri o'yini (saytda yo'q, manbasi bor) `office.js`, `home.js` ni ishlatadi, lekin `opts.people` bermaydi: unda eski `people.js` odamlari qoladi.
- Hokimning mashinasi (`src/hkmalibu.js`): qora, Malibu sinfidagi o'rta-katta sedan, kodda chizilgan o'z dizaynimiz (ishlab chiqaruvchi belgisi va aynan dizayni yo'q), xrom chiziqlar, 18 dyumli kumush g'ildiraklar, raqam `10 A 001 BA`. `world.js` dagi `makeCar()` uni haqiqiy uzunligida (4,8 m) qo'yadi. Trafikdagi mashinalar `hkmashina.js` da.
- Suhbat kamerasi (2026-12-29, branch `oyin/hokim-til`; `src/hkkamera.js`): hokim joyga borib gaplashganda kamera doim bir tomondan (janubi-sharqdan) qarardi va har yigirmanchi joyda odamlar o'rniga uy devori ko'rinardi. Endi atrofdagi devor va tomlar tekshirilib, odamlar ko'rinadigan tomon tanlanadi (2026-12-30 dan shahar xaritasi bo'yicha, quyidagi bo'lim). Yotiq telefonda odamlar biroz pastroqda turadi, gap ularning boshini yopmaydi. Sinovi `test/hokim/kamera.py`: 515 ta joy va uy darvozasi, odam ko'rinmaydigani 0.
- Suhbatdoshning jinsi (`hot.js` dagi `W(ism, kim, {...})`): `female: true` yozilmagan bo'lsa, erkak. Avval tasodifan tanlanib, 22 ta erkak («Rustam aka», «Jasurbek») ayol bo'lib chiqqan edi.
- Sinash: `scene.html#scene=v_chiroq&m=3` (kabinet, `&ayol=1` ayol hokim), `#scene=@home&m=6` (uy), `#scene=@walk&m=6` (mashina va piyodalar); `window.HkOdam` da langarlar va `lookOf`. `node test/hokim/yol.mjs` va `python3 test/hokim/avtobus.py 14`: xato 0.

## Hokim shaharchasi: haqiqiy ko'rinish

2-akkaunt qildi (foydalanuvchi so'rovi, 2026-12-30, branch `oyin/hokim-shahar`): «hokim shaharchasini haqiqiy qil, kabinetdan tashqarida hali ham o'yinchoq shaharga o'xshaydi». Bog'iston tumani endi taksi va YPX'dagi Toshkent bilan **bitta dvigatelda** (`shahar.js`) chiziladi: yer, yo'l, fasadlar, daraxtlar, fonarlar, osmon, ob-havo, mashinalar va odamlar o'sha. Eski o'yinchoq modellar (Kenney), `cars.js` va `scripts_glb.cjs` olib tashlandi, `hokim.js` 3,3 MB dan 2,5 MB ga tushdi.

**Nega xaritasi alohida** (foydalanuvchi so'radi, 2026-12-30): hikoya o'ylab topilgan qishloq tumanida bo'ladi (paxta va bug'doy dalasi, kanal, g'isht zavodi), hokim qarorlari joylarni o'zgartiradi (bog' o'rniga maktab yoki savdo markazi), voqealarda pora va prokuratura bor. Haqiqiy tuman ustiga qo'yilsa, haqiqiy amaldorlarga ayblov bo'lib ko'rinardi (Mazmun qoidalari, 1 va 5).

**Birliklar.** O'yin mantig'i (`map.js`, `world.js`: harakat, svetofor, navigator, avtobus, sahnalar) avvalgi birlikda qoldi, chizish esa metrda: 1 birlik = 8 metr (`hkreja.js` dagi `K`). Harakatlanuvchi hamma narsa 8 marta kattalashtirilgan `dyn` guruhida. Kamera ikkita: `W.camera` (birlikda, mantiq va gap pufagi uchun) va `W.cam` (metrda, chizadi, har kadrda birinchisiga ergashadi). `warm`, `rehearse` va nur tashlash uchun `W.cam` beriladi.

| Fayl (`manba/hokim/src/`) | Vazifasi |
|---|---|
| `hkreja.js` | reja, metrda: binolar, 492 ta hovli (uy, devor, darvoza, tok, daraxt), dala, kanal, daryo, yo'lak, daraxtlar, chirog'i o'chadigan hududlar (`ZONA`) |
| `hkshahar.js` | shahar: `createTown` (dvigatel, hovlilar, dalalar, olis yer, tog'lar, avtobus yo'lagi, vaqt, ob-havo, fasl), `townQuality(telefon)` |
| `hkbino.js` | qo'lda yasalgan binolar: hokimiyat va maydoni, maktab, poliklinika, bank, bozor, teleminora, bog' favvorasi, sanoat zonasi, g'isht zavodi, 12-uy, ko'priklar, simyog'ochlar, Yangi yil archasi (`archa`) |
| `hkfasl.js` | fasllar: barglar, yalang'och daraxtlar, ekin, qor |
| `hkqurilish.js` | hokim qarori bilan o'zgaradigan 13 joy (`JOY`) va ularda quriladigan 14 xil bino (`KIND`), qurilish maydoni (kran, havoza, devor), lunapark attraksionlari, muz maydoni |
| `hkmashina.js` | mashinalar: `makeVehicle` bo'sh langar qaytaradi, `createFleet` ularni taksi va YPX modellari bilan chizadi (ko'rinmaydiganini chizmaydi); avtobus Toshkentnikidan qisqartirilgan, 8,3 m |
| `hkkamera.js` | suhbat kamerasi: xarita bo'yicha (uy balandligi, hovli devori, yangi bino, bekat tomi, o'z mashinasi) va qo'lda yasalgan narsalarning o'z uchburchaklari bo'yicha (`createSolids`: bozor darvozasi, ustun, soyabon) hisoblanadi. Suhbatda (`TALK`) taxminan 7 metrdan, hokimning yelkasi ortidan sal yondan qaraydi: ikkala bosh ko'rinadi, mashina, yordamchi va daraxt shoxlari orada turmaydi; hech biri to'g'ri kelmasa, uzoqroqdan (`EYES`). Kamera bir joydan boshqasiga odamlar atrofida yoy bo'ylab o'tadi, yo'lida uy bo'lsa, boshqa tomondan yoki tomi ustidan (`world.js` dagi `orbit`) |
| `world.js` | mantiq: harakat, piyodalar, olomon, haydash, sahnalar, tutun, sel, politsiya, konfetti; oxirida `W` ning funksiyalari |

- **Xaritani o'zgartirish.** Bino, yo'l yoki yo'lak o'zgarsa: `cd manba/hokim && node xarita/bogiston.mjs > /tmp/bg.json && python3 xarita/bogiston.py assets/hokim/bogiston.bin < /tmp/bg.json` (7 KB). Daraxt, devor va bo'sh joylar (`DARAXT`, `HOVLI`, `BOSH`, `YUZA`) o'yin boshlanganda o'qiladi, ularga bu kerak emas.
- **Yangi voqea joyi** `world.js` dagi `LOCS` ga yoziladi: `p`, `d`, `h`, `a` umumiy ko'rinish, `ss: [x, z, burchak]` gapiruvchilar turadigan nuqta va kamera tomoni. Keyin `test/hokim/joylar.py` ishga tushiriladi: hech kim yo'lda, devorda yoki daraxtda turmasligi, kamera hammani ko'rishi kerak.
- **Yangi bino (qaror)** `hkqurilish.js` ga: `JOY` ga o'rni va o'lchami, `KIND` ga chizilishi. Moddalar umumiy (`S.om`, `S.pm`, `S.wm`), shuning uchun o'yin ichida paydo bo'lganda qotmaydi; yozuvi `hkbino.js` dagi `SOZ` ga qo'shiladi.
- Yo'l chetiga yaqin 31 ta hovli toraytirildi (`hkreja.js` dagi `trim`): yo'lakda 5 metr bo'sh joy qoladi. Piyoda yo'li haqiqiy devorlarni aylanib o'tadi (`free`, `mend`).
- Harakat: haydovchilar to'xtash chizig'ida to'xtaydi (`STOP_AT`), qizil chiroqda turgan navbat «tiqilib qolgan» deb hisoblanmaydi (`c.red`). 4 daqiqalik sinovda ustma-ust tushish 0, tiqilib qolib boshqa joyga o'tkazilgan mashina odatda 0–1 (avval 12); o'yinchining ko'zi oldida (80 metrgacha) mashina 50 soniyagacha yo'qolmaydi.
- **Gap pufagi boshlarni yopmaydi.** `game.js` dagi `placeBubble` pufakning pastki chetini `W.walk.clear(px)` ga beradi: ko'cha suhbatida kamera shunga qarab nishonga oladi, hikoya sahnalarida rasm pastga suriladi (`lift`). Kamera bilan gaplashayotganlar orasidan sayr qiluvchilar o'tmaydi (`onStage`: ular orqaga qaytadi). Suhbat paytida «Tuman bo'ylab» ro'yxati yashirinadi (`style.css`).
- **Suhbat joyi tanlanadi, faqat qidirilmaydi:** `game.js` dagi `spotSite` ko'cha bo'ylab yaqin joylarni `W.spotOk` bilan tekshiradi: hokim, suhbatdosh va Nodira devor, daraxt, chiroq, belgi, ustun yoki yo'lda turmaydi, ikkala yuz yaqindan ko'rinadi, boshqa chaqiriqdan 7 metrdan uzoq. Nodira hokimning yonidagi bo'sh joyni o'zi topadi (`aside`). Chiroq, belgi va skameykalarni `S.furn.thing(x, z, r)` biladi.
- **Hech kim havodan paydo bo'lmaydi.** Chaqirgan odam kun boshidan o'z joyida kutib turadi va suhbatdan keyin ham qoladi (`game.js` dagi `waitAt`); chaqiriq Nodiraning o'ziniki bo'lsa, u hokimni aylanib o'tib, oldiga kelib gapiradi (`W.walk.speaker`). Hikoya sahnasida birinchi satrlarda gapiradiganlar sahna ochilganda joyida, keyin keladiganlar va olomon kadr chetidan bo'sh yo'ldan yurib keladi (`walkUp`, `stepTo`), qatorda turganlar surilmaydi (`inRow`).
- **Yorug'lik soatga qarab o'zgaradi** (`W.setClock(daqiqa, oy)`, `game.js` dagi `tick()`): ish kuni davomida kech kiradi, quyosh taxminan Toshkentdagidek oy bo'yicha botadi (`SUNSET`), har bir tashrifdan keyin vaqt ko'z oldida o'tadi. `W.setTime("day"|"eve"|"night")` uni bekor qiladi.
- Ob-havo oy bo'yicha tanlanadi (`game.js` dagi `wxFor`), lekin shoshilinch chaqiriq qor bo'roni (`boron`) bo'lsa, o'sha kuni qor, sel xavfi (`sel_xavf`) bo'lsa, yomg'ir yog'adi (`S.sky`, saqlanadi). Bozordagi yong'in (`yongin`) va gaz portlashi (`gaz_portlash`) chaqirig'ida qaror qilinguncha qora tutun ko'tarilib turadi (`W.fire`).
- Qishda ismi yo'q odamlar issiqroq kiyinadi (`hkodam.js` dagi `warm`, `setCold`: ko'ylak o'rniga xudi, kurtka, kardigan; Nodira ham to'q issiq kiyimda, yuzi o'sha: `solfq`, `chodam.js` dagi `dyed`), gulzorlar quriydi (`modda.js`, 22-modda, 10), avtobus yo'lagining bo'yog'i qor ostida ko'rinmaydi, kechasi qor yorug'ni qaytargani uchun ekspozitsiya past.
- Yuklanayotganda shahar chizilmaydi (`createWorld({ rest })`, `W.rest(false)`): aks holda ochilish uch barobar cho'zilardi. Videokartasiz sinov mashinasida: kompyuterda 12,6 s (eski o'yinchoq shahar 10,1 s), telefon o'lchamida 9,4 s (9,1 s).
- Kabinetdagi televizor shaharni jonli ko'rsatadi (`W.renderTo`), derazalarda esa o'sha paytdagi fasl va ob-havo bilan haqiqiy ko'rinish turadi (`W.photo`: bozor, teraklar, tog'lar; faqat biror narsa o'zgarganda qayta olinadi).
- Politsiya (`police:1`) chorrahadan sirena bilan kelib, hokimiyat maydonida to'xtaydi; sel (`flood:1`) Oqsoy ko'chalarini loyqa suv bosadi; qurilish, konfetti, tanga va tutun ham metrda.
- Taksi, YPX va boshqa o'yinlar bilan umumiy fayllarga qo'shilgan sozlamalar ularni o'zgartirmaydi: `createShahar({ own })`, `wallMaterial(..., zona)`, `createTrees` ning `season`, `refresh`, `WX.grass`, `paintMask` ning 8–9-turlari, `obidaMaterial({ lit })`, `createFurniture` ning `again` va `near` (kameraga juda yaqin chiroqning shu'lasi), `S.dark`.
- Chizish hajmi: 60–130 chaqiruv, 250–650 ming uchburchak; telefonda kichik rasmlar (`shahar-rasm-s.js`) va kamroq daraxt.
- Sinovlar (`test/hokim/`): `korinish.py` (ko'rinish: fasl, vaqt, ob-havo, qurilganlar), `joylar.py` (22 joy, keyin kelganlarning yo'li ham), `kamera.py` (1030 ta suhbat joyi va o'yin tanlaydigan 3936 ta joy), `avtobus.py 14`, `rul.py` (hokim o'zi haydaydi), `../traffic.py` (4 daqiqa harakat), `node yol.mjs`. Bitta shoshilinch chaqiriqni ko'rish: `scene.html#scene=@walk&m=1&must=boron` (`must` ga chaqiriq `id` si).

## Odamlar: yelka, yurish, o'tirib-turish (hamma 3D o'yinlar)

Foydalanuvchi so'rovi (2026-12-24, 2-akkaunt, branch `oyin/odam-yurish`): «odamlarning yelkasi g'alati, qadam tashlashi ham noto'g'ri: yelkasini va yurishini to'g'rila». Shu kuni 1-akkaunt ham yelkani tushirgan va YPX xodimini baquvvat qilgan edi (28-pull request); uning `relax` va `standing` usuli o'rniga quyidagisi keldi, baquvvat xodim (`BUILD`, `strong`) saqlandi.

**Sabab.** Har bir odam modeli boshqacha holatda yasalgan (qo'li 10 yoki 30 daraja ochiq, kafti oldinga yoki songa qaragan, tovoni tashqariga burilgan), harakatlar esa bitta model skeletida yozilib, burchaklari hammaga o'zicha qo'yilgan. Shuning uchun yelka, qo'l va oyoqlar boshqa modellarda 20–40 daraja qiyshaygan, qadam uzunligi tezlikka to'g'ri kelmay, oyoq sirpangan.

**Hozir qanday (`src/shmos.js`, `src/shodam.js`, `src/shmodel.js`):**
- Har model uchun «tik turish» holati o'zi hisoblanadi (`neutral`): qo'llar yonda (tana eniga qarab), kaftlar songa qaragan, oyoqlar tik, tovonlar yerda. Harakatlar shu holatdan burilish sifatida o'tkaziladi. Qaysi klip qaysi modelda yozilgani `shmodel.js` dagi `MADE` da: yangi klip qo'shsangiz, shu yerga yozing.
- Yurish va turish haqiqiy odamlardan yozib olingan: CMU Graphics Lab Motion Capture Database. `xarita/yurish.py` yozuvlarni o'rtachalaydi, chap va o'ng tomonni tenglaydi va `assets/shahar/harakat.bin` ga (29 KB) yozadi; `build-shahar.mjs` uni `shahar-odam.js` ga qo'shadi. Erkak, ayol va bola yurishi alohida (`yur`, `yurf`, `yurk`).
- Qadam: tezlik uchun yettita uzunlik (`STEPS`) bor, o'yin tezlikka mosini tanlaydi va oyoqni qayta hisoblaydi: yerda turgan tovon joyidan siljimaydi (`levels`, `carry`). Sekin yurganda qadam ham qisqa, ham siyrak bo'ladi.
- O'tirish va turish (`shichyur.js` dagi `sit`, `stand`): odam stulga orqasini o'girib, oyog'i joyida turgan holda egilib o'tiradi. Stul bilan stol orasida tik turishga joy (`0,42 m`) bo'lsa, `out` nuqtasi kerak emas: odam stul oldida turadi.
- Gapirganda (`gap`, `suhbat` va boshqalar) oyoq va son joyida qoladi, faqat tana va qo'llar harakatlanadi (`planted`).
- Baquvvat YPX xodimi (`shmodel.js`, `BUILD`, `strong`) skelet hisobidan oldin qo'llanadi. Sonlari kamaytirildi: qo'llar tabiiy osilganda avvalgi qiymatlar yelkaga yostiq qo'yilgandek ko'rinardi. O'chirib solishtirish: `globalThis.SH_BULK = 0`. Boshqa modelni ham baquvvat qilish uchun `BUILD` ga nomini yozish kifoya.
- Chegarachi va bojxonachi formasi (`chodam.js`, `repaint`): nur qaytaruvchi chiziqlar o'rni atrofidagi matodan to'ldiriladi (`fillAround`), kepkaning soyaboni va kamar qora charm bo'lib qoladi. Avval chiziq chetlarida qora-yashil dog'lar qolardi.

**Eslatma.** `shmos.js`, `shmodel.js`, `shodam.js`, `shichyur.js` ni hamma 3D o'yinlar ishlatadi: o'zgartirsangiz, hammasini qayta yig'ib sinang. Oldingi va keyingi rasmlar: `manba/hokim/test/odam/rasm/`.

## Chegarachi o'yini: bilish kerak bo'lganlar

2026-12-25 da (branch `oyin/silliq`) 2-akkaunt o'zgartirdi: yo'lovchining yuzi pasportdagi yoshiga mos (`cdata.js` `yosh`, `chodam.js` `lookOf`: 28 gacha `yigit`, 46 gacha `man`, keyin `ota`, `biz`, `bobo`; ayollar `qiz`, `ayol`, `opa`), shuning uchun `kasb-odam.js` ham yuklanadi; yosh qiz ro'molda bo'lishi mumkin (`scarfed`, `qizr1`–`qizr3`); zobitlarning yuzi har xil (`chg_man`, `chgf_ayol`…, hikoyadagilarda `yuz`), o'yinchi (seed 7, 8) o'z yuzida; uyda forma va furajkasiz; kabina chirog'i yo'lovchining yuzini yoritadi; `Siz` gapirganda kamera yo'lovchining yelkasi yonidan qaraydi; monitorda pasport dasturi. Hikoyaning 54 ta tugunining hammasi bosib o'tildi (`cscene.html#scene=@none&m=<oy>`, `CGH.runKnot(nom)`).


- Grafika YPX bilan bir xil: osmon (`shosmon.js`), odamlar (`shodam.js`, `shahar-odam.js`), mashinalar (`shmashina.js`), rasmlar (`shahar-rasm*.js`), uy (`shxona.js`, `shahar-uy.js`). `cgame.js` bu fayllarni o'yin boshida `chegara.js` yonidan yuklaydi: `shahar-odam.js`, `shahar-mashina.js`, `shahar-mashina2.js`, `shahar-rasm.js`, `shahar-rasm-k1.js` (telefonda `shahar-rasm-s.js`), `shahar-uy.js`. Artefaktga ham shular yuklanadi.
- `chodam.js`: chegarachi (yashil, `chg`/`chgf`) va bojxonachi (to'q ko'k, `boj`/`bojf`) formasi YPX xodimi modelidan bo'yab olinadi; qiz, erkak va yigit modellariga yana 5, 5 va 4 xil kiyim rangi qo'shiladi (`qiz1`… `yigit4`). `lookOf(spec)` eski o'yindagi odam tavsifidan model, kiyim va bo'yni tanlaydi. Soxta pasportdagi surat har doim boshqa yuzli modeldan olinadi.
- `chpost.js`: zal (beshta kabina, ilonsimon navbat, bojxona), smena boshlig'i xonasi (T shaklidagi stol, hamma o'tiradi), qo'shimcha tekshiruv xonasi (tik turib ishlanadigan stol, oltita joy) va besh punktning tashqi manzarasi. Xonalarda yaqin kadr odamlar orasidan to'siqsiz burchakni o'zi tanlaydi (`roomShot`). Pasport va panel rasmlari shu sahnaning uzoqdagi studiyasida chiziladi (`portrait`).
- `chuy.js`: oila YPX uyida o'tiradi. Dovut-ota yili inspektor postdagi yotoqxonada, oila bilan planshetda video qo'ng'iroq. Uyda formasiz (`uyda`, `uydaf`), yuzi o'sha.
- Sinash: `cscene.html#scene=@shift&m=12&fast=1` (smena), `#scene=cg_attest,ct_kinolog&m=11` (xonalar), `#scene=@eve&m=24` (yotoqxona). Sinov sahifasida `window.ChegaraDebug` bor: kim qayerda turgani, `shot(...)`, `setSite(...)`. Odam va kiyim ro'yxati: `test/ch/odamtest.js` (`dist/odamtest.html`). Hikoya sahnalarini bosib o'tib, xatolarni yig'adigan test: `python3 test/ch/sahna.py <knotlar> <oy> <nom>`.

## Uch tilli hikoyali o'yinlar (chegarachi va hokim, 2026-12-29)

2-akkaunt qildi (foydalanuvchi so'rovi, 2026-12-29, branch `oyin/chegara-til`). Chegarachi o'yini endi o'zbekcha, ruscha va inglizcha. Til boshlash oynasida tanlanadi (`bilga-lang`, boshqa o'yinlar bilan bitta kalit); hikoya, hujjatlar, baza, tugmalar, oylik hisob, tablo, monitor va xarita shu tilda. Hokim o'yini ham shu usulda tarjima qilingan (branch `oyin/hokim-til`, quyida alohida).

- **Hikoya matnlari** (`cstory/*.ink`) o'zbekcha yoziladi, tarjimasi `cstory/til/<shu nom>.txt` da: har bir matn uch qator (o'zbekcha, ruscha, inglizcha), orasida bo'sh qator, `# knot` izoh. O'zbekcha qator ink'dagi matn bilan aynan bir xil bo'ladi. `scripts_compile.cjs` (`til.cjs` yordamida) ink ichida matn o'rniga `§kalit¦o'zgaruvchi={o'zgaruvchi}` belgisini qo'yadi, uch tildagi matnlar `build/cstorytil.json` ga tushadi. Tarjimasi yo'q matn bo'lsa, yig'ish to'xtaydi va ro'yxatini chiqaradi. Matnlar ro'yxatini ko'rish: `node til.cjs cstory 10_termiz.ink`.
- Shartli matn ham ishlaydi: `{ayol:…|…}`, `{x == "a":…}`, `{not x:…}`; tarjimada shart boshqacha qo'yilishi mumkin (masalan, ruscha fe'lning ayol va erkak shakli).
- **Oyna so'zlari** `src/ctil.js` da: `o'zbekcha|ruscha|inglizcha` qatorlari. Kodda `T("o'zbekcha", qiymat…)`: `{0}` — qiymat, `{0#год;года;лет}` — songa mos shakl, `{f#сдала;сдал}` — ayol yoki erkak uchun (oxirgi argument `{ f: true }`). O'zbekcha matn kodda qoladi, shuning uchun koddagi matn o'zgarsa, `ctil.js` dagi qator ham o'zgartiriladi. Umumiy qismi `src/til.js` (`createTil`: `T`, `tx`, `f1`, `fmt`, `li`).
- **Saqlash:** holatda belgi (`§…`) saqlanadi, shuning uchun bir tilda boshlangan o'yin boshqa tilda davom etadi. Tarjimadan oldin saqlangan o'yin ham ochiladi (`tx` eski o'zbekcha gapni ham taniydi).
- **Qarorlar:** devordagi katta yozuvlar haqiqiy postdagidek o'zbekcha qoladi (KIRISH, CHIQISH, post nomi), ostidagi kichik qatori, tablo, monitor va xarita o'yinchining tilida; yo'lovchining ism-familiyasi pasportdagidek lotin harflarida; firma nomlari lotincha.
- **Sinov:** `node test/til.mjs` (tarjimasi yo'q yoki ishlatilmaydigan so'zlar), `python3 test/umum/til.py ch ru <sahnalar> <oy> <nom>` (sahnalarni tanlangan tilda bosib o'tadi: xato, tarjimasiz qolgan so'z). 54 ta sahna, smena, oy yakuni va kechqurun ikki tilda to'liq bosib o'tilgan: xato 0, tarjimasiz so'z 0.
- **Hokim o'yini** (foydalanuvchi so'rovi, 2026-12-29, branch `oyin/hokim-til`): hikoya tarjimasi `story/til/*.txt` da (1532 matn), ariza, topshiriq, oyna, budjet, qoida va savollar so'zlari `src/htil.js` da (1700 qator).
  - Qismlardan yig'iladigan gap kodda ro'yxat qilib yoziladi: `["{0}: eski suv quvurlari", "Chinor"]` — birinchisi qolip, keyingilari qiymatlar (mahalla, son). `game.js` dagi `tt()` belgini (`§…`), ro'yxatni yoki oddiy so'zni o'yinchining tiliga o'giradi. Holatda (`S.pending`, `S.due`, `S.log`, `S.jazoWhy`) ham shu ro'yxat saqlanadi. Yangi topshiriq (`hot.js`, `data.js`) shu ko'rinishda yoziladi va qolipi `htil.js` ga qo'shiladi.
  - Ovoz: yozib olingan mp3 lar faqat o'zbekcha; ruscha va inglizchada gaplarni brauzerning shu tildagi ovozi o'qiydi, u ham bo'lmasa, faqat yozuv chiqadi (`src/voice.js`).
  - Shahardagi peshtaxtalar va stoldagi taxtacha o'zbekcha qoladi; xaritadagi nomlar, televizor yozuvi va stoldagi qog'ozlar o'yinchining tilida. Bog'iston tumani ruschada «Багистанский район», inglizchada Bogiston district.
  - Sinov: `node test/til.mjs` hokimni ham tekshiradi; `python3 test/umum/til.py hk ru m_suv_yol,k_soliq 3 nom`. 187 ta sahna va chorak, yil, besh yil yakunlari ikki tilda bosib o'tilgan.

## MyNextJob menyusi (kasb egalari aylanasi)

1-akkaunt qildi (foydalanuvchi so'rovi, 2026-12-23, branch `oyin/mynextjob`).

- Bosh sahifa (`engine.js` dagi `vHome`, `ringInfo`, `ringInit`): 11 kasb egasi to'liq bo'yi bilan aylana bo'lib turadi. Strelkalar, klaviatura (← →, Enter), sichqoncha yoki barmoq bilan surish va yondagi odamni bosish bilan tanlanadi; oldindagisini bosish yoki «O'ynash» o'yinni ochadi. Yonida: o'yin turi, kasb tavsifi, «O'yinda nimalarni o'rganasiz» (3 band), ko'nikmalar, maosh va lavozim zinapoyasi. Tanlangan kasb `sessionStorage` dagi `mnj-ring` da saqlanadi.
- Matnlar: `manba/kasb-sinovi/mnj.js` (`window.MNJ`: `fy` — profil sahifasidagi kichik yuz rasmining markazi, `fmt` — o'yin turi, `learn` — 3 band). «O'rganasiz» bandlari topshiriqlardagi `les` matnlari va o'yin tavsiflaridan olingan. Qatori yo'q kasb aylanada eski multfilm portreti bilan chiqadi.
- Ko'rinish (foydalanuvchi so'rovi, 2026-12-26, branch `oyin/menyu-dizayn`; eski moviy naqshli fon va oq kartochka yoqmagan, o'yinlardagi qahramon tanlash ekranlari namuna qilib olingan): to'q fonda plitkali (girih) sahna, ustida tanlangan kasb rangidagi yorug'lik (`--sc`, rang `d*.js` dagi `c`, almashganda silliq o'tadi), orqada kasb nomi katta harflarda (`#ringBig`, uzunligiga qarab sig'diriladi), sahna yonlarida strelkalar, pastda 11 ta yuz qatori (`#ringRos`, `fy` bo'yicha kesiladi, bosilsa o'sha kasbga o'tadi, telefonda suriladi), o'ngda to'q kartochka va katta sariq «O'ynash» tugmasi (noutbukda kartochka pastida, telefonda nom tagida). Uslublar `src.html` dagi «MyNextJob, like a game's character select» blokida. Yuqoridagi sarlavha qatori hamma sahifada to'q (`.band`).
- Rasmlar: `manba/kasb-sinovi/rasm/<kasb>.webp` (500×1280, shaffof fon), saytda `docs/oyinlar/kasb/`. Ular o'yinlardagi odam modellaridan studiyada chizilgan: `manba/hokim/src/kasbrasm.js` (sahna, yorug'lik, poza), `node build-kasbrasm.mjs`, keyin `dist/` da `python3 -m http.server 8781` va `python3 ichki/kasbrasm.py [kasb ...]`. Qaysi kasbga qaysi model: `ichki/kasbrasm.py` dagi `KASB`. Skript `fy` ni ham chiqaradi, uni `mnj.js` ga yozing.
- Poza: o'yinlardagi tik turishning o'zi (yuqoridagi «Odamlar» bo'limi), faqat bosh sal buriladi. 2026-12-25 da hamma rasm tiniq yuzlar bilan qayta chizildi (modellar o'sha).
- Til (foydalanuvchi so'rovi, 2026-12-29, 2-akkaunt, branch `oyin/til`): sayt birinchi marta ochilganda uch tilda «Tilni tanlang» oynasi chiqadi (`engine.js` dagi `askLang`, `.lgq`), har bir qurilmada bir marta (`localStorage` dagi `mnj-til`); to'g'ridan-to'g'ri havola (`#p&kasb=...`) bo'lsa, avval til, keyin o'yin. Bilga'dan til bilan kelgan odamdan so'ralmaydi. Tanlov o'sha `bilga-lang` kalitida, keyin sarlavhadagi UZ | RU | EN tugmalari bilan almashtiriladi (`head`, `setLang`). Menyu matnlari: o'zbekchasi `d*.js` va `mnj.js` da, ruscha va inglizchasi `til.js` da (`TIL`: n, job, salT, lad, learn, what; `TILFMT`), sahifa matnlari `engine.js` ning o'zida `L("uz", "ru", "en")` bilan. Biror o'yin hali tarjima qilinmagan bo'lsa, `til.js` da unga `uz: true` yoziladi: kartochkada shu haqda yozuv chiqadi (hozir hamma o'yin uch tilda). Sinov: `manba/kasb-sinovi/test/til.py` (4 ekran, 3 til, 11 kartochka: hammasi sig'adi, tarjimasiz so'z yo'q). Yangi kasb qo'shilsa, `til.js` ga ham qator qo'shiladi.
- Kasbiy profil (`engine.js`: `skills`, `matches`): 3D o'yinlarda alohida ko'nikma topshiriqlari yo'q, shuning uchun ko'nikmalar kasb kartasidagi qiymatlar (`d*.js`) va o'yinchining natijasidan (0–1000) hisoblanadi. 2026-12-25 gacha profil 3D o'yinlardan keyin ham bo'sh turardi. Sertifikat ustuni faqat sertifikat bo'lsa chiqadi.
- Yangi kasb qo'shilsa: `KASB` ga model, `mnj.js` va `til.js` ga qator, rasmni chizing, `./build.sh`.
- 3D chiza olmaydigan brauzer (WebGL 2 yo'q yoki o'chirilgan; 2026-12-29, branch `oyin/webgl-xabar`): avval o'yin «Yuklanmoqda… 75%» da qotib qolardi, endi `launch3D` boshida tekshiriladi (`chizadi()`) va uch tilda nima qilish kerakligi yoziladi. Sinash: Chrome'ni `--disable-3d-apis` bilan oching.

## Kunning o'rtasidan davom ettirish (2026-12-26)

Foydalanuvchi so'rovi: o'yindan chiqib, qaytib kirganda o'sha joydan davom etsin. Avval taksi, YPX, shifokor va 6 ta xona o'yini faqat kun oxirida saqlanardi, «Davom ettirish» esa faqat 2-kundan chiqardi: kunning o'rtasida chiqilsa, o'sha kun boshidan, 1-kunda chiqilsa, butunlay boshidan boshlanardi. Hokim va chegarachi har qadamdan keyin saqlanadi, ularda o'zgarish yo'q.
- Endi har bir tugagan vaziyat, buyurtma yoki chaqiruvdan keyin `S.mid = { d: kun, k: keyingi vaziyat, D: kunning hisobi }` saqlanadi (`shhafta.js` va `shifokor.js` da vaziyat sikli, `taksi.js` da `mark()` buyurtma va oraliqdagi safarlardan keyin, `ypx.js` da `keepDay()` chaqiruv tugaganda). Kun oxirida `S.mid = null`.
- Saqlanadigan hisob: xona o'yinlari va shifokorda soat (`t`), `ok`, `part`, `bad`, `log`, kun boshidagi ko'rsatkichlar (`before`); taksida `MID` ro'yxati (buyurtma raqami, safarlar, yo'l haqi, komissiya, yoqilg'i, jarimalar, baholar va boshqalar); YPX'da `t`, `k`, `stops`, `reps`, `chases`, `helped`, `before`. Ko'rsatkichlar (`S.m`) va yoqilg'i `S` da.
- Davom ettirilganda kun ertalabki qismdan (xonaga kirish, postdan mashinaga o'tirish, taksi garajdan) boshlanadi, keyin keyingi vaziyatdan davom etadi; soat va natijalar o'sha-o'sha. Shifokorda triaj qayta o'ynalmaydi.
- Boshlash oynasi (`boshoyna.js`): `at` — kunning o'rtasida qolgan kun (1-kun ham), tugmada «Davom ettirish (N-kun)».
- Sinov: `test/umum/yarim.py` (`OYIN=oq|tv|sq|bk|kf|sd|sf`), `test/tk/yarim.py`, `test/yp/yarim.py`.

## Davlat raqamlari va IMRS bannerlari (2026-12-26)

Foydalanuvchi so'rovi: xavfsizlik uchun mashinalarda haqiqiy raqamga o'xshash raqam bo'lmasin, shaharda IMRS logotipi ko'rinib tursin.
- Oddiy mashinalarning hammasida (shahar harakati, to'xtab turgan mashinalar, chegarachidagi mashinalar, taksi, hokimning qora sedani) raqam o'rnida `IMRS.uz` (`shmashina.js` dagi `plateSheet`, `shtaksi.js`, `hkmalibu.js`; bo'shliqsiz raqam butun plastinka bo'ylab yoziladi, o'ngda bayroq va UZ).
- YPX mashinalarining raqami o'zgarmadi, faqat viloyat kodi `01` o'rniga `UZ`: o'yinchiniki `UZ A 021 FB`, sherigi `UZ 117 YPX`, ta'qibdagi ekipajlar `UZ 214 YPX`, `UZ 305 YPX` (`shpatrul.js`, `shsport.js`, `shdunyo.js`).
- YPX va taksi shahrida katta yo'llar bo'yida IMRS bannerlari (`shjihoz.js`: `board` ustun va ramka, `boardf` ikki tomonidagi logotip, o'zi yorug', kechasi ham ko'rinadi). Har 320 m katta yo'lga bittagacha, bitta 420 m kvadratda bittadan ko'p emas, ko'pi bilan 100 ta; yo'lga 30° burilgan, atrofidagi 13 m da daraxt ekilmaydi. Logotip `assets/shahar/imrs.webp` (foydalanuvchi bergan rasmdan kesib, 4 marta kattalashtirilgan), `build-ypx.mjs` va `build-taksi.mjs` uni `.webp` dataurl qilib qo'shadi.
- Ko'rish: `test/yp/shahar.py` (`npx esbuild src/shtest.js ... --loader:.webp=dataurl`), bannerlar ro'yxati `S.boards` da (x, z, h).

## Yomg'ir va qor (taksi va YPX, 2026-12-26)

1-akkaunt qildi (foydalanuvchi so'rovi, branch `oyin/obhavo`).

- Modul: `src/shobhavo.js`. `createWeather` ni `shdunyo.js` dagi `createWorld` chaqiradi: `W.wx.set("rain" | "snow" | "")`. Kun boshida `newDay` uni kunlik rejadagi `wx` dan oladi (`taksidata.js` dagi `DAYS`, `ypxdata.js` va `ypxdata2.js` dagi haftalar), kun kartochkasida ogohlantirish chiqadi (`UI.wx_rain`, `UI.wx_snow`, uch tilda).
- Reja: taksida seshanba yomg'ir, juma qor. YPX'da 1-hafta: seshanba yomg'ir, juma qor; 2-hafta: seshanba qor, juma yomg'ir; 3-hafta: dushanba qor, chorshanba yomg'ir.
- Ko'rinish: tomchilar (chiziqlar) va qor parchalari (nuqtalar) kamera atrofidagi qutida, harakatni videokarta hisoblaydi, ularning soni sifatga qarab (`high`, `mid`, `low`). Osmon bulutli, quyosh xira, tuman qalinroq (`shosmon.js`, `WX.ov`, `WX.fog`). Yomg'irda yer qorayadi va yaltiraydi, yo'lda ko'lmaklar (`shyer.js` dagi `ground()`). Qorda maysa, yo'lak va tomlar oq (`shbino.js`), yo'lda kulrang qor-shalabbo, g'ildirak izlari ochiq, daraxtlar biroz oqaradi (`shdaraxt.js`, `snowy`). Kabinada old oynada tomchilar yoki qor parchalari va ikkita tozalagich (`shkabina.js`, `windscreenRain`), yomg'ir ovozi (`shovoz.js`, ichkarida bo'g'iqroq).
- Haydash: yo'l tutishi (`drive.mu`) yomg'irda 0,72, qorda 0,45 (quruq yo'l 1). Shahar mashinalari yomg'irda 0,9, qorda 0,74 tezlikda yuradi (`traffic.wx`). Bular o'yin uchun tanlangan koeffitsientlar, statistika emas.
- Qotmaslik: hamma shader qiymatlari (`WX`) materiallar yaratilganda ulanadi, ob-havo almashganda shader qayta tuzilmaydi. Tomchi va parcha qatlamlari doim sahnada (ochiq havoda chiziladigan soni 0), shuning uchun `warm`/`rehearse` ularni oldindan tayyorlaydi. Vaqti o'zining (`WX.time`), pauzada to'xtaydi. Modulning qiymatlari `createWeather` da nolga qaytadi.
- `shchiroq.js` hamma materiallarning `onBeforeCompile` ini o'raydi: materialning eski `onBeforeCompile` ini o'qib, ustiga yozib bo'lmaydi (shader ikki marta o'zgaradi). Qo'shimcha kerak bo'lsa, `snowy(material, fn)` kabi yangi funksiyani o'zingiz bering.
- Sinov: `test/tk/obhavo.py` (rasmlar: ochiq, yomg'ir, qor, tashqari va kabina, tun; kunlik reja; `TKG.wx("rain")`), YPX'da `YPG.wx(...)`.

## Guruh bilan o'ynash (taksi, 2026-12-26)

1-akkaunt qildi (foydalanuvchi so'rovi, branch `oyin/guruh`): 2–5 kishi bitta kod bilan kiradi, har kim o'z taksisini haydaydi, ekranda jonli reyting.

- Modul: `src/guruh.js` (`lobby`, `createBoard`, `results`, `openNet`, matnlar `GR` uch tilda). Taksida: boshlash oynasidagi «Guruh bilan o'ynash» tugmasi (`createStart` ning `extra` parametri, qiymati `xona`: `l` yoki `g` bilan boshlanmasin, ular til va qahramon tugmalari), `taksi.js` dagi `startGroup`, `grp`.
- Oqim: taxallus va kod → «Yangi guruh ochish» (5 belgili kod, `ABC` da O, 0, I, 1 yo'q) yoki «Qo'shilish» → xona: o'yinchilar ro'yxati, boshlovchi kunni tanlab «Boshlash» ni bosadi → hamma o'sha kunning kartochkasini ko'radi. O'yinda chap yuqorida (telefonda o'ngda) reyting: sof daromad (`netOf`) va buyurtmalar soni, har 2 soniyada o'zgarsa yuboriladi (kamida har 30 soniyada). 90 soniya xabar kelmasa, o'yinchi «uzildi». Kun oxirida «Guruh natijasi», hamma tugatguncha yangilanib turadi, keyin o'yindan chiqiladi. Guruh o'yinida haftalik saqlash (`kasb-taksi-v2`) yozilmaydi.
- Kech qo'shilish (2026-12-26 tuzatildi): boshlovchi «Boshlash» ni bosgandan keyin kirgan o'yinchi to'g'ridan-to'g'ri o'sha kunga o'tadi. Oldin xona oynasi birinchi chizishda `off()` ni u hali yo'qligida chaqirardi: ro'yxat bo'sh, «Chiqish» ishlamay qolardi. Firebase bilan aloqa forma ochilishi bilan boshlanadi (`getNet`, `warm`): yangi bazaning birinchi javobi 10 soniyadan ortiq kelishi mumkin.
- Adolat: hammaga bir xil kun (buyurtma turlari, ob-havo, yoqilg'i), lekin manzil va masofalar tasodifiy, shuning uchun omad ham ozgina ta'sir qiladi.
- Server: Firebase Realtime Database, kutubxonasiz (REST va EventSource), anonim kirish (Authentication → Anonymous). Loyiha: `mynextjob-31179` (foydalanuvchining Google hisobida, 2026-12-26 ochilgan), baza `europe-west1`. Sozlama `manba/hokim/firebase.json` (`apiKey`, `databaseURL`; maxfiy emas, sayt kodida baribir ochiq), `build.sh` uni `docs/oyinlar/` ga ko'chiradi. Bo'sh bo'lsa, o'yin «Guruh o'yini hali sozlanmagan» deydi. Ma'lumot: `xona/<KOD>/m` (boshlovchi `h`, o'yin `o`, kun `d`, boshlangan vaqt `s`) va `xona/<KOD>/p/<uid>` (taxallus `n`, pul `g`, buyurtmalar `k`, tugatdi `f`, vaqt `t`). Qoidalar (Firebase konsolidagi Rules) foydalanuvchiga 2026-12-26 da berilgan: har kim faqat o'z yozuvini yozadi, kod `[A-Z2-9]{5}`, taxallus 1–16 belgi, raqamlar chegarali.
- Brauzer ruxsati: Bilga serverining CSP'sida Firebase manzillari bor (`manba/bilga/server/server.mjs`). GitHub Pages'da CSP yo'q. Claude artefaktida tashqi saytga ulanib bo'lmaydi: u yerda guruh o'yini «ulanib bo'lmadi» deydi, oddiy o'yin ishlayveradi.
- Shaxsiy ma'lumot: faqat taxallus (oynada «ism-familiya, telefon yozmang» deyilgan), `< > " ' `` belgilari olib tashlanadi, hamma joyda `textContent` yoki `esc`.
- Sinov: `test/tk/guruh.py` (`?guruh=local`: bir brauzerdagi ikki oyna BroadcastChannel orqali, Firebase kerak emas; Ali ochadi, Vali qo'shiladi, seshanba, reyting, natija, haftalik saqlash tegilmagan). Muted sinovda o'yin faqat `TKG.sim` bilan yuradi, orqa oynani `bring_to_front` qiling, `TKG.end()` ni `void` bilan chaqiring (u oynani kutadi).
- Keyin boshqa kasblarga: o'sha `lobby`/`createBoard`/`results`, o'yinga mos ball (`g`) va `game` nomi.

## Povorotnik, antiradar va yoqilg'i katakchasi (taksi va YPX, 2026-12-28)

1-akkaunt qildi (foydalanuvchi so'rovi, branch `oyin/povorot-radar-yoqilgi`). Modul: `src/shradar.js`.

- Povorotnik (`createBlink`): `,` (`<`) yoki `[` chapga, `.` (`>`) yoki `]` o'ngga (yana bossangiz o'chadi), spidometrning ikki yonidagi yashil strelka tugmalari (telefonda ham).
- 2026-12-29 (foydalanuvchi so'rovi, 2-akkaunt, branch `oyin/signal`: «haydayotganda povorotnik va signal kerak» — ular bor edi, lekin ko'zga tashlanmasdi): tugmalar 48 px, haqiqiy asboblar panelidagi strelka rasmi bilan (telefonda rul strelkalariga o'xshamasin), kompyuterda ustida tugma belgisi (`<`, `>`, `H`); signalning alohida sariq tugmasi (`.tk-hn`, bosib turilsa chalinadi) «⋯» oynasidan spidometr yoniga chiqdi. 1-kun kartasida bir qatorli yo'riqnoma (`aids.how`), birinchi haydashda tugmalar 7 soniya yonib turadi (`aids.show`). Yotiq telefonda buyurtma kartasidagi «Band | Bo'sh» buyurtma kelganda yashirinadi (rul tugmalari ostida qolardi).
- Povorotnikning ishlashi: yonganda tugma yashil, chiqillaydi (`shovoz.js` dagi `tick`), kabinadagi asboblar panelida uzatma harfi yonida yashil strelka (`shkabina.js`, `gauges` ga `tl`, `tlOn`). Burilish tugagach (signal tomoniga 0,9 radiandan ko'p burilib, rul to'g'rilansa) o'zi o'chadi. Kun boshida va mashinadan tushganda o'chadi.
- Mashinadagi chiroqlar (`blinkLamps`): to'rt burchakda sariq oval va yorug'lik dog'i. Joyi mashina kuzoviga tashqaridan nur tashlab topiladi (`f`, `r`: chap tomon uchun x va balandlik), shuning uchun model o'zgarsa ham kuzovga yopishadi. Taksi (`shtaksi.js`), patrul (`shpatrul.js`) va tezkor mashina (`shsport.js`) `update(d)` da `d.tl` (0, 1 chap, 2 o'ng) va `d.tlOn` ga qaraydi. Qotmaslik: chiroqlar doim sahnada, o'chiqligida shaffof (opacity 0), shader almashmaydi.
- Antiradar (`createRadar`): svetoforli har chorrahada kamera bor (taksi jarimalari ham shunday ishlaydi, `camNear`). Oldinda 650 m gacha eng yaqin kamera: «Kamera · 180 m» (spidometr qatorida). Chorrahaga olib boradigan ko'chada masofa to'xtash chizig'igacha aniq (`lastApp`), boshqa joyda oldinga qaragan konus ichidagi eng yaqin chorraha. Kamera ko'ringanda ikki tovush, oxirgi 300 m da tez-tez, tezlik chegaradan 10 km/soatdan oshsa qizil va tez signal (jarima ham shu chegaradan). Sirena yoqiq, sahna yoki oyna ochiq bo'lsa jim. Kichik xaritada yaqin kameralar yo'ldagi belgining o'zi (`shyol.js` dagi `camMark`: ko'k, oldindagisi qizil va kattaroq; 2026-12-28 gacha qizil nuqta edi).
- Taksi, yoqilg'i katakchasi (spidometr qatorida): «Yoqilg'i yetadi · 92 km» = benzin / 8,5 l·100 km + metan / 9 m³·100 km (`FUEL.per100`, `FUEL.cng100`). 40 km dan kam bo'lsa sariq, 15 km dan kam bo'lsa qizil. Bosilsa eng yaqin shoxobchaga (benzin yoki metan) sariq yo'l (`D.fuelNav`), yana bosilsa yoki yoqilg'i quyilgach yo'l buyurtmaga qaytadi (`backToOrder`). Telefondagi «Qoldi» masofasi bu paytda mijozgacha to'g'ri chiziqda.
- Taksi kun boshida endi shoxobchaga majburan yubormaydi (oldin bak 20% dan kam bo'lsa, buyurtmalar yoqilg'i quyilguncha kelmasdi va 1-kunda birinchi «buyurtma» shoxobcha bo'lib chiqardi). Dushanba bak 14% (taxminan 75 km), birinchi buyurtma darrov keladi; kunning yozuvi «Bakda yoqilg'i kam: qancha yo'lga yetishi yoqilg'i tugmasida».
- Sinov: `test/tk/radar.py` (birinchi buyurtma, katakcha va yo'l, quyish, povorotnik va o'zi o'chishi, antiradar masofasi va qizil holati, yotiq telefonda tugmalar ustma-ust tushmaydi, tik telefon; YPX'da povorotnik va antiradar). `test/tk/oyna.py` dagi `yoqilgi()` endi katakchani bosib quyadi (`majbur=True` bilan har doim).

## Kamera belgilari, katta xarita va yetkazish bahosi (taksi va YPX, 2026-12-28)

Foydalanuvchi so'rovi, 2-akkaunt qildi (branch `oyin/taksi-xarita`).

- **Yetkazishda yo'lovchi yo'q.** Avval ovqat yetkazayotganda urilsa ham «Yo'lovchi qo'rqib ketdi, baho tushadi» chiqardi va baho tushardi. Endi haydash xatolari (urilish, bordyur, kamera, keskin tormoz, piyodaga yo'l bermaslik) faqat mashinada yo'lovchi bo'lsa sanaladi: `taksi.js` dagi `aboard()`. Yetkazish bahosi faqat kechikish, uzoq kutish va taomning sovib qolishiga bog'liq. Kamera jarimasi (pul) hammasida qoladi. Sinov: `test/tk/yetkazish.py` (uch tilda).
- **5.41 «Foto va video qayd etish» belgisi** (Yo'l harakati qoidalari, Vazirlar Mahkamasining 172-son qarori, 12.04.2022, lex.uz). `shjihoz.js`: svetoforli chorrahaga har bir kirishdan oldin, katta ko'chada to'xtash chizig'idan taxminan 80 m, yon ko'chada 50 m oldin (`backFrom` ko'cha bo'ylab orqaga yuradi, oldingi svetoforli chorrahadan o'tmaydi), o'ng chetda; joy bo'lmasa o'ngroqda yoki bir tomonlama yo'lning chap chetida (`ACROSS`). Boshqa ustun, belgi va bekatdan uzoqroq, oldida fonar ustuni yo'q. 27.12.2026 xaritasida 412 kirishdan 391 tasida o'z belgisi bor, 11 tasi qo'shni kirish bilan bitta belgini ko'radi, 10 tasi chorrahaning o'z ichida (12 m dan qisqa). Belgilar xaritadan hisoblanadi: xarita yangilansa, o'zi joylashadi, `test/umum/belgi.py` ni qayta ishga tushiring. Ro'yxati `S.cams`. Belgi umumiy varaqda (`signSheet`, 18, 19, 26, 27-kataklar): raqami 40 + pastki chap katak (`SIGN.camera = 66`), shuning uchun yangi chizish (draw call) qo'shilmagan. Hamma belgilar biroz yorug' (`pm.emissiveIntensity`: kunduzi 0,15, kechasi 0,3), haqiqiy belgilar kabi: daraxt soyasida va kechasi ham o'qiladi. Rasmi loyihaning o'zida chizilgan. Sinov: `test/umum/belgi.py`.
- **Katta xarita** (`src/shkatta.js`, `createBigMap`): kichik xarita yoki uning chetidagi tugma, kabinada o'ngdagi xarita tugmasi yoki mashinaning o'z ekrani, klaviaturada N. O'yin to'xtab turadi: `pauza.js` dagi yangi `pz.hold(tugmalar)` (pauza oynasisiz to'xtatadi, tugmalarni xaritaga beradi; `hold(null)` davom ettiradi). Suriladi (sichqoncha, barmoq, strelkalar), kattalashadi (g'ildirak, ikki barmoq, + va −, ikki marta bosish), «Mening joyim» va «Butun yo'l» tugmalari; N, Esc yoki × yopadi. Ko'rinadi: ko'chalar va nomlari, binolar, metro, yo'nalish, manzil (ko'rinmasa chetda strelka), kameralar, shoxobchalar (taksi), post va sherik mashinasi (YPX), masshtab, «© OpenStreetMap contributors». Nimalar ko'rinishini o'yindagi `mapView()` beradi.
  - Chizish: `shyol.js` dagi `paint(g, t, k)` (kichik xarita ham shu bilan). Butun shahar bitta rasmda (0,35 px/m, telefonda 0,25), yaqinda uch masshtabdagi bo'laklar; har kadrda bir necha millisekund, yopilganda bo'laklar o'chiriladi. Bino va yo'llar endi bo'lak chetida kesilmaydi (`homes`, `by`: kichik xaritada ham tuzaldi).
  - Sinov: `test/umum/xarita.py` (`OYIN=tk,yp`, `O=1280x720,390x844,844x390`).
- **Yo'l darajalari (tunnel va ko'prik).** `M.near(x, z, max, ok, y)` (`shxarita.js`) so'rovchining balandligini hisobga oladi: tunnelda tepadagi, ko'prikda pastdagi ko'cha «shu yo'l» deb olinmaydi; `nav.plan(..., py, ty)` ham shunday. To'xtash chizig'idan o'tishni ikkala o'yinda `shradar.js` dagi `createLines` sanaydi: mashina shu ko'chaning o'zida bo'lib, chizig'ini kesib o'tgandagina (yonma-yon yoki kesishgan ko'cha sanalmaydi, chiziqqacha burilib ketgan ham). Tezlik chegarasi `limitOf`. Avval ikki tunnelda (masalan, Furqat ko'chasi) tepadagi svetofor qizil bo'lsa, «qizil chiroq» jarimasi yozilardi, navigator esa tunnel ustidagi ko'chada tunnelga boshlardi. Sinov: `node test/umum/chiziq.mjs` (butun shaharning 6 562 qatori, 27.12.2026 xaritasida).
- **Telefonda taksi ekrani**: yo'lovchining gapi (`.tk-bub`) endi spidometr, navigator, kichik xarita va sariq tugma ustiga chiqmaydi (tik ekranda ulardan yuqorida, yotiq ekranda ilova kartasi bilan xarita orasida). 380 px dan tor telefonda «▶» va «Tormoz» tugmalari orasi ochildi (`tkui.css`, YPX ham). Safar boshida kartada bir lahza «0,0 km» chiqmaydi.

## Haydovchining boshqa tugmalari, buyurtma kartasi, martaba va Toshkent ob-havosi (taksi va YPX, 2026-12-28)

1-akkaunt qildi (foydalanuvchi so'rovi: tashkentdrive.com o'yinidagi qulayliklardan foydalanuvchi tanlaganlari; ularning kodi, modeli va MyTaxi nomi olinmadi, faqat g'oyalar). Branch `oyin/kruiz-karta-martaba-obhavo`.

- **Boshqa tugmalar** (`shradar.js` dagi `createAids`, taksi va YPX): spidometr yonidagi «⋯» paneli va klaviatura. `/` avariya chirog'i (`blink.set(3)`: ikkala chiroq, o'zi o'chmaydi), `F` faralar (avto → yoqiq → o'chiq; mashina modellarida `d.lamp`, `lampK`, `beamK`; chiroq soni o'zgarmaydi, faqat kuchi), `H` signal (bosib turiladi, `shovoz.js` dagi `horn`), `I` kruiz-kontrol (20–120 km/soat, tormoz, qo'l tormozi yoki 12 km/soatdan sekinlashish o'chiradi; gaz bosilsa tezlashadi, qo'yib yuborilsa avvalgi tezlikka qaytadi; yashil «Kruiz 50» belgisi), `T` yo'lga qaytish (to'xtab turganda, `toRoad`). Spidometr qatori endi ekranning yarmidan oshmaydi (`max-width: calc(50vw - 100px)`, ortiqchasi yuqori qatorga): o'rtadagi sariq tugmaga tegmaydi. Sinov: `test/tk/yordam.py`.
- **Buyurtma kartasi** (taksi): ba'zi yo'lovchining istagi (`o.wish`: «Silliq haydang», «Shoshilyapti», «Musiqasiz»; yo'lovchi mashinaga o'tirgach aytadi), istak bahoga ta'sir qiladi va bajarilsa choychaqa (2 000 – 4 000 so'm, o'yin qoidasi, «Qoidalar» oynasida yozilgan). Mijozga borayotganda «Mijoz kutadi 3:24» sanog'i (`o.eta`, tugasa qizil «Kechikyapsiz +0:12»). Kartaning pastida «Band | Bo'sh» (`D.offline`: band bo'lsa yangi buyurtma kelmaydi, ko'rsatilayotgan buyurtma jarimasiz yopiladi).
- **Martaba** (taksi, `src/tkmartaba.js`): tajriba ballari (buyurtma +10, besh yulduz +5, bajarilgan istak +5, jarimasiz kun +20, kunlik reja +30), 8 daraja va 11 maqsad. Haftaning saqlanishidan alohida (`localStorage` dagi `mnj-taksi-martaba`), yangi hafta boshlansa ham qoladi. Yuqorida ism yonida «2-daraja» tugmasi (bosilsa oyna), kun yakunida «Tajriba bali +65», daraja oshsa yoki maqsad bajarilsa xabar.
- **Toshkent ob-havosi va vaqti** (`src/shvaqt.js`, taksi va YPX): boshlash oynasida tugma (`boshoyna.js` dagi yangi `opts`), sukut bo'yicha yoqiq (sinov sahifalarida o'chiq, `?toshkent=1` bilan yoqiladi). Yoqiq bo'lsa yorug'lik Toshkent soatiga (UTC+5) qarab, ob-havo Open-Meteo'dan (`api.open-meteo.com`, ochiq havo, bulut, tuman, yomg'ir, qor; `shobhavo.js` ga `cloud` va `fog` qo'shildi), kun oynasida «Toshkentda hozir (Open-Meteo, 22:45): −3 °C, qor.», har 10 daqiqada qaytadan qaraladi. Javob bo'lmasa (internet yo'q, Claude artefakti ruxsat bermaydi) kunlik rejadagi ob-havo qoladi. Bilga serverining CSP'sida `https://api.open-meteo.com`. Sinov: `test/tk/karta.py` (Open-Meteo javobi soxta; karta, martaba ham shu yerda).

## Toshkentning taniqli joylari (taksi va YPX, 2026-12-29)

2-akkaunt qildi (foydalanuvchi so'rovi: shahardagi taniqli joylar haqiqiysiga maksimal o'xshasin). Branch `oyin/obidalar`. Yangi fayl: `shahar-obida.js` (`window.ShObida`, manbasi `src/obida/`), taksi va YPX uni boshqa `shahar-*.js` lar bilan birga yuklaydi; busiz binolar oddiy quti bo'lib chiqadi.

**Joylar.** Humo Arena (`humo.js`), Paxtakor stadioni (`paxtakor.js`), Vestminster universiteti (`vestminster.js`), Hampton mehmonxonasi va KFC (`istiqbol.js`), IMRS binosi (`imrs.js`), «O'zbekiston» mehmonxonasi, Amir Temur xiyoboni, Temuriylar tarixi davlat muzeyi (`maydon.js`), ikki soat minorasi va yashil tomli g'ishtin binolar (`minora.js`), Navoiy teatri va favvorasi (`navoiy.js`), teleminora va kirish binosi (`teleminora.js`), Chorsu gumbazi va rastalari (`chorsu.js`; atrofidagi savdo binolari past qavatli qilindi), Ko'kaldosh madrasasi va Xo'ja Ahror Valiy jome masjidi (`eski.js`), Tashkent City: Nest One va yonidagi binolar, ikki ko'k shisha bino, mehmonxona, uch ofis minorasi, park va ko'l (`shahar_city.js`), Minor masjidi (`minor.js`), anjumanlar saroyi va sirk (`forum.js`), Bunyodkor (Milliy) stadioni (`bunyodkor.js`, branch `oyin/bunyodkor`: oq mato tom, 76 bo'lak, tribunalar, maydon, tosh peshtoq, to'rt kirish binosi, favvora; xarita unga qadar kengaytirildi, keyingi bo'lim).

**Qanday tuzilgan.**
- `index.js` dagi `JOYLAR`: har bir joyga bitta qator. `x, z` o'rtasi; `near` dan yaqinda batafsil, `far` gacha sodda ko'rinish chiziladi; `hide` xaritadagi qaysi binolar o'rniga qo'yiladi; `open` qaysi asosdan mashina o'ta oladi; `looks` qo'shni binolarga tur va balandlik; `walls` mashina va odam kirmaydigan qo'shimcha chegaralar (zina, supa, favvora); `areas` yer yuzasi (0–2 maysa, 5 va 7 plitka, 6 asfalt); `keep` ichida xaritaning daraxti, skameykasi va fonari qo'yilmaydi; `trees` o'z daraxtlari, `young` past archalar ekiladigan maydon (yoki maydonlar ro'yxati); `tun: 1` kechasi pastdan yoritiladi (projektorlar, moddalar raqamiga 100 qo'shiladi); `cuts` yerdagi chuqur; `prep(M)` xaritadan kerakli narsani oladi; `build(G, F, Y, far)` modelni yasaydi.
- **Bino raqami yozilmaydi.** Xarita yangilansa, raqamlar siljiydi: 28-dekabrdagi yangilanishdan keyin mehmonxona, muzey, Chorsu va sirk ko'rinishlari boshqa binolarga tushib qolgan edi. Endi bino asosining o'rtasi va maydoni bilan topiladi: `M.build(x, z, maydon)`; `shtashqi.json` ham shunday (`[x, z, maydon]`). Ro'yxat: `B.s`, `B.p` dan hisoblanadi.
- `asbob.js` — shakllar (`Qur`): devor, teshikli devor (deraza, ark), karniz, aylanma sirt, to'r, panjara; `along(a, b)` da a — qarab turgan odamning chap qo'li tomoni. `modda.js` — hamma joylar uchun bitta shader, 0–28-moddalar ro'yxati faylning boshida (g'isht, marmar, shisha devor, koshin, naqsh, suv, 16 — mato tom, kechasi ichidan yorishadi...). Favvora suvi va hovuz to'lqini `S.look` dagi vaqt bilan yuradi. `Yozuv` — nomlar, oddiy harfda; firma va klub belgilari chizilmaydi.
- Chiroqlar: `G.lamps` ga qo'shilgan joylar kechasi yerni yoritadi (`shchiroq.js` dagi `own`).
- Hajmi: `shahar-obida.js` 192 KB (yo'lda 78 KB). Yaqin ko'rinishlar jami 500 ming uchburchak, lekin bir joyda ko'pi bilan 5 tasi ko'rinadi; videokartaga yuborilgach, xotiradagi nusxasi bo'shatiladi. Eski soddalashtirilgan shakllar va ikki chizma fasad (`drawnFacades`) olib tashlandi.

- `build.mjs` `src/` papkasidagi fayllarni nusxalaydi, ichki papkalarni (`obida/`) o'tkazib yuboradi.

**Ko'rish.** `node build-shahar.mjs --obida` faqat shu faylni yig'adi, `python3 test/umum/obida.py kadrlar.json papka` o'yinsiz, istalgan nuqtadan suratga oladi (`{"nomi": {"cam": [[x,y,z],[tx,ty,tz],fov], "soat": 11}}`, `SIFAT=high|mid|low`, `HAJM=1` uchburchaklar soni).

**Yangi joy qo'shish.** Asosini `M.B` dan yoki OSM'dan oling, ochiq litsenziyali suratdan nisbatlarini o'lchang, `src/obida/` ga fayl yozing, `JOYLAR` ga qator qo'shing, `obida.py` bilan suratga solishtiring, keyin `silliq.py` (`OYIN=tk,yp`), `node test/yp/harakat2.mjs 40`, `test/tk/hafta.py`, `test/yp/hafta.py`.

**Taxminiy joylari.** Balandliklar suratdan hisoblangan; teatr, IMRS, Hampton va ofis minoralarining orqa tomoni ko'rinmagani uchun soddaroq; KFC, Hampton va IMRS ning ko'cha tomonidan yangi suratlari so'ralgan. Bunyodkor stadionining balandliklari va bo'laklari soni ham suratlardan sanalgan. **tashkentdrive.com modellari olinmagan:** u boshqa dasturchining o'yini, sahifalarida va ochiq Telegram kanalida boshqalarga foydalanishga ruxsat topilmadi; muallifning yozma ruxsati bo'lsa, ko'rib chiqiladi.

## Xaritaga yangi hudud qo'shish: Chilonzor tomoni, Milliy stadiongacha (taksi va YPX, 2026-12-29)

2-akkaunt qildi (foydalanuvchi so'rovi: Bunyodkor stadioni ham bo'lsin; branch `oyin/bunyodkor`). Stadion eski xaritadan 2,5 km tashqarida edi. Endi Bunyodkor shoh ko'chasi bo'ylab 4,5 km² yangi hudud bor: 704 ta yangi ko'cha bo'lagi, to'rtta yo'l o'tkazgich, 8 ta yangi avtobus yo'nalishi (ikkitasi, borish va qaytish, markaz bilan bog'laydi). Xarita endi bitta to'rtburchak emas: `M.rects` (fayl sarlavhasida `qism`), `M.R0` va `M.R1` faqat umumiy chegara. **Nuqta o'ynaladigan hududdami — faqat `M.inMap(x, z, m)` bilan tekshiriladi.**

**Ma'lumot.** Overture Maps 2026-12-16.0 (asosi OpenStreetMap'ning 05.12.2026 nusxasi, ODbL; OSM'da chizilmagan uylar Microsoft ML Buildings'dan, ODbL). Kalit va ro'yxatdan o'tish kerak emas. Overture'da qatorlar soni yo'q, shuning uchun yangi ko'chalarda u ko'cha klassidan olinadi (taxminiy). Markaz 27.12.2026 nusxasida qoldi.

**Qanday qo'shiladi** (`xarita/` ichida; `chilonzor.json` — hududning chegaralari):

```
SSL_CERT_FILE=/root/.ccr/ca-bundle.crt python3 -I ochiq.py yukla ov -5400 1400 -1200 6200        # pip install overturemaps shapely; metr, o'yin koordinatasi
python3 -I ochiq.py yig ov osm-raw.json
node hudud.mjs <toshkent-gta>/tools/build-map.mjs osm-raw.json tashkent.json -5000 1700 -1600 5800
python3 -I markaz.py osm-raw.json center.json
HUDUD=chilonzor.json python3 xarita.py tashkent.json center.json yangi                          # faqat yangi hudud, chokni qoplash uchun kattaroq
python3 qoshish.py <markaz xarita.bin> yangi/xarita.bin chilonzor.json ../assets/shahar/xarita.bin
```

- `qoshish.py` ikki xaritani bo'laklar (200 m) chegarasi bo'ylab tikadi: yangi bo'lakka tekkan ko'cha yangi fayldan olinadi, uchlari koordinata bilan ulanadi, eski ko'cha, tugun va chorrahalarning raqamlari saqlanadi. Chok z = 2400 da: janubroqda markaz xaritasida yo'l o'tkazgich yerda chizilgan edi.
- `<markaz xarita.bin>` — kengaytirilmagan fayl: `git show 8402733:manba/hokim/assets/shahar/xarita.bin`. **Markaz yangilansa** (keyingi bo'lim), `eski.py` ga ham, `qoshish.py` ga ham shu markaz fayli beriladi, keyin `qoshish.py` qayta ishga tushiriladi.
- `xbin.py` — `xarita.bin` ni yo'qotishsiz o'qiydi va yozadi. `HUDUD` berilmasa, `xarita.py` natijasi avvalgidek (bayt-baytiga tekshirildi).
- Yana hudud qo'shish uchun `chilonzor.json` ga o'xshash fayl yoziladi: `keng` (shundan yig'iladi), `bolak` (shu bo'laklar olinadi), `qism` (o'ynaladigan qismi), `yo'nalish` (markaz bilan avtobus yuradigan ko'cha).

**Kodda.** `B.key[i]` — binoning doimiy raqami (birinchi burchagining joyidan): devor rangi, derazalari va tomi shundan tanlanadi, xarita yangilanganda ko'rinishi o'zgarmaydi. `M.deck(x, z, m)` — bu joy ustidan ko'prik yoki uning ko'tarilishi o'tadimi: daraxt, fonar va bannerlar yo'l o'tkazgich ichiga tushmaydi. Hajmi: `shahar-xarita.js` 1,29 MB (avval 1,1 MB), ochilishi 0,2 soniya. Hududdan chiqib ketadigan bir tomonli yo'lda navigator yo'l topolmaydi (qaytish yo'q), manzilga to'g'ri chiziq ko'rsatadi, avvalgidek.

## Oddiy binolar: haqiqiy hajm, tom cheti va ikkinchi qavat (taksi va YPX, 2026-12-29)

2-akkaunt qildi (foydalanuvchi so'rovi: shahardagi har bir joy hozirgi ko'rinishiga maksimal o'xshasin; branch `oyin/oddiy-binolar`). Avval oddiy bino surat yopishtirilgan tekis quti edi.

**Bo'rtma** (`src/shbortma.js`, faqat haydovchiga yaqin bo'laklarda):
- Panel uyda lojiyalar ustuni (ochig'i ichkariga chuqur, oynavandi tekis), g'isht uyda alohida balkonlar, eski suvoqli uyda balyustradali balkon, yangi uyda shisha panjarali balkon; derazalar yonida konditsionerlar
- Podyezd eshigi va soyaboni hovli tomonda, idora va maktablarning kirish joyi ko'cha tomonda
- Tosh idoralarda ustun, belbog' va karniz, shisha minoralarda qovurg'alar, panjarali binolarda ustun va plitalar
- Do'konlar: peshlavha bo'rtib turadi, ustidan beton soyabon o'tgan; ketma-ket sakkizta do'kon har xil (avval bir xili yonma-yon kelardi)
- Tomda shamollatish, 8 qavatdan baland uylarda lift xonasi, antenna, idoralarda sovitgichlar

**Past uylar** (`shbino.js`): tom cheti ostida taxta va chetki yog'och bor (avval tagidan osmon ko'rinardi), devorning tom ostidagi joyi qorong'iroq (`aC.a`), 5,7 m dan baland uylarning ikkinchi qavatida derazalar (`UP`; avval tekis oq devor edi, bunday uylar 4,5 mingga yaqin).

**Qanday ishlaydi.**
- Balkonning old tomoni devor rasmining o'zi, bir metr oldinga surilgan: `u` — deraza ustuni, `v` — qavat, shader xuddi shu katakchani tanlaydi. Katakcha qaysi qatordan ekanini (ochiq yoki oynavand balkon) kod ham bilishi kerak, shuning uchun `rowOf()` shaderdagi `hash12` ni takrorlaydi: **`wallc()` dagi katakcha tanlash o'zgarsa, `rowOf()` ham o'zgartiriladi.** `aB.w = 3` bo'lsa, rasm bo'lagi qanday bo'lsa shunday olinadi (balyustrada, konditsioner).
- `shahar.js`: `S.stream` avval bo'lakning o'zini, keyin yaqinlarining bo'rtmasini yasaydi (`carve`, qadamlarga bo'lingan, kadr uzilmaydi). `QUALITY.relief`: yuqori sifatda 230 m, o'rtachada 150 m, pastda 80 m. Uzoqlashganda yashiriladi, keyin xotiradan chiqadi. Har yaqin bo'lakka bitta qo'shimcha chaqiruv, o'rtacha 7 ming, ko'pi bilan 38 ming uchburchak.
- Yerdan 2,5 m gacha hech narsa devordan 0,25 m dan ko'p chiqmaydi (odamlar devor yonidan yuradi); 2,3 m dan tor yo'lakda balkon qo'yilmaydi.
- **Past sifat** (ko'p telefonlar, jumladan iPhone): soyadagi devorlar o'rta sifatdagidan 4–5 marta qorong'i edi, chunki u yerda osmon rasmidan keladigan yorug'lik yo'q. Endi uning o'rnini yarim shar chirog'i to'ldiradi (`shahar.js` dagi `if (!q.hi)`), yorug'lik o'rta sifat bilan deyarli bir xil.
- Quyosh soyasi buyumga yopishib turadi: `shadow.bias` -0,0001, `normalBias` 0,03 (avval -0,00035 va 0,06, balkon va tom ostida yorug' tirqish qolardi).

## Toshkent xaritasini yangilash (taksi va YPX, 2026-12-28)

1-akkaunt qildi (foydalanuvchi so'rovi, branch `oyin/xarita-261227`). Xarita endi OpenStreetMap'ning 27.12.2026 nusxasidan (`uzbekistan-261227_osm.pbf`, Geofabrik, ODbL; foydalanuvchi yuklab bergan). Eski xaritaga qaraganda 8 ta yangi ko'cha bo'lagi (jami taxminan 1,3 km), olib tashlangan yo'l yo'q; 20 698 binodan 20 565 tasi o'zgarmagan va avvalgi ko'rinishida qoldi. Maktab, bog'cha va shifoxonalar endi OSM'ning o'zidan: 71, 49 va 46 ta (oldingi `center.json` da 6, 6 va 17 edi), piyoda o'tish joylari ham OSM'dan.

Keyingi safar yangilash yo'li (o'yin yangi `.osm.pbf` dan qayta yig'iladi):

1. `node tools/extract-osm.mjs <uzbekistan-....osm.pbf> osm-raw.json` va `node tools/build-map.mjs osm-raw.json tashkent.json` — ikkalasi `toshkent-gta` reposida (OSM'dan kerakli narsalarni ajratadi va metrga o'tkazadi; markaz 41.3245, 69.262).
2. `python3 xarita/markaz.py osm-raw.json center.json` — piyoda o'tish joylari (zebra va svetoforli), maktab, bog'cha, shifoxona. Binolarning eski «uslubi» endi kerak emas (`buildings` bo'sh).
3. `python3 xarita/eski.py assets/shahar/xarita.bin eski.json` — hozirgi xaritadagi binolarning turi va do'koni, o'zgarmagan binolar avvalgidek qolishi uchun.
4. `XARITA_ESKI=eski.json python3 xarita/xarita.py tashkent.json center.json <papka>` va natijadagi `xarita.bin` ni `assets/shahar/` ga ko'chirish; keyin `node build-taksi.mjs`, `node build-ypx.mjs` (faqat `shahar-xarita.js` o'zgaradi).
5. Sinov: `node test/yp/harakat2.mjs 40` (tegish va turib qolish 0 bo'lishi kerak), `test/tk/hafta.py`, `test/yp/hafta.py`, `test/yp/taqib.py 40`; kamera belgilari va to'xtash chizig'i uchun `test/umum/belgi.py`, `node test/umum/chiziq.mjs`, `test/umum/xarita.py`.

Kodda ko'cha yoki bino raqami (`M.E[853]`, `B.h[17908]` kabi) yozilmaydi: xarita yangilansa, raqamlar o'zgaradi. Ko'cha koordinata bilan (`M.near(x, z, ...)`), bino o'rtasi va maydoni bilan (`M.build(x, z, maydon)`) topiladi. 27.12.2026 xaritasida YPX posti shu sababli Mustaqillik shoh ko'chasidan chorraha o'rtasiga o'tib qolgan edi, endi u ham koordinata bilan topiladi.

`xarita2.py` ga bitta qoida qo'shildi: chorrahaga 24 m dan yaqin piyoda o'tish joyi chorrahaning o'z o'tish joyi hisoblanadi. Busiz yangi ma'lumotda Amir Temur xiyoboni yonida (1500, 1312) ikki o'tish joyi orasida 18 m qolib, mashinalar o'rtada qamalib qolardi (`harakat2.mjs` da «turib» 131, endi 0). O'yindagi «Qoidalar» oynasida xarita sanasi yozilgan (`taksidata.js`, `ypxdata.js`).

## Butun shahar bo'ylab harakat (taksi va YPX, 2026-12-29)

`harakat2.mjs 40` oltita joyni tekshiradi va hammasi 0 edi, lekin `JOY=60` (butun shahar bo'ylab tasodifiy 60 joy) yashirin xatolarni ko'rsatdi: uyning burchagidan o'tgan mashina va odamlar, bir-birini kutib qotib qolgan mashinalar, qatorlar soni o'zgargan joyda bir metr ichida yoniga sakrash (va shu yerda hammaning 11 km/soatgacha sekinlashishi). Tuzatildi (`shharakat.js`, `shpiyoda.js`, `shjihoz.js`, `shxarita.js`):

- Mashina uy burchagini kesib o'tmaydi: `net.wall(egri, yukMi)` mashina orqa g'ildiragi bilan qanday o'tishini oldindan hisoblaydi, bunday burilish tanlanmaydi; yo'l tugasa mashina oldinroq to'xtaydi.
- Odam devordan 0,32 m uzoqda yuradi (`shy`), uydan o'tadigan yo'lak va uyda tugaydigan o'tish joyi ishlatilmaydi.
- Qatorlar soni o'zgargan joy (uch qatordan to'rt qatorga va hokazo): burma o'rniga mashina turgan joyidan to'g'ri ketadi va yangi qatoriga asta-sekin o'tadi (`curve()` dagi `jog`, `pre`); eng yaqin qator tanlanadi (`into`).
- Ikki parallel ko'chaning qatorlari ustma-ust tushgan joyda ichki qatorlar bo'sh turadi (`e.k0`, endi 1 dan ko'p bo'lishi mumkin).
- Kichik aylanma va qisqa bo'laklar (13 m dan qisqa): undagi mashina birinchi o'tadi, joy bo'lmasa hech kim kirmaydi, unga svetofor qo'yilmaydi. Navbat: kim to'xtash chizig'ida birinchi bo'lib turgan bo'lsa (`head`).
- Ikki mashina bir-birini to'sib qolsa, keyingisi bir oz orqaga yuradi (`c.bk`), joy bo'lmasa oldingisi sekin o'tib ketadi (`c.past`).
- Yoniga siljish faqat bo'sh joyga (`aside`); yo'llar ajraladigan yerda turgan mashina yoniga kirilmaydi.
- Katta chorrahada svetoforning umumiy qizili uzunroq (`c.red`).

Natija (4 xil `JOYSEED`, 240 joy, 24 soatlik harakat): uyda 0 (avval 60 joyda 7 mashina va 302 odam), qizilda 0, tegish jami 30 soniya, qotib qolish yo'q (uzoq kutish faqat svetofor navbatida). `M.inMap(x, z, m)`: nuqta o'ynaladigan hududdami; hudud bir nechta to'rtburchakdan iborat bo'lishi mumkin (`M.rects`). Harakatga tegilsa, `JOY=60 node test/yp/harakat2.mjs 6` ham ishga tushiriladi (`silkinish` ham kichik bo'lishi kerak).

## Pauza (hamma o'yinlar, 2026-12-26)

Foydalanuvchi so'rovi: hamma o'yinda o'yinni to'xtatib turish. Umumiy modul `src/pauza.js`: yuqoridagi «Pauza» tugmasi yoki P tugmasi to'xtatadi, P, Esc, Enter yoki «Davom ettirish» davom ettiradi. Har o'yinning o'z nusxasi (`createPause`) o'yin boshlanganda yasaladi va `exit()` da `stop()` bilan olib tashlanadi.
- To'xtaganda kadr sikli hech narsa qilmaydi (`PZ.on`): taksi va YPX `frame()`, xona o'yinlari `shhafta.js` va `shifokor.js`, hokim `world.js`, chegarachi `chstage.js`. Shuning uchun o'yin vaqti, odamlar, mashinalar va o'yin vaqtidagi kutishlar (`sleep`, `tween`) turadi.
- Real vaqtdagi kutishlar ham pauzani hisobga oladi: `pwait()` (`shui.js` dagi `wait`, hokim va chegarachidagi `sleep`), vaqt cheklangan qarorlar `PZ.now()` bilan sanaladi.
- O'yinchi o'qiydigan yozuvlar (gap pufakchasi, jarima va xabar kartochkalari) `later(f, ms)` bilan olib tashlanadi, `setTimeout` bilan emas: pauzada yoki katta xarita ochiq turganda ular yo'qolib qolmaydi. Sahifadagi CSS animatsiyalari ham pauzada to'xtaydi (`pauza.js` dagi `freeze`). Tuzatildi 2026-12-28: avval kimdir gapirayotganda pauza bosilsa, gapi pauza ostida o'chib ketardi.
- Tovush (`shovoz.js`, `shifovoz.js`, `shtovush.js`) to'xtaydi, hokimning ovozi (`voice.js`, `hold`) gapning o'rtasida kutib turadi. YouTube musiqasi o'zgarmaydi.
- Pauzada tugma va sichqoncha o'yinga yetmaydi; bosib turilgan tugmalar qo'yib yuborilgan hisoblanadi (taksi, YPX). Matn yozilayotganda (musiqa qidiruvi) P pauza qilmaydi.
- Tugma: taksi, YPX, hokim va chegarachida `.hk-b.pz` (ikki chiziqli belgi, tor ekranda faqat belgi, `style.css`), xona o'yinlarida `U.buttons` dagi «Pauza».
- `hold(tugmalar)` (2026-12-28): pauza oynasisiz to'xtatish, o'yinning o'z oynasi (katta xarita) uchun. Shu paytda P ishlamaydi, tugmalar o'sha oynaga boradi.
- Sinov: `test/umum/pauza.py` (11 o'yin: tugma, P, Esc, «Davom ettirish», pauzada ekran qimirlamaydi, aytilayotgan gap yo'qolmaydi, chiqqandan keyin oyna qolmaydi; `O=844x390` telefon).

## Tashriflar hisoblagichi (GoatCounter, 2026-12-26)

Foydalanuvchi so'rovi: saytga necha kishi kirib chiqayotganini bilish. Hisob foydalanuvchining o'zida: `https://mynextjob.goatcounter.com` (paroli faqat unda). Cookie ishlatilmaydi, foydalanuvchi haqida ma'lumot yuborilmaydi.
- Skript ikki sahifada: Bilga (`manba/bilga/src/index.html`) va MyNextJob menyusi (`manba/kasb-sinovi/src.html`). Ular sahifa yuklanganda bitta tashrif sanaydi: `/kasbga-tayyorlov/` (Bilga) va `/kasbga-tayyorlov/oyinlar/` (menyu).
- O'yinlar menyu ichida ochiladi, shuning uchun ular hodisa (event) sifatida sanaladi (`engine.js` dagi `gc()`): `oyin-ochildi/<kasb>` o'yin ochilganda, `oyin-tugadi/<kasb>` o'yin oxirigacha o'ynalganda (`onFinish`). Faqat kasbning nomi yuboriladi.
- Bilga serverining CSP'si `gc.zgo.at` va `mynextjob.goatcounter.com` ga ruxsat beradi (`manba/bilga/server/server.mjs`).
- Sinovlarda (`localhost`) GoatCounter o'zi sanamaydi. Claude artefaktlarida tashqi skript to'silishi mumkin: u yerdagi tashriflarni artefaktning o'z statistikasi ko'rsatadi.

## 3D qanday ishlaydi

- three.js 0.170. Har bir 3D o'yin esbuild bilan bitta IIFE faylga yig'iladi va `window` ga bitta obyekt chiqaradi: `HokimGame`, `VazirGame`, `ChegaraGame` (`build.mjs`), `TaksiGame` (`build-taksi.mjs`), `YpxGame` (`build-ypx.mjs`), `ShifokorGame` (`build-shifokor.mjs`), `OqituvchiGame` (`build-oqituvchi.mjs`), `TalimGame` (`build-talim.mjs`), `SoliqGame` (`build-soliq.mjs`), `BankGame` (`build-bank.mjs`), `TadbirkorGame` (`build-tadbirkor.mjs`), `SudyaGame` (`build-sudya.mjs`).
- Menyuda karta bosilganda `engine.js` dagi `launchHokim`, `launchChegara`, `launchTaksi`, `launchYpx`, `launchShifokor` yoki `launch3D` (`UCH3D` jadvali) faylni yuklaydi va `X.start(document.body, { onExit, onFinish })` ni chaqiradi. `onFinish({ score, stars })` natijani menyudagi profilga yozadi.
- Bilga'dan to'g'ridan-to'g'ri ochish: `oyinlar/index.html#p&kasb=<id>` (`engine.js` dagi `deepLink`).
- Umumiy qismlar: `people.js` (odamlar: o'zbek kiyimlari, yurish, o'tirish), `kit.js` va uning yengil nusxasi `tkkit.js` (materiallar, matn teksturalari, geometriyani birlashtirish), `voice.js` (ovoz), `style.css` (o'yin interfeysi, `hk-` klasslari).
- Hokim o'yinidagi harakat (`world.js`: `lineBus`, `takeBus`): hokim minadigan avtobus oddiy shahar avtobusi, o'z yo'lagida va qizil chiroqqa qarab yuradi, yo'lda vaqt tezlashadi. Piyodalar bino ichidan o'tmaydi, chorrahalar tuzatilgan.
- Ovozlar `ovoz/` da: oldindan yaratilgan mp3 fayllar ro'yxati `index.json`. Hozir ro'yxat bo'sh, shuning uchun brauzerning o'z ovozi ishlaydi.
- O'zbekcha tutuq belgisi: manbada oddiy `'` yoziladi, build uni ʻ va ʼ ga aylantiradi (`scripts_compile.cjs`, `build-taksi.mjs`, `build-ypx.mjs`).

## Yangi 3D kasb qo'shish: tavsiya etilgan yo'l

1. Namunani tanlang. Ish bino ichida bo'lsa, Soliq inspektori, Bank yoki Tadbirkor o'yinini oling (`soliq.js`, umumiy vaziyatlar `kasbish.js` da: suhbat, hujjat, hisob, vaqtli savol): kun tartibi, hisobot, suhbat va qaror oynasi, uydagi kechqurun, saqlash hammasi `shhafta.js` da tayyor, faqat xona, matn va o'ziga xos ish turlari (`KIND`) yoziladi (quyida «O'qituvchi o'yini va umumiy dvigatel»). Ish ko'chada bo'lsa, taksi yoki YPX o'yinini oling (haqiqiy Toshkent shahri, `shdunyo.js`).
2. Yangi fayllar: `src/<kasb>.js` (o'yin: sahna, kamera, interfeys, kunlar), `src/<kasb>data.js` (raqamlar, matnlar, manbalar), `build-<kasb>.mjs` (`build-taksi.mjs` nusxasi), natija `dist/<kasb>.js` va `window.<Kasb>Game`.
3. Menyuga ulash (`manba/kasb-sinovi/engine.js`): `UCH3D` jadvaliga bitta qator (`id:[fayl, global nom, kasb nomi, nima yuklanmoqda]`). Kasbning `d*.js` dagi yozuvi qoladi: karta matni, avatar (`av`), ko'rsatkichlar (`ms`).
4. `build.sh` ga yig'ish va `docs/oyinlar/` ga nusxa ko'chirish qatorlarini qo'shing.
5. Bilga'dagi o'yin kartasi `manba/bilga/src/data.js` dagi `GAMES` ro'yxatida (3D o'yinlarda `big: true`). Bu 1-akkaunt qismi: o'zgartirish kerak bo'lsa, foydalanuvchiga ayting.

Talablar: real amaldorlarning ismi ishlatilmaydi; jarima, maosh, narx kabi raqamlar faqat manbasi va sanasi bilan, taxminiy raqam «taxminiy» deb yoziladi (`taksidata.js` dagi kabi). O'yin ichida «Qoidalar» oynasida manbalar ko'rsatiladi.

## Tekshirish

- Port: hamma Playwright testlari `PORT` ni qabul qiladi (odatda 8777). Uzoq sinov paytida `dist/` ni qayta yig'sangiz, sinov buziladi: `dist/*.js` va `test/pages/*.html` ni boshqa papkaga nusxalab, o'sha yerdan oching.
- Hamma o'yin uchun umumiy sinovlar (`test/umum/`): `davom.py` (`OYIN=oq|tv|sq|bk|kf|sd|sf`: 1-kun o'ynaladi, sahifa yangilanadi, «Davom ettirish» bilan 2-kun), `ikki.py` (yig'ilgan saytda hamma o'yin ikki martadan ochilib yopiladi: xato, ochilish vaqti, xotira), `oyna.py` (tepadagi hamma tugma va oyna).
- Rasmlarni tez olish uchun chizishni o'chirib qo'ysangiz (`drawElements` ni to'sib), sahna muhiti (PMREM) va portretlar qora chiqadi: bu o'yin xatosi emas.

- Kompyuterda GPU bo'lmasa, Chrome'ni dasturiy grafika bilan ishga tushiring: `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader`. Sekin (4–5 kadr/s), lekin to'g'ri ishlaydi.
- Sinov sahifalari `manba/hokim/test/pages/` da. Ularni `dist/` ga ko'chirib, `dist` ichida `python3 -m http.server 8777` ni ishga tushiring. Taksi uchun `tk.html` (`?fast` animatsiyalarni o'tkazib yuboradi, `?touch` telefon tugmalarini ko'rsatadi, `?lang=ru`). Test rejimida `window.TKG` bor: `sim(soniya, tugmalar)`, `D` (kun), `S` (saqlangan holat), `car`, `taxi`, `park()` (mashinani joriy buyurtma yoki shoxobcha yoniga qo'yadi), `act()`, `accept()`, `jump(kun)`, `shotNow()`, `camAt` (kamerani qo'lda qo'yish).
- Taksi testlari: `test/tk/hafta.py [urug']` (butun hafta: hamma buyurtmalar, suhbatlar, unutilgan telefon, yoqilg'i), `qoida.py` (yoqilg'i quyish, haydash va sarf, qizil chiroq va kamar jarimasi), `korinish.py` (ekran rasmlari). Rasmlar `/tmp/tk` da.
- Hokim va vazir uchun eski test skriptlari `test/` da, hokim shaharchasiniki `test/hokim/` da. Chegarachi hikoyasining mantiq testi: `node test/cwalk.mjs` (200 ta avtomatik o'yin).

## Foydalanuvchi talab qilgan va bajarilgan narsalar (taksi)

- Haydovchi erkak yoki ayol. Har kuni trotuardan mashinasigacha yuradi, eshikni ochib o'tiradi.
- Ikki xil buyurtma: yo'lovchi (orqa o'rindiqqa o'tiradi) va taom yetkazish (haydovchi oshxonaga kirib sumkani oladi va mijozga o'zi topshiradi).
- Benzin va metan shoxobchalari, haqiqiy narxlar, jarimalar BHM bo'yicha, 15 kun ichida to'lansa 50% chegirma.
- Kun oxirida sarflangan yoqilg'i hisoblanadi (bakda qolgani ertangi kunga o'tadi).
- 2026-yil 22-dekabr: o'yin YPX o'yinidagi haqiqiy Toshkent shahriga, o'sha grafika va odamlar bilan ko'chirildi; mashina Chevrolet Cobalt (shahar mashinalarining modeli, kabina patrul mashinasi qismlaridan, haydovchi eshigi ochiladi). Xaritadagi beshta shoxobcha OpenStreetMap'dan, ikkitasi o'yin uchun metan deb olingan (o'yindagi «Qoidalar» da yozilgan). Telefonda tugmalardagi klaviatura harflari ko'rinmaydi.
- 2026-yil 25-dekabr (foydalanuvchi so'rovi: buyurtmalar juda arzon, 40–50 minglik ham bo'lsin, haydovchi kuniga 250–400 ming topadi; 1-akkaunt qildi, branch `oyin/ypx-quvish-taksi`):
  - Buyurtmalar uzunroq: oddiy 1,2–3,4 km, har kuni bitta uzoq buyurtma (`far`, 3,6–6,5 km to'g'ri chiziqda, yo'l bo'yicha 5–9 km) «Komfort» tarifida (5 400 + 1 400/km + 550/daq, voyage.uz 20.10.2026). Tig'iz kunlarda (`peak`) uzoq buyurtmaga doim talab koeffitsienti qo'yiladi va daqiqalar o'rtacha 16 km/soat bilan hisoblanadi (`DAYS[].kmh`, taxminiy). Shuning uchun tig'iz kunlardagi uzoq buyurtma 35–50 ming so'm bo'ladi.
  - Ko'rsatilgan 4 buyurtma orasida haydovchi yana odatiy safarlar qiladi (`moreRides()`): har oraliqda `DAYS[].more` yoki bittaga ko'p, har biri 3–10 km «Start» tarifida (o'rtacha 21–23 ming, Soliq qo'mitasi bo'yicha o'rtacha chek 21 786 so'm), yoqilg'isi metan narxida, soat oldinga suriladi, mashina joyida qoladi, bakdagi yoqilg'i o'zgarmaydi. Kun yakunida «shundan N ta odatiy safar (taxminiy)» qatori. Sinovda kunlik sof daromad 260–400 ming chiqdi, kunlik reja 220–280 ming (`DAYS[].goal`). Raqamlar `taksidata.js` da, manbalari «Qoidalar» oynasida (daryo.uz, kursiv.media: yaxshi kunida 250–300 ming).

## Musiqa (taksi va YPX)

- Foydalanuvchi qarorlari (2026-yil 23-dekabr): taksi va YPX o'yinlarida YouTube'dan qo'shiq eshitish; keyin: pleyer yo'lni to'smasin (kichik bo'lsin), kabinadan (C) qaralganda markaziy ekranda tursin, qo'shiq YouTube'ga o'tib havola ko'chirmasdan o'yinning o'zida qo'yilsin. Ishni 1-akkaunt qildi (branchlar `oyin/musiqa`, `oyin/musiqa-2`).
- Hammasi `src/musiqa.js` da: yuqoridagi tugma (M, telefonda ♪), panel, qidiruv, navbat, pleyer va uch tildagi matnlar. `taksi.js` va `ypx.js` da: import, `createMusic(root, { lang, touch })`, `labels()` ichida `music.labels()` va `drawWorld()` oxirida `music.follow(<mashina>.screen, cam, cv, <kabinada>)`.
- **Qidiruv.** Maydonga qo'shiq yoki ijrochi nomi yoziladi (yoki YouTube havolasi qo'yiladi). Natijalarda rasm, nomi va kanal; «Qo'yish» darhol chaladi, «+» navbatga qo'shadi. Qo'shiq tugasa, navbatdagisi o'zi boshlanadi (YouTube'ning IFrame Player API'si orqali). Navbat va oxirgi 8 ta qo'shiq `localStorage` dagi `kasb-musiqa-v1` da.
- Qidiruv YouTube Data API v3 (`search.list`: faqat boshqa saytda qo'yish mumkin bo'lgan videolar, `safeSearch=strict`, avval Musiqa bo'limidan) bilan ishlaydi. Kalit `manba/hokim/musiqa-kalit.json` da (`{"youtube": "..."}`), `build.sh` uni `docs/oyinlar/` ga ko'chiradi. Bo'sh bo'lsa, qidiruv o'chiq va «qidiruv hali yoqilmagan» xabari chiqadi, havola bilan qo'yish ishlayveradi. Kalit brauzer kaliti: Google Cloud'da faqat YouTube Data API v3 ga va saytning manziliga (HTTP referrer) cheklangan bo'lishi kerak. Standart holatda butun sayt uchun kuniga 100 ta `search.list` so'rovi (Google hujjati, 2026-12-23 tekshirildi; Musiqa bo'limida hech narsa chiqmasa, ikkinchi so'rov ketadi), Tinch okeani vaqti bilan yarim tunda yangilanadi; ko'proq kerak bo'lsa, Google'ning audit va kvota oshirish arizasi topshiriladi. Tugasa, «bugungi qidiruvlar tugadi» xabari chiqadi.
- **Pleyer o'lchami.** YouTube qoidasi: pleyer kamida 200×200 va ko'rinib turadi. Qo'shiq chalayotganda panel 200×200 lik pleyer va ingichka sarlavhagacha kichrayadi (chap yuqori burchak, sarlavhasidan sudrab ko'chirish mumkin). Panel yopilsa, pleyer o'chiriladi: YouTube pleyerni yashirib faqat ovozini qo'yishga ruxsat bermaydi.
- **Kabinada.** Kabina asbobining markaziy ekrani (`shkabina.js` dagi `screen`; patrul, tezkor mashina va taksida bir xil, `W.patrol.screen`) har kadrda ekranga proyeksiya qilinadi va pleyer uning ustiga qo'yiladi: kengligi ekrandek, lekin 200×200 dan kichik emas, tepasi ekran tepasida. Ekran ko'rinmasa yoki juda kichik bo'lsa (tik telefon), pleyer burchagida qoladi.
- **Bilga serveri** (`manba/bilga/server/server.mjs`): CSP YouTube pleyeri, uning kodi, rasmlari va qidiruv API'siga ruxsat beradi; `Referrer-Policy: strict-origin-when-cross-origin` (YouTube pleyeri va kalitning manzil tekshiruvi Referer'da sayt manzilini talab qiladi).
- Claude artefakti boshqa saytlarning pleyerini, kodini va ulanishlarini bloklaydi. Panel ochilganda pleyer kodi yuklanadi; bloklansa (`securitypolicyviolation`) tushuntirish chiqadi, yozilgan so'z YouTube qidiruviga havola bo'ladi, qo'yilgan havola uchun «YouTube'da ochish» chiqadi.
- Telefonda kichik pleyer ilova yoki ratsiya panelining tagida turadi; qidirayotganda panel ilova paneli ustiga chiqadi. Qidiruv maydoniga yozilgan harflar mashinani haydamaydi.
- Test: `python3 test/tk/musiqa.py` (soxta pleyer va soxta qidiruv javobi bilan: qidiruv, navbat, kichik pleyer, kabina, havola, kalit yo'q, qidiruvlar tugagan, telefon, YPX, taqiqlangan sahifa `tk-csp.html`).

## YPX o'yini: bilish kerak bo'lganlar

Foydalanuvchi so'rovi (2026-yil 22-dekabr): grafika va haydash GTA 6 ga imkon qadar yaqin, shahar esa haqiqiy Toshkentga maksimal o'xshash bo'lsin; Higgsfield'dan foydalanishga ruxsat bergan. Shuning uchun o'yin qayta yozildi va haqiqiy xaritaga ko'chirildi.

**Shahar.** OpenStreetMap'dan markaziy Toshkent (taxminan 5,4 × 5,6 km, 20 mingdan ortiq bino, haqiqiy ko'cha nomlari). Kichik xarita ostidagi «© OpenStreetMap contributors» yozuvi ODbL talabi, o'chirilmasin. Binolarning ko'rinishi, balandligi va chiroqlar taxminiy, YPX posti to'qima: bu o'yindagi «Qoidalar» oynasida yozilgan (`ypxdata.js`, `SOURCES`).

| Fayl (`manba/hokim/src/`) | Vazifasi |
|---|---|
| `shdunyo.js` | hammasini yig'adi (`createWorld`), quvib boruvchi kamera. Taksi ham shu orqali: `createWorld({ car: COBALT, patrol: false })` |
| `shahar.js`, `shxarita.js` | xarita bo'laklarini o'yinchi atrofida quradi; sifat darajalari `QUALITY` (high, mid, low) |
| `shyer.js`, `shkoprik.js`, `shbino.js`, `shjoy.js`, `obida/`, `shdevor.js`, `shpark.js` | yer va yo'l, ko'prik va tunnel, binolar, taniqli joylar (batafsil: «Toshkentning taniqli joylari» bo'limi), mahalla devorlari, turgan mashinalar |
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
- Matnlar `ypxdata.js` va `ypxdata2.js` da `[uz, ru, en]` ko'rinishida; yangi vaziyat `CASES` (yoki `CASES2`) ga, kun rejasi `DAYS` / `WEEK2` / `WEEK3` ga yoziladi. Kechqurunlar `ypxhome.js` da (5 kechqurun, 2 tadan suhbat), «Oila» ko'rsatkichi hafta yakunida ko'rinadi.
- Senat 2026-yil 27-noyabrda ma'qullagan qattiqroq jarimalar o'yinga kiritilmagan: kuchga kirgani tasdiqlansa, `FINES` yangilanadi.
- **Chaqiruvlar butun shahar bo'ylab, uch haftalik reja** (foydalanuvchi so'rovi, 2026-12-23; 1-akkaunt qildi, branch `oyin/ypx-tumanlar`). Avval hamma ish post yonida (Amir Temur xiyoboni) chiqardi va 18 ta vaziyat har hafta qaytardi.
  - Har chaqiruv `AREAS` dan (`ypxdata2.js`, 16 ta joy: Chorsu, sirk, Xalqlar do'stligi, Milliy bog', O'zbekiston metrosi, Mustaqillik maydoni, Kosmonavtlar, Abdulla Qodiriy, Bodomzor, teleminora, tug'ruqxonalar va shifoxonalar atrofi, Shayxontohur va Mirobod tumanlari IIB bo'limlari hududi) mashinadan 650–2600 m uzoqdagi, oxirgi 4 tasida bo'lmagan joyni tanlaydi. Ratsiya: «Hudud: joy, ko'cha (xaritadan).» va vaziyat. Faza `area`: navigator o'sha joyga olib boradi, 230 m qolganda vaziyat o'sha yerda boshlanadi (`startCase`). Maktab chaqiruvi o'sha joyga eng yaqin maktabga boradi (`schoolFor`). Faqat otaning kelishi (`father`) postda. Tuman nomi faqat xaritaning o'zida yozilgan joylarda (Chorsu — Shayxontohur, IIB bo'limlari).
  - Uch hafta: `WEEKS = [DAYS, WEEK2, WEEK3]`, har biri 18 ta chaqiruv, jami 54 ta har xil vaziyat (36 tasi yangi: 32 to'xtatish va 4 YTH, `CASES2`, `CRASH2`). Har yangi hafta keyingi rejani oladi (`localStorage` dagi `kasb-ypx-hafta-v1`), uchinchisidan keyin birinchisiga qaytadi; davom ettirilgan hafta o'z rejasini saqlaydi (`S.w`). Yangi vaziyatlarda faqat `FINES` dagi jarimalar; diplomatik daxlsizlik manbasi `SOURCES` ga qo'shildi. Mashina modeli vaziyatning `car` maydonida.
  - Sinash: `yp.html?hafta=2` yoki `HAFTA=2 python3 test/yp/hafta.py`; bot `area` fazasida 600 soniyagacha kutadi.
  - Tug'ruqxonaga kuzatish (`birth`) endi eng yaqin tug'ruqxonaga boradi (`WARDS`: xaritadagi 3-son, 2-son va 6-son tug'ruqxonalar).
  - 2026-12-26 (2-akkaunt, branch `oyin/silliq`): kuzatilayotgan oila mashinasi patrulning iziga aniq yuradi va yo'lida turgan mashinani kutadi (`flowEscort`): avval sinovdagi 5 ta kuzatishdan 2 tasida boshqa mashina ichidan o'tib ketgan edi. 1,6 soniya to'silib qolsa, orqadagi (ko'rinmaydigan) mashina olinadi, 55 m dan ko'p ortda qolsa, o'z izida yetib oladi, tug'ruqxonada ikkalasi yetib kelgach tugaydi. Qidirilayotgan mashina ham boshqa mashina ustiga qo'yilmaydi (`putMark`).
  - Shahar bo'ylab yurilganda ba'zi chorrahalarda mashinalar bir-birini kutib qotib qolardi. `shharakat.js`: 90 soniyadan ko'p turgan va o'yinchidan 45 m dan uzoqdagi mashina olib tashlanadi (avval faqat 190 m dan uzoqda yoki orqada). `harakat2.mjs 40`: «turib» 2933 dan 178 ga tushdi, tegish 0. Taksi ham shu harakatni ishlatadi, qayta yig'ilgan.
- **2026-12-25** (branch `oyin/silliq`, 2-akkaunt):
  - Chorrahada yo'l berish: qizilda turgan yoki yo'li kesishmaydigan mashinani ham kutish xatosi tuzatildi (`mayGo`; satr o'rtasidagi `//` izoh kodning davomini o'chirib qo'ygan ekan). Endi 240 daqiqada 90 soniyadan ko'p kutgan mashina 8 ta, hammasi svetofor yoki oldidagi navbat sababli (`harakat2.mjs 40`; `turib` — ularning yarim soniyalik sanog'i). Kodda satr o'rtasida faqat `/* ... */` yozing.
  - Ba'zi ko'chalarda xaritadagi ikki yo'nalish bir-biriga o'z enidan yaqinroq chizilgan: ichki qatorlar bitta joyga tushib, mashinalar ro'para kelib qotib qolardi (Kichik Halqa yo'lida o'rtacha tezlik 19 km/soatga tushgan edi, endi 26). `shharakat.js` dagi `inner0` bunday joyda enliroq yo'lning ichki qatorini bo'sh qoldiradi (`e.k0 = 1`: 0-qator 1-qatorning o'zi), yonma-yon ketgan ikki yo'lda ham shunday. 1086 ta bir tomonlama yo'ldan 97 tasi (17 km). Qator raqami bilan ishlasangiz, 0 dan emas, `L.k0` dan boshlang.
  - Mashina yonidagidan ham, oldinda turgan yoki ro'para kelayotganidan ham oldindan chetlanadi (`beside`: yo'lning egri joyini hisobga oladi, chorrahada 1,15 m, qatorda 0,65 m gacha). Natija (`harakat2.mjs 20`, to'rt xil `SEED`, 480 daqiqa): tegish 0, qizilda 0, qotib qolgani 1 (avval 19–222).
  - Ko'prik ustida ikki yo'l ulangan joyda mashina bir lahzaga yerga tushib qolardi va pastdagi mashinaga «tegardi» (`curvePos` balandlikni bilmasdi): tuzatildi.
  - `taksi.js`, `ypx.js`: yo'ldan chiqib, uylar orasida oldinga-orqaga yurib qolgan mashina 9 soniyadan keyin yo'lga qaytariladi (`wig`, `toRoad`).
  - Tartibga solish paytida chorraha markazidagi xodimni to'sadigan daraxt va ustunlar olib qo'yiladi, piyodalar chorrahani o'zi kesib o'tadi (`clearView`, `crossEye`).
  - Uyda xodim formasiz va furajkasiz (`shalmash.js`, `uyda`, `uydaf`).

**Yig'ish va sinash.** `cd manba/hokim && npm install && node build-ypx.mjs` (faqat o'yin: `--faqat`, siqilmagan: `--ochiq`). `test/pages/yp.html` ni `dist/` ga ko'chirib, o'sha yerda `python3 -m http.server 8777`. Test rejimida `window.YPG`: `sim(soniya)`, `jump(kun, tartib)`, `shotNow()`, `mute`. Sinovlar:
- `test/yp/hafta.py [good|bad|bribe] [uz|ru|en] [papka] [phone]`: bot butun haftani o'ynaydi (6–8 daqiqa).
- `test/yp/tugma.py [papka]`: haqiqiy klaviatura va telefon tugmalari. `test/yp/qadam.py`: bitta sahna. `test/yp/uy.py <kun>`: uy.
- `JOY=60 node test/yp/harakat2.mjs 6`: butun shahar bo'ylab 60 ta tasodifiy joy (`JOYSEED=77` boshqa joylar).
- `node test/yp/harakat2.mjs 40`: harakat (brauzersiz); `tegish`, `binoda`, `qizilda`, `avtobus_chiqdi`, `piyoda_binoda` 0 bo'lishi kerak (`SEED=777` boshqa tasodif). `fizika.mjs`, `navigator.mjs`.
- `test/yp/shahar.py papka "v1:x,y,z,h,qiyalik,soat"`: shaharning istalgan joyidan rasm (`npx esbuild src/shtest.js --bundle --format=iife --target=es2020 --outfile=dist/shtest.js` va `test/pages/shahar.html`).

**Tekshirilmagan:** haqiqiy telefon va videokartali kompyuterdagi tezlik (bu muhitda videokarta yo'q). Kadr sekin bo'lsa, o'yin sifatni o'zi pasaytiradi (`tuneQuality`).

**Tezkor patrul mashinasi** (foydalanuvchi so'rovi, 2026-12-23; 1-akkaunt qildi, branch `oyin/ypx-tezkor`). 20 ta chaqiruv bajarilgach (haftada 18 ta, demak taxminan 2-haftaning boshida) keyingi smenadan o'yinchiga tezkor patrul mashinasi beriladi.
- Hisob `localStorage` dagi `kasb-ypx-tezkor-v1` da (`{ n, own, met }`), yangi hafta boshlanganda ham saqlanadi. Har bir chaqiruv `done()` da sanaladi; 20-sida xabar chiqadi, mashina `dayIntro()` da almashadi, birinchi smena oynasida bir qator eslatma. Darhol sinash uchun manzil oxiriga `#tezkor`.
- Model `src/shsport.js`: shu loyiha uchun kodda chizilgan o'z dizaynimiz. 2026-12-23 kechqurun (foydalanuvchi so'rovi) qayta bo'yaldi: xira grafit rang, past va kengroq kuzov, qora g'ildiraklar, ko'k kalliperlar, ingichka ko'k-yashil chiziq, kumush YPX yozuvi; tomdagi mayoq olib tashlandi, ko'k-qizil chiroqlar panjara ichida, old oynaning tepasida va orqa oynada yashirin (`UZ A 021 FB`). Foydalanuvchi BMW M5 suratini yuborgan edi: uning dizayni, belgisi va o'ziga xos qismlari (panjara shakli, chiroqlari, to'rtta dumaloq truba) ko'chirilmagan. Haqiqiy mashina markasi, nomi, belgisi va dizayni ishlatilmagan, ishlatilmasin. Kabina patrul mashinasiniki (`createCabin`), spidometr 320 gacha, taxometr 8000 gacha. Kuzovning ustki qismi kabina ustida ochiq (u yerni oyna va tom yopadi), aks holda ichkaridan asboblar ko'rinmaydi.
- `shdunyo.js`: `createWorld({ fast: { make, spec } })` ikkinchi mashinani quradi; `W.useCar("fast" | "std")` almashtiradi, `W.patrol` doim hozirgi mashinani ko'rsatadi, `W.fast` qaysi biri ekanini aytadi. Taksi `fast` bermaydi.
- Fizika `shfizika.js`: `SPEC` (patrul mashinasining avvalgi qiymatlari, o'zgarmagan) va `drive.setSpec(SPORT)` / `drive.setSpec()`. Tezkor mashina: 460 kVt, 8 uzatma, 0–100 taxminan 3,3–3,8 soniya, eng yuqori tezlik aniq 300 km/soat (cheklovchi), 300 km/soatda ham boshqa mashina ichidan o'tib ketmaslik uchun qadam kichikroq va mashinalarga urilish har qadamda tekshiriladi.
- Ovoz `shmotor.js` (`shovoz.js` ga `createSound({ motor: createMotor })` orqali beriladi, taksida yo'q): 8 silindrli ikki turboli dvigatel; olti aylanish tezligi uchun gaz bosilgan va qo'yib yuborilgan holatdagi sikllar o'yin ochilganda kadrlar orasida hisoblanadi (har biri 0,4 soniyalik halqa), aylanishga qarab ijro etiladi. Ustiga kiritish shovqini, turbina hushtagi, gaz qo'yib yuborilganda klapan shivirlashi, chiqindi trubadagi otilishlar, uzatma almashgandagi zarba va 7200 dagi cheklovchi. Kabinada ovoz bo'g'iqroq.
- Testlar: `node test/yp/tezkor-fizika.mjs` (0–100, 300 km/soat, oddiy mashinaga qaytish, 300 km/soatda to'qnashuv), `python3 test/yp/tezkor.py` (hisob, xabar, saqlash, eslatma, kabina rasmi), `TEZKOR=1 python3 test/yp/hafta.py` (bot butun haftani tezkor mashinada o'ynaydi).

**Ta'qib** (foydalanuvchi so'rovi, 2026-12-25; 1-akkaunt qildi, branch `oyin/ypx-quvish-taksi`). Avval qochgan mashina darrov ushlanardi. Endi:
- Qochgan mashina tezroq (`ypx.js` dagi `FLEE_K = 1.3`: vaziyatdagi `flee` tezligi ×1,3, shaharda taxminan 80–96 km/soat), qizil chiroqda to'xtamaydi, kamida ikki qatorli yo'llarni tanlaydi (quvib o'tishga joy bo'lsin), boshi berk ko'chaga va xarita chetiga burilmaydi (`fleeWant`). U politsiya mashinasini «oldindagi mashina» deb kutmaydi (`shharakat.js`, `wild && lead.cop`), boshqa mashinalarning ichidan o'tmaydi; chorraha ichida boshqalar unga va ekipajlarga yo'l beradi (`pri`).
- Ta'qib bosqichma-bosqich: `D.prog` sirena yoqib 38 m ichida yursangiz tez, 75 m ichida sekin o'sadi, 120 m dan uzoqlashsangiz kamayadi. 0,45 dan keyin (yoki yordam chaqirilgach 6 soniyada) ikkinchi ekipaj qo'shiladi (`joinCop`): u qochgan mashinaning yo'lidan (`D.trail`, `copWant`) quvib boradi; 150 m dan ko'p ortda qolsa va o'yinchidan 90 m uzoqda bo'lsa, oldindagi chorrahaga yon ko'chadan qaytib chiqadi (`sideCop`, o'yinchidan kamida 70 m narida). 1 ga yetganda uchinchi ekipaj oldinda yo'lni ko'ndalang to'sadi (`blockRoad`), qochgan mashina sekinlab to'xtaydi va o'yinchi piyoda ushlaydi. To'siqdan o'tib ketsa, yana qochadi.
- Ta'qib 20 soniyadan oshgach, tirbandlikda 6 soniyadan ko'p qolib ketsa va o'yinchi 45 m ichida bo'lsa, ekipaj uni o'rab oladi (`UI.jammed`). 230 m dan uzoqda 8 soniya yoki ta'qib 220 soniyadan oshsa, mashina yo'qoladi.
- Ekipaj mashinalari harakatdagi oddiy mashinalar (`kind: "chase"`, `cop: true`), `shdunyo.js` ularni ikkita patrul mashinasi modeli bilan chizadi (raqamlari `UZ 214 YPX`, `UZ 305 YPX`, sirena yoniq). Kichik xaritada ko'k nuqta.
- 2026-12-25 kechqurun (2-akkaunt, branch `oyin/silliq`): qochgan mashina to'xtaganda o'yinchi undan o'tib ketgan yoki yonidagi yo'lda bo'lsa, navigator uni 0,6–2 km aylantirardi. Endi unga boradigan yo'l to'g'ri masofadan 110 m dan ko'p uzun bo'lib qolsa, 3,5 soniyadan keyin (oddiy to'xtatishda 12 soniya) ekran qorayib, patrul mashinasi to'xtatilgan mashina ortiga qo'yiladi (`ypx.js`: `comeRound`, `UI.round`). Qochgan mashina politsiyani kutmaydi, lekin uning ichiga ham kirmaydi: juda yaqin qolsa, tormoz beradi. Chorrahada ekipaj qochgan mashinaga yo'l beradi, ikki ekipaj bir-biriga raqami bo'yicha (`shharakat.js`, `rb`), yo'l to'siq boshqa ekipaj ustiga qo'yilmaydi (`blockRoad`): avval 60–150 ta'qibda bir marta mashinalar ustma-ust tushardi. Qator almashtirishda chorrahadan shu qatorga chiqib kelayotgan mashina ham hisobga olinadi (`near2`, hamma mashinalarga).
- Ta'qibning o'zini ko'p marta sinash: `python3 test/yp/taqib.py 40` (chizmasdan, har biri 2–8 soniya). 2026-12-26 da oxirgi yig'ilmada 270 ta ta'qib: ustma-ust tushish 0, to'xtagan mashinaga hammasida yetib borildi, bot 196 tasida ushladi.
- Sinov natijasi (o'yinchi 26 m ortda, sirena yoniq): ushlash 45–60 soniyada, ko'pincha yo'l to'sib. Sinash: `test/yp/hafta.py` bot ta'qibda 31 m/s yuradi, logda «ekipaj qo'shildi», «yo'l to'sildi», «to'xtadi»; rasmlari `taqib2-*`, `taqib3-*`.

## Shifokor o'yini: bilish kerak bo'lganlar

Foydalanuvchi topshirig'i: 2D kasblarni bittadan 3D qilish, real hayotga maksimal yaqin, kechqurun oila bilan. Yangi kasb qo'shilmaydi.

| Fayl (`manba/hokim/src/`) | Vazifasi |
|---|---|
| `shifokor.js` | o'yin: kun tartibi, qabul (`consult`, `exam`, `decide`, `result`), shok, yurak massaji, uyga chaqiruv, bemorlarning og'riq holatlari (`HURT`), kamera nuqtalari (`SHOT`), saqlash (`bilga-shifokor`) |
| `shifdata.js`, `shifdata2.js`, `shifhome.js` | 20 vaziyat, manbalar (`SRC`), kun rejasi (`DAYS`), interfeys matnlari (`UI`), 5 kechqurun: hammasi `[uz, ru, en]` |
| `shifasbob.js`, `shifovoz.js`, `shifnarsa.js` | tonometr, o'pka, EKG, massaj paneli; ovozlar (yurak urishi va nafas bilan); eshik, navbat ekrani, zambil, defibrillyator, manjeta, gul, isitgich |
| `shklinika.js`, `shmahalla.js`, `shklrasm.js` | poliklinika va mahalla uyi (xona, jihoz, plakatlar) |
| `shichki.js` | xona asbobi: devor, deraza, jihozdan bitta yengil model va uning soyasi; `shichyur.js`: to'siq kataklari, yo'l topish, odam (yurish, o'tirish, yotish, tiz cho'kish), kamera; `shui.js`, `ichki.css`: interfeys |
| `kltest.js` | xonani o'yinsiz ko'rish (`test/pages/kl.html`, mahalla uchun `?xona=mahalla`) |

**Yorug'lik oldindan hisoblangan.** Xona yoki jihoz joyi o'zgarsa, qayta hisoblash shart, aks holda soya eski joyida qoladi (o'yin buni konsolda aytadi). `manba/hokim` ichida: `node ichki/eksport.mjs klinika /tmp/k.bin && gcc -O3 -march=native -ffast-math -fopenmp ichki/yorit.c -lm -o /tmp/yorit && /tmp/yorit /tmp/k.bin /tmp/k.out 480 && python3 ichki/yig.py /tmp/k.out /tmp/k.bin assets/klinika/yorug` (2 yadroda ≈8 daqiqa). Mahalla uyi: `klinika` o'rniga `mahalla`, 640 nuqta (≈2 daqiqa).

**Odamlar.** Beshta yangi model (shifokor erkak va ayol, hamshira, tez yordam xodimi, homilador bemor) shahar odamlari bilan bir xil 24 suyakda (`assets/klinika/shifokor.bin`, `xarita/yigish.py ... shifokor`). Higgsfield skelet xizmati 300 mingdan ko'p uchburchakli modelda xato beradi: avval `xarita/yengil.py` bilan 40 mingtaga kamaytiring. Boshqa odamning suyagini holat (`pose`) funksiyasi ichida o'qimang: umumiy xotira buziladi, oldindan `D.tick` da hisoblang.

**Yig'ish va sinash.** `node build-shifokor.mjs` (faqat o'yin: `--faqat`). `test/pages/sf.html` ni `dist/` ga ko'chirib, o'sha yerda `python3 -m http.server 8777`. Parametrlar: `?kun=2`, `?lang=ru`, `?touch`, `?order` (javoblar aralashmaydi), `?fast`. Test rejimida `window.SFG`: `run("infarkt")` (bitta vaziyat), `evening(kun)`, `turbo`, `mute`, `snap()`.
- `test/sf/hafta.py`: bot butun haftani o'ynaydi (≈4 daqiqa): `YAXSHI=1` hammasi to'g'ri (3 yulduz), `0.6` aralash, `0` hammasi xato (ishdan chetlatiladi); `TIL=ru`, `AYOL=1`, `O=390x844`.
- `test/sf/korinish.py`: 18 ta ekran rasmi (`O=844x390`, `TIL`, `PAPKA`).

**Tekshirilmagan:** haqiqiy telefon va videokartali kompyuterdagi tezlik. Bir kadrda 30–115 chizish buyrug'i, 40–110 ming uchburchak; kadr sekin bo'lsa, sifat o'zi pasayadi.

## O'qituvchi o'yini va umumiy dvigatel: bilish kerak bo'lganlar

Matematika o'qituvchisi va 9-«B» rahbari: 5 kun, 20 vaziyat, 3 ta to'liq dars, 5 kechqurun, uch tilda.

| Fayl (`manba/hokim/src/`) | Vazifasi |
|---|---|
| `shhafta.js` | **umumiy dvigatel** (`createWeek(host, opts, C)`): fayllarni yuklash, xonalar va tayyor yorug'lik, odamlar, piyoda yurish, kamera, savol-javob (`talk`), qaror (`decide`), natija va manba (`result`), ketma-ket qadamlar (`steps`), kun hisoboti, uydagi kechqurun, hafta yakuni, saqlash (`bilga-<id>`). Umumiy so'zlar `WUI` da |
| `oqituvchi.js` | o'yin sozlamasi `C` va ish turlari `C.KIND`: `suhbat`, `dars` (qismlari: doskaga yozish `yoz`, qatorlar orasida yurish `sinf`, javobni kutish `kut`, xato javob `sav`), `orin`, `tekshir`, `reja`, `baho`, `janjal`, `zilzila`, `majlis` |
| `oqdata.js`, `oqdata2.js`, `oqhome.js` | vaziyatlar, manbalar (`SRC`), kun rejasi (`DAYS`), interfeys matnlari, kechqurunlar: hammasi `[uz, ru, en]` |
| `oqsinf.js` | 26 o'quvchi (ismlari to'qima), ularning partadagi holatlari (yozish, tinglash, qo'l ko'tarish, pichirlash, telefon, mudrash, parta tagiga yashirinish), bo'r bilan yozish (qo'l bo'rning ortidan yuradi) |
| `shmaktab.js`, `shmhovli.js`, `shmkrasm.js`, `shmebel.js` | sinf, yo'lak, o'qituvchilar xonasi; hovli; plakat, stend va doska; umumiy jihozlar (stol, stul, shkaf, kompyuter, deraza, eshik) |
| `shbelgi.js`, `shtovush.js`, `oqnarsa.js` | ochiladigan eshik, poldagi va odam ustidagi belgilar, qo'lga narsa berish, gul; umumiy ovozlar; o'qituvchining narsalari |

**Yangi kasb qo'shish.** `C` da: `id`, `hook` (sinov nomi), `UI`, `METERS`, `DAYS`, `CASES`, `SRC`, `HOME`/`FAMILY`/`HUI`, `SHOT` (kamera nuqtalari), `heroes` (erkak va ayol modeli), `homeLook` (uydagi oila modellari), `people.files`, `rooms` (har xona: fayl, material, quruvchi, zona, yurish joyi, yorug'lik), `morning`, `open`, `close`, `KIND`. Odam modellari `kasb-odam.js` da (bir nechta kasb uchun umumiy kattalar) va kasbning o'z faylida. Keyin yuklanadigan odamlar: `people.later` (`{ xona: [[fayl, nom]] }`) yoki `G.crew(fayl, nom)`. `C.film(G)` har kadr oldidan chaqiriladi (masalan televizordagi video aloqa). Kamera nuqtasining tor ekran uchun nusxasi: `nom_t`. Yo'lda turgan odam o'yinchiga yo'l beradi. Uydagi qaror `pora: 1` bo'lsa, u ham pora hisoblanadi (ikki marta bo'lsa, o'yin tugaydi). Umumiy ko'rinish (xulosa, hujjat, plyus-minus qatorlari): `kasb.css`.

**Yorug'lik.** Xona yoki jihoz o'zgarsa: `node ichki/eksport.mjs maktab /tmp/k.bin && /tmp/yorit /tmp/k.bin /tmp/k.out 480 && python3 ichki/yig.py /tmp/k.out /tmp/k.bin assets/maktab/yorug` (≈10 daqiqa); hovli: `hovli`, 900 nuqta, `assets/maktab/hyorug` (≈1 daqiqa). Xonani o'yinsiz ko'rish: `test/pages/kl.html?xona=maktab` yoki `hovli`.

**Yig'ish va sinash.** `node build-oqituvchi.mjs` (faqat o'yin: `--faqat`). `test/pages/oq.html` ni `dist/` ga ko'chirib, o'sha yerda `python3 -m http.server 8777`. Parametrlar: `?kun`, `?lang`, `?touch`, `?order`, `?fast`, `?sifat=low`. Test rejimida `window.OQG`: `startDay()`, `run("dars1")`, `evening(kun)`, `turbo`, `mute`, `snap()`.
- `test/umum/hafta.py` (`OYIN=oq`): bot butun haftani o'ynaydi (≈40 soniya): `YAXSHI=1|0.6|0`, `TIL`, `AYOL=1`, `O=390x844`.
- `test/umum/korinish.py` (`OYIN=oq`): har vaziyatning har holatidan rasm; `VAZIYAT=dars1,janjal`, `UY=1` (kechqurunlar), `O`, `TIL`, `PAPKA`. Matn oynaga sig'masa, «aylanadi» deb yozadi.
- Yangi kasb uchun `test/<nomi>/bot.js` da faqat o'ziga xos oynalar yoziladi, qolganini `test/umum/bot.js` biladi.

**Tekshirilmagan:** haqiqiy telefon va videokartali kompyuterdagi tezlik. Bir kadrda 30–120 chizish buyrug'i, darsda 205–220 ming uchburchak (26 o'quvchi).

## Ta'lim vaziri o'yini: bilish kerak bo'lganlar

Ta'lim va ilm-fan vaziri: 5 kun, 20 vaziyat, 5 kechqurun, uch tilda. Dushanba, chorshanba, juma — vazirlik; seshanba — qishloq maktabi; payshanba — bog'cha, tushdan keyin vazirlik.

| Fayl (`manba/hokim/src/`) | Vazifasi |
|---|---|
| `talim.js` | o'yin sozlamasi `C`, odamlar uchrashadigan joylar (`atDesk` ish stoli, `meet` majlis stoli va televizor, `onScreen` video aloqa, `teachers`, `yard`, `inHall`) va ish turlari `C.KIND`: `suhbat`, `tartib` (ta'mir navbati), `hujjat` (shubhali qatorlar), `olchov` (termometr), `korgazma` (orqa partadan dars kuzatish), `matbuot` (vaqtli savol-javob, Senat ham shu), `hisob`, `qadam`, `korik` (xavf yoki joyida), `taqsim` (500 mlrd so'm), `saralash` (xatlar) |
| `tvdata.js`, `tvdata2.js`, `tvhome.js` | vaziyatlar, manbalar (`SRC`), kun rejasi, interfeys matnlari, kechqurunlar |
| `shvazir.js`, `shvkrasm.js` | qabulxona va yo'lak, vazir xonasi, 32 o'rinli zal; devordagi yozuv, xarita, bayroq, televizor (`createScreen`: surat, ustunlar, xarita, sarlavha) |
| `shbogcha.js`, `shbrasm.js` | bog'cha: guruh, oshxona, yo'lak; rasmlari. Ettita xavf xonaning o'zida qurilgan (`korik` nuqtalari `tvdata2.js` da) |
| `tvnarsa.js` | eshiklar, papka, termometr, fotoapparat, aravacha, hovlidagi hojatxona, xat; `createCall`: ikkinchi kamera odamni televizorga jonli ko'rsatadi |
| `oqxona.js` | maktab xonalarining sozlamasi: o'qituvchi o'yini bilan umumiy |

Odamlar: `talim-odam.js` (`vaz`, `vazf`), `idora-odam.js` (`bank`, `bankf`, `sol`, `solf`: keyingi soliq va bank o'yinlari uchun ham), `kasb-odam.js` (`ota`, `ayol`). `assets/savdo` (`savdo-odam.js`: `tad`, `tadf`, `dehqon`, `sotuv`, `usta`) soliq o'yinida va keyingilarda. Hafta davomida bitta odam — bitta yuz; `who: "boshqa"` — o'yinchi tanlamagan vazir modeli. Bog'cha bolalari: `bola` va `qizcha` kichraytirilgan, boshi kattaroq (`p.big`), maktab sumkasi ko'rsatilmaydi (`people.noBag`).

**Yorug'lik.** `vazirlik` (≈11 daqiqa) va `bogcha` (≈8 daqiqa): `node ichki/eksport.mjs vazirlik /tmp/v.bin && /tmp/yorit /tmp/v.bin /tmp/v.out 480 && python3 ichki/yig.py /tmp/v.out /tmp/v.bin assets/vazirlik/yorug`. Ko'rish: `test/pages/kl.html?xona=vazirlik` yoki `bogcha`.

**Yig'ish va sinash.** `node build-talim.mjs` (faqat o'yin: `--faqat`), `test/pages/tv.html`, testlar `OYIN=tv` bilan (`test/umum/`), o'z oynalari `test/tv/bot.js`. Test rejimida `window.TVG`.

**Tekshirilmagan:** haqiqiy telefon va videokartali kompyuterdagi tezlik. Bir kadrda 40–135 chizish buyrug'i; sinfda 205–215 ming, zalda 70–105 ming uchburchak.

## Soliq inspektori o'yini: bilish kerak bo'lganlar

Tuman soliq inspeksiyasi inspektori: 5 kun, 20 vaziyat, 5 kechqurun, uch tilda. Dushanba, chorshanba, juma — inspeksiya; seshanba — minimarket; payshanba — mebel sexi (QQS qaytarish tekshiruvi).

| Fayl (`manba/hokim/src/`) | Vazifasi |
|---|---|
| `soliq.js` | o'yin sozlamasi `C`, uchrashuv joylari `PLACE` (`k` ish stoli, `m` televizor, `o` uchinchi darcha, `b` boshliq xonasi, `d` do'kon kassasi, `t` do'konning orqa xonasi, `x` sex burchagi, `z` direktor xonasi) va o'ziga xos ish turlari: `royxat` (xavf ro'yxati), `kassa` (pulni sanash), `skaner` (ichimliklar kodi), `oyna` (vaqtli to'rt savol), `sanoq` (ishchilarni topish; bittasi shkaf orqasida), `taxta` (taxlamlarni sanash), `tanga` (budjet tangalari), `muddat` (soat oltigacha) |
| `kasbish.js`, `kasbish.css` | keyingi kasblar uchun ham umumiy: `suhbat`, `hujjat`, `hisob`, `timed` (vaqtga qarshi savol), `overlays` (`G.read` yon ro'yxat, `G.badge` burchakdagi belgi, `G.shotNow`), `follow`, `seeHead`, `unseen`, `typing` |
| `soldata.js`, `soldata2.js`, `solhome.js` | vaziyatlar, manbalar (`SRC`, `SRC2`), kunlar, interfeys matnlari, kechqurunlar. Ruscha matnlar erkak va ayol inspektorga bir xil mos yozilgan |
| `solnarsa.js` | guvohnoma, buyruq, ko'krak kamerasi (`wear`), kassa tortmasi va namuna pullar (`fill`), ichimliklar (`drinks`), skaner telefon, to'lov terminalining ekrani (`kio`), xalta, konvert, quti |
| `shbosh.js` | boshdagi himoya vositalari (umumiy): `shapka`, `quloqchin`, `niqob`, `kozoynak`; model boshini o'lchab moslaydi, bosh suyagi bilan yuradi: `th.gear.put(odam, "quloqchin", "#e0a21c")` |
| `shxizmat.js` | xizmat ko'rsatish zali jihozlari: darcha, navbat terminali, to'lov terminali, o'rindiqlar, seyf, nusxa apparati (bank uchun ham) |
| `shsoliq.js`, `shsrasm.js`; `shdokon.js`, `shdrasm.js`; `shsex.js`, `shxrasm.js` | uch joy va ularning rasmlari. Do'kondagi tovar shakli va yorlig'i: `GOODS`, `goodsGeo(i)`. Sexdagi taxlamlar: `STACK` (12, 9, 14, 10 ta taxta, haqiqatan sanaladi) |

**Qoidalar muddati.** O'yindagi qonun-qoidalar 2026-yil dekabr holatiga. 2027-yil 1-yanvardan «birinchi xatoga 10 kun», takroriy tekshiruv faqat Biznes-ombudsman roziligi bilan kabi qoidalar kuchga kiradi, amnistiya esa 2026-yil 31-dekabrda tugaydi: yangi yilda `soldata*.js` ni ko'rib chiqing.

**Bitta modeldan boshqa-boshqa odamlar.** Bir sahnada bir xil yuz ikki marta ko'rinmasin. Yangi model yasash shart emas: `ichki/kiyim.py` mavjud model rasmida kiyim, ro'mol va soch rangini almashtiradi, soqol-mo'ylov chizadi, terini to'qroq qiladi (`node ichki/odam-nuqta.mjs assets/shahar/odam.bin man /tmp/man.json`, keyin `python3 ichki/kiyim.py assets/shahar/o_man.webp assets/kiyim/man6.webp /tmp/man.json '{"oq":[92,104,140],"soqol":0.7,"moylov":0.7,"burun":0.021,"ogiz":0.040}'`). Tayyorlari `assets/kiyim/` da (`yigit2`, `yigit3`, `man2`–`man5`, `usta2`, `opa2`, `opa3`, `qiz2`, `ayol2`, `ayol3`), o'yinda `kiyim-odam.js` (`ShKiyim`) va `C.people.looks`. `opa` va `qiz` ning o'zi uydagi ona va turmush o'rtog'i, shuning uchun ish joyida ularning boshqa ko'rinishi olinadi. `burun`, `ogiz`: `man` 0.021, 0.040; `yigit` 0.004, 0.034; `usta` 0.004, 0.026.

**Yasalgan odamlarning yuzi va qo'li.** Sun'iy yasalgan modellarda qo'l qizg'ish, yuz terisi har xil tusdagi bo'laklardan, burun ostidagi ajin esa haddan tashqari chuqur chiqadi. Rasmlar (`o_*.webp`) shu tartibda tuzatilgan, yangi odam qo'shsangiz siz ham shunday qiling: `python3 ichki/kiyim.py qol KIRISH CHIQISH MODEL.json` (qo'l shu odamning yuz rangida), kerak bo'lsa `lab` (buzilgan og'iz o'rniga yopiq lablar; `sotuv`, `tadf`), oxirida `tekis` (yuz va bo'yin bir xil tusda; ko'z, qosh, lab va soyalar qoladi). Boshdagi yorug'lik `shodam.js` dagi `softHead` bilan yumshaydi: xona o'yinlari `createPeople(..., { soft: .85 })` bilan chaqiradi (YPX va taksi emas: u yerda odam uzoqda). Qo'l va yuzni o'yinda yaqindan ko'rib tekshiring, `teri` buyrug'ini ayollarning yuziga ishlatmang (lab xiralashib, mo'ylovga o'xshab qoladi).

**Yorug'lik.** `soliq` (≈15 daqiqa), `dokon` (≈17 daqiqa), `sex` (≈8 daqiqa): `node ichki/eksport.mjs soliq /tmp/s.bin && /tmp/yorit /tmp/s.bin /tmp/s.out 480 && python3 ichki/yig.py /tmp/s.out /tmp/s.bin assets/soliq/yorug`. Ko'rish: `test/pages/kl.html?xona=soliq`, `dokon`, `sex`.

**Yig'ish va sinash.** `node build-soliq.mjs` (faqat o'yin: `--faqat`), `test/pages/sq.html`, testlar `OYIN=sq` bilan (`test/umum/`), o'z oynalari `test/sq/bot.js`. Test rejimida `window.SQG`.

**Tekshirilmagan:** haqiqiy telefon va videokartali kompyuterdagi tezlik. Bir kadrda 40–145 chizish buyrug'i, 40–155 ming uchburchak.

## Bank kredit mutaxassisi o'yini: bilish kerak bo'lganlar

O'quv banki filialining kredit mutaxassisi: 5 kun, 20 vaziyat, 5 kechqurun, uch tilda. Dushanba, chorshanba, juma — filial; seshanba — mijozning do'koni; payshanba — mebel sexi, keyin qarzdorning uyi. Asosiy fikr: yaxshi kredit yo'l ochadi, yomoni odamni qarzga botiradi, «yo'q» ham hurmat bilan va sababi bilan aytiladi.

| Fayl (`manba/hokim/src/`) | Vazifasi |
|---|---|
| `bank.js` | o'yin sozlamasi `C`, uchrashuv joylari `PLACE` (`k` ish stoli, `b` qo'mita xonasi, `d` do'kon kassasi, `t` do'kon egasining xonasi, `x` sex burchagi, `u` qarzdorning uyi) va o'ziga xos ish turlari: `yuz` (guvohnomadagi surat, ism, muddat), `kalk` (kredit kalkulyatori), `sezgi` (firibgar telefonining belgilari), `savdo` (yarim soatda nechta xaridor), `bosqich` (pul nimaga va qachon beriladi), `oyna` (vaqtli to'rt savol), `tarix` (24 oylik kredit tarixi), `seriya` (dastgohlardagi zavod raqami), `qomita` (bir milliard limit), `taqqos` (bitta telefon, uch reklama) |
| `kasbish.js` | yangi umumiy narsalar: `grip(G, narsa, odam, holat)` — narsa haqiqatan qo'lda turadi (kaft qayerga qarashi beriladi, `to()` bilan boshqa holatga o'tadi: telefon quloqda yoki ekrani sizga), `palm`, `beside`; `hisob` endi ish stolida ham ishlaydi va jadvalni to'ldirib boradi (`c.jad`) |
| `bkdata.js`, `bkdata2.js`, `bkhome.js` | vaziyatlar, manbalar (`SRC`, `SRC2`), kunlar, interfeys matnlari, kechqurunlar. Ruscha matnlar erkak va ayolga bir xil mos |
| `bknarsa.js` | ID-karta, telefon, xat, papka, xaridorlarning xaltalari (`pack`), dastgoh raqamlari (`plates`), singan qo'l uchun gips va bog'ich (`gips`) |
| `shbank.js`, `shbkrasm.js` | filial: mijozlar zali, uchta oyna, bankomatlar, qabul stoli, ochiq kredit bo'limi, shisha qo'mita xonasi va ularning yozuvlari. Peshtoqda «O'QUV BANKI – namuna: haqiqiy bank emas»: haqiqiy bankning nomi, belgisi va ranglari ishlatilmagan |

**Guvohnomadagi suratlar** alohida rasm emas: o'yindagi odamning o'zi suratga olinadi (`photo`), shuning uchun yuz aynan mos keladi. Aka-uka vaziyatida akasi (`ota`) va ukasi (`man2`) boshqa-boshqa model.

**Odamlar.** Qo'mita a'zolari va qarzdorning xotini hafta davomidagi mijozlarga o'xshamasin deb yangi ko'rinishlar qo'shildi: `ayol2`, `ayol3`, `man5` (`assets/kiyim/`; `kiyim.py` dagi `rang` sozlamasi: bitta rangdagi kiyimni boshqa rangga o'tkazadi).

**Raqamlar.** Kredit hisobi annuitet formulasi bilan (`annuity`), stavka 24% — namuna. Misollar tekshirilgan: 24 mln, 18 oy = oyiga 1,6 mln, jami 28,8 mln; 60 mln qoldiq, 24 oy, 20 mln oldindan to'lansa: muddat qisqarsa 15 oy va 9,6 mln, to'lov kamaysa 5,4 mln tejaladi. Qoidalar 2026-yil dekabr holatiga: 3030-son nizom, 50 foizlik qarz yuki, 2026-yil 1-martdan daromadga bog'liq chegara, 200 mln omonat kafolati. O'zgarsa, `SRC` va matnlarni yangilang.

**Yorug'lik** (≈13 daqiqa): `node ichki/eksport.mjs bank /tmp/b.bin && /tmp/yorit /tmp/b.bin /tmp/b.out 480 && python3 ichki/yig.py /tmp/b.out /tmp/b.bin assets/bank/yorug`. Ko'rish: `test/pages/kl.html?xona=bank`.

**Yig'ish va sinash.** `node build-bank.mjs` (faqat o'yin: `--faqat`; umumiy fayllar yo'q bo'lsa, boshqa o'yinlarni ham yig'adi), `test/pages/bk.html`, testlar `OYIN=bk` bilan (`test/umum/`), o'z oynalari `test/bk/bot.js`. Test rejimida `window.BKG`.

**Tekshirilmagan:** haqiqiy telefon va videokartali kompyuterdagi tezlik. Bir kadrda 36–143 chizish buyrug'i, 30–145 ming uchburchak.

## Tadbirkor o'yini: bilish kerak bo'lganlar

Oilaviy kafe egasi: 5 muhim kun, 20 vaziyat, 5 kechqurun, uch tilda. Boshqa kasblardan farqi: kunlar ketma-ket hafta emas, kafening hayotidagi besh payt: «Ochilishga 60 kun» (bo'sh xona), «Ochilishga 5 kun», «Ochilish kuni», «Ikkinchi oy», «Yarim yildan keyin» (`UI.days`). Asosiy fikr: har qaror pulga, mehmonga, jamoaga va qonunga birdan tegadi; hisoblangan narsa taxmindan ustun.

| Fayl (`manba/hokim/src/`) | Vazifasi |
|---|---|
| `tadbirkor.js` | o'yin sozlamasi `C`, uchrashuv joylari `PLACE` (`b` bo'sh xonadagi taxta stol, `e` peshtaxta, `q` orqa eshik, `s` zaldagi stol, `k` bank) va o'ziga xos ish turlari: `korik` (bo'sh xonada olti joyni aylanib ko'rish), `zal` (o'n to'rt joydan to'qqiztasiga stol qo'yish, tepadan), `tanlov` (uch oshpaz), `narx` (osh narxi va porsiyasi, `priceDay`), `xavf` (ochilishga o'n daqiqa: beshta xavfni topib tuzatish), `xizmat` (tushlik payti: taomni to'g'ri stolga eltish), `sezgi` (soxta tekshiruvchi), `saralash` (tok o'chgandan keyin mahsulotlar), `sharh` (to'rtta internet sharhi), `navbat` (kim birinchi pul oladi) |
| `kfdata.js`, `kfdata2.js`, `kfhome.js` | vaziyatlar, manbalar (`SRC`, `SRC2`), kunlar, interfeys matnlari, kechqurunlar |
| `kfnarsa.js` | stol-stullar (`tables`: qaysi joylarda stol turgani o'zgaradi va yurish to'ri ham yangilanadi), taomlar (`dish`: osh, lag'mon, mastava, sho'rva, shashlik, somsa, choy), patnis, stol raqamlari (`numbers`, `flags`), muzlatkich ichi (`fridge`), tartibsizlik (`mess`), planshet, hujjatlar |
| `shkafe.js`, `shkfrasm.js` | kafe ikki holatda: `buildBare` (suvoqsiz devor, bitta lampochka, oqayotgan shift, 5 kVt qalqon) va `buildCafe` (zal, koshinli peshtaxta, ochiq oshxona, ombor); yozuvlar, menyu taxtalari, koshin naqshi, plakatlar. Peshlavhada «OILA OSHXONASI – o'yindagi kafe, namuna» |

**Stol joylari.** `SPOT` da 14 joy bor: birinchi 9 tasi to'g'ri, qolgan beshtasi (`no: 1–5`) chiqish, kassa navbati, oshxona eshigi, qo'l yuvish joyi va o't o'chirgichni to'sadi. `G.day9` — hozir zalda turgan stollar: 3-kundan boshlab har doim to'g'ri to'qqiztasi.

**Tepadan ko'rinish.** Shift va lampalar `layers` bilan yashiriladi (`roof`): `visible` ni dvigatel har kadrda o'zi qo'yadi.

**Odamlar.** Oshpaz va ofitsiantlar mavjud modellarning boshqa kiyimi (`assets/kafe/`, `kiyim.py` dagi yangi `xalat` va `fartuk` sozlamalari), yangi model yasalmagan: `oshpaz` (Nodira opa), `oshpaz2`, `oshpaz3`, `ofits`, `ofits2`. Buyruqlari: `ichki/kafe-kiyim.sh`.

**Raqamlar.** Hammasi tekshirilgan misol, narxlar «namuna»: doimiy xarajat 30 mln (ijara 9, oylik 18, gaz-tok-suv 3), tushlik 45 000, mahsuloti 27 000, zararsizlik nuqtasi oyiga 1 667 ta, kuniga 56 ta; 35 000 ga tushsa, kuniga 125 ta. Ijara savdoning 10 foizi — taxminiy o'lchov. Ikkinchi kafe krediti: 140 mln, 24% (namuna), 36 oyda oyiga 5,5 mln. Oshning eng foydali narxi `priceDay` bo'yicha 45 000 va 300 g.

**Onlayn qayta tekshirilmagan manbalar** (matnda faqat umumiy mazmuni ishlatilgan): «Yong'in xavfsizligi to'g'risida»gi O'RQ-226, «Nogironligi bo'lgan shaxslarning huquqlari to'g'risida»gi O'RQ-641, O'RQ-397 va O'RQ-573, «Iste'molchilarning huquqlarini himoya qilish to'g'risida»gi 221-I qonunlar, Mehnat kodeksi, Jahon sog'liqni saqlash tashkilotining «Xavfsiz ovqatning beshta kaliti». Soliq va kredit qoidalari soliq va bank o'yinlaridagi manbalar bilan bir xil: o'zgarsa, uchala o'yinda yangilang.

**Yorug'lik** (≈14 daqiqa, ikki holat alohida): `for r in kafe kafe0; do node ichki/eksport.mjs $r /tmp/$r.bin && /tmp/yorit /tmp/$r.bin /tmp/$r.out 480; done`, keyin `python3 ichki/yig.py /tmp/kafe.out /tmp/kafe.bin assets/kafe/yorug` va `python3 ichki/yig.py /tmp/kafe0.out /tmp/kafe0.bin assets/kafe/yorug0`. Ko'rish: `test/pages/kl.html?xona=kafe` yoki `kafe0`.

**Umumiy dvigateldagi tuzatish (`shhafta.js`).** Kunning o'z raqami endi `D.d` da: `S.day` hisobot ochilishi bilan keyingi kunga o'tadi, shuning uchun oxirgi kun hisobotida va yakun oynasida orqadagi manzara qotib qolar edi. O'qituvchi, ta'lim vaziri, soliq va bank o'yinlari ham qayta yig'ilib, butun hafta sinaldi. `test/umum/hafta.py` endi yakunda chizishni ham tekshiradi, `test/umum/bot.js` esa bir xil matnli javoblarni savoliga qarab ajratadi.

**Yig'ish va sinash.** `node build-tadbirkor.mjs` (faqat o'yin: `--faqat`), `test/pages/kf.html`, testlar `OYIN=kf` bilan (`test/umum/`), o'z oynalari `test/kf/bot.js`. Test rejimida `window.KFG`.

**Tekshirilmagan:** haqiqiy telefon va videokartali kompyuterdagi tezlik. Bir kadrda 21–136 chizish buyrug'i, 7–154 ming uchburchak.

## Sudya o'yini: bilish kerak bo'lganlar

Huquq sohasiga qiziqqan o'yinchi uchun (foydalanuvchi so'rovi, 2026-12-24): bitta kasb, uchta kursi. 1-kun **sudya yordamchisi** (ariza, yo'lakdagi konvert, zalni tayyorlash, bayonnoma), 2-kun **advokat** (birinchi uchrashuv, dalillar, guvohni so'roq qilish, himoya nutqi), 3–5-kunlar **sudya**: jinoyat va ma'muriy huquqbuzarlik ishlari; oila, meros, qarz va mehnat; hokimlik qarori va iqtisodiy sud. 22 ish, 5 kechqurun, uch tilda. Ko'rsatkichlar: Qonun, Xolislik, Ishonch, Muddat. Pora yoki yuqoridan kelgan bosimga ko'nish hukmni «sotish» hisoblanadi: bir marta bo'lsa, uch yulduz berilmaydi, ikki marta bo'lsa, o'yin lavozimdan ozod etish bilan tugaydi.

| Fayl (`manba/hokim/src/`) | Vazifasi |
|---|---|
| `sudya.js` | o'yin sozlamasi `C`, kamera nuqtalari `SHOT`, odamlar (`who`, `put`, `seat`, `crowd`), majlisning borishi (`session`, `look` — sudyaning ko'zi bilan, `rise`, `settle`, `allRise`, `alone` — maslahatxona, `announce` — hukmni tik turib o'qish), uchrashuv joylari `PLACE` (`d` devonxona, `y` yo'lak, `a` advokatlik byurosi, `u` uchrashuv xonasi, `t` telefon; `joy: "m"` — sud majlisi) va o'ziga xos ish turlari: `zal` (majlisgacha zaldagi besh joy), `bayon` (guvoh gapini aniq yozish), `soroq` (guvohni so'roq qilish), `nutq` (himoya nutqi to'rt qismdan), `saralash` (dalillarni qutilarga ajratish), `tartib` (jinoyat ishini ochish tartibi), `jazo` (modda, yengillashtiruvchi va og'irlashtiruvchi holatlar, jazo chegarasi), `bola` (sudyaning xonasida bola bilan suhbat), `kelishuv` (to'rt shartdan ikkala tomon rozi bo'ladigan bitim); `first()` — 3-kun ertalabki qasamyod va libos |
| `sddata.js`, `sddata2.js`, `sdhome.js` | ishlar, manbalar (`SRC`, `SRC2`), kunlar, interfeys matnlari, kechqurunlar |
| `sdnarsa.js` | ish papkasi, ochiq hukm papkasi, varaqlar, konvert, ilgichdagi sudya libosi (`robe`), telefon, shtativdagi telefon, ovoz yozish qurilmasi (`rec`), eshiklar |
| `shsud.js`, `shsdrasm.js` | sud binosi: zal (sudya kursisi 45 sm balandda, kotib stoli, taraflar stollari, guvoh minbari, 26 o'rinli skameykalar), sudyaning xonasi (maslahatxona), devonxona, yo'lak; alohida advokatlik byurosi va himoyachi bilan uchrashuv xonasi. Gerb, girih naqshi, jildlar, lavhalar, devordagi eslatmalar, «Bugungi ishlar» ekrani |

**Odamlar.** Yangi besh model: `sud`, `sudf` (sudya libosida), `yurist`, `yuristf` (kostyumda), `prok` (prokuror) — `assets/sud/`, `sud-odam.js` (`window.ShSud`). O'yinchi 1–2-kunlarda kostyumda, 3-kundan majlisda libosda: `C.heroOf(G)` va `G.robe`. Uning ustozi hamisha teskari jinsdagi sudya. Soqchi `chodam.js` dagi `uniform()` bilan `ypx` modelidan qayta bo'yalgan (belgisiz bir tusli forma).

**Umumiy dvigatelga qo'shilganlar** (`shhafta.js`, `shichyur.js`, `shbelgi.js`; boshqa o'yinlarning ishlashi o'zgarmagan): polning balandligi (`createGrid(..., { level })`, xonada `level`), bosh qahramonning kiyimi kunga qarab (`heroOf`), `looks` bir nechta fayldan (`[{ file, of }]`), modellar yuklangach bo'yash (`people.paint(data)`), belgi balandligi (`mark` ning to'rtinchi qiymati). Telefonda (820 px dan tor) ish tugmasi o'ngga surildi: joystik ustiga chiqmaydi (`ichki.css` dagi `.ik-act`).

**Qonunlar.** Hammasi lex.uz dan 2026-12-24 da o'qilgan: JK, JPK, FPK, FK, Oila kodeksi, Mehnat kodeksi, MJtK, MSIYuK, IPK, «Sudlar to'g'risida»gi O'RQ-703, «Advokatura to'g'risida»gi 349-I, «Davlat boji to'g'risida»gi O'RQ-600, «Ma'muriy tartib-taomillar to'g'risida»gi O'RQ-457, BHM. Modda raqamlari `SRC` va `SRC2` da, o'yinda har natijadan keyin «Manba» qatorida va «Yo'riqnoma» oynasida. **BHM yoki modda o'zgarsa, shu yerda yangilang.** Soddalashtirilgani: haqiqiy sudya bir xil ishlarni ko'radi, o'yinda esa har kuni boshqa sudda (bu haqda boshlash oynasida yozilgan). Zo'ravonlik va jinsiy jinoyat ishlari ataylab olinmagan. Hukm chiqargan sudya, taraflar va firmalar to'qima.

**Yorug'lik** (≈35 daqiqa, bitta yadroda): `node ichki/eksport.mjs sud /tmp/sud.bin && /tmp/yorit /tmp/sud.bin /tmp/sud.out 420 && python3 ichki/yig.py /tmp/sud.out /tmp/sud.bin assets/sud/yorug`. Xona shakli (`shsud.js`) o'zgarsa, qayta hisoblang. `yig.py` endi devor va shiftdagi mayda yorug' dog'larni ham tozalaydi (pol va stol ustidagi quyosh va soyalarga tegmaydi): boshqa xonalar qayta hisoblansa, ularga ham foydasi bor. Ko'rish: `test/pages/kl.html?xona=sud`.

**Yig'ish va sinash.** `node build-sudya.mjs` (faqat o'yin: `--faqat`), `test/pages/sd.html`, testlar `OYIN=sd` bilan (`test/umum/hafta.py`, `korinish.py`, `ekran.py`), o'z oynalari `test/sd/bot.js`. Test rejimida `window.SDG`.

## Ochiq takliflar (foydalanuvchi hali javob bermagan)

- Taksi: mashina tanlash (hozir faqat Cobalt), orqa eshiklarning ochilishi, yo'lovchilarning old o'rindiqqa ham o'tirishi.
- Bilga (1-akkaunt), Moliya vaziri o'rniga Sudya: `manba/bilga/src/data.js` dagi `GAMES` da `moliya` yozuvini `sudya` ga almashtirish (`n: "Sudya"`, `big: true`), `SOON` dan `sudya` ni olish, `FIELDS` dagi `huquq` sohasining `games` ro'yxatiga `sudya` ni qo'shish, `iqtisod` sohasidan `moliya` ni olish, `src/app/2-public.js` dagi `RANKS` da `moliya` ni almashtirish. Shungacha Bilga'dagi «Moliya vaziri» kartasi bosilganda MyNextJob bosh sahifasi ochiladi (xato chiqmaydi).
- Bilga (1-akkaunt): talaba menyusidan «Keyslar» ni olib tashlash, o'yin qahramonlari qatoriga Tadbirkorni qo'shish, ish beruvchilar sahifasidagi 3-qadamni qoldirish yoki olib tashlash.
