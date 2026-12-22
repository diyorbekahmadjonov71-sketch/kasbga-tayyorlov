// ---------------- BUDJET TSIKLI (har yili takrorlanadi) ----------------

=== k_yil_boshi ===
Yanvar. Kollegiya zalida o'tgan yil yakunlari. #kind:kollegiya #title:O'tgan yil yakunlari #xona:kollegiya
~ sahna("board:12")
O'tgan yil umumiy taqchillik YaIMga nisbatan {otgan_t} foiz bo'ldi, davlat qarzi {otgan_qarz} foiz. Reyting: {reyting}. #who:sanjar
{taqchil > 3.05:Hisob palatasi chegaradan chiqqanimizni yozadi. Bu yil xarajatni ushlamasak, savol rahbariyatdan keladi.|Chegara ichida qoldik. Endi asosiy savol: bu yil qayerdan tejaymiz va qayerga sarflaymiz?} #who:nigora
Yil boshida tushum kam, xarajat esa tushmaydi: maosh, pensiya, nafaqa — hammasi vaqtida ketishi shart. #who:farhod #mood:worried
+ [Bu yil — tejamkorlik yili: 3 oy ixtiyoriy xarajatlar muzlatiladi]
  ~ tejash(3)
  ~ g("xalqaro", 2)
  ~ g("hudud", -2)
  ~ reyt(1)
  Hokimlar qo'ng'iroq qila boshlaydi, lekin g'azna nafas oladi. #who:farhod
+ [Daromadga e'tibor: soliq ma'muriyatchiligini kuchaytiramiz]
  ~ daromad("Soliq ma'muriyatchiligi", 0.35, 12)
  ~ g("biznes", -3)
  ~ m("bosim", 2)
  Soliqchilar xursand, tadbirkorlar xavotirda. #who:shohruh
