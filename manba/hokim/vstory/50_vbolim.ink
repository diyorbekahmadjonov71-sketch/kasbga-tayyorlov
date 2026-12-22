// ---------------- DEPARTAMENTLARDA (vazirlik qavati bo'ylab) ----------------

=== t_gazna_navbat ===
G'aznachilik. Katta ekranda to'lovlar navbati. #kind:bolim #title:Kim birinchi? #xona:gazna
G'azna qoldig'i {gazna_t} trln. Bugun navbatda 9 trln to'lov: maosh, nafaqa, viloyatlarga transfert, pudratchilarga qarz, tashqi qarz foizi. Hammasini bugun o'tkaza olmaymiz. #who:farhod #mood:worried
Tashqi qarz foizini kechiktirib bo'lmaydi: bir kun kechiksa, defolt deb yozishadi. #who:aziza
+ [Tartib: qarz foizi, maosh va nafaqa, keyin transfertlar, oxirida pudratchilar]
  ~ ijro(0.03)
  ~ g("biznes", -2)
  To'g'ri tartib. Pudratchilar bir hafta kutadi. #who:farhod
+ [Pudratchilarni ham to'laymiz: ular ishchilarga oylik bera olmayapti]
  ~ bir("Pudratchilar qarzi yopildi", 1.2)
  ~ g("biznes", 3)
  Hamma mamnun. G'azna qoldig'i esa xavfli chiziqqa yaqinlashdi. #who:farhod #mood:worried
+ [To'lovlarni avtomatik kalendarga o'tkazamiz: har to'lovning muddati oldindan ma'lum bo'lsin]
  ~ islohot("gazna_kalendar")
  ~ ijro(0.04)
  ~ m("bosim", 2)
  Ikki oy ish, keyin har oyning kassa rejasi oldindan ko'rinadi. #who:farhod #mood:happy
- -> DONE

=== t_gazna_dekabr ===
G'aznachilik. Dekabr navbati ekranga sig'mayapti. #kind:bolim #title:Dekabr ko'chkisi #xona:gazna
O'tgan haftada bir vazirlik 40 ta yangi mashina uchun to'lov yubordi. Mashinalar mart oyida keladi, lekin pul hozir chiqsin deyapti: «aks holda yil oxirida pul kuyadi». #who:farhod
Kuyadigan pul — bu tejalgan pul. Lekin qoida shunday: yil oxirida ishlatilmagan mablag' qaytadi va kelasi yil smetasi kamayadi. #who:sanjar
+ [Qoidani o'zgartiramiz: tejalgan pulning yarmi kelasi yil o'sha tashkilotda qoladi]
  ~ islohot("dekabr")
  ~ tushum("Dekabr xaridlari kamaydi", 1)
  ~ ijro(0.03)
  Birinchi marta vazirliklar tejashdan manfaatdor bo'ladi. #who:sanjar #mood:happy
+ [Mashinalar xaridini to'xtataman]
  ~ tushum("Mashina xaridi to'xtatildi", 0.3)
  ~ g("hudud", -1)
  Vazirlik «vazir bizni nishonga oldi» dedi. #who:farhod
+ [Qoida — qoida: to'lov o'tsin]
  Pul ketdi. Mashinalar baharda keladi. #who:farhod
- -> DONE

=== t_gazna_soxta ===
G'aznachilikda bosh mutaxassis sizni kutib turibdi. #kind:bolim #title:Bir xil hisob raqam #xona:gazna
Tizim g'alati narsani ko'rsatdi: uchta turli tuman hokimligi «obodonlashtirish» uchun bitta firmaga to'lov qilgan. Firma uch oy oldin ochilgan, ustavida qurilish yo'q. #who:farhod
+ [To'lovlarni to'xtatib, ichki auditga va prokuraturaga]
  ~ ijro(0.03)
  ~ m("halol", 3)
  ~ g("hudud", -2)
  ~ tushum("Qaytarilgan mablag'", 0.2)
  Tekshiruv boshlandi. G'azna tizimiga yangi xavf belgisi qo'shildi. #who:bobur
+ [Tumanlarning o'z ishi, biz faqat to'lovchimiz]
  ~ m("halol", -3)
  ~ keyin("n_soxta_firma", 4)
  To'lovlar davom etdi. #who:farhod #mood:worried
- -> DONE

=== n_soxta_firma ===
«Tuman hokimliklaridan bir firmaga milliardlab so'm: g'aznachilik nega ko'rmadi?» #kind:yangilik
~ m("prezident", -4)
~ m("halol", -3)
~ g("aholi", -2)
Jurnalistik surishtiruv uch tumandan bitta firmaga o'tkazilgan to'lovlarni topdi. Iqtisodiyot va moliya vazirligi «to'lovlar qonuniy rasmiylashtirilgan» dedi.
-> DONE

=== t_gazna_kassa ===
G'aznachilikda kassa rejasi bo'yicha yig'ilish. #kind:bolim #title:Kassa rejasi #xona:gazna
Keyingi uch oyda tushum va to'lovlarni kunma-kun ko'rdik. Agar hozirgidek ketsa, g'azna qoldig'i {gazna < 8:bir oyda|uch oyda} xavfli darajaga tushadi. #who:farhod #mood:worried
+ [Ichki auksionlarni oldinga suramiz: qarzni oldinroq olamiz]
  ~ qarz("Ichki obligatsiyalar, oldindan", 4)
  ~ reyt(-1)
  Qimmatroq foizda, lekin g'azna to'ladi. #who:aziza
+ [Ixtiyoriy xarajatlarga 2 oy moratoriy]
  ~ tejash(2)
  ~ g("hudud", -2)
  Hokimlar qo'ng'iroq qiladi. #who:farhod
+ [Hozircha kuzatamiz]
  Mayli. Har dushanba raqamni sizga yuboraman. #who:farhod
- -> DONE

=== t_qarz_auksion ===
Davlat qarzi departamenti. Ekranda ichki obligatsiyalar auksioni. #kind:bolim #title:Auksion #xona:qarz
Bugun 3 trln so'mlik obligatsiya auksioni. Banklar {yuzs_t} foizdan yuqori so'rayapti. Agar taklifni qabul qilmasak, auksion bo'sh qoladi. #who:aziza
+ [Bozor narxida to'liq hajm]
  ~ qarz("Ichki obligatsiyalar", 3)
  G'azna to'ldi, foiz xarajati oshdi. #who:aziza
+ [Hajmni yarmiga qisqartiramiz, foizni ushlab qolamiz]
  ~ qarz("Ichki obligatsiyalar (yarim hajm)", 1.5)
  ~ reyt(1)
  Bozorga signal: hukumat har qanday narxda qarz olmaydi. #who:aziza #mood:happy
+ [Auksionni bekor qilamiz]
  ~ m("bosim", 2)
  G'aznachilik bu qarorni yoqtirmaydi. #who:farhod #mood:worried
- -> DONE

=== t_qarz_valyuta ===
Davlat qarzi departamenti. Tahlilchilar valyuta tarkibini ko'rsatmoqda. #kind:bolim #title:Qarz qaysi valyutada? #xona:qarz
Qarzning qariyb 80 foizi xorijiy valyutada. Kurs 10 foiz tushsa, qarz/YaIM bir necha punktga sakraydi. #who:aziza #mood:worried
+ [So'mdagi qarz ulushini yiliga 5 punktga oshirish strategiyasi]
  ~ islohot("som_bond")
  ~ reyt(2)
  ~ g("xalqaro", 2)
  Qimmatroq, lekin xavfsizroq. #who:aziza #mood:happy
+ [Valyuta xavfini xedjlash: qisman svop shartnomalari]
  ~ bir("Xedjlash xarajati", 0.3)
  ~ reyt(1)
  Sug'urta pul turadi. #who:aziza
- -> DONE

=== t_qarz_kafolat ===
Davlat qarzi departamenti. Davlat korxonalari kafolatlari reyestri. #kind:bolim #title:Yashirin qarzlar #xona:qarz
Davlat kafolati ostidagi qarzlar reyestri uch xil jadvalda yuritiladi, bittasi qo'lda. Qaysi korxona qachon to'lashini aniq ayta olmaymiz. #who:aziza #karta:kafolat
+ [Yagona elektron reyestr va choraklik xavf hisoboti]
  ~ islohot("soe_audit")
  ~ ijro(0.03)
  ~ reyt(1)
  Endi har kafolatning narxi ko'rinadi. #who:aziza #mood:happy
+ [Keyinroq, hozir budjet mavsumi]
  Jadvallar kutadi. Xavflar esa kutmaydi. #who:aziza
- -> DONE

=== t_budjet_smeta ===
Budjet departamenti. Stollar ustida smeta papkalari. #kind:bolim #title:Smetalar #xona:budjet
Bir vazirlik smetasida «xizmat safari» moddasi uch yilda to'rt baravar oshgan. Boshqasida bo'sh lavozimlar uchun ham maosh rejalashtirilgan. #who:jasurbek
+ [Barcha vazirliklar smetasini natijaga yo'naltirilgan formatga o'tkazamiz]
  ~ islohot("natija_budjet")
  ~ ijro(0.03)
  ~ xarajat("Smetalar tozalandi", -0.06, -1)
  ~ m("bosim", 2)
  Endi har modda yonida natija ko'rsatkichi turadi. #who:sanjar #mood:happy
+ [Shu ikki vazirlikni qisqartiramiz]
  ~ xarajat("Asossiz moddalar qisqartirildi", -0.02, -1)
  Tez va aniq. #who:jasurbek
- -> DONE

=== t_budjet_qoldiq ===
Budjet departamenti. Mahalliy budjetlar qoldiqlari jadvali. #kind:bolim #title:Ishlatilmagan pul #xona:budjet
Ba'zi viloyatlar hisobida yil boshida katta qoldiq turibdi, ayni paytda respublikadan transfert so'rayapti. #who:sanjar
+ [Transfertni qoldiqni hisobga olib beramiz]
  ~ xarajat("Transfertlar qoldiqqa qarab", -0.05, 12)
  ~ g("hudud", -3)
  ~ ijro(0.02)
  Viloyat moliya boshqarmalari norozi, lekin raqamlar aniq. #who:sanjar
+ [Hozircha tegmaymiz]
  ~ g("hudud", 1)
  Hokimlar bilan janjal kerak emas. #who:sanjar
- -> DONE

=== t_budjet_kechki ===
Budjet departamentida soat 19:40. Hamma hali o'z joyida. #kind:bolim #title:Kechki ofis #xona:budjet
~ sahna("tod:eve")
Vazir, kelasi haftadagi hukumat yig'ilishi uchun jadvallar. Siz ketmaguningizcha hech kim ketmaydi, o'zingiz bilasiz. #who:jasurbek #mood:worried
+ [Hamma uyga: qolgan ishni ertaga ertalab]
  ~ ochish("xodim_erkin")
  ~ ijro(0.01)
  ~ g("budjetchi", 1)
  Xodimlar bir zumda kompyuterlarni o'chirdi. Ertalab ish tezroq bo'ldi. #who:jasurbek #mood:happy
+ [Bugun hamma qoladi]
  ~ m("bosim", 3)
  ~ ijro(-0.02)
  ~ tayyor(5)
  ~ sahna("late:1")
  Kechki ovqat buyurtma qilindi. Uyda esa hech kim buyurtma qilmadi. #who:jasurbek
- -> DONE

=== t_budjet_dastur ===
Budjet departamenti. Davlat dasturlari ro'yxati. #kind:bolim #title:Dasturlar #xona:budjet
Hozir 300 dan ortiq davlat dasturi moliyalashtiriladi. Ularning qariyb uchdan birida natija ko'rsatkichi yo'q. #who:nigora
+ [Natijasiz dasturlarni yopish uchun ro'yxat tayyorlaymiz]
  ~ xarajat("Samarasiz dasturlar yopildi", -0.1, -1)
  ~ g("hudud", -2)
  ~ reyt(1)
  Har bir dasturning himoyachisi bor. Ro'yxat jangsiz o'tmaydi. #who:nigora
+ [Dasturlarni birlashtiramiz, yopmaymiz]
  ~ xarajat("Dasturlar birlashtirildi", -0.03, -1)
  Murosa. #who:nigora
- -> DONE

=== t_soliq_prognoz ===
Soliq-budjet siyosati departamenti. Daromadlar prognozi. #kind:bolim #title:Daromad prognozi #xona:soliq
Choraklik prognozni yangiladik. Daromadlar {gazna < 10:rejadan orqada|reja atrofida}. Inflyatsiya {infl_t} foiz. #who:shohruh
Hisob kitob bo'yicha, soliq imtiyozlari yiliga o'nlab trillion so'm daromadni «yeydi». #who:nigora
+ [Prognozni har oy ochiq e'lon qilamiz]
  ~ islohot("ochiqlik")
  ~ g("xalqaro", 2)
  Bozor uchun bashorat qilish osonlashadi. #who:shohruh
+ [Prognoz ichki hujjat bo'lib qolsin]
  Mayli. #who:shohruh
- -> DONE

=== t_soliq_imtiyoz ===
Soliq-budjet siyosati departamenti. Imtiyoz so'ragan xatlar qutisi. #kind:bolim #title:Imtiyozlar #xona:soliq
Bu oy 14 ta korxona soliq imtiyozi so'radi: hammasi «strategik». Uchtasining egasi bir xil odam. #who:shohruh #mood:worried
+ [Hech kimga individual imtiyoz yo'q: faqat qonundagi umumiy tartib]
  ~ islohot("imtiyoz_yoq")
  ~ daromad("Individual imtiyozlar to'xtatildi", 0.06, -1)
  ~ g("biznes", -1)
  ~ m("halol", 3)
  Adolatli. Lobbistlar boshqa yo'l qidiradi. #who:shohruh #mood:happy
+ [Eksportchilarga ruxsat, qolganlariga yo'q]
  ~ daromad("Eksport imtiyozlari", -0.02, -1)
  ~ g("biznes", 2)
  O'rtacha yo'l. #who:shohruh
- -> DONE

=== t_soliq_aksiz ===
Soliq-budjet siyosati departamenti. Aksiz stavkalari jadvali. #kind:bolim #title:Aksiz #xona:soliq
Tamaki va shirin ichimliklarga aksizni oshirsak, daromad oshadi va sog'liq yaxshilanadi. Lekin kontrabanda ham ko'payishi mumkin. #who:shohruh
+ [Aksizni 15 foiz oshiramiz, markirovkani kuchaytiramiz]
  ~ daromad("Aksiz oshirildi", 0.1, -1)
  ~ infl(0.2)
  ~ g("aholi", -1)
  Sog'liqni saqlash vaziri qo'ng'iroq qilib rahmat aytdi. #who:dilfuza
+ [Bu yil o'zgartirmaymiz]
  Barqarorlik ham siyosat. #who:shohruh
- -> DONE

=== t_xarid_mashina ===
Davlat xaridlari bo'limi. Stolda xizmat avtomobillari xaridi bo'yicha arizalar. #kind:bolim #title:Xizmat mashinalari #xona:xarid
Vazirliklar bu yil 1 200 ta yangi xizmat avtomobili so'radi. Ko'pchiligida eski mashinalar hali yuribdi. #who:bobur
+ [Xizmat avtomobillariga moratoriy: taksi va xizmat haqi]
  ~ xarajat("Avtomobil xaridiga moratoriy", -0.04, 12)
  ~ g("hudud", -2)
  ~ m("halol", 2)
  Kabinetlar ichida norozilik. Aholi esa bu yangilikni yoqtirdi. #who:bobur #mood:happy
+ [Faqat eskirganlari almashtiriladi]
  ~ xarajat("Xizmat avtomobillari", -0.01, 12)
  Mantiqiy. #who:bobur
- -> DONE

=== t_xarid_bitta ===
Davlat xaridlari bo'limi. Bitta yetkazib beruvchi. #kind:bolim #title:Bitta yetkazib beruvchi #xona:xarid
Bir viloyatda maktab ovqatlanishi uchun xaridlarning 90 foizi bitta firmaga ketgan. Narxlar bozordan 30 foiz yuqori. #who:bobur #karta:hisob_xarid
+ [Ochiq tanlov majburiy, natijalari internetda]
  ~ islohot("xarid")
  ~ xarajat("Maktab ovqati arzonladi", -0.02, -1)
  ~ g("aholi", 2)
  ~ m("halol", 2)
  Firma sudga berdi va yutqazdi. #who:bobur
+ [Viloyat bilan gaplashaman, xat kerak emas]
  ~ m("halol", -2)
  Viloyat hokimligi «hammasi qonuniy» deb javob berdi. #who:bobur #mood:worried
- -> DONE

=== t_xarid_it ===
Ichki audit. IT tizimlari xaridi. #kind:bolim #title:Uchta bir xil dastur #xona:xarid
Uch xil vazirlik bir xil vazifa uchun uchta alohida dastur buyurtma qilgan. Har biri 40 mlrd so'm. #who:bobur
+ [Yagona davlat platformasi: endi IT xaridi vazirlik kelishuvi bilan]
  ~ islohot("it_xarid")
  ~ tushum("Takror IT xaridlari to'xtatildi", 0.08)
  ~ ijro(0.02)
  Birinchi marta IT xaridlari ro'yxati tuzildi. #who:bobur #mood:happy
+ [Har vazirlik o'zi biladi]
  Mayli. #who:bobur
- -> DONE

=== t_ochiq_bot ===
«Ochiq budjet» markazi. Ekranda ovozlar real vaqtda o'sib bormoqda. #kind:bolim #title:Ovoz uchun pul #xona:ochiq #karta:tashabbus_ovoz
Ovoz berish boshlandi va Telegramda «har bir ovoz uchun 10 ming so'm» degan botlar paydo bo'ldi. Odamlar pul olmay qolib, bizga shikoyat yozmoqda. Ba'zi mahallalar bir kechada 20 ming ovoz to'pladi. #who:lola #mood:worried
+ [Shubhali ovozlarni bekor qilish va hududni vaqtincha cheklash]
  ~ islohot("ochiq_halol")
  ~ g("aholi", 2)
  ~ g("hudud", -3)
  ~ m("halol", 3)
  Uchta tuman ovoz berishdan vaqtincha chetlatildi. Ular norozi, qolganlar mamnun. #who:lola #mood:happy
+ [Ogohlantirish e'lon qilamiz, natijalarni o'zgartirmaymiz]
  ~ g("aholi", -1)
  Ogohlantirish chiqdi. Botlar yangi nom bilan qaytdi. #who:lola
+ [Ovoz berishni bir kishi — bir ovoz: shaxs tasdig'i bilan]
  ~ islohot("ochiq_halol")
  ~ bir("Tizimni yangilash", 0.05)
  ~ g("aholi", 3)
  ~ ijro(0.02)
  Ovozlar kamaydi, lekin har biri haqiqiy. #who:lola #mood:happy
- -> DONE

=== t_ochiq_komissiya ===
«Ochiq budjet» markazi. Loyiha qabul qilish bosqichi. #kind:bolim #title:Asossiz rad etish #xona:ochiq #karta:tashabbus
Ba'zi tumanlarda ishchi komissiyalar fuqarolarning loyihalarini asossiz rad etgan, o'zlariga yoqqanlarini esa mezonlarga zid bo'lsa ham o'tkazgan. #who:lola #mood:worried
+ [Shu tumanlarni ovoz berishdan to'xtatib, loyihalarni qayta ko'rib chiqtiramiz]
  ~ islohot("ochiq_halol")
  ~ g("aholi", 3)
  ~ g("hudud", -3)
  ~ m("halol", 2)
  Komissiyalar loyihalarni qayta ko'rib chiqdi. Ovoz berish tiklandi. #who:lola #mood:happy
+ [Komissiyalarga ogohlantirish xati]
  ~ g("hudud", 1)
  Xat ketdi. #who:lola
- -> DONE

=== t_kol_intizom ===
Kollegiya zali. Departament boshliqlari ijro intizomi bo'yicha. #kind:kollegiya #title:Ijro intizomi #xona:kollegiya
~ sahna("board:10")
Vazirlik topshiriqlarining qariyb chorak qismi muddatida bajarilmagan. Sabab: bir topshiriq uchun uchta mas'ul, oxirida hech kim. #who:sanjar
+ [Har topshiriqqa bitta mas'ul va muddat, haftalik nazorat]
  ~ ijro(0.05)
  ~ m("bosim", 2)
  Jadval bitta sahifaga sig'di. #who:sanjar #mood:happy
+ [Kechikkan departamentlarga hayfsan]
  ~ ijro(0.02)
  ~ g("budjetchi", -1)
  Qo'rquv vaqtincha ishlaydi. #who:sanjar
- -> DONE
