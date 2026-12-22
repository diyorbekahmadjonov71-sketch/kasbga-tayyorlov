// Hokim: 5 yil — karyera rejimi. Til: o'zbek (lotin). Matn ink formatida (inkle, MIT).
// Effektlar: m(meter), g(guruh), pul(mlrd), ko(ko'rsatkich), qur(joy, tur, chorak), keyin(knot, chorak), karta(id), sahna(buyruq)
EXTERNAL m(k, v)
EXTERNAL g(k, v)
EXTERNAL pul(v)
EXTERNAL ko(k, v)
EXTERNAL qur(joy, tur, q)
EXTERNAL keyin(knot, q)
EXTERNAL karta(id)
EXTERNAL sahna(cue)
EXTERNAL hamyon(v)
EXTERNAL baxt(v)
EXTERNAL sogliq(v)
EXTERNAL odat(k, v)
EXTERNAL intizom(v)
EXTERNAL xazina(v)
EXTERNAL pora(v)
EXTERNAL invest(k, v)
EXTERNAL qarz(v)
EXTERNAL tolov(nom, v, n)
EXTERNAL rejim(k)
EXTERNAL ochish(k)
EXTERNAL stavka(v)
EXTERNAL toy()
EXTERNAL komir_gacha(t)
EXTERNAL zaxira(tovar, t)
EXTERNAL sotish(tovar, joy)
EXTERNAL soliq(k)
EXTERNAL uyi(tur)
EXTERNAL ipoteka(v)
EXTERNAL ijro(v)
EXTERNAL vada_ber(k)
EXTERNAL majburiyat(t, v, n)
EXTERNAL tejash(n)

VAR yil = 1
VAR ayol = false
VAR chorak = 1
VAR budjet = 38
VAR ishonch = 55
VAR viloyat_ish = 60
VAR halollik = 70
VAR suv = false
VAR suv_yarim = false
VAR yol = false
VAR navbat_buzildi = false
VAR pora_oldi = false
VAR ilova = ""
VAR bogcha = ""
VAR gisht = ""
VAR soxta_royxat = false
VAR daraxt = ""
VAR sel_tayyor = false
VAR buyruq = ""
VAR yozma = false
VAR aksga = false
VAR sud = false
VAR sotildi = false
VAR tergov = ""
VAR pripiska = false
VAR homiylik = ""
VAR yakun = ""
VAR naqd = 18
VAR jamgarma = 18
VAR uy_turi = "kv"
VAR boylik = 18
VAR chekadi = false
VAR grant = false
VAR k_bekzod = false
VAR k_sevara = false
VAR k_summa = 0
VAR toy_tur = ""
VAR p_iliq = 25
VAR p_odatiy = 50
VAR p_qattiq = 25
VAR komir_t = 0
VAR komir_narx = 860
VAR komir_narx_t = ""
VAR kart_narx = 0
VAR piyoz_narx = 0
VAR ombor_k = 0
VAR ombor_p = 0
VAR jazo = 0
VAR kech_vaqt = ""
VAR kech_soni = 0
VAR kech_keldi = false
VAR ish_ogir = 0
VAR majburiy = 0
VAR transfert = 0
VAR jazo_sabab = ""
VAR bozor = ""
VAR qish_yashirdi = false
VAR investor = ""
VAR kompyuter = ""
VAR orin_tekshir = false
VAR orin_ogoh = false
VAR orin_fosh = ""
VAR tender = ""
VAR yb_loyiha = ""
VAR shifo_loyiha = ""
VAR vada_natija = ""
VAR vada_matn = ""
VAR lp_tender = ""
VAR oy_tender = ""

