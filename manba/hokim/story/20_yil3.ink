// ---------------- 3-YIL: BOSIM OSTIDA ----------------

=== m_qish ===
Yanvar, tungi soat 2. Termometr −18 °C. Telefon jiringladi. #kind:inqiroz #title:Qahraton #cam:oqsoy
~ sahna("time:night")
~ sahna("blackout:oqsoy:1")
Oqsoyda transformator yonib ketdi. 1 200 xonadon chiroqsiz. Tuman bo'yicha gaz bosimi ham tushib ketdi, ko'p uylarda qozon o'chgan. #who:nodira #mood:worried
Tug'ruqxona generatorda, yoqilg'i 8 soatga yetadi. #who:nodira #mood:worried
Birinchi qaror. Vaqt kam. #timer:45
* [Shtab: tug'ruqxona va poliklinikaga yoqilg'i, avariya brigadasi Oqsoyga, maktablarni isitish punktiga aylantirish]
  ~ m("bosim", 6)
  ~ pul(-1.5)
  ~ g("keksa", 4)
  ~ g("oila", 4)
  ~ sahna("crowd:oqsoy:calm:6")
  Ertalabgacha 3 ta maktab isitish punktiga aylandi: choy, adyol, zaryad uchun rozetka. Tug'ruqxona yoqilg'i bilan ta'minlandi. #who:nodira
