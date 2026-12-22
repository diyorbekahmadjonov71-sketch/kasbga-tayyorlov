// Tuman iqtisodi: soliq koeffitsiyentlari, qish ko'miri, narx zaxirasi, eksport, tekshiruv va intizom.

=== k_soliq ===
Tuman Kengashi sessiyasi: kelasi yil uchun yer solig'i koeffitsiyentlari. #kind:kengash #title:Soliq: hammaga bir xilmi yoki tabaqalashganmi? #cam:tuman
Kengash mahalla va ko'cha kesimida 0,7 dan 3,0 gacha koeffitsiyent qo'llashi mumkin. Moliya bo'limi uch variant tayyorladi. #who:deputat
~ karta("koef")
Prognoz. Birinchi variant: hammaga bir xil 1,0. Tushum o'zgarmaydi, lekin chekkadagi kambag'al mahallalarga og'ir. #who:nodira
Ikkinchi: tabaqalashgan, markaz 2,5, chekka 0,7. Tushum taxminan 8 foiz oshadi, lekin markazdagi tadbirkorlar norozi, soliqdan qochish ko'payishi mumkin. #who:nodira
Uchinchi: tabaqalashgan, lekin jismoniy shaxslar uchun o'sish 1,3 baravardan oshmaydi. Tushum taxminan 5 foiz oshadi, keskinlik kamroq. #who:nodira
~ karta("prognoz")
+ [Hammaga bir xil: 1,0]
  ~ soliq("flat")
  ~ g("oila", -2)
  ~ g("tadbir", 2)
  Chekka mahallalar uchun soliq og'ir bo'lib qoldi. #who:karim #mood:worried
+ [Tabaqalashgan: 0,7 dan 2,5 gacha]
  ~ soliq("prog")
  ~ g("tadbir", -4)
  ~ g("oila", 2)
  ~ ko("kambag", -0.1)
  Biz ko'proq to'laymiz-u, yo'l baribir chuqur. #who:sotuvchi #mood:angry
+ [Tabaqalashgan, jismoniy shaxslarga 1,3 baravar chegara bilan]
  ~ soliq("chek")
  ~ g("oila", 1)
  ~ g("tadbir", -1)
  Murosa. Deputatlar ko'pchilik ovoz bilan qabul qildi. #who:deputat #mood:happy
- Qarorning haqiqiy natijasi yil davomida ko'rinadi. «Budjet» panelida reja va haqiqiy tushumni kuzatib boring. #who:nodira
-> DONE

=== e_komir ===
Sentyabr. Qishga tayyorgarlik: maktab, bog'cha va poliklinika qozonxonalari uchun ko'mir. #kind:masala #title:Qish uchun ko'mir #cam:maktab
Gidrometning qish prognozi: iliq qish {p_iliq} foiz, odatiy {p_odatiy} foiz, qattiq {p_qattiq} foiz ehtimol bilan. #who:nodira
Omborda {komir_t} tonna bor. Odatiy qishga taxminan 2 400 tonna, qattiq qishga 3 100 tonna kerak. Hozir tonnasi {komir_narx_t}, qishda 1 million 150 ming so'm bo'ladi. #who:nodira
~ karta("prognoz")
+ [Iliq qishga mo'ljal: 1 900 tonnagacha to'ldiramiz]
  ~ komir_gacha(1900)
+ [Odatiy qishga: 2 400 tonnagacha]
  ~ komir_gacha(2400)
+ [Qattiq qishga zaxira bilan: 3 100 tonnagacha]
  ~ komir_gacha(3100)
- Ko'mir sotib olindi. Qish kelgach, prognoz qanchalik to'g'ri chiqqanini ko'rasiz. #who:nodira
-> DONE

=== e_zaxira ===
Oktyabr. Hosil yig'ildi: kartoshka kilosi {kart_narx} so'm, piyoz {piyoz_narx} so'm. #kind:masala #title:Narx barqarorlashtirish zaxirasi #cam:dala
Sovutgichli omborimiz 1 500 tonnalik. Bahorda narx odatda 1,5-2 baravar oshadi, lekin har yil emas: import kelsa, narx tushib qoladi. Mahsulot omborda oyiga 2-4 foiz chiriydi. #who:nodira
~ karta("zaxira")
+ [Kartoshka 600 t, piyoz 400 t olamiz]
  ~ zaxira("kartoshka", 600)
  ~ zaxira("piyoz", 400)
  ~ g("fermer", 3)
+ [Faqat kartoshka 800 t: barqarorroq]
  ~ zaxira("kartoshka", 800)
  ~ g("fermer", 2)
+ [Xavf katta. Bu yil zaxira qilmaymiz]
  ~ g("fermer", -2)
- «Budjet» panelidagi «Ombor» bo'limida xohlagan payt sotib olish yoki sotish mumkin. #who:nodira
-> DONE

