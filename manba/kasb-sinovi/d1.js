window.PROFS = window.PROFS || [];
PROFS.push({
id:"hokim", n:"Tuman hokimi", c:"#0f7c86",
av:{sk:"#d6a27a",hair:"short",hc:"#2a211d",out:"#24323b",acc:"tie",ac:"#b3263a"},
d:"5 yillik karyera: 3D tuman, real masalalar, vijdon sinovi.",
job:"Siz Bog'iston tumani hokimisiz. Stolingizga tadbirkorlar arizalari, mahallalar murojaatlari va yuqori tashkilotlar topshiriqlari keladi. Har bir imzo tuman byudjeti va odamlar hayotiga ta'sir qiladi.",
news:"«Bog'iston haqiqati» gazetasi",
sal:14000000, lad:["Tuman hokimi","Viloyat hokimi o'rinbosari","Viloyat hokimi"],
ms:[{k:"b",l:"Tuman byudjeti",i:"coin"},{k:"i",l:"Aholi ishonchi",i:"people"},{k:"q",l:"Qonuniylik",i:"scale"},{k:"j",l:"Ish o'rinlari",i:"brief"}],
w:{diq:2,his:1,mul:2,hal:3,str:3,bil:1},
tasks:[
{ty:"doc", tt:"Issiqxona uchun yer va subsidiya", tg:["diq","str"],
 fr:{n:"Jamshid Rahimov", r:"«Baraka Agro» MChJ direktori"},
 msg:"Assalomu alaykum, hokim janoblari. Issiqxona qurish uchun 2 gektar yer va 400 million so'm subsidiya so'raymiz. Loyiha ishga tushsa, 25 kishini ishga olamiz.",
 docs:[
  {t:"Ariza", no:"№ 418", f:[["Korxona","«Baraka Agro» MChJ"],["STIR","305 112 448"],["So'ralgan yer","2,0 ga"],["Loyiha","Issiqxona, pomidor"],["Yangi ish o'rinlari","25 ta"],["So'ralgan subsidiya","400 mln so'm"]]},
  {t:"Kadastr ma'lumotnomasi", no:"14-kontur", f:[["Joylashuvi","Yangiobod MFY"],["Maydoni","0,5 ga",1,"Arizada 2,0 ga so'ralgan, kadastr bo'yicha uchastka bor-yo'g'i 0,5 ga. Loyiha bu yerga sig'maydi."],["Toifasi","Qishloq xo'jaligi yerlari"],["Holati","Bo'sh, ijaraga berilmagan"]]},
  {t:"Biznes-reja (qisqacha)", no:"1-ilova", f:[["Loyiha qiymati","1,2 mlrd so'm"],["O'z mablag'i","300 mln so'm"],["Bank krediti","500 mln so'm"],["Subsidiya","400 mln so'm"],["Ish o'rinlari","12 ta",1,"Arizada 25 ta ish o'rni va'da qilingan, biznes-rejada esa 12 ta. Subsidiya miqdori ish o'rinlari soniga bog'liq."]]}
 ],
 acts:[["ok","Imzolash"],["back","Aniqlik kiritishga qaytarish"],["no","Rad etish"]],
 out:{
  ok:{t:"b", m:{b:-6,j:4}, pay:0, txt:"Ariza imzolandi, subsidiya o'tkazildi. Hozircha hamma mamnun.", later:{n:2, h:"Issiqxonada 25 emas, 6 kishi ishlayapti", txt:"Tekshiruv issiqxona 0,5 gektarda qurilganini va subsidiyaning 280 mln so'mi maqsadsiz ishlatilganini aniqladi. Prokuratura hokimlik mas'ullariga nisbatan tekshiruv boshladi.", m:{q:-22,b:-12,i:-8}, pay:-15}},
  back:{t:"g", m:{q:8,i:3,j:2}, pay:5, txt:"Siz arizani hujjatlardagi farqlarni ko'rsatib qaytardingiz. Bir haftadan so'ng korxona to'g'rilangan biznes-reja va qo'shni 1,5 gektar uchun ham hujjat olib keldi. Loyiha shaffof boshlandi."},
  no:{t:"m", m:{q:3,j:-5,i:-4}, pay:0, txt:"Ariza rad etildi. Qonun buzilmadi, lekin tadbirkor sababini tushunmadi va loyihani qo'shni tumanga olib ketdi. Ish o'rinlari ham u bilan ketdi."}
 },
 les:"Imzodan oldin hamma hujjatdagi raqamlarni solishtiring: maydon, summa, ish o'rinlari. Farq bo'lsa, darhol rad etmang: aniqlik kiritishga qaytaring.",
 hint:"Arizadagi maydonni kadastr bilan, ish o'rinlari sonini biznes-reja bilan solishtiring."},
{ty:"ch", tt:"Bo'sh bino: dorixona yoki to'yxona?", tg:["str","hal"],
 fr:{n:"Karim Yo'ldoshev", r:"Qo'rg'oncha mahallasi raisi"},
 msg:"Mahallamizda 7 800 kishi yashaydi, lekin birorta dorixona yo'q. Eng yaqini 2 kilometr narida. Sobiq maishiy xizmat binosi 3 yildan beri bo'sh. Bir tadbirkor u yerda dorixona ochmoqchi, boshqasi esa to'yxona uchun ikki baravar ko'p ijara haqi taklif qilyapti.",
 ctx:[["Aholi","7 800 kishi"],["Dorixonalar","0 ta"],["Eng yaqin dorixona","2 km"],["To'yxona taklifi","ijara × 2"]],
 ops:[
  {l:"Dorixona ochmoqchi bo'lgan tadbirkorga to'g'ridan-to'g'ri beraman", o:{t:"m", m:{i:8,q:-8,b:-2}, pay:0, txt:"Dorixona ochildi, aholi mamnun. Ammo davlat mulki auksionsiz berilgani uchun yuqori tashkilot ogohlantirish berdi."}},
  {l:"Ko'proq pul to'laydigan to'yxonaga beraman", o:{t:"b", m:{b:8,i:-12}, pay:-5, txt:"Byudjetga ko'proq ijara tushdi, lekin aholi hamon dorixonasiz qoldi.", later:{n:1,h:"Qo'rg'oncha aholisi Xalq qabulxonasiga 40 ta murojaat yo'lladi",txt:"Aholi bino to'yxonaga berilganidan norozi: «Bizga to'y emas, dori kerak». Masala viloyat darajasida ko'rib chiqilmoqda.", m:{i:-8}, pay:-5}}},
  {l:"Ochiq elektron auksion e'lon qilaman, lot shartiga «faqat dorixona faoliyati» deb yozaman", o:{t:"g", m:{q:10,i:9,b:4}, pay:5, txt:"Auksionda uch tadbirkor qatnashdi, ijara narxini bozor belgiladi. Ikki oydan keyin mahallada dorixona ochildi, hammaga teng imkoniyat berildi."}},
  {l:"Binoni hozircha bo'sh qoldiraman, keyinroq hal qilamiz", o:{t:"b", m:{i:-6,b:-3}, pay:0, txt:"Bino yana bir yil bo'sh turdi, tomi oqib, ta'miri qimmatlashdi. Aholi dorixonasiz qolaverdi."}}
 ],
 les:"Davlat mulki odatda ochiq auksion orqali beriladi. Lot shartida faoliyat turini belgilab, ham shaffoflikka, ham aholi ehtiyojiga erishish mumkin.",
 hint:"Faqat pul yoki faqat ehtiyoj emas: ikkalasini qonuniy yo'l bilan qanday birlashtirish mumkin?"},
{ty:"al", tt:"Qo'shimcha 10 mlrd so'mni taqsimlash", tg:["str","his"],
 fr:{n:"Nodira Qosimova", r:"hokimlik moliya bo'limi boshlig'i", f:1},
 msg:"Yil o'rtasida tumanga qo'shimcha 10 mlrd so'm ajratildi. Mahallalardan kelgan murojaatlarni ko'rib, mablag'ni taqsimlang.",
 tot:10, u:"mlrd so'm",
 it:[["Ichimlik suvi tarmog'i","3 mahallada suv kunora keladi, 21 ming aholi",35],["Maktablar ta'miri","2 ta maktab tomi oqadi, 1 900 o'quvchi",30],["Markaziy ko'cha asfalti","Chuqurlar ko'p, lekin yurish mumkin",20],["Mahalla sport maydonchalari","12 mahallada maydoncha yo'q",15],["Tuman kuni bayrami va bezaklar","Konsert va yoritish",0]],
 tiers:{
  g:{m:{i:12,q:4,j:3}, pay:8, txt:"Mablag' eng og'ir muammolarga ketdi: suv 24 soat kela boshladi, maktablar tomi qishdan oldin ta'mirlandi."},
  m:{m:{i:3,b:-2}, pay:0, txt:"Taqsimot yomon emas, lekin ba'zi og'ir muammolar yetarli mablag' olmadi."},
  b:{m:{i:-12,q:-4}, pay:-10, txt:"Mablag'ning katta qismi zarurat bo'lmagan ishlarga ketdi. Suv va maktab muammolari qish oldidan hal bo'lmadi.", later:{n:1,h:"Bog'istonda 3 mahalla bir hafta suvsiz qoldi",txt:"Eski quvurlar qishda yorilib ketdi. Ijtimoiy tarmoqlarda bayram bezaklari suratlari tanqid ostida.", m:{i:-8}, pay:-5}}},
 les:"Byudjetda avval hayot va sog'liqqa xavf solayotgan muammolar, keyin ko'p odamga ta'sir qiladigan muammolar, eng oxirida bezak ishlari moliyalashtiriladi.",
 hint:"Qaysi muammo ko'proq odamga va ularning xavfsizligiga ta'sir qiladi?"},
{ty:"ch", tt:"«Tanish»ning iltimosi", tg:["hal"], eth:1,
 fr:{n:"Noma'lum raqamdan qo'ng'iroq", r:"o'zini viloyatdagi tanish rahbar deb tanishtirdi", ic:"phone"},
 msg:"Ukam, bir yaqinimiz tumandagi 1 gektar yerga do'kon qurmoqchi. Auksionga qo'yib o'tirmang, to'g'ridan-to'g'ri ajratib bering. Evaziga tumanga yangi sport zal qurib beradi. Hamma yutadi-ku?",
 ops:[
  {l:"Rozi bo'laman: sport zal tumanga foyda", o:{t:"b", m:{i:4,q:-15}, pay:0, txt:"Yer qaror bilan ajratildi, sport zal qurilishi va'da qilindi.", later:{n:2,h:"Prokuratura: yer qonunga zid ajratilgan",txt:"Yer uchastkasi auksionsiz berilgani aniqlandi va qaror bekor qilindi. Hokimga nisbatan intizomiy ish qo'zg'atildi, sport zal esa qurilmadi.", m:{q:-20,i:-10}, pay:-30}}},
  {l:"Muloyim rad etaman: yer faqat ochiq auksion orqali beriladi", o:{t:"g", m:{q:10,i:4}, pay:5, txt:"Siz qonuniy tartibni tushuntirdingiz. Yer auksionga qo'yildi, g'olib bozor narxini to'ladi."}},
  {l:"Rad etaman va bu bosim haqida Korrupsiyaga qarshi kurashish agentligiga yozma xabar beraman", o:{t:"g", m:{q:14,i:6}, pay:8, txt:"Siz bosimni hujjatlashtirdingiz. Agentlik holatni o'rgandi, siz manfaatlar to'qnashuvining oldini olgan rahbar sifatida qayd etildingiz."}}
 ],
 les:"Shaxsiy tanishlik yoki «homiylik» evaziga qaror qabul qilish manfaatlar to'qnashuvi hisoblanadi. Bunday bosimni yozma qayd eting va vakolatli organga xabar bering.",
 hint:"«Hamma yutadi» degan taklifda kim yutqazishini o'ylang."},
{ty:"doc", tt:"Yo'l ta'miri shartnomasi", tg:["diq","his"],
 fr:{n:"Baxtiyor Sobirov", r:"hokimlik qurilish bo'limi boshlig'i"},
 msg:"Markaziy ko'cha ta'miri bo'yicha tender yakunlandi. G'olib bilan shartnoma tayyor, faqat sizning imzoingiz qoldi.",
 docs:[
  {t:"Tender bayonnomasi", no:"№ 27-T", f:[["G'olib","«Yo'lsoz Servis» MChJ"],["Taklif narxi","3,8 mlrd so'm"],["Ish muddati","90 kun"],["Ishtirokchilar","4 ta"]]},
  {t:"Shartnoma loyihasi", no:"№ 112", f:[["Pudratchi","«Yo'lsoz Servis» MChJ"],["Shartnoma summasi","4,6 mlrd so'm",1,"Tender bayonnomasida g'olib narxi 3,8 mlrd so'm. Shartnomada 800 mln so'm ortiqcha yozilgan."],["To'lov tartibi","100% oldindan",1,"Ish boshlanmasdan butun summani to'lash xavfli: ish bajarilmasa, pulni qaytarish qiyin. Bosqichma-bosqich to'lash xavfsizroq."],["Ish muddati","90 kun"],["Kafolat muddati","3 yil"]]}
 ],
 acts:[["ok","Imzolash"],["back","Bayonnomaga moslab qayta tayyorlashga qaytarish"],["no","Tenderni bekor qilish"]],
 out:{
  ok:{t:"b", m:{b:-14,q:-10}, pay:-10, txt:"Shartnoma imzolandi va 4,6 mlrd so'm oldindan o'tkazildi.", later:{n:1,h:"Markaziy ko'cha ta'miri yarim yo'lda to'xtadi",txt:"Pudratchi ishning yarmini bajarib, to'xtatdi. Ortiqcha to'langan 800 mln so'm va avans qaytarilmadi. Moliya nazorati tekshiruv boshladi.", m:{b:-10,i:-10,q:-8}, pay:-10}},
  back:{t:"g", m:{q:8,b:6}, pay:6, txt:"Shartnoma bayonnomadagi 3,8 mlrd so'mga moslandi, to'lov bosqichma-bosqich bo'ldi. Byudjet 800 mln so'm tejadi."},
  no:{t:"m", m:{q:2,i:-6}, pay:0, txt:"Tender bekor qilindi. Qonuniy, lekin ortiqcha qaror: g'olib aniq edi, faqat shartnoma matnida xato bor edi. Ta'mir 2 oyga kechikdi."}
 },
 les:"Shartnoma summasi va shartlari tender natijasiga to'liq mos bo'lishi kerak. Davlat pulini oldindan to'liq o'tkazish o'rniga bosqichma-bosqich to'lash xavfni kamaytiradi.",
 hint:"Bayonnomadagi narxni shartnomadagi summa bilan solishtiring va to'lov tartibiga e'tibor bering."}
],
course:{t:"Hokimlik ishida hujjat va qonun", les:[
 ["Hujjatlarni solishtiring","Ariza, kadastr va biznes-rejadagi raqamlar bir xil bo'lishi kerak: maydon, summa, ish o'rinlari. Farq topilsa, imzolamang: aniqlik kiritishga qaytaring."],
 ["Davlat mulki ochiq auksion orqali","Bo'sh davlat binolari va yer uchastkalari odatda ochiq elektron auksion orqali beriladi. Lot shartida faoliyat turini belgilash mumkin."],
 ["Manfaatlar to'qnashuvi","Tanish, qarindosh yoki «homiylik» evaziga qaror qabul qilinmaydi. Bunday bosimni yozma qayd eting va vakolatli organga xabar bering."]],
 q:[["Arizada 2 ga, kadastrda 0,5 ga. Nima qilasiz?",["Imzolayman, farq kichik","Aniqlik kiritishga qaytaraman","Kadastrni o'zim to'g'rilab qo'yaman","Arizachini jarimaga tortaman"],1],
    ["Bo'sh davlat binosini kim oladi?",["Birinchi murojaat qilgan","Hokimning tanishi","Ochiq auksion g'olibi","Eng ko'p homiylik va'da qilgan"],2],
    ["Byudjetni taqsimlashda birinchi navbat nimaga?",["Bayram bezaklariga","Hayot va sog'liq xavfsizligiga","Hokimlik binosi ta'miriga","Xizmat avtomobillariga"],1]]}
});

