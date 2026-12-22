// Vazir: 5 yil — Iqtisodiyot va moliya vaziri. Raqamlar trillion so'mda.
EXTERNAL m(k, v)
EXTERNAL g(k, v)
EXTERNAL xarajat(t, v, n)
EXTERNAL daromad(t, v, n)
EXTERNAL bir(t, v)
EXTERNAL tushum(t, v)
EXTERNAL qarz(t, v)
EXTERNAL xususiy(v)
EXTERNAL limit(v)
EXTERNAL reyt(v)
EXTERNAL infl(v)
EXTERNAL osish(v)
EXTERNAL tejash(n)
EXTERNAL qqs(k)
EXTERNAL tarif(v)
EXTERNAL islohot(k)
EXTERNAL tayyor(v)
EXTERNAL keyin(knot, q)
EXTERNAL karta(id)
EXTERNAL sahna(cue)
EXTERNAL ochish(k)
EXTERNAL ijro(v)
EXTERNAL baxt(v)
EXTERNAL hamyon(v)
EXTERNAL sogliq(v)
EXTERNAL pora(v)
EXTERNAL shok(k, v, n)
EXTERNAL kelasi(k, v)
EXTERNAL oila(k, v)

VAR yil = 1
VAR hamyon_t = "900"
VAR semestr_t = "326"
VAR oylik_t = "85"
VAR aqsh = true
VAR kech_qoldi = false
VAR oy = 0
VAR ayol = false
VAR prezident = 60
VAR halollik = 70
VAR gazna = 22
VAR gazna_t = "22"
VAR taqchil_t = "3,0"
VAR taqchil = 3.0
VAR qarz_yaim = 25
VAR qarz_t = "25,0"
VAR reyting = "BB"
VAR usd_t = "12 080"
VAR infl_t = "6,0"
VAR yusd_t = "6,4"
VAR yuzs_t = "12,3"
VAR tayyor_p = 0
VAR limit_qoldi = 85
VAR kech_vaqt = "20:30"
VAR ish_ogir = 0
VAR kech_soni = 0
VAR yakun = ""
VAR pora_oldi = 0
VAR kassa_soni = 0
VAR otgan_t = ""
VAR otgan_qarz = ""
VAR soe_kafolat = false
VAR dxsh = ""
VAR xususiy_yol = ""
VAR tarif_oshdi = false
VAR qqs_yol = ""
VAR transfert = 0
VAR xom = false
VAR ochiqlik_bor = false

=== v_kirish ===
Prezident farmoni bilan siz O'zbekiston Respublikasining Iqtisodiyot va moliya vaziri etib tayinlandingiz. #kind:kirish #title:Birinchi kun #xona:lift
Ertalab soat to'qqiz. Lift beshinchi qavatda to'xtadi. Lift holida bir necha xodim kutib turibdi, kimdir gul ushlagan.
Xush kelibsiz, {ayol:vazir xonim|vazir janoblari}! Men Dilfuza, yordamchingizman. Bugun hech qanday shoshilinch ish yo'q: avval xonangizni ko'rsataman, bemalol joylashib oling. #who:dilfuza #mood:happy
Mashinangiz pastda, vazir. Qayerga kerak bo'lsa — kechasimi, kunduzimi — men shu yerdaman. Rashid aka deyavering. #who:rashid #mood:happy
+ [Xodimlar bilan birma-bir qo'l berib ko'rishaman]
  ~ g("budjetchi", 1)
  ~ ijro(0.01)
  Xodimlar bir-biriga qarab qo'yishdi: oldingi vazirlar odatda to'g'ri kabinetga o'tib ketardi. #who:dilfuza #mood:happy
