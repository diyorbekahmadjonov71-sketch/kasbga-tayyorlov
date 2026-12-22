// ---------------- 2-YIL (2028) ----------------

=== c_otkazma ===
Fevral. Qo'shni mamlakatlardan pul o'tkazmalari keskin kamaydi: u yerda iqtisodiy inqiroz, migrantlar uyga qaytmoqda. #kind:inqiroz #title:Pul o'tkazmalari tushdi
Iste'mol kamayadi, demak QQS va aksiz tushumi ham tushadi. Taxminan olti oy davomida daromad 5 foizga kam bo'lishi mumkin. So'm ham bosim ostida. #who:nigora #mood:worried
Qaytgan migrantlar ish so'rab bandlik markazlariga kelmoqda. Hokimlar jamoat ishlari uchun pul so'rayapti. #who:sanjar
~ shok("daromad", -0.05, 6)
~ shok("kurs", 0.008, 4)
+ [Jamoat ishlari va kasbga o'qitish dasturi (1,5 trln)]
  ~ bir("Qaytgan migrantlar uchun jamoat ishlari", 1.5)
  ~ g("aholi", 4)
  ~ g("hudud", 3)
  ~ osish(0.2)
  Ishsizlik o'sishi sekinlashdi. Taqchillik esa tezlashdi. #who:sanjar
+ [Xarajatni ham tushum bilan birga qisqartiramiz: 4 oy tejash]
  ~ tejash(4)
  ~ g("aholi", -3)
  ~ g("xalqaro", 3)
  ~ reyt(1)
  Budjet muvozanatda, ko'chalarda esa noroziliklar ko'paydi. #who:nigora
+ [Hech narsa qilmaymiz: inqiroz o'tib ketadi]
  ~ g("aholi", -2)
  ~ m("prezident", -3)
  Inqiroz o'tdi, lekin uni boshqarmaganimiz esda qoldi. #who:dilfuza #mood:worried
- -> DONE

=== c_kurs ===
Markaziy bank raisining o'rinbosari bilan maxfiy uchrashuv. #kind:kabinet #title:So'm bosim ostida
So'm bir oyda 4 foizga qadrsizlandi. Bu tashqi qarzni so'mda oshiradi. Biz foiz stavkasini ko'tarishimiz mumkin, lekin budjet ham yordam berishi kerak: xarajatlarni oshirmang. #who:mb
Tashqi qarzning katta qismi dollarda. Kurs 10 foiz tushsa, qarz/YaIM bir necha punktga oshadi. #who:aziza #mood:worried
+ [Byudjet xarajatlarini shu yil o'smaydi, deb rasmiy e'lon qilamiz]
  ~ tejash(3)
  ~ infl(-0.4)
  ~ reyt(2)
  ~ g("budjetchi", -2)
  Bozor xabarni ijobiy qabul qildi. Kurs barqarorlashdi. #who:mb #mood:happy
+ [So'mdagi qarzga o'tamiz: bu yil yangi tashqi qarz faqat so'mda]
  ~ islohot("som_bond")
  ~ reyt(1)
  ~ g("xalqaro", 2)
  Qimmatroq, lekin kurs xavfi kamayadi. #who:aziza
+ [Bu Markaziy bankning ishi, biz aralashmaymiz]
  ~ shok("kurs", 0.006, 4)
  ~ infl(0.6)
  Markaziy bank yolg'iz qoldi. Kurs yana ikki oy tushdi. #who:mb #mood:worried
- -> DONE

=== c_dxsh ===
Viloyat hokimi davlat-xususiy sheriklik loyihasini olib keldi. #kind:kabinet #title:DXSH shifoxona
Xususiy kompaniya 500 o'rinli shifoxona quradi, davlat esa 20 yil har yili ijara to'laydi. Bugun budjetdan bir so'm ham ketmaydi! #who:viloyat #mood:happy
Bugun ketmaydi, lekin 20 yil ketadi. Ijara jami qurilish narxidan uch baravar qimmat. Bu ham qarz, faqat statistikada ko'rinmaydi. #who:aziza #mood:worried
DXSH majburiyatlari uchun alohida chegara bor: 6 mlrd dollar. #who:nigora #karta:qarz_limit
+ [Imzolaymiz: shifoxona kerak]
  ~ dxsh = "ha"
  ~ xarajat("DXSH shifoxona ijarasi", 0.06, -1)
  ~ g("hudud", 4)
  ~ g("aholi", 2)
  ~ reyt(-1)
  Lenta kesiladi. Ijara to'lovi har oy keladi. #who:aziza
+ [Shartlarni qayta ko'rib chiqamiz: narx tahlili va raqobatli tanlov]
  ~ dxsh = "tanlov"
  ~ ijro(0.02)
  ~ g("hudud", -1)
  ~ g("xalqaro", 2)
  Tanlovda uch kompaniya qatnashdi. Ijara 35 foizga arzonladi. #who:aziza #mood:happy
  ~ xarajat("DXSH shifoxona ijarasi (tanlov bilan)", 0.04, -1)
+ [Yo'q: oddiy budjet loyihasi sifatida, navbatda]
  ~ dxsh = "yoq"
  ~ g("hudud", -4)
  Viloyat hokimi rahbariyatga yozadi. #who:dilfuza #mood:worried
- -> DONE

=== c_xususiy ===
Davlat aktivlarini boshqarish agentligi bilan birga davlat bankining ulushini sotish masalasi. #kind:kabinet #title:Xususiylashtirish
Bankning davlatga tegishli ulushiga xalqaro tanlov o'tkazsak, 5–6 trln tushadi, lekin 9 oy ketadi. #who:aziza
Kechqurun telefoningizga notanish raqamdan xabar keldi: «Ulushni bizning fondga to'g'ridan-to'g'ri sotsangiz, sizni ham unutmaymiz. Dubaydagi kvartira masalasi hal». #who:dilfuza #mood:worried
+ [Ochiq xalqaro tanlov, maslahatchi bilan]
  ~ xususiy_yol = "tanlov"
  ~ keyin("n_xususiy_ok", 6)
  ~ m("halol", 4)
  ~ g("xalqaro", 4)
  Tanlov e'lon qilindi. Xabar yuborgan raqam endi javob bermayapti. #who:aziza
+ [Tezroq: to'g'ridan-to'g'ri sotamiz, «minnatdorchilik»dan voz kechmayman]
  ~ xususiy_yol = "qora"
  ~ xususiy(3)
  ~ pora(2000)
  ~ pora_oldi = pora_oldi + 1
  ~ m("halol", -25)
  ~ keyin("m_pora_fosh", 14)
  Pul budjetga tushdi. Sizning ismingiz esa bitta fondning hujjatlarida qoldi. #who:dilfuza #mood:worried
+ [Sotishni kechiktiramiz: bank hali o'zgartirilmagan]
  ~ g("xalqaro", -2)
  Agentlik rejasini bir yilga surdi. #who:aziza
- -> DONE

=== n_xususiy_ok ===
«Davlat bankining ulushi xalqaro tanlovda sotildi» #kind:yangilik
~ xususiy(5.5)
~ reyt(2)
~ g("xalqaro", 3)
Tanlovda to'rt xalqaro investor qatnashdi. Tushgan mablag' budjet taqchilligini moliyalashtirishga yo'naltiriladi.
-> DONE

=== c_shaffof ===
Avgust. AQSh Davlat departamentining fiskal shaffoflik hisoboti chiqdi. #kind:kabinet #title:Fiskal shaffoflik
Hisobotda yozilgan: yirik davlat korxonalarining qarzlari to'liq oshkor qilinmaydi, tashqi kreditlar shartlari e'lon qilinmaydi. Investorlar savol bermoqda. #who:aziza #karta:shaffoflik
Shaffoflik bepul emas: har bir oshkor qilingan raqamga keyin javob berishga to'g'ri keladi. #who:sanjar
+ [Davlat korxonalari qarzi va kredit shartlarini har chorak e'lon qilamiz]
  ~ islohot("ochiqlik")
  ~ reyt(3)
  ~ g("xalqaro", 5)
  ~ g("aholi", 2)
  ~ m("bosim", 3)
  Birinchi hisobot chiqqan kuni bloger va iqtisodchilar savollarini yog'dirdi. Ikki oydan keyin esa xorijiy investorlar ko'paydi. #who:aziza #mood:happy
+ [Faqat umumiy raqamlar, korxonalar kesimisiz]
  ~ reyt(1)
  ~ g("xalqaro", 1)
  Yarim qadam. Keyingi hisobotda ham shu jumla turadi. #who:aziza
+ [Bu tijorat siri, e'lon qilmaymiz]
  ~ reyt(-2)
  ~ g("xalqaro", -4)
  Investorlar qarzni qimmatroq baholaydi. #who:aziza #mood:worried
- -> DONE

=== c_oqituvchi ===
Oktyabr. Qashqadaryodagi bir maktab o'qituvchisi vazirlik qabulxonasiga kelib, vazir bilan gaplashishni so'radi. #kind:kabinet #title:O'qituvchining xati
Vazir, men 22 yildan beri dars beraman. Oyligim 5 million. Kvartira ijarasi 3 million. Yosh o'qituvchilar ketib qolmoqda: bozorda sotuvchi ko'proq oladi. Biz faqat «vaqtida to'lanadi» degan va'dani emas, yashashga yetadigan maoshni so'raymiz. #who:oqituvchi #mood:worried
Barcha o'qituvchilar maoshini 15 foiz oshirish yiliga taxminan 7 trln. #who:sanjar
+ [Kelasi yil 15 foiz: budjetda joy topamiz]
  ~ xarajat("O'qituvchilar maoshi +15%", 0.58, -1)
  ~ g("budjetchi", 7)
  ~ g("aholi", 3)
  ~ reyt(-1)
  Zarifa opa yig'lab yubordi. Siz esa boshqa joydan 7 trln qidirishingiz kerak. #who:dilfuza
+ [Qishloq va olis hududlardagi o'qituvchilarga ustama: maqsadli]
  ~ xarajat("Olis hududlar o'qituvchilariga ustama", 0.18, -1)
  ~ g("budjetchi", 4)
  ~ g("hudud", 2)
  Pul eng kerakli joyga boradi. Shahar o'qituvchilari kutib turadi. #who:sanjar
+ [Hozir imkon yo'q, maktablar o'z daromadini topsin]
  ~ g("budjetchi", -6)
  ~ g("aholi", -2)
  Zarifa opa indamay chiqib ketdi. Ertasi kuni uning xati ijtimoiy tarmoqda tarqaldi. #who:dilfuza #mood:worried
- -> DONE

=== c_pudratchi ===
Qurilish kompaniyasi egasi kabinetga «kichik sovg'a» bilan kirdi. #kind:kabinet #title:Sovg'a
Vazir, viloyatdagi yo'l loyihasi kelasi yil budjetiga kirsa, butun mamlakat yutadi. Bu esa sizga — hurmat belgisi. Stol ustiga qalin konvert qo'ydi. #who:pudratchi #mood:happy
+ [Konvertni qaytaraman va Korrupsiyaga qarshi kurashish agentligiga xabar beraman]
  ~ m("halol", 8)
  ~ g("aholi", 2)
  ~ m("bosim", 3)
  Pudratchi rangi o'chdi. Agentlik bir haftada tekshiruv boshladi. #who:dilfuza #mood:happy
+ [Qaytaraman, lekin hech kimga aytmayman]
  ~ m("halol", 2)
  Konvert qaytdi. Pudratchi boshqa eshikni taqillatadi. #who:dilfuza
+ [Olaman va loyihani ro'yxatga kiritaman]
  ~ pora(1500)
  ~ pora_oldi = pora_oldi + 1
  ~ m("halol", -20)
  ~ xarajat("Yo'l loyihasi (pudratchi)", 0.08, 12)
  ~ keyin("m_pora_fosh", 16)
  Konvert sumkangizga tushdi. Kamera yo'q edi. Ehtimol. #who:dilfuza #mood:worried
- -> DONE

=== c_qarindosh ===
Dekabr. Qishloqdan Akbar tog'a keldi. #kind:kabinet #title:Qarindosh
Jiyanim, o'g'lim iqtisodchi bo'lib bitirdi. Vazirlikda biror o'rin topilmaydimi? Begona emas-ku, o'zimizniki. #who:qarindosh #mood:happy
Bo'sh lavozimlar faqat ochiq tanlov orqali to'ldiriladi. #who:dilfuza
+ [Ochiq tanlovda qatnashsin, hammadek]
  ~ m("halol", 3)
  ~ baxt(-2)
  Tog'a xafa bo'ldi. Oila davrasida bu gap uzoq aylanadi. #who:qarindosh #mood:angry
+ [Tanlovsiz olaylik, bitta o'rin muammo emas]
  ~ m("halol", -6)
  ~ ijro(-0.02)
  ~ keyin("n_qarindosh_fosh", 8)
  Xodimlar orasida gap tarqaldi: «vazirning jiyani». #who:dilfuza #mood:worried
+ [Xususiy sektorda tanishlarim orqali joy topishga yordam beraman]
  ~ m("halol", -1)
  ~ baxt(2)
  O'rtacha yo'l. Tog'a mamnun. #who:qarindosh
- -> DONE

=== n_qarindosh_fosh ===
«Vazirlikda tanish-bilishchilik: vazirning jiyani tanlovsiz ishga olingan» #kind:yangilik
~ m("halol", -6)
~ m("prezident", -4)
~ g("aholi", -3)
Bloger Madina Tursunova vazirlikdagi ishga qabul qilish hujjatlarini e'lon qildi. Vazirlik izoh bermadi.
-> DONE
