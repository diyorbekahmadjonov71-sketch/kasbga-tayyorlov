// ---------------- VILOYATLARGA SAFAR ----------------

=== s_navoiy ===
Navoiy. Togʻ-kon kombinati maydonchasi. Vazir va yordamchilar viloyat hokimi bilan konga keldi. #kind:safar #title:Navoiy: dividend va yangi kon #viloyat:navoiy #joy:kon
Xush kelibsiz, vazir. Viloyat budjeti asosan shu kombinatga suyanadi. Bugun ular sizga bir taklif bilan chiqmoqchi. #who:vh_navoiy #mood:happy
Yangi kon ochish uchun bu yilgi dividendni davlatga emas, investitsiyaga qoldirishni so'raymiz. Uch yildan keyin ishlab chiqarish ikki baravar bo'ladi, soliq ham shunga yarasha. #who:kon_v
Davlat korxonalaridan budjetga tushadigan dividendlarning katta qismi togʻ-kon sohasidan keladi. Bu yil uni bermasak, taqchillik ko'tariladi. #who:aziza #karta:soe46
+ [Dividendning yarmi budjetga, yarmi yangi konga]
  ~ tushum("Dividend (yarmi)", 3)
  ~ osish(0.2)
  ~ g("hudud", 2)
  Murosa. Kombinat ham, g'azna ham to'liq rozi emas. #who:vh_navoiy
+ [Dividend to'liq budjetga: hozir g'aznaga kerak]
  ~ tushum("Kombinat dividendi", 6)
  ~ g("hudud", -3)
  ~ osish(-0.1)
  G'azna to'ldi. Kon esa yana bir yil kutadi. #who:kon_v #mood:worried