=== e_zaxira_sot ===
Mart. Bozorda narx ko'tarilgan: kartoshka {kart_narx}, piyoz {piyoz_narx} so'm. Omborda kartoshka {ombor_k} t, piyoz {ombor_p} t. #kind:masala #title:Zaxirani qachon sotamiz? #cam:bozor
Qozog'istondagi xaridor bozor narxidan 20 foiz qimmat olmoqchi. Lekin ichki bozorda narx baland, odamlar shikoyat qilyapti. #who:nodira
+ [Ichki bozorga chiqaramiz: narx tushsin]
  ~ sotish("hammasi", "sell")
+ [Eksportga sotamiz: budjetga ko'proq tushadi]
  ~ sotish("hammasi", "export")
+ [Kutamiz: aprelda narx yana oshishi mumkin]
- -> DONE

=== e_eksport ===
Issiqxona kooperativi raisi keldi: pomidorni Qozog'istonga eksport qilmoqchi. #kind:masala #title:Eksport salohiyati #cam:dala
Sertifikat va refrijerator logistikasi qimmat. Tuman 1,2 mlrd so'mlik logistika subsidiyasi bersa, kelasi yildan 200 ta ish o'rni va soliq tushumi oshadi. Bozor yo'qotilsa, pul qaytmaydi. #who:qodir
+ [Subsidiya beramiz (1,2 mlrd)]
  ~ pul(-1.2)
  ~ ochish("eksport")
  ~ g("fermer", 4)
  ~ ko("ishsiz", -0.2)
+ [Faqat sertifikatlashga yordam beramiz (0,3 mlrd)]
  ~ pul(-0.3)
  ~ g("fermer", 2)
+ [Budjetda bunga joy yo'q]
  ~ g("fermer", -3)
- -> DONE

=== m_hayfsan ===
Viloyat hokimligidan qo'ng'iroq. #kind:qongiroq #title:Intizomiy jazo
Tumaningiz bo'yicha kamchiliklar: {jazo_sabab}. #who:viloyat #mood:angry
{jazo == 1:Farmoyish bilan sizga hayfsan e'lon qilindi. Bu birinchi ogohlantirish.}
{jazo == 2:Ikkinchi jazo: maoshingizning 30 foizi miqdorida jarima. Yana takrorlansa, lavozimdan ozod etilasiz.}
~ karta("hayfsan")
+ [Xatolarni tuzataman, bir haftada reja beraman]
  ~ m("viloyat", 3)
+ [Bu adolatsiz, sharoitni bilmaysiz]
  ~ m("viloyat", -3)
  ~ m("bosim", 4)
- -> DONE

=== m_intizom_ozod ===
Viloyat hokimining farmoyishi keldi. #kind:yakun #title:Lavozimdan ozod etildingiz #cam:hokimiyat
~ yakun = "intizom"
Hayfsan va jarimadan keyin ham kamchiliklar takrorlandi: {jazo_sabab}. Siz lavozimdan ozod etildingiz. #who:viloyat #mood:angry
Kabinetni bo'shatishga bir kun berildi. Nodira hujjatlarni indamay qabul qilib oldi.
-> DONE

=== m_xazina_fosh ===
Hisob palatasi tekshiruvi. Obodonlashtirish jamg'armasidan «xizmat safari» nomi bilan chiqarilgan pul topildi. #kind:inqiroz #title:Tekshiruv #cam:hokimiyat
~ sahna("police:1")
Hujjatlarda sizning imzongiz. Pul qaytarilmagan. Budjet mablag'ini o'zlashtirish jinoyat. #who:prokuror
~ yakun = "xazina"
+ [Hammasini tan olaman]
  Tan olish jazoni yengillashtirishi mumkin, lekin lavozim bilan xayrlashdingiz.
+ [Moliya bo'limi boshlig'i aybdor]
  Ilhom Karimov hamma yozishmalarni tergovchiga berdi.
- -> DONE

=== m_pora_fosh ===
Davron Saidov boshqa ish bo'yicha ushlandi va tergovda sizga bergan «sovg'a»larini aytib berdi. #kind:inqiroz #title:Pora ochildi #cam:hokimiyat
~ sahna("police:1")
~ yakun = "pora"
Telefon yozuvlari, guvohlar bor. Endi gap tushuntirish xatida emas. #who:prokuror
-> DONE

=== m_qarz_yakun ===
Kreditlar, qarindoshlardan olingan qarzlar, o'yindagi yo'qotishlar... Bank sudga berdi. #kind:oila #title:Qarz #cam:uy
~ yakun = "qarz"
Bundan chiqishning yo'li bor, lekin hokimlikdan ketishingizga to'g'ri keladi. #who:turmush #mood:worried
-> DONE
