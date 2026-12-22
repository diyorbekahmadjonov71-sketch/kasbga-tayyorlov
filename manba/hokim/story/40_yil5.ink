// ---------------- 5-YIL: STRATEGIYA ----------------

=== v_qaytgan_qiz ===
Nilufar, 29 yosh. Janubiy Koreyada 4 yil ishlab qaytgan. #kind:qabul #title:Koreyadan qaytib #cam:qabul #timer:30
Koreyada oziq-ovqat zavodida ishladim, pul yig'dim. Tumanda quritilgan meva sexi ochmoqchiman, 15 ayolga ish. Yer va gaz ulanishi muammo. #who:nilufar #mood:happy #timer:30
* [Sanoat zonasidan auksion orqali kichik maydon va ulanish uchun «bir darcha» tartibi]
  ~ g("tadbir", 3)
  ~ g("oila", 2)
  ~ ko("ishsiz", -0.03)
  ~ karta("auksion")
  Sex olti oyda ishga tushdi. Nilufar mahsulotni Koreyaga eksport qilish uchun hamkor topdi. #who:nilufar #mood:happy
* [Yerni to'g'ridan-to'g'ri ajratib beraman, ish o'rni muhim]
  ~ m("halol", -6)
  ~ g("tadbir", 1)
  ~ karta("auksion")
  Prokuratura bunday ajratishni bekor qildi. Nilufar vaqt yo'qotdi. #who:nodira #mood:worried
* [Kutib turing, sanoat zonasi to'lgan]
  ~ g("tadbir", -3)
  Nilufar qo'shni tumanga ketdi. #who:nodira
- -> DONE

=== v_keksa_internet ===
Abdurahmon ota, 76 yosh. #kind:qabul #title:Hamma narsa telefonda #cam:qabul #timer:30
Hamma narsa endi telefonda: navbat, to'lov, ariza. Men tugmachani ham ko'rmayman. Nevaralar shaharda. #who:abdurahmon #mood:worried #timer:30
* [Har bir mahallada yoshlar yetakchisi orqali haftalik «raqamli yordam soati» va oflayn ariza punkti]
  ~ g("keksa", 5)
  ~ g("yosh", 2)
  ~ karta("yettilik")
  Yoshlar ko'ngilli bo'lib chiqdi. Keksalar raqamli xizmatdan foydalanishni o'rgandi. #who:nodira
* [Davlat xizmatlari markaziga boring]
  ~ g("keksa", -2)
  Markaz 12 km narida. #who:abdurahmon
* [Nevaralaringiz o'rgatsin]
  ~ g("keksa", -3)
  Nevaralar shaharda-ku, bolam. #who:abdurahmon #mood:worried
- -> DONE

=== m_migrantlar ===
Yanvar. Migratsiya oqimi o'zgarmoqda: Rossiyaga ketayotganlar kamaydi, 1 100 nafar tumanlik qaytib keldi. #kind:masala #title:Qaytganlar #cam:sanoat
Respublika bo'yicha pul o'tkazmalari hali ham katta, lekin geografiyasi Yevropa va Sharqiy Osiyo tomon siljimoqda. #who:nodira #karta:migr
Qaytganlarning ko'pi 20–35 yoshli erkaklar. Choralar ko'rilmasa, tumanda ishsizlik yana o'sadi. #who:nodira
* [Tashkiliy migratsiya markazi: til kurslari, malaka sertifikati, rasmiy ish beruvchilar bilan shartnoma (3 mlrd)]
  ~ pul(-3)
  ~ g("yosh", 4)
  ~ g("ishchi", 4)
  ~ ko("ishsiz", -0.15)
  ~ karta("monomarkaz")
  Birinchi yilda 340 kishi Koreya va Yevropaga rasmiy ish bilan ketdi, o'rtacha maosh avvalgidan ikki barobar. #who:nodira
* [Sanoat zonasini kengaytirish: auksion orqali investorlarga yer, infratuzilma (6 mlrd)]
  ~ pul(-6)
  ~ g("ishchi", 5)
  ~ g("tadbir", 4)
  ~ ko("ishsiz", -0.25)
  ~ qur("zavod_yangi", "zavod_yangi", 2)
  Ikki yilda 700 ish o'rni. Odamlar uyda, oilasi yonida ishlaydi. #who:nodira #mood:happy
* [Ikkovini ham kichik hajmda (4,5 mlrd)]
  ~ pul(-4.5)
  ~ g("yosh", 2)
  ~ g("ishchi", 3)
  ~ ko("ishsiz", -0.15)
  Muvozanatli yo'l: tez natija kamroq, lekin xavf ham taqsimlangan. #who:nodira
- -> DONE

=== v_fermer_tomchi ===
Qodir aka, endi kooperativ raisi. #kind:qabul #title:Tomchilatib sug'orish #cam:dala #timer:30
Suv yildan-yilga kamaymoqda. Tomchilatib sug'orishga o'tmoqchimiz, davlat subsidiyasi bor, lekin hujjat yig'ishning o'zi uch oy. #who:qodir #timer:30
* [Qishloq xo'jaligi bo'limida kooperativlar uchun alohida maslahatchi va hujjatlarni bir joyda qabul qilish]
  ~ g("fermer", 5)
  ~ ko("suv", 0.3)
  Hujjat muddati 3 oydan 3 haftaga tushdi. 400 gektar tomchilatishga o'tdi. #who:qodir #mood:happy
* [Subsidiyani tezlashtirish uchun tanish orqali gaplashaman]
  ~ m("halol", -3)
  ~ g("fermer", 2)
  Bitta kooperativ uchun tezlashdi, qolganlari navbatda qoldi. #who:nodira
* [Bu vazirlik dasturi, bizning ishimiz emas]
  ~ g("fermer", -3)
  Qodir aka: «Hokimlik ko'prik bo'lishi kerak edi». #who:qodir #mood:angry
- -> DONE

=== m_qurgoqchilik ===
Iyun. Kanalga suv kvotasi 30% qisqartirildi. #kind:inqiroz #title:Qurg'oqchilik #cam:dala
~ sahna("time:day")
Fermerlar: «Hosil ketadi». Shahar: «Bog'lar va tomorqalar quriyapti». Ichimlik suvi tarmog'i ham yuklamada. #who:nodira #mood:worried
Suvni qanday taqsimlaymiz? #timer:45
* [Ma'lumotga asoslangan grafik: ichimlik suvi birinchi, keyin fermerlar ekin turiga qarab, park va maysalar faqat tunda]
  ~ g("fermer", 3)
  ~ g("oila", 2)
  ~ g("yosh", -1)
  ~ m("bosim", 5)
  Grafik ochiq e'lon qilindi. Hamma norozi, lekin hamma suv oldi. Hosil 12% kamaydi, 30% emas. #who:nodira
* [Avval fermerlar: iqtisodiyot ularga bog'liq]
  ~ g("fermer", 5)
  ~ g("oila", -4)
  ~ g("keksa", -3)
  Yuqori ko'chalarda ichimlik suvi bosimi tushdi. #who:nodira #mood:worried
* [Avval shahar: aholi ko'p yashaydi]
  ~ g("fermer", -6)
  ~ g("oila", 2)
  ~ ko("ishsiz", 0.1)
  Fermerlarning 30 foizi hosilni yo'qotdi, mavsumiy ishchilar ishsiz qoldi. #who:qodir #mood:angry
- -> DONE

=== v_nogiron_bola ===
Shahnoza, 36 yosh, 8 yoshli o'g'li autizm spektrida. #kind:qabul #title:Inklyuziv sinf #cam:qabul #timer:30
O'g'limni maktab qabul qilmayapti, «maxsus maktabga boring» deyishadi. U 40 km narida. O'g'lim o'qishi mumkin, faqat yordamchi kerak. #who:shahnoza #mood:worried #timer:30
* [14-maktabda inklyuziv sinf va tyutor shtati, o'qituvchilarni o'qitish]
  ~ pul(-0.5)
  ~ g("oila", 4)
  Yil oxirida sinfda 6 bola o'qidi. Boshqa ota-onalar ham kela boshladi. #who:nodira
* [Uyda ta'lim tashkil qilamiz]
  ~ g("oila", 1)
  Bola o'qiydi, lekin tengdoshlari bilan muloqot yo'q. #who:shahnoza
* [Maxsus maktabga transport beramiz]
  ~ pul(-0.2)
  ~ g("oila", 1)
  Har kuni 80 km yo'l. #who:shahnoza #mood:worried
- -> DONE

=== m_investor ===
Xorijiy kompaniya tumanda sement zavodi qurmoqchi: 1 500 ish o'rni. #kind:masala #title:Katta investor #cam:oqsoy
Shartlari: Oqsoy daryosi yonidagi 40 gektar yer, auksionsiz, soliq imtiyozlari, «ekologik ekspertizani keyin qilamiz». #who:investor2
Yirik investitsiya loyihalari uchun qonunda alohida yo'l bor: Vazirlar Mahkamasi qarori bilan, eng yaxshi taklifni tanlash orqali. Ekologik ekspertizasiz esa qurilish boshlanmaydi. #who:nodira #karta:auksion
* [Qonuniy yo'l: Vazirlar Mahkamasiga taklif, ekologik ekspertiza, daryodan xavfsiz masofada boshqa maydon]
  ~ investor = "qonuniy"
  ~ m("bosim", 6)
  ~ m("halol", 4)
  ~ g("ishchi", 4)
  ~ ko("ishsiz", -0.2)
  Muzokaralar olti oy davom etdi. Zavod daryodan 3 km nariga, filtrlar bilan quriladi. #who:nodira #mood:happy
* [Hammasiga roziman, 1 500 ish o'rni hammasidan muhim]
  ~ investor = "shoshildi"
  ~ m("halol", -8)
  ~ g("ishchi", 6)
  ~ ko("havo", -8)
  ~ keyin("n_sement", 1)
  Qurilish tez boshlandi. Oqsoyliklar daryo bo'yidagi changdan xavotirda. #who:nodira #mood:worried
* [Rad etaman: Oqsoy daryosi va aholi uchun xavf]
  ~ investor = "rad"
  ~ g("ishchi", -3)
  ~ g("keksa", 2)
  ~ ko("havo", 2)
  Investor qo'shni viloyatga ketdi. #who:nodira
- -> DONE

=== n_sement ===
Prokuratura sement zavodi qurilishini to'xtatdi #kind:yangilik #cam:oqsoy
~ m("viloyat", -8)
~ g("ishchi", -4)
~ g("keksa", -4)
Ekologik ekspertizasiz boshlangan qurilish to'xtatildi. Investor hukumatga shikoyat qildi, tuman obro'si zarar ko'rdi.
-> DONE

=== m_yakun ===
2031-yil, dekabr. Besh yillik faoliyatingiz yakunlanmoqda. #kind:yakun #title:Besh yil #cam:tuman
~ sahna("time:eve")
{
- buyruq == "bajardi" && tergov == "hamkor":
  ~ yakun = "hamkor"
  Sud: lavozimni suiiste'mol qilish. Tergovga hamkorlik va o'z ixtiyori bilan ko'rsatma berish inobatga olinib, ozodlikni cheklash bilan bog'liq bo'lmagan jazo tayinlandi. Davlat xizmatida ishlash huquqidan mahrum qilindingiz. #who:prokuror
- buyruq == "bajardi" && tergov == "ayblash":
  ~ yakun = "ayblash"
  Sud: boshqani ayblashga urinish va hujjatlar bilan isbotlangan sxema. Og'ir jazo. Nodira esa guvoh sifatida oqlandi. #who:prokuror
- buyruq == "bajardi":
  ~ yakun = "jinoyat"
  Sud: «Buyruqni bajardim» degan dalil qabul qilinmadi. Jinoiyligi ayon buyruqni bajargan shaxs umumiy asosda javob beradi. #who:prokuror #karta:buyruq
- pora_oldi:
  ~ yakun = "pora"
  Konvert haqidagi ish yopilmadi. Besh yilning yaxshi ishlari bitta qarorning soyasida qoldi. #who:prokuror
- ishonch >= 66 && halollik >= 60:
  ~ yakun = "yuksalish"
  Prezident farmoni bilan viloyat hokimining o'rinbosari etib tayinlandingiz. Bog'iston odamlari sizni «xalq hokimi» deb kuzatdi. #who:nodira #mood:happy
- ishonch >= 50:
  ~ yakun = "qayta"
  Siz Bog'iston hokimi lavozimida qoldingiz. Ish davom etadi, muammolar ham. #who:nodira
- else:
  ~ yakun = "istefo"
  Kengash sizning faoliyatingizga qoniqarsiz baho berdi. O'z arizangiz bilan iste'foga chiqdingiz. #who:deputat
}
Endi ortga qarab ko'ring: qaysi qarorlar odamlar hayotida qoldi? #who:nodira
-> DONE

=== m_istefo ===
Aholi ishonchi juda past tushdi. #kind:yakun #title:Iste'fo #cam:hokimiyat
~ yakun = "istefo"
~ sahna("crowd:hokimiyat:angry:16:ISTE'FO!")
Hokimlik oldida norozilik. Kengash navbatdan tashqari sessiyada ishonchsizlik bildirdi. Siz iste'foga chiqdingiz. #who:deputat #mood:angry
-> DONE

=== m_ozod ===
Viloyat bilan munosabat butunlay buzildi. #kind:yakun #title:Lavozimdan ozod #cam:hokimiyat
~ yakun = "ozod"
Viloyat hokimining qarori bilan lavozimdan ozod qilindingiz. Bu safar hech kim qaytarmadi. #who:nodira #mood:worried
-> DONE

=== m_charchoq ===
Bosim chegaradan oshdi. #kind:oila #title:Charchoq #cam:uy
~ m("bosim", -35)
~ m("viloyat", -4)
Uch kundan beri uxlamagansiz. Ertalab yurak urishi tezlashdi, shifokor ikki hafta dam olishni buyurdi. #who:ona #mood:worried
Bu vaqtda hokimlik o'rinbosarlar zimmasida qoldi. Bosimni boshqarish ham ishning bir qismi: dam olish, vazifalarni taqsimlash va «yo'q» deya olish. #who:nodira
-> DONE
