// ---------------- KORRUPSIYA, KATTA LOYIHALAR, MAJLISLAR, BAYRAM, CHALG'ITUVCHI TAKLIFLAR ----------------

// ===== Korrupsiya: buzilgan kompyuterlar va «ortib qolgan» pul =====
=== k_kompyuter ===
Hokimlikdagi 14 ta kompyuter bir haftada ishdan chiqdi: elektr kuchlanishi sakrab, bloklar kuydi. #kind:masala #title:Kompyuterlar ta'miri #cam:hokimiyat
Ta'mirga zaxira jamg'armadan 120 million so'm ajratildi. Pudratchi «Kompyuter Servis» MChJ ishni uch kunda bitirdi. #who:nodira
Hokim, ish tayyor. Aslida 70 millionga tushdi: bloklarni ulgurji oldik. Qolgan 50 millionni... hujjatda «to'liq sarflandi» deb yozamiz. Bu sizning ulushingiz, ofisga kichik minnatdorchilik. #who:kompyuterchi #mood:happy
Bunday «qoldiq» moliya bo'limi hisobotida ko'rinmaydi. Lekin har bir chek va dalolatnoma Hisob palatasi tekshiruvida ochiladi. #who:nodira #mood:worried
+ [Konvertni olaman. Hech kim bilmaydi]
  ~ kompyuter = "oldi"
  ~ hamyon(50)
  ~ pora(50)
  ~ m("halol", -14)
  ~ keyin("n_kompyuter_fosh", 4)
  Rahmat, hokim. Keyingi xaridlarda ham biz bilan ishlaysiz-a? #who:kompyuterchi #mood:happy
+ [Qolgan 50 million budjetga qaytarilsin, dalolatnoma haqiqiy summa bilan qayta yozilsin]
  ~ kompyuter = "qaytardi"
  ~ pul(0.05)
  ~ m("halol", 5)
  ~ karta("xarid")
  Pudratchi yuzini burishtirdi, lekin hujjatni qayta yozdi. Moliya bo'limi qoldiqni zaxira jamg'armaga qaytardi. #who:nodira #mood:happy
+ [Qoldiqqa 14-maktab informatika xonasiga kompyuter olinsin, xarid ochiq tanlov orqali]
  ~ kompyuter = "maktab"
  ~ m("halol", 3)
  ~ g("yosh", 3)
  ~ g("oila", 2)
  ~ karta("xarid")
  Informatika xonasiga 9 ta kompyuter keldi. O'qituvchi Gulnora opa rasmini ijtimoiy tarmoqqa joylab, rahmat aytdi. #who:nodira #mood:happy
- -> DONE

=== n_kompyuter_fosh ===
«Kompyuter ta'miri: 120 million qayerga ketdi?» #kind:yangilik #cam:hokimiyat
~ m("halol", -6)
~ m("viloyat", -5)
~ g("yosh", -4)
Hisob palatasi tekshiruvi ta'mir narxi bozor narxidan 1,7 baravar qimmat yozilganini aniqladi. Pudratchi «summani hokimlik aytgan» dedi. Ish prokuraturaga yuborildi.
-> DONE

// ===== Korrupsiya: 2-o'rinbosar tenderlarda pul olyapti =====
=== o_orinbosar1 ===
Kech soat 7. Nodira Qosimova eshikni yopib, past ovozda gapirdi. #kind:masala #title:O'rinbosar haqida mish-mish #cam:hokimiyat
Hokim, uchta tadbirkor alohida-alohida bir xil gapni aytdi: qurilish va kommunal bo'yicha o'rinbosaringiz Baxtiyor Sobirov tenderda «yutish» uchun shartnoma summasining 8–10 foizini so'rayotgan ekan. #who:nodira #mood:worried
Dalil yo'q, faqat gap. Lekin oxirgi yarim yilda yo'l va kanalizatsiya tenderlarini doim ikki firma yutyapti. #who:nodira
+ [Ichki nazorat xizmati jimgina tekshirsin: tender hujjatlari, narxlar, g'oliblar ro'yxati]
  ~ orin_tekshir = true
  ~ m("halol", 3)
  ~ m("bosim", 2)
  ~ karta("tender")
  Yaxshi. Ikki hafta ichida hujjatlarni yig'ib beraman. Hech kimga aytmang. #who:nodira
+ [Dalil bo'lmasa, gap-so'zga quloq solmayman. Baxtiyor ishini yaxshi qilyapti]
  ~ m("halol", -3)
  ~ m("viloyat", 1)
  Nodira bosh irg'adi, lekin ketayotganda: «Keyin kech bo'lib qolmasin», dedi. #who:nodira #mood:worried
