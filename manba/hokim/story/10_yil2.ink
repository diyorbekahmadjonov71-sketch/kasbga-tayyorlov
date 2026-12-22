// ---------------- KENGASH (har yil oxiri) ----------------

=== k_kengash ===
{yil}-yil yakuni. Tuman xalq deputatlari Kengashi sessiyasida hisobot berasiz. #kind:kengash #title:Kengash oldida hisobot #cam:hokimiyat
2023-yilgi Konstitutsiyadan beri hokim Kengashga raislik qilmaydi. Kengash raisi alohida saylanadi va hokimdan hisobot so'raydi. #karta:kengash
Hurmatli hokim, deputatlar savol beradi. #who:deputat
{
- yil == 1 && not suv:
  Sho'rko'lda 3 100 kishi hamon ichimlik suvisiz. Bu yil nega boshqa loyihalar ustun bo'ldi? #who:deputat #mood:worried
- yil == 1:
  Sho'rko'l suvi bo'yicha ish boshlangani yaxshi. Lekin markaz ko'chalari hali ham chuqur. Keyingi rejangiz qanday? #who:deputat
- yil == 2 && soxta_royxat:
  Kambag'al oilalar ro'yxatidan 60 oila «chiqarilgan», lekin ularning daromadi o'zgarmagan, degan murojaatlar bor. Izoh bering. #who:deputat #mood:angry
- yil == 2:
  Bog'cha va maktab o'rinlari bo'yicha qanday natijaga erishdik? Tug'ilish kamayayotgan bo'lsa, rejalar o'zgaradimi? #who:deputat
- yil == 3 && buyruq == "bajardi":
  Istiqlol bog'i yonidagi yer auksionsiz berilgani haqida aholi murojaatlari ko'p. Qaysi hujjat asosida berildi? #who:deputat #mood:angry
- yil == 3:
  Qish va sel mavsumidan xulosalaringiz qanday? Keyingi yil uchun tayyorgarlik bormi? #who:deputat
- yil == 4 && buyruq == "rad":
  Siz lavozimga sud qarori bilan qaytdingiz. Bu davrdagi bo'shliqni qanday to'ldirasiz? #who:deputat
- yil == 4:
  Tuman tergov ostida. Aholi ishonchini qanday tiklaysiz? #who:deputat #mood:angry
- else:
  Besh yillik natijalarni sarhisob qilsak bo'ladimi? #who:deputat
}
+ [Raqamlar bilan halol javob beraman: nima bo'ldi, nima bo'lmadi va keyingi qadamlar]
  ~ m("halol", 3)
  ~ g("keksa", 2)
  ~ g("oila", 2)
  ~ m("bosim", 3)
  Deputatlar hamma narsaga rozi emas, lekin hisobot ochiq bo'lgani qayd etildi. #who:deputat
+ [Yutuqlarni ko'rsataman, muammolarni oldingi rahbariyatga bog'layman]
  ~ m("halol", -3)
  ~ g("keksa", -2)
  ~ m("viloyat", 2)
  Zalda norozi shovqin. Bloger Madina «Hisobot emas, reklama» deb yozdi.
+ [Har bir mahalla uchun ochiq reja e'lon qilaman: muddat va mas'ul bilan]
  ~ m("halol", 2)
  ~ g("yosh", 2)
  ~ g("oila", 2)
  ~ m("bosim", 5)
  Deputatlar rejani ijro nazoratiga oldi. Endi har chorakda hisob berasiz. #who:deputat #mood:happy
- -> DONE

// ---------------- 2-YIL ----------------