PROFS.push({
id:"moliya", n:"Moliya vaziri", c:"#3949ab",
av:{sk:"#e0b18e",hair:"bun",hc:"#3b2a22",out:"#2c3350",acc:"brooch",ac:"#e2b33c",f:1},
d:"5 yillik karyera: 3D vazirlik binosi, real budjet, qarz va gʻazna.",
job:"Siz Moliya vazirisiz. Har bir qaroringiz millionlab odamning maoshi, narxlar va mamlakat qarziga ta'sir qiladi. Raqamlar bilan ishlash sizning asosiy qurolingiz.",
news:"«Iqtisodiy sharh» nashri",
sal:30000000, lad:["Moliya vaziri","Bosh vazir o'rinbosari","Bosh vazir"],
ms:[{k:"b",l:"Byudjet balansi",i:"coin"},{k:"o",l:"Iqtisodiy o'sish",i:"chart"},{k:"n",l:"Narx barqarorligi",i:"tag"},{k:"s",l:"Ijtimoiy himoya",i:"heart"}],
w:{diq:2,his:3,mul:1,hal:2,str:3,bil:2},
tasks:[
{ty:"ca", tt:"Byudjet defitsitini hisoblang", tg:["his"],
 fr:{n:"Sherzod Aliyev", r:"vazirlik byudjet departamenti"},
 msg:"Keyingi yil byudjeti loyihasi tayyor. Parlamentga kiritishdan oldin defitsitni tekshiring. Qoida: defitsit YaIMning 3 foizidan oshmasligi kerak.",
 data:[["Byudjet daromadlari","285 trln so'm"],["Byudjet xarajatlari","312 trln so'm"],["Prognoz YaIM","1 450 trln so'm"]],
 q:"Defitsit YaIMning necha foizini tashkil etadi?", u:"%", ans:1.86, tol:0.06,
 sol:"Defitsit = 312 − 285 = 27 trln so'm. 27 ÷ 1 450 × 100 ≈ 1,86%. Bu 3% chegaradan past.",
 g:{m:{b:6,o:3}, pay:5, txt:"To'g'ri: defitsit taxminan 1,86%. Loyiha qoidaga mos, parlamentga kiritildi."},
 b:{m:{b:-6}, pay:-5, txt:"Hisob xato chiqdi. Parlamentda savollar tug'ildi va loyiha qayta ko'rib chiqishga qaytarildi."},
 les:"Defitsit = xarajatlar − daromadlar. Uni yillar va mamlakatlar o'rtasida taqqoslash uchun YaIMga nisbatan foizda o'lchaydi.",
 hint:"Avval xarajatdan daromadni ayiring, keyin natijani YaIMga bo'lib 100 ga ko'paytiring."},
{ty:"ch", tt:"Narxlar o'sayotgan paytda maoshlar", tg:["str","his"],
 fr:{n:"Hukumat yig'ilishi", r:"Bosh vazir topshirig'i", ic:"people"},
 msg:"Inflyatsiya yillik 10% atrofida. Kasaba uyushmalari maoshlarni oshirishni talab qilmoqda, Markaziy bank esa narxlar yana tezlashishidan ogohlantirmoqda. Qaysi taklifni hukumatga kiritasiz?",
 ops:[
  {l:"Barcha byudjet tashkilotlari xodimlarining maoshini 30% oshirish", o:{t:"b", m:{b:-14,n:-14,s:6}, pay:-5, txt:"Maoshlar oshdi, lekin talab keskin o'sib, narxlar ham ko'tarildi.", later:{n:2,h:"Inflyatsiya 14 foizga yetdi",txt:"Ommaviy maosh oshirish narxlarni tezlashtirdi. Maosh oshgani bilan odamlarning xarid qobiliyati deyarli o'zgarmadi.", m:{n:-8,s:-6}, pay:-5}}},
  {l:"Maoshlarni inflyatsiya darajasida (10%) indeksatsiya qilish va kam ta'minlangan oilalarga maqsadli nafaqani oshirish", o:{t:"g", m:{b:-4,s:10,n:2}, pay:6, txt:"Xarid qobiliyati saqlab qolindi, eng muhtoj oilalar qo'shimcha yordam oldi. Byudjetga yuk boshqarsa bo'ladigan darajada."}},
  {l:"Hech narsani oshirmaslik: byudjetni tejash kerak", o:{t:"m", m:{b:6,s:-12}, pay:0, txt:"Byudjet tejaldi, lekin narxlar o'sgani uchun o'qituvchi va shifokorlarning real daromadi kamaydi."}},
  {l:"Maoshlar uchun Markaziy bankdan qo'shimcha pul chiqarishni so'rash", o:{t:"b", m:{n:-22,b:-4,o:-4}, pay:-15, txt:"Pul chiqarib xarajatni qoplash g'oyasi Markaziy bank tomonidan rad etildi, bozor esa xavotirga tushdi: so'm kursi zaiflashdi."}}
 ],
 les:"Ommaviy maosh oshirish inflyatsiyani tezlashtirishi mumkin. Maqsadli yordam esa kamroq mablag' bilan muhtojlarga ko'proq foyda beradi.",
 hint:"Kimga yordam eng ko'p kerak va qaysi yo'l narxlarni kamroq tezlashtiradi?"},
{ty:"doc", tt:"Xalqaro kredit shartnomasi", tg:["diq","his"],
 fr:{n:"Dilshod Karimov", r:"davlat qarzi boshqarmasi boshlig'i"},
 msg:"«Osiyo Infratuzilma Fondi» suv tozalash inshootlari uchun imtiyozli kredit ajratmoqda. Hujjatlar imzoga tayyor, ertaga taqdimot.",
 docs:[
  {t:"Kredit shartnomasi", no:"№ OIF-14", f:[["Kredit summasi","150 mln AQSh dollari"],["Foiz stavkasi","yillik 2,1%"],["Muddati","25 yil, 5 yil imtiyozli davr"],["Valyuta","AQSh dollari"],["Maqsadi","3 viloyatda suv tozalash"]]},
  {t:"Davlat kafolati xati", no:"loyiha", f:[["Kafolat summasi","250 mln AQSh dollari",1,"Shartnomada kredit 150 mln $, kafolat xatida esa 250 mln $. Davlat keragidan 100 mln $ ko'proq majburiyat oladi."],["Kafolat beruvchi","Hukumat"]]},
  {t:"To'lov jadvali", no:"3-ilova", f:[["Birinchi to'lov","2032-yil"],["To'lovlar valyutasi","Yevro",1,"Shartnoma AQSh dollarida, jadval yevroda. Valyutalar farqi kurs xavfi va qo'shimcha xarajat keltirib chiqaradi."],["Yillik to'lov","taxminan 8,6 mln"]]}
 ],
 acts:[["ok","Imzolash"],["back","Hujjatlarni moslashtirishni talab qilish"],["no","Kreditdan voz kechish"]],
 out:{
  ok:{t:"b", m:{b:-8,n:-2}, pay:-5, txt:"Hujjatlar imzolandi, taqdimot o'tdi.", later:{n:2,h:"Kafolat va valyutadagi xato qimmatga tushmoqda",txt:"Kafolat 250 mln $ deb ro'yxatga olindi, to'lovlar yevroda hisoblandi. Kurs farqi tufayli qo'shimcha 12 mln $ xarajat kutilmoqda.", m:{b:-12}, pay:-10}},
  back:{t:"g", m:{b:6,o:4}, pay:6, txt:"Kafolat 150 mln $ ga, to'lov jadvali AQSh dollariga moslashtirildi. Kredit bir haftaga kechikdi, lekin to'g'ri imzolandi."},
  no:{t:"m", m:{o:-8,s:-4}, pay:0, txt:"Kreditdan voz kechildi. Xavfdan qochildi, lekin 3 viloyatdagi suv loyihasi to'xtab qoldi."}
 },
 les:"Kredit shartnomasi, kafolat va to'lov jadvali bitta summa va bitta valyutada bo'lishi shart. Kafolatdagi ortiqcha summa davlatning yashirin majburiyatiga aylanadi.",
 hint:"Uchala hujjatdagi summa va valyutani bir-biriga solishtiring."},
{ty:"al", tt:"Qo'shimcha 20 trln so'm qayerga?", tg:["str","his"],
 fr:{n:"Bosh vazir topshirig'i", r:"Hukumat apparati", ic:"news"},
 msg:"Daromadlar prognozdan yuqori bo'ldi, qo'shimcha 20 trln so'm bor. Taqsimot loyihasini tayyorlang.",
 tot:20, u:"trln so'm",
 it:[["Sog'liqni saqlash","Tuman shifoxonalarida uskunalar eskirgan",25],["Ta'lim","MTT va maktablarda o'rin yetishmaydi",25],["Ijtimoiy himoya","Kam ta'minlangan oilalar soni o'sgan",20],["Infratuzilma","Qishloq yo'llari va ichimlik suvi",20],["Zaxira fondi","Kutilmagan inqiroz uchun",10],["Vazirliklar uchun avtomobil va mebel","Apparat xarajatlari",0]],
 tiers:{
  g:{m:{s:8,o:6,b:4}, pay:8, txt:"Mablag' odamlarga eng ko'p foyda beradigan sohalarga yo'naltirildi va inqiroz uchun zaxira qoldi."},
  m:{m:{s:2,o:2}, pay:0, txt:"Taqsimot qabul qilindi, lekin ba'zi zarur sohalar kam mablag' oldi."},
  b:{m:{s:-8,b:-6}, pay:-10, txt:"Mablag'ning katta qismi samarasiz xarajatlarga ketdi.", later:{n:1,h:"Vazirliklar uchun yangi avtomobillar xaridi tanqid qilindi",txt:"Shifoxonalar uskunasiz qolgan bir paytda apparat xarajatlari oshgani ijtimoiy tarmoqlarda keng muhokama qilindi.", m:{s:-6}, pay:-5}}},
 les:"Qo'shimcha daromadni odamlarga eng ko'p foyda beradigan sohalarga yo'naltirish va bir qismini zaxiraga qoldirish inqirozlardan sug'urtalaydi.",
 hint:"Zaxira fondini unutmang va apparat xarajatlarini kamaytiring."},
{ty:"ch", tt:"Yil oxiridagi «o'zlashtirish»", tg:["hal","str"], eth:1,
 fr:{n:"Vazirlik moliya boshqarmasi", r:"rasmiy xat", ic:"news"},
 msg:"Yil tugashiga 2 hafta qoldi. Bir vazirlikda 900 mlrd so'm ishlatilmay qolgan. Ular «mablag' kuyib ketmasin» deb shoshilinch mebel, kompyuter va 40 ta avtomobil xaridiga ruxsat so'ramoqda.",
 ops:[
  {l:"Ruxsat beraman: mablag' baribir ajratilgan", o:{t:"b", m:{b:-10}, pay:-5, txt:"2 haftada shoshilinch xaridlar qilindi.", later:{n:1,h:"Yil oxiridagi xaridlar bozordan 30% qimmat bo'lgan",txt:"Shoshilinch xaridlarda raqobat bo'lmagani uchun narxlar oshib ketgan. Hisob palatasi vazirlik rahbariyatiga savollar yubordi.", m:{b:-6,s:-4}, pay:-10}}},
  {l:"Ruxsat bermayman: ishlatilmagan mablag' byudjetga qaytadi va zaxiraga o'tkaziladi", o:{t:"g", m:{b:10,n:2}, pay:6, txt:"900 mlrd so'm zaxira fondiga o'tkazildi. Keyingi qishda u isitish tizimidagi avariyani bartaraf etishga ishlatildi."}},
  {l:"Ruxsat beraman, lekin faqat ochiq tender orqali", o:{t:"m", m:{b:-4}, pay:0, txt:"Tender orqali narx biroz tushdi, lekin aslida keraksiz xarid baribir amalga oshdi."}}
 ],
 les:"Yil oxirida «mablag'ni o'zlashtirish» uchun shoshilinch xarid qilish byudjet intizomining buzilishi. Ishlatilmagan mablag' byudjetga qaytariladi.",
 hint:"Xarid haqiqatan kerakmi yoki faqat pul «kuymasin» uchunmi?"}
],
course:{t:"Davlat moliyasi asoslari", les:[
 ["Defitsit qanday o'lchanadi","Defitsit = xarajatlar − daromadlar. U YaIMga nisbatan foizda o'lchanadi, shunda turli yillar va mamlakatlarni taqqoslash mumkin."],
 ["Pul chiqarish inflyatsiya beradi","Xarajatni yangi pul chiqarib qoplash narxlarni tezlashtiradi. Shuning uchun ko'p mamlakatlarda markaziy bank hukumatdan mustaqil."],
 ["Maqsadli yordam","Hammaga bir xil oshirishdan ko'ra muhtoj oilalarga yo'naltirilgan yordam kamroq mablag' bilan ko'proq natija beradi."]],
 q:[["Daromad 100, xarajat 106, YaIM 300. Defitsit YaIMning necha foizi?",["6%","2%","3%","0,6%"],1],
    ["Xarajatni pul chiqarib qoplash nimaga olib keladi?",["Narxlar barqarorlashadi","Inflyatsiya tezlashadi","Soliqlar kamayadi","Eksport oshadi"],1],
    ["Yil oxirida ishlatilmagan mablag' bilan nima qilinadi?",["Shoshilinch xarid qilinadi","Mukofot sifatida tarqatiladi","Byudjetga qaytariladi","Keyingi yilgacha naqd saqlanadi"],2]]}
});

