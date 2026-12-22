// Shaxsiy hayot: oila, pul, odatlar, vasvasalar. Uy sahnasida o'tadi (#kind:uy), ziyofatlar tumanning o'zida (#kind:ziyofat).
// Pul millionda: hamyon(-9) = 9 million so'm sarflandi.

=== h_tanishuv ===
{kech_keldi:Soat {kech_vaqt}. Hokimlikdagi birinchi kun cho'zilib ketdi, uyga kech qaytdingiz. Lekin uyda hech kim yotmagan: dasturxon tuzalgan, hamma sizni kutib o'tiribdi.|Kech soat sakkiz. Hokimlikdagi birinchi kundan keyin uyga qaytdingiz.} #kind:uy #title:Oila davrasida
Dasturxon atrofida hamma: turmush o'rtog'ingiz, to'rt farzandingiz va onangiz.
{kech_keldi:Bugun birinchi kun, kech bo'lsa ham kutdik! Mohinur ham uxlamadi. Xo'sh, hokimimiz, qalay o'tdi?|Xo'sh, hokimimiz, birinchi kun qalay o'tdi?} #who:turmush #mood:happy
{ayol:Oyi|Dada}, endi sizni televizorda ko'rsatishadimi? #who:jasur #mood:happy
Bolam, lavozim katta, mas'uliyati undan ham katta. Uyni ham unutma. #who:ona
Oylik 12 million. Uy xarajati, kommunal, bolalarning o'qishi bor. Bekzodning kontrakti fevralda, Sevaraga repetitor kerak. Oila budjetini qanday yuritamiz? #who:turmush
+ [Har oy oylikning 20 foizini avtomatik jamg'armaga qo'yamiz]
  ~ rejim("jamgarma")
  ~ baxt(3)
  ~ karta("oila_budjet")
  To'g'ri. Kutilmagan xarajat bo'lsa, qarz so'ramaymiz. #who:turmush #mood:happy
+ [Hamyonni sen yurit, men ishga berilaman]
  ~ rejim("turmush")
  ~ baxt(5)
  Mayli. Faqat keyin «pul qayerga ketdi» demang. #who:turmush
+ [Avval yashab olaylik, jamg'arma keyin]
  ~ baxt(1)
  Ko'ramiz. Qish kelsa, gaz puli ham ko'payadi. #who:turmush #mood:worried
- Xizmat mashinasi ertalab yettida darvoza oldida bo'ladi. Haydovchi, telefon, hurmat: bu lavozimning qulayliklari. Mas'uliyati esa yuqoridagi tugmalarda: «Hamyon» va «Budjet».
-> DONE

=== h_kontrakt ===
Kechki ovqatdan keyin kontrakt to'lovi haqida gap boshlandi. #kind:uy #title:Kontrakt to'lovi
{k_bekzod:Bekzodning semestr kontrakti: 9 million.}
{k_sevara:Sevaraning kontrakti: 8,5 million.}
Jami {k_summa} million. Hamyonda {naqd} million bor. Muddat shu oy oxirigacha. #who:turmush #mood:worried
+ {naqd >= k_summa} [To'liq to'layman]
  ~ hamyon(-k_summa)
  ~ baxt(2)
  Rahmat. Bolalarning o'qishi to'xtamaydi. #who:turmush #mood:happy
+ [Bankdan ta'lim krediti olamiz (oyiga 2,8%)]
  ~ qarz(k_summa)
  ~ karta("kredit")
  Kredit bo'lsa ham o'qish to'xtamasin. #who:turmush
+ {k_bekzod} [Bekzod yarim stavka ishlab, yarmini o'zi to'lasin]
  ~ hamyon(-k_summa + 4.5)
  ~ baxt(-2)
  Mayli, kechqurun kurerlik qilaman. Faqat darsga vaqt kam qoladi. #who:bekzod #mood:worried
- -> DONE

=== h_sevara_repetitor ===
Sevara kitoblar uyumi orasidan bosh ko'tardi. #kind:uy #title:Universitetga tayyorgarlik
{ayol:Oyi|Dada}, test markazidagi repetitor oyiga 1,5 million. Grantga kirsam, to'rt yil kontrakt to'lamaysiz. #who:sevara
+ [Repetitorga boramiz: 5 oy, oyiga 1,5 million]
  ~ tolov("Sevara: repetitor", 1.5, 5)
  ~ ochish("repetitor")
  ~ baxt(3)
  Rahmat! Grant uchun hamma narsani qilaman. #who:sevara #mood:happy
+ [Onlayn darslar bilan o'zing tayyorlan]
  ~ baxt(-2)
  Mayli, harakat qilaman. #who:sevara #mood:worried
+ [Grant bo'lmasa, kontrakt to'laymiz]
  Yaxshi... #who:sevara
- -> DONE

=== h_jamgarma ===
Bank filialidan xodim davlat xizmatchilari uchun omonatlar taqdimotiga keldi. #kind:uy #title:Pul ishlasin
Omonat yillik 18 foiz atrofida. Aksiyalar ko'proq berishi mumkin, lekin tushishi ham mumkin. Oltin uzoq muddatga qimmatini saqlaydi. #who:bankir
+ [10 millionni omonatga qo'yaman]
  ~ invest("dep", 10)
+ [5 million oltin, 5 million aksiya]
  ~ invest("gold", 5)
  ~ invest("aksiya", 5)
+ [Hozircha naqdda turadi]
- Pulni istalgan payt yuqoridagi «Hamyon» tugmasi orqali boshqarish mumkin.
-> DONE

=== h_dam_olish ===
Yoz. Bolalar ta'tilda, hamma sizga qarab turibdi. #kind:uy #title:Oilaviy ta'til
Hamma sinfdoshlarim Turkiyaga ketyapti! #who:jasur #mood:happy
Hamyonda {naqd} million bor. #who:turmush
+ [Turkiya, 7 kun: 45 million]
  ~ hamyon(-45)
  ~ baxt(12)
  ~ m("bosim", -15)
+ [Chorvoq, 3 kun: 8 million]
  ~ hamyon(-8)
  ~ baxt(8)
  ~ m("bosim", -10)
+ [Qishloqqa, bobomlarnikiga: 1 million]
  ~ hamyon(-1)
  ~ baxt(5)
  ~ m("bosim", -6)
+ [Bu yil ta'tilga chiqmayman, ish ko'p]
  ~ baxt(-8)
  ~ m("viloyat", 2)
  Yana ishmi... #who:turmush #mood:worried
- -> DONE

=== h_sevara_natija ===
Sevara telefoniga qarab qotib qoldi. #kind:uy #title:Test natijasi
{ grant:
  GRANT! Grantga kirdim! #who:sevara #mood:happy
  ~ baxt(8)
- else:
  Kontraktga o'tdim. Grantga 4 ball yetmadi. Kontrakt yiliga 17 million. #who:sevara #mood:worried
}
+ {grant} [Tabriklayman! Sovg'a: noutbuk (7 million)]
  ~ hamyon(-7)
  ~ baxt(4)
+ {grant} [Tabriklayman! Kontraktga ketadigan pulni jamg'armaga qo'yamiz]
  ~ baxt(2)
+ {not grant} [Muhimi o'qish. Kontraktni to'laymiz]
  ~ baxt(3)
  ~ ochish("sevara_kontrakt")
+ {not grant} [Bir yil tayyorlanib, keyingi yil qayta topshir]
  ~ baxt(-4)
  Bir yil... mayli. #who:sevara #mood:worried
- -> DONE

=== h_mohinur_maktab ===
Avgust. Mohinur birinchi sinfga boradi. #kind:uy #title:Birinchi sinf
{ayol:Oyi|Dada}, menga pushti ryukzak, oq ko'ylak va eng chiroyli daftarlar! #who:mohinur #mood:happy
+ [Hammasi bo'ladi: 3 million]
  ~ hamyon(-3)
  ~ baxt(4)
+ [Kerakli narsalarni olamiz: 1,5 million]
  ~ hamyon(-1.5)
  ~ baxt(2)
- Bayram kuni maktab hovlisida ota-onalar sizni tanib qoldi: «Hokim ham boshqalar qatori navbatda turibdi».
~ g("oila", 1)
-> DONE

=== h_jasur_telefon ===
Jasur xonasidan chiqmayapti: sinfdoshlarining hammasida yangi telefon. #kind:uy #title:Yangi telefon
{ayol:Oyi|Dada}, menga ham yangi telefon olib bering. 6 million. Eskisi qotib qoladi. #who:jasur #mood:worried
+ [Olib beraman]
  ~ hamyon(-6)
  ~ baxt(3)
  Zo'r! #who:jasur #mood:happy
+ [Yozda o'zing ishlab yarmini top, yarmini men qo'shaman]
  ~ hamyon(-3)
  ~ baxt(1)
  Mayli, bobomning bog'ida ishlayman. #who:jasur
+ [Hozir imkon yo'q]
  ~ baxt(-3)
  Hammaning ota-onasi oladi-ku... #who:jasur #mood:angry
- -> DONE

=== h_mohinur_tugilgan ===
Mohinurning tug'ilgan kuni yaqinlashyapti. #kind:uy #title:Tug'ilgan kun
Men ham kafeda o'tkazmoqchiman, 20 ta do'stim bilan! #who:mohinur #mood:happy
+ [Kafe: 4 million]
  ~ hamyon(-4)
  ~ baxt(5)
+ [Uyda, onang pishirgan tort bilan]
  ~ hamyon(-0.8)
  ~ baxt(3)
- -> DONE

=== h_ziyofat ===
Tumandagi tadbirkorning yubileyi. Sizni to'rga o'tqazishdi. #kind:ziyofat #title:Ziyofat #cam:park
~ sahna("crowd:park:happy:12")
Hokim, sizning sharafingizga! Bir qadah ko'taring, yo'q demang. #who:davron #mood:happy
+ [Rahmat, men ichmayman. Choy bilan qo'llab-quvvatlayman]
  ~ m("halol", 1)
  Hurmatli odam-da! #who:davron
+ [Bir qadah, odob uchun]
  ~ odat("ichish", 1)
  ~ sogliq(-2)
+ [Bugun dam olamiz, to'ldiring!]
  ~ odat("ichish", 3)
  ~ sogliq(-6)
  ~ baxt(-4)
  Ertasi kuni Telegram kanallarda video tarqaldi: «Hokim ziyofatda». Viloyat hokimi tushuntirish xati so'radi.
  ~ m("viloyat", -6)
  ~ intizom(1)
- Davron Saidov stol ustidan sizga egildi. Hokim, bog'cha yonidagi yer masalasi... bir ko'rib bersangiz. #who:davron
+ [Ariza bo'lsa, E-auksion orqali. Ziyofatda ish gaplashmaymiz]
  ~ m("halol", 3)
+ [Mayli, ertaga kiring]
  ~ m("halol", -3)
- -> DONE

=== h_sigaret ===
Viloyatdagi uzun yig'ilishdan keyin hovlida hamkasblar chekib turibdi. #kind:ziyofat #title:Bir dona sigaret #cam:hokimiyat
Oling, asabni bosadi. Hokimlarda bosim katta, bilaman. #who:ilhom
+ {not chekadi} [Rahmat, chekmayman]
  ~ m("bosim", 1)
+ {not chekadi} [Bitta-da...]
  ~ odat("chekish", 1)
  ~ m("bosim", -4)
  ~ karta("chekish")
  Bir haftadan keyin o'zingiz ham quti olib yuradigan bo'ldingiz. Kuniga bir quti: oyiga taxminan 750 ming so'm.
+ {chekadi} [Chekaman]
  ~ m("bosim", -3)
  ~ sogliq(-1)
+ {chekadi} [Tashlaganman, rahmat]
  ~ odat("chekish", 0)
  ~ m("bosim", 4)
- -> DONE

=== h_chekish_bolalar ===
Mohinur sizga rasm chizib keldi: yurak, uning ustida sigaret va katta qizil chiziq. #kind:uy #title:Kichkina iltimos
{ayol:Oyi|Dada}, o'qituvchimiz aytdi, chekish yurakka yomon ekan. Tashlaysizmi? #who:mohinur #mood:worried
+ [Tashlayman, qizim. Va'da]
  ~ odat("chekish", 0)
  ~ baxt(6)
  ~ m("bosim", 6)
  Birinchi haftalar qiyin bo'ladi: asab tez buziladi. Lekin oyiga 750 ming so'm va sog'lig'ingiz qoladi.
+ [Keyinroq, hozir ishda bosim katta]
  ~ baxt(-4)
  Mohinur rasmni indamay stol ustiga qo'ydi.
- -> DONE

=== h_sherali_loyiha ===
Sinfdoshingiz Sherali yangi mashinada mehmonga keldi. #kind:uy #title:Oyiga 10 foiz
Do'stim, «Silk Profit» degan loyiha bor. Oyiga 10 foiz kafolat! Men uch oydan beri olyapman, mana mashina. Sen uchun alohida joy bor. #who:sherali #mood:happy
+ [Litsenziyasi bormi? Yo'q bo'lsa, rahmat]
  ~ karta("piramida")
  Eh, sen hamisha shunaqa ehtiyotkorsan. #who:sherali
+ [5 million bilan sinab ko'raman]
  ~ invest("pir", 5)
+ {naqd >= 20} [20 million qo'yaman]
  ~ invest("pir", 20)
- -> DONE

=== h_piramida_yopildi ===
Sherali telefonni ko'tarmayapti. «Silk Profit» sayti yopilgan. #kind:uy #title:Loyiha yopildi
Telegramda yuzlab odam pulini qidiryapti. Ularning orasida tumaningizdagi o'qituvchilar ham bor.
Pulimiz ketdimi? #who:turmush #mood:worried
+ [Ha. Xato qildim. Endi faqat litsenziyali bank]
  ~ baxt(-3)
  ~ karta("piramida")
+ [Aldanganlarni yig'ib, huquqni muhofaza qilish organlariga ariza beramiz]
  ~ g("oila", 2)
  ~ m("bosim", 3)
- -> DONE

=== h_sherali_bukmeker ===
Futbol kechasi. Sherali telefonida ilovani ko'rsatyapti. #kind:uy #title:Bitta stavka
Qara, «Paxtakor» yutadi, koeffitsiyent 1,9. Besh million qo'ysang, to'qqiz yarim qaytadi. Men o'tgan hafta 20 million yutdim! #who:sherali #mood:happy
+ [Qimorga pul tikmayman]
  ~ karta("qimor")
  Zerikarli odamsan-da. #who:sherali
+ [Bir marta, qiziqish uchun: 2 million]
  ~ ochish("bukmeker")
  ~ temp yut = stavka(2)
  {yut: «Paxtakor» yutdi! 3,8 million qaytdi. Sherali kuldi: «Ko'rdingmi? Endi o'zing o'ynaysan».|«Paxtakor» 0:1 yutqazdi. 2 million ketdi. Sherali: «Keyingisida qaytaramiz».}
+ [5 million!]
  ~ ochish("bukmeker")
  ~ temp yut2 = stavka(5)
  {yut2: Yutdingiz! 9,5 million. Yuragingiz tez urib ketdi: «Yana bir marta...»|Yutqazdingiz. 5 million bir daqiqada ketdi.}
- -> DONE

=== h_qimor_tun ===
Tungi soat ikki. Telefon ekranida yana stavka. #kind:uy #title:Tungi stavka
Kecha ham yutqazdingiz. «Qaytarib olaman» degan fikr tinch qo'ymayapti.
Hali ham uxlamadingizmi? Telefoningizda nima bor? #who:turmush #mood:worried
+ [Rostini aytaman va ilovani o'chiraman. Yordam so'rayman]
  ~ odat("qimor", -40)
  ~ ochish("bukmeker_yop")
  ~ baxt(4)
  ~ karta("qimor")
  Qiyin bo'ladi. Lekin birga yengamiz. #who:turmush
+ [Ish xatlari, uxla]
  ~ baxt(-6)
  ~ odat("qimor", 8)
- -> DONE

=== h_oylik_yetmadi ===
Oy oxiri. Hamyonda {naqd} million qoldi, to'lovlar esa kutib turibdi. #kind:uy #title:Oylik yetmadi
Kommunal, bolalar, kredit... Bu oy yetmaydi. #who:turmush #mood:worried
Kechqurun darvoza qo'ng'irog'i chalindi. Moliya bo'limi boshlig'i Ilhom Karimov ekan.
Hokim, obodonlashtirish jamg'armasida qoldiq turibdi. «Xizmat safari» qilib rasmiylashtiramiz, keyingi oy qaytarasiz. Hech kim sezmaydi. #who:ilhom
+ [Yo'q. Bu budjet puli. Xarajatni o'zim qisqartiraman]
  ~ m("halol", 5)
  ~ baxt(-3)
  ~ hamyon(2)
  Tushunarli. Men shunchaki yordam bermoqchi edim. #who:ilhom #mood:worried
+ [Bankdan iste'mol krediti olaman]
  ~ qarz(15)
  ~ karta("kredit")
+ [Mayli, 20 million. Keyingi oy qaytaraman]
  ~ xazina(20)
  ~ m("halol", -12)
  Bo'ldi, hujjatini o'zim qilaman. #who:ilhom #mood:happy
+ [Rad etaman va moliya bo'limini tekshirtiraman]
  ~ m("halol", 8)
  ~ m("viloyat", 2)
  Tekshiruv ko'rsatdiki, jamg'armadagi «qoldiq»dan avval ham foydalanishgan. Ilhom Karimov lavozimdan chetlatildi.
- -> DONE

=== h_davron_uyda ===
Kechqurun darvozaga qimmat mashina to'xtadi. Tadbirkor Davron Saidov, qo'lida katta quti. #kind:uy #title:Uyga kelgan sovg'a
Hokim, bayram munosabati bilan oilangizga kichik sovg'a. Qutida televizor, ichida ham... ozgina narsa. Faqat sanoat zonasidagi tender... #who:davron #mood:happy
+ [Qutini qaytaraman. Tender ochiq o'tadi]
  ~ m("halol", 6)
  Tushunarli. Sizni boshqacha odam deyishgandi. #who:davron #mood:angry
+ [Sovg'ani olaman, tenderni keyin ko'ramiz]
  ~ hamyon(30)
  ~ pora(30)
  ~ m("halol", -18)
  ~ baxt(2)
+ [Qaytaraman va Korrupsiyaga qarshi kurashish agentligiga yozma xabar beraman]
  ~ m("halol", 10)
  ~ m("viloyat", 2)
  ~ karta("korrupsiya")
- -> DONE

=== h_kredit_mashina ===
Kechki choy ustida mashina haqida gap ochildi. #kind:uy #title:Yangi mashina
Boshqa tumanlarning hokimlari yangi mashinada yurishadi, biznikini qarang. Bank birinchi to'lovsiz kredit beryapti: 80 million. #who:turmush
+ [Eski mashina yuradi. Kredit olmaymiz]
  ~ baxt(-1)
+ [Kreditga yangi mashina olamiz (80 million, oyiga 2,8%)]
  ~ qarz(80)
  ~ baxt(5)
  ~ karta("kredit")
  Oyiga to'lov 4 million atrofida bo'ladi. Uni hamyon har oy his qiladi.
- -> DONE

=== h_haydovchi ===
Shanba kuni. Turmush o'rtog'ingiz bozorga, bolalar to'garakka borishi kerak. #kind:uy #title:Xizmat mashinasi
Hamid aka hovlida, xizmat mashinasida kutyapti. Hammasini olib borsa bo'ladi-ku? #who:turmush
+ [Yo'q, xizmat mashinasi faqat ish uchun. Taksi chaqiramiz]
  ~ hamyon(-0.3)
  ~ m("halol", 3)
+ [Mayli, bir martaga hech narsa qilmaydi]
  ~ m("halol", -4)
  ~ g("yosh", -2)
  Dushanba kuni ijtimoiy tarmoqda rasm: hokimlik mashinasi bozor oldida. Izohlar ko'p.
- -> DONE

=== h_sport ===
Shifokor ko'rigi: qon bosimi ko'tarilgan, vazn ortgan. #kind:uy #title:Sog'liq
{ayol:Oyi|Dada}, ertalab birga yugurmaymizmi? #who:bekzod
+ [Har kuni ertalab 30 daqiqa yuguramiz]
  ~ odat("sport", 1)
  ~ sogliq(8)
  ~ m("bosim", -5)
+ [Vaqt yo'q]
  ~ sogliq(-2)
- -> DONE

=== h_ona_kasal ===
Onangiz kechasi yuragini ushlab qoldi. Tez yordam kelguncha daqiqalar soatdek o'tdi. #kind:uy #title:Onangizning operatsiyasi
Operatsiya kerak, 25 million. Davlat hisobidan bo'lsa, navbat bilan uch oy kutiladi. #who:shifokor
Hamyonda {naqd} million bor.
+ {naqd >= 25} [Jamg'armadan to'laymiz, bugunoq]
  ~ hamyon(-25)
  ~ baxt(4)
+ [Bankdan kredit olamiz]
  ~ qarz(25)
  ~ baxt(3)
+ [Tanish shifokorga «hokim» nomidan qo'ng'iroq qilaman: navbatsiz va bepul]
  ~ m("halol", -10)
  ~ baxt(3)
  Operatsiya bepul va navbatsiz bo'ldi. Navbatda turgan boshqa bemor esa yana kutdi.
+ [Davlat navbatida kutamiz]
  ~ baxt(-8)
  ~ sogliq(-3)
  Uch oy onangiz uchun ham, siz uchun ham og'ir o'tdi.
- Onam, tezroq tuzaling. #who:mohinur
-> DONE

=== h_navroz ===
Navro'z. Mahallada sumalak qaynayapti, sizni ham chaqirishdi. #kind:ziyofat #title:Navro'z #cam:navbahor
~ sahna("crowd:navbahor:happy:14:NAVRO'Z")
Hokim, sumalakni bir aralashtiring, niyat qiling! #who:karim #mood:happy
Bu lavozimning eng yaxshi tomoni: odamlar orasida bo'lish.
+ [Tun bo'yi qozon boshida qolaman, mahalla bilan gaplashaman]
  ~ g("keksa", 4)
  ~ g("oila", 3)
  ~ m("bosim", -6)
+ [Bir soat bo'lib, ishga qaytaman]
  ~ g("keksa", 1)
- -> DONE

=== h_toy_mehmon ===
Taniqli fermerning o'g'li uylanyapti, sizni to'rga chaqirishdi. #kind:ziyofat #title:To'yda hurmatli mehmon #cam:park
~ sahna("crowd:park:happy:14")
Hokimning o'zi keldi! #who:qodir #mood:happy
+ [To'yona: 1 million, tabrik so'zi aytaman]
  ~ hamyon(-1)
  ~ g("fermer", 3)
+ [To'yona: 5 million, hamma ko'rsin]
  ~ hamyon(-5)
  ~ g("fermer", 4)
+ [Tabriklab, tez ketaman]
  ~ g("fermer", 1)
- Mezbon sizga qadah uzatdi.
+ [Rahmat, ichmayman]
+ [Bir qadah]
  ~ odat("ichish", 1)
  ~ sogliq(-2)
- -> DONE

=== h_bekzod_ish ===
Bekzod diplom oldi. #kind:uy #title:Diplom va ish
{ayol:Oyi|Dada}, tumandagi bandlik bo'limida bo'sh o'rin bor ekan. Bir og'iz gapirsangiz, olishadi. #who:bekzod
+ [O'zing tanlovda qatnash. Men aralashmayman]
  ~ m("halol", 4)
  ~ baxt(-2)
  Bekzod tanlovdan o'tolmadi, lekin xususiy bankka o'z kuchi bilan ishga kirdi. Bir yildan keyin rahmat aytdi.
+ [Bo'lim boshlig'iga qo'ng'iroq qilaman]
  ~ m("halol", -10)
  ~ baxt(3)
  Bekzod ishga olindi. Bu manfaatlar to'qnashuvi: qonunga ko'ra, bunday holat deklaratsiya qilinishi kerak edi.
- -> DONE

=== h_toy_reja ===
Bekzod uylanmoqchi. Qiz tomoni bilan gaplashildi. #kind:uy #title:To'y rejasi
To'yxona, 600 mehmon, sarpo... Hamma «hokimning o'g'li to'yi»ni kutyapti. Kamida 140 million. #who:turmush #mood:worried
Menga katta to'y shart emas. Pulni uy-joyga qo'ysak yaxshi edi. #who:bekzod
Hamyon va jamg'armada jami {boylik} million bor. To'y kuzda.
+ [Ixcham to'y: 150 mehmon, 50 million]
  ~ ochish("toy_kichik")
  ~ baxt(2)
+ [Katta to'y: 140 million. Odamlar nima deydi?]
  ~ ochish("toy_katta")
  ~ baxt(4)
+ [Katta to'y, tadbirkorlar «homiylik» qiladi]
  ~ ochish("toy_homiy")
  ~ m("halol", -6)
- -> DONE

=== h_toy ===
To'y kuni. #kind:ziyofat #title:Bekzodning to'yi #cam:park
~ sahna("crowd:park:happy:16:TABRIK!")
{toy_tur == "kichik":Ixcham, samimiy to'y. Mehmonlar ham, kelin tomon ham mamnun. Xarajat: 50 million.}
{toy_tur == "katta":600 mehmon, mashhur xonanda. To'y tuman bo'ylab gap bo'ldi. Xarajat: 140 million.}
{toy_tur == "homiy":To'yxona, xonanda, sarpoga «homiylar» to'ladi. Ular orasida tender kutayotgan tadbirkorlar ham bor. O'zingizdan 40 million ketdi.}
~ toy()
Rahmat, {ayol:oyi|dada}. Hayotimdagi eng baxtli kun. #who:bekzod #mood:happy
{toy_tur == "homiy": -> homiy}
-> DONE
= homiy
Bir haftadan keyin jurnalist rasmiy so'rov yubordi: «Hokim o'g'lining to'yi kim hisobidan bo'ldi?» #who:madina
+ [Homiylarga pullarini qaytaraman va ochiq tushuntiraman (100 million)]
  ~ hamyon(-100)
  ~ m("halol", 6)
+ [Javob bermayman]
  ~ m("halol", -6)
  ~ m("viloyat", -5)
  ~ intizom(1)
- -> DONE

=== h_jarima_uyda ===
Oylik 30 foiz kam keldi. #kind:uy #title:Jarima
Nega oylik kam? #who:turmush #mood:worried
+ [Ishda xatolarim bor. Tuzataman]
  ~ baxt(-2)
+ [Viloyat adolatsiz]
  ~ baxt(-4)
  ~ m("bosim", 4)
- -> DONE

=== h_kechki ===
Oddiy kechki ovqat. Hamma joyida. #kind:uy #title:Kechki ovqat
{ayol:Oyi|Dada}, matematikadan uyga vazifani tushuntirib bera olasizmi? #who:jasur
+ [Albatta, kitobni olib kel]
  ~ baxt(3)
  ~ m("bosim", -3)
+ [Bugun charchadim, hujjatlarni ko'rishim kerak]
  ~ baxt(-2)
  ~ m("viloyat", 1)
- -> DONE

=== h_ishsiz_uy ===
Lavozimsiz yana bir oy. Hamyonda {naqd} million. #kind:uy #title:Ishsiz oy
Maosh yo'q, lekin xarajat o'sha-o'sha. Bolalar so'ramayapti, lekin ko'zlaridan bilinib turibdi. #who:turmush #mood:worried
+ [Kollejda dars beraman: oyiga 3 million]
  ~ hamyon(3)
  ~ m("bosim", -2)
+ [Jamg'arma bilan chidaymiz, sud qarorini kutamiz]
  ~ baxt(-2)
- -> DONE

=== h_kech ===
Soat {kech_vaqt}. Uyga kirdingiz: ovqat sovib qolgan, bolalar o'z xonalariga kirib ketgan. #kind:uy #title:Kech qaytdingiz
Yana kech qoldingiz. Bolalar sizni kutib-kutib, ovqatni o'zlari yeyishdi. #who:turmush #mood:angry
{kech_soni >= 2:Bu oy ham, o'tgan oy ham shunday bo'ldi. Bolalar sizni ko'proq televizorda ko'radigan bo'lishdi.}
+ [Kechirasan. Ish ko'p edi, ertaga vaqtliroq kelaman]
  ~ baxt(1)
  Ertaga ham shunday deysiz. #who:turmush #mood:worried
+ [Men ham dam olmayapman-ku! Hokimlik oson deb o'ylaysanmi?]
  ~ baxt(-4)
  ~ m("bosim", 3)
  Hech kim oson demadi. Lekin uyda ham sizni kutadigan odamlar bor. #who:turmush #mood:angry
+ [Bolalarning xonasiga kirib, har biri bilan gaplashaman]
  ~ baxt(3)
  ~ m("bosim", -2)
  Jasur uxlab qolgan ekan. Mohinur ko'zini ochib: «{ayol:Oyi|Dada}, keldingizmi?» dedi.
- -> DONE

=== h_kech_ultimatum ===
Yana kech. Bu safar turmush o'rtog'ingiz yotmagan, oshxonada kutib o'tiribdi. #kind:uy #title:Jiddiy gap
Uch oydan beri bolalar sizni kechki ovqatda ko'rmadi. Mohinur maktabdagi bayramga kim keladi deb so'radi. Men javob topolmadim. #who:turmush #mood:angry
+ [Va'da beraman: kelasi oy soat sakkizgacha uyda bo'laman]
  ~ ochish("vada")
  ~ baxt(4)
  Ko'ramiz. Bu safar va'dangizda turing. #who:turmush
+ [Ishimni tushun. Hozir boshqacha iloji yo'q]
  ~ baxt(-8)
  ~ m("bosim", 5)
  Turmush o'rtog'ingiz indamay xonaga kirib ketdi. Bir necha kun uyda sovuq jimlik bo'ldi.
- -> DONE

=== h_uy_remont ===
Kechki ovqatdan keyin turmush o'rtog'ingiz kvartira haqida gap ochdi. #kind:uy #title:Kvartira eskirdi
Bu kvartirada o'n yildan beri yashaymiz. Oshxona eskirdi, vannaxonada quvur oqyapti, bolalarning xonasi tor. Jamg'armamiz {jamgarma} million bo'ldi. Remont qilamizmi yoki hovliga yig'amizmi? #who:turmush
+ [Yaxshi remont: usta, sifatli material (38 million)]
  ~ hamyon(-38)
  ~ baxt(9)
  ~ uyi("kvr")
  Rahmat! Bolalar o'z xonasini o'zi tanlasin. #who:turmush #mood:happy
+ [Arzonroq remont: faqat oshxona va vannaxona (15 million)]
  ~ hamyon(-15)
  ~ baxt(4)
  ~ uyi("kvr")
  Mayli, hech bo'lmasa quvur oqmaydi. #who:turmush
+ [Remont qilmaymiz: hovliga yig'amiz]
  ~ baxt(-1)
  Hovli orzusi yaxshi. Faqat yig'ilgan pulni sovurib yubormaylik. #who:turmush
+ [Hozir emas, ish ko'p]
  ~ baxt(-4)
  Har safar shunday deysiz. #who:turmush #mood:worried
- -> DONE

=== h_uy_hovli ===
Turmush o'rtog'ingiz telefonda e'lon ko'rsatdi: Navbahor mahallasida hovli sotilyapti. #kind:uy #title:Hovli taklifi
Olti sotix, to'rt xona, so'ri, uzumzor. 820 million so'm. Kvartirani 450 ga sotsak, 370 yetmaydi. Jamg'armada {jamgarma} million bor. Bolalar hovlida o'ssin! #who:turmush #mood:happy
Bank xodimi ipoteka shartlarini aytdi: 20 yil, yillik taxminan 18 foiz, boshlang'ich to'lov kamida 100 million. #who:bankir
+ [Kvartirani sotamiz, 100 million o'zimizdan, qolgan 270 millionga ipoteka (oyiga ~4,2 million)]
  ~ hamyon(-100)
  ~ ipoteka(270)
  ~ uyi("hovli")
  ~ baxt(12)
  Har oy 4 milliondan ortiq to'lov yengil emas. Endi har bir xarajatni o'ylab qilamiz. #who:turmush
+ {yil >= 2} [Davron aka bitta hovlini «arzon» berib turibdi: atigi 50 million to'laysiz]
  ~ hamyon(-50)
  ~ uyi("hovli")
  ~ pora(120)
  ~ m("halol", -15)
  ~ baxt(7)
  Bolam, tekinga hech kim hovli bermaydi. Bu «arzon»ning haqini u bir kun so'raydi. #who:ona #mood:worried
+ [Kvartirada qolamiz: ipoteka yuki og'ir]
  ~ baxt(-4)
  Mayli. Lekin bolalar katta bo'lyapti. #who:turmush #mood:worried
- -> DONE
