// ---------------- 3–5-YILLAR (2029–2031) ----------------

=== c_qarz_xizmat ===
Fevral. Davlat qarzi departamentining yillik tahlili. #kind:bolim #title:Qarz xizmati #xona:qarz
Davlat qarzi YaIMning {qarz_t} foizi. O'zi past ko'rinadi. Lekin qarzni qaytarish va foizlarga ketadigan pul daromadning beshdan biridan oshdi. Har besh so'm soliqdan bittasi o'tgan yillar qarziga ketyapti. #who:aziza #mood:worried #karta:hisob236
Agar shunday ketsa, yangi maosh oshirishlarga joy qolmaydi. #who:sanjar
+ [Qarz strategiyasi: uzoq muddatli, arzon, imtiyozli manbalar; qisqa qarzni almashtiramiz]
  ~ islohot("qarz_strategiya")
  ~ reyt(2)
  ~ g("xalqaro", 3)
  ~ ijro(0.02)
  Jahon banki va OTB bilan muzokaralar boshlandi. Natija sekin, lekin barqaror. #who:aziza #mood:happy
+ [Yangi qarzni kamaytiramiz: limitni o'zimiz 15 foizga qisqartiramiz]
  ~ limit(-12)
  ~ reyt(3)
  ~ g("hudud", -3)
  ~ g("budjetchi", -2)
  Investorlar olqishladi. G'aznachilik esa kuzni qo'rquv bilan kutadi. #who:farhod #mood:worried
+ [Hozircha yaxshi: qarz/YaIM past]
  ~ reyt(-1)
  Raqamning bitta tomoniga qarash — xavfli odat. #who:aziza
- -> DONE

=== c_zilzila ===
Mart. Kechasi bir viloyatda kuchli zilzila bo'ldi. Uylar va maktablar shikastlangan. #kind:inqiroz #title:Zilzila
Favqulodda vaziyatlar vazirligi dastlabki zararni 4 trln so'm deb baholadi. Odamlar ko'chada, kechalari sovuq. #who:pa #mood:worried
Zaxira jamg'armasida pul bor, lekin yil boshida. Yetmasa, xalqaro tashkilotlardan imtiyozli kredit so'rash mumkin. #who:sanjar
+ [Zaxira jamg'armasidan 4 trln, bugunoq]
  ~ bir("Zilzila oqibatlarini bartaraf etish", 4)
  ~ g("aholi", 6)
  ~ g("hudud", 4)
  ~ m("prezident", 4)
  Chodirlar va isitgichlar ertasi kuni yetib bordi. #who:pa #mood:happy
+ [Zaxiradan 2 trln va Osiyo taraqqiyot bankidan 2 trln imtiyozli kredit]
  ~ bir("Zilzila oqibatlari", 2)
  ~ qarz("OTB favqulodda krediti", 2)
  ~ g("aholi", 4)
  ~ g("xalqaro", 3)
  Kredit uch haftada keldi. Shu uch hafta odamlarga uzoq tuyuldi. #who:aziza
+ [Viloyat o'z budjetidan boshlasin, keyin baholaymiz]
  ~ g("aholi", -6)
  ~ g("hudud", -5)
  ~ m("prezident", -8)
  Televizorda chodir oldida yig'layotgan ayolni ko'rsatishdi. Rahbariyatdan qo'ng'iroq bo'ldi. #who:dilfuza #mood:worried
- -> DONE

=== c_reyting ===
May. Xalqaro reyting agentligining tahlilchilari vazirlikda. #kind:xalqaro #title:Reyting agentligi
Hozirgi reyting {reyting}. Qarz/YaIM {qarz_t} foiz, taqchillik {taqchil_t} foiz. Bizni uchta narsa qiziqtiradi: davlat korxonalarining qarzi, budjetning shaffofligi va islohotlar davom etadimi? #who:reyting #karta:reyting
{ochiqlik_bor:Davlat korxonalari bo'yicha choraklik hisobotlaringizni o'qidik. Bu yaxshi signal.|}
+ [Hamma ma'lumotni ochiq beramiz, zaif joylarni ham]
  ~ reyt(2)
  ~ m("halol", 2)
  Tahlilchi hisobotiga «hukumat ochiq muloqot qildi» deb yozdi. #who:reyting #mood:happy
+ [Faqat yaxshi raqamlarni ko'rsatamiz]
  ~ reyt(-1)
  Tahlilchilar bunday taqdimotlarni ko'p ko'rgan. #who:reyting
- -> DONE

=== c_amnistiya ===
Iyun. Soliq amnistiyasi taklifi. #kind:kabinet #title:Soliq amnistiyasi
Yashirin iqtisodiyotdagi biznes oqlansa, jarima va penyalar kechilsa, bir martada 3 trln tushum bo'ladi va soliq bazasi kengayadi. #who:shohruh
Amnistiya halol soliq to'laganlarga «ahmoq ekansiz» degan signal. Keyingi safar ham amnistiya kutib, to'lamay yurishadi. #who:soliq_q #mood:worried
+ [Bir martalik amnistiya, keyin qat'iy nazorat]
  ~ tushum("Soliq amnistiyasi", 3)
  ~ g("biznes", 3)
  ~ m("halol", -2)
  ~ daromad("Kengaygan soliq bazasi", 0.05, -1)
  Ko'p kompaniya yorug'likka chiqdi. Halol to'lovchilar xafa. #who:shohruh
+ [Amnistiya yo'q: soliq ma'muriyatchiligini raqamlashtiramiz]
  ~ islohot("raqamli_soliq")
  ~ daromad("Raqamli nazorat", 0.12, -1)
  ~ g("biznes", -2)
  Sekinroq, lekin adolatli. #who:soliq_q #mood:happy
- -> DONE

=== c_qqs_stavka ===
Iyul. Hukumat yig'ilishida QQS stavkasini 12 foizdan 10 foizga tushirish taklifi muhokama qilinmoqda. #kind:hukumat #title:QQS stavkasi
Stavka tushsa, biznes yengil nafas oladi, narxlar biroz tushadi. Lekin har bir punkt — yiliga 10 trln dan ortiq daromad. #who:pa #karta:stavka7
QQS eng katta daromad manbai. Ikki punkt — taqchillikka deyarli butun bir foiz YaIM. #who:nigora #mood:worried
+ [Stavka o'zgarmaydi, QQSni qaytarishni tezlashtiramiz]
  ~ qqs("tez")
  ~ g("biznes", 3)
  ~ reyt(1)
  Biznes uchun kutilganidek emas, lekin pul aylanmaga qaytadi. #who:shohruh
+ [1 punkt pasaytiramiz, imtiyozlarni bekor qilib qoplaymiz]
  ~ daromad("QQS 11 foiz", -0.9, -1)
  ~ daromad("Imtiyozlar bekor qilindi", 0.55, -1)
  ~ g("biznes", 5)
  ~ osish(0.3)
  Imtiyoz olganlar baqiradi, qolganlar xursand. #who:shohruh
+ [10 foizga tushiramiz]
  ~ daromad("QQS 10 foiz", -1.8, -1)
  ~ g("biznes", 8)
  ~ osish(0.5)
  ~ m("prezident", 3)
  ~ reyt(-4)
  Tadbirkorlar bayram qildi. Reyting agentliklari esa «fiskal bufer kamaydi» deb yozdi. #who:nigora #mood:worried
- -> DONE

=== c_hudud_maosh ===
Sentyabr. Bir viloyatda shifokorlar va tarbiyachilarning avgust oyligi kechikdi. #kind:inqiroz #title:Maosh kechikdi
Viloyat budjetida daromad rejadan 12 foizga kam. Hokim ixtiyoriy xarajatlarni to'xtatmasdan, maoshni kechiktirgan. #who:farhod #mood:angry
Ijtimoiy tarmoqlarda shifokorlar videosi tarqaldi. #who:dilfuza #mood:worried
+ [Respublika budjetidan qisqa muddatli ssuda, viloyatga tejash rejasi bilan]
  ~ bir("Viloyatga budjet ssudasi", 0.9)
  ~ g("budjetchi", 3)
  ~ g("hudud", 1)
  ~ ijro(0.02)
  Maosh ertasi kuni tushdi. Hokim tejash rejasini imzoladi. #who:farhod
+ [Ssuda beramiz va hokimni javobgarlikka tortishni so'raymiz]
  ~ bir("Viloyatga budjet ssudasi", 0.9)
  ~ g("budjetchi", 4)
  ~ g("hudud", -4)
  ~ ijro(0.04)
  Hamma hokimlar xatni o'qidi. Keyingi oydan maosh birinchi qatorda. #who:sanjar
+ [Viloyat o'zi topsin]
  ~ g("budjetchi", -6)
  ~ m("prezident", -6)
  Kechikish ikki haftaga cho'zildi. #who:dilfuza #mood:worried
- -> DONE

=== c_soe_zarar ===
Noyabr. Zarar ko'rayotgan davlat aviakompaniyasi yana budjetdan yordam so'ramoqda. #kind:kabinet #title:Davlat korxonasi zararda
Uch yildir zarar. Yangi samolyotlar lizingi, yoqilg'i qimmat. 2 trln bermasak, reyslar to'xtaydi. #who:energo_aj #mood:worried
Davlat korxonalarining yarmidan ko'pi foyda ko'rmaydi. Har yili shu suhbat takrorlanadi. #who:aziza #karta:soe46
+ [Pul beramiz, lekin xususiylashtirish va boshqaruvni almashtirish sharti bilan]
  ~ bir("Davlat korxonasini sanatsiya qilish", 2)
  ~ islohot("soe_audit")
  ~ g("xalqaro", 2)
  Bu yil oxirgi marta, deb yozildi. Ko'ramiz. #who:aziza
+ [Yo'q: bankrotlik yoki xususiy investor]
  ~ g("xalqaro", 4)
  ~ reyt(2)
  ~ g("aholi", -2)
  ~ m("prezident", -3)
  Ikki oy reyslar qisqardi, keyin xususiy investor topildi. #who:aziza #mood:happy
+ [Indamay beramiz]
  ~ bir("Davlat korxonasiga yordam", 2)
  ~ reyt(-1)
  Kelasi yil u yana keladi. #who:nigora
- -> DONE

=== c_saylov ===
Fevral. Kelasi yil umumxalq saylovi. Hukumatda maosh va nafaqalarni tezroq oshirish g'oyasi ko'p eshitilmoqda. #kind:hukumat #title:Saylov oldidan
Barcha budjet xodimlari maoshini 20 foiz, nafaqalarni 25 foiz oshirish taklifi bor. Yiliga taxminan 18 trln. #who:pa
Bu chegarani buzadi. Bir yilgi quvonch, besh yilgi qarz. #who:nigora #mood:worried
+ [Faqat qonunda belgilangan indeksatsiya: fiskal qoida hammadan ustun]
  ~ reyt(3)
  ~ m("prezident", -6)
  ~ g("aholi", -2)
  ~ m("halol", 4)
  Yig'ilishda sukunat cho'kdi. Lekin protokolda «fiskal qoida saqlansin» qatori qoldi. #who:pa
+ [Bosqichma-bosqich: 10 foiz, manbasi aniq bo'lsa]
  ~ xarajat("Maoshlar +10%", 0.75, -1)
  ~ g("budjetchi", 5)
  ~ g("aholi", 3)
  ~ m("prezident", 2)
  Kelishildi. Manbasini qidirish sizga qoldi. #who:sanjar
+ [Taklifni to'liq qo'llab-quvvatlayman]
  ~ xarajat("Maosh va nafaqalar +20/25%", 1.5, -1)
  ~ g("budjetchi", 9)
  ~ g("aholi", 6)
  ~ m("prezident", 6)
  ~ reyt(-6)
  ~ infl(1.2)
  Mamlakat bo'ylab xursandchilik. Qarz departamentida esa sukunat. #who:aziza #mood:worried
- -> DONE

=== c_ipoteka ===
Mart. Banklar orqali imtiyozli ipoteka subsidiyasi masalasi. #kind:kabinet #title:Ipoteka subsidiyasi
Har yili budjet foizning bir qismini qoplaydi. Talab katta, navbat uzun. Qurilishchilar dasturni ikki baravar oshirishni so'ramoqda. #who:sanjar
Subsidiya uy narxini oshiradi: pul quruvchiga ketadi, xaridorga emas. #who:nigora
+ [Dastur saqlanadi, faqat birinchi uy va o'rtacha daromadlilar uchun]
  ~ islohot("ipoteka_maqsad")
  ~ xarajat("Ipoteka subsidiyasi qisqardi", -0.08, -1)
  ~ g("aholi", 1)
  Pul kerakli odamga borishi uchun mezon kerak edi. #who:nigora
+ [Ikki baravar oshiramiz]
  ~ xarajat("Ipoteka subsidiyasi", 0.2, -1)
  ~ g("aholi", 4)
  ~ g("biznes", 3)
  ~ infl(0.3)
  Uylar ko'proq quriladi va qimmatlashadi. #who:sanjar
- -> DONE

=== c_xvf2 ===
May. XVF yana missiya bilan keldi. #kind:xalqaro #title:XVF: ikkinchi missiya
{tarif_oshdi:Tarif islohoti to'g'ri yo'lda. Subsidiyalar kamaydi, maqsadli yordam ishlayapti. Endi davlat korxonalari va soliq imtiyozlari navbatda.|Energiya subsidiyalari hali ham katta. Bu yil siz tariflarni qayta ko'rib chiqasizmi?} #who:xvf
+ [Soliq imtiyozlarini qayta ko'rib chiqish dasturi]
  ~ daromad("Soliq imtiyozlari qisqardi", 0.3, -1)
  ~ g("biznes", -3)
  ~ g("xalqaro", 4)
  ~ reyt(2)
  Imtiyozlar ro'yxati 40 sahifa. Har sahifada kimningdir manfaati. #who:shohruh
+ [Tariflarni yana bir bosqich oshiramiz]
  ~ tarif(1)
  ~ tarif_oshdi = true
  ~ xarajat("Energiya subsidiyasi qisqardi", -0.15, -1)
  ~ g("aholi", -4)
  ~ g("xalqaro", 4)
  ~ reyt(2)
  Inflyatsiya yana bir chorak ko'tariladi. #who:energetika
+ [Bu yil yangi islohot yo'q: saylov yili]
  ~ g("xalqaro", -3)
  ~ reyt(-1)
  Missiya hisobotida «islohotlar sekinlashdi». #who:xvf #mood:worried
- -> DONE

=== c_fond ===
Iyun. Tiklanish va taraqqiyot jamg'armasidagi mablag'larni qanday ishlatish masalasi. #kind:kabinet #title:Jamg'arma
Jamg'armada yillar davomida yig'ilgan zaxira bor. Hokimlar va vazirliklar uni infratuzilmaga sarflashni so'ramoqda. #who:sanjar
Bu — inqiroz yostig'i. Uni tinch yilda ishlatsak, inqirozda bo'sh qo'l qolamiz. #who:aziza
+ [Zaxira tegilmaydi, faqat qoidaga ko'ra inqirozda]
  ~ reyt(2)
  ~ g("hudud", -3)
  Hokimlar norozi, reyting agentliklari mamnun. #who:aziza
+ [Bir qismini suv va elektr tarmoqlariga: o'sish uchun]
  ~ bir("Jamg'armadan infratuzilmaga", 5)
  ~ tushum("Jamg'arma mablag'i budjetga", 5)
  ~ osish(0.4)
  ~ g("hudud", 4)
  ~ reyt(-1)
  Qurilish boshlandi. Yostiq yupqaroq. #who:sanjar
- -> DONE

=== c_suv ===
Iyul. Suv xo'jaligi vazirligi nasos stansiyalarini almashtirish uchun pul so'radi. #kind:kabinet #title:Nasos stansiyalari
Nasoslar 40 yillik. Har yozda bitta-ikkitasi buziladi, minglab gektar ekin suvsiz qoladi. Elektr energiyasining katta qismini ular yeydi. #who:energetika
Yangi nasoslar elektrni 30 foiz tejaydi: 6 yilda o'zini qoplaydi. #who:nigora
+ [Xalqaro imtiyozli kredit bilan, 10 yilga]
  ~ qarz("Nasoslar uchun imtiyozli kredit", 3)
  ~ xarajat("Elektr tejaldi", -0.03, -1)
  ~ g("hudud", 3)
  ~ osish(0.2)
  Uzoq, lekin arzon pul. #who:aziza
+ [Budjetdan, bosqichma-bosqich]
  ~ xarajat("Nasoslar almashtirilmoqda", 0.15, 18)
  ~ g("hudud", 2)
  Har yili bir qismi. #who:sanjar
+ [Hozircha ta'mirlash bilan]
  ~ keyin("n_nasos", 2)
  Yana bir yoz. #who:energetika #mood:worried
- -> DONE

=== n_nasos ===
«Nasos stansiyasi ishdan chiqdi: 12 ming gektar ekin suvsiz» #kind:yangilik
~ g("hudud", -4)
~ g("aholi", -2)
~ bir("Favqulodda ta'mir", 0.6)
Dehqonlar zararni hisoblamoqda. Ta'mir uch hafta davom etadi.
-> DONE

=== c_gazna_it ===
Noyabr. Oylik to'lanadigan kun ertalab g'aznachilik axborot tizimi ishdan chiqdi. #kind:inqiroz #title:G'azna tizimi to'xtadi
Serverlar qayta yuklanmayapti. Butun mamlakatdagi budjet tashkilotlarining to'lovlari navbatda turibdi: 2 million odamning oyligi. #who:farhod #mood:worried
Zaxira tizim bor, lekin u 3 yil oldin oxirgi marta sinalgan. #who:bobur
+ [Zaxira tizimga o'tamiz va hamma xodimlar tun bo'yi qo'lda tekshiradi]
  ~ m("bosim", 6)
  ~ sahna("late:2")
  ~ ijro(0.03)
  ~ baxt(-3)
  Ertalab soat 6 da birinchi oyliklar o'tdi. #who:farhod #mood:happy
+ [IT pudratchini chaqiramiz, to'lovlar ertaga]
  ~ g("budjetchi", -4)
  ~ m("prezident", -3)
  Bir kunlik kechikish ijtimoiy tarmoqlarni portlatdi. #who:dilfuza #mood:worried
- -> DONE

=== c_yashil ===
Fevral. «Yashil» obligatsiyalar chiqarish taklifi. #kind:kabinet #title:Yashil obligatsiyalar
Quyosh va shamol stansiyalari, suvni tejash loyihalari uchun maxsus obligatsiya. Investorlar bunday qog'ozlar uchun foizni biroz pastroq so'raydi. #who:aziza
Har bir so'm qayerga ketganini xalqaro auditor tekshiradi. Hisobot qat'iy. #who:nigora
+ [Chiqaramiz va hisobotni ochiq qilamiz]
  ~ qarz("Yashil obligatsiya", 6)
  ~ g("xalqaro", 4)
  ~ reyt(1)
  ~ islohot("yashil")
  Talab kutilganidan yuqori. #who:aziza #mood:happy
+ [Hozircha oddiy obligatsiyalar yetadi]
  Mayli. Bozor kutib turadi. #who:aziza
- -> DONE

=== c_bbb ===
Aprel. Reyting agentligidan qo'ng'iroq. #kind:qongiroq #title:Investitsion daraja?
{reyting == "BB+":Biz O'zbekistonni investitsion darajaga ko'tarishni ko'rib chiqmoqdamiz. Bitta savol: taqchillikni keyingi ikki yil 3 foizdan past ushlashga rasmiy majburiyat olasizmi?|Hozircha investitsion daraja haqida gapirish erta. Qarz va taqchillik dinamikasi bizni xavotirga solmoqda.} #who:reyting
+ {reyting == "BB+"} [Majburiyat olaman: fiskal qoida qonunga kiritiladi]
  ~ reyt(8)
  ~ kelasi("exp", -0.015)
  ~ m("prezident", 4)
  ~ g("xalqaro", 6)
  Telefon o'chgach, Aziza opa jilmayib qo'ydi: «Bu siz ishlagan besh yilning eng yaxshi qo'ng'irog'i». #who:aziza #mood:happy
+ [Hozircha majburiyat ololmaymiz]
  ~ reyt(-1)
  Tushunamiz. Keyingi ko'rib chiqishda yana gaplashamiz. #who:reyting
- -> DONE

=== c_meros ===
Iyun. Kollegiyada besh yillik islohotlar hisobotini tayyorlash. #kind:kollegiya #title:Besh yil hisoboti #xona:kollegiya
~ sahna("board:12")
Besh yilda nima qoldi? Qarz {qarz_t} foiz, reyting {reyting}. {ochiqlik_bor:Budjet ochiq, choraklik hisobotlar odatga aylandi.|Budjet hujjatlari hali ham yopiq.} #who:sanjar
Siz ketganingizdan keyin ham ishlaydigan narsa — qoidalar. Odamlar o'zgaradi. #who:nigora
+ [Fiskal qoidalarni qonun darajasiga ko'taramiz]
  ~ reyt(2)
  ~ islohot("fiskal_qoida")
  ~ ijro(0.03)
  Qonun loyihasi parlamentga ketdi. #who:sanjar #mood:happy
+ [Kadrlar: yosh mutaxassislarni xorijda o'qitish dasturi]
  ~ bir("Kadrlar dasturi", 0.2)
  ~ ijro(0.04)
  ~ g("budjetchi", 1)
  Jasurbek birinchi bo'lib ariza yozdi. #who:jasurbek #mood:happy
- -> DONE

=== c_vorisi ===
Sentyabr. Prezident Administratsiyasidan maxfiy suhbat. #kind:hukumat #title:Keyingi qadam
Rahbariyat sizning besh yilingizni baholamoqda. Ikki yo'l bor: vazir sifatida qolish yoki hukumatda yuqoriroq lavozim. Lekin bitta savol: budjetning eng og'ir paytida siz nimani tanlardingiz? #who:pa
+ [Qoidani: hatto qiyin bo'lsa ham]
  ~ m("prezident", 2)
  ~ m("halol", 2)
  Javob qayd etildi. #who:pa
+ [Odamlarni: maosh va nafaqa birinchi]
  ~ g("aholi", 2)
  Javob qayd etildi. #who:pa
+ [Rahbariyat nima desa, shuni]
  ~ m("prezident", 3)
  ~ m("halol", -3)
  Javob qayd etildi. Suhbatdosh hech narsa demadi. #who:pa
- -> DONE
