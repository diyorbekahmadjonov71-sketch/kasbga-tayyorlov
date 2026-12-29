# Bilga va MyNextJob

Repozitoriyda ikki qism bor:

- **Bilga** (sayt bosh sahifasi, `docs/index.html`): talabalar va hamkor firmalar uchun virtual amaliyot platformasi. Shior: «Sinovdan — tanlovga». BILGA: Believe, Identify, Learn, Grow, Achieve. Talaba ism, familiya, email, o'qish joyi, yo'nalish va kursi bilan ro'yxatdan o'tadi; unga yo'nalishi, qiziqishlari, kursi va viloyatiga qarab Bilga bilan shartnoma tuzgan firmalarning dasturlari moslik foizi bilan tavsiya qilinadi. Talaba firmani tanlab, uning dasturini bosqichma-bosqich bajaradi (tanishuv xati, firmaning real keysi, mustaqil loyiha). Hisob va tanlov topshiriqlari darhol tekshiriladi, yozma ishlarni firma mentori mezonlar bo'yicha baholab izoh yozadi. O'rtacha 60% dan yuqori natija tekshirsa bo'ladigan sertifikat beradi, firma eng yaxshilarini suhbatga taklif qiladi. Uch xil kabinet bor: talaba (kabinet, tavsiyalar, ish joyi, o'yinli profil: guvohnoma, daraja va XP, 10 ta nishon, ko'nikmalar radari, faollik xaritasi, mentorlar fikri), firma (kirish kodi bilan ro'yxat, dastur muharriri, nomzodlar, tekshiruv navbati, taklif) va administrator (firma qo'shish va kod berish, dasturlar moderatsiyasi, foydalanuvchilar, hamkorlik so'rovlari). «Sizga mos ishlar» sahifasida (menyuda emas: talaba kabinetidan ochiladi) qiziqqan sohalar bo'yicha tavsiya qilinadigan, tajribasiz yoshlar uchun real vakansiyalar (hh.uz'dan qo'lda olingan, manba havolasi bilan) va hamkor firmalarning Bilga orqali ariza beriladigan vakansiyalari bor; har biri tayyorlov dasturiga bog'lanadi. Administrator tashqi vakansiyani havolasi bilan qo'shadi, davlat xizmati vakansiyalari uchun vacancy.gov.uz portaliga havola berilgan (portal materiallarini nusxalash yozma rozilik bilan). Bosh sahifadagi «necha barobar» ko'rsatkichi faqat haqiqiy arizalardan hisoblanadi: tayyorlov dasturini tugatgan va tugatmagan nomzodlarning har biridan kamida 20 ta ariza bo'lganda chiqadi. Ochiq mashq keyslari va kasb o'yinlari ham shu yerda. GitHub Pages'dagi versiyada hisoblar foydalanuvchining o'z brauzerida saqlanadi. Dasturlar Bilga'ning o'quv firmalarida (real ish jarayonlari asosida yaratilgan, nomi shartli virtual kompaniyalar) o'tadi; menyuda yo'q `#/sinov` sahifasida talaba, mentor va administrator sinov hisoblari bor. Haqiqiy foydalanish uchun Node serverini ishga tushiring (pastda «Bilga serveri»).
- **MyNextJob** (`docs/oyinlar/`, avvalgi nomi «Kasb sinovi»): kasb o'yinlari. Bilga sahifalaridan `oyinlar/index.html#p&kasb=<kasb>` havolasi bilan to'g'ridan-to'g'ri kerakli kasb ochiladi va o'yin sarlavhasida «Platformaga qaytish» tugmasi chiqadi.

## MyNextJob

Yoshlar uchun kasb simulyatori: o'yinchi 11 ta kasb egasidan birini aylanadan chapga-o'ngga surib tanlaydi (yonida kasb haqida ma'lumot va o'yinda nimalarni o'rganishi chiqadi), real vaziyatlarda qaror qabul qiladi va natijasini darhol ko'radi.
«Tuman hokimi» kasbi — alohida 5 yillik karyera rejimi («Hokim: 5 yil»): 3D tuman, real demografik ma'lumotlar, vaqt bosimi, inqirozlar va noqonuniy buyruq bilan vijdon sinovi.

## Saytni ishga tushirish (GitHub Pages)

1. Repozitoriyning **Settings → Pages** bo'limiga kiring.
2. **Source:** «Deploy from a branch», **Branch:** `main`, **Folder:** `/docs` ni tanlang va saqlang.
3. Bir necha daqiqadan keyin sayt `https://<github-login>.github.io/<repo-nomi>/` manzilida ochiladi.

GitHub Pages'dagi sayt to'liq statik: Bilga hisoblari foydalanuvchi brauzerida saqlanadi. `docs/` papkasini istalgan hostingga ham yuklash mumkin. Talabalar va firmalar haqiqatan ro'yxatdan o'tishi uchun «Bilga serveri» bo'limiga qarang.
O'yin natijalari va Bilga hisoblari faqat foydalanuvchi brauzerida saqlanadi. Saytga necha kishi kirgani, qaysi o'yin ochilgani va oxirigacha o'ynalgani GoatCounter'da sanaladi (`mynextjob.goatcounter.com`, faqat hisob egasi ko'radi): cookie ishlatilmaydi, ism, email, javoblar va ballar yuborilmaydi.

## Hokim rejimi qanday o'ynaladi

O'yin 60 oy (2027–2031). Har oy to'rt qismdan iborat:

1. **Ertalab, kabinetda:** fuqarolar qabuli, katta masalalar, Kengash, qo'ng'iroqlar. Kuzda ko'mir va narx zaxirasi, bahorda zaxirani sotish masalalari qo'shiladi.
   - **Korrupsiya vasvasalari:** buzilgan kompyuterlar ta'miridan «ortib qolgan» 50 million, maktab ta'miri tenderidagi 10 foiz «otkat», xizmat mashinalari xaridida «sovg'a» mashina, yangi bozordan qarindosh nomiga ulush, shifoxona atrofidagi yerni «tanish»larga berish. Har birida olish, rad etish yoki agentlikka xabar berish mumkin; olingan pul keyinroq tekshiruv va blogerlar orqali ochilishi mumkin.
   - **2-o'rinbosar Baxtiyor Sobirov:** o'yin o'rtasida u tenderlarda tadbirkorlardan pul olayotgani haqida gap chiqadi. Avval jim tekshirish, e'tiborsiz qoldirish yoki ochiq so'rash; keyinroq tadbirkor dalil bilan keladi: ishdan olib prokuraturaga berish, jimgina ariza yozdirish, ogohlantirish yoki «sherik» bo'lish.
   - **Kengaytirilgan majlislar** (har yili avgustda): topshiriqlarga muddat va mas'ul belgilansa, keyingi oylarda topshiriqlar ko'proq bajariladi (ijro intizomi); raqamlarni «chiroyli» qilish esa aksincha.
   - **Katta loyihalar:** yangi dehqon bozori (investor bilan DXSH, budjet hisobidan yoki qarindosh ulushi bilan) va ko'p tarmoqli shifoxona (vazirlik bilan, xususiy klinika yoki faqat poliklinika ta'miri). Qurilgach odam ko'payadi: yo'lda mashinalar ko'payadi, tirbandlik, avtoturargoh, bekat, dorixona, shifokorlar uyi masalalari chiqadi.
   - **Ko'ngilochar joylar (tenderni hokim o'zi o'tkazadi):** lunapark (charxpalak, karusel, aylanma arg'imchoq, muzqaymoq va paxta qand do'konchalari; bahordan kuzgacha ishlaydi) va «Oybarchin» muz saroyi (yopiq muz maydoni, qishda tashqarida ochiq muz va uchayotgan odamlar). Takliflar orasidan g'olibni hokim tanlaydi: eng yaxshi taklif, «minnatdorchilik» bergan firma, viloyat tavsiya qilgan firma yoki arzon, eski uskunali taklif. Tanlovga qarab ochilish kuni, keyinroq esa avariya yoki janjalli yangiliklar keladi. Qurilgach u yerda odam gavjum bo'ladi.
   - **Mavsumiy bizneslar:** Navro'z sayli, yozgi suv parki, qishki muz maydoni, qovun sayli. **Chalg'ituvchi takliflar:** viloyatdagi «hurmatli odam»ga dacha yeri, jonli efir, forumga «tomoshabin», futbol klubi, «maxsus» kredit.
   - **Yangi yil:** har dekabrda hokimlik maydonida katta archa turadi. Hokim aholiga sovg'a masalasini hal qiladi va archa oldida yangi yil uchun va'da beradi (ko'chalar, bog'cha navbati, ishsizlik yoki ichimlik suvi). Bir yildan keyin va'da tuman ko'rsatkichlari bo'yicha tekshiriladi: bajarilsa ishonch oshadi, bajarilmasa bloger eslatadi.
2. **Kunduzi, tuman bo'ylab:** joylarga xizmat mashinasida haydovchi Hamid aka olib boradi: ro'yxatdan joy tanlanadi, u yo'l qoidasiga rioya qilib (o'ng qator, svetofor, oldingi mashinadan masofa) manzilgacha yetkazadi. Joy yonida mashina yo'l chetiga turadi, hokim va Nodira piyoda borib odam bilan gaplashadi. Yo'lda probka bo'lsa, hokim yaqin bekatgacha piyoda boradi, avtobusga chiqadi, manzilga eng yaqin bekatda tushadi va qolgan yo'lni piyoda yuradi.
   - **Uyga ketish:** har safar so'raladi: avtobusda, Hamid aka tashlab qo'ysin yoki o'zim haydab ketaman. Faqat shu payt hokim rulga o'tiradi (klaviaturada ← → rul, ↑ gaz, ↓ tormoz va orqaga; telefonda ekrandagi tugmalar). O'zi haydasa, yo'lda vaqt sekinroq o'tadi. Avariya bo'lsa, mashina Hamid akaga qoladi, hokim avtobusda uyiga ketadi.
   - **Hokimning uyi:** avval Mustaqillik mahallasidagi besh qavatli uyda (12-uy) kvartirada yashaydi. Jamg'arma ko'paygach, turmush o'rtog'i avval kvartirani remont qilishni, keyin Navbahordagi hovlini taklif qiladi: kvartirani sotib, ipoteka bilan (20 yil, yillik ~18%, oyiga ~4,2 mln) yoki tadbirkorning «arzon» taklifi bilan (pora xavfi). Uy ichi ham shunga qarab o'zgaradi, ipoteka oylik hisobda ko'rinadi.
   - **Avtobus yo'lagi:** asosiy yo'llarning har tomonida oddiy qator va chetida alohida qizil avtobus yo'lagi («AVTOBUS» yozuvi) bor. Shahar avtobuslari shu yo'lakda qatnaydi, har bekatda to'xtaydi: bekatda kutayotgan odamlar chiqadi, yo'lovchilar tushib, yo'lak bo'ylab ketadi. Probkada ham avtobus o'z yo'lagidan o'tib ketadi.
   - Asosiy yo'llar o'rtasida beton to'siq bor. Orqaga faqat chorrahada yoki «Qayrilish» belgisi bor joyda burilish mumkin. Mahalla ko'chalari torroq, kirishida ikki chetida mahalla nomi yozilgan lavha turadi.
   - **Do'konlar va uylar.** Markazdagi va katta yo'l bo'yidagi binolarning birinchi qavatida do'konlar: vitrina, soyabon va yozuv (DORIXONA yashil xoch bilan, SUPERMARKET, NON, KAFE, MEVA-SABZAVOT, KIYIM, TELEFONLAR, BANK). Mahalla uylari ikki uslubda: nemischa (oq suvoq, qora yog'och to'sinlar, qizil cherepitsa tom, derazalar va panjurlar) va yaponcha (qora yog'och, qog'oz derazalar, past kulrang tom, ayvon). Chekka qishloqlarda kichik nemischa kottejlar, yog'och panjara, poliz va omborcha.
   - **Shahar markazdan chekkaga qarab o'zgaradi.** Markazda va katta yo'l bo'yida 12–18 qavatli turar-joy va oynali biznes minoralari, markazga yaqin mahallalarda 5–12 qavatli uylar (markazga qanchalik yaqin bo'lsa, shunchalik baland). Atrofida ikki qavatli hovlilar. Chekka mahallalar oddiy qishloq: bir qavatli paxsa uylar, tuproq tomlar, hovlida g'aram yoki og'il, tuproq ko'chalar. Kechasi ko'p qavatli uylarning derazalarida chiroq yonadi.
   - Markaz yonida, bog' va kanal orasida Toshkent teleminorasiga o'xshash **Bog'iston teleminorasi** turadi: uch egik oyoq, ingichka po'lat ustun, ko'k oynali kuzatuv maydonchasi, qizil-oq antenna va kechasi miltillovchi qizil chiroqlar. U tumanning deyarli hamma joyidan ko'rinadi.
   - Tuman kengaydi: 16 mahalla (Navbahor, Sho'rko'l, Oqsoy, Bog'ishamol, Mustaqillik, Chinor, Guliston, Do'stlik, Yangiobod, Ko'kterak, Yangihayot, Olmazor, Qorasuv, Tinchlik, Paxtakor, Bunyodkor), har birida ko'chalar va uylar; mahallaga kirganda uning nomi chiqadi.
   - **Mashinalar:** hokimning xizmat mashinasi qora Chevrolet Malibu. Shahar chekkasida asosan Jiguli, Damas, Labo (ba'zan qovun ortilgan), Nexia, Matiz va yuk mashinalari yuradi, markazda esa Gentra, Cobalt, Malibu, Tracker va sariq taksilar. Har mashina o'z hududida qatnaydi. Shahar avtobuslari hozirgilarga o'xshaydi: past polli, uzun oynali, uch eshikli, tomida konditsioner, oldida to'q sariq yo'nalish raqami; oq-yashil oddiy va oq-ko'k elektrobuslar.
   - **Maktab avtobusi:** 2027-yil sentyabrida maktab direktori va ota-onalar taklif bilan keladi. Budjetdan yangi avtobus olish, xususiy tashuvchi bilan tender, qarindoshning eski avtobuslari (keyin buzilib, janjal chiqadi) yoki rad etish mumkin. Qabul qilinsa, ko'chalarda sariq «MAKTAB AVTOBUSI»lar qatnaydi.
   - **Yo'l harakati:** mashinalar bir-biriga tegmaydi: oldidagi mashina, avtobus yoki piyodaga yaqinlashganda to'xtaydi, chorrahaga faqat boshqa yo'nalishdan hech kim o'tmayotganda kiradi, burilishda o'z qatoridan silliq buriladi. Avtobus yon tomonga sirpanmaydi: burilish va qayrilishda yoy bo'ylab yuradi, avtobus yo'lagida turgan mashinani chap qatordan aylanib o'tadi. Piyodalar faqat zebradan va faqat mashinalarga qizil chiroq yonib, o'tib olishga vaqt yetganda o'tadi.
   - **Hokimning uyi oldida avtoturargoh:** 12-uy oldida chiziqlangan joylar, turgan mashinalar va «P» belgisi; mashina uyga kelganda shu yerga kirib turadi.
   - **Bekatlar:** har bekatda tomi, oynali devori, o'rindig'i, jadval taxtasi, «A» belgisi va axlat qutisi bor pavilon. Kutayotganlarning ikkitasi o'rindiqda o'tiradi, qolganlari tom ostida turadi. Avtobus kelganda chiqishadi, tushganlar yo'lak bo'ylab ketadi.
   - Hokim avtobusdan manzilga eng yaqin, joy bilan bir tomondagi bekatda tushadi: yo'lak bo'ylab joyning ro'parasigacha yuradi va to'g'ri o'sha yerga kiradi, mahalla ko'chalarini aylanib o'tirmaydi. Bu payt Hamid aka mashinani olib ketadi.
   - **Yomg'irda** hokim va Nodira soyabon ostida yuradi, odamlarning ko'pchiligi ham soyabonli.
   - Chorrahalarda yo'l ustiga osilgan, yonib turadigan svetoforlar, to'xtash chizig'i va piyodalar o'tish joyi bor. Svetoforga yaqinlashganda ekranda uning rangi va qolgan soniyalar chiqadi. Qizil chiroqda o'tilsa, kamera jarimasi keladi: 3 BHM, ya'ni 1 million 320 ming so'm hamyondan yechiladi (BHM 2026-yil 1-sentyabrdan 440 ming so'm). Uchinchi marta bloger videosi chiqadi.
   - Urilish seziladi: ekran silkinadi, qizil chaqnaydi, ovoz chiqadi, telefon titraydi. Mashinaga tez urilsa, avariya: zararni o'zi to'laydimi yoki «kelishadimi», hokim tanlaydi. Piyodalar zebradan va ba'zan yo'lning o'rtasidan o'tadi; piyodani urib yuborish og'ir oqibatli: tez yordam, tekshiruv, intizomiy ball yoki yashirishga urinish va video tarqalishi.
   - Yo'lda tirbandlik bo'lishi mumkin (ayniqsa shoshilinch ishga ketayotganda): kunduzgi yo'l ta'miri, buzuq svetofor, bozor oldidagi ikki qator mashina, to'y korteji, avariya, maktab oldidagi mashinalar. Hokim sababiga yechim beradi, keyin tanlaydi: avtobusga o'tib avtobus yo'lagidan borish, piyoda borish, ortga qaytib aylanma yo'ldan borish yoki kutish. Avtobus yoki piyoda borilsa, haydovchi mashinani keyin olib keladi.
   - Tumanda 300 dan ortiq turli muammo bor, har biri faslga bog'liq va bir marta uchraydi: gaz bosimi past, grafik bo'yicha svet o'chishi, hovlidagi maktab hojatxonasi, buzuq UZI apparati, xato ma'lumot bilan to'xtatilgan nafaqa, mahalla raisining «ro'yxat uchun» pul so'rashi, kovlab tashlangan yo'l, ishlamaydigan bankomatlar va boshqalar.
   - **Ob-havo** oyga qarab o'zgaradi: qishda qor (yer, tomlar, yo'llar oqaradi), bahor va kuzda yomg'ir (yo'llar ho'l va yaltiroq, ko'lmaklarda tomchilar, ba'zan chaqmoq), tuman, bulutli kunlar. Qorda va yomg'irda mashina sekinroq tormoz beradi, Hamid aka ham ehtiyot bo'lib sekinroq haydaydi. Joriy ob-havo yuqorida oy nomi yonida yoziladi.
   - Soat 18:00 da tanlov: uyga ketish yoki ishni davom ettirish. Uyga 20:00 dan keyin kelsa, oila norozi bo'ladi va dasturxonga birga o'tirmaydi. Har kuni 2–3 ta **majburiy ish** bo'ladi: ba'zan katta favqulodda holat (quvur yorilishi, bo'ron, yong'in, bola yo'qolishi, sel), qolganlari mahallalardan (transformator yonishi, kanalizatsiya toshishi, yiqilgan daraxt va uzilgan sim, bog'chada isitish yo'qligi, suv kelmasligi, liftda qolganlar, maktabda zaharlanish, yo'l o'pirilishi, gaz hidi, qopqog'i yo'q quduq). Ular tugamaguncha uyga ketib bo'lmaydi. **Nazorat:** hokim mas'ul tashkilotga bergan topshiriqlar (joyida, qabulda va shoshilinch ishlarda) bir oydan keyin ro'yxatda «nazorat» belgisi bilan chiqadi, kuniga 3 tagacha. Hokim joyiga borib tekshiradi: bajarilgan bo'lsa, rahmat va e'lon; bajarilmagan bo'lsa, mas'ulga jarima (ish uning hisobidan), kechirish (ikki hafta muddat, keyin yana tekshiriladi; ikkinchi marta kechirilsa, ishonch ko'proq tushadi) yoki hokimlik o'zi bajarib, xarajatni keyin undirish. Pandus, chiqindi, poliklinika navbati, noqonuniy qurilish va boshqa muddatli ishlarda ham jarima bilan birga kechirish varianti bor.
   - **Natija darhol ko'rinmaydi.** Fuqaro qabulida yoki joyida berilgan topshiriqning foydasi oy oxiridagi «Topshiriqlar natijasi» oynasida ma'lum bo'ladi: ba'zilari bajariladi, ba'zilarini ijrochilar bajarmaydi va aholi yana norozi bo'ladi. Pul va halollik esa darhol o'zgaradi. Arzchi qaror aytilgach darhol kabinetdan chiqib ketadi.
3. **Kechqurun, uyda** (soat 20:00 dan keyin kelsa, oila norozi, dasturxon atrofida hech kim yo'q; faqat birinchi kuni hokim qanchalik kech kelmasin, butun oila dasturxon atrofida kutib oladi):
   - **Charchoq yig'iladi.** Har kech qolgan oqshom «ish og'irligi»ni oshiradi (21:00 dan keyin kelsa ko'proq), vaqtida kelgan oqshom ozroq kamaytiradi. U qancha yuqori bo'lsa, oila baxti har safar shuncha tez tushadi va turmush o'rtog'i shuncha qattiq gapiradi. Uchta bosqich bor: avval sovigan osh, o'tkazib yuborilgan bog'cha konserti yoki olimpiada diplomi, o'n bitta javobsiz qo'ng'iroq; keyin baland ovozdagi janjal, unutilgan tug'ilgan kun, ota-onalar majlisi, haftalab jimlik, onaning gapi; oxirida «yo ish, yo oila» ultimatumi, bolalar bilan onasinikiga ketib qolish, eshik ortida qo'rqib yotgan kenja qiz. Oxirgi kechalar qaytarilmaydi. Ko'p kech qolgandan keyin vaqtida kelsa ham uyda sovuqlik bir muddat qoladi.
   - **Hokim ketmasa, hech kim ketmaydi.** Kech qolgan kunlari Nodira (qizini bog'chadan qo'shnisi olib ketyapti), haydovchi Hamid aka (nevarasining tug'ilgan kuni, «yo ish, yo uy») yoki bosh mutaxassis Jahongir (binoda qirqta xodim «hokim ketmadi» deb o'tiribdi) gapiradi. Hammani 18:30 da qo'yib yuborish, ikkinchi haydovchi yoki yordamchi olish (har oylik xarajat), yoki «chidash kerak» deyish mumkin: oxirgisi xodimlarning ketishi, ijro intizomining tushishi va Telegramdagi shov-shuv bilan tugaydi. turmush o'rtog'i, to'rt farzand (Bekzod, Sevara, Jasur, Mohinur) va onasi. Kontrakt to'lovlari, repetitor, telefon so'rash, ta'til, onaning operatsiyasi, o'g'ilning to'yi; ziyofatlarda ichkilik va sigaret taklifi; «Silk Profit» piramidasi, bukmeker ilovasi, kreditga mashina; oylik yetmaganda «budjetdan vaqtincha olish» vasvasasi.
4. **Oy yakuni:** shaxsiy hisob-kitob (maosh, xarajat, odatlar, jamg'arma va qarz) va tuman budjeti (soliq rejasi va haqiqiy tushum, ko'mir, ombor). Pul yetmasa, tanlov: jamg'arma, kredit, qarindosh yoki budjet puli.
   - **Budjet har oy o'z-o'zidan eriydi.** Hokim hech narsa qilmasa ham har oy majburiy xarajatlar yechiladi: maktab, bog'cha va poliklinikalarning kommunal to'lovi (qishda ikki baravar), oshxonalar, yo'llarni saqlash va qor tozalash, obodonlashtirish va ko'cha yoritish, viloyat topshirig'idagi bayram tadbirlari, har yili 6 foizga qimmatlashadi. Bundan tashqari, taxminan har uchinchi oy kutilmagan avariya: quvur yorilishi, transformator kuyishi, maktab tomining oqishi. Yiliga taxminan 15–19 mlrd majburiy xarajat: yil boshida budjet kelganda qancha «bo'sh» pul qolishi ko'rsatiladi, oylik hisobotda esa har bir modda va «shu sur'atda budjet yana necha oyga yetadi» chiqadi.
   - **Budjet tugayapti.** Qoldiq 3 mlrd dan tushsa, moliya bo'limi boshlig'i Ilhom Karimov keladi: viloyatdan transfert (har safar kamroq va viloyat ishonchi kamayadi), bankdan 5 mlrd kredit (bir yil har oy 0,47 mlrd qaytariladi), 4 oy tejash (ko'chalar qorong'i, chuqurlar navbatda), bo'sh bino va yerlarni auksionga qo'yish yoki o'qituvchi va shifokorlar oyligini kechiktirish (himoyalangan xarajat: prokuratura, yangiliklar, ishonch keskin tushadi). Tasodifiy qarorlar bilan o'ynalganda budjet odatda ikkinchi yilning o'rtasida tugay boshlaydi.

Yuqoridagi **Hamyon** tugmasi shaxsiy pulni boshqaradi (omonat, oltin, dollar, aksiya, do'stning biznesi, qarz, bukmeker). **Budjet** tugmasi tuman iqtisodini: soliq nazorati darajasi va 3 oylik prognoz, qish ko'miri va ob-havo prognozi, kartoshka-piyoz zaxirasi, ichki bozorga yoki eksportga sotish.

**Intizom.** Soliq rejasi bajarilmasa, maktablarda ko'mir tugasa, viloyat topshiriqlari bajarilmasa yoki budjet kamomadga tushsa, ogohlantirish bali yoziladi. Uchta balldan keyin birinchi marta hayfsan, ikkinchi marta maoshning 30 foizi miqdorida jarima, uchinchi marta lavozimdan ozod etish va o'yinni qaytadan boshlash. Budjet pulini olish yoki pora tekshiruvda ochilsa, o'yin jinoyat ishi bilan tugaydi.

Raqamlar haqida: maosh, narxlar va foizlar o'yin uchun taxminiy; qonuniy mexanizmlar real (tuman Kengashining yer solig'iga 0,7–3,0 koeffitsiyent qo'llashi, davlat xizmatchisiga intizomiy jazolar, qimor faqat litsenziya asosida). Manbalar «Bilasizmi?» kartalarida.

## Vazir rejimi: «Vazir: 5 yil» (saytdan olingan)

Bu o'yin 2026-yil 24-dekabrda foydalanuvchi qarori bilan ro'yxatdan olindi, o'rnida «Sudya» (quyida). Manbasi repoda qolgan, shuning uchun tavsifi ham turibdi. Siz Iqtisodiyot va moliya vazirisiz (erkak yoki ayol), o'yin 60 oy (2027–2031). Boshlang'ich raqamlar 2027-yil Davlat budjeti loyihasi va budjetnomasidan: daromad 416 trln, xarajat 464,7 trln so'm, YaIM 2 802 trln, umumiy fiskal taqchillik YaIMning 3 foizi, yangi qarz uchun yagona limit 85 trln, qarz foizlari 28,5 trln.

**Vazirlik binosi.** Vazir asosan vazirlik ichida ishlaydi. Bitta qavat yuqoridan ko'rinadi (old devorlari kesilgan, xonalar shisha to'siqli): lift holli, vazir qabulxonasi va kabinet eshigi, kollegiya zali (oval stol, ekran, bayroqlar), Davlat budjeti siyosati departamenti, Davlat qarzi departamenti (kotirovkalar ekrani), G'aznachilik (to'lovlar navbati ekrani), Soliq-budjet siyosati va makroprognoz departamenti, Davlat xaridlari va ichki audit, «Ochiq budjet» markazi. Derazadan Toshkent ko'rinadi: Tashkent City minoralari va teleminora. Xodimlar kompyuterda ishlaydi, koridorda papka ko'tarib yurishadi. Devordagi ekranlar o'yindagi raqamlarni ko'rsatadi: g'azna qoldig'i, qarz/YaIM, kurs, Evrobond foizi, budjet loyihasining tayyorligi.

**Birinchi kun.** Vazirga kelishi bilanoq muammo aytilmaydi. Avval lift holida yordamchi Dilfuza va haydovchi Rashid aka kutib oladi, keyin vazir yo'lak bo'ylab kabinetiga o'tadi va joylashadi (mebelni almashtirish yoki budjet pulini tejash). Kollegiya zalida jamoa bilan tanishadi: har bir o'rinbosar va departament boshlig'i o'zini va ishini tanishtiradi, vazir birinchi nutqini tanlaydi. Kunduzi vazirlik bo'ylab yurish ham tanishuv: departamentlar ustida ko'k «i» belgisi, vazir uchtasiga kiradi (G'aznachilik, Davlat qarzi, Budjet, Soliq siyosati, Davlat xaridlari, «Ochiq budjet») va har biri ishi qanday yurishini ko'rsatadi, jarima va muammo yo'q. Birinchi oyning boshida raqamlar ko'rsatilmaydi. Kechqurun birinchi kuni qanchalik kech qaytmasin, oila dasturxon atrofida kutib oladi, AQShdagi o'g'il planshet orqali qo'shiladi. Budjet raqamlari, qarz limiti, g'azna va viloyatlarga safarlar haqidagi brifing fevral boshida bo'ladi, muammolar ham shundan keyin boshlanadi.

**Oila, hovli va maosh.** Vazir hashamatli hovlida yashaydi: marmar pol, bog' va yoritilgan basseynga qaragan katta shisha devor, ustunlar, billur qandil, kamin va oltin ramkali rasm. Maosh oyiga 85 mln so'm (dekabrda yillik mukofot). Lekin xarajat ham katta: hovli (kommunal, qorovul, bog'bon, yordamchi), Sevara xalqaro maktabda, Jasur va Mohinur xususiy maktabda, to'ng'ich o'g'il Bekzod AQShda (Boston) o'qiydi: oyiga yashash puli va avgust hamda yanvarda semestr to'lovi (dollarda, so'm kursiga qarab qimmatlashadi). Hech narsa o'zgarmasa, oila jamg'armasi taxminan ikki yilda tugaydi. Bekzod dasturxonda yo'q: u gapirganda stol ustidagi planshetda video qo'ng'iroq bo'ladi. Oilaviy voqealar: maktab to'lovi oshadi, semestr hisobi (grant so'rash, kampusda ishlash, arzonroq universitet), Bekzodning tungi qo'ng'irog'i (sog'inch, qaytish), telegram kanalda «vazir o'g'lini qanday o'qitadi?» posti (deklaratsiyani ochiq e'lon qilish), Sevaraning Londonga qabul qilinishi, boy sinfdoshlar va «bepul» lager, hovli xarajati (ijaraga berish, sotish), Bekzodning bitiruvi, pul yetmay qolsa: kredit, xarajatni qisqartirish, mashina va oltinni sotish yoki tadbirkorning «yordami» (pora xavfi). Oy yakuni hisobotida «Oila hamyoni» bo'limi bor.

**Bir oy:**
1. **Ertalab, kabinetda:** shu oyning masalalari. Budjet tsikli har yili takrorlanadi: yanvarda kollegiya (o'tgan yil yakunlari), aprelda xalqaro qarz olish oynasi (dollar yoki so'mdagi obligatsiya), iyunda fiskal strategiya, iyulda vazirliklarning budjet so'rovlari, avgustda rahbariyat bilan parametrlar, sentyabrda Ta'lim va Sog'liqni saqlash vazirlari bilan muzokara, 15-oktyabr muddati (Budjet kodeksi 97-modda), noyabrda Oliy Majlis Budjet qo'mitasi, dekabrda yil oxiri «ko'chkisi». Har yili yangi muammolar ham bor: dori yetishmasligi, QQS qaytmasligi va soxta QQS sxemalari, XVF va energiya tariflari, davlat korxonasiga kafolat, Bog'iston tumani hokimining ko'mir uchun qo'ng'irog'i (hokim rejimi bilan bog'lanish), oltin narxi, Hisob palatasining xaridlar auditi, pensiya indeksatsiyasi, pul o'tkazmalari inqirozi, so'm kursi, DXSH shifoxona, xususiylashtirish (va undagi «minnatdorchilik»), fiskal shaffoflik, o'qituvchi maoshi, pudratchining konverti, qarindosh, zilzila, reyting agentligi, soliq amnistiyasi, QQS stavkasi, viloyatda maosh kechikishi, saylov oldidan xarajatlar bosimi, investitsion daraja (BBB-) imkoniyati.
2. **Kunduzi, vazirlik bo'ylab:** hal qilinmagan masalasi bor departamentlar ustida sariq «!» chiqadi. Vazir yo'lak bo'ylab o'zi yurib boradi va departament boshlig'i bilan gaplashadi. Bir kunda ikkita tashrif: qolgani keyingi oyga qoladi. Vazir yurganda orqasidan to'rt yordamchi yuradi: yordamchi Dilfuza, maslahatchi, matbuot kotibi va protokol xodimi (ikkitasining qo'lida papka).
   - **Muhokama:** kabinetga yoki xonaga shu masalada gapiradigan hamma birga kiradi va oxirida birga chiqadi (kabinetda 3 ta stul va 2 ta tik turadigan joy).
   - **Viloyatlarga safar:** yiliga uch marta (mart, may, avgust) vazir yordamchilari bilan viloyatga uchadi. O'zbekiston xaritasi ustida samolyot Toshkentdan viloyat markaziga uchadi. Keyin haqiqiy o'lchamdagi aeroport: 2 km uzunlikdagi uchish-qo'nish yo'lagi (belgilar, chiroqlar, PAPI), terminal, dispetcherlik minorasi va milliy rangdagi samolyot (37 m, qanotlar ostida dvigatellar, shassi). Samolyot hayotdagidek qo'nadi: 3 gradusli glissada, yerga yaqinlashganda burnini ko'taradi, avval asosiy g'ildiraklar tegadi, keyin burun tushadi, tormozlanadi; perronga keladi, trap mashinasi eshikka yaqinlashadi, eshik ochiladi va vazir yordamchilari bilan trapdan tushadi, kortej kutib turadi. Uchishda ham: yugurish, burun ko'tarilishi, yerdan uzilish va shassi yig'iladi. Shundan keyin vazir mashinadan tushib muammo joyiga yuradi (kon, shifoxona, maktab, kanal, bozor, qurilish, zavod, mahalla; har viloyatning manzarasi: cho'l, dala, tog', gumbaz yoki minora). U yerda viloyat hokimi va mahalliy odamlar muammoni aytadi, vazir qaror qiladi, keyin samolyot Toshkentga qaytadi. 13 ta safar: Navoiy (kon dividendi), Sirdaryo (tibbiy sug'urta), Farg'ona (tashabbusli budjet), Qoraqalpog'iston (ichimlik suvi), Samarqand (mehmonxonalar imtiyozi), Surxondaryo (chegara savdosi), Namangan (maktab o'rinlari), Jizzax (erkin zona imtiyozlari), Xorazm (sug'orish), Qashqadaryo (mahalliy budjet), Andijon (zavodga kafolat), Buxoro (issiqlik tarmoqlari), Toshkent viloyati (ekologiya). Safar kuni vazirlik bo'ylab yurish va 18:30 tanlovi bo'lmaydi, vazir uyga kech qaytadi. Animatsiyani «O'tkazib yuborish» tugmasi bilan tezlatish mumkin.
3. **Soat 18:30:** uyga ketish, 21:00 gacha yoki tun yarmigacha ishlash. Budjet mavsumida kechki ish loyiha tayyorligini oshiradi, lekin vazir ketmaguncha xodimlar ham ketmaydi (yordamchi, haydovchi, bosh mutaxassis sahnalari) va uyda oila norozi bo'ladi: ish og'irligi oshgan sari janjal kuchayadi.
4. **Oy yakuni:** g'aznadan o'tgan pul (tushum, xarajatlar, qarz foizlari, qarzni qaytarish, yangi qarz), g'azna qoldig'i, yil bo'yi taqchillik prognozi, qarz/YaIM, inflyatsiya, reyting. G'aznada pul tugasa, kassa uzilishi: shoshilinch auksion, parlamentdan limitni oshirish, to'lovlarni kechiktirish yoki xarajatlarni muzlatish. Reyting o'zgarsa, yangilik keladi. Yil oxirida budjet ijrosi va Hisob palatasi xulosasi.

Har bir qaror doimiy majburiyat bo'lishi mumkin (masalan, o'qituvchilar maoshi har oy 0,58 trln qo'shadi), shuning uchun budjet asta-sekin torayadi. Hech narsa qilinmasa ham qarz foizlari va qarzni qaytarish har yili o'sadi: passiv o'yinda g'azna besh yilda o'rtacha 6–7 marta bo'shaydi. Yakunlar: Bosh vazir o'rinbosari, ishonchli vazir, xalq vaziri, fiskal inqiroz, iste'fo yoki jinoyat ishi. «Iqtisodiyot» tugmasi barcha ko'rsatkichlarni, «Daftar» esa manbali «Bilasizmi?» kartalarini va qarorlar tarixini ko'rsatadi.

## Taksi haydovchisi rejimi: «5 kunlik ish haftasi»

Kasblar ro'yxatida «Taksi haydovchisi» kartasi bosilganda 3D rejim ochiladi (`docs/oyinlar/taksi.js` va YPX bilan umumiy shahar fayllari `docs/oyinlar/shahar-*.js`; manbasi `manba/hokim/src/taksi.js`, `taksidata.js`, `shtaksi.js` va shahar `sh*.js`; yig'ish: `node build-taksi.mjs`). O'yin uch tilda, til boshlash oynasida tanlanadi.

Voqealar YPX o'yinidagi Toshkent markazida bo'ladi: xarita OpenStreetMap'dan (© OpenStreetMap contributors), ko'cha nomlari haqiqiy, grafika va odamlar YPX bilan bir xil. Mashina oq Chevrolet Cobalt, tomida «TAXI» chirog'i (mashina bo'sh bo'lsa yonadi). O'yinchi erkak yoki ayol haydovchini tanlaydi. Har kuni smena boshida haydovchi Amir Temur xiyoboni metro bekati yonidagi trotuardan mashinasigacha piyoda boradi, eshikni ochib rulga o'tiradi. Mashinani tashqaridan yoki kabinadan haydash mumkin («Kamera» tugmasi).

Telefonga ikki xil buyurtma keladi: yo'lovchi tashish (yo'lovchi trotuardan kelib orqa o'rindiqqa o'tiradi) va taom yetkazish (haydovchi mashinadan tushib oshxonaga kiradi, sumkani olib chiqadi va manzilda mijozga o'zi topshiradi). Manzillar haqiqiy ko'chalar, metro bekatlari, shifoxona, maktab va bog'chalar; buyurtmachilar to'qima. Ba'zi yo'lovchilar bilan suhbat bo'ladi: shoshayotgan yo'lovchi, qizil chiroqdan o'tishga pul taklif qilgan yo'lovchi, sumkalari og'ir keksa yo'lovchi, mashinada chekmoqchi bo'lgan yo'lovchi, unutilgan telefon. Javoblar Reyting va Halollikka ta'sir qiladi.

Yoqilg'i: xaritadagi beshta shoxobchaning joyi OpenStreetMap'dan, ikkitasi o'yinda metan shoxobchasi deb olingan (taxminiy). Benzinni haydovchi o'zi quyadi; metanda navbat bor, quyishda hamma mashinadan tushadi, ballonni xodim to'ldiradi, yo'lovchi bilan navbat kutilmaydi. Mashina avval metanni, keyin benzinni sarflaydi. Svetoforli chorrahalardagi kameralar qizil chiroq, tezlik, kamar, rulda telefon, zebrada piyodaga yo'l bermaslik va qarama-qarshi bo'lakka chiqishni qayd etadi.

Raqamlar haqiqiy va manbasi o'yin ichidagi «Qoidalar» oynasida keltirilgan:
- BHM 440 000 so'm (2026-yil 1-sentabrdan); jarimalar kursiv.media jadvali bo'yicha: kamar 220 000, telefon 1 320 000, tezlik 440 000 / 2 200 000 / 3 960 000, qizil chiroq 880 000, qarama-qarshi bo'lak 4 400 000 so'm; piyodaga yo'l bermaslik 0,5 BHM; 15 kun ichida to'lansa 50% chegirma.
- Toshkentdagi «Start» tarifi: 4 600 so'm + 1 050 so'm/km + 500 so'm/daqiqa (20.10.2026); servis komissiyasi 14,6% (o'yinda 15%).
- AI-92 Toshkentda 12 300 – 14 800 so'm (14.12.2026), metan 5 700 – 5 800 so'm (2026-yil 1-iyundan).