+ [Rahmat. Kabinetni ko'rsating]
  Marhamat, mana bu yoqqa. #who:dilfuza
- -> DONE

=== v_joylash ===
Vazir kabineti keng va yorug'. Derazadan Toshkent ko'rinadi: teleminora, Tashkent City minoralari, uzoqda Chimyon tog'lari. #kind:kabinet #title:Joylashish #yurish:qabulxona
Stolda faqat bitta papka: «Vazirlik tuzilmasi». Javonlarda oldingi vazirdan qolgan budjet qonunlari.
Oldingi vazir mebelni o'zgartirmagan ekan. Xohlasangiz, yangilarini buyurtma qilamiz — qanday bo'lsin? #who:dilfuza
+ [Hech narsa kerak emas: stol-stul bor, pul budjetda qolsin]
  ~ m("halol", 2)
  ~ g("aholi", 1)
  Xodimlar orasida bu gap tez tarqaladi. Yaxshi ma'noda. #who:dilfuza #mood:happy
+ [Faqat stolni deraza yoniga suring: yorug'lik kerak]
  ~ m("bosim", -2)
  Ikki xodim stolni surdi. Endi qog'ozga quyosh tushadi. #who:dilfuza
+ [Yangi mebel va katta ekran buyurtma qilinsin]
  ~ m("halol", -3)
  ~ g("aholi", -1)
  Buyurtma beraman. Faqat xaridlar bo'limi buni ham «davlat xaridi» sifatida rasmiylashtiradi. #who:dilfuza #mood:worried
- Choy damlab qo'ydim. Yarim soatdan keyin kollegiya zalida jamoa bilan tanishasiz. Shoshilmang: bugun faqat tanishuv. #who:dilfuza #mood:happy
-> DONE

=== v_tanishuv ===
Kollegiya zalida departament rahbarlari to'plangan. Bugun raqamlar ham, muammolar ham yo'q — faqat tanishuv. #kind:kollegiya #title:Jamoa bilan tanishuv #xona:kollegiya
~ sahna("board:12")
Sanjar Nazarov, birinchi o'rinbosar. Davlat budjeti: har bir so'm qayerdan kelib, qayerga ketishi — mening ishim. #who:sanjar #mood:happy
Aziza Yo'ldosheva, o'rinbosar. Davlat qarzi va xalqaro moliya: obligatsiyalar, Jahon banki, XVF, reyting agentliklari. #who:aziza #mood:happy
Farhod Ergashev, G'aznachilik. Davlatning hamyoni: maosh, pensiya, har bir to'lov biz orqali o'tadi. #who:farhod
Shohruh Qodirov, soliq-budjet siyosati. Qaysi soliq qancha keltirishini va imtiyozlar qancha «yeyishini» hisoblaymiz. #who:shohruh
Bobur Mirzayev, davlat xaridlari va ichki audit. Pul qonun bo'yicha sarflanyaptimi — shunga qaraymiz. #who:bobur
Nigora Usmonova, makroprognoz: iqtisodiy o'sish, inflyatsiya va daromad prognozlari. #who:nigora
Lola Hasanova, «Ochiq budjet» markazi. Fuqarolar budjetni ko'radi va o'z mahallasi loyihalariga ovoz beradi. #who:lola #mood:happy
Endi siz bir og'iz gapiring, vazir. Jamoa sizni tinglaydi. #who:dilfuza
+ [«Mendan bitta talab: raqamlar halol va ochiq bo'lsin»]
  ~ m("halol", 2)
  ~ ijro(0.02)
  Zalda kimdir bosh irg'adi, kimdir yonidagiga qarab qo'ydi. #who:dilfuza
+ [«Avval sizlarni tinglayman: har bir departamentga o'zim boraman»]
  ~ ijro(0.02)
  ~ g("budjetchi", 1)
  Departament boshliqlari stollarini tartibga keltirishga shoshildi. #who:sanjar #mood:happy
+ [«Natija bo'lsa — mukofot, natija bo'lmasa — talab»]
  ~ ijro(0.03)
  ~ m("bosim", 2)
  Zal jim bo'lib qoldi. Hamma tushundi. #who:farhod
- -> DONE

=== v_brifing ===
Fevral boshi. Birinchi oy jamoa va departamentlar bilan tanishuvga ketdi. Endi uch o'rinbosar kabinetga birinchi ish brifingi bilan keldi. #kind:kabinet #title:Ish bilan tanishuv
2027-yil budjeti 1-yanvardan kuchga kirgan. G'aznaning yagona hisobvarag'ida {gazna_t} trln so'm bor. #who:dilfuza
Qisqa qilib aytsam: daromad 416 trln, xarajat 464,7 trln. Qarzga olib beriladigan kreditlar bilan umumiy taqchillik YaIMning 3 foizi, ya'ni qonundagi chegarada. Bir so'm ortiqcha va'da — chegaradan chiqish degani. #who:sanjar #karta:budjet2027
Bu yil yangi qarzga bitta umumiy limit bor: 85 trln so'm. Shuning ichida Evrobond ham, ichki auksion ham. Qarzning o'zini qaytarishga esa 43,9 trln ketadi. #who:aziza #karta:qarz_limit
Vazirlikning eng katta muammosi — budjetni yil oxirigacha yetkazish. Pul har oy kirib-chiqib turadi, lekin yanvar-fevralda tushum kam, dekabrda esa hamma birdan to'lov so'raydi. #who:farhod #mood:worried
Vazir faqat shu binoda o'tirmaydi: yil davomida viloyatlarga uchib borib, muammolarni joyida hal qilasiz. Birinchi safar mart oyida. #who:dilfuza
+ [Har oy kollegiya: raqamlar ochiq, muammo yashirilmaydi]
  ~ ijro(0.04)
  ~ islohot("ochiqlik")
  ~ m("bosim", 2)
  Kollegiya jadvali bugunoq tuziladi. Har oy birinchi dushanba. #who:dilfuza
+ [Birinchi oy hamma departamentni o'zim aylanib chiqaman]
  ~ ijro(0.02)
  ~ g("budjetchi", 1)
  ~ m("bosim", 3)
  Xodimlar vazirni o'z stolida ko'rishga o'rganmagan. Yaxshi boshlanish. #who:sanjar #mood:happy
+ [O'rinbosarlarga ishonaman, men faqat katta qarorlarni olaman]
  ~ m("bosim", -3)
  ~ ijro(-0.02)
  Tushunarli. Lekin katta qarorlar ham kichik raqamlardan boshlanadi. #who:farhod
- Har oy vazirlik qavatida bir necha departamentda hal qilinmagan masala kutadi: ular sariq «!» belgisi bilan ko'rinadi. Bir kunda ikkitasiga ulgurasiz. #who:dilfuza
-> DONE