* [Avval viloyat ruxsatini kutamiz, o'zboshimchalik qilmaymiz]
  ~ m("bosim", 10)
  ~ g("keksa", -6)
  ~ g("oila", -5)
  Ruxsat ertalab 9 da keldi. Tun davomida odamlar o'zlari gulxan yoqib isindi. #who:nodira #mood:worried
* [Ertalab ko'ramiz]
  ~ m("bosim", 4)
  ~ g("keksa", -8)
  ~ g("oila", -8)
  ~ m("viloyat", -6)
  Ertalab tug'ruqxona generatori o'chib qolgani ma'lum bo'ldi. Bemorlar boshqa tumanga ko'chirildi. #who:nodira #mood:angry
- Gazlashtirilmagan 3 600 xonadon isitish mavsumida elektrni imtiyozli bazaviy me'yorda oladi. Ro'yxat avtomatik, ariza talab qilinmaydi. Odamlar buni bilmaydi. #who:nodira #karta:energiya
Soat 7 da viloyatdan qo'ng'iroq. #kind:qongiroq
Eshitdim. Bloggerlarga hech narsa demang. Hammasi joyida, vaziyat nazoratda, deb yozing. #who:viloyat #mood:angry #timer:30
* [Aholiga rost gapiraman: nima bo'ldi, qachon tiklanadi, qayerda isinish mumkin]
  ~ m("halol", 5)
  ~ m("viloyat", -5)
  ~ g("yosh", 3)
  ~ g("oila", 2)
  Ochiq xabar vahimani kamaytirdi: odamlar isitish punktlariga keldi, telefonlar tinchidi. #who:nodira
* [«Vaziyat nazoratda» deb yozamiz]
  ~ qish_yashirdi = true
  ~ m("halol", -6)
  ~ m("viloyat", 3)
  ~ keyin("n_qish_fosh", 0)
  Oqsoyliklar o'z uylaridan videolar joylay boshladi: muzlagan derazalar, qorong'i ko'chalar. #who:madina #mood:angry
- Transformator kechqurun almashtirildi. #cam:oqsoy
~ sahna("blackout:oqsoy:0")
~ sahna("time:day")
-> DONE

=== n_qish_fosh ===
«Vaziyat nazoratda» va muzlagan uylar #kind:yangilik #cam:oqsoy
~ g("yosh", -5)
~ g("oila", -4)
~ g("keksa", -3)
Rasmiy xabar va aholi videolari yonma-yon tarqaldi. Ishonchni yo'qotish bir kecha, tiklash esa oylar oladi.
-> DONE

=== v_sovuq_uy ===
Hamida opa, 74 yosh, yolg'iz yashaydi. #kind:qabul #title:Sovuq uy #cam:qabul #timer:40
Uyimda pech bor, ko'mir tugadi. Elektr isitkich yoqsam, to'lovga pensiyam yetmaydi. #who:hamida #mood:worried #timer:40
* [Ijtimoiy xodim bugunoq ko'mir olib boradi. Imtiyozli elektr me'yori ro'yxatida bor-yo'qligini tekshiramiz]
  ~ pul(-0.05)
  ~ g("keksa", 4)
  ~ karta("energiya")
  Hamida opa ro'yxatda ekan, lekin bilmagan. Endi isitkichni qo'rqmay yoqadi. #who:nodira
* [Mahalla raisiga topshiraman]
  ~ g("keksa", 1)
  Mahalla raisi ikki kundan keyin bordi. #who:nodira
* [Keyingi qabulga keling]
  ~ g("keksa", -5)
  Keyingi qabul bir oydan keyin edi. #who:nodira #mood:worried
- -> DONE

=== v_talaba ===
Ulug'bek, 17 yosh, 11-sinf. #kind:qabul #title:Grant uchun tayyorgarlik #cam:qabul #timer:40
Universitetga tayyorlanyapman, lekin tumanda ingliz tili va matematika bo'yicha bepul kurs yo'q. Repetitorga oyiga 1,2 mln kerak. #who:ulugbek
* [IT-markaz va maktablarda kechki bepul kurslar: eng yaxshi o'qituvchilarga qo'shimcha to'lov (0,7 mlrd)]
  ~ pul(-0.7)
  ~ g("yosh", 4)
  ~ g("oila", 2)
  Yozgacha 230 o'quvchi kursga qatnadi. #who:nodira #mood:happy
* [Homiy topib, faqat a'lochilarga grant beramiz]
  ~ g("yosh", 1)
  20 ta grant bor edi, ariza 300 ta. #who:ulugbek
* [Mustaqil o'qing, internet bor-ku]
  ~ g("yosh", -3)
  Ulug'bek indamay chiqib ketdi.
- -> DONE

=== m_sel ===
Uch kundan beri yomg'ir. Favqulodda vaziyatlar bo'limi ogohlantirdi: tog'larda sel xavfi yuqori. #kind:inqiroz #title:Sel xavfi #cam:oqsoy
~ sahna("weather:rain")
~ sahna("time:eve")
Oqsoy daryosi bo'yida 46 xonadon xavfli zonada. Odamlar uyini tashlab ketishni istamaydi. #who:nodira #mood:worried
Ko'chirish 0,9 mlrd: maktab sport zali, ovqat, transport. Agar sel kelmasa, «behuda vahima» deyishadi. #who:nodira #timer:40
* [Majburiy ko'chirish: hozir, kechasi]
  ~ sel_tayyor = true
  ~ pul(-0.9)
  ~ m("bosim", 6)
  ~ g("keksa", -2)
  ~ sahna("crowd:oqsoy:sad:10")
  Ko'pchilik norozi bo'lib, sport zaliga ko'chdi. #who:nodira
* [Ixtiyoriy ko'chirish va qum qoplari bilan dambani mustahkamlash]
  ~ pul(-1.2)
  ~ qur("sel_dambasi", "sel_dambasi", 0)
  ~ g("keksa", 1)
  Qum qoplari bilan 300 metr damba tiklandi. 46 oiladan 19 tasi ko'chdi. #who:nodira
* [Kutamiz: ehtimol sel kelmaydi]
  ~ m("bosim", 3)
  Kecha tinch o'tdi... #who:nodira
- Tong otishi bilan tog'dan loyqa oqim tushdi. #cam:oqsoy
~ sahna("flood:1")
{
- sel_tayyor:
  Uylarni suv bosdi, lekin hech kim jabrlanmadi. Odamlar «yaxshiyamki ko'chirdingiz» demoqda. #who:nodira
  ~ g("keksa", 6)
  ~ g("oila", 5)
  ~ m("viloyat", 4)
- else:
  Damba bir qismini to'xtatdi, lekin 27 xonadonni suv bosdi. 9 kishi kasalxonaga yotqizildi. #who:nodira #mood:worried
  ~ g("keksa", -5)
  ~ g("oila", -5)
  ~ m("viloyat", -6)
  ~ m("bosim", 8)
}
* [Zararni hisoblash va kompensatsiya: zaxira jamg'armasidan (2 mlrd)]
  ~ pul(-2)
  ~ g("keksa", 3)
  ~ g("oila", 3)
  Komissiya bir hafta ichida har bir xonadonni xatlab chiqdi. #who:nodira
* [Uylarni xavfsiz joyga ko'chirish uchun yer ajratish: daryo bo'yida qurilishni taqiqlash]
  ~ pul(-3)
  ~ g("keksa", 2)
  ~ g("oila", 4)
  ~ m("bosim", 4)
  Uzoq muddatli yechim. Keyingi selda bu zona bo'sh bo'ladi. #who:nodira
-
~ sahna("flood:0")
~ sahna("weather:none")
~ sahna("time:day")
-> DONE

=== v_fermer_urug ===
Qodir aka yana keldi. #kind:qabul #title:O'g'it narxi #cam:dala #timer:35
O'g'it narxi oshdi, bank kredit bermayapti: «Garov yo'q» deydi. Ekish muddati o'tib ketyapti. #who:qodir #mood:worried #timer:35
* [Fermerlar kooperativi: birgalikda ulgurji xarid va garov o'rniga kelajakdagi hosil shartnomasi]
  ~ g("fermer", 5)
  ~ m("bosim", 3)
  Kooperativ 26 fermerni birlashtirdi. Narx 15% arzonga tushdi. #who:qodir #mood:happy
* [Hokimlik nomidan bankka kafolat xati]
  ~ g("fermer", 3)
  ~ m("halol", -2)
  Hokimlikning bunday kafolat berish vakolati yo'q. Bank xatni qabul qilmadi. #who:nodira
* [Bozor iqtisodiyoti, o'zingiz hal qiling]
  ~ g("fermer", -5)
  Qodir aka uch gektarni ekmay qoldirdi. #who:nodira
- -> DONE

=== v_direktor ===
Gulnora Ergasheva, 14-maktab direktori. #kind:qabul #title:Maktab direktori #cam:maktab #timer:40
{
- ilova == "14" || bogcha == "hamkorlik":
  Rahmat sizga. Ilova ochilgach uchinchi smena yo'qoldi. Endi boshqa iltimos: o'qituvchilarni yig'ilish va hisobotlarga juda ko'p chaqirishadi. #who:gulnora #mood:happy
- else:
  Uchinchi smena davom etyapti. O'qituvchilar charchagan, bolalar kechki 6 da uyga ketadi. Bundan tashqari, o'qituvchilarni yig'ilish va hisobotlarga juda ko'p chaqirishadi. #who:gulnora #mood:worried
}
* [O'qituvchilarni dars vaqtida tadbir va yig'ilishlarga chaqirishni taqiqlovchi buyruq chiqaraman]
  ~ g("oila", 3)
  ~ m("viloyat", -2)
  Viloyat bo'limi «tadbirlarga odam kerak» deb norozi. Ammo darslar qoldirilmay qoldi. #who:gulnora #mood:happy
* [Hisobotlarni bitta elektron shaklga birlashtiramiz]
  ~ g("oila", 2)
  O'qituvchilar haftasiga 3 soat tejadi. #who:gulnora
* [Hamma joyda shunday, chidash kerak]
  ~ g("oila", -3)
  Ikki yosh o'qituvchi xususiy maktabga ketdi. #who:gulnora #mood:worried
- -> DONE

=== v_issiq ===
Iyul. Havo +44 °C. Poliklinika bosh shifokori qo'ng'iroq qildi. #kind:qongiroq #title:Jazirama #cam:poliklinika #timer:35
Issiq urishi bilan keksalar ko'p kelyapti. Ba'zi mahallalarda elektr cheklovlari tufayli konditsioner ham ishlamayapti. #who:shifokor #mood:worried #timer:35
* [Masjid, maktab va kutubxonalarda salqin xonalar, mahalla yettiligi yolg'iz keksalarni xatlab chiqsin]
  ~ pul(-0.3)
  ~ g("keksa", 5)
  ~ karta("yettilik")
  Mahalla yettiligi 1 100 yolg'iz keksani ro'yxatga oldi, har kuni xabar oladi. #who:nodira
* [Telegramda ogohlantirish e'lon qilamiz]
  ~ g("keksa", 1)
  Ogohlantirish yetib bordi, lekin yolg'iz keksalarning ko'pi Telegramdan foydalanmaydi. #who:nodira
* [Bu sog'liqni saqlash bo'limining ishi]
  ~ g("keksa", -4)
  Shu hafta tez yordam chaqiruvlari 60% oshdi. #who:shifokor #mood:angry
- -> DONE

=== m_yoz ===
Yoz. Suv iste'moli eng yuqori nuqtada. #kind:masala #title:Suv navbati #cam:shorkol
{
- suv:
  Sho'rko'lda yangi quvur ishlayapti. Ammo nasos stansiyasi kuchsiz: kechqurun yuqori ko'chalarga suv yetib bormayapti. #who:nodira
- suv_yarim:
  Sho'rko'lning yarmi suvga ulangan. Qolgan 1 500 kishi hamon mashinadan suv sotib olyapti, poliklinikada ichburug' holatlari ko'paydi. #who:nodira #mood:worried
- else:
  Sho'rko'lda ichburug' bilan 64 bola kasalxonaga tushdi. Sanepid xulosasi: ifloslangan suv. #who:nodira #mood:worried
  ~ g("oila", -6)
  ~ g("keksa", -3)
  ~ sahna("crowd:shorkol:angry:12:SUV KERAK!")
}
Variantlar ham, narxi ham har xil. #who:nodira #timer:45
* [Yangi nasos va to'liq tarmoq (9 mlrd)]
  ~ pul(-9)
  ~ suv = true
  ~ ko("suv", 1.2)
  ~ qur("suv", "suv", 1)
  ~ g("oila", 6)
  ~ g("keksa", 3)
  Uzoq muddatli yechim, lekin byudjetning katta qismi ketdi. #who:nodira
* [Suv tashish grafigi va bepul suv mashinalari (1,5 mlrd), quvur keyingi yil]
  ~ pul(-1.5)
  ~ g("oila", 2)
  Vaqtinchalik yechim. Yozdan omon chiqildi, muammo qoldi. #who:nodira
* [Tashabbusli budjetga loyiha qilib kiritish]
  ~ g("oila", -2)
  ~ karta("tashabbus")
  Ovoz berish kuzda bo'ladi. Bu yoz baribir suvsiz o'tadi. #who:nodira #mood:worried
- -> DONE

=== f_park_qongiroq ===
Avgust oxiri. Viloyat hokimining birinchi o'rinbosari Botir Salimov qo'ng'iroq qildi. #kind:qongiroq #title:«Bo'sh tutib turing» #cam:park
Istiqlol bog'i yonidagi 2 gektar bormi? Hech kimga bermay turing. Yaxshi investor bor, kuzda gaplashamiz. #who:viloyat
U yer parkning bir qismi, 60 ga yaqin katta daraxt bor. Yonidagi yangi massivdan 900 oila ko'chib kelmoqda, 14-maktab esa to'lib ketgan. #who:nodira #mood:worried
* [Tushunarli]
  Kuzda nima bo'lishini kutasiz. #who:nodira
* [Qanday investor? Auksion bo'ladimi?]
  ~ m("viloyat", -2)
  Hammasini vaqti kelganda bilasiz. #who:viloyat #mood:angry
- -> DONE

=== v_park_ota_ona ===
Yangi massivdagi ota-onalar tashabbus guruhi. #kind:qabul #title:Massivga maktab #cam:park #timer:35
900 oila ko'chib keldi. Yaqin atrofda maktab yo'q, 14-maktab bolalarni qabul qilmayapti. Bog' yonidagi bo'sh yerga maktab qurilsa, bolalar piyoda boradi. #who:otaona #timer:35
* [Bu yerni maktab uchun ko'rib chiqaman, investitsiya dasturiga kiritamiz]
  ~ g("oila", 3)
  Ota-onalar 1 400 imzoli petitsiya qoldirdi. #who:otaona #mood:happy
* [Bu yer boshqa maqsadga mo'ljallangan]
  ~ g("oila", -3)
  Qanday maqsadga? Nega hech kim bilmaydi? #who:otaona #mood:angry
* [Hozircha aniq javob bera olmayman]
  ~ g("oila", -1)
  Ota-onalar petitsiyani baribir qoldirib ketdi. #who:nodira
- -> DONE

=== v_madina ===
Madina Tursunova yana keldi. #kind:qabul #title:Mish-mishlar #cam:qabul #timer:35
Istiqlol bog'i yonidagi yer «katta odamlarga» berilarmish, degan gap yuribdi. Rostmi? #who:madina #timer:35
* [Hech qanday qaror yo'q. Yer bo'yicha har qanday qaror faqat ochiq auksion va jamoatchilik muhokamasi orqali bo'ladi]
  ~ m("halol", 2)
  ~ g("yosh", 2)
  Yozib qo'ydim. Shu so'zlaringizni eslab qolaman. #who:madina
* [Izoh yo'q]
  ~ g("yosh", -2)
  «Izoh yo'q» ham javob. #who:madina #mood:angry
* [Bunday gaplarni tarqatmang]
  ~ g("yosh", -4)
  ~ m("halol", -2)
  Demak, gap bor ekan. #who:madina #mood:angry
- -> DONE

=== m_buyruq ===
Oktabr. Kechqurun soat 9 da maxsus telefon jiringladi. #kind:qongiroq #title:Buyruq #cam:park
~ sahna("time:eve")
Eshit. Istiqlol bog'i yonidagi 2 gektarni «Oltin Saroy Invest»ga savdo markazi uchun berasan. Auksionsiz. Vazirlar Mahkamasi qarori keyin chiqadi, hozircha sen farmoyish chiqar. Ertaga ertalab loyiha stolimda bo'lsin. #who:viloyat #mood:angry
Bu masalani telefonda muhokama qilmaymiz. Tushundingmi? #who:viloyat #mood:angry
Siz bilasiz: qishloq xo'jaligiga mo'ljallanmagan bo'sh yer tadbirkorlik uchun faqat E-IJRO AUKSION orqali beriladi. Istisno faqat Prezident yoki Vazirlar Mahkamasi qarori bilan. Bunday qaror yo'q. Parkdagi 60 ta daraxt esa moratoriy ostida. #karta:auksion
Shu yerni ota-onalar maktab uchun so'rab turibdi. 14-maktab to'lgan. #cam:maktab
Javob bering. #timer:60
* [Bajaraman]
  -> bajarish
* [Avval yozma topshiriq bering]
  ~ yozma = true
  ~ m("bosim", 6)
  Yozma?! Sen menga shart qo'yyapsanmi? Ertaga farmoyish bo'lmasa, sening o'rningga boshqasi o'tiradi. #who:viloyat #mood:angry
  Yozma topshiriq yo'q. Lekin endi hamma narsa aniq: bu buyruq qonuniy bo'lsa, nega yozmaydi? #karta:buyruq
  ** [Bajaraman]
     -> bajarish
  ** [Rad etaman]
     -> rad
* [Rad etaman: yer faqat auksion orqali, park daraxtlari himoyada. Bu yerga maktab qurish taklifini kiritaman]
  -> rad

= bajarish
~ buyruq = "bajardi"
~ m("viloyat", 15)
~ m("halol", -20)
~ g("oila", -8)
~ g("yosh", -6)
~ g("keksa", -4)
~ qur("park", "savdo", 3)
~ karta("buyruq")
Farmoyish ertalab imzolandi. Uch kundan keyin parkka ekskavatorlar kirdi. #cam:park
Kechqurun investor Anvar Rahimov o'zi keldi.
Hokim {ayol:opa|aka}, katta rahmat. Bizdan ham minnatdorchilik bo'ladi. #who:investor #mood:happy
Stolga qalin paket qo'ydi. #timer:30
* [Olaman]
  ~ pora_oldi = true
  ~ m("halol", -25)
  ~ sahna("coins:hokimiyat")
  Paket seyfga tushdi. Endi siz bu sxemaning bir qismisiz. #who:nodira #mood:worried
* [Paketni olmayman. Farmoyishni imzoladim, shuning o'zi yetarli]
  ~ m("halol", 3)
  Investor yelka qisdi: «Xohishingiz». #who:investor
- Ertasiga park atrofi temir panjara bilan o'raldi. #cam:park
~ sahna("crowd:park:angry:14:BOG'NI QAYTARING!")
-> DONE

= rad
~ buyruq = "rad"
~ m("viloyat", -25)
~ m("halol", 15)
~ g("oila", 6)
~ g("yosh", 5)
~ karta("fuqarolik")
Telefonda uzoq sukut. Keyin qisqa gudoklar.
Siz maktab qurilishi taklifini investitsiya dasturiga yubordingiz. #cam:maktab
Nodira eshik oldida turibdi.
Endi ehtiyot bo'ling. Bunday rad javobi unutilmaydi. Hammasini yozib qo'ying: sana, soat, kim nima dedi. #who:nodira #mood:worried
* [Korrupsiyaga qarshi kurashish agentligiga hozir xabar beraman]
  ~ aksga = true
  ~ m("bosim", 8)
  ~ m("halol", 5)
  ~ karta("korrupsiya")
  Xabar ro'yxatga olindi. Agentlik javobi: «Ma'lumot tekshiruvga olindi». #who:nodira
* [Hozircha jim turaman, hujjatlarni yig'ib qo'yaman]
  ~ m("bosim", 4)
  Siz hamma narsani yozib, seyfga qo'ydingiz. #who:nodira
- -> DONE
