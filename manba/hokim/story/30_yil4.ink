// ---------------- 4-YIL: VIJDON SINOVI ----------------
// R-yo'l: buyruqni rad etgan hokim ishdan olinadi, keyin oqlanadi.

=== m_ishdan ===
Yanvar. Viloyat hokimining qarori o'qib eshittirildi: «Ish samaradorligi pastligi sababli lavozimdan ozod qilinsin». #kind:oila #title:Lavozimdan ozod qilindingiz #cam:hokimiyat
~ sahna("time:eve")
Rasmiy sabab: soliq rejasining 4% ga bajarilmagani. Boshqa uchta tumanda reja undan ham past, ular joyida qoldi. #who:nodira #mood:worried
~ m("bosim", 18)
Siz kabinetdagi narsalaringizni qutiga yig'dingiz. #cam:hokimiyat
Uyga qaytdingiz. Onangiz kutib turgan ekan. #cam:uy
~ sahna("time:night")
{ayol:Qizim|O'g'lim}, eshitdim. Nima bo'ldi o'zi? Qo'shnilar har xil gapiryapti. #who:ona #mood:worried
* [Rostini aytaman: noqonuniy buyruqni bajarmadim]
  ~ m("bosim", -4)
  Onangiz uzoq jim turdi, keyin qo'lingizni ushladi: «Otang ham shunday edi. Bir burda non topiladi, lekin nom bir marta ketadi». #who:ona #mood:happy