+ [To'liq investitsiyaga, lekin loyiha xalqaro audit va ochiq tender bilan]
  ~ islohot("soe_audit")
  ~ osish(0.4)
  ~ reyt(1)
  ~ g("xalqaro", 2)
  Bu yil budjet kamroq oladi. Kelajakda — ko'proq, agar loyiha halol bo'lsa. #who:aziza
- Samolyot kechqurun Toshkentga qaytdi.
-> DONE

=== s_sirdaryo ===
Guliston. Viloyat ko'p tarmoqli tibbiyot markazi. #kind:safar #title:Sirdaryo: tibbiy sug'urta #viloyat:sirdaryo #joy:shifoxona
Davlat tibbiy sug'urtasi birinchi bo'lib bizning viloyatda sinovdan o'tgan. Endi uni kengaytirish so'ralmoqda, lekin pul yetmayapti. #who:vh_sirdaryo #karta:tibbiy_sugurta
Kafolatlangan paket bo'yicha har bir xizmat uchun jamg'armadan pul olamiz. Lekin tarif xarajatni qoplamaydi: dori va jihoz o'z hisobimizdan. Shifokorlar ketib qolmoqda. #who:shifokor_v #mood:worried
+ [Kafolatlangan paket tarifini 20 foiz oshiramiz]
  ~ xarajat("Tibbiy sug'urta tariflari", 0.06, -1)
  ~ g("budjetchi", 3)
  ~ g("aholi", 2)
  Shifoxonalar nafas oladi. Paketni boshqa viloyatlarga yoyish qimmatroq bo'ladi. #who:shifokor_v #mood:happy
+ [Tarif o'zgarmaydi, avval xarajatlar auditi]
  ~ ijro(0.02)
  ~ g("budjetchi", -2)
  Audit uch oy oladi. Bosh shifokor jim qoldi. #who:shifokor_v
+ [Tizimni yana uchta viloyatga kengaytiramiz, tarifni qayta hisoblab]
  ~ xarajat("Tibbiy sug'urta kengaydi", 0.15, -1)
  ~ g("aholi", 4)
  ~ g("budjetchi", 2)
  ~ reyt(-1)
  Katta qadam. Uni har yili moliyalashtirish kerak bo'ladi. #who:sanjar #mood:worried
- -> DONE

=== s_fargona ===
Farg'ona. Mahalla guzari. «Tashabbusli budjet» ovoz berish bosqichi qizigan payt. #kind:safar #title:Farg'ona: tashabbusli budjet #viloyat:fargona #joy:mahalla #karta:fargona_ovoz
Vazir, mahallamiz yo'l uchun loyiha kiritdi. Komissiya «mezonga to'g'ri kelmaydi» deb rad etdi. Qo'shni mahallaning xuddi shunday loyihasi esa ovozga o'tdi. #who:ona_v #mood:angry
Komissiya qarorlarini qayta ko'rib chiqishga tayyormiz. Faqat butun viloyatni ovozdan to'xtatmang. #who:vh_fargona #mood:worried
Rad etilgan loyihalarning uchdan biri asossiz rad etilganga o'xshaydi. #who:lola
+ [Shahar bo'yicha ovozni vaqtincha to'xtatib, barcha loyihalarni qayta ko'rib chiqtiramiz]
  ~ islohot("ochiq_halol")
  ~ g("aholi", 4)
  ~ g("hudud", -3)
  ~ m("halol", 2)
  Ikki haftadan keyin ovoz berish tiklandi. Saodat opaning mahallasi ham ro'yxatda. #who:lola #mood:happy
+ [Faqat shu loyihani qayta ko'rib chiqing]
  ~ g("aholi", 1)
  Bitta mahalla xursand. Qolganlari hamon kutmoqda. #who:ona_v
+ [Komissiya qarori yakuniy]
  ~ g("aholi", -4)
  ~ m("halol", -2)
  Saodat opa videoni telefonda yozib oldi. #who:matbuot #mood:worried
- -> DONE

=== s_qoraqalpogiston ===
Nukus atrofi. Cho'l chetidagi qishloq. Ichimlik suvi minorasi bo'sh. #kind:safar #title:Qoraqalpog'iston: ichimlik suvi #viloyat:qoraqalpogiston #joy:kanal
Bu qishloqqa suv haftada ikki kun keladi. Orol bo'yida yer ostidagi suv sho'r, ichib bo'lmaydi. Magistral quvur loyihasi yillardan beri qog'ozda. #who:vh_qoraqalpogiston #mood:worried
Bolalar sho'r suvdan kasal bo'lmoqda. Biz suvni bochkada sotib olamiz. #who:ona_v #mood:sad
Quvur loyihasi qimmat. Xalqaro taraqqiyot banklari imtiyozli kredit beradi, lekin tayyorgarlik bir yil oladi. #who:aziza
+ [Imtiyozli kredit bilan magistral quvur, tayyorgarlikni tezlashtiramiz]
  ~ qarz("Ichimlik suvi loyihasi, imtiyozli kredit", 4)
  ~ g("aholi", 4)
  ~ g("hudud", 3)
  ~ g("xalqaro", 2)
  Uzoq, lekin arzon pul. Qishloqqa suv ikki yildan keyin keladi. #who:aziza
+ [Hoziroq budjetdan tozalash qurilmalari va suv tashish]
  ~ bir("Suv tozalash qurilmalari", 0.8)
  ~ g("aholi", 5)
  ~ m("prezident", 2)
  Bir oyda qurilmalar o'rnatildi. Muammoning ildizi esa qoldi. #who:vh_qoraqalpogiston #mood:happy
+ [Ikkalasi ham: kredit va vaqtincha qurilmalar]
  ~ qarz("Ichimlik suvi loyihasi", 4)
  ~ bir("Vaqtincha suv tozalash", 0.5)
  ~ g("aholi", 6)
  ~ g("hudud", 3)
  Qimmat, lekin to'g'ri. #who:sanjar
- -> DONE

=== s_samarqand ===
Samarqand. Tarixiy markaz yonidagi qurilish maydoni. #kind:safar #title:Samarqand: turizm va mehmonxonalar #viloyat:samarqand #joy:qurilish
Turistlar soni o'smoqda, mehmonxonalar yetishmaydi. Investorlar besh yillik soliq imtiyozi va arzon kredit so'ramoqda. #who:vh_samarqand #mood:happy
Imtiyoz bersangiz, uch yilda yigirma mehmonxona quramiz. Bermasangiz, investitsiya qo'shni davlatlarga ketadi. #who:tadbirkor_v
Imtiyozlar yiliga o'nlab trillion so'm daromadni yeydi. Har biri samaradorligini isbotlashi kerak. #who:shohruh
+ [Imtiyoz yo'q, lekin turistik yig'imni mahalliy budjetda qoldirib, infratuzilmaga yo'naltiramiz]
  ~ islohot("imtiyoz_yoq")
  ~ g("hudud", 3)
  ~ g("biznes", -1)
  Hokim xursand: yo'l va kanalizatsiya uchun o'z pulimiz bo'ladi. #who:vh_samarqand #mood:happy
+ [Uch yillik imtiyoz, faqat ish o'rni va investitsiya majburiyati bilan]
  ~ daromad("Mehmonxonalarga imtiyoz", -0.03, 36)
  ~ osish(0.2)
  ~ g("biznes", 4)
  Shartnomada har bir mehmonxonaning majburiyati yozildi. Bajarmasa, imtiyoz qaytariladi. #who:shohruh
+ [Besh yillik to'liq imtiyoz]
  ~ daromad("Mehmonxonalarga to'liq imtiyoz", -0.06, 60)
  ~ g("biznes", 6)
  ~ m("halol", -2)
  Investorlar bayram qildi. Ulardan biri hokimning qarindoshi ekani keyin ma'lum bo'ldi. #who:matbuot #mood:worried
- -> DONE

=== s_surxondaryo ===
Termiz. Chegara oldidagi xalqaro savdo markazi. #kind:safar #title:Surxondaryo: chegara savdosi #viloyat:surxondaryo #joy:bozor
Savdo markazi orqali yuk aylanmasi o'sdi, lekin omborlar va bojxona postlari eskirgan. Yuk mashinalari chegarada kunlab turadi. #who:vh_surxondaryo
Har kuni kutish — pul. Biz yuklarni boshqa yo'lga burishni o'ylayapmiz. #who:tadbirkor_v #mood:worried
+ [Bojxona postini kengaytirish va elektron navbat: budjetdan]
  ~ bir("Chegara posti va elektron navbat", 1.2)
  ~ daromad("Savdo o'sdi: bojxona tushumi", 0.05, -1)
  ~ g("biznes", 4)
  ~ osish(0.1)
  Bir yildan keyin xarajat o'zini qoplaydi. #who:nigora #mood:happy
+ [DXSH: xususiy operator quradi, yig'im oladi]
  ~ g("biznes", 2)
  ~ g("xalqaro", 2)
  ~ reyt(-1)
  Budjetdan pul ketmaydi, lekin yig'im narxi savol tug'diradi. #who:aziza
+ [Hozircha kutamiz: viloyat o'z mablag'i bilan]
  ~ g("hudud", -3)
  ~ g("biznes", -2)
  Yuk mashinalari navbati qisqarmadi. #who:vh_surxondaryo #mood:worried
- -> DONE

=== s_namangan ===
Namangan. Uch smenada ishlaydigan maktab. #kind:safar #title:Namangan: maktab o'rinlari #viloyat:namangan #joy:maktab
Aholi zich, bolalar ko'p. Bu maktab 900 o'ringa qurilgan, o'qiyotgani 2 400. Kichik sinflar kechki soat oltigacha o'qiydi. #who:direktor_v #mood:worried
Viloyatda yana o'nlab maktab kerak. Budjetdan har yili bir-ikkitasini qurish mumkin. #who:vh_namangan
+ [DXSH maktablar: xususiy quruvchi, davlat 15 yil ijara to'laydi]
  ~ xarajat("DXSH maktablar ijarasi", 0.05, -1)
  ~ g("aholi", 4)
  ~ g("budjetchi", 2)
  ~ reyt(-1)
  Ikki yilda o'n maktab. Ijara esa 15 yil har oy keladi. #who:aziza
+ [Budjetdan uchta maktab, kelasi yilgi investitsiya dasturiga]
  ~ kelasi("exp", 0.003)
  ~ g("aholi", 2)
  ~ g("budjetchi", 1)
  Kamroq, lekin qarzsiz. #who:sanjar
+ [Mavjud maktablarga qo'shimcha binolar: tez va arzon]
  ~ bir("Qo'shimcha o'quv binolari", 0.6)
  ~ g("aholi", 3)
  Uchinchi smena olib tashlandi. #who:direktor_v #mood:happy
- -> DONE

=== s_jizzax ===
Jizzax. Erkin iqtisodiy zona. Ko'p sexlar yopiq turibdi. #kind:safar #title:Jizzax: imtiyozlar samaradorligi #viloyat:jizzax #joy:zavod
Zonadagi korxonalar soliq va bojxona imtiyozlarini olgan. Lekin rejadagi ish o'rinlarining yarmi ham yaratilmagan. #who:shohruh
Bizga elektr va gaz kerak. Ulanish bo'lmasa, ishlab chiqarish qanday bo'lsin? #who:zavod_v #mood:angry
Infratuzilmaga pul ajratilgan edi. Qayerga ketganini tekshiryapmiz. #who:vh_jizzax #mood:worried
+ [Majburiyatini bajarmagan korxonalardan imtiyozlarni qaytarib olamiz]
  ~ islohot("imtiyoz_yoq")
  ~ daromad("Imtiyozlar qaytarildi", 0.04, -1)
  ~ g("biznes", -2)
  ~ m("halol", 3)
  Uchta korxona sudga berdi. Qolganlari ishlay boshladi. #who:shohruh #mood:happy
+ [Avval infratuzilma: elektr va gaz ulanishi budjetdan]
  ~ bir("Erkin zona infratuzilmasi", 1)
  ~ osish(0.2)
  ~ g("biznes", 3)
  Ulanishdan keyin uchta sex ochildi. #who:zavod_v #mood:happy
+ [Infratuzilma pulining sarflanishini Hisob palatasi tekshirsin]
  ~ ijro(0.03)
  ~ keyin("n_jizzax_audit", 3)
  Auditorlar keyingi haftada keladi. #who:hisob
- -> DONE

=== n_jizzax_audit ===
«Hisob palatasi: erkin zona infratuzilmasi uchun ajratilgan mablag'ning bir qismi boshqa maqsadlarga sarflangan» #kind:yangilik
~ tushum("Undirilgan mablag'", 0.3)
~ m("halol", 2)
~ g("aholi", 2)
Audit natijasida bir necha mas'ul shaxsga nisbatan ish qo'zg'atildi, mablag'ning bir qismi qaytarildi.
-> DONE

=== s_xorazm ===
Xorazm. Sug'orish kanali va nasos stansiyasi. #kind:safar #title:Xorazm: suv va nasoslar #viloyat:xorazm #joy:kanal
Daryo quyi oqimida suv kam. Nasoslar eski, elektr xarajati katta. Yozda dehqonlar suvni navbat bilan oladi. #who:vh_xorazm
O'tgan yozda paxtam yarmi suvsiz qoldi. Tomchilatib sug'orishga o'tmoqchiman, lekin pul yo'q. #who:fermer_v #mood:worried
+ [Tomchilatib sug'orishga subsidiya: fermer xarajatining yarmi]
  ~ xarajat("Suvni tejash subsidiyasi", 0.03, 24)
  ~ g("aholi", 2)
  ~ osish(0.1)
  Abdurahmon aka birinchi bo'lib ariza yozdi. #who:fermer_v #mood:happy
+ [Nasos stansiyalarini almashtirish: imtiyozli kredit]
  ~ qarz("Nasos stansiyalari", 2)
  ~ xarajat("Elektr tejaldi", -0.02, -1)
  ~ g("hudud", 3)
  Yangi nasoslar keyingi bahorda ishga tushadi. #who:aziza
+ [Suv taqsimotini raqamli hisoblagichlar bilan nazorat qilamiz]
  ~ bir("Suv hisoblagichlari", 0.2)
  ~ ijro(0.02)
  ~ g("aholi", 1)
  Endi kim qancha suv olgani ko'rinadi. #who:nigora
- -> DONE

=== s_qashqadaryo ===
Qarshi. Viloyat moliya boshqarmasi. #kind:safar #title:Qashqadaryo: mahalliy budjet #viloyat:qashqadaryo #joy:mahalla
Viloyatda neft-gaz bor, lekin soliqlarning katta qismi respublika budjetiga ketadi. Mahalliy budjetda maosh fondi ham zo'rg'a yetmoqda. #who:vh_qashqadaryo #mood:worried
Qishloq maktablarida o'qituvchi yetishmaydi: maosh past, yo'l uzoq. #who:direktor_v
+ [Mahalliy budjetga ulush normativini oshiramiz]
  ~ xarajat("Viloyatga qo'shimcha ulush", 0.08, -1)
  ~ g("hudud", 5)
  ~ g("budjetchi", 2)
  ~ reyt(-1)
  Hokim xursand. Boshqa viloyatlar ham shuni so'raydi. #who:vh_qashqadaryo #mood:happy
+ [Ulush o'zgarmaydi, lekin qishloq o'qituvchilariga maqsadli ustama]
  ~ xarajat("Qishloq o'qituvchilariga ustama", 0.03, -1)
  ~ g("budjetchi", 3)
  Pul to'g'ri odamga boradi. #who:sanjar
+ [Avval mahalliy daromadni oshiring: yer va mol-mulk solig'i bazasi]
  ~ islohot("raqamli_soliq")
  ~ g("hudud", -2)
  Hokim jim qoldi. Yer reyestrini tozalash bir yil oladi. #who:shohruh
- -> DONE

=== s_andijon ===
Andijon. Sanoat zonasidagi avtomobil butlovchi qismlar zavodi. #kind:safar #title:Andijon: zavod va eksport #viloyat:andijon #joy:zavod
Eksport buyurtmasi bor, lekin aylanma mablag' yetmaydi. Bank davlat kafolati bilan kredit beradi. 1 200 kishi ishlaydi. #who:zavod_v
Viloyatda ish o'rinlari kam, yoshlar chet elga ketmoqda. Zavod yopilsa, katta zarba. #who:vh_andijon #mood:worried
+ [Kafolat beramiz, eksport tushumi garov bo'ladi]
  ~ soe_kafolat = true
  ~ g("hudud", 3)
  ~ g("biznes", 2)
  ~ osish(0.1)
  ~ reyt(-1)
  Zavod ishladi. Kafolat budjet hujjatlarida yana bir qator bo'ldi. #who:aziza
+ [Kafolat yo'q: eksportni sug'urtalash agentligi va tijorat krediti]
  ~ g("biznes", 1)
  ~ g("xalqaro", 1)
  Qimmatroq, lekin davlat xavfni o'ziga olmaydi. #who:aziza
+ [Zavodga bir martalik subsidiya]
  ~ bir("Zavodga subsidiya", 0.4)
  ~ g("hudud", 4)
  ~ m("halol", -1)
  Bugun yordam berdik. Ertaga boshqa zavodlar ham keladi. #who:sanjar #mood:worried
- -> DONE

=== s_buxoro ===
Buxoro. Tarixiy markaz. Qishda issiqlik ta'minoti uzilib qoladi. #kind:safar #title:Buxoro: issiqlik va eski tarmoqlar #viloyat:buxoro #joy:mahalla
Issiqlik tarmoqlari 40 yillik. Har qishda quvur yoriladi, ko'p qavatli uylar sovuq qoladi. Turistlar ham mehmonxonalarda shikoyat qilyapti. #who:vh_buxoro
O'tgan qishda nevaralarim uch kun paltoda uxladi. #who:ona_v #mood:sad
+ [Tarmoqlarni almashtirish: uch yillik dastur, budjetdan]
  ~ xarajat("Issiqlik tarmoqlari dasturi", 0.06, 36)
  ~ g("aholi", 4)
  ~ g("hudud", 2)
  Har yili bir mahalla. #who:sanjar
+ [Har bir uyga alohida qozon: subsidiya bilan]
  ~ bir("Individual qozonlarga subsidiya", 0.5)
  ~ g("aholi", 3)
  ~ infl(0.05)
  Tez, lekin gaz iste'moli oshadi. #who:nigora
+ [Hozircha avariya ta'miri]
  ~ bir("Avariya ta'miri", 0.1)
  ~ g("aholi", -3)
  Keyingi qish yana shu suhbat bo'ladi. #who:vh_buxoro #mood:worried
- -> DONE

=== s_toshkent_v ===
Toshkent viloyati. Sanoat shaharchasi yonidagi mahalla. Havoda chang. #kind:safar #title:Toshkent viloyati: ekologiya #viloyat:toshkent_v #joy:zavod
Kombinat kengaymoqda, mahallada chang va shovqin ko'paydi. Odamlar ko'chirishni yoki kompensatsiyani so'ramoqda. #who:vh_toshkent_v #mood:worried
Kengayish loyihasi mamlakat uchun muhim. Lekin chang filtrlari loyihada keyingi bosqichga qoldirilgan. #who:zavod_v
+ [Filtrlar birinchi bosqichda bo'lmasa, budjetdan hech qanday kafolat yo'q]
  ~ islohot("yashil")
  ~ g("aholi", 4)
  ~ g("xalqaro", 2)
  ~ osish(-0.1)
  Loyiha uch oyga kechikdi, lekin filtrlar birinchi bo'lib o'rnatildi. #who:zavod_v
+ [Ekologik to'lovni oshirib, pulni mahallaga yo'naltiramiz]
  ~ daromad("Ekologik to'lov", 0.04, -1)
  ~ g("aholi", 2)
  ~ g("biznes", -1)
  Mahallada yangi poliklinika va bog' qurildi. Chang esa qoldi. #who:vh_toshkent_v
+ [Loyiha muhim, kutib turamiz]
  ~ osish(0.2)
  ~ g("aholi", -4)
  Mahalla faollari Prezident virtual qabulxonasiga yozdi. #who:matbuot #mood:worried
- -> DONE