+ [Baxtiyorni chaqirib, ochiq so'rayman]
  ~ orin_ogoh = true
  Hokim, bu tuhmat! Raqobatchilar yutqazgani uchun gap tarqatyapti. Men yigirma yildan beri qurilishdaman. #who:baxtiyor #mood:angry
  Baxtiyor ketdi. Ertasi kuni ikki tender hujjati arxivdan «yo'qolib» qoldi. #who:nodira #mood:worried
- -> DONE

=== o_orinbosar2 ===
Qabulga «Yusupov Yo'l Qurilish» MChJ direktori Akmal Yusupov keldi. Qo'lida telefon va bank ko'chirmasi. #kind:masala #title:O'rinbosar va tender #cam:hokimiyat
Hokim, men Oqsoy yo'li tenderida yutish uchun Baxtiyor Sobirovga 80 million berdim. U yana 40 million so'radi, aks holda shartnomani bekor qilarmish. Mana, ovoz yozuvi va pul o'tkazmasi. #who:akmal #mood:angry
{ orin_tekshir:
  Ichki nazorat ham tasdiqladi: so'nggi 9 ta tenderning 7 tasini bir guruh firmalar yutgan, narxlar bozordan 25–40 foiz baland. Baxtiyorning kuyovi shu firmalardan birining ta'sischisi. #who:nodira
- else:
  Hokim, men sizga oldinroq aytgandim. Endi gap emas, dalil bor. #who:nodira #mood:worried
}
Baxtiyorning viloyatda tanishlari kuchli. Uni ishdan olsangiz, «yuqori»dan qo'ng'iroq bo'lishi aniq. #who:nodira
+ [Lavozimidan chetlatish bo'yicha taqdimnoma va hamma materialni prokuraturaga topshiraman]
  ~ orin_fosh = "prokuratura"
  ~ m("halol", 10)
  ~ m("viloyat", -4)
  ~ g("tadbir", 5)
  ~ g("oila", 2)
  ~ m("bosim", 4)
  ~ ijro(0.06)
  ~ karta("korrupsiya")
  ~ keyin("n_orinbosar_qamoq", 1)
  Hokim, men buni unutmayman... Hammasi sizning boshingizga ham tushadi. #who:baxtiyor #mood:angry
  Akmal Yusupov ko'zlari namlanib qo'l berdi. Ertasi kuni yana uch tadbirkor o'z hikoyasi bilan keldi. #who:nodira
+ [Shov-shuvsiz «o'z xohishi bilan» ariza yozdiraman, ish ochilmaydi]
  ~ orin_fosh = "jim"
  ~ m("halol", -4)
  ~ m("viloyat", 2)
  ~ g("tadbir", -2)
  Baxtiyor ariza yozib ketdi. Akmal Yusupov esa: «Demak, pul qaytmaydi. Bu tumanda adolat yo'q ekan», dedi. #who:akmal #mood:angry
+ [Baxtiyorni chaqirib ogohlantiraman: pulni Akmalga qaytarsin, endi o'zim nazorat qilaman]
  ~ orin_fosh = "ogoh"
  ~ m("halol", -8)
  ~ g("tadbir", -3)
  ~ keyin("n_orinbosar_fosh", 3)
  Baxtiyor pulni qaytardi va uzoq minnatdorchilik bildirdi. Bir oydan keyin u yana o'sha firmalar bilan uchrasha boshladi. #who:nodira #mood:worried
+ [Baxtiyor bilan «kelishaman»: tenderlardan menga ham ulush tushadi]
  ~ orin_fosh = "sherik"
  ~ hamyon(60)
  ~ pora(60)
  ~ m("halol", -22)
  ~ keyin("n_orinbosar_fosh", 2)
  Hokim, biz bir jamoamiz. Har chorakda ham shunday bo'ladi. #who:baxtiyor #mood:happy
  Akmal Yusupov eshikdan chiqayotib: «Men buni Korrupsiyaga qarshi kurashish agentligiga olib boraman», dedi. #who:akmal #mood:angry
- -> DONE

=== n_orinbosar_qamoq ===
«Hokim o'rinbosari tender porasi bilan qo'lga olindi» #kind:yangilik #cam:hokimiyat
~ g("yosh", 4)
~ g("tadbir", 3)
~ m("viloyat", 3)
Prokuratura Baxtiyor Sobirovga nisbatan jinoyat ishi qo'zg'atdi. Tenderlar ochiq elektron tizimga o'tkazildi, keyingi yo'l ta'miri 23 foiz arzon tushdi. Viloyat ham bu ishni «ijobiy tajriba» deb e'tirof etdi.
-> DONE

=== n_orinbosar_fosh ===
«Tender porasi: hokim nega jim turdi?» #kind:yangilik #cam:hokimiyat
~ m("halol", -10)
~ m("viloyat", -8)
~ g("tadbir", -5)
~ g("yosh", -4)
{orin_fosh == "sherik": Agentlik o'rinbosarning telefonidagi yozishmalarda «hokim bilan kelishilgan» degan xabarlarni topdi. Hokimga nisbatan ham tekshiruv boshlandi.}
{orin_fosh == "ogoh": Akmal Yusupov ovoz yozuvini blogerga berdi. Hokim pora haqida bilgani, lekin ishni yopib qo'ygani ma'lum bo'ldi.}
Baxtiyor Sobirov hibsga olindi. Tergovchilar hokimlikdagi barcha tender hujjatlarini olib ketdi.
-> DONE

// ===== Korrupsiya: maktab ta'miri tenderi =====
=== k_tender_maktab ===
14-maktabni kapital ta'mirlash: 2,4 mlrd so'mlik tender. Davlat xaridlari tizimiga uch firma ariza berdi. #kind:masala #title:Maktab ta'miri tenderi #cam:maktab
«Saidov Qurilish» eng qimmat taklif berdi, lekin direktor Davron Saidov qabulga kelib, gapni aylantirmasdan aytdi. #who:nodira
Hokim, biz yutamiz, siz esa 10 foiz — 240 million olasiz. Komissiyadagilar bilan o'zim gaplashaman. Boshqa ikki firmani «hujjati to'liq emas» deb chiqarib yuborishadi. #who:davron #mood:happy
Eng arzon taklif «Bunyod Servis»dan: 1,9 mlrd. Ular yangi firma, lekin ikkita maktabni sifatli ta'mirlagan. #who:nodira
+ [240 millionni olaman. Saidov yutadi]
  ~ tender = "otkat"
  ~ hamyon(240)
  ~ pora(240)
  ~ pul(-0.5)
  ~ m("halol", -25)
  ~ keyin("n_tender_fosh", 3)
  Davron Saidov qo'l siqib chiqdi. Komissiya ikki raqobatchini «hujjat kamchiligi» bilan chetlatdi. #who:nodira #mood:worried
+ [Tender ochiq o'tadi: eng yaxshi narx va sifat yutadi. Davronning taklifini rad etaman]
  ~ tender = "ochiq"
  ~ pul(0.5)
  ~ m("halol", 6)
  ~ g("oila", 3)
  ~ m("bosim", 3)
  ~ karta("xarid")
  «Bunyod Servis» yutdi. Tejalgan 500 million maktab oshxonasi jihozlariga yo'naltirildi. #who:nodira #mood:happy
  Afsus, hokim. Bu tumanda biz bilan do'st bo'lganlar yutadi edi... #who:davron #mood:angry
+ [Rad etaman va Davronning taklifini Korrupsiyaga qarshi kurashish agentligiga yozma yuboraman]
  ~ tender = "agentlik"
  ~ pul(0.5)
  ~ m("halol", 10)
  ~ m("viloyat", -2)
  ~ g("tadbir", 3)
  ~ m("bosim", 5)
  ~ karta("korrupsiya")
  Agentlik «nazorat ostida pul berish» tadbiri o'tkazdi. Davron Saidov 240 million bilan qo'lga olindi. Tumanda bu voqea bir hafta gapirildi. #who:nodira
- -> DONE

=== n_tender_fosh ===
«Maktab ta'miri: ikki yilda tom yana oqdi» #kind:yangilik #cam:maktab
~ g("oila", -6)
~ m("halol", -8)
~ m("viloyat", -6)
Ta'mirdan bir yil o'tib, 14-maktabning tomi oqib, sinflarda suv to'plandi. Ekspertiza smetada yozilgan materiallarning 40 foizi umuman ishlatilmaganini aniqladi. Prokuratura tender komissiyasi a'zolarini so'roqqa chaqirdi.
-> DONE

// ===== Korrupsiya: avtopark =====
=== k_avtopark ===
Hokimlik avtoparkini yangilash: 6 ta xizmat avtomobili, 1,8 mlrd so'm. Avtosalon vakili qabulga keldi. #kind:masala #title:Xizmat mashinalari #cam:hokimiyat
Hokim, biz bilan ishlasangiz, sizga shaxsan bitta mashina «sovg'a»: rasmiylashtirishni turmush o'rtog'ingiz nomiga qilamiz. Narxni esa biroz yuqoriroq yozamiz, hech kim sezmaydi. #who:diler #mood:happy
Aslida 6 ta mashina shart emas. Eskilarining 4 tasini ta'mirlab, 2 ta yangi olish ham mumkin: 0,7 mlrd. #who:nodira
+ [«Sovg'a»ni olaman, 6 ta mashina avtosalondan]
  ~ hamyon(150)
  ~ pora(150)
  ~ pul(-1.8)
  ~ m("halol", -18)
  ~ keyin("n_avtopark_fosh", 3)
  Hovlingizga yangi oq mashina keldi. Qo'shnilar «hokimning maoshi shuncha ekanmi?» deb shivirlashdi.
+ [2 ta yangi mashina ochiq tanlov orqali, qolganlari ta'mirlanadi. «Sovg'a» yo'q]
  ~ pul(-0.7)
  ~ m("halol", 5)
  ~ g("oila", 1)
  Tejalgan 1,1 mlrd ikkita mahalla yo'lini asfaltlashga ketdi. #who:nodira #mood:happy
+ [Hech qanday yangi mashina olinmaydi: bu yil hokimlik eskisida yuradi]
  ~ m("halol", 3)
  ~ m("bosim", 2)
  ~ g("keksa", 2)
  Hamid aka eski «Nexia»ni yana bir yil tuzatib yurishga va'da berdi. #who:hamid
- -> DONE

=== n_avtopark_fosh ===
«Hokimning turmush o'rtog'i nomidagi yangi mashina» #kind:yangilik #cam:hokimiyat
~ m("halol", -8)
~ m("viloyat", -5)
~ g("yosh", -4)
Bloger Madina avtosalon hujjatlarini e'lon qildi: hokimlik mashinalarni bozor narxidan 30 foiz qimmat olgan, xuddi shu kuni hokim oilasi nomiga «sovg'a» avtomobil rasmiylashtirilgan.
-> DONE

// ===== Kengaytirilgan majlis =====
=== k_majlis ===
Hokimlikda kengaytirilgan majlis: sektor rahbarlari, mahalla raislari, prokuror, ichki ishlar va soliq bo'limi boshliqlari. #kind:majlis #title:Kengaytirilgan majlis #cam:hokimiyat
{
- yil == 1:
  Kun tartibida: kuz-qish mavsumiga tayyorgarlik, ko'mir va gaz zaxirasi, maktablar isitish tizimi. 41 ta mahalladan 12 tasida qozonxonalar hali ta'mirlanmagan. #who:nodira
- yil == 2:
  Kun tartibida: yangi ish o'rinlari. Reja 3 200 ta, haqiqatda 1 900 ta. Sektor rahbarlari raqamlarni «chiroyli» qilib ko'rsatishni taklif qilmoqda. #who:nodira
- yil == 3:
  Kun tartibida: suv va kanalizatsiya. Yozda 9 ta mahallada ichimlik suvi haftada ikki kun keldi, aholi murojaatlari ikki baravar ko'paydi. #who:nodira
- yil == 4:
  Kun tartibida: soliq tushumi va yashirin iqtisodiyot. Bozor va to'yxonalarning yarmi kassa apparatisiz ishlayapti. #who:nodira
- else:
  Kun tartibida: besh yillik dastur ijrosi. Va'da qilingan loyihalarning qaysilari bajarilmagani hisoblab chiqildi. #who:nodira
}
Hokim, sektor rahbarlari topshiriqlarni «bajarildi» deb yozadi, lekin joyiga borsangiz, ish boshlanmagan bo'ladi. Majlisda qanday yo'l tutasiz? #who:nodira
+ [Har bir topshiriqqa muddat va shaxsiy mas'ul, haftalik ijro nazorati, yolg'on hisobot uchun intizomiy jazo]
  ~ ijro(0.12)
  ~ m("bosim", 4)
  ~ m("viloyat", 2)
  ~ m("halol", 2)
  Majlis uch soat davom etdi. Har bir rahbar o'z muddatini imzolab chiqdi. Endi topshiriqlar natijasi tezroq chiqadi. #who:nodira #mood:happy
+ [Hammaning oldida qattiq tanqid qilaman, eng yomon ikki rahbarni shu yerning o'zida ishdan bo'shataman]
  ~ ijro(0.05)
  ~ m("bosim", 6)
  ~ m("viloyat", 3)
  ~ g("ishchi", -2)
  Zal jim bo'ldi. Bloger Madina «hokim baqirdi» degan videoni joylashtirdi. Ikki kundan keyin ishdan olinganlardan biri sudga murojaat qildi. #who:nodira #mood:worried
+ [Majlisni 30 daqiqada tugatib, hammani joyiga — mahallalarga yuboraman]
  ~ ijro(0.03)
  ~ m("bosim", -3)
  ~ g("oila", 2)
  Rahbarlar majlisxona o'rniga mahallalarda kun o'tkazdi. Ba'zilari esa shunchaki uyiga ketdi. #who:nodira
+ [Raqamlarni «chiroyli» qilib, viloyatga hisobot beramiz]
  ~ ijro(-0.08)
  ~ m("halol", -6)
  ~ m("viloyat", 3)
  ~ pripiska = true
  Hisobot chiroyli chiqdi. Lekin joylardagi muammolar o'z joyida qoldi. #who:nodira #mood:worried
- -> DONE

// ===== Katta loyiha: yangi dehqon bozori =====
=== l_bozor ===
Markaziy bozor tor: kuniga 4 000 kishi, atrofidagi ko'chalar ertalabdan tirband. Fermerlar mahsulotini yo'l chetida sotyapti. #kind:loyiha #title:Yangi dehqon bozori #cam:sanoat
Sanoat zonasida, katta yo'l bo'yida 2 gektar bo'sh yer bor. Yangi bozor 600 ta savdo joyi, sovutgichli ombor va avtoturargoh bilan qurilishi mumkin. #who:nodira
Hokim, «Agro Savdo Invest» bozorni o'z mablag'imiz — 9 mlrd so'mga quradi. Bizga yer va uch yilga soliq imtiyozi kerak, xolos. #who:farrux #mood:happy
{ budjet >= 6:
  Budjet hisobidan qurish ham mumkin: 5 mlrd so'm. Unda ijara pullari to'g'ridan-to'g'ri tuman budjetiga tushadi. #who:nodira
- else:
  Budjetda bunga hozir pul yo'q. Faqat investor varianti qoladi. #who:nodira
}
+ [Investor bilan DXSH: yer auksion orqali, ijara narxi shartnomada 5 yilga qat'iy yoziladi]
  ~ yb_loyiha = "xususiy"
  ~ pul(-0.8)
  ~ qur("yangi_bozor", "bozor_yangi", 4)
  ~ g("tadbir", 4)
  ~ g("fermer", 3)
  ~ ko("ishsiz", -0.3)
  ~ keyin("l_bozor_infra", 5)
  ~ karta("dxsh")
  Shartnoma imzolandi. Muhandislik tarmoqlarini ulash tuman zimmasida: 0,8 mlrd. Qurilish bir yilda bitadi. #who:nodira
+ {budjet >= 6} [Budjet hisobidan quramiz: bozor tumanniki bo'ladi]
  ~ yb_loyiha = "davlat"
  ~ pul(-5)
  ~ qur("yangi_bozor", "bozor_yangi", 3)
  ~ g("fermer", 4)
  ~ g("oila", 2)
  ~ ko("ishsiz", -0.3)
  ~ keyin("l_bozor_infra", 4)
  Qurilish boshlandi. Budjet qisildi, lekin bozor kelajakda har yili ijara daromadi beradi. #who:nodira
+ [Investor «kichik iltimos» qildi: bozorning 10 foiz ulushi qaynimning nomiga. Roziman]
  ~ yb_loyiha = "ulush"
  ~ pora(150)
  ~ m("halol", -20)
  ~ qur("yangi_bozor", "bozor_yangi", 4)
  ~ g("tadbir", 2)
  ~ ko("ishsiz", -0.3)
  ~ keyin("l_bozor_infra", 5)
  ~ keyin("n_bozor_ulush", 6)
  Hokim, oilangiz endi bozor sherigi. Hech qanday hujjatda ismingiz yo'q. #who:farrux #mood:happy
+ [Hozir emas: avval eski bozorni tartibga keltiramiz]
  ~ g("fermer", -3)
  ~ g("tadbir", -2)
  Fermerlar yana bir yil yo'l chetida savdo qiladi. #who:nodira #mood:worried
- -> DONE

=== n_bozor_ulush ===
«Yangi bozorning yashirin sherigi — hokimning qaynisi» #kind:yangilik #cam:yangi_bozor
~ m("halol", -10)
~ m("viloyat", -6)
~ g("fermer", -5)
~ g("tadbir", -4)
Ro'yxatdan o'tkazish hujjatlari tarqaldi: bozor ulushining 10 foizi hokimning qaynisi nomida. Ijara narxi bir yilda ikki baravar oshgani ham ma'lum bo'ldi. Korrupsiyaga qarshi kurashish agentligi tekshiruv boshladi.
-> DONE

=== l_bozor_infra ===
Yangi bozor ishga tushdi. Kuniga 6 000 kishi va 900 ta mashina keladi, qo'shni tumanlardan ham. #kind:loyiha #title:Bozor atrofi: tirbandlik #cam:yangi_bozor
Katta yo'lda ertalab 2 kilometr tirbandlik. Avtoturargoh to'lib, mashinalar yo'l chetiga qo'yilyapti. Bozor oldida bekat yo'q, hojatxona bitta, chiqindi kechqurungacha olib ketilmayapti. #who:nodira #mood:worried
Odam ko'paydi, savdo ham ko'paydi: soliq tushumi oyiga 0,1 mlrd oshdi. Endi infratuzilma ortda qolyapti. #who:nodira
+ [Kompleks yechim: qo'shimcha avtoturargoh, svetofor, yangi avtobus yo'nalishi va bekat, chiqindi grafigi (1,4 mlrd)]
  ~ pul(-1.4)
  ~ g("oila", 3)
  ~ g("tadbir", 3)
  ~ g("fermer", 2)
  ~ ko("yol", -1)
  ~ ijro(0.02)
  Bir oyda tirbandlik ikki baravar qisqardi. Avtobus yo'nalishi qo'shni qishloqlarni ham bozorga ulab berdi. #who:nodira #mood:happy
+ {yb_loyiha == "xususiy"} [Avtoturargoh va hojatxona investor hisobidan: shartnomadagi majburiyatni talab qilaman]
  ~ pul(-0.3)
  ~ g("oila", 2)
  ~ g("tadbir", -1)
  ~ m("halol", 2)
  Investor norozi bo'ldi, lekin shartnomani ochib ko'rgach, rozi bo'ldi. Tuman faqat bekat va svetoforni o'z zimmasiga oldi. #who:nodira
+ [Hozircha YHXB xodimlari va yo'l belgilari bilan cheklanamiz]
  ~ pul(-0.1)
  ~ g("oila", -3)
  ~ g("tadbir", -2)
  Ertalabki tirbandlik qoldi. Tez yordam mashinasi bir marta bozor oldida 20 daqiqa turib qoldi. #who:nodira #mood:worried
- -> DONE

// ===== Katta loyiha: ko'p tarmoqli shifoxona =====
=== l_shifoxona ===
Tuman poliklinikasi kuniga 900 bemorni qabul qiladi, binosi 1974-yilda qurilgan. Murakkab operatsiya uchun odamlar 60 kilometr uzoqdagi viloyat markaziga boradi. #kind:loyiha #title:Yangi shifoxona #cam:shifoxona
Sog'liqni saqlash vazirligi ikki tumanga bitta ko'p tarmoqli shifoxona — 150 o'rinli, jarrohlik va tug'ruq bo'limi bilan qurishni taklif qildi. Qaysi tumanda bo'lishi hali hal qilinmagan. #who:nodira
Bosh shifokor aytadi: bino qurish yarim ish, asosiysi — shifokorlar. Tumanda 34 ta shifokor yetishmaydi, yosh mutaxassislar uy va maosh tufayli kelmayapti. #who:shifokor #mood:worried
+ [Vazirlik va viloyat bilan birgalikda qurish: tuman ulushi 6 mlrd, shifokorlar uchun 40 xonadonli uy ham loyihaga]
  ~ shifo_loyiha = "davlat"
  ~ pul(-6)
  ~ qur("shifoxona", "shifoxona", 5)
  ~ m("viloyat", 3)
  ~ g("keksa", 4)
  ~ g("oila", 4)
  ~ keyin("l_shifo_infra", 6)
  ~ karta("shifoxona")
  Ikki tuman ichida tanlov bizga tushdi: yer, yo'l va kommunikatsiya tayyorligi hal qildi. Qurilish boshlandi. #who:nodira #mood:happy
+ [DXSH: xususiy klinika quradi, davlat tibbiy sug'urta paketi bo'yicha bepul xizmatlar uchun to'laydi]
  ~ shifo_loyiha = "xususiy"
  ~ pul(-2)
  ~ qur("shifoxona", "shifoxona", 4)
  ~ g("keksa", 2)
  ~ g("oila", 3)
  ~ g("tadbir", 2)
  ~ keyin("l_shifo_infra", 5)
  Klinika tez qurildi, lekin pullik xizmatlar ko'pligi haqida birinchi shikoyatlar ham keldi. #who:nodira
+ [Faqat eski poliklinikani ta'mirlaymiz (1,5 mlrd), shifoxona qo'shni tumanga qolsin]
  ~ pul(-1.5)
  ~ g("keksa", -2)
  ~ g("oila", -2)
  Qo'shni tuman shifoxonani oldi. Bizning bemorlar endi u yerga borib navbatda turadi. #who:shifokor #mood:worried
- -> DONE

=== l_shifo_infra ===
Yangi shifoxonaga kuniga 1 200 bemor kelyapti: uchtasidan biri qo'shni tumanlardan. #kind:loyiha #title:Shifoxona atrofi #cam:shifoxona
Shifoxona oldida bekat va dorixona yo'q, bemorlarning qarindoshlari tunni mashinada o'tkazyapti. Yosh shifokorlar uy topolmay, ikki kishi ishdan ketdi. #who:shifokor #mood:worried
Atrofga kichik bizneslar ham kelmoqchi: dorixona, oshxona, mehmonxona. Ular yer so'rayapti. #who:nodira
+ [Avtobus yo'nalishi va bekat, yer auksioni orqali dorixona va mehmonxona, shifokorlarga ijara kompensatsiyasi (1,1 mlrd)]
  ~ pul(-1.1)
  ~ g("keksa", 4)
  ~ g("oila", 3)
  ~ g("tadbir", 3)
  ~ ko("ishsiz", -0.2)
  Uch oyda shifoxona atrofida 80 ta yangi ish o'rni paydo bo'ldi. Yosh shifokorlar ham qola boshladi. #who:shifokor #mood:happy
+ [Faqat bekat: qolganini bozor o'zi hal qiladi]
  ~ pul(-0.2)
  ~ g("keksa", 1)
  ~ g("tadbir", 1)
  Dorixonalar paydo bo'ldi, lekin shifokorlar yetishmasligi saqlanib qoldi. #who:nodira
+ [Joylarni «tanish» tadbirkorlarga auksionsiz beraman]
  ~ hamyon(40)
  ~ pora(40)
  ~ m("halol", -12)
  ~ g("tadbir", -3)
  ~ keyin("n_shifo_yer", 3)
  Shifoxona darvozasi oldida bir kunda uchta «o'zimizning» dorixona ochildi. #who:nodira #mood:worried
- -> DONE

=== n_shifo_yer ===
«Shifoxona atrofidagi yerlar kimga berildi?» #kind:yangilik #cam:shifoxona
~ m("halol", -6)
~ g("tadbir", -4)
~ g("keksa", -3)
Yer ajratish hujjatlari auksionsiz rasmiylashtirilgani aniqlandi. Dorixonalarda dori narxi tuman o'rtachasidan 20 foiz baland. Prokuratura ajratilgan yerlarni qayta tekshirmoqda.
-> DONE

// ===== Mavsumiy bizneslar =====
=== s_navroz ===
Navro'zga ikki hafta qoldi. Tadbirkorlar Istiqlol bog'ida 10 kunlik sayl va yarmarka uchun savdo joylari so'rayapti: sumalak, halim, attraksionlar, hunarmandlar. #kind:mavsum #title:Navro'z sayli #cam:park
Har yili joylar «tanish-bilish» orqali taqsimlanardi, kichik hunarmandlarga joy qolmasdi. #who:nodira
+ [Joylar ochiq onlayn auksionda, 20 foizi hunarmand va nogironligi bor tadbirkorlarga bepul]
  ~ pul(0.15)
  ~ g("tadbir", 3)
  ~ g("oila", 3)
  ~ g("yosh", 2)
  ~ m("halol", 2)
  Sayl gavjum o'tdi. 140 ta tadbirkor qatnashdi, budjetga 150 million tushdi. #who:nodira #mood:happy
+ [Joylarni o'zimizning ishonchli tadbirkorlarga beramiz, «minnatdorchilik»dan voz kechmayman]
  ~ hamyon(15)
  ~ pora(15)
  ~ m("halol", -6)
  ~ g("tadbir", -3)
  Hunarmandlar bog' darvozasi oldida norozilik qilib turishdi. #who:nodira #mood:worried
+ [Savdo kerak emas: faqat bayram konserti]
  ~ g("yosh", -2)
  ~ g("tadbir", -2)
  ~ m("bosim", -1)
  Konsert yaxshi o'tdi, lekin bog' kechqurun bo'shab qoldi.
- -> DONE

=== s_aquapark ===
Yoz. Jazirama +42 °C. Tadbirkor Kamola Nazarova kanal bo'yidagi bo'sh yerda yozgi suv parki va basseyn ochmoqchi. #kind:mavsum #title:Yozgi suv parki #cam:dala
Har yozda kanalda bolalar cho'kib ketadi: o'tgan yili 3 ta holat. Basseyn bo'lsa, bolalar kanalga tushmaydi. 40 kishi ishga kiradi. Yerni ijaraga bersangiz bas. #who:kamola #mood:happy
+ [Yer 5 yilga auksion orqali, xavfsizlik va qutqaruvchi talabi shartnomada]
  ~ pul(0.1)
  ~ g("yosh", 4)
  ~ g("oila", 3)
  ~ g("tadbir", 2)
  ~ ko("ishsiz", -0.1)
  Iyul oxirida suv parki ochildi. Kanaldagi cho'kish holatlari bu yozda qayd etilmadi. #who:nodira #mood:happy
+ [Yer beraman, lekin «tuman jamg'armasiga» norasmiy hissa qo'shsin]
  ~ hamyon(20)
  ~ pora(20)
  ~ m("halol", -8)
  Kamola Nazarova rozi bo'ldi, lekin chiqib ketayotganda ko'zlarida ishonch qolmagandi. #who:nodira #mood:worried
+ [Kanal bo'yi suv xo'jaligi zonasi: ruxsat bermayman]
  ~ g("yosh", -2)
  Bolalar yana kanalda cho'milishda davom etdi.
- -> DONE

=== s_muz ===
Noyabr. Kamola Nazarova yana keldi: endi qishda bog'da muz maydoni va Yangi yil yarmarkasi ochmoqchi. #kind:mavsum #title:Qishki muz maydoni #cam:park
Muz maydoni qishning uch oyi ishlaydi. Elektr va suvni tuman ulab bersa, qolganini o'zim qilaman. Maktab o'quvchilariga ertalab bepul. #who:kamola #mood:happy
+ [Hamkorlikda: tuman elektr va suvni ulaydi (0,2 mlrd), o'quvchilarga bepul vaqt shartnomada]
  ~ pul(-0.2)
  ~ g("yosh", 4)
  ~ g("oila", 2)
  ~ g("tadbir", 2)
  Dekabrdan muz maydoni ishga tushdi. Kechqurunlari bog' yana gavjum. #who:nodira #mood:happy
+ [Faqat tadbirkor hisobidan, tuman aralashmaydi]
  ~ g("tadbir", 1)
  ~ g("yosh", 1)
  Maydon kichikroq bo'ldi, narxi baland. Lekin baribir ochildi. #who:nodira
+ [Bog'da shovqin kerak emas]
  ~ g("yosh", -3)
  Qishda bog' yana bo'm-bo'sh.
- -> DONE

=== s_qovun ===
Avgust–sentyabr: qovun-tarvuz mavsumi. Fermerlar mahsulotni katta yo'l chetida, issiqda, chang ichida sotyapti. Ikki marta yo'l-transport hodisasi bo'ldi. #kind:mavsum #title:Qovun sayli #cam:dala
Ulgurji xaridorlar narxni tushirib yuboryapti: fermer qovunni kilosi 1 500 so'mdan beryapti, shaharda u 6 000 so'm. #who:qodir #mood:worried
+ [«Qovun sayli»: yo'l bo'yida xavfsiz savdo maydonchasi, sovutgichli ombor va eksport kooperativi (0,3 mlrd)]
  ~ pul(-0.3)
  ~ g("fermer", 5)
  ~ g("oila", 1)
  ~ ko("ishsiz", -0.1)
  Sayl maydonchasida 60 ta fermer savdo qildi. Kooperativ birinchi bor Qozog'istonga 40 tonna qovun jo'natdi. #who:qodir #mood:happy
+ [Yo'l chetidagi savdoni taqiqlaymiz, jarima]
  ~ g("fermer", -4)
  ~ ko("yol", -0.2)
  Yo'l tozalandi, lekin fermerlar hosilni ulgurjichiga arzonga topshirdi. #who:qodir #mood:angry
+ [Fermerlar o'zi hal qilsin]
  ~ g("fermer", -1)
  Hammasi avvalgidek qoldi.
- -> DONE

// ===== Yangi yil: archa oldida nutq, sovg'alar va va'da =====
=== n_yangi_yil ===
31-dekabr arafasi. Hokimlik maydonidagi katta archa chiroqlari yondi. Odamlar oilalari bilan chiqqan, bolalar qor bobo bilan rasmga tushyapti. #kind:bayram #title:Yangi yil archasi #cam:archa
~ sahna("crowd:archa:happy:14")
{
- vada_natija == "bajarildi":
  Aholi o'tgan yilgi va'dangizni eslaydi: {vada_matn}. Bu va'da bajarildi, odamlar buni ko'rib turibdi. #who:nodira #mood:happy
  ~ g("oila", 4)
  ~ g("keksa", 2)
  ~ g("yosh", 2)
  ~ m("halol", 2)
- vada_natija == "bajarilmadi":
  O'tgan yili shu archa oldida va'da bergan edingiz: {vada_matn}. Bajarilmadi. Bloger Madina o'sha videoni qayta joylashtirdi. #who:nodira #mood:worried
  ~ g("oila", -4)
  ~ g("yosh", -3)
  ~ m("halol", -2)
}
Hokim, aholiga bayram sovg'alari masalasi: kam ta'minlangan oilalardagi 2 400 bola va 600 yolg'iz keksa bor. #who:nodira
+ [Budjetdan sovg'a: bolalarga o'yinchoq va shirinlik, keksalarga oziq-ovqat to'plami (0,6 mlrd)]
  ~ pul(-0.6)
  ~ g("oila", 3)
  ~ g("keksa", 4)
  Sovg'alarni mahalla raislari bilan uyma-uy tarqatdik. #who:nodira #mood:happy
+ [Homiy tadbirkorlar hisobidan: ular reklama uchun tayyor]
  ~ g("oila", 2)
  ~ g("keksa", 2)
  ~ g("tadbir", -1)
  ~ m("halol", -1)
  Homiylar sovg'a berdi. Ba'zilari keyinroq «endi navbat sizda» degan ma'noda qo'ng'iroq qila boshladi. #who:nodira
+ [Sovg'a o'rniga bayram konserti va bepul attraksionlar]
  ~ pul(-0.1)
  ~ g("yosh", 2)
  ~ g("keksa", -2)
  Yoshlar xursand. Keksalarning bir qismi «bizni unutishdi» dedi. #who:nodira
- Endi mikrofon sizda. Odamlar yangi yil uchun nima va'da qilishingizni kutyapti. #who:nodira
+ [«Yangi yilda 12 ta mahalla ko'chasi asfaltlanadi»]
  ~ vada_ber("yol")
  ~ m("bosim", 2)
  Maydonda olqishlar. Bloger Madina bu gapni yozib oldi.
+ [«Yangi yilda bog'chaga navbat qisqaradi: yangi guruhlar va oilaviy bog'chalar»]
  ~ vada_ber("mtt")
  ~ m("bosim", 2)
  Yosh onalar qarsak chaldi. Endi bu raqamlar har oy kuzatiladi.
+ [«Yangi yilda ishsizlik kamayadi: yangi korxonalar, kasb kurslari»]
  ~ vada_ber("ishsiz")
  ~ m("bosim", 2)
  Yoshlar orasida olqish. Endi bu va'da har oyning statistikasida ko'rinadi.
+ [«Yangi yilda ichimlik suvi yetmagan mahallalarga suv keladi»]
  ~ vada_ber("suv")
  ~ m("bosim", 2)
  Keksalar duo qildi. Suv masalasi tumanning eng og'riqli joyi.
+ [Va'da bermayman: faqat tabriklayman, ishni gap emas, natija ko'rsatsin]
  ~ vada_ber("")
  ~ g("yosh", -1)
  Ba'zilar buni kamtarlik deb tushundi, ba'zilar esa «demak, reja yo'q» dedi.
- Archa chiroqlari ostida bolalar «Yangi yil muborak!» deb baqirishdi. #cam:archa
~ sahna("confetti:archa")
-> DONE

// ===== Chalg'ituvchi takliflar: ishdan =====
=== c_dacha ===
Viloyatdan tanish raqam. Botir Salimovning yordamchisi. #kind:qongiroq #title:«Hurmatli odam»ga yer
Hokim, suv ombori bo'yida bir gektar yer bor-ku. Bir hurmatli odamga dacha uchun kerak. Auksion-pauksionsiz, tez rasmiylashtirib bersangiz, yuqorida sizni yaxshi eslashadi. #who:viloyat #timer:35
+ [Bajaraman: viloyat bilan munosabat muhim]
  ~ m("viloyat", 5)
  ~ m("halol", -10)
  ~ keyin("n_dacha_fosh", 4)
  Yaxshi, hokim. Biz siz kabi tushunadigan odamlarni qadrlaymiz. #who:viloyat #mood:happy
+ [Faqat ochiq auksion orqali: kim ko'p narx bersa, o'sha oladi]
  ~ m("viloyat", -2)
  ~ m("halol", 4)
  ~ pul(0.2)
  Telefon jim bo'lib qoldi. Auksionda yer 200 millionga sotildi, pul budjetga tushdi.
+ [Suv ombori bo'yi qo'riqlanadigan hudud: rad etaman]
  ~ m("viloyat", -4)
  ~ m("halol", 5)
  ~ m("bosim", 2)
  Tushunarli. Unda kelgusi safar sizdan ham hech narsa so'ramaymiz... #who:viloyat #mood:angry
- -> DONE

=== n_dacha_fosh ===
«Suv ombori qirg'og'ida auksionsiz dacha» #kind:yangilik #cam:dala
~ m("halol", -6)
~ g("fermer", -4)
~ g("yosh", -3)
Sun'iy yo'ldosh suratlari tarqaldi: suv muhofaza zonasida beton devor va hovuz qurilgan. Yer hokim qarori bilan auksionsiz berilgani ma'lum bo'ldi.
-> DONE

=== c_intervyu ===
Viloyat televideniyesidan qo'ng'iroq: bugun soat 15:00 da «Ochiq muloqot» jonli efiriga taklif, 2 soat. #kind:qongiroq #title:Jonli efir
Aynan shu vaqtda Oqsoy mahallasida sel xavfi bo'yicha qirg'oq tekshiruvi rejalashtirilgan. #who:nodira #mood:worried
+ [Efirga boraman: butun viloyat ko'radi]
  ~ m("viloyat", 3)
  ~ g("yosh", 2)
  ~ g("oila", -2)
  ~ m("bosim", 3)
  Efir yaxshi o'tdi. Lekin qirg'oqqa borilmadi, mahalla raisi «hokim televizorda, biz esa suv ichida» deb yozdi. #who:nodira
+ [O'rnimga matbuot kotibini yuboraman, o'zim qirg'oqqa boraman]
  ~ g("oila", 3)
  ~ g("keksa", 1)
  ~ m("viloyat", -1)
  Qirg'oqdagi ikki xavfli joy aniqlandi va o'sha kuni gabion tashlandi. #who:nodira #mood:happy
+ [Efirni kechga ko'chirishni so'rayman: avval qirg'oq, keyin studiya]
  ~ m("bosim", 4)
  ~ g("oila", 2)
  ~ m("viloyat", 1)
  Kechki efirda qirg'oqdan olingan videoni ko'rsatdingiz. Kun og'ir, lekin ikkala ish ham bo'ldi. #who:nodira
- -> DONE

=== c_konsert ===
Viloyatdan topshiriq: ertaga soat 11:00 da viloyat markazidagi forumga tumandan 400 kishi — o'qituvchi va shifokorlar — olib borilsin. #kind:qongiroq #title:Forumga «tomoshabin»
Ertaga ish kuni. Maktablarda dars, poliklinikada qabul bor. #who:nodira #mood:worried
+ [Topshiriq — topshiriq: avtobuslar tayyorlansin]
  ~ m("viloyat", 3)
  ~ g("oila", -3)
  ~ m("halol", -2)
  Maktablarda darslar qoldirildi, poliklinikada navbat ikki baravar uzaydi. #who:nodira
+ [Faqat xohlovchilar, dam olish kunidagi tadbirga]
  ~ m("viloyat", -2)
  ~ g("oila", 1)
  ~ m("halol", 2)
  Tumandan 60 kishi bordi. Viloyatdan «reja bajarilmadi» degan xat keldi.
+ [Rad etaman: o'qituvchi va shifokor o'z ish joyida bo'lishi kerak]
  ~ m("viloyat", -4)
  ~ g("oila", 2)
  ~ m("halol", 3)
  ~ m("bosim", 2)
  Botir Salimov qisqa javob berdi: «Yaxshi, eslab qolamiz». #who:viloyat #mood:angry
- -> DONE

=== c_futbol ===
«Bog'iston» futbol klubi egasi qo'ng'iroq qildi. #kind:qongiroq #title:Futbol klubi
Hokim, sizni klubning faxriy raisi qilib saylamoqchimiz. Har bir uy o'yinida tribunada bo'lasiz. Faqat... budjetdan 1,5 mlrd homiylik ajratsangiz, klub Superligaga chiqadi. #who:sherali #mood:happy
+ [Roziman: futbol — yoshlar g'ururi]
  ~ pul(-1.5)
  ~ g("yosh", 3)
  ~ g("oila", -2)
  ~ m("bosim", 2)
  Har yakshanba stadionda o'tkazasiz. Shu pulga ikki bog'cha ta'mirlansa bo'lardi, deyishdi ota-onalar.
+ [Faxriy rais bo'laman, lekin pul faqat bolalar sport maktabiga]
  ~ pul(-0.3)
  ~ g("yosh", 2)
  ~ g("oila", 1)
  Klub egasi biroz xafa bo'ldi, lekin bolalar sport maktabiga yangi maydon qurildi.
+ [Rad etaman: ish vaqtim tuman uchun]
  ~ g("yosh", -1)
  ~ m("bosim", -1)
  Klub egasi telefonni qo'ydi.
- -> DONE

=== c_kredit ===
Tijorat banki filiali boshqaruvchisi qo'ng'iroq qildi. #kind:qongiroq #title:«Maxsus» kredit
Hokim, sizga shaxsan yillik 8 foizli uy krediti taklif qilamiz — boshqalarga 24 foiz. Evaziga tuman budjet tashkilotlarining hisob raqamlari bizning bankka o'tkazilsa... #who:bankir #mood:happy
+ [Roziman: 8 foiz — juda yaxshi shart]
  ~ qarz(100)
  ~ pora(60)
  ~ m("halol", -12)
  ~ keyin("n_kredit_fosh", 3)
  Kredit bir kunda rasmiylashtirildi. Budjet tashkilotlari hisoblari esa «texnik sabablar» bilan boshqa bankka ko'chirildi.
+ [Rad etaman: bu manfaatlar to'qnashuvi]
  ~ m("halol", 4)
  ~ karta("manfaat")
  Tushunarli, hokim. Taklif har doim kuchda. #who:bankir
- -> DONE

=== n_kredit_fosh ===
«Hokimga 8 foizli kredit: tasodifmi?» #kind:yangilik #cam:hokimiyat
~ m("halol", -6)
~ m("viloyat", -4)
Markaziy bank tekshiruvi tuman budjet tashkilotlari hisoblari ko'chirilgan kuni hokim imtiyozli kredit olganini aniqladi. Bank filiali boshqaruvchisi ishdan olindi.
-> DONE

// ===== Chalg'ituvchi takliflar: uyda =====
=== h_gap ===
Telefoningizga sinfdoshlar guruhidan xabar: «Bugun gap! Restoranda, soat 20:00. Hokim ham kelsin, hammamiz kutyapmiz». #kind:uy #title:Sinfdoshlar gapi
Ertaga ertalab soat 8:00 da viloyat hokimi tumanga keladi. Hali ma'ruza tayyor emas. #who:turmush #mood:worried
+ [Boraman: yigirma yillik do'stlar]
  ~ baxt(3)
  ~ sogliq(-3)
  ~ m("bosim", -3)
  ~ m("viloyat", -3)
  ~ hamyon(-1)
  Gap tun yarmigacha cho'zildi. Ertalab ma'ruza chala qoldi, viloyat hokimi ikki marta savolni takrorladi.
+ [Bir soatga kirib chiqaman, keyin ma'ruzaga]
  ~ baxt(1)
  ~ m("bosim", 1)
  Sinfdoshlar «hokim bo'lib, bizni unutdi» deb hazillashdi, lekin tushunishdi.
+ [Bormayman, ish muhim]
  ~ baxt(-1)
  ~ m("viloyat", 2)
  Guruhda kimdir «Kattalashib ketdi» deb yozdi.
- -> DONE

=== h_baliq ===
Sherali qo'ng'iroq qildi: «Shanba-yakshanba Chorvoqqa baliq oviga ketamiz! Hammasi tayyor, faqat siz yetishmaysiz». #kind:uy #title:Baliq ovi
Shanba kuni tumanda umumiy hashar rejalashtirilgan: 41 ta mahalla ko'cha va ariqlarni tozalaydi. #who:turmush
+ [Ketaman: ikki kun dam olish kerak]
  ~ baxt(3)
  ~ m("bosim", -6)
  ~ g("oila", -2)
  ~ m("viloyat", -2)
  Baliq ko'p tutildi. Hasharda hokim yo'qligini bloger Madina alohida qayd etdi.
+ [Hasharda bo'laman, yakshanba kuni oila bilan dam olaman]
  ~ g("oila", 3)
  ~ baxt(1)
  ~ m("bosim", -2)
  Shanba kuni belkurak bilan ariq tozaladingiz, yakshanba esa oilangiz bilan bog'da bo'ldingiz.
- -> DONE

=== h_toy_taklif ===
Taniqli tadbirkor o'g'lining to'yiga taklif qildi: boshqa viloyatda, chorshanba kuni, ikki kunlik. «Sizni to'rga o'tqazamiz», dedi. #kind:uy #title:Uzoqdagi to'y
Bu tadbirkor tumandagi yer auksionida qatnashmoqchi. #who:turmush #mood:worried
+ [Boraman: hurmat qilib chaqirgan]
  ~ baxt(2)
  ~ m("halol", -4)
  ~ m("viloyat", -2)
  ~ g("oila", -1)
  Ikki kun ish to'xtadi. Auksion oldidan to'ydagi rasmlar ijtimoiy tarmoqqa chiqdi.
+ [Tabriknoma va gul yuboraman, o'zim bormayman]
  ~ m("halol", 2)
  Tadbirkor biroz xafa bo'ldi, lekin hech narsa demadi.
- -> DONE

=== h_tugilgan ===
Do'stingizning tug'ilgan kuni, qimmat restoranda. Hisobni tadbirkor Davron Saidov to'lamoqchi. #kind:uy #title:Tug'ilgan kun
Davron yana tender haqida gap ochmoqchi, deyishyapti. #who:turmush #mood:worried
+ [Boraman: do'stimning bayrami]
  ~ baxt(2)
  ~ m("halol", -3)
  ~ sogliq(-1)
  Kechasi Davron yoningizga o'tirib, ikki soat tender haqida gapirdi.
+ [Boraman, lekin o'z ulushimni o'zim to'layman va ish haqida gapirmayman]
  ~ baxt(1)
  ~ hamyon(-2)
  ~ m("halol", 2)
  Davron kulimsiradi: «Hokim juda qattiqqo'l ekan».
+ [Bormayman, do'stimni alohida tabriklayman]
  ~ baxt(-1)
  Do'stingiz tushundi, lekin biroz xafa bo'ldi.
- -> DONE

// ===== Ko'ngilochar joylar: lunapark (bahor) va «Oybarchin» muz saroyi (qish), tenderni hokim o'tkazadi =====
=== l_lunapark ===
Bahorga tayyorgarlik: kanal ortidagi katta yo'l bo'yida 2 gektar bo'sh yerda lunapark — attraksionlar bog'i qurish uchun tender e'lon qilindi. #kind:loyiha #title:Lunapark tenderi #cam:lunapark
Tumanda bolalar uchun birorta attraksion yo'q: dam olish kuni oilalar viloyat markaziga ketadi. Davlat xaridlari portaliga uchta taklif tushdi. #who:nodira
Birinchisi «Funland Grupp»: yer ijarasi uchun yiliga 0,9 mlrd, 14 ta yangi attraksion, xavfsizlik sertifikati bor, 120 ta ish o'rni. Ikkinchisi «Saidov Qurilish»: 0,5 mlrd, 10 ta attraksion. Uchinchisi «Bog'iston Ko'ngilochar» kooperativi: 0,35 mlrd, 8 ta ishlatilgan attraksion, 60 ta ish o'rni. #who:nodira #karta:xarid
Hokim, tender — rasmiyatchilik. Biz yutsak, sizga 80 million «minnatdorchilik». Attraksionlarni arzonroq joydan olamiz, kim tekshirardi? #who:davron #mood:happy
+ [G'olib — «Funland Grupp»: eng yuqori narx, yangi va sertifikatlangan attraksionlar]
  ~ lp_tender = "funland"
  ~ pul(0.9)
  ~ qur("lunapark", "lunapark", 1)
  ~ g("yosh", 4)
  ~ g("oila", 4)
  ~ g("tadbir", 2)
  ~ ko("ishsiz", -0.1)
  ~ m("halol", 3)
  ~ keyin("l_lunapark_ochilish", 1)
  Shartnoma imzolandi, aprelda ochiladi. Davron Saidov natijani bahslashmoqchi bo'ldi, lekin tender hujjatlari toza chiqdi. #who:nodira #mood:happy
+ [G'olib — «Saidov Qurilish», 80 millionni olaman]
  ~ lp_tender = "saidov"
  ~ hamyon(80)
  ~ pora(80)
  ~ m("halol", -16)
  ~ pul(0.5)
  ~ qur("lunapark", "lunapark", 1)
  ~ g("yosh", 3)
  ~ g("oila", 2)
  ~ keyin("l_lunapark_ochilish", 1)
  ~ keyin("n_lunapark_avariya", 3)
  Davron Saidov qo'l siqib chiqdi. Bir oydan keyin attraksionlar sertifikatsiz, hujjatsiz kela boshladi. #who:nodira #mood:worried
+ [G'olib — mahalliy kooperativ: narxi past, lekin ish o'rinlari tumanda qoladi]
  ~ lp_tender = "kooperativ"
  ~ pul(0.35)
  ~ qur("lunapark", "lunapark", 1)
  ~ g("tadbir", 3)
  ~ g("yosh", 2)
  ~ ko("ishsiz", -0.1)
  ~ keyin("l_lunapark_ochilish", 1)
  ~ keyin("n_lunapark_eski", 3)
  Kooperativ ishga kirishdi: eski attraksionlarni bo'yab, ta'mirlashmoqda. #who:nodira
+ [Tenderni bekor qilaman: yer keyinroq kerak bo'ladi]
  ~ g("yosh", -3)
  ~ g("oila", -2)
  Oilalar dam olish kunlari yana viloyat markaziga ketadi. #who:nodira #mood:worried
- -> DONE

=== l_lunapark_ochilish ===
Aprel. Lunapark ochildi. Darvoza oldida navbat, bolalar charxpalak tomon yugurishyapti, havoda paxta qand hidi. #kind:bayram #title:Lunapark ochilishi #cam:lunapark
~ sahna("crowd:lunapark:happy:14")
{
- lp_tender == "funland":
  Birinchi kuni 6 000 kishi keldi. Har bir attraksionda sertifikat, operator va tibbiyot xodimi bor. #who:nodira #mood:happy
- lp_tender == "saidov":
  Odamlar xursand, lekin charxpalak g'ichirlab aylanyapti. Operatorlar o'qitilmagan, deyishyapti. #who:nodira #mood:worried
- else:
  Eski karusellar yangi bo'yoqda yaltirayapti. Narxlar arzon, odam ko'p. #who:nodira
}
Hokim, kirish narxi bo'yicha qaror kerak. #who:nodira
+ [Kam ta'minlangan oilalar bolalari uchun haftada bir kun bepul kirish]
  ~ pul(-0.05)
  ~ g("oila", 3)
  ~ g("keksa", 1)
  Har shanba ertalab mahallalardan avtobusda bolalar keladigan bo'ldi. #who:nodira #mood:happy
+ [Odatiy narxlar: lunapark o'zini o'zi qoplasin]
  ~ g("tadbir", 2)
  Lunapark birinchi oydayoq daromadga chiqdi. #who:nodira
+ [Mansabdorlar oilalariga «VIP» bepul chiptalar]
  ~ m("halol", -4)
  ~ g("oila", -2)
  Bloger Madina «VIP navbat» videosini joylashtirdi. #who:madina #mood:angry
- ~ sahna("confetti:lunapark")
-> DONE

=== n_lunapark_avariya ===
«Lunaparkda halokat: charxpalak to'xtab qoldi, ikki bola jarohatlandi» #kind:yangilik #cam:lunapark
~ g("oila", -6)
~ m("halol", -6)
~ m("viloyat", -5)
Ekspertiza attraksionlarda xavfsizlik sertifikati yo'qligini aniqladi. Lunapark vaqtincha yopildi, prokuratura tender hujjatlarini o'rganmoqda.
-> DONE

=== n_lunapark_eski ===
«Lunaparkdagi eski karusel yarim yo'lda to'xtadi» #kind:yangilik #cam:lunapark
~ g("oila", -2)
~ g("tadbir", -1)
Bolalar 40 daqiqa karuselda qolib ketdi, hech kim jarohat olmadi. Kooperativ jarimaga tortildi va attraksionni yangisiga almashtirishga va'da berdi.
-> DONE

=== l_oybarchin ===
Qishga tayyorgarlik: tumanning birinchi muz saroyi — «Oybarchin» uchun tender. Saroyda yopiq muz maydoni, tashqarida qishki ochiq muz, figurali uchish va xokkey to'garaklari bo'ladi. #kind:loyiha #title:«Oybarchin» muz saroyi tenderi #cam:oybarchin
Uchta taklif keldi, budjetdan qurish varianti ham bor. #who:nodira
«Oybarchin Sport» (Kamola Nazarova): DXSH, o'z mablag'i 14 mlrd, maktab o'quvchilariga ertalab bepul. «Muz Invest»: 18 mlrd, lekin yerni bepul va 10 yil soliqsiz so'raydi. «Arzon Muz»: 9 mlrd, sovutish uskunasi eski. #who:nodira #karta:dxsh
Hokim, «Muz Invest»ni bir ko'rib chiqing. Bu yerdan ham tavsiya bor. #who:viloyat
+ [G'olib — «Oybarchin Sport»: DXSH, bolalar uchun bepul soatlar shartnomada]
  ~ oy_tender = "oybarchin"
  ~ pul(-0.4)
  ~ qur("oybarchin", "oybarchin", 1)
  ~ g("yosh", 5)
  ~ g("oila", 3)
  ~ g("tadbir", 2)
  ~ ko("ishsiz", -0.1)
  ~ m("halol", 3)
  ~ m("viloyat", -2)
  ~ keyin("l_oybarchin_ochilish", 1)
  Hokim, dekabr oxirigacha muz quyamiz! Birinchi bolalar xokkey jamoasini ham tuzamiz. #who:kamola #mood:happy
+ [G'olib — «Muz Invest»: viloyat tavsiyasi, yer bepul, 10 yil soliqsiz]
  ~ oy_tender = "muzinvest"
  ~ m("viloyat", 5)
  ~ m("halol", -8)
  ~ g("tadbir", -3)
  ~ qur("oybarchin", "oybarchin", 1)
  ~ g("yosh", 3)
  ~ keyin("l_oybarchin_ochilish", 1)
  ~ keyin("n_oybarchin_soliq", 4)
  Viloyatdan mamnun qo'ng'iroq bo'ldi. Mahalliy tadbirkorlar esa «yana o'sha tanishlar» deb shivirlashdi. #who:nodira #mood:worried
+ [G'olib — «Arzon Muz»: eng arzon taklif]
  ~ oy_tender = "arzon"
  ~ qur("oybarchin", "oybarchin", 1)
  ~ g("yosh", 3)
  ~ keyin("l_oybarchin_ochilish", 1)
  ~ keyin("n_oybarchin_muz", 2)
  Qurilish tez boshlandi. Muhandislar eski sovutish uskunasi elektrni juda ko'p yeyishini ogohlantirishdi. #who:nodira
+ {budjet >= 8} [Budjet hisobidan quramiz (8 mlrd): saroy tumanniki bo'ladi]
  ~ oy_tender = "davlat"
  ~ pul(-8)
  ~ qur("oybarchin", "oybarchin", 1)
  ~ g("yosh", 4)
  ~ g("oila", 3)
  ~ keyin("l_oybarchin_ochilish", 1)
  Budjet qisildi, lekin saroy tumanniki: chipta pullari budjetga tushadi. #who:nodira
- -> DONE

=== l_oybarchin_ochilish ===
Yanvar. «Oybarchin» muz saroyi ochildi. Muz ustida bolalar va yoshlar, tepada rangli chiroqlar yonmoqda. #kind:bayram #title:«Oybarchin» ochilishi #cam:oybarchin
~ sahna("crowd:oybarchin:happy:10")
{
- oy_tender == "oybarchin":
  Har kuni ertalab 7 dan 9 gacha maktab o'quvchilari bepul uchadi. Figurali uchish to'garagiga 300 bola yozildi. #who:kamola #mood:happy
- oy_tender == "arzon":
  Muz biroz yumshoq, uskunalar shovqin qilyapti. Lekin odamlar baribir kelishdi. #who:nodira #mood:worried
- else:
  Saroy chiroyli chiqdi. Chipta narxi esa ko'pchilik uchun qimmat, deyishyapti. #who:nodira
}
+ [Qishki «Oybarchin kubogi» — maktablararo bolalar musobaqasini e'lon qilaman]
  ~ pul(-0.03)
  ~ g("yosh", 3)
  ~ g("oila", 2)
  Musobaqaga 14 ta maktabdan jamoa yozildi. #who:nodira #mood:happy
+ [Yozda saroy sport to'garaklari uchun ochiq qolsin]
  ~ g("yosh", 2)
  ~ g("tadbir", 1)
  Yozda ham xokkey va figurali uchish mashg'ulotlari davom etadigan bo'ldi. #who:nodira
- ~ sahna("confetti:oybarchin")
-> DONE

=== n_oybarchin_muz ===
«Oybarchin»da muz eridi #kind:yangilik #cam:oybarchin
~ pul(-0.2)
~ g("yosh", -3)
~ g("oila", -1)
Eski sovutish uskunasi qishning eng sovuq kunida ishdan chiqdi. Maktablararo musobaqa bekor qilindi, saroyning elektr qarzi 0,4 mlrd ga yetdi.
-> DONE

=== n_oybarchin_soliq ===
«Muz saroyiga 10 yil soliqsiz — kimning tavsiyasi bilan?» #kind:yangilik #cam:oybarchin
~ m("halol", -5)
~ g("tadbir", -3)
~ m("viloyat", -2)
Jurnalistlar «Muz Invest» ta'sischilaridan biri viloyat mansabdorining qarindoshi ekanini aniqladi. Soliq imtiyozi qayta ko'rib chiqilmoqda.
-> DONE

// ===== Maktab avtobusi: taklif bilan kelishadi =====
=== t_maktab_avtobus ===
Yangi o'quv yili oldidan qabulga 14-maktab direktori Gulnora Ergasheva va ota-onalar vakili keldi. #kind:loyiha #title:Maktab avtobusi
Hokim, chekka mahallalardagi 600 dan ortiq bola maktabga 3–4 kilometr piyoda yuradi, qishda qorong'ida, katta yo'l bo'yida. O'tgan yili ikki bola yo'l-transport hodisasiga tushdi. #who:gulnora #mood:worried
Taklifimiz: sariq maktab avtobuslari. Ertalab va tushdan keyin mahallalardan maktabgacha qatnaydi, haydovchi va kuzatuvchi bilan. #who:gulnora
Hisob: 6 ta yangi avtobus — 2,4 mlrd so'm. Yoki xususiy tashuvchi bilan shartnoma: tuman har oy yo'l haqini to'laydi. #who:nodira
+ [Budjetdan 6 ta yangi avtobus: haydovchilar tibbiy ko'rikdan, GPS kuzatuv bilan]
  ~ pul(-2.4)
  ~ ochish("maktab_avtobus")
  ~ g("oila", 5)
  ~ g("keksa", 1)
  ~ karta("xarid")
  Sentyabrdan sariq avtobuslar chekka mahallalarga qatnay boshladi. Ota-onalar guruhida «nihoyat» degan xabarlar ko'paydi. #who:gulnora #mood:happy
+ [Xususiy tashuvchi bilan ochiq tender: tuman oyiga 0,05 mlrd to'laydi]
  ~ pul(-0.3)
  ~ ochish("maktab_avtobus")
  ~ g("oila", 4)
  ~ g("tadbir", 2)
  ~ karta("dxsh")
  Tenderda uch firma qatnashdi. G'olib sariq avtobuslarni o'z hisobidan olib keldi. #who:nodira
+ [Qarindoshimning firmasidan ishlatilgan avtobuslarni «sariq» qilib bo'yab olamiz]
  ~ pul(-1.9)
  ~ hamyon(40)
  ~ pora(40)
  ~ m("halol", -12)
  ~ ochish("maktab_avtobus")
  ~ g("oila", 2)
  ~ keyin("n_maktab_avtobus", 2)
  Avtobuslar keldi, lekin ikkitasining tormozi g'ichirlaydi. Direktor indamadi. #who:nodira #mood:worried
+ [Hozircha pul yo'q: ota-onalar o'zlari tashkil qilsin]
  ~ g("oila", -4)
  Ota-onalar navbat bilan bolalarni o'z mashinalarida olib borishga kelishdi. #who:gulnora #mood:worried
- -> DONE

=== n_maktab_avtobus ===
«Maktab avtobusi yo'lda to'xtab qoldi: 30 bola qorda kutdi» #kind:yangilik #cam:maktab
~ g("oila", -6)
~ m("halol", -6)
~ m("viloyat", -4)
Tekshiruv avtobuslar 15 yillik eski texnika ekanini va bozor narxidan ikki baravar qimmat olinganini aniqladi. Xarid hujjatlari prokuraturaga yuborildi.
-> DONE