PROFS.push({
id:"talim", n:"Ta'lim vaziri", c:"#d9711c",
av:{sk:"#c99067",hair:"grey",hc:"#a3a8ad",out:"#3b3f46",acc:"tie+glasses",ac:"#d9711c"},
d:"Maktabgacha va maktab ta'limi, o'qituvchilar va darsliklar siyosatini boshqaradi.",
job:"Siz Maktabgacha va maktab ta'limi vazirisiz. Millionlab bolaning bilimi va yuz minglab o'qituvchining ishi sizning qarorlaringizga bog'liq.",
news:"«Ma'rifat» gazetasi",
sal:28000000, lad:["Vazir","Bosh vazir o'rinbosari","Bosh vazir"],
ms:[{k:"s",l:"Ta'lim sifati",i:"book"},{k:"o",l:"O'qituvchilar ishonchi",i:"people"},{k:"b",l:"Byudjet",i:"coin"},{k:"q",l:"Qamrov",i:"home"}],
w:{diq:1,his:1,mul:2,hal:2,str:3,bil:3},
tasks:[
{ty:"ch", tt:"Xalqaro baholash natijalari past", tg:["str","bil"],
 fr:{n:"Ta'lim sifatini baholash markazi", r:"hisobot", ic:"chart"},
 msg:"15 yoshli o'quvchilar o'rtasidagi xalqaro baholashda matematika va o'qish savodxonligi bo'yicha natijalarimiz o'rtachadan ancha past chiqdi. Matbuot izoh kutmoqda. Qanday chora ko'rasiz?",
 ops:[
  {l:"Barcha fanlar bo'yicha dars soatlarini haftasiga 4 soatga ko'paytirish", o:{t:"m", m:{s:2,b:-10,o:-6}, pay:0, txt:"O'quvchilar charchadi, o'qituvchilarga yuk oshdi. Natija deyarli o'zgarmadi: muammo soatlarda emas, dars sifatida ekan."}},
  {l:"O'qituvchilar malakasini oshirish va boshlang'ich sinflarda o'qish va matematikaga e'tiborni kuchaytirish", o:{t:"g", m:{s:12,o:6,b:-5}, pay:6, txt:"Dastur 2 yilga mo'ljallandi. Birinchi yildayoq boshlang'ich sinflarda o'qish tezligi sezilarli o'sdi."}},
  {l:"Natijalarni e'lon qilmaslik va keyingi baholashdan chiqish", o:{t:"b", m:{s:-6,o:-4}, pay:-5, txt:"Natijalar yashirildi.", later:{n:2,h:"Yashirilgan hisobot matbuotga chiqdi",txt:"Jurnalistlar natijalarni xalqaro tashkilot saytidan topdi. Vazirlikning ochiqligi keskin tanqid qilindi.", m:{o:-8,s:-4}, pay:-10}}},
  {l:"Milliy imtihonlarni osonlashtirib, yuqori ko'rsatkich ko'rsatish", o:{t:"b", m:{s:-12,o:-4}, pay:-5, txt:"Raqamlar yaxshilandi, bilim esa yo'q. Oliy ta'lim muassasalari birinchi kurs talabalarining tayyorgarligidan shikoyat qila boshladi."}}
 ],
 les:"Ta'lim sifatining eng kuchli omili o'qituvchi va dars sifati. Natijani yashirish yoki testni osonlashtirish muammoni yo'qotmaydi.",
 hint:"Qaysi yo'l bolalar bilimini haqiqatan oshiradi?"},
{ty:"al", tt:"MTT qamrovi uchun 500 mlrd so'm", tg:["str","his"],
 fr:{n:"Gulnora Saidova", r:"maktabgacha ta'lim departamenti", f:1},
 msg:"3–6 yoshli bolalarning bir qismi hali bog'chaga qamrab olinmagan, ayniqsa qishloqlarda. 500 mlrd so'mni qanday taqsimlaysiz?",
 tot:500, u:"mlrd so'm",
 it:[["Davlat-xususiy sheriklikdagi MTTlarga subsidiya","Tez ochiladi, bir o'rin arzonroq",30],["Oilaviy va mahalla MTT guruhlari","Eng arzon va tez, qishloqqa mos",25],["Yangi davlat MTT binolari","Qimmat va sekin, lekin uzoq muddatli",25],["Qishloq MTTlarini ta'mirlash","Isitish va sanitariya eskirgan",20],["Vazirlik binosi ta'miri","Ofis sharoiti",0]],
 tiers:{
  g:{m:{q:12,b:-2,s:4}, pay:8, txt:"Bir yilda qo'shimcha o'n minglab bola bog'chaga bordi. Qishloqda oilaviy guruhlar tez ochildi, onalarning ishga chiqishi ham osonlashdi."},
  m:{m:{q:4,b:-4}, pay:0, txt:"Qamrov biroz oshdi, lekin mablag'ning bir qismi sekin loyihalarga qotib qoldi."},
  b:{m:{q:-4,b:-8,o:-4}, pay:-10, txt:"Natija sezilmadi: mablag' sekin yoki keraksiz xarajatlarga ketdi."}},
 les:"Qamrovni tez oshirish uchun arzon va tez ochiladigan shakllar (DXSh, oilaviy guruhlar) uzoq muddatli qurilish bilan birga ishlatiladi.",
 hint:"Bir so'mga eng ko'p bola qayerda qamrab olinadi?"},
{ty:"doc", tt:"Yangi darslik nashri", tg:["diq","bil"],
 fr:{n:"Rustam Nazarov", r:"«Kitob Nashr» MChJ direktori"},
 msg:"5-sinf matematika darsligi tayyor. Sentabrga ulgurishi uchun bugun nashrga ruxsat berishingiz kerak.",
 docs:[
  {t:"Nashr shartnomasi", no:"№ 88-D", f:[["Darslik","Matematika, 5-sinf"],["Tiraj","600 000 nusxa"],["Bir nusxa narxi","48 000 so'm",1,"O'xshash darsliklar 22–25 ming so'm atrofida. Narx ikki baravar yuqori: 600 ming nusxada farq 14 mlrd so'mdan oshadi."],["Topshirish muddati","15-avgust"]]},
  {t:"Ekspertiza xulosasi", no:"Ta'lim markazi", f:[["Aniqlangan xatolar","45 ta",1,"45 ta xato topilgan va «tuzatilmagan» deyilgan. Xatoli darslik millionlab bolaga noto'g'ri bilim beradi."],["Holati","Tuzatilmagan"],["Xulosa","Qayta ishlashga tavsiya etiladi"]]}
 ],
 acts:[["ok","Nashrga ruxsat berish"],["back","Xatolarni tuzatish va narxni qayta ko'rishga qaytarish"],["no","Shartnomani bekor qilish"]],
 out:{
  ok:{t:"b", m:{b:-10,s:-6}, pay:-5, txt:"Darslik nashrga ketdi.", later:{n:1,h:"Darslikdagi xatolar ijtimoiy tarmoqlarda tarqaldi",txt:"Ota-onalar darslikdagi noto'g'ri yechimlarni suratga olib tarqatdi. Darsliklar qaytarib olinib, qayta chop etildi: byudjet ikki marta to'ladi.", m:{s:-8,o:-6,b:-8}, pay:-10}},
  back:{t:"g", m:{s:8,b:6}, pay:6, txt:"Nashriyot xatolarni 3 haftada tuzatdi, narx bozor darajasiga tushirildi. Darslik sentabrga ulgurdi."},
  no:{t:"m", m:{s:-4,q:-4}, pay:0, txt:"Shartnoma bekor qilindi, lekin yangi nashriyot topishga vaqt yetmadi: o'quvchilar sentabrda eski darslik bilan o'qidi."}
 },
 les:"Darslikni imzolashdan oldin ekspertiza xulosasi va narxni bozor bilan solishtirish shart. Muddat bosimi xatoli qarorga sabab bo'lmasligi kerak.",
 hint:"Ekspertiza xulosasi nima deydi va narx boshqa darsliklarga nisbatan qanday?"},
{ty:"ch", tt:"O'qituvchilarni xatlovga jalb qilish", tg:["hal","mul"],
 fr:{n:"Viloyat hokimligi", r:"rasmiy xat", ic:"news"},
 msg:"Viloyatda uy xo'jaliklari xatlovi o'tkazilmoqda. Hokimlik 2 hafta davomida 3 000 o'qituvchini dars vaqtida xatlovga jalb qilishni so'ramoqda: «Odam yo'q, boshqa iloj yo'q».",
 ops:[
  {l:"Rozi bo'laman: davlat ishi muhim", o:{t:"b", m:{s:-10,o:-12}, pay:-5, txt:"Ikki hafta davomida yuzlab sinflarda dars o'tilmadi.", later:{n:1,h:"Ota-onalar: «Farzandlarimiz 2 hafta darssiz qoldi»",txt:"Shikoyatlar ko'paydi. Prokuratura o'qituvchilarni o'z vazifasiga aloqasi yo'q ishga jalb qilish holatini o'rganmoqda.", m:{o:-6,s:-4}, pay:-10}}},
  {l:"Rad etaman: o'qituvchilarni kasbiga aloqasi yo'q ishga jalb qilish taqiqlangan. Hokimlikka haq evaziga talabalarni jalb qilishni taklif qilaman", o:{t:"g", m:{o:12,s:6}, pay:6, txt:"Hokimlik pedagogika universiteti talabalarini haq evaziga jalb qildi. Darslar to'xtamadi, o'qituvchilar vazirlikka ishonchini bildirdi."}},
  {l:"Faqat dam olish kunlari, ixtiyoriy asosda", o:{t:"m", m:{o:-4}, pay:0, txt:"«Ixtiyoriy» so'zi amalda majburiyga aylandi: ko'p o'qituvchi dam ololmay qoldi."}}
 ],
 les:"O'qituvchilarni kasbiy vazifasiga aloqasi yo'q ishlarga (xatlov, obodonlashtirish va boshqalar) jalb qilish qonunchilikda taqiqlangan. Vazir o'qituvchining vaqtini himoya qiladi.",
 hint:"O'qituvchining asosiy vazifasi nima va uni kim himoya qilishi kerak?"},
{ty:"rk", tt:"Qaysi maktab birinchi ta'mirlanadi?", tg:["str","diq"],
 fr:{n:"Akmal To'rayev", r:"kapital qurilish bo'limi"},
 msg:"Bu yil mablag' 5 ta maktabni navbat bilan ta'mirlashga yetadi. Ro'yxatni eng muhimidan boshlab tartiblang.",
 its:[["№ 12 maktab","Tom konstruksiyasida yoriq, qulash xavfi bor. 1 200 o'quvchi","Hayot xavfi doim birinchi."],["№ 7 maktab","Isitish tizimi ishlamaydi, qishda darslar to'xtaydi. 900 o'quvchi","Isitishsiz qishda o'qish imkonsiz: sog'liq va dars to'xtaydi."],["№ 31 maktab","Hojatxonalar hovlida, suv yo'q. 650 o'quvchi","Sanitariya sog'liq va bolalar qadr-qimmati masalasi."],["№ 3 maktab","Sport zali eskirgan, pol shikastlangan. 800 o'quvchi","Muhim, lekin darslar davom etadi."],["№ 19 maktab","Fasad bo'yog'i ko'chgan. 1 100 o'quvchi","Ko'rinish masalasi, xavf yo'q."]],
 tiers:{
  g:{m:{s:6,o:4,q:4}, pay:6, txt:"Tartib to'g'ri: avval xavf, keyin isitish va sanitariya. Qish xavfsiz o'tdi."},
  m:{m:{s:2}, pay:0, txt:"Tartib qisman to'g'ri, lekin ba'zi og'ir muammolar navbatda kutib qoldi."},
  b:{m:{s:-8,o:-6}, pay:-10, txt:"Xavfli maktablar navbat oxirida qoldi.", later:{n:1,h:"№ 12 maktabda shiftning bir qismi qulab tushdi",txt:"Baxtga, voqea dam olish kuni sodir bo'ldi. Ammo savol bitta: nega xavfli maktab navbatning oxirida edi?", m:{s:-6,o:-6}, pay:-10}}},
 les:"Ustuvorlik: avval hayot xavfi, keyin o'qishni to'xtatadigan muammolar (issiqlik, suv), keyin qulaylik va tashqi ko'rinish.",
 hint:"Har bir muammo bolalar hayoti va darsga qanchalik ta'sir qiladi?"}
],
course:{t:"Ta'lim siyosati asoslari", les:[
 ["Sifatning asosiy omili","Tadqiqotlar maktab ichidagi eng kuchli omil o'qituvchi ekanini ko'rsatadi. Malaka oshirish va boshlang'ich sinflarga e'tibor eng katta samara beradi."],
 ["O'qituvchi vaqti himoyada","Pedagoglarni kasbiga aloqasi yo'q ishlarga jalb qilish taqiqlangan. Vazir bu qoidani amalda himoya qiladi."],
 ["Ta'mir ustuvorligi","Avval hayot xavfi, keyin issiqlik va sanitariya, eng oxirida ko'rinish. Bir so'mga eng ko'p bola qamrab olinadigan yechimni tanlang."]],
 q:[["Ta'lim sifatiga eng kuchli ta'sir qiluvchi omil?",["Dars soatlari soni","O'qituvchi sifati","Bino rangi","Imtihon qiyinligi"],1],
    ["Hokimlik o'qituvchilarni dars vaqtida xatlovga so'rasa?",["Rozi bo'laman","Rad etib, boshqa yechim taklif qilaman","Faqat yosh o'qituvchilarni beraman","Javob bermayman"],1],
    ["Qaysi maktab birinchi ta'mirlanadi?",["Fasadi ko'chgan","Sport zali eski","Tomida qulash xavfi bor","Bo'yog'i oqargan"],2]]}
});