+ [O'sish yili: davlat investitsiyalarini oldinroq moliyalashtiramiz]
  ~ bir("Investitsiya loyihalarini oldindan moliyalashtirish", 3)
  ~ osish(0.4)
  ~ g("hudud", 3)
  Qurilish maydonlari jonlanadi. Faqat g'aznani yanvarda ehtiyot qiling. #who:farhod #mood:worried
- -> DONE

=== q_bozor ===
Aprel. Xalqaro bozorda «oyna» ochildi: investorlar rivojlanayotgan bozorlarga pul qo'ymoqda. #kind:kabinet #title:Qarz olish oynasi
Ikki yo'l bor. Dollarda 10 yillik Evrobond: taxminan {yusd_t} foiz. Yoki so'mda 3 yillik xalqaro obligatsiya: taxminan {yuzs_t} foiz. Limitdan {limit_qoldi} trln qoldi. #who:aziza #karta:evrobond
Dollar arzonroq ko'rinadi, lekin kurs xavfi bizda qoladi. So'mdagi qarz qimmat, ammo kurs tushsa qarz oshmaydi. #who:nigora
+ [Dollarda 1 mlrd: arzon, uzoq muddatli]
  ~ qarz("Evrobond, dollarda", 12)
  ~ g("xalqaro", 3)
  ~ reyt(1)
  Talab taklifdan uch baravar ko'p bo'ldi. Lekin har yili kurs o'zgarishi qarzni so'mda oshirib boradi. #who:aziza #mood:happy
+ [So'mda: kurs xavfi yo'q, ichki bozorni ham rivojlantiradi]
  ~ qarz("Xalqaro obligatsiya, so'mda", 12)
  ~ g("xalqaro", 4)
  ~ reyt(2)
  ~ islohot("som_bond")
  So'mdagi obligatsiyalar uchun xorijiy investorlar navbatda turdi. Reyting agentliklari buni ijobiy baholaydi. #who:aziza #mood:happy
+ [Bu yil chiqmaymiz: faqat ichki auksionlar]
  ~ g("xalqaro", -1)
  ~ m("bosim", 2)
  Unda kuzda g'azna tor bo'ladi. Dekabrni oldindan rejalashtirishim kerak. #who:farhod #mood:worried
- -> DONE

=== f_strategiya ===
Iyun. Kelgusi uch yillik fiskal strategiya loyihasi stolingizda. #kind:kabinet #title:Fiskal strategiya
Asosiy savol bitta: kelasi yillarda taqchillikni qancha ushlaymiz? Har bir variant — kimningdir maoshi, kimningdir yo'li. #who:sanjar
Qarzga xizmat ko'rsatish xarajati har yili o'smoqda. Hisob palatasi buni bir necha bor yozdi. #who:nigora #karta:hisob236
+ [3 foiz: hozirgi chegara saqlanadi]
  ~ tayyor(10)
  ~ g("xalqaro", 1)
  Barqaror, tushunarli variant. #who:sanjar
+ [2,5 foiz: qarzni sekinlashtiramiz, xarajatlar o'sishi cheklanadi]
  ~ kelasi("exp", -0.02)
  ~ reyt(3)
  ~ g("xalqaro", 4)
  ~ g("budjetchi", -3)
  ~ g("hudud", -3)
  ~ tayyor(10)
  Investorlar buni darhol sezadi. Vazirliklar esa kuzda baqiradi. #who:aziza
+ [3,5 foiz: ijtimoiy xarajat va investitsiya uchun ko'proq joy]
  ~ kelasi("exp", 0.02)
  ~ reyt(-3)
  ~ g("budjetchi", 3)
  ~ g("hudud", 3)
  ~ m("prezident", 2)
  ~ tayyor(10)
  Bu uchun qonundagi chegarani o'zgartirish kerak bo'ladi. Reyting agentliklari savol beradi. #who:nigora #mood:worried
- -> DONE

=== b_sorovlar ===
Iyul. Kelasi yil budjeti uchun vazirlik va idoralardan so'rovlar keldi. #kind:bolim #title:Budjet so'rovlari #xona:budjet
Hammasini qo'shsak, belgilangan chegaralardan 38 trln so'm ortiq. Har biri «Prezident topshirig'i» deb yozgan. #who:sanjar #mood:worried
Jadvallar tayyor, lekin har bir so'rov bo'yicha yig'ilish o'tkazsak, avgustgacha kechqurun ishlaymiz. #who:jasurbek
+ [Chegaralar qat'iy: kim oshirsa, o'zining boshqa moddasidan qisqartiradi]
  ~ tayyor(15)
  ~ g("budjetchi", -2)
  ~ g("hudud", -2)
  ~ ijro(0.02)
  Vazirliklar norozi, lekin jadval toza. #who:sanjar
+ [Har bir so'rov bo'yicha alohida muzokara]
  ~ tayyor(8)
  ~ m("bosim", 4)
  ~ sahna("late:1")
  ~ ochish("kech_ish")
  Xodimlar bu oy kechgacha qoladi. #who:jasurbek #mood:worried
+ [So'rovlarning uchdan birini qondiramiz]
  ~ kelasi("exp", 0.015)
  ~ tayyor(12)
  ~ g("budjetchi", 3)
  ~ g("hudud", 3)
  ~ reyt(-1)
  Hamma biroz xursand. Faqat taqchillik ham biroz «xursand». #who:nigora
- -> DONE

=== h_parametr ===
Avgust. Hukumat yig'ilishi videoselektor orqali. Kelasi yil budjetining asosiy parametrlari. #kind:hukumat #title:Budjet parametrlari
Rahbariyat ikki narsani so'rayapti: taqchillik chegarada qolsin, ijtimoiy xarajatlar kamaymasin. Daromad prognozini qanday olasiz? #who:pa
Daromadning bir qismi oltin va mis narxiga bog'liq. Narxni yuqori olsak, chiroyli ko'rinadi. Past olsak, keyin ortib qolishi mumkin. #who:nigora #karta:daromad_kam
+ [Ehtiyotkor prognoz: oltin narxini past olamiz]
  ~ tayyor(15)
  ~ m("prezident", -2)
  ~ reyt(2)
  ~ ochish("ehtiyot")
  Raqam kamtarroq chiqdi, lekin xavf kam. #who:pa
+ [Real prognoz: bozor kutganicha]
  ~ tayyor(15)
  Bu parametrlar bilan ishlasa bo'ladi. #who:pa
+ [Optimistik prognoz: xarajatlarga ko'proq joy qoladi]
  ~ tayyor(15)
  ~ m("prezident", 3)
  ~ kelasi("exp", 0.01)
  ~ keyin("n_prognoz_xato", 6)
  Chiroyli raqamlar. Faqat bozor ular bilan kelishadimi? #who:nigora #mood:worried
- -> DONE

=== n_prognoz_xato ===
«Budjet daromadlari reja bo'yicha bajarilmayapti» #kind:yangilik
~ shok("daromad", -0.04, 6)
~ m("prezident", -4)
~ reyt(-2)
Optimistik prognoz asosida tuzilgan budjetda tushum rejadan orqada qoldi. Ekspertlar oltin narxi prognozini haddan ortiq yuqori deb hisoblaydi.
-> DONE

=== b_muzokara ===
Sentyabr. Kabinetingizga ikki vazir birga kirdi. #kind:kabinet #title:Vazirliklar bilan muzokara
Maktablarda o'rinlar yetishmaydi, o'qituvchilar maoshi bozor bilan raqobat qila olmayapti. Bizga qo'shimcha 6 trln kerak. #who:talim
Shifoxonalarda dori, poliklinikalarda shifokor yo'q. Bizga ham 6 trln. Bitta pul ikkiga bo'linmaydi, men bilaman. #who:sogliq
Chegaradan atigi 5 trln joy qoldi. Undan ortig'i — qarz. #who:sanjar
+ [Teng bo'lamiz: har biriga 2,5 trln]
  ~ kelasi("exp", 0.01)
  ~ g("budjetchi", 2)
  ~ tayyor(15)
  Ikkalasi ham to'liq rozi emas. Demak, adolatli. #who:sanjar
+ [Ta'lim birinchi: 4 trln ta'limga, 1 trln sog'liqqa]
  ~ kelasi("exp", 0.01)
  ~ g("budjetchi", 1)
  ~ g("aholi", 1)
  ~ tayyor(15)
  Sog'liqni saqlash vaziri eshikni sekin yopdi. #who:dilfuza
+ [Hech kimga yangi pul yo'q: avval samaradorlik auditi]
  ~ g("budjetchi", -4)
  ~ reyt(1)
  ~ tayyor(10)
  ~ m("prezident", -2)
  Ikkala vazir ham rahbariyatga yozadi. Lekin audit natijasi kelgusida asos bo'ladi. #who:sanjar #mood:worried
- -> DONE

=== b_15oktyabr ===
~ xom = false
Oktyabr. Budjet kodeksiga ko'ra, Davlat budjeti loyihasi va budjetnoma 15-oktyabrgacha Oliy Majlisga kiritilishi kerak. #kind:bolim #title:15-oktyabr #xona:budjet #karta:kodeks97
{ tayyor_p >= 100:
  Hamma ilovalar tayyor. Bugun kechqurun Vazirlar Mahkamasiga yuboramiz. #who:sanjar #mood:happy
  -> tayyor_ok
}
Loyiha {tayyor_p} foiz tayyor. Ilovalar, budjetnoma, qarz limitlari — hali ishlash kerak. #who:sanjar #mood:worried
+ [Bugun tun bo'yi butun jamoa bilan ishlaymiz]
  ~ tayyor(100)
  ~ m("bosim", 8)
  ~ sahna("late:2")
  ~ ochish("tun_ish")
  ~ baxt(-6)
  Ertalab soat 5 da oxirgi ilova imzolandi. Xodimlarning ko'zlari qizil, lekin muddat buzilmadi. #who:sanjar
+ [Bor holicha kiritamiz, kamchiliklarni parlamentda tuzatamiz]
  ~ tayyor(100)
  ~ xom = true
  ~ m("halol", -2)
  Deputatlar xatolarni topadi. Tayyorlaning. #who:nigora #mood:worried
+ [Muddatni 10 kunga uzaytirishni so'raymiz]
  ~ tayyor(100)
  ~ m("prezident", -6)
  ~ reyt(-1)
  Rahbariyat xursand emas. Matbuot «budjet yana kechikdi» deb yozadi. #who:dilfuza #mood:worried
- -> DONE
= tayyor_ok
~ m("prezident", 3)
~ ijro(0.02)
Muddatdan oldin. Bu vazirlikda ko'p bo'lmagan hodisa. #who:dilfuza #mood:happy
-> DONE

=== p_birinchi ===
Noyabr. Qonunchilik palatasining Budjet va iqtisodiy masalalar qo'mitasi. Budjet loyihasi birinchi o'qishda. #kind:parlament #title:Oliy Majlisda #xona:kollegiya
~ sahna("board:12")
Vazir, qarzga xizmat ko'rsatish xarajati har yili oshmoqda. Hisob palatasi 2029-yilda u daromadning chorak qismiga yaqinlashishini yozdi. Bunga qanday javob berasiz? #who:deputat #karta:hisob236
{xom:Bundan tashqari, ilovalarda raqamlar bir-biriga to'g'ri kelmayapti. Biz qanday hujjatga ovoz beramiz?|}
+ [Ochiq javob: xavfni tan olaman va qarz limitini har chorak hisobot qilaman]
  ~ islohot("ochiqlik")
  ~ m("halol", 3)
  ~ g("aholi", 2)
  ~ reyt(1)
  Deputatlar bosh irg'adi. Kamdan-kam vazir «xavf bor» deydi. #who:deputat #mood:happy
+ [Qarz/YaIM 30 foizdan past, xavotirga o'rin yo'q]
  ~ m("prezident", 1)
  ~ m("halol", -1)
  Javob rasmiy. Qo'mita a'zolari ishonmagan holda qo'l ko'tardi. #who:deputat
+ [Deputatlarning mahalliy loyihalarini qo'llab-quvvatlashga va'da beraman]
  ~ kelasi("exp", 0.005)
  ~ g("hudud", 3)
  ~ m("halol", -3)
  Loyiha osonroq o'tdi. Ertaga har bir deputat o'z «va'da»sini so'rab keladi. #who:dilfuza #mood:worried
- -> DONE

=== d_yil_oxiri ===
Dekabr. G'aznachilikda yil oxiri ko'chkisi: vazirliklar yil davomida sarflamagan pulini bir oyda sarflashga shoshilmoqda. #kind:bolim #title:Yil oxiri #xona:gazna
Navbatda {gazna < 15:g'azna qoldig'idan ko'p|} to'lov so'rovlari bor: mebel, mashina, «konferensiya», ta'mir. Qoida bo'yicha ular rejadagi pul. #who:farhod #mood:worried
Agar to'xtatsak, kelasi yil ular shu summani yana so'raydi. To'xtatmasak, yanvarda g'azna bo'sh qoladi. #who:sanjar
+ [Faqat maosh, pensiya, dori va kommunal to'lovlar o'tsin; qolganini muzlatamiz]
  ~ tushum("Yil oxiridagi tejash", 3)
  ~ g("budjetchi", -2)
  ~ g("hudud", -3)
  ~ reyt(1)
  ~ islohot("dekabr")
  Telefonlar to'xtamadi, lekin g'azna yanvarga to'la kirdi. #who:farhod #mood:happy
+ [Reja — bu reja: hammasi o'tadi]
  ~ bir("Yil oxiri xarajatlari", 2.5)
  ~ g("hudud", 2)
  Vazirliklar mamnun. Hisob palatasi esa «dekabr xaridlari»ni yana o'rganadi. #who:farhod
+ [Har bir yirik to'lovni ichki audit tekshirib o'tkazadi]
  ~ ijro(0.03)
  ~ tushum("Asossiz to'lovlar to'xtatildi", 1.2)
  ~ m("bosim", 3)
  Auditorlar uch kun kechgacha ishladi. 1,2 trln asossiz to'lov topildi. #who:bobur #mood:happy
- -> DONE