=== v_gaz_ballon ===
Muqaddas opa, 58 yosh, Oqsoy mahallasi. #kind:qabul #title:Suyultirilgan gaz #cam:oqsoy
Mahallamiz tabiiy gazga ulanmagan. Ballon gaz shoxobchasida navbat ikki kun, narxi ham oshib ketdi. Uyda nevaram bor, chaqaloq. #who:muqaddas #mood:worried
Tumanda 3 600 xonadon gazlashtirilmagan. #who:nodira
* [Ijtimoiy xodim bilan ro'yxat tuzib, chaqaloqli va keksa oilalarga ballonni uyiga yetkazish tartibini joriy qilaman]
  ~ pul(-0.3)
  ~ g("keksa", 4)
  ~ g("oila", 3)
  Birinchi hafta 410 oilaga yetkazildi. Navbat ham qisqardi. #who:nodira
* [Hammaga hokimlik hisobidan ballon sotib olib beraman]
  ~ pul(-2.2)
  ~ g("keksa", 3)
  ~ g("oila", 2)
  ~ m("halol", -1)
  Mablag' tez tugadi, boshqa tumanlardan ham «bizga ham» degan murojaatlar keldi. #who:nodira #mood:worried
* [Gaz ta'minoti tashkilotiga murojaat yuboring, ular hal qiladi]
  ~ g("keksa", -4)
  ~ g("oila", -2)
  Muqaddas opa yig'lab chiqib ketdi.
- -> DONE

=== v_qarindosh ===
Jamshid, xolangizning o'g'li, 33 yosh. #kind:qabul #title:Qarindosh #cam:qabul
{ayol:Opa|Aka}, obodonlashtirish boshqarmasi boshlig'i o'rni bo'shabdi. Men qurilish institutini bitirganman, ishni bilaman. Bir og'iz gapingiz kifoya. #who:jamshid
* [Tayinlayman. O'zimizning odam ishonchli bo'ladi]
  ~ m("halol", -15)
  ~ keyin("n_qarindosh", 2)
  ~ karta("manfaat")
  Rahmat, {ayol:opa|aka}! Uyda hamma sizni duo qilyapti. #who:jamshid #mood:happy
* [Ochiq tanlovda qatnashsin. Men esa manfaatlar to'qnashuvini e'lon qilib, tanlovdan chetlanaman]
  ~ m("halol", 6)
  ~ karta("manfaat")
  Tanlovda uch nomzod bor edi. Jamshid ikkinchi o'rinni oldi. Uyda biroz xafagarchilik bo'ldi, lekin hujjatlar toza. #who:nodira
* [Yo'q, qarindoshlarim mening tizimimda ishlamaydi]
  ~ m("halol", 3)
  {ayol:Opa|Aka}, men ham fuqaroman-ku... Tanlovda qatnashish huquqim yo'qmi? #who:jamshid #mood:angry
  Qarindoshni taqiqlash shart emas. Muhimi u sizga bo'ysunmasin va siz uning tayinlovida qatnashmang. #who:nodira
- -> DONE

=== n_qarindosh ===
«Hokimning xolavachchasi boshqarma boshlig'i» #kind:yangilik #cam:hokimiyat
~ g("yosh", -4)
~ g("oila", -3)
~ m("viloyat", -4)
Odob-axloq komissiyasi manfaatlar to'qnashuvi haqida xabar berilmaganini aniqladi. Tayinlov qayta ko'rib chiqilmoqda.
-> DONE

=== m_bogcha_maktab ===
Ta'lim uchun 20 mlrd so'm bor. Nodira yangi demografik prognozni olib keldi. #kind:masala #title:Bog'chami yoki maktab? #cam:bogcha
Tug'ilish yiliga 3–4% kamaymoqda. 3–6 yoshli bolalar hozir 18 400, 2031-yilga taxminan 17 100 bo'ladi. Bog'cha qamrovi 71%, 80% ga chiqish uchun 1 650 o'rin kerak. #who:nodira #karta:demo
Maktabda esa boshqa manzara: 2019–2022-yillarda tug'ilgan katta avlod hozir maktabga kirmoqda. O'quvchilar yana 6–7 yil o'sadi, tanqislik 6 300 o'rin. #who:nodira #cam:maktab
Davlat bog'chasi 300 o'rin: 18 mlrd. Maktab ilovasi 600 o'rin: 18 mlrd. Kamida 150 o'rinli nodavlat bog'chalar uchun davlat 5 mlrd gacha, 7 yilga imtiyozli kredit beradi. Hokimlik faqat yer va kommunikatsiyani ta'minlaydi. #who:nodira #karta:mtt
* [Ikkita davlat bog'chasi (20 mlrd, 600 o'rin)]
  ~ bogcha = "davlat"
  ~ pul(-20)
  ~ ko("mtt", 3.2)
  ~ g("oila", 4)
  ~ qur("bogcha", "bogcha", 2)
  ~ keyin("n_maktab_smena", 4)
  Bog'cha navbati keskin qisqaradi. Maktablar esa uch smenada qoladi. #who:nodira
* [Maktab ilovasi (18 mlrd) va 2 ta nodavlat bog'cha uchun yer va kommunikatsiya (2 mlrd)]
  ~ bogcha = "hamkorlik"
  ~ pul(-20)
  ~ ko("maktab", 600)
  ~ ko("mtt", 1.6)
  ~ g("oila", 6)
  ~ g("tadbir", 3)
  ~ qur("bogcha", "bogcha", 3)
  Ikki tadbirkor kreditga ariza berdi. Davlat puli bilan ham maktab, ham bog'cha o'rni paydo bo'ladi. #who:nodira #mood:happy
  Cheklangan budjetda boshqalarning mablag'ini jalb qilish dastagi juda katta. #who:nodira
* [Bitta davlat bog'chasi (18 mlrd), qolganini zaxiraga]
  ~ bogcha = "bitta"
  ~ pul(-18)
  ~ ko("mtt", 1.6)
  ~ g("oila", 2)
  ~ qur("bogcha", "bogcha", 2)
  Ehtiyotkor yo'l. Lekin maktab muammosi joyida qoldi. #who:nodira
- -> DONE

=== n_maktab_smena ===
Ota-onalar: «Bolalarimiz kechki soat 6 da maktabdan qaytmoqda» #kind:yangilik #cam:maktab
~ sahna("crowd:maktab:angry:9:3-SMENA YETAR!")
~ g("oila", -6)
~ m("viloyat", -3)
14-maktabda uchinchi smena darslari qorong'ida tugamoqda. Ota-onalar maktab oldiga yig'ildi.
-> DONE

=== v_yoshlar_it ===
Zarina Ergasheva, 19 yosh, talaba. #kind:qabul #title:Dasturlash to'garagi #cam:qabul
Tumanda 40 ga yaqin yosh mustaqil dasturlashni o'rganyapmiz. Internet sekin, uchrashadigan joy yo'q. Eski kutubxona binosi bo'sh turibdi. #who:zarina #mood:happy
* [Kutubxona binosini IT-markazga aylantiramiz: ta'mir, internet, kompyuterlar (2 mlrd)]
  ~ pul(-2)
  ~ qur("it", "it", 2)
  ~ g("yosh", 6)
  ~ ko("ishsiz", -0.02)
  Zarina mahallalarda e'lon tarqatdi: birinchi oyda 160 kishi yozildi. #who:nodira #mood:happy
* [Binoni xususiy o'quv markaziga auksion orqali ijaraga beramiz, ular kurs ochadi]
  ~ pul(0.6)
  ~ g("yosh", 2)
  Kurslar ochildi, lekin pullik. Kam ta'minlangan oilalar yoshlari kira olmadi. #who:zarina
* [Hozir budjet yo'q, keyinroq]
  ~ g("yosh", -4)
  Zarina: «Unda biz ham Toshkentga ketamiz». #who:zarina #mood:worried
- -> DONE

=== v_qurilish_nizo ===
Ravshan Hamidov, 45 yosh, Navbahor mahallasi. #kind:qabul #title:Qo'shnining ikkinchi qavati #cam:navbahor
Qo'shnim ruxsatsiz ikkinchi qavat qurdi, ko'chaga 1,5 metr chiqib ketdi. Hovlimga quyosh tushmaydi, yomg'ir suvi menikiga oqadi. #who:ravshan #mood:angry
* [Qurilish inspeksiyasi tekshirsin: kadastr bo'yicha chegarani aniqlab, buzilgan qismini qonun bo'yicha olib tashlatamiz]
  ~ g("keksa", 2)
  ~ m("halol", 2)
  Inspeksiya ko'chaga chiqqan qismni buzishni buyurdi. Qo'shni sudga berdi, lekin hujjatlar toza. #who:nodira
* [Ikkalangizni chaqirib, mahalla raisi ishtirokida murosa qilamiz]
  ~ g("keksa", 1)
  Qo'shni tarnovni to'g'riladi, lekin qavat joyida qoldi. Murosa yarim adolat. #who:ravshan
* [Fuqarolik nizosi, sudga boring]
  ~ g("keksa", -2)
  Sud bir yil davom etadi... #who:ravshan #mood:angry
- -> DONE

=== m_gisht ===
Navbahor aholisi g'isht zavodidan shikoyat qilmoqda. #kind:masala #title:Tutun va ish o'rinlari #cam:zavod
~ sahna("smoke:1")
Poliklinika ma'lumoti: Navbahorda bolalarda nafas yo'llari kasalliklari bilan murojaat bir yilda 38% oshgan. Ekologiya inspeksiyasi zavodda filtrlar yo'qligini aniqladi. #who:nodira
Zavodda 140 kishi ishlaydi, yiliga 2,1 mlrd soliq to'laydi. #who:nodira
Hokim {ayol:opa|aka}, filtrga pulim yo'q. Yopsangiz, 140 oila ko'chada qoladi. #who:zavod_egasi #mood:worried
* [Faoliyatni sud orqali to'xtatish]
  ~ gisht = "yopildi"
  ~ sahna("smoke:0")
  ~ ko("havo", 8)
  ~ ko("ishsiz", 0.07)
  ~ g("oila", 4)
  ~ g("ishchi", -6)
  ~ g("tadbir", -3)
  Havo tozalandi. 140 ishchi esa yangi ish qidirmoqda. #who:nodira
* [6 oy muddat: filtr o'rnatish, havoni o'lchaydigan datchik va ochiq monitoring. Bajarilmasa, yopiladi]
  ~ gisht = "muddat"
  ~ ko("havo", 5)
  ~ g("oila", 2)
  ~ g("ishchi", 1)
  ~ g("tadbir", 1)
  ~ keyin("n_gisht_filtr", 2)
  Egasi bank krediti oldi. Datchik ko'rsatkichlari endi mahalla chatiga chiqadi. #who:nodira
* [Zavodni sanoat zonasiga ko'chirish uchun yer va qisman subsidiya (6 mlrd)]
  ~ gisht = "kochdi"
  ~ pul(-6)
  ~ ko("havo", 9)
  ~ g("oila", 4)
  ~ g("ishchi", 3)
  ~ g("tadbir", 2)
  ~ sahna("smoke:0")
  ~ qur("zavod_yangi", "zavod_yangi", 3)
  Qimmat, lekin ham havo, ham ish o'rinlari saqlanadi. #who:nodira #mood:happy
* [Hozircha tegmaymiz: ish o'rinlari muhimroq]
  ~ gisht = "tegmadi"
  ~ g("oila", -5)
  ~ g("keksa", -3)
  ~ g("ishchi", 2)
  ~ keyin("n_gisht_bola", 2)
  Navbahorliklar: «Bizning bolalarimiz sog'lig'i 140 ish o'rnidan arzonmi?» #who:karim #mood:angry
- -> DONE

=== n_gisht_filtr ===
G'isht zavodi filtr o'rnatdi: chang 70% kamaydi #kind:yangilik #cam:zavod
~ sahna("smoke:0")
~ ko("havo", 3)
~ g("oila", 2)
Mahalla chatidagi datchik ko'rsatkichlari 6 oyda me'yorga tushdi. Zavod ishchilari ishda qoldi.
-> DONE

=== n_gisht_bola ===
Navbahorda bolalar kasallanishi yana oshdi #kind:yangilik #cam:navbahor
~ g("oila", -4)
~ m("viloyat", -3)
~ sahna("crowd:navbahor:angry:8:TOZA HAVO!")
Ota-onalar viloyatga jamoaviy murojaat yo'lladi. Ekologiya qo'mitasi zavodga jarima soldi.
-> DONE

=== v_ayol_himoya ===
Saodat, 31 yosh. Ko'zida qora dog'. #kind:qabul #title:Yordam so'rab #cam:qabul
Erim ichadi va uradi. Qaynonam «sabr qil» deydi. Ikki bolam bor, ketadigan joyim yo'q. #who:saodat #mood:worried
* [Xotin-qizlar faoli va IIB bilan bog'layman: himoya orderi, vaqtinchalik boshpana va yuridik yordam]
  ~ g("oila", 2)
  ~ m("halol", 2)
  Profilaktika inspektori himoya orderi rasmiylashtirdi. Saodat bolalari bilan vaqtincha xavfsiz joyga joylashdi. #who:nodira
  Bunday holatda «oilaviy masala» deb qaytarish xavfli. Mutaxassislarga yo'naltirish kerak. #who:nodira
* [Mahalla raisi ikkalangizni yarashtirsin]
  ~ g("oila", -3)
  ~ m("halol", -3)
  Ikki haftadan keyin Saodat yana keldi, bu safar kasalxonadan. #who:nodira #mood:worried
* [Eringizni chaqirib, o'zim gaplashaman]
  ~ m("bosim", 4)
  Eri «uydagi gap uyda qolsin» dedi. Uyda vaziyat yomonlashdi. Siz mutaxassis emassiz. #who:nodira #mood:worried
- -> DONE

=== v_avtobus ===
Oqsoylik talabalar guruhi. #kind:qabul #title:Avtobus yo'q #cam:oqsoy
Kollejga 9 km. Avtobus ertalab bitta, kechqurun yo'q. Qizlar qorong'ida yo'lda qoladi. #who:talabalar #mood:worried
* [Yangi yo'nalish: tanlov orqali xususiy tashuvchi, hokimlik birinchi yil ziyonni qoplaydi (0,8 mlrd)]
  ~ pul(-0.8)
  ~ qur("bekat", "bekat", 1)
  ~ g("yosh", 4)
  ~ g("oila", 2)
  Kuniga 6 qatnov. Bir yildan keyin yo'nalish o'zini oqlay boshladi. #who:nodira
* [Kollej yotoqxonasida joy ajratishni so'rayman]
  ~ g("yosh", 1)
  Yotoqxonada 20 o'rin bor, talabalar esa 140 nafar. #who:talabalar
* [Taksi xizmatlari bor-ku]
  ~ g("yosh", -4)
  ~ g("oila", -2)
  Taksi kuniga 30 ming. Talaba stipendiyasidan ko'p. #who:talabalar #mood:angry
- -> DONE

=== m_kambagal ===
Viloyatdan topshiriq: chorak oxirigacha kambag'al oilalar soni 30% kamayishi kerak. #kind:masala #title:Ro'yxatni «tozalash» #cam:navbahor
Navbahor mahallasi raisi Karim aka maslahat bilan keldi.
Ro'yxatda 212 oila. Ochig'ini aytay: ulardan 60 tasini «kambag'allikdan chiqdi» deb yozamiz. Baribir yordam olib bo'lishgan. Hamma mahallalar shunday qilyapti. #who:karim
Haqiqatda esa shu chorakda daromadi oshgan oilalar 18 ta. #who:nodira #mood:worried
* [60 oilani ro'yxatdan chiqaramiz, ko'rsatkich bajarilsin]
  ~ soxta_royxat = true
  ~ m("viloyat", 8)
  ~ m("halol", -12)
  ~ keyin("n_soxta_royxat", 2)
  ~ karta("soxta")
  Viloyat sizni yig'ilishda maqtadi. #who:viloyat #mood:happy
* [Haqiqiy natija: 18 oila. Qolganlarga kasb, kredit va tomorqa bo'yicha aniq reja]
  ~ m("viloyat", -6)
  ~ m("halol", 6)
  ~ g("ishchi", 3)
  ~ ko("kambag", -0.3)
  ~ karta("soxta")
  Viloyatda tanqid eshitdingiz. Lekin keyingi chorakda yana 34 oila haqiqatan daromad topdi. #who:nodira
* [Viloyatga raqamlar bilan xat: real holat va 2 choraklik reja. Muddatni uzaytirishni so'rayman]
  ~ m("viloyat", -2)
  ~ m("halol", 4)
  ~ m("bosim", 5)
  ~ ko("kambag", -0.2)
  Javob keldi: «Reja ma'qul, lekin nazoratda». Raqam bilan gaplashsangiz, ba'zan tinglashadi. #who:nodira
- -> DONE

=== n_soxta_royxat ===
Qishda «kambag'allikdan chiqqan» oilalar nafaqasiz qoldi #kind:yangilik #cam:navbahor
~ g("oila", -5)
~ g("keksa", -4)
~ m("viloyat", -6)
~ sahna("crowd:navbahor:angry:10:BIZ HALI KAMBAG'ALMIZ")
Ro'yxatdan chiqarilgan oilalar ijtimoiy yordamdan mahrum bo'ldi. Bloger Madina ro'yxatlarni solishtirib chiqdi.
-> DONE

=== v_jurnalist ===
Madina Tursunova, «Bog'iston 24» blogeri. #kind:qabul #title:Tender hujjatlari #cam:qabul
Yo'l ta'miri bo'yicha shartnomalarni so'rayman: kim yutgan, qancha, qanday narxda. Rasmiy so'rovim bir oydan beri javobsiz. #who:madina
* [Barcha shartnomalarni ochiq ma'lumotlar portaliga joylaymiz. Bundan buyon har chorakda]
  ~ m("halol", 5)
  ~ g("yosh", 3)
  ~ m("viloyat", -1)
  ~ karta("ochiq")
  Madina tahlil qildi: ikki shartnomada narx bozordan 18% yuqori ekan. Pudratchi bilan qayta muzokara qilindi. #who:madina #mood:happy
* [Faqat umumiy summani beramiz]
  ~ g("yosh", -2)
  Umumiy summa hech narsani ko'rsatmaydi. Demak, nimanidir yashiryapsiz. #who:madina #mood:angry
* [Bloggerlarga hujjat berilmaydi]
  ~ m("halol", -4)
  ~ g("yosh", -4)
  ~ keyin("n_madina_post", 1)
  Yaxshi. Unda o'zimiz topamiz. #who:madina #mood:angry
- -> DONE

=== n_madina_post ===
«Hokimlik tender hujjatlarini yashirmoqda» #kind:yangilik #cam:hokimiyat
~ g("yosh", -3)
~ g("oila", -2)
Post 120 ming marta ko'rildi. Izohlarda eng ko'p takrorlangan so'z: «nega?».
-> DONE

=== v_itlar ===
14-maktab ota-onalar qo'mitasi raisi. #kind:qabul #title:Daydi itlar #cam:maktab
Maktab atrofida daydi itlar to'dasi yuribdi. O'tgan hafta bir bolani tishlab oldi. #who:otaona #mood:angry
* [Veterinariya xizmati bilan dastur: tutish, emlash, sterilizatsiya va boshpana]
  ~ pul(-0.6)
  ~ g("oila", 3)
  ~ g("yosh", 1)
  Uch oyda maktab atrofi tinchidi. Dastur keyingi yil ham davom etadi. #who:nodira
* [Ommaviy yo'q qilish]
  ~ g("oila", 1)
  ~ g("yosh", -4)
  ~ keyin("n_itlar", 1)
  Video ijtimoiy tarmoqlarga tarqaldi. #who:nodira #mood:worried
* [Bu veterinariyaning ishi, ularga xat yuboraman]
  ~ g("oila", -3)
  Xat ketdi. Itlar joyida. #who:otaona #mood:angry
- -> DONE

=== n_itlar ===
Itlarni yo'q qilish videosi tarqaldi #kind:yangilik #cam:maktab
~ g("yosh", -3)
~ m("viloyat", -3)
Hayvon huquqlari faollari norozilik bildirdi. Muammoning ildizi esa joyida: ko'cha itlari yana ko'paymoqda.
-> DONE

=== m_daraxt ===
Sharqiy yo'lni kengaytirish loyihasi viloyat mablag'i hisobidan boshlanmoqda. #kind:masala #title:140 ta chinor #cam:yol
Pudratchi: «Loyihada yo'l chetidagi 140 ta chinor va terak kesiladi. Ruxsat masalasini siz hal qilasiz». #who:pudratchi
Daraxtlarning ko'pi 40–60 yoshda. Muqobil loyiha, ya'ni yo'lni daraxtlar orasidan o'tkazish va velosiped yo'lagi, 3,5 mlrd qimmat va 2 oy kech. #who:nodira
Qimmatbaho daraxtlarni kesishga moratoriy muddatsiz. Daraxt kesishni nazarda tutuvchi mahalliy hokimiyat hujjatlarini qabul qilish taqiqlangan. #who:nodira #karta:daraxt
* [Kesishga ruxsat beraman, yo'l muddatida bitsin]
  ~ daraxt = "kesildi"
  ~ m("halol", -10)
  ~ g("keksa", -5)
  ~ g("yosh", -5)
  ~ m("viloyat", 3)
  ~ keyin("n_daraxt", 1)
  Arra ovozi ertalab boshlandi. Kechqurun ijtimoiy tarmoqlarda suratlar tarqaldi. #who:nodira #mood:worried
* [Loyihani o'zgartiramiz: daraxtlar qoladi, velosiped yo'lagi qo'shiladi (3,5 mlrd)]
  ~ daraxt = "saqlandi"
  ~ pul(-3.5)
  ~ ko("yol", -1)
  ~ g("yosh", 4)
  ~ g("keksa", 4)
  ~ m("viloyat", -2)
  ~ karta("yashil")
  Yo'l ikki oy kech bitdi, lekin soyali va chiroyli chiqdi. #who:nodira #mood:happy
* [Daraxtlarni boshqa joyga ko'chirib o'tkazamiz (1,2 mlrd)]
  ~ daraxt = "kochirildi"
  ~ pul(-1.2)
  ~ g("keksa", 1)
  ~ g("yosh", 1)
  Katta daraxtlarni ko'chirish qiyin: bir yildan keyin ularning 40 foizi tutdi. #who:nodira
- -> DONE

=== n_daraxt ===
Ekologiya inspeksiyasi: daraxtlar noqonuniy kesilgan #kind:yangilik #cam:yol
~ m("viloyat", -8)
~ m("halol", -4)
~ pul(-1)
Pudratchiga jarima solindi, ruxsat bergan mansabdorlarga nisbatan tekshiruv boshlandi. Har bir kesilgan daraxt o'rniga ko'chat ekish majburiyati yuklandi.
-> DONE