* [Hech narsa bo'lmadi, charchadim, dam olaman]
  ~ m("bosim", 4)
  Onangiz ishonmadi, lekin so'ramadi ham. #who:ona #mood:worried
- Ertasiga nima qilasiz? #timer:60
* [Sudga da'vo: lavozimga tiklash va noqonuniy bo'shatish uchun kompensatsiya]
  ~ sud = true
  ~ m("bosim", 6)
  ~ karta("fuqarolik")
  Advokat hujjatlarni ko'rib, «Rasmiy sabab zaif, boshqa tumanlar bilan solishtirsa bo'ladi», dedi. #who:advokat
* [Korrupsiyaga qarshi kurashish agentligiga barcha yozuvlar bilan murojaat]
  ~ aksga = true
  ~ m("bosim", 8)
  ~ karta("korrupsiya")
  Agentlik tergovchisi sizdan uch soat davomida ko'rsatma oldi. #who:nodira
* [Sud ham, Agentlik ham: ikkala yo'l]
  ~ sud = true
  ~ aksga = true
  ~ m("bosim", 12)
  Endi kunlaringiz sud va tergov o'rtasida o'tadi. #who:advokat
* [Jim turaman, vaqti kelib hammasi ochiladi]
  ~ m("bosim", 2)
  Siz kutishga qaror qildingiz. #who:nodira
- -> DONE

=== m_ishsiz ===
Aprel. Ishsizligingizga uchinchi oy. #kind:oila #title:Ishsiz hokim #cam:uy
Ipoteka to'lovi keldi. Onangizning dori-darmoni. Qizingiz universitet kontraktini so'rayapti.
~ m("bosim", 10)
Telefon jiringladi. Raqam notanish. #kind:qongiroq
Assalomu alaykum. Anvar Rahimov, «Oltin Saroy Invest». Bizga tajribali rahbar kerak: direktor o'rinbosari, oyiga 40 million. Faqat bitta shart: sud va boshqa murojaatlaringizni qaytarib olasiz. O'tgan ishni unutamiz. #who:investor #timer:45
* [Rozi bo'laman. Oilam muhimroq]
  ~ sotildi = true
  ~ m("halol", -30)
  ~ m("bosim", -8)
  ~ sud = false
  Ertasiga advokatingiz da'voni qaytarib oldi. Bank hisobingizga avans tushdi.
* [Yo'q. Bu pora, faqat boshqa nomda]
  ~ m("halol", 8)
  ~ m("bosim", 6)
  Investor kuldi: «Hali o'ylab ko'rasiz». Siz qo'ng'iroqni yozib oldingiz va advokatga berdingiz.
- {not sotildi: Kechqurun mahalladagi kollej direktori keldi. Iqtisodiyot fanidan dars berishni taklif qildi, maoshi kichik, lekin halol.} #cam:uy
{not sotildi: -> ishsiz_tanlov}
-> DONE
= ishsiz_tanlov
* [Kollejda dars beraman]
  ~ m("bosim", -10)
  ~ g("yosh", 3)
  Talabalar sizni hokim sifatida emas, o'qituvchi sifatida tanidi. Har dars oxirida savollar ko'p. #who:nodira #mood:happy
* [Faqat sud ishiga to'liq e'tibor beraman]
  ~ m("bosim", 4)
  Advokat bilan har kuni hujjat ustida o'tirasiz. #who:advokat
- -> DONE

=== m_sotildi_yakun ===
Iyul. «Oltin Saroy Invest»dagi kabinetingiz. #kind:oila #title:Boshqa yo'l #cam:park
Sizning da'voingiz qaytarib olingach, tekshiruv sekinlashdi. Savdo markazi qurilishi tezlashdi. Ota-onalar endi sizga ham ishonmaydi. #who:nodira #mood:worried
~ yakun = "sotildi"
~ g("oila", -10)
~ g("yosh", -8)
Bir yildan keyin Agentlik baribir sxemani ochdi. Siz guvoh sifatida so'roq qilindingiz, nomingiz esa endi sxema bilan birga tilga olinadi.
-> DONE

=== m_oqlanish ===
Iyul. Ertalab barcha kanallarda bitta xabar. #kind:oila #title:Nomingiz oqlandi #cam:hokimiyat
~ sahna("police:1")
Korrupsiyaga qarshi kurashish agentligi va prokuratura: viloyat hokimining sobiq birinchi o'rinbosari Botir Salimov yer uchastkalarini auksionsiz berish sxemasi bo'yicha ushlandi. #who:prokuror
{aksga: Tergovchi aytdi: «Sizning yozuvlaringiz va o'z vaqtida qilgan murojaatingiz ishni tezlashtirdi».} #who:prokuror
{yozma: Siz yozma topshiriq so'raganingiz va uni ololmaganingiz ham dalil bo'ldi.} #who:prokuror
{sud: Sud sizni lavozimga tiklash va majburiy bo'sh yurgan davr uchun ish haqini to'lash haqida qaror chiqardi.} #who:advokat
~ m("bosim", -15)
~ m("halol", 10)
~ m("viloyat", 30)
~ g("oila", 8)
~ g("yosh", 8)
~ g("keksa", 6)
~ ko("ishonch_bonus", 1)
Hokimlik oldida sizni yuzlab odamlar kutib oldi. #cam:hokimiyat
~ sahna("crowd:hokimiyat:happy:18:XUSH KELIBSIZ!")
~ sahna("confetti:hokimiyat")
~ sahna("time:day")
Lavozimga qaytdingiz. Kabinet o'sha-o'sha, faqat endi stol ustida ota-onalarning maktab petitsiyasi turibdi. #who:nodira #mood:happy
-> DONE

=== v_xursand ===
Ra'no opa, Navbahor mahallasi. #kind:qabul #title:Qaytganingiz bilan #cam:qabul
Bolam, qaytganingizni eshitib, non yopib keldim. Ko'chamizdagi chiroqlarni eslaysizmi? Hali ham yonib turibdi. #who:raano #mood:happy
* [Rahmat, opa. Endi har oyda mahallalarda ochiq qabul o'tkazaman]
  ~ g("keksa", 4)
  ~ m("bosim", 3)
  Ra'no opa duo qilib chiqib ketdi.
* [Rahmat. Lekin hammasi oldinda]
  ~ g("keksa", 2)
  Opa kulib qo'ydi: «Oldinda bo'lsa, yaxshi». #who:raano #mood:happy
- -> DONE

=== m_qaytish ===
Endi Istiqlol bog'i yonidagi yer bo'sh, investor shartnomasi sud tomonidan bekor qilingan. #kind:masala #title:Yerni nima qilamiz? #cam:park
~ sahna("clear")
Ota-onalar maktab kutmoqda, ekologlar daraxtlarni saqlashni talab qilmoqda, budjetchilar esa auksiondan pul kutmoqda. #who:nodira
* [Maktab: daraxtlarga tegmasdan, bog'ning bo'sh qismiga. Loyiha ochiq jamoatchilik muhokamasidan o'tadi]
  ~ qur("park", "maktab_park", 3)
  ~ ko("maktab", 900)
  ~ g("oila", 8)
  ~ g("keksa", 3)
  ~ m("halol", 3)
  Jamoatchilik muhokamasida 2 100 kishi qatnashdi, 91% qo'llab-quvvatladi. #who:nodira #mood:happy
* [Yerni ochiq auksionga chiqaraman, tushgan pulga maktab boshqa joyda quriladi]
  ~ pul(14)
  ~ g("oila", 2)
  ~ g("tadbir", 3)
  ~ karta("auksion")
  Auksion shaffof o'tdi, lekin ota-onalar: «Maktab yana uzoqda bo'ladi» deyishdi. #who:otaona #mood:worried
* [Bog'ni to'liq tiklayman, maktab uchun boshqa yer qidiramiz]
  ~ g("keksa", 4)
  ~ g("yosh", 3)
  ~ g("oila", -3)
  ~ karta("yashil")
  Bog' saqlandi. Ota-onalar kutishda davom etmoqda. #who:nodira
- -> DONE

// ---------------- A-yo'l: buyruqni bajargan hokim ----------------

=== m_norozilik ===
Yanvar. Istiqlol bog'i o'rnida qurilish ketmoqda. #kind:inqiroz #title:Norozilik #cam:park
~ sahna("crowd:park:angry:16:MAKTAB KERAK!")
Har shanba ota-onalar panjara oldiga yig'ilmoqda. Bugun 300 kishi. Bloggerlar jonli efirda. #who:nodira #mood:worried
Ichki ishlar bo'limi boshlig'i qo'ng'iroq qildi: «Tarqatib yuboraylikmi?» #who:nodira #timer:40
* [Yo'q. O'zim chiqaman va odamlar bilan gaplashaman]
  ~ m("bosim", 8)
  ~ g("oila", 2)
  Siz chiqdingiz. Savol bitta edi: «Bu yer kimga va qaysi hujjat bilan berildi?» Siz javob topolmadingiz. #who:otaona #mood:angry
  ** [Rostini aytaman: buyruq yuqoridan bo'lgan. Bo'lgan ishni Agentlikka o'zim ma'lum qilaman]
     ~ aksga = true
     ~ m("halol", 12)
     ~ m("viloyat", -30)
     ~ m("bosim", 10)
     ~ karta("buyruq")
     Olomon jim bo'ldi. Kechqurun telefoningiz to'xtovsiz jiringladi. Siz o'z ixtiyoringiz bilan bergan ko'rsatma keyinchalik javobgarlikni yengillashtirishi mumkin.
  ** [Boshqa tumanda maktab quramiz deb va'da beraman]
     ~ g("oila", -3)
     ~ m("halol", -4)
     Va'da sovuq qabul qilindi. #who:otaona #mood:angry
* [Ha, tarqatinglar]
  ~ g("oila", -10)
  ~ g("yosh", -10)
  ~ m("halol", -8)
  ~ m("viloyat", 4)
  Video butun mamlakat bo'ylab tarqaldi. Endi bu nafaqat Bog'iston masalasi. #who:madina #mood:angry
* [Hech narsa qilmaymiz, o'zlari tarqaladi]
  ~ g("oila", -5)
  ~ m("bosim", 5)
  Norozilik har hafta kattalashmoqda. #who:nodira
- -> DONE

=== v_startap ===
Otabek, 26 yosh, kichik IT-startap asoschisi. #kind:qabul #title:Startap #cam:qabul #timer:35
Mahalla do'konlari uchun buyurtma ilovasi qildik. 12 kishi ishlaydi. Ofis ijarasi qimmat, IT-markazda 3 ta stol bersangiz bo'ladi. #who:otabek #timer:35
* [IT-markazda tanlov orqali imtiyozli joy beramiz]
  ~ g("yosh", 3)
  ~ g("tadbir", 2)
  Otabek bir yilda 30 kishiga ish berdi. #who:nodira
* [Ofis o'rniga grant beramiz, faqat menga tanish bo'lgan ekspertlar komissiyasi orqali]
  ~ m("halol", -3)
  ~ g("yosh", 1)
  Komissiya tarkibi savol uyg'otdi. #who:nodira #mood:worried
* [Hozir bunga vaqt yo'q]
  ~ g("yosh", -3)
  Otabek Toshkentga ko'chib ketdi. #who:nodira
- -> DONE

=== v_suv_navbat ===
Fermerlar vakili. #kind:qabul #title:Suv grafigi #cam:dala #timer:30
Kanaldagi suv navbati yana buzildi. Yuqoridagilar ko'p oladi, pastdagilarga yetmaydi. Bir-birimiz bilan janjallashib qoldik. #who:qodir #mood:angry #timer:30
* [Suv o'lchagichlar va ochiq grafik: har bir fermer o'z soatini telefonda ko'radi]
  ~ pul(-0.6)
  ~ g("fermer", 5)
  Janjallar ikki oyda kamaydi. #who:qodir #mood:happy
* [Suv xo'jaligi o'zi hal qilsin]
  ~ g("fermer", -3)
  Navbat bo'yicha mushtlashuv bo'ldi. #who:nodira #mood:worried
* [Pastdagilar kamroq ekin eksin]
  ~ g("fermer", -5)
  Qodir aka: «Unda biz qayerga boramiz?» #who:qodir #mood:angry
- -> DONE

=== m_pripiska ===
Viloyatdan ko'rsatkich: shu chorakda 2 000 ta yangi ish o'rni. Haqiqatda 640 ta. #kind:masala #title:Raqamni «to'g'rilash» #cam:hokimiyat
Botir Salimov telefonda: «Hamma tumanlar bajardi. Sen ham bajarasan. O'zingni sxemadan tashqari deb o'ylama». #who:viloyat #mood:angry
Bandlik bo'limi boshlig'i qog'ozni ko'rsatdi: «Mahalla bo'yicha taqsimlab yozsak, bilinmaydi». #who:bandlik #timer:45
* [2 000 deb yozamiz]
  ~ pripiska = true
  ~ m("viloyat", 6)
  ~ m("halol", -12)
  ~ karta("soxta")
  Hisobot ketdi. Endi siz ikkinchi marta hujjatga qo'l qo'ydingiz. #who:nodira #mood:worried
* [640 deb yozamiz va sabablarini ko'rsatamiz]
  ~ m("viloyat", -8)
  ~ m("halol", 6)
  ~ karta("soxta")
  Botir Salimov telefonni qo'yib qo'ydi.
- -> DONE

=== v_tomorqa ===
Zulfiya opa, 49 yosh, Oqsoy. #kind:qabul #title:Tomorqa #cam:oqsoy #timer:35
Tomorqamizda issiqxona qilmoqchimiz, mahallada 20 ayol. Urug' va plyonka uchun kichik kredit kerak, bank «daromadingiz rasmiy emas» deydi. #who:zulfiya #timer:35
* [Mahalla bankiri va xotin-qizlar faoli bilan guruh krediti, o'qitish va xaridor bilan shartnoma]
  ~ g("oila", 3)
  ~ ko("kambag", -0.2)
  ~ ko("ishsiz", -0.02)
  Bir mavsumda 20 oila qo'shimcha daromad topdi. #who:zulfiya #mood:happy
* [Hokimlik nomidan urug' sotib olib beramiz]
  ~ pul(-0.2)
  ~ g("oila", 1)
  Urug' keldi, lekin ekishni bilmaganlar ko'p edi. #who:nodira
* [Bank bilan o'zingiz gaplashing]
  ~ g("oila", -2)
  Zulfiya opa indamay chiqib ketdi.
- -> DONE

=== m_homiylik ===
Viloyat bayramiga tayyorgarlik. Har bir tumandan 2 mlrd so'm «homiylik» kutilmoqda. #kind:masala #title:«Ixtiyoriy» homiylik #cam:hokimiyat
Ro'yxat tayyor: 60 tadbirkor, har biridan «imkoniyatiga qarab». #who:bandlik
Tadbirkorlar orasida gap yuribdi: «Bermasak, tekshiruv keladi». #who:malika #mood:angry #timer:40
* [Ro'yxat bo'yicha yig'amiz]
  ~ homiylik = "yigdi"
  ~ m("viloyat", 5)
  ~ m("halol", -10)
  ~ g("tadbir", -8)
  Pul yig'ildi. Uch tadbirkor sexini yopishini e'lon qildi. #who:malika #mood:angry
* [Majburiy yig'im bo'lmaydi. Kim xohlasa, ochiq hisob raqamga o'tkazadi va ro'yxat e'lon qilinadi]
  ~ homiylik = "ixtiyoriy"
  ~ m("viloyat", -5)
  ~ m("halol", 5)
  ~ g("tadbir", 4)
  Ixtiyoriy ravishda 0,4 mlrd yig'ildi. Viloyat norozi. #who:nodira
- -> DONE

=== m_tergov ===
Oktabr. Hokimlik oldida prokuratura mashinasi. #kind:inqiroz #title:Tergov #cam:hokimiyat
~ sahna("police:1")
Tuman prokurori Sherzod Aliyev kabinetga kirdi.
Istiqlol bog'i yerining berilishi bo'yicha jinoyat ishi qo'zg'atildi. Farmoyishda sizning imzoingiz bor. Ko'rsatma berasizmi? #who:prokuror #timer:60
{aksga: Siz norozilik paytida o'z ixtiyoringiz bilan Agentlikka murojaat qilgansiz. Bu inobatga olinadi.} #who:prokuror
* [To'liq hamkorlik: kim, qachon, qanday buyurganini va {pora_oldi:paketni ham|hamma narsani} aytaman]
  ~ tergov = "hamkor"
  ~ m("halol", 10)
  ~ m("bosim", 10)
  Ko'rsatmangiz sxemaning yuqori bo'g'inini ochdi. Ammo imzo baribir sizniki. #who:prokuror
* [Men faqat buyruqni bajardim]
  ~ tergov = "buyruq"
  ~ m("bosim", 8)
  ~ karta("buyruq")
  Jinoyat kodeksining 40-moddasi: jinoiyligi oldindan ayon buyruqni bajargan shaxs umumiy asosda javob beradi. #who:prokuror
* [Hammasini o'rinbosarim tayyorlagan, men bilmasdim]
  ~ tergov = "ayblash"
  ~ m("halol", -15)
  ~ m("bosim", 6)
  Nodira jim turdi, keyin barcha yozishmalarni stolga qo'ydi.
- -> DONE