=== m_kirish ===
2027-yil, yanvar. Viloyat hokimining qarori bilan siz Bog'iston tumani hokimi etib tayinlandingiz. #kind:kirish #title:Tayinlov #cam:tuman
Tumanda 214 600 kishi yashaydi, 41 ta mahalla bor. Har bir qaroringiz kimningdir hayotiga ta'sir qiladi.
Ertalab birinchi bo'lib o'rinbosaringiz kirdi. #cam:hokimiyat
Xush kelibsiz! Men Nodira Qosimova, iqtisodiyot bo'yicha o'rinbosaringizman. Boshidanoq aytay: bu yerda his-tuyg'u emas, raqam gapiradi. #who:nodira
Chap tomondagi «Tuman» panelida aholi, tug'ilish, bog'cha va maktab o'rinlari, ishsizlik bo'yicha so'nggi ma'lumotlar bor. Har bir qarordan oldin unga qarang. #who:nodira
Tug'ilish uch yildan beri kamaymoqda: 2024-yilda 4 690 ta, o'tgan yili 4 310 ta chaqaloq tug'ildi. Respublikada ham shunday, 2025-yilda tug'ilganlar 46,8 ming kamaydi. #who:nodira #karta:demo
Bu yil rivojlanish uchun 38 milliard so'm bor. Arizalar esa bundan uch barobar ko'p. #who:nodira #mood:worried
* [Avval aholini eshitaman. Qabul kunini boshlaymiz.]
  ~ g("keksa", 2)
  ~ g("oila", 2)
  To'g'ri. Odamlar sizni hali tanimaydi, birinchi taassurot muhim. #who:nodira #mood:happy
* [Avval raqamlarni o'rganaman. Hisobotlarni stolimga qo'ying.]
  ~ m("viloyat", 2)
  Yaxshi. Lekin eshik oldida navbat kutib turibdi. #who:nodira
- Har chorakda fuqarolar qabuli, bitta katta masala va kutilmagan voqealar bo'ladi. Staj ortgan sari ish ham, qaror ham qiyinlashadi. #who:nodira
Yana bir narsa: oddiy «to'g'ri» va «noto'g'ri» javob kam bo'ladi. Ko'pincha ikkala yo'l ham kerak, faqat oqibati boshqacha. #who:nodira
-> DONE

// ---------------- 1-YIL ----------------

