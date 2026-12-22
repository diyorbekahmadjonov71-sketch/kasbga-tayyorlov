// ---------------- G'AZNA BO'SHAGANDA, REYTING, FOSH BO'LISH, YAKUN ----------------

=== b_kassa ===
~ kassa_soni = kassa_soni + 1
G'aznachilik boshlig'i kabinetga qog'ozsiz kirdi. Bu yomon belgi. #kind:inqiroz #title:G'aznada pul tugadi
G'azna qoldig'i {gazna_t} trln. Ertaga maosh va nafaqa kuni. Hammasini to'lashga pul yetmaydi. Qarz limitidan {limit_qoldi} trln qoldi. #who:farhod #mood:worried
Vazirlarning eng katta qo'rquvi shu: budjet bor, qonun bor, lekin kassada pul yo'q. #who:sanjar
+ {limit_qoldi >= 8} [Shoshilinch ichki auksion: 8 trln, qimmat foizda]
  ~ qarz("Shoshilinch ichki obligatsiyalar", 8)
  ~ reyt(-1)
  ~ m("bosim", 3)
  Banklar foizni ikki punkt yuqori so'radi. Pul ertalabgacha tushdi. #who:aziza
+ [Oliy Majlisdan qarz limitini oshirishni so'rayman (10 trln)]
  ~ limit(10)
  ~ qarz("Limitdan tashqari qarz", 10)
  ~ m("prezident", -5)
  ~ reyt(-2)
  ~ m("bosim", 5)
  Deputatlar ovoz berdi, lekin har biri savol berdi. Matbuot: «hukumat yana qarz oladi». #who:deputat #mood:angry
+ [Maoshlar o'tadi, pudratchilar va transfertlar ikki hafta kutadi]
  ~ tushum("To'lovlar kechiktirildi", 4)
  ~ keyin("n_kechikish", 1)
  ~ g("biznes", -5)
  ~ g("hudud", -4)
  ~ reyt(-1)
  Bu yashirin qarz: pudratchilar ishchilariga oylik bera olmaydi. #who:farhod #mood:worried
+ [Ixtiyoriy xarajatlar 3 oy muzlatiladi va Markaziy bankdagi depozitlar qaytariladi]
  ~ tejash(3)
  ~ tushum("Depozitlar qaytarildi", 5)
  ~ g("hudud", -3)
  ~ g("budjetchi", -2)
  Vazirliklar qisildi. G'azna nafas oldi. #who:farhod
- -> DONE

=== n_kechikish ===
«Davlat pudratchilariga to'lovlar kechikmoqda: quruvchilar oylik ololmayapti» #kind:yangilik
~ g("biznes", -3)
~ g("aholi", -2)
~ bir("Kechiktirilgan to'lovlar", 4)
Bir necha viloyatda maktab va yo'l qurilishi to'xtadi. Pudratchilar g'aznachilikdan to'lovlar kechikayotganini aytmoqda.
-> DONE

=== n_reyting_tush ===
«Xalqaro reyting agentligi O'zbekiston reytingini {reyting} ga tushirdi» #kind:yangilik
~ m("prezident", -6)
~ g("xalqaro", -6)
Agentlik qarz yukining o'sishi, taqchillik chegaradan chiqqani va g'aznadagi kassa uzilishlarini sabab qilib ko'rsatdi. Endi tashqi qarz qimmatlashadi.
-> DONE

=== n_reyting_kot ===
«O'zbekistonning suveren reytingi {reyting} ga ko'tarildi» #kind:yangilik
~ m("prezident", 5)
~ g("xalqaro", 5)
~ g("biznes", 2)
Agentlik fiskal intizom, budjet shaffofligi va islohotlar davom etayotganini qayd etdi. Davlat va banklar uchun qarz arzonlashadi.
-> DONE

=== n_taqchil ===
«Hisob palatasi: o'tgan yil fiskal taqchillik qonundagi chegaradan oshgan» #kind:yangilik
~ m("prezident", -5)
~ reyt(-2)
~ g("xalqaro", -2)
Hisob palatasi budjet ijrosi bo'yicha xulosasida taqchillik YaIMning {otgan_t} foiziga yetganini va asosiy sabab yil oxiridagi xarajatlar bo'lganini qayd etdi.
-> DONE

=== n_yaxshi_yil ===
«Budjet chegarada bajarildi: Hisob palatasi xulosasi» #kind:yangilik
~ m("prezident", 3)
~ g("xalqaro", 2)
Hisob palatasi o'tgan yil budjeti taqchillik chegarasida bajarilganini tasdiqladi. Ekspertlar qarzni boshqarish yaxshilanganini qayd etmoqda.
-> DONE

=== m_pora_fosh ===
Kabinet eshigi taqillamay ochildi. Ikki kishi guvohnoma ko'rsatdi. #kind:inqiroz #title:Tekshiruv
Vazir, Korrupsiyaga qarshi kurashish agentligi. Sizga bog'liq hisob raqamlar va bitimlar bo'yicha savollarimiz bor. Telefoningizni stolga qo'ying. #who:agentlik #mood:angry
+ [Advokat chaqiraman]
  ~ yakun = "jinoyat"
  Advokat ham bu hujjatlarni ko'rib, uzoq jim qoldi. #who:dilfuza #mood:worried
+ [Hammasini tan olaman va tergovga yordam beraman]
  ~ yakun = "jinoyat"
  ~ m("halol", 5)
  Tan olish jazoni yengillashtiradi, lekin lavozimni qaytarmaydi. #who:agentlik
- -> DONE

=== v_yakun ===
Dekabr oxiri. Besh yillik vazirlik tugadi. Kabinetdagi stolda oxirgi kollegiya bayonnomasi. #kind:yakun #title:Besh yil
Besh yil oldin g'aznada 22 trln bor edi. Bugun {gazna_t} trln. Qarz {qarz_t} foiz, reyting {reyting}. Siz bilan ishlagan xodimlar zalda kutmoqda. #who:dilfuza
-> DONE
