// ---------------- 1-YIL (2027) ----------------

=== c_dori ===
Sog'liqni saqlash vaziri kabinetingizga shoshib kirdi. #kind:kabinet #title:Dori uchun pul
Budjetda dori va vaksinalarga mablag' ikki baravar oshirilgan, rahmat. Lekin narxlar ham oshdi: tuman shifoxonalarida insulin va onkologik dorilar mart oyiga yetmaydi. Yana 2,5 trln kerak. #who:sogliq #mood:worried #karta:dori
Zaxira jamg'armasida pul bor, lekin yil endi boshlandi. Hozir sarflasak, yozgi favqulodda holatga hech narsa qolmaydi. #who:sanjar
+ [Zaxira jamg'armasidan 2,5 trln: dori kutib turmaydi]
  ~ bir("Dori-darmon, zaxira jamg'armasidan", 2.5)
  ~ g("aholi", 4)
  ~ g("budjetchi", 2)
  ~ m("prezident", 2)
  Shifoxonalarda navbat qisqardi. Zaxira esa yupqalashdi. #who:sanjar
+ [Markazlashgan xarid orqali tejash: pul emas, narx muammosi]
  ~ islohot("dori_xarid")
  ~ bir("Dori, markazlashgan xarid", 1.2)
  ~ g("aholi", 2)
  ~ ijro(0.02)
  Xarid tizimini o'zgartirish uch oy oladi, lekin dorilar 20 foiz arzonlashadi. #who:bobur #mood:happy
+ [Yo'q: vazirlik o'z smetasi ichida qayta taqsimlasin]
  ~ g("aholi", -3)
  ~ g("budjetchi", -2)
  ~ keyin("n_dori_yoq", 2)
  Vazir indamay chiqib ketdi. #who:dilfuza #mood:worried
- -> DONE

=== n_dori_yoq ===
«Tuman shifoxonalarida insulin yetishmayapti» #kind:yangilik
~ g("aholi", -4)
~ m("prezident", -3)
Bemorlar dorini xususiy dorixonalardan qimmatiga sotib olmoqda. Sog'liqni saqlash vazirligi «moliyalashtirish yetarli emas» dedi.
-> DONE

=== c_qqs ===
Tadbirkorlar assotsiatsiyasi raisi Bahodir Sultonov uchrashuv so'radi. #kind:kabinet #title:QQS qaytmayapti
Vazir, eksportchilarning QQSi oylab qaytmayapti. Pul aylanmada emas, davlat hisobida yotibdi. Ba'zilar kredit olib ish haqi to'layapti. Agar shunday davom etsa, biz aylanmadan 6 foiz soliqqa o'tishni so'raymiz. #who:tadbirkor #mood:angry #karta:qqs12
Soliqchilar ehtiyot: noto'g'ri qaytarilgan QQS uchun javobgarlik bor. Soxta hisobvaraq-fakturalar bilan «QQS yaratish» sxemalari ham ko'p. #who:shohruh
+ [Avtomatik qaytarish: xavfsiz to'lovchilarga 2 kunda, tekshiruv keyin]
  ~ qqs("tez")
  ~ qqs_yol = "tez"
  ~ g("biznes", 6)
  ~ osish(0.2)
  ~ keyin("t_qqs_sxema", 5)
  Tadbirkorlar uchun bu yilning eng yaxshi yangiligi. Soxta sxemalar ham buni eshitdi. #who:shohruh #karta:qqs_avto
+ [Qaytarish muddatini 15 kunga qisqartiramiz, lekin kameral tekshiruv qoladi]
  ~ qqs("odatiy")
  ~ qqs_yol = "odatiy"
  ~ g("biznes", 3)
  ~ ijro(0.02)
  O'rtacha yo'l: kechikish qisqaradi, xavf nazoratda. #who:shohruh
+ [Budjet qiyin: qaytarishni hozircha sekinlashtiramiz]
  ~ qqs("sekin")
  ~ qqs_yol = "sekin"
  ~ g("biznes", -6)
  ~ osish(-0.2)
  ~ m("halol", -2)
  Bu yashirin qarz: davlat tadbirkorning pulini ishlatmoqda. Bahodir aka buni matbuotga aytadi. #who:nigora #mood:worried
- -> DONE

=== t_qqs_sxema ===
Soliq qo'mitasidan shoshilinch xat: avtomatik qaytarish orqali soxta korxonalar zanjiri topildi. #kind:kabinet #title:Soxta QQS
Bitta viloyatda 125 mlrd so'mlik QQS «yaratishga» urinish aniqlandi. Pulning bir qismi qaytarib bo'lingan. #who:soliq_q #mood:worried
+ [Avtomatik tizimni to'xtatmaymiz, skoring va xavf mezonlarini kuchaytiramiz]
  ~ islohot("qqs_skoring")
  ~ g("biznes", 1)
  ~ ijro(0.02)
  Halol tadbirkor jabr ko'rmaydi, soxtalari filtrdan o'tmaydi. #who:soliq_q
+ [Avtomatik qaytarishni vaqtincha to'xtatamiz]
  ~ qqs("odatiy")
  ~ g("biznes", -5)
  Hamma bitta soxta zanjir uchun jazolandi. #who:shohruh #mood:worried
- -> DONE

=== c_xvf_tarif ===
XVF missiyasi vazirlikda. Kollegiya zalida taqdimot. #kind:xalqaro #title:XVF missiyasi
Iqtisodiyot kuchli o'smoqda. Lekin energiya tariflari hali xarajatni qoplamaydi: farqni budjet subsidiya bilan to'ldiradi. Biz tariflarni bosqichma-bosqich oshirishni va eng muhtojlarga maqsadli yordamni tavsiya qilamiz. #who:xvf #karta:xvf_tarif
Bu yil yirik subsidiyalarga 29,2 trln rejalashtirilgan. Gazga subsidiya kamaygan, lekin hali katta. #who:nigora #karta:subsidiya
Tarifni oshirsak, inflyatsiya ko'tariladi va odamlar buni darhol sezadi. Oshirmasak, subsidiya qarz bilan to'lanadi. #who:energetika
+ [Tariflar 10 foizga oshadi, muhtoj oilalarga kompensatsiya]
  ~ tarif(1)
  ~ tarif_oshdi = true
  ~ xarajat("Energiya subsidiyasi qisqardi", -0.18, -1)
  ~ xarajat("Muhtojlarga kompensatsiya", 0.04, -1)
  ~ g("aholi", -4)
  ~ g("xalqaro", 5)
  ~ reyt(3)
  Inflyatsiya bir necha oy yuqori bo'ladi. Lekin subsidiya teshigi kichrayadi. #who:xvf #mood:happy #karta:kompensatsiya
+ [Tarif inflyatsiya darajasida, 10 foizdan oshmaydi: amaldagi tartib]
  ~ tarif(0.5)
  ~ xarajat("Energiya subsidiyasi", -0.06, -1)
  ~ g("aholi", -1)
  ~ g("xalqaro", 1)
  Mavjud tartib bo'yicha. Missiya «sekin» deb yozadi. #who:energetika #karta:tarif10
+ [Bu yil tariflarga tegmaymiz]
  ~ g("aholi", 2)
  ~ g("xalqaro", -5)
  ~ reyt(-2)
  ~ xarajat("Energiya subsidiyasi o'sdi", 0.08, -1)
  Missiya hisobotida «islohot to'xtadi» degan jumla paydo bo'ladi. #who:xvf #mood:worried
- -> DONE

=== c_kafolat ===
«Milliy energiya» AJ boshqaruv raisi davlat kafolati so'rab keldi. #kind:kabinet #title:Davlat kafolati
Yangi elektr stansiyasi uchun xorijiy bankdan 800 mln dollar kredit olmoqchimiz. Bank davlat kafolatini so'rayapti. Kafolat bo'lmasa, foiz 3 punktga qimmat. #who:energo_aj
Kafolat — bu yashirin qarz. Kompaniya to'lay olmasa, budjet to'laydi. Bu kompaniya oxirgi ikki yil zararda. #who:aziza #mood:worried #karta:soe46
+ [Kafolat beramiz: elektr kerak]
  ~ soe_kafolat = true
  ~ g("hudud", 2)
  ~ osish(0.2)
  ~ reyt(-2)
  ~ keyin("c_kafolat_tolov", 14)
  Shartnoma imzolandi. Kafolat budjet hujjatlarida «shartli majburiyat» qatorida turadi. #who:aziza
+ [Kafolat yo'q: avval xalqaro audit (MHXS), keyin o'zi bozordan olsin]
  ~ islohot("soe_audit")
  ~ g("xalqaro", 4)
  ~ reyt(2)
  ~ osish(-0.1)
  Kompaniya norozi, lekin Evrobond chiqarish uchun o'zi ham audit qilishi kerak edi. #who:aziza #mood:happy #karta:kafolat
+ [Kafolat beramiz, lekin tariflar va boshqaruv islohoti sharti bilan]
  ~ soe_kafolat = true
  ~ islohot("soe_audit")
  ~ g("xalqaro", 2)
  ~ keyin("c_kafolat_tolov", 18)
  Shartlar qog'ozda yaxshi. Bajarilishini kim nazorat qiladi? #who:nigora
- -> DONE

=== c_kafolat_tolov ===
«Milliy energiya» AJ kafolatlangan kreditning navbatdagi to'lovini to'lay olmasligini bildirdi. #kind:inqiroz #title:Kafolat ishga tushdi
Kompaniyaning hisobida pul yo'q. Bank kafolatchidan, ya'ni bizdan 1,8 trln so'm talab qilmoqda. To'lamasak, butun mamlakat reytingi tushadi. #who:aziza #mood:worried
+ [To'laymiz va kompaniya rahbariyatini almashtirishni talab qilamiz]
  ~ bir("Kafolat bo'yicha to'lov", 1.8)
  ~ reyt(-1)
  ~ g("xalqaro", 1)
  Pul ketdi. Bu safar nima uchun ketganini hamma ko'rdi. #who:aziza
+ [To'laymiz, lekin summani kompaniyaga qarz sifatida yozamiz]
  ~ bir("Kafolat bo'yicha to'lov", 1.8)
  Qog'ozda qarz. Amalda bu pul qaytmasligini hamma biladi. #who:nigora
- -> DONE

=== c_bogiston ===
Videoqo'ng'iroq: Bog'iston tumani hokimi. #kind:qongiroq #title:Tumandan qo'ng'iroq
Vazir, assalomu alaykum. Maktab va bog'chalarga qishga ko'mir olishimiz kerak, tuman budjetida pul yetmayapti. Majburiy xarajatlar budjetni yilning o'rtasida yeb bo'ldi. Viloyat «vazirlikka murojaat qiling» dedi. #who:bogiston #mood:worried
Hududlarga transfertlar vazirlik orqali o'tadi. Lekin bitta tumanga bersak, ertaga 200 ta tuman qo'ng'iroq qiladi. #who:sanjar #karta:transfert
+ [Ko'mir uchun maqsadli transfert: faqat maktab va bog'chalarga]
  ~ bir("Bog'iston tumaniga transfert", 0.05)
  ~ g("hudud", 3)
  ~ transfert = transfert + 1
  Rahmat! Bolalar qishni issiq o'tkazadi. #who:bogiston #mood:happy
+ [Barcha tumanlar uchun qishki isitish mezonini ishlab chiqamiz]
  ~ xarajat("Qishki isitish transferti, mezon bo'yicha", 0.15, 4)
  ~ g("hudud", 5)
  ~ ijro(0.02)
  Bitta qo'ng'iroq butun mamlakat uchun qoida bo'ldi. #who:sanjar #mood:happy
+ [Tuman o'z budjeti ichida hal qilsin]
  ~ g("hudud", -4)
  Tushundim. Unda boshqa xarajatlarni qisqartiramiz. #who:bogiston #mood:worried
- -> DONE

=== c_oltin ===
Oktyabr. Jahon bozorida oltin narxi keskin oshdi. #kind:kabinet #title:Oltin narxi
Oltin bo'yicha soliq va dividendlardan rejadan ortiq 6 trln kelishi kutilmoqda. Vazirliklar allaqachon «qo'shimcha pul bor ekan» deb xat yozmoqda. #who:nigora #mood:happy
Narx doim baland turmaydi. Oxirgi o'n yilda u bir necha marta tushgan. #who:aziza
+ [Ortiqcha tushumni Tiklanish jamg'armasiga: qora kunlar uchun]
  ~ tushum("Oltindan qo'shimcha tushum", 6)
  ~ bir("Jamg'armaga o'tkazildi", 4)
  ~ reyt(3)
  ~ g("xalqaro", 3)
  ~ g("hudud", -2)
  Hech kim xursand emas, faqat keyingi vazir. #who:aziza #mood:happy
+ [Qarzni muddatidan oldin qaytaramiz]
  ~ tushum("Oltindan qo'shimcha tushum", 6)
  ~ bir("Qarzni oldindan qaytarish", 4)
  ~ reyt(2)
  Foiz xarajati kelasi yildan kamayadi. #who:aziza
+ [Maktab va shifoxonalar qurilishiga sarflaymiz]
  ~ tushum("Oltindan qo'shimcha tushum", 6)
  ~ bir("Ijtimoiy obyektlar", 6)
  ~ g("aholi", 3)
  ~ g("hudud", 3)
  ~ m("prezident", 2)
  Tantanali ochilishlar bo'ladi. Narx tushganda esa yangi binolarning kommunal xarajati qoladi. #who:nigora
- -> DONE

=== c_hisob_xarid ===
Hisob palatasi auditori xulosani shaxsan olib keldi. #kind:kabinet #title:Davlat xaridlari auditi
G'aznachilikda ro'yxatdan o'tgan xarid shartnomalarining yarmidan ko'pi raqobatsiz, to'g'ridan-to'g'ri tuzilgan. Narxlar bozordan 20–40 foiz yuqori bo'lgan holatlar bor. #who:hisob #karta:xarid59
Bu yil to'qqiz oyda xaridlarda o'n sakkiz mingdan ortiq qoidabuzarlik topildi. Biz natijani Prezident Administratsiyasiga ham yuboramiz. #who:hisob #karta:hisob_xarid
+ [To'g'ridan-to'g'ri shartnomani g'aznachilik ro'yxatdan o'tkazmaydi: faqat qonundagi istisnolar]
  ~ islohot("xarid")
  ~ xarajat("Xaridlarda tejash", -0.12, -1)
  ~ g("hudud", -3)
  ~ m("halol", 4)
  ~ reyt(1)
  Vazirliklar «ish to'xtaydi» deb qichqiradi. Ikki oydan keyin narxlar tushadi. #who:bobur #mood:happy
+ [Har bir vazirlikka ichki audit topshirig'i beramiz]
  ~ ijro(0.03)
  ~ m("halol", 1)
  Qog'oz ko'payadi, natija sekin. #who:bobur
+ [Xulosani yumshatishni so'rayman: vazirlik obro'si muhim]
  ~ m("halol", -6)
  ~ m("prezident", -2)
  Auditor ko'zoynagini yechdi: «Biz xulosani yumshatmaymiz, vazir». #who:hisob #mood:angry
- -> DONE

=== c_pensiya ===
Dekabr. Pensiya va nafaqalarni indeksatsiya qilish masalasi. #kind:hukumat #title:Pensiyalar
Inflyatsiya {infl_t} foiz atrofida. Pensiyalarni kamida shuncha oshirmasak, pensionerlar real daromadni yo'qotadi. Bu Pensiya jamg'armasiga transfertni oshiradi. #who:pa
+ [Inflyatsiyaga teng: 7 foiz]
  ~ xarajat("Pensiya indeksatsiyasi", 0.13, -1)
  ~ g("aholi", 3)
  Pensionerlar xarid quvvatini saqlaydi. #who:pa
+ [Inflyatsiyadan yuqori: 12 foiz, eng kam pensiyalarga ustama]
  ~ xarajat("Pensiya oshirildi", 0.24, -1)
  ~ g("aholi", 6)
  ~ m("prezident", 3)
  ~ reyt(-1)
  Mahallalarda minnatdorlik. G'aznada esa har oy 0,24 trln qo'shimcha chiqim. #who:farhod #mood:worried
+ [Faqat eng kam pensiyalar oshadi, qolganlari keyin]
  ~ xarajat("Eng kam pensiyalar", 0.05, -1)
  ~ g("aholi", -2)
  Arzon, lekin pensionerlar norozi. #who:pa
- -> DONE