Yoqilg'i sarfi, metan ballonining hajmi va har bir shoxobchaning narxi o'yin uchun taxminiy. Kun oxirida hisobot: yo'l haqi, komissiya, shu kuni sarflangan yoqilg'i (bakda qolgani ertangi kunga o'tadi), jarimalar, choychaqa va kunlik reja. Besh kundan keyin haftalik natija va yulduzlar.

**Musiqa.** YPX rejimidagi kabi: «Musiqa» tugmasi YouTube havolasidagi playlist yoki qo'shiqni panelda qo'yadi (`src/musiqa.js`, ikkala o'yinda umumiy).

## YPX xodimi rejimi: «5 kunlik smena»

Kasblar ro'yxatida «YPX xodimi» kartasi bosilganda ochiladi (`docs/oyinlar/ypx.js` va shahar fayllari `docs/oyinlar/shahar-*.js`; manbasi `manba/hokim/src/ypx.js`, `ypxdata.js`, `ypxdata2.js`, `ypxhome.js` va `sh*.js`; yig'ish: `node build-ypx.mjs`). O'yin uch tilda, til boshlash oynasida tanlanadi.

Voqealar Toshkent markazining haqiqiy ko'chalarida bo'ladi: xarita OpenStreetMap'dan (© OpenStreetMap contributors, ODbL), markaz taxminan 5,3 × 5,4 km va undan Bunyodkor shoh ko'chasi bo'ylab Milliy stadiongacha, ko'cha nomlari haqiqiy. Taniqli joylar (Humo Arena, Paxtakor va Bunyodkor stadionlari, Vestminster universiteti, «O'zbekiston» mehmonxonasi, Amir Temur xiyoboni, Temuriylar muzeyi, Navoiy teatri, Minor masjidi, Chorsu, teleminora, Tashkent City va boshqalar) haqiqiysiga qarab batafsil ishlangan; boshqa binolarning ko'rinishi va chiroqlar taxminiy, odamlar, vaziyatlar va YPX posti to'qima. Inspektor har kuni postdan chiqib patrul mashinasiga o'tiradi, chaqiruvlar ratsiyaga shaharning turli joylaridan keladi (Chorsu, Bodomzor, Mustaqillik maydoni, teleminora atrofi va boshqalar), navigator o'sha yerga olib boradi: qoidabuzarni to'xtatish va suhbat, qochgan haydovchini quvish, maktab oldida bolalarni o'tkazish, YTH joyi, buzuq svetoforda harakatni tartibga solish, tez yordam mashinasini kuzatib borish, pora taklifi. Qarorlar Ishonch, Xavfsizlik, Qonuniylik va Halollik ko'rsatkichlariga ta'sir qiladi; kun oxirida hisobot, hafta oxirida yulduzlar. Uch haftalik reja bor: har hafta 18 ta, jami 54 ta har xil vaziyat; to'rtinchi haftada birinchisi qaytadi.

Mashinani tashqaridan yoki kabinadan haydash mumkin («Kamera» tugmasi). Ish kuni tugagach inspektor uyiga, oilasi yoniga qaytadi.

**Musiqa.** Yuqoridagi «Musiqa» tugmasi (klaviaturada M, telefonda ♪) panel ochadi: o'yinchi qo'shiq yoki ijrochi nomini yozib qidiradi (yoki YouTube havolasini qo'yadi), topilganini darhol qo'yadi yoki navbatga qo'shadi; qo'shiq tugasa, navbatdagisi boshlanadi. Chalayotganda pleyer 200×200 gacha kichrayadi (YouTube ruxsat bergan eng kichik o'lcham), kabinadan qaralganda markaziy ekran ustida turadi. Panel yopilsa, musiqa to'xtaydi (YouTube qoidasi: pleyer ko'rinib turishi kerak). Qidiruv uchun `manba/hokim/musiqa-kalit.json` ga YouTube Data API kaliti qo'yiladi. Tashqi pleyerga ruxsat bermaydigan sahifada, masalan Claude artefaktida, pleyer o'rniga YouTube'dagi qidiruv va «YouTube'da ochish» havolalari chiqadi.

Jarimalar BHM 440 000 so'm bo'yicha, moddasi bilan (`ypxdata.js`); manbalar va sanalari fayl boshida va o'yindagi «Qoidalar» oynasida.

## Shifokor rejimi: «5 kunlik ish haftasi»

Kasblar ro'yxatida «Shifokor» kartasi bosilganda 3D rejim ochiladi (`docs/oyinlar/shifokor.js` va `shifokor-xona.js`, `shifokor-mahalla.js`, `shifokor-odam.js`; odamlar va uy uchun YPX bilan umumiy `shahar-odam.js`, `shahar-uy.js`; manbasi `manba/hokim/src/shif*.js`; yig'ish: `node build-shifokor.mjs`). O'yin uch tilda, til boshlash oynasida tanlanadi. Shifokor erkak yoki ayol.

O'yinchi Toshkentdagi oilaviy poliklinikada ishlaydi: yo'lak, qabul xonasi, muolaja xonasi. Besh kunda 20 ta vaziyat bor: navbatdan eng og'irini tanlash (triaj), bemorlar qabuli, tibbiy hujjatni tekshirish, dori firmasi vakili, korxona rahbarining «kasalligini ayting» degan so'rovi, sog'lom odamga kasallik varaqasi, uyga ikki chaqiruv (insult va is gazi; mahalla uyi), allergik shok va yurak to'xtashi. Qabulda bemor bilan gaplashiladi, ko'rik asboblarini o'yinchi o'zi ishlatadi: qon bosimini tinglab o'lchaydi, o'pkani olti nuqtadan eshitadi, EKG tasmasini taqqoslaydi, yurak massajini bir maromda bosadi. Har javobdan keyin natija, izoh va manba ko'rsatiladi.

Qarorlar bemorlar sog'lig'i, ishonch, qoidalar va quvvatga ta'sir qiladi. Kun oxirida hisobot, kechqurun uyda oila bilan suhbat, hafta oxirida yulduzlar. Pul olgan shifokor ishdan chetlatiladi (birinchi marta ogohlantirish).

Bemorlar, poliklinika va natijalar to'qima, o'yin tibbiy maslahat emas (boshlash va yakun oynalarida yozilgan). Raqamlar manbasi va sanasi bilan o'yindagi «Qo'llanma» oynasida, manbada `shifdata.js` dagi `SRC` da: JSST, Yevropa kardiologiya jamiyati, Yevropa reanimatsiya kengashi, Resuscitation Council UK, Yevropa insult tashkiloti, 265-I-son qonunning 45-moddasi, Gazeta.uz, Yuz.uz va Kun.uz xabarlari.

## O'qituvchi rejimi: «5 kunlik ish haftasi»

Kasblar ro'yxatida «O'qituvchi» kartasi bosilganda 3D rejim ochiladi (`docs/oyinlar/oqituvchi.js` va `oqituvchi-xona.js`, `oqituvchi-hovli.js`, `oqituvchi-odam.js`, `kasb-odam.js`; odamlar va uy uchun YPX bilan umumiy `shahar-odam.js`, `shahar-uy.js`; manbasi `manba/hokim/src/oq*.js` va umumiy dvigatel `shhafta.js`; yig'ish: `node build-oqituvchi.mjs`). O'yin uch tilda, til boshlash oynasida tanlanadi. O'qituvchi erkak yoki ayol.

O'yinchi matematika o'qituvchisi va 9-«B» sinf rahbari. Uchta to'liq dars bor: doskaga yechimni qatorma-qator bo'r bilan yozadi (xato yozilsa, sinf payqaydi), qatorlar orasida yurib diqqati qochgan yoki qo'l ko'targan o'quvchining yoniga boradi, savoldan keyin qancha kutishni o'zi tanlaydi. Boshqa vaziyatlar: 26 o'quvchini joylashtirish, uxlayotgan o'quvchi bilan suhbat, yozma ishni tekshirish, sovg'a taklifi, yo'lakdagi janjal, takrorlash rejasi, zilzila mashqi va hovlida sanash, AI yozgan vazifa, qizini o'qitmoqchi bo'lmagan ota, «sifat foizini ko'taring» degan talab, yodlangan ochiq dars, bulling, dars o'rniga hashar, iqtidorli o'quvchi, chorak bahosi, ota-onalar majlisi.

Qarorlar o'quvchilar natijasi, ota-onalar ishonchi, ma'muriyat bahosi va energiyaga ta'sir qiladi. Kun oxirida hisobot, kechqurun uyda oila, hafta oxirida yulduzlar. Baho uchun sovg'a olish yoki soxta baho ikkinchi marta takrorlansa, o'yin ishdan bo'shatish bilan tugaydi.

Maktab, ismlar va voqealar to'qima. Qonun, tartib va raqamlar manbasi va sanasi bilan o'yindagi «Yo'riqnoma» oynasida, manbada `oqdata.js` dagi `SRC` da: Maktabgacha va maktab ta'limi vazirining buyruqlari (etika qoidalari 187-son, 12.06.2024; baholash tartibi 1-mh-son, 04.02.2025), Mehnat kodeksi, O'RQ-901, O'RQ-996, O'RQ-637, O'RQ-419, Vazirlar Mahkamasining 139-son qarori, FVV tavsiyasi, YUNESKO hisobotlari va pedagogika tadqiqotlari.

## Ta'lim vaziri rejimi: «5 kunlik ish haftasi»

Kasblar ro'yxatida «Ta'lim vaziri» kartasi bosilganda 3D rejim ochiladi (`docs/oyinlar/talim.js` va `talim-xona.js`, `talim-bogcha.js`, `talim-odam.js`, `idora-odam.js`; maktab sahnalari o'qituvchi o'yinining fayllaridan; manbasi `manba/hokim/src/talim.js`, `tv*.js` va umumiy dvigatel `shhafta.js`; yig'ish: `node build-talim.mjs`). O'yin uch tilda, vazir erkak yoki ayol.

Besh kun: vazirlik (ta'mir navbati, darslik shartnomasi, eski kursdoshning iltimosi, PISA natijalari), qishloq maktabi (sovuq sinfda haroratni uch joyda o'lchash, vazir uchun tayyorlangan ko'rgazma dars, o'n birta hisobot, hovlidagi hojatxona), chorshanba (hokimlikning uch ming o'qituvchi so'rovi video aloqada, vaqtli matbuot anjumani, ustama hisobi, sovuq kechada qaror), bog'cha (o'nta joyni o'z ko'zi bilan tekshirish, zaharlanish, aravachadagi bola, 500 mlrd so'mni taqsimlash), juma (beshta xatni saralash, o'quvchi qizning qo'ng'irog'i, shubhali tender, Senat oldida hisobot). Kechqurun uyda oila.

Qarorlar ta'lim, ishonch, budjet va energiyaga ta'sir qiladi. Tanish-bilishchilik yoki sovg'a olish ikkinchi marta takrorlansa, o'yin lavozimdan ozod qilish bilan tugaydi.

Odamlar, maktablar, shartnomalar va voqealar to'qima, televizordagi suratlar namuna. Raqamlar manbasi va sanasi bilan o'yindagi «Yo'riqnoma» oynasida, manbada `tvdata.js` dagi `SRC` da: PF-213 va PF-265 farmonlari, Hisob palatasi, PISA-2025, O'RQ-445, O'RQ-641, O'RQ-684, O'RQ-901, O'RQ-931, O'RQ-996 qonunlari, Gazeta.uz, Daryo.uz va Norma.uz xabarlari.

## Soliq inspektori rejimi: «5 kunlik ish haftasi»

Kasblar ro'yxatida «Soliq inspektori» kartasi bosilganda 3D rejim ochiladi (`docs/oyinlar/soliq.js` va `soliq-xona.js`, `dokon-xona.js`, `sex-xona.js`, `savdo-odam.js`, `kiyim-odam.js`, `idora-odam.js`, `kasb-odam.js`, `oqituvchi-odam.js`; manbasi `manba/hokim/src/soliq.js`, `sol*.js`, umumiy dvigatel `shhafta.js` va umumiy vaziyat turlari `kasbish.js`; yig'ish: `node build-soliq.mjs`). O'yin uch tilda, inspektor erkak yoki ayol.

Besh kun, 20 vaziyat: inspeksiya (xavf ro'yxati, kechikkan hisobot, kassa bilan hisobotni solishtirish, sinfdoshning iltimosi), minimarket (kassadagi pulni cheklar bilan solishtirish, ichimliklar kodini skaner qilish, «mehmondo'stlik» xaltasi, buyruqsiz tekshiruv), chorshanba (soxta fakturalar, pensioner imtiyozi, uchinchi darchadagi to'rt savol, jarima rejasi), mebel sexi (ishchilarni sanash, konvertdagi oylik, taxtalarni hujjat bilan solishtirish, «konsalting» taklifi), juma (yong'indan keyingi qarz, o'z xatosi, maktab o'quvchilari bilan budjet tangalari, yopilishdan oldingi ma'lumotnoma). Kechqurun uyda oila.

Qarorlar qonun, ishonch, budjet va energiyaga ta'sir qiladi. Pul yoki sovg'a ikkinchi marta olinsa, o'yin xizmatdan bo'shatish bilan tugaydi.

Odamlar, firmalar, summalar va voqealar to'qima. Qoida va raqamlar 2026-yil dekabr holatiga, manbasi va sanasi bilan o'yindagi «Yo'riqnoma» oynasida, manbada `soldata.js` dagi `SRC` va `soldata2.js` dagi `SRC2` da: PF-95, PF-100, PF-175 farmonlari, PQ-49, PQ-138 qarorlari, O'RQ-1108 va O'RQ-445 qonunlari, Vazirlar Mahkamasining 830- va 393-son qarorlari, Soliq qo'mitasi xabarlari. 2027-yil 1-yanvardan ayrim qoidalar o'zgaradi (masalan, birinchi xatoga 10 kun muddat), shunda matnlarni yangilash kerak.

## Bank kredit mutaxassisi rejimi: «5 kunlik ish haftasi»

Kasblar ro'yxatida «Bank kredit mutaxassisi» kartasi bosilganda 3D rejim ochiladi (`docs/oyinlar/bank.js` va `bank-xona.js`; do'kon, sex, uy xonasi va odamlar boshqa o'yinlarning fayllaridan: `dokon-xona.js`, `sex-xona.js`, `shifokor-mahalla.js`, `savdo-odam.js`, `kiyim-odam.js`, `idora-odam.js`, `kasb-odam.js`, `oqituvchi-odam.js`; manbasi `manba/hokim/src/bank.js`, `bk*.js`, umumiy dvigatel `shhafta.js` va umumiy vaziyat turlari `kasbish.js`; yig'ish: `node build-bank.mjs`). O'yin uch tilda, mutaxassis erkak yoki ayol.

Besh kun, 20 vaziyat: filial (guvohnomadagi suratni odam bilan solishtirish, kredit kalkulyatorida qarz yukini hisoblash, ikki xil oylik ko'rsatilgan hujjatlar, telefonda firibgar bilan gaplashib o'tirgan mijoz), mijozning do'koni (yarim soatda xaridorlarni sanash, uyni garovga qo'yishga er-xotinning roziligi, besh foizlik pora taklifi, «do'stim to'laydi»), chorshanba (yosh tadbirkorga bosqichli kredit, maslahat oynasida to'rt savol, yashirin sug'urta, kredit tarixi), mebel sexi (dastgohlarning zavod raqamini shartnoma bilan solishtirish, yagona uy garovi, qarzdorning uyi, qarzni mahalla guruhiga yozish), juma (kredit qo'mitasi, muddatidan oldin to'lash, maktab o'quvchilari bilan telefon reklamalarini taqqoslash, so'ralganidan ko'p berish). Kechqurun uyda oila.

Qarorlar portfel, ishonch, daromad va energiyaga ta'sir qiladi. Pora olinsa, uch yulduz berilmaydi.

Bank, odamlar, summalar va voqealar to'qima; «O'quv banki» haqiqiy bank emas. Qoida va raqamlar 2026-yil dekabr holatiga, manbasi va sanasi bilan o'yindagi «Yo'riqnoma» oynasida, manbada `bkdata.js` dagi `SRC` va `bkdata2.js` dagi `SRC2` da: Markaziy bankning 3030-, 2886- va 3759-son nizomlari, «Bank siri to'g'risida»gi va omonatlarni kafolatlash qonunlari, Oila va Fuqarolik kodekslari, Markaziy bank xabarlari. O'yin moliyaviy maslahat emas.

## Tadbirkor rejimi: «Bo'sh xonadan to'la zalgacha»

Kasblar ro'yxatida «Tadbirkor» kartasi bosilganda 3D rejim ochiladi (`docs/oyinlar/tadbirkor.js`, `kafe-xona.js`, `kafe-odam.js`; bank filiali va qolgan odamlar boshqa o'yinlarning fayllaridan: `bank-xona.js`, `savdo-odam.js`, `idora-odam.js`, `kasb-odam.js`; manbasi `manba/hokim/src/tadbirkor.js`, `kf*.js`, `shkafe.js`; umumiy dvigatel `shhafta.js` va umumiy vaziyat turlari `kasbish.js`; yig'ish: `node build-tadbirkor.mjs`). O'yin uch tilda, tadbirkor erkak yoki ayol.

Besh muhim kun, 20 vaziyat. **Ochilishga 60 kun:** joy tanlash (ijara va savdo hisobi), bo'sh xonada tok, tom, suv va chiqishni o'z ko'zi bilan tekshirish, ijara shartnomasidagi mayda harflar, zararsizlik nuqtasi. **Ochilishga 5 kun:** zalga to'qqizta stol qo'yish, uch oshpazdan birini tanlash, arzon go'shtning hujjatlari, oshning narxi va porsiyasi. **Ochilish kuni:** oshxonadagi eng xavfli beshta narsani tuzatish, gavjum tushlikda taom tarqatish, sho'rvadagi soch, cheksiz savdo haqida qo'shnining maslahati. **Ikkinchi oy:** kechasi tok o'chgandan keyin nimasi tashlanadi, soxta tekshiruvchi, internetdagi sharhlar, shartnomasiz ofitsiant. **Yarim yildan keyin:** ro'paradagi arzon kafe, foyda bor-u pul yo'q, to'yga uch yuz kishilik osh, ikkinchi kafe uchun kredit. Kechqurun uyda oila.

Qarorlar kassa, mijozlar, jamoa va qonunga ta'sir qiladi. Pora berilsa, uch yulduz berilmaydi.

Kafe, odamlar, narxlar va voqealar to'qima; «Oila oshxonasi» o'yindagi kafe. Qoida va raqamlar 2026-yil dekabr holatiga, manbasi va sanasi bilan o'yindagi «Yo'riqnoma» oynasida, manbada `kfdata.js` dagi `SRC` va `kfdata2.js` dagi `SRC2` da. O'yin huquqiy yoki moliyaviy maslahat emas.

## Sudya rejimi: «Yordamchi, advokat, sudya»

Kasblar ro'yxatida «Sudya» kartasi bosilganda 3D rejim ochiladi (`docs/oyinlar/sudya.js`, `sud-xona.js`, `sud-odam.js`; qolgan odamlar va uy xonasi boshqa o'yinlarning fayllaridan: `kasb-odam.js`, `idora-odam.js`, `savdo-odam.js`, `kiyim-odam.js`, `shahar-odam.js`, `shahar-uy.js`; manbasi `manba/hokim/src/sudya.js`, `sd*.js`, `shsud.js`; umumiy dvigatel `shhafta.js` va umumiy vaziyat turlari `kasbish.js`; yig'ish: `node build-sudya.mjs`). O'yin uch tilda, o'yinchi erkak yoki ayol. Huquqshunos, advokat yoki sudya bo'lishni o'ylayotganlar uchun: uchala kursi ham bitta haftada.

Besh kun, 22 ish. **1-kun, sudya yordamchisi:** aliment arizasidagi kamchiliklar, yo'lakdagi konvert, majlisgacha o'n daqiqada zaldagi besh joy, guvoh gapini bayonnomaga aniq yozish. **2-kun, advokat:** gumon qilinuvchi bilan birinchi uchrashuv, yettita dalildan qaysi biri qonuniy, qorovul-guvohni so'roq qilish, himoya nutqi. **3-kun, sudya (jinoyat va ma'muriy ishlar):** davlat bayrog'i oldida qasamyod va sudya libosi, velosiped o'g'risi va yarashuv, ijaraga berilgan mashinaning jarimasi, yo'l hodisasida to'xtash yo'li hisobi, internetdagi soxta do'kon, butun shahar «qamang» degan pora ishi. **4-kun, sudya (oila, meros, mehnat):** ajrim arizasi, o'n yoshli bolani tinglash, tilxatsiz qarz, vasiyat va majburiy ulush, yigirma daqiqa kechikkani uchun ishdan bo'shatish. **5-kun, sudya (davlat va biznes):** yuqoridan qo'ng'iroq, hokimlik qarori va ayvon, kechikkan to'lov uchun penya, ikki firmaning kelishuvi. Kechqurun uyda oila.

Qarorlar qonun, xolislik, ishonch va muddatga ta'sir qiladi. Har ishning oxirida qonun moddasi sodda so'z bilan va manbasi beriladi. Bosimga yoki poraga ko'nilsa, uch yulduz berilmaydi, ikkinchisida o'yin tugaydi.

Odamlar, firmalar va ishlar to'qima. Moddalar 2026-yil dekabr holatiga (lex.uz), manbada `sddata.js` dagi `SRC` va `sddata2.js` dagi `SRC2` da. Haqiqiy sudya bir turdagi ishlarni ko'radi, o'yinda esa har kuni boshqa sudda. O'yin yuridik maslahat emas.

## Chegarachi rejimi: «Chegarachi: 5 yil»

Kasblar ro'yxatida «Chegarachi» kartasi bosilganda 3D rejim ochiladi. Siz DXX Chegara qo'shinlarining yosh leytenantisiz (erkak yoki ayol), o'tkazish punktida pasport nazoratida ishlaysiz. O'yin 60 oy (2027–2031). Har yili buyruq bilan boshqa punktga o'tkazilasiz, oila ham siz bilan ko'chadi:

1. **Termiz, «Ayritom»** (Afg'oniston chegarasi, Amudaryo ko'prigi): gumanitar karvonlar, Termiz xalqaro savdo markazi, viza bilan kelgan afg'on talabalar, jazirama, kinolog va xizmat iti, «choy puli».
2. **Andijon, «Do'stlik»** (Qirg'iziston chegarasi): mokkichilar, chegaraning ikki tomonidagi qarindoshlar to'yi, keksa onaxon, qo'shni davlat ofitseri, navbat.
3. **Qoraqalpog'iston, «Dovut-ota»** (Qozog'iston chegarasi): postda yotoqxona, oila Nukusda qoladi va bolalar bilan faqat video qo'ng'iroq. Qum bo'roni, migrantlar avtobusi (MIB cheklovi va aliment sug'urtasi), «ishga» olib ketilayotgan qizlar, konserva ostidagi dorilar, qo'shni chegarachilar bilan elektron navbat.
4. **Toshkent viloyati, «G'ishtko'prik»**: yangi ochilgan post, yuzni taniydigan dastur, kurtka ichidagi valyuta, qarindoshning «navbatsiz o'tkazib yubor» iltimosi, bloger, ichki xavfsizlik tekshiruvi.
5. **Toshkent xalqaro aeroporti**: E-Gate darvozalari, Londonga soxta Britaniya pasportlari, Dubayga «ish» bilan ketayotgan qiz, qarzdor amaldor o'g'li, deportatsiya qilinganlar reysi, yosh inspektorga ustozlik.

**Kabina va hujjat tekshiruvi.** 3D zal YPX o'yinidagi grafika bilan: haqiqiy yuzli odamlar, chegarachi va bojxonachi formasi, osmon va mashinalar shu o'yindan. Beshta kabina, ilonsimon navbat, tabloda navbat soni va soat, bojxona rentgeni, yashil va qizil yo'laklar, boshliq xonasi va qo'shimcha tekshiruv xonasi. Derazadan har punktning manzarasi ko'rinadi: daryo va ko'prik, tog'lar, cho'l, dasht yoki uchish maydoni. Har oy bitta smena: yo'lovchi kabina oynasiga keladi, ekranning o'ng tomonida hujjatlar ochiladi: pasport (rasm, MRZ qatori, muddat), viza, bolaning hujjatlari, ro'yxat varaqasi. Asboblar: bazadan tekshirish (qidiruv, MIB cheklovi, kirish taqiqi), uchta savol va yuzga qarash. Yo'lovchilar 15 davlatdan (O'zbekiston, Afg'oniston, Qozog'iston, Qirg'iziston, Tojikiston, Rossiya, Turkiya, Xitoy, Koreya, Yaponiya, Hindiston, Pokiston, Eron, Germaniya, Buyuk Britaniya), har punktda o'zining aralashmasi bilan. Ular 160 ga yaqin sababdan biri bilan keladi yoki ketadi: savdo, davolanish, o'qish, ziyorat, turizm, to'y va ta'ziya, mavsumiy ish, tranzit yuk, konferensiya, sport, ilmiy ekspeditsiya va boshqalar. Sabab fuqaroligi, punkt, yo'nalish va yoshiga mos tanlanadi, shuning uchun uchta savolga javoblar bir-biriga mos keladi. Viza qoidasi ham shu davlatlar uchun: Afg'onistonga viza, Hindiston, Pokiston va Eronga e-viza, qolganlari vizasiz. Qaror: o'tkazish, qo'shimcha tekshiruv, rad etish yoki navbatchini chaqirish. Har savol vaqt oladi, navbat esa o'sib boradi. Smena oxirida har bir yo'lovchi bo'yicha to'g'ri qaror va sababi ko'rsatiladi. Ertalabki yo'l-yo'riqda (orientirovka) o'sha kuni qidiruvdagi shaxslar suratlari bor. O'tkazib yuborilgan xatolarning oqibati keyingi oylarda chiqadi: qidiruvdagi odam chegara ortida qolgani, soxta pasport, odam savdosi qurboni.

**Oila va pul.** Maosh unvonga qarab (leytenant 8,4 mln so'mdan), uzoq post ustamasi, turmush o'rtog'ining ishi (ko'chganda ish yo'qoladi), ijara va kompensatsiya, bolalar xarajati, ko'chish xarajati. Oila voqealari: birinchi maosh, buzilgan konditsioner, yangi maktabdagi «chegarachining qizi», ishsiz qolgan turmush o'rtog'i, bayram smenasi, ekrandagi tug'ilgan kun, onaning kasalligi, ijara oshishi, «men boshqa ko'chmayman» degan qiz, imtiyozli ipoteka navbati. Tungi smenalar pul beradi, lekin uyda janjal chiqaradi.

**Ismlar.** O'yinda rasmiy shaxslar (post va smena boshliqlari, inspektorlar, bojxona, ichki xavfsizlik, qo'shni davlat chegarachilari) ism bilan emas, faqat lavozimi bilan ko'rsatiladi. Ism faqat oddiy fuqarolar va oila a'zolarida bor, ular ham to'qima.

**Ko'rsatkichlar:** rahbariyat bahosi, xavfsizlik, navbat oqimi, halollik, charchoq va oila kayfiyati. Yakunlar: smena boshlig'i, ustoz-inspektor, xizmat davom etadi, oila uchun iste'fo, xizmatdan bo'shatilish yoki jinoyat ishi (pora). «Daftar» manbali «Bilasizmi?» kartalarini ko'rsatadi: chegara nazoratini kim qiladi, «Ayritom» quvvati, Termiz–Hayraton yo'nalishi, «Do'stlik» oqimi, UZ–KG punktlari, UZ–KZ yuk oqimi, G'ishtko'prik, yashil va qizil yo'laklar, E-Gate, MIB cheklovi va aliment sug'urtasi, voyaga yetmaganlar uchun rozilik, naqd valyuta chegarasi, odam savdosi, soxta pasportlar, dori kontrabandasi. Maosh va xarajat summalari o'yin uchun taxminiy.

## Hokim rejimi qanday ko'rinadi

- **Kabinet.** Hokim stol ortida o'tiradi, yonida o'rinbosari Nodira. Fuqaro eshikdan kirib stulga o'tiradi, uning arizasi stolda hujjat bo'lib turadi («Hujjat» tugmasi uni o'qish uchun ochadi). Ishi bitgach chiqib ketadi, keyingisi kiradi.
- **Kim gapirsa, matn o'sha odamning boshi ustida chiqadi.** Kamera gapirayotgan odamga buriladi. Muallif matni pastdagi qorong'i satrda chiqadi.
- **Devordagi televizor** muhokama qilinayotgan joyni (mahalla, maktab, dala) jonli ko'rsatadi. Qo'ng'iroqlar shu ekranda video qo'ng'iroq bo'lib keladi.
- **Inqiroz va oilaviy voqealar** tumanning o'zida bo'ladi: hokim va Nodira voqea joyida turadi, atrofda aholi.
- **Odamlar** inson proporsiyasida: katta ifodali ko'zlar (rangli qorachiq, yaltiroq), qosh va kipriklar, lablar, uzun sochlar. Ayollar va qizlar atlas-adras ko'ylak va lozimda, ba'zilari ro'molda; keksalar chopon va do'ppida; rasmiylar kostyumda. Bolalar kattalardan kichik (Mohinur 6 yosh, Jasur 11 yosh).

## Ovoz

O'yin har bir satrni o'sha odamning ovozi bilan o'qishi mumkin. Uch yo'l bor, o'yin ularni shu tartibda tekshiradi:

1. **Tayyor ovoz fayllari** `docs/oyinlar/ovoz/` papkasida bo'lsa, ular ijro etiladi (faqat o'zbekcha o'yinda). Bu hamma brauzer va telefonda ishlaydi.
2. **Brauzer ovozi.** Microsoft Edge'da o'zbekcha Madina (ayol) va Sardor (erkak) ovozlari bor, o'yin ularni o'zi topadi. Chrome va Safari'da odatda o'zbekcha ovoz yo'q. O'yin ruscha yoki inglizcha bo'lsa, brauzerning shu tildagi ovozi o'qiydi.
3. Ovoz topilmasa, faqat matn ko'rinadi. Yuqoridagi «Ovoz» tugmasi ovozni yoqadi yoki o'chiradi.

### Ovoz fayllarini yaratish (Microsoft Azure, bepul tarif)

O'yindagi barcha satrlar `manba/hokim/ovoz/lines.json` faylida (taxminan 1 500 ta satr, 100 ming belgi). Azure Speech'ning bepul F0 tarifida oyiga 0,5 mln belgi bepul, ya'ni hammasi bir martada sig'adi.

1. [portal.azure.com](https://portal.azure.com) da «Speech service» resursini yarating, narx darajasini **Free F0** qiling.
2. Resursning «Keys and Endpoint» bo'limidan **Key** va **Region** (masalan, `westeurope`) ni oling.
3. Buyruqlar (manba/hokim papkasida):

```bash
cd manba/hokim
npm install
AZURE_KEY=kalitingiz AZURE_REGION=westeurope node ovoz/azure.mjs ../../docs/oyinlar/ovoz
```

   Windows PowerShell'da: `$env:AZURE_KEY="kalitingiz"; $env:AZURE_REGION="westeurope"; node ovoz/azure.mjs ../../docs/oyinlar/ovoz`
4. `docs/oyinlar/ovoz/` ichida mp3 fayllar va `index.json` paydo bo'ladi. Ularni GitHub'ga yuklang, sayt o'zi ovozli bo'ladi.

Har bir personajning ovoz balandligi va tezligi biroz farq qiladi, shuning uchun bir xil ovozdagi odamlar ham ajralib turadi. Hikoya matnini o'zgartirsangiz, avval `node build.mjs`, keyin `node ovoz/collect.mjs` ni ishga tushiring: u `lines.json` ni yangilaydi, `azure.mjs` esa faqat yangi satrlarni yaratadi. Boshqa TTS tizimidan foydalansangiz ham bo'ladi: `lines.json` dagi har bir satr uchun `docs/oyinlar/ovoz/<h>.mp3` faylini yarating va `h` larni `index.json` ga ro'yxat qilib yozing.

## Tuzilma

```
docs/                     tayyor sayt (GitHub Pages shu yerdan ko'rsatadi)
  index.html              Bilga platformasi (brauzer versiyasi): dasturlar, ishlar, biz haqimizda, kabinetlar, profil, sertifikat
  oyinlar/index.html      MyNextJob: 11 ta kasb o'yini
  oyinlar/hokim.js        «Hokim: 5 yil» rejimi (3D tuman + hikoya), hokim kartasi bosilganda yuklanadi
  oyinlar/sudya.js        «Sudya» rejimi (3D sud binosi, 22 ta ish), «Sudya» kartasi bosilganda yuklanadi; sud-xona.js va sud-odam.js ham kerak
  oyinlar/chegara.js      «Chegarachi: 5 yil» rejimi (3D o'tkazish punkti + hujjat tekshiruvi), «Chegarachi» kartasi bosilganda yuklanadi
  oyinlar/taksi.js        «Taksi haydovchisi» rejimi (Toshkent shahri, yo'lovchi va taom yetkazish), «Taksi haydovchisi» kartasi bosilganda yuklanadi; shahar fayllari shahar-*.js YPX bilan umumiy
  oyinlar/ypx.js          «YPX xodimi» rejimi (haqiqiy Toshkent ko'chalarida patrul, ta'qib, YTH, chorraha), «YPX xodimi» kartasi bosilganda yuklanadi
  oyinlar/shahar-*.js     YPX o'yinining shahri: xarita (OpenStreetMap), rasmlar, mashina va odam modellari; o'yin o'zi yuklaydi
  oyinlar/shifokor*.js    «Shifokor» rejimi (3D poliklinika, 5 kun) va uning xonalari, mahalla uyi, odamlari; shahar-odam.js va shahar-uy.js ham kerak
  oyinlar/fonts/          Inter va Rubik shriftlari
  oyinlar/ovoz/           ovoz fayllari (index.json va mp3), yaratilgandan keyin
server/                   Bilga serveri (yig'ilgan): server.mjs, core.cjs, data.cjs, public/index.html; ma'lumot server/data/ da
manba/bilga/              platforma manbasi
  src/index.html          sahifa qobig'i va uslublar
  src/data.js             sohalar, o'yinlar, keyslar, OTM va yo'nalishlar, darajalar, nishonlar, o'quv firmalari, real vakansiyalar (SEED_JOBS)
  src/core.js             barcha qoidalar: hisoblar, rollar, tavsiya, dasturlar, baholash, sertifikat, XP va nishonlar
  src/app/*.js            ekranlar: umumiy, talaba, firma, administrator va yo'naltirish
  server/server.mjs       Node serveri (kutubxonasiz): API, parol xeshi (scrypt), sessiyalar, JSON fayl
  test/flow.py            brauzerda uch rol bo'yicha to'liq yo'l (Playwright)
  test/server-test.mjs    server tekshiruvi: rollar, xavfsizlik, qayta ishga tushirishdan keyin ma'lumot
  build.py                docs/index.html va server/ ni yig'adi
manba/kasb-sinovi/        asosiy sahifa manbasi (src.html, d1–d3.js kasblar, engine.js, sahnalar, build.py)
manba/hokim/              hokim rejimi manbasi
  story/*.ink             barcha voqealar va qarorlar, ink tilida (inkle)
  story/til/*.txt         shu voqealarning ruscha va inglizcha tarjimasi (uch qatordan)
  vstory/*.ink            vazir rejimi (saytda yo'q) voqealari: budjet tsikli, yillar bo'yicha masalalar, departamentlar, oila, inqirozlar, viloyatlarga safar (80_vsafar.ink)
  src/trip.js             safar sahnasi: xarita ustida parvoz, aeroport, muammo joyi (src/uzmap.json — Natural Earth chegaralari)
  src/airport.js          aeroport va samolyot modeli, qo'nish va uchish traektoriyalari
  cstory/*.ink            chegarachi rejimi voqealari: 5 ta punkt, oila va xatolar oqibati
  cstory/til/*.txt        shu voqealarning ruscha va inglizcha tarjimasi (uch qatordan)
  til.cjs, src/til.js     uch tilli hikoya va oynalar uchun umumiy vositalar; src/ctil.js — chegarachi, src/htil.js — hokim oynalarining so'zlari
  src/chpost.js           chegarachi rejimi: 3D zal, kabinalar, navbat, boshliq va tekshiruv xonalari, 5 ta punkt manzarasi
  src/chuy.js             chegarachi rejimi: uy (YPX uyi) va Dovut-ota yotoqxonasi, video qo'ng'iroq
  src/chodam.js           chegarachi rejimi: odamlar, forma va kiyim ranglari (YPX odam modellaridan)
  src/cdata.js            yo'lovchilar generatori (pasport, MRZ, viza, baza), qoidalar, personajlar, kartalar
  src/cgame.js            chegarachi rejimi: smena, hujjat tekshiruvi, oy yakuni, oila
  src/                    o'yin dvigateli, 3D tuman va kabinet (three.js), personajlar, ovoz, ma'lumotlar
  ovoz/                   ovoz fayllarini yaratish skriptlari va barcha satrlar ro'yxati
  assets/                 Kenney 3D modellari
  test/walk.mjs           600 ta avtomatik o'yin bilan barcha shoxlarni tekshirish
  test/vwalk.mjs          vazir rejimi: 300 ta avtomatik o'yin, barcha knotlar va personajlar
  test/vsim.mjs           vazir rejimi: 60 oylik budjet, qarz, g'azna va reyting balansi
  test/til.mjs            tarjimasi yo'q so'z qolmaganini tekshiradi
  test/cwalk.mjs          chegarachi rejimi: 200 ta avtomatik o'yin, barcha knotlar, personajlar va kartalar
  test/sim.mjs            60 oylik moliya va iqtisod balansini tekshirish
  test/map.mjs            tuman rejasi: hech bir uy yo'lda emas, har bir joyga yo'l bor
  test/pv/                odamlar ko'rigi: personajlarni yonma-yon chizib skrinshot oladi
  test/wx.py, sites.py    ob-havo (qor, yomg'ir, tuman) va yangi bozor, shifoxona, archa ko'rinishi
build.sh                  hammasini manbadan qayta yig'ib, docs/ ni yangilaydi
```

## Manbadan yig'ish

Kerak: Python 3 va Node.js 20+.

```bash
./build.sh
```

Faqat hokim rejimini tekshirish:

```bash
cd manba/hokim
npm install
node build.mjs
node test/walk.mjs
node test/map.mjs
```

## «Biz kimmiz» videosi

Video tayyor bo'lgach, `manba/bilga/src/app/1-base.js` faylidagi `ABOUT_VIDEO` qatoriga YouTube havolasini yoki .mp4 manzilini yozing va `./build.sh` ni qayta ishga tushiring. Video bosh sahifadagi va «Biz haqimizda» sahifasidagi «Biz haqimizda» bo'limida chiqadi.

## Tillar: o'zbek, rus, ingliz

Sayt o'zbek tilida yozilgan, rus va ingliz tillari tepada o'ngdagi tugma orqali tanlanadi (tanlov brauzerda eslab qolinadi). Tarjima lug'ati `manba/bilga/i18n/` papkasida:

- `src.txt` va `tr*.txt`: interfeys matnlari va ularning ruscha, inglizcha tarjimasi (`raqam|ruscha|inglizcha`)
- `extra.txt`: keyin qo'shilgan matnlar, `o'zbekcha|ruscha|inglizcha` ko'rinishida
- `{0}` matn o'rni, `{1#}` son, `{1#|bitta|ikki-to'rt|ko'p}` ruscha ko'plik shakllari (inglizchada ikki shakl)

Kodga yangi matn qo'shsangiz, uni `extra.txt` ga tarjimasi bilan yozing va `./build.sh` ni ishga tushiring: lug'at avtomatik yangilanadi. Keys va topshiriq matnlari hozircha faqat o'zbek tilida: rus va ingliz tilida bu sahifalarda shu haqda ogohlantirish chiqadi.

Bosh sahifaning kirish qismi oddiy: «Sinovdan — tanlovga» sarlavhasi, «Bepul boshlash» tugmasi va uchta belgi, pastdagi bo'limlar uslubida. Rasm ishlatilmaydi. Kod `manba/bilga/src/app/2c-hero.js` dagi `heroPlain()` da.

Menyuda «Ishlar» o'rniga «Hamkorlar uchun» sahifasi turadi (`#/hamkorlar`): firma hamkor bo'lsa nima yutishi uch qatorda (kadrni o'zi tayyorlaydi, tayyor kadrni ishga oladi, yoshlarni o'z sohasiga ilhomlantiradi) va «Hamkor bo'lish» tugmasi ish beruvchi ro'yxatiga olib boradi.

## Bosqichlar: Explorer, Pro, Advanced

Explorer hamma uchun ochiq. Pro va Advanced'ga qabul oqimlari orqali o'tiladi: talaba o'z raqamlari bilan vaqtli kirish sinovini topshiradi, tushuntirish qismini mentorlar nomsiz baholaydi, Advanced nomzodlari portfolio va himoyadan o'tadi. Qabul yopilgach, administrator natijalarni hisoblaydi va hammaga bir vaqtda e'lon qiladi. O'tish imkoni qolmagan ishlar mentorlarga yuborilmaydi: bu baholash yukini kamaytiradi.

Qoidalar bir joyda, `manba/bilga/src/data.js` faylida: `TIERS` (bosqichlar), `RULES` (ball ulushlari, o'tish chegarasi, majburiy minimumlar, sinov vaqti), `EXAMS` (har bir yo'nalish uchun shaxsiy variant beradigan sinov generatori), `TIER_PROGS` (namuna Pro va Advanced dasturlari). Administrator qabul oqimlarini «Qabul» bo'limida ochadi, yopadi, hisoblaydi va e'lon qiladi.

O'quv (namuna) firmalari va ularning dasturlari Bilga qanday ishlashini ko'rsatish uchun saqlangan, lekin ro'yxatlarda faqat administrator va `@bilga.demo` namuna hisoblariga ko'rinadi. Oddiy foydalanuvchi uchun «Amaliyot dasturlari» haqiqiy hamkor dasturi qo'shilguncha bo'sh turadi; namuna dasturga havola orqali kirilsa, «Namuna dastur» deb ko'rsatiladi va ariza qabul qilinmaydi.

Bilga jamoasining aloqa emaili ish beruvchi sahifasida ko'rsatiladi: uni `manba/bilga/src/app/1-base.js` dagi `BILGA_EMAIL` ga yozing (bo'sh bo'lsa, «Email tez orada qo'shiladi» chiqadi).

## Firma talablari va «Bilim» bo'limi

Bosqichlar hamma uchun bir xil qoladi. Firma o'zining Advanced dasturiga qo'shimcha talab qo'yishi mumkin: dastur tahririda «Firma talabi» ro'yxatidan sertifikatlarni belgilaydi (masalan, ACCA BT (F1) va MA (F2)). Talaba bu sertifikatlarni «Sertifikatlarim» sahifasiga qo'shadi va Bilga tasdiqlamaguncha shu dasturga ariza bera olmaydi.

Talaba sertifikat rasmini yuklasa, sahifa undagi QR kodni o'qiydi va tekshirish havolasini o'zi to'ldiradi (brauzerning o'z o'quvchisi, bo'lmasa `docs/lib/jsqr.js`). Tizim havola sertifikat beruvchining rasmiy saytiga olib borishini avtomatik tekshiradi va natijani administratorga ko'rsatadi. Yakuniy qarorni administrator «Sertifikatlar» bo'limida qabul qiladi; rad etilsa, sababi talabaga yuboriladi.

«Bilim» sahifasida sertifikatlar katalogi turadi: nima ekani, qaysi Bilga dasturlari talab qiladi, qanday tasdiqlanadi va rasmiy sayt. O'quv markazlari e'lonlari tegishli kartada «Reklama» belgisi bilan chiqadi; ularni administrator «Sertifikatlar», keyin «Reklama» sahifasida qo'shadi. Katalog `manba/bilga/src/data.js` dagi `CREDS` ro'yxatida, yangi sertifikat shu yerga qo'shiladi.

## Bilga serveri

GitHub Pages'dagi `docs/index.html` da har bir tashrif buyuruvchining hisoblari faqat o'z brauzerida saqlanadi. Talabalar va firmalar haqiqatan birga ishlashi uchun server kerak. Server Node.js 20+ da ishlaydi. Ma'lumot PostgreSQL'da (`DATABASE_URL` berilsa) yoki sinab ko'rish uchun bitta JSON faylda saqlanadi.

### Docker bilan (tavsiya etiladi)

```bash
cp .env.example .env            # parollarni yozing
docker compose up -d            # sayt + PostgreSQL, http://localhost:8080
docker compose exec db pg_dump -U bilga bilga > zaxira.sql   # zaxira nusxa
```

### Docker'siz

```bash
./build.sh                       # yoki faqat platforma: python3 manba/bilga/build.py docs server
cd server && npm install && cd ..   # PostgreSQL uchun "pg" paketi
DATABASE_URL=postgres://... ADMIN_EMAIL=admin@sizning-domen.uz ADMIN_PASSWORD='kamida-10-belgili-parol' node server/server.mjs
```

`DATABASE_URL` bo'lmasa, ma'lumot `server/data/bilga.json` faylida saqlanadi (bir necha ming foydalanuvchigacha yetadi). Fayldan PostgreSQL'ga o'tish: `DATABASE_URL=postgres://... node server/migrate.mjs server/data/bilga.json`.

Birinchi ishga tushirishda administrator hisobi yaratiladi; keyingi safar `ADMIN_*` kerak emas. Sozlamalar:

- `PORT` (8080), `DATABASE_URL`, `DATA_FILE`, `SITE_DIR` (o'yinlar turgan papka, odatda `docs/`)
- `DEMO=1` birinchi ishga tushirishda 10 ta o'quv firmasini, ularning dasturlarini va qabul oqimlarini qo'shadi
- `TRUST_PROXY=1` server nginx yoki Cloudflare ortida bo'lsa
- `RATE_USER` (300) va `RATE_IP` (1500): daqiqasiga so'rov chegarasi. Manzil bo'yicha chegara baland, chunki bitta universitet tarmog'idagi yuzlab talaba bitta IP manzildan chiqadi
- `SAVE_MS` (200): o'zgarishlar shu oraliqda to'plab yoziladi

Qanday ishlaydi: barcha ma'lumot server xotirasida turadi, shuning uchun o'qish so'rovlari bazani kutmaydi. Har bir o'zgarish faqat o'zgargan yozuvni belgilaydi va server faqat shularni PostgreSQL'ga yozadi. Sahifa brotli bilan siqiladi (taxminan 420 KB o'rniga 90 KB) va ETag bilan keshlanadi. Holatni kuzatish: `GET /api/health` (xotira, yozilmagan o'zgarishlar, oxirgi xato). Bu manzilni uptime monitoringga ulang.

Yuklama sinovi (`manba/bilga/test/load-gen.cjs` va `load.mjs`): 10 000 talaba, 55 000 yozuv, 2 yadroli kompyuterda server, PostgreSQL va yuklama yaratuvchi birga ishlagan holda:

| Saqlash | Bir vaqtdagi foydalanuvchi | So'rov/soniya | p50 | p95 | Xato |
|---|---|---|---|---|---|
| PostgreSQL | 200 | 1 253 | 120 ms | 253 ms | 0 |
| PostgreSQL | 500 | 1 291 | 313 ms | 584 ms | 0 |
| JSON fayl | 200 | 885 | 176 ms | 527 ms | 0 |

Ishga tushish (55 000 yozuvni yuklash) 0,6 soniya. 10 ta qabul oqimidagi 1 720 nomzod natijasini hisoblash va e'lon qilish 0,2 soniya. Kirish (scrypt) eng qimmat amal: bir yadro soniyasiga bir necha o'nta kirishni tekshiradi, sessiya esa 30 kun amal qiladi.

Keyingi bosqichda (bir necha o'n ming faol foydalanuvchi): server oldiga Cloudflare (CDN va himoya), bir nechta server nusxasi uchun sessiyalar va so'rov chegaralarini Redis'ga ko'chirish, fayl yuklash qo'shilsa, fayllarni Cloudflare R2 kabi obyekt xotirasiga to'g'ridan-to'g'ri yuklash.

Ish tartibi: firma bilan shartnoma tuzilgach, administrator «Firmalar» bo'limida firmani qo'shadi va kirish kodini oladi (`BLG-XXXX-XXXX`). Firma xodimi `#/firma-royxat` sahifasida kod bilan ro'yxatdan o'tadi, dastur tuzadi va moderatsiyaga yuboradi; administrator e'lon qilgach, dastur mos talabalarga tavsiya qilinadi. Har bir xodimga alohida kod beriladi.

Internetga chiqarishda serverni HTTPS ortida ishlating (Caddy, nginx yoki Cloudflare), bazani har kuni zaxiralang va `.env` hamda `server/data/` ni hech qachon GitHub'ga yuklamang (ular `.gitignore` da). Parollar scrypt bilan xeshlanadi, kirishda urinishlar cheklanadi, so'rov hajmi va tezligi chegaralangan. Hozircha email tasdiqlash va xat yuborish yo'q: parolni unutganlarga administrator vaqtinchalik parol beradi.

Tekshirish: `node manba/bilga/test/tiers-core.cjs` (bosqichlar qoidalari), `node manba/bilga/test/server-test.mjs <papka>` (yangi yig'ilgan `docs/` va `server/` turgan papka; PostgreSQL bilan tekshirish uchun `DATABASE_URL` bering) va brauzer sinovlari `manba/bilga/test/*.py`.

## Yangi vaziyat qo'shish (hokim rejimi)

1. `manba/hokim/story/` ichida yangi knot yozing (bepul [Inky](https://github.com/inkle/inky) muharririda qulay):

```ink
=== m_yangi_masala ===
Masala matni. #kind:masala #title:Sarlavha #cam:maktab
Gapiruvchining matni. #who:nodira
* [Birinchi variant]
  ~ g("oila", 3)
  ~ pul(-2)
  Oqibat matni. #who:nodira
* [Ikkinchi variant]
  ~ m("halol", -5)
  Oqibat matni.
- -> DONE
```

   Effektlar: `g("guruh", son)` aholi guruhlari, `m("viloyat"|"halol"|"bosim", son)`, `pul(mlrd)`, `ko("ko'rsatkich", son)`, `karta("id")`, `keyin("knot", chorak)`, `sahna("crowd:joy:angry:10:PLAKAT")`.
2. `manba/hokim/src/data.js` dagi `PLAN` ro'yxatida kerakli chorakka knot nomini qo'shing; kerak bo'lsa `CARDS` ga rasmiy manbali «Bilasizmi?» kartasini qo'shing. Yangi personajni `CHARS` ga qo'shing (ko'rinishi: jinsi, yoshi, kiyimi). Fuqaro qabuli bo'lsa, `src/game.js` dagi `VWHO` ga «knot nomi: personaj» juftini yozing: u kabinetga kirib o'tiradi. Yangi matnlarning ruscha va inglizchasini `story/til/<shu nom>.txt` ga (uch qator: o'zbekcha, ruscha, inglizcha), karta, sarlavha va lavozim so'zlarini `src/htil.js` ga (`uz|ru|en`) yozing: hikoya matnining tarjimasi yo'q bo'lsa, yig'ish to'xtaydi va ro'yxatini chiqaradi.
   `#kind` sahnani belgilaydi: `qabul`, `masala`, `kengash`, `qongiroq` kabinetda, `inqiroz`, `oila`, `yakun` tumanning o'zida bo'ladi.
3. `./build.sh` ni ishga tushiring va o'zgarishlarni GitHub'ga yuklang.

Matnda oddiy apostrof yozing (o'zbek, g'isht) — yig'ishda avtomatik ʻ va ʼ ga aylanadi. ink ichida kasr sonlar 0 bilan yoziladi: `0.5`.

## Litsenziyalar

three.js va inkjs — MIT, jsQR — Apache 2.0, Kenney modellari — CC0, Inter va Rubik — SIL OFL 1.1. Batafsil: [LICENSES.txt](LICENSES.txt).