=== m_suv_yol ===
Rivojlanish jamg'armasidan 12 milliard so'm ajratish kerak. Stolingizda ikkita ariza. #kind:masala #title:Suvmi yoki yo'lmi? #cam:shorkol
Sho'rko'l mahallasida 3 100 kishi markazlashgan ichimlik suvisiz yashaydi. Suvni mashinada sotib olishadi, yozda oshqozon-ichak kasalliklari ko'payadi. #who:nodira
Ikkinchisi: markazdagi 4 ta asosiy ko'cha, jami 11 km. Chuqurlar ko'p, avtobuslar buziladi. May oyida viloyat hokimi tumanga keladi. #who:nodira #cam:yol
Ikkala loyiha ham 12 milliard. Ikkovi ham kerak. Tumanda markazlashgan suv qamrovi 81%, ichki yo'llarning 37% qoniqarsiz. #who:nodira
* [Sho'rko'lga ichimlik suvi tarmog'i (12 mlrd)]
  ~ pul(-12)
  ~ suv = true
  ~ qur("suv", "suv", 2)
  ~ ko("suv", 1.4)
  ~ g("oila", 5)
  ~ g("keksa", 3)
  ~ g("ishchi", 3)
  ~ m("viloyat", -6)
  ~ sahna("crowd:shorkol:happy:9:RAHMAT!")
  Sho'rko'l mahallasida xursandchilik. Quvur yotqizish ikki chorak davom etadi. #cam:shorkol
  May oyida viloyat hokimi chuqur ko'chalardan o'tib, «Markaz uyat holatda» deb qoldi. #who:viloyat #mood:angry
* [Markazdagi 4 ta ko'chani ta'mirlash (12 mlrd)]
  ~ pul(-12)
  ~ yol = true
  ~ ko("yol", -3)
  ~ g("tadbir", 4)
  ~ g("yosh", 2)
  ~ g("oila", -2)
  ~ m("viloyat", 8)
  ~ keyin("n_shorkol_yol", 2)
  Ko'chalar may oyigacha tayyor bo'ldi. Viloyat hokimi mamnun. #cam:yol
  Sho'rko'lda esa odamlar yana suv mashinasini kutmoqda. #who:nodira #mood:worried
* [Teng bo'lish: 6 mlrd suvning 1-bosqichiga, 6 mlrd 2 ta ko'chaga]
  ~ pul(-12)
  ~ suv_yarim = true
  ~ ko("suv", 0.7)
  ~ ko("yol", -1.5)
  ~ g("oila", 2)
  ~ g("tadbir", 1)
  ~ m("viloyat", 2)
  ~ qur("suv", "suv", 3)
  Ikkala ish boshlandi, lekin ikkalasi ham yarim. Sho'rko'lning yarmi suvga ulanadi, qolgan 1 500 kishi kutadi. #who:nodira
  Yarim loyihalar ko'pincha qimmatga tushadi: pudratchi ikki marta keladi, smeta oshadi. #who:nodira
- Bunday qarorda to'rt narsani solishtiring: necha kishiga ta'sir qiladi, zarar qanchalik og'ir, uni keyin tuzatib bo'ladimi va kim kutishi kerak bo'ladi. #karta:qaror
-> DONE

=== n_shorkol_yol ===
Sho'rko'l aholisi suv so'rab yo'lni to'sdi #kind:yangilik #cam:shorkol
~ sahna("crowd:shorkol:angry:12:SUV KERAK!")
~ g("oila", -4)
~ g("keksa", -3)
~ m("viloyat", -4)
Yoz jaziramasida 60 ga yaqin aholi Sho'rko'l yo'lini bir soat to'sib turdi. Poliklinikaga ichburug' bilan murojaatlar o'tgan yilga nisbatan ko'paygan.
-> DONE

=== v_chiroq ===
Ra'no opa, 67 yosh, Navbahor mahallasi. #kind:qabul #title:Ko'cha chirog'i #cam:qabul
Bolam, ko'chamizdagi 14 ta chiroqdan 9 tasi uch oydan beri yonmaydi. Nevaralarim maktabdan qorong'ida qaytadi. Mahallaga ham, elektr tarmog'iga ham aytdik, bir-biriga yuboradi. #who:raano #mood:worried
* [Obodonlashtirish bo'limiga 10 kun muddat bilan yozma topshiriq beraman va o'zim nazorat qilaman]
  ~ pul(-0.2)
  ~ g("keksa", 4)
  ~ g("oila", 2)
  ~ keyin("n_chiroq", 0)
  Rahmat, bolam. Ko'rayliq-chi, aytganingiz bo'ladimi. #who:raano #mood:happy
  Kichik muammolarni aniq ijrochi, muddat va nazorat bilan topshirsangiz, ular katta muammoga aylanmaydi. #who:nodira
* [Mahalla hashar qilib, chiroqlarni o'zi almashtirsin]
  ~ g("keksa", -4)
  ~ g("oila", -2)
  Hashar? Elektr ustuniga keksalar chiqadimi? Bu davlatning ishi-ku. #who:raano #mood:angry
* [Tashabbusli budjetga taklif kiriting, ovoz to'plasangiz moliyalashtiramiz]
  ~ g("keksa", -2)
  ~ g("yosh", 1)
  ~ karta("tashabbus")
  Ovoz to'plash yarim yil oladi-ku. Bu yerda bor-yo'g'i lampa almashtirish kerak. #who:raano #mood:worried
  Tashabbusli budjet katta loyihalar uchun yaxshi. Oddiy ta'mir esa xizmatning o'z vazifasi. #who:nodira
- -> DONE

=== n_chiroq ===
Navbahorda 9 ta ko'cha chirog'i qayta yondi #kind:yangilik #cam:navbahor
~ g("keksa", 1)
Mahalla raisi: «Hokimlik aytgan muddatda bajardi». Ijro uchun 10 kun yetdi.
-> DONE

=== v_navbat ===
Dilnoza Rahimova, 27 yosh, Sho'rko'l mahallasi. #kind:qabul #title:Bog'cha navbati #cam:qabul
Qizim 4 yoshda, 14 oydan beri davlat bog'chasi navbatida turibmiz. Men o'zim tarbiyachiman, ikki yildan beri ishsizman. Eshitishimcha, hamma «tanish orqali» kiryapti. #who:dilnoza #mood:worried
Tumanda 3–6 yoshli bolalarning 71 foizi bog'chaga qamrab olingan. Navbatda 2 900 bola bor. #who:nodira
* [Mudiraga qo'ng'iroq qilib, qizingizni navbatsiz joylashtiraman]
  ~ navbat_buzildi = true
  ~ m("halol", -10)
  ~ g("oila", 1)
  ~ keyin("n_navbat_fosh", 2)
  ~ karta("navbat")
  Rahmat! Hech kimga aytmayman. #who:dilnoza #mood:happy
  Navbatda turgan 2 899 bola ham kimningdir farzandi. #who:nodira #mood:worried
* [Navbat my.gov.uz da ochiq yuritiladi. Ijtimoiy xodim bilan oilangizning holatini ko'rib chiqamiz: imtiyoz bo'lishi mumkin]
  ~ m("halol", 3)
  ~ g("oila", 1)
  ~ karta("navbat")
  Demak, tanish shart emas ekan-da. Mayli, hujjatlarni olib kelaman. #who:dilnoza
* [Siz tarbiyachisiz: uyingizda oilaviy bog'cha oching. Ro'yxatdan o'tish va imtiyozli kreditda yordam beramiz]
  ~ ko("mtt", 0.3)
  ~ ko("ishsiz", -0.02)
  ~ g("oila", 3)
  ~ g("yosh", 1)
  ~ karta("mtt")
  O'zimmi? Uyimiz katta, mahallada 10–12 bola bemalol sig'adi... O'ylab ko'raman! #who:dilnoza #mood:happy
  Bitta qaror bilan ham ish o'rni, ham bog'cha o'rni paydo bo'ldi. #who:nodira #mood:happy
- -> DONE

=== n_navbat_fosh ===
Bloger: «Bog'cha navbati hokim qo'ng'irog'i bilan buzildi» #kind:yangilik #cam:hokimiyat
~ g("oila", -6)
~ g("yosh", -3)
~ m("viloyat", -3)
«Bog'iston 24» kanali navbatdagi ro'yxatni solishtirib, bir bola 600 kishini «sakrab o'tgani»ni e'lon qildi. Maktabgacha ta'lim bo'limi tekshiruv boshladi.
-> DONE

=== v_migrant ===
Sardor Qodirov, 24 yosh, Oqsoy mahallasi. #kind:qabul #title:Qaytgan migrant #cam:qabul
Uch yil Rossiyada qurilishda ishladim. Endi u yoqqa yo'l og'irlashdi, pul ham avvalgidek emas. Qaytib keldim, lekin bu yerda ish yo'q. #who:sardor #mood:worried
Respublikada 2025-yilda xorijdan 18,9 milliard dollar pul o'tkazmasi kelgan. Migratsiya yo'nalishi esa Yevropa va Osiyoga siljimoqda. #who:nodira #karta:migr
* [«Ishga marhamat» monomarkazi: payvandchilik va koreys tili kursi vaucher bilan bepul. Keyin tashkiliy migratsiya yoki mahalliy zavod]
  ~ ko("ishsiz", -0.03)
  ~ g("yosh", 3)
  ~ g("ishchi", 2)
  ~ karta("monomarkaz")
  Til kursi ham bormi? Koreyada maosh Rossiyadagidan ikki barobar ko'p deyishadi. Yozildim! #who:sardor #mood:happy
* [Hokimlikka haydovchi qilib olaman]
  ~ m("halol", -4)
  ~ pul(-0.1)
  ~ g("yosh", 1)
  Rahmat... Lekin hokimlikda bo'sh shtat yo'q edi-ku? #who:sardor
  Ishga tanlovsiz olish boshqalarga adolatsiz. Ertaga yana 50 kishi shu iltimos bilan keladi. #who:nodira #mood:worried
* [Oilaviy tadbirkorlik krediti oling, taksi qiling]
  ~ g("yosh", 1)
  ~ ko("ishsiz", -0.01)
  Kredit-ku olaman, lekin tumanda taksichi allaqachon ko'p... #who:sardor #mood:worried
- -> DONE

=== v_fermer_kanal ===
Qodir aka Usmonov, 54 yosh, fermer. #kind:qabul #title:Kanal tozalanmagan #cam:dala
Hokim {ayol:singlim|uka}, Bo'zsuv tarmog'idan kelgan kanal loyqa bosib yotibdi. 40 gektar paxtamga suv yetmayapti. Suv xo'jaligi «hokimlik bilan hashar qilinglar» deydi. #who:qodir #mood:angry
* [Hashar e'lon qilaman: barcha tashkilotlar, o'qituvchi va shifokorlar ham chiqsin]
  ~ g("fermer", 3)
  ~ g("oila", -3)
  ~ m("halol", -4)
  ~ keyin("n_hashar", 1)
  Mana bu gap! Ertaga ketmon olib chiqamiz. #who:qodir #mood:happy
* [Suv xo'jaligi bo'limi bilan bitta reja: ekskavator ijarasi, xarajatni fermerlar bilan bo'lishamiz]
  ~ pul(-1.2)
  ~ g("fermer", 4)
  ~ m("viloyat", 1)
  Texnika bilan bir haftada tozalanadi. Fermerlar ulushini beradi, menga faqat tartib kerak edi. #who:qodir #mood:happy
  Muammoning egasi kimligini aniqlab, uni majburiyat bilan bog'lash, odamlarni majburlashdan yaxshiroq. #who:nodira
* [Bu suv xo'jaligining vazifasi, ularga yozma topshiriq yuboraman]
  ~ g("fermer", -3)
  ~ keyin("n_kanal_kech", 1)
  Yozma topshiriq bilan suv kelmaydi, {ayol:singlim|uka}. Ular sizga, siz ularga... #who:qodir #mood:angry
- -> DONE

=== n_hashar ===
O'qituvchilar dars o'rniga kanal tozalashda #kind:yangilik #cam:dala
~ g("oila", -2)
~ m("viloyat", -3)
Ota-onalar «darslar qoldirildi» deb shikoyat qildi. Ta'lim bo'limi xodimlarni ta'lim bilan bog'liq bo'lmagan ishlarga jalb qilmaslik haqida ogohlantirdi.
-> DONE

=== n_kanal_kech ===
Kanal kechikib tozalandi, fermerlar hosilning bir qismini yo'qotdi #kind:yangilik #cam:dala
~ g("fermer", -3)
~ ko("ishsiz", 0.02)
Suv xo'jaligi texnikani iyun oxirida yubordi. 120 gektar maydonda sug'orish kechikdi.
-> DONE

=== m_tashabbus ===
«Tashabbusli budjet»ning bahorgi mavsumi yakunlandi. #kind:masala #title:Xalq ovozi #cam:navbahor
Navbahordagi «Mahalla mini-stadioni» 6 200 ovoz bilan g'olib bo'ldi. Siz ko'proq kerak deb hisoblagan «Oqsoy ko'chalarini yoritish» esa 4 100 ovoz bilan o'tolmadi. #who:nodira
G'olib loyiha uchun ovozlarning bir qismi pul evaziga yig'ilgan, degan xabar oldim. Hozircha isbot yo'q, lekin tekshirish kerak. #who:madina #mood:worried
* [Natijani tan olaman, stadionni moliyalashtiramiz. Shubhali ovozlar bo'yicha portalga rasmiy tekshiruv so'rayman]
  ~ pul(-2.5)
  ~ g("yosh", 4)
  ~ g("keksa", -1)
  ~ m("halol", 4)
  ~ karta("tashabbus")
  Tekshiruv 300 ga yaqin shubhali ovozni bekor qildi, lekin g'olib baribir o'zgarmadi. Odamlar jarayonga ishondi. #who:madina
* [Oqsoy yoritishini moliyalashtiraman, stadion keyingi yilga]
  ~ pul(-2.5)
  ~ g("yosh", -6)
  ~ g("keksa", 2)
  ~ m("halol", -10)
  Yoshlar: «Ovoz berishning nima keragi bor edi?» Keyingi mavsumda ishtirok 40% kamaydi. #who:madina #mood:angry
* [Stadionni moliyalashtiraman. Oqsoy yoritishini deputatlar tashabbusi mexanizmi orqali kiritishni Kengashga taklif qilaman]
  ~ pul(-3.4)
  ~ g("yosh", 4)
  ~ g("keksa", 3)
  ~ m("halol", 3)
  ~ karta("tashabbus")
  Deputatlar Oqsoy loyihasini qo'llab-quvvatladi. Ikkala loyiha ham amalga oshadi, faqat 0,9 mlrd qo'shimcha xarajat bilan. #who:deputat #mood:happy
- -> DONE

=== v_pensiya ===
To'lqin ota Sobirov, 71 yosh, Oqsoy mahallasi. #kind:qabul #title:Pensiya kamaydi #cam:qabul
Pensiyamni qayta hisoblashibdi, 400 ming kam keldi. Hokimsiz, bir og'iz aytsangiz to'g'rilashadi. #who:tolqin #mood:worried
* [Pensiyani hokim belgilamaydi, lekin Pensiya jamg'armasi bo'limi bilan uchrashuv tashkil qilaman va javobini o'zim kuzataman]
  ~ g("keksa", 4)
  Jamg'arma bo'limi staj hujjatlaridan biri hisobga olinmaganini aniqladi. Qayta hisoblash bir oyda tuzatildi. #who:nodira
  Vakolatingiz bo'lmagan masalada ham yo'l ko'rsatish va natijani kuzatish mumkin. #who:nodira
* [Bu bizning ishimiz emas. Pensiya jamg'armasiga boring]
  ~ g("keksa", -5)
  Ellik yil ishladim, bolam. Eshikdan eshikka yuguraveramanmi? #who:tolqin #mood:angry
* [Hokimlik zaxira jamg'armasidan har oy farqini to'lab beraman]
  ~ pul(-0.3)
  ~ g("keksa", 2)
  ~ m("halol", -3)
  Ota xursand. Lekin bir hafta ichida yana 30 nafar pensioner xuddi shu iltimos bilan keldi. #who:nodira #mood:worried
- -> DONE

=== v_tekshiruv ===
Malika Tursunova, 35 yosh, tikuvchilik sexi egasi. #kind:qabul #title:«Kelishamiz» #cam:qabul
Sexda 24 ayol ishlaydi. Har oy kimdir «tekshiruv» deb keladi, oxirida «kelishamiz» deydi. Bermasam, «kamchilik» topishadi. #who:malika #mood:angry
* [Korrupsiyaga qarshi kurashish agentligi va prokuraturaga birga murojaat qilamiz. Sizni himoya qilaman]
  ~ g("tadbir", 5)
  ~ m("halol", 5)
  ~ m("bosim", 4)
  ~ karta("korrupsiya")
  Ikki oydan keyin «tekshiruvchi» pul olayotganda ushlandi. Tadbirkorlar orasida gap tarqaldi: hokimga aytsa bo'ladi. #who:malika #mood:happy
* [Tekshiruvchilarning boshlig'iga qo'ng'iroq qilib, «tinch qo'ying» deyman]
  ~ g("tadbir", 2)
  ~ m("halol", -2)
  Endi meni qo'yishdi. Lekin qo'shni sexga borishyapti. #who:malika
* [Hamma joyda shunday, sabr qiling]
  ~ g("tadbir", -6)
  Unda men sexni yopaman. 24 ayol uyda o'tiradi. #who:malika #mood:angry
- -> DONE

=== m_bozor ===
Yong'in xavfsizligi inspeksiyasi Markaziy bozorni tekshirdi. #kind:masala #title:Eski bozor #cam:bozor
Elektr simlari eskirgan, yong'in yo'laklari yo'q. 600 rasta, kuniga 9 ming xaridor. Atrof ko'chalarda tirbandlik. #who:nodira
Ikki taklif bor. Birinchisi: bozorni shahar chetiga ko'chirish, yangi bozorni investor auksion orqali quradi. Ikkinchisi: shu joyda rekonstruksiya, 9 mlrd. #who:nodira
Sotuvchilar xavotirda: «Chetga ketsak, xaridor kelmaydi». #who:sotuvchi #mood:worried
* [Ko'chirish: yer auksionga, yangi bozorni investor quradi]
  ~ bozor = "kochdi"
  ~ pul(6)
  ~ g("tadbir", -4)
  ~ g("keksa", -3)
  ~ g("yosh", 2)
  ~ sahna("crowd:bozor:angry:10:BOZORNI QOLDIRING!")
  ~ karta("auksion")
  Auksiondan tumanga 6 mlrd tushdi. Lekin sotuvchilar norozi, keksalar uzoqqa qatnashdan shikoyat qilmoqda. #who:nodira
* [Joyida rekonstruksiya (9 mlrd). Sotuvchilar vaqtincha yon ko'chaga o'tadi]
  ~ bozor = "remont"
  ~ pul(-9)
  ~ g("tadbir", 3)
  ~ g("keksa", 2)
  Ikki chorak noqulaylik bo'ladi, lekin bozor joyida qoladi va xavfsiz bo'ladi. #who:nodira
* [Hozircha faqat elektr simlarini almashtirish (1,5 mlrd)]
  ~ bozor = "yarim"
  ~ pul(-1.5)
  ~ keyin("n_bozor_yongin", 2)
  Arzon yechim, lekin yong'in yo'laklari muammosi qoldi. #who:nodira #mood:worried
- -> DONE

=== n_bozor_yongin ===
Markaziy bozorda kichik yong'in: 6 ta rasta yondi #kind:yangilik #cam:bozor
~ g("tadbir", -4)
~ m("viloyat", -4)
~ sahna("crowd:bozor:sad:8")
Odamlar jabrlanmadi, lekin o't o'chirish mashinasi tor yo'laklardan kira olmay kechikdi. Inspeksiya: «Ogohlantirish bajarilmagan».
-> DONE

=== v_sovga ===
Bahrom aka Nazarov, 48 yosh, quruvchi. #kind:qabul #title:«Kichkina sovg'a» #cam:qabul
Hokim {ayol:opa|aka}, yoqilg'i quyish shoxobchasi uchun 30 sotix yer kerak. Hujjatlarim tayyor. Mana bu esa sizga, kichkina hurmat. #who:bahrom
Uning qo'lida qalin konvert.
* [Konvertni qaytaraman. Yer faqat E-IJRO AUKSION orqali beriladi, qatnashing]
  ~ m("halol", 6)
  ~ g("tadbir", 1)
  ~ karta("auksion")
  Xo'p, xo'p... Auksionga chiqaman. #who:bahrom #mood:worried
* [Konvertni olaman]
  ~ pora_oldi = true
  ~ m("halol", -25)
  ~ keyin("n_pora_fosh", 3)
  Ishonchingiz uchun rahmat. Hujjatlar ertaga sizda bo'ladi. #who:bahrom #mood:happy
* [Konvertni olmayman va pora taklif qilinganini Korrupsiyaga qarshi kurashish agentligiga xabar qilaman]
  ~ m("halol", 8)
  ~ m("viloyat", 2)
  ~ g("tadbir", -1)
  ~ m("bosim", 3)
  ~ karta("korrupsiya")
  Pora berish taklifi ham jinoyat. Bu gap tumanda tez tarqaladi: «Bu hokimga konvert olib borma». #who:nodira
- -> DONE

=== n_pora_fosh ===
Hokimlikka tergov guruhi keldi #kind:yangilik #cam:hokimiyat
~ sahna("police:1")
~ m("viloyat", -20)
~ g("oila", -8)
~ g("tadbir", -6)
~ g("keksa", -6)
~ m("bosim", 15)
Bahrom Nazarov boshqa ish bo'yicha ushlangach, «yerni hokimga pul berib olganini» aytdi. Prokuratura ish qo'zg'atdi.
-> DONE

=== v_rampa ===
Bahodir Aliyev, 41 yosh, nogironlik aravachasida. #kind:qabul #title:Pandus yo'q #cam:qabul
Poliklinikada pandus yo'q, kardiolog esa ikkinchi qavatda, lift ishlamaydi. Har safar ikki qo'shnim meni ko'tarib chiqadi. #who:bahodir #mood:worried
* [Ikki hafta ichida pandus va kardiolog qabulini birinchi qavatga ko'chirish (0,4 mlrd)]
  ~ pul(-0.4)
  ~ g("keksa", 3)
  ~ g("oila", 1)
  Ikki hafta? Ishonmayman, lekin kutib turaman. #who:bahodir
* [Butun tumandagi ijtimoiy obyektlarni ro'yxatdan o'tkazib, bosqichma-bosqich moslash rejasi (1,5 mlrd)]
  ~ pul(-1.5)
  ~ g("keksa", 5)
  ~ g("oila", 2)
  ~ m("halol", 2)
  Ro'yxat 37 ta obyektni ko'rsatdi: maktab, bog'cha, xalq qabulxonasi... Birinchi navbatda poliklinika. #who:nodira
  Bitta shikoyat ortida tizimli muammo turgan bo'lsa, uni tizim sifatida hal qilish arzonroq. #who:nodira
* [Keyingi yilgi rejaga kiritamiz]
  ~ g("keksa", -3)
  Keyingi yil... Yurak keyingi yilni kutmaydi-da. #who:bahodir #mood:angry
- -> DONE

=== m_maktab_joy ===
Viloyat investitsiya dasturidan tumanga 600 o'rinli maktab ilovasi ajratildi. Qaysi maktabga qurishni siz hal qilasiz. #kind:masala #title:Maktab qayerga? #cam:maktab
Raqamlar: 14-maktabda yuklama 1,62 barobar, bolalar uch smenada o'qiydi, yonida 900 oilalik yangi massiv qurilmoqda. 33-maktabda (Oqsoy) yuklama 1,45. 21-maktabda (Navbahor) 1,08. #who:nodira #karta:maktab
Navbahor mahallasi raisi Karim aka kirdi. #cam:navbahor
Hokim {ayol:singlim|uka}, mahallamiz eng katta. Maktab binosi eski, ilova bizga tegishi kerak. Oqsoqollar sizdan umid qilib turibdi. #who:karim
* [14-maktab: raqamlar shuni ko'rsatyapti]
  ~ ilova = "14"
  ~ qur("maktab_ilova", "maktab_ilova", 3)
  ~ ko("maktab", 600)
  ~ g("oila", 5)
  ~ g("keksa", -2)
  ~ m("viloyat", 2)
  Karim aka xafa bo'ldi, lekin Nodira jadvalni ko'rsatgach, «Mayli, raqam bilan bahslashib bo'lmaydi», dedi.
* [21-maktab (Navbahor): oqsoqollarning hurmati]
  ~ ilova = "21"
  ~ qur("maktab_ilova", "maktab_ilova", 3)
  ~ ko("maktab", 150)
  ~ g("keksa", 4)
  ~ g("oila", -4)
  ~ keyin("n_hisob_palata", 6)
  Navbahorda bayram. 14-maktabda esa uchinchi smena qoldi. #who:nodira #mood:worried
* [33-maktab (Oqsoy): bu yerda ham yuklama yuqori va qishloq bolalari uzoqdan qatnaydi]
  ~ ilova = "33"
  ~ qur("maktab_ilova", "maktab_ilova", 3)
  ~ ko("maktab", 450)
  ~ g("oila", 2)
  ~ g("keksa", 1)
  Murosa yechim. 14-maktab muammosi qoldi, lekin Oqsoyda ikkinchi smena bartaraf etiladi. #who:nodira
- -> DONE

=== n_hisob_palata ===
Hisob palatasi: «Bo'sh o'rni bor maktabga ilova qurilgan» #kind:yangilik #cam:navbahor
~ m("viloyat", -6)
~ m("halol", -4)
~ g("oila", -3)
Audit 21-maktabda 120 ta bo'sh o'rin borligini, 14-maktab esa hamon uch smenada ishlayotganini qayd etdi. Respublikada ham shunday holatlar Hisob palatasi xulosasida keltirilgan.
-> DONE
