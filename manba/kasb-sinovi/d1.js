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
id:"sudya", n:"Sudya", c:"#7d2a36",
av:{sk:"#dfb592",hair:"bun",hc:"#2b2019",out:"#20253a",acc:"brooch",ac:"#d8b24a",f:1},
d:"5 kunlik ish haftasi: 3D sud binosi va 22 ta ish. Avval sudya yordamchisi, keyin advokat, keyin sudya. Kechqurun oila.",
job:"Siz huquqshunossiz: birinchi kuni sudya yordamchisi, ikkinchi kuni advokat, uchinchi kundan sudya bo'lasiz. Ikki tomonni tinglaysiz, dalilni tekshirasiz va har qarorni qonun moddasi bilan asoslaysiz.",
news:"Sud xabarlari",
sal:0, salT:"Sud va advokatlik byurosi", lad:["Sudya yordamchisi","Advokat","Sudya"],
ms:[{k:"q",l:"Qonun",i:"book"},{k:"h",l:"Xolislik",i:"scale"},{k:"i",l:"Ishonch",i:"people"},{k:"m",l:"Muddat",i:"clock"}],
w:{diq:3,his:2,mul:3,hal:3,str:2,bil:3},
note:"Bu o'yin. Odamlar, firmalar va ishlar to'qima; qonun moddalari lex.uz dan olingan.",
tasks:[]
});

PROFS.push({
id:"talim", n:"Ta'lim vaziri", c:"#d9711c",
av:{sk:"#c99067",hair:"grey",hc:"#a3a8ad",out:"#3b3f46",acc:"tie+glasses",ac:"#d9711c"},
d:"5 kunlik ish haftasi: 3D vazirlik, qishloq maktabida haroratni o'lchash, bog'cha tekshiruvi, matbuot anjumani va Senat. Kechqurun oila.",
job:"Siz Ta'lim va ilm-fan vazirisiz. Bog'chadan universitetgacha millionlab bolaning bilimi va yuz minglab o'qituvchining ishi sizning qarorlaringizga bog'liq.",
news:"«Ma'rifat» gazetasi",
sal:0, salT:"Ta'lim va ilm-fan vazirligi", lad:["Vazir","Bosh vazir o'rinbosari","Bosh vazir"],
ms:[{k:"s",l:"Ta'lim",i:"book"},{k:"i",l:"Ishonch",i:"people"},{k:"b",l:"Byudjet",i:"coin"},{k:"e",l:"Energiya",i:"bolt"}],
w:{diq:1,his:1,mul:2,hal:2,str:3,bil:3},
note:"Bu o'yin. Odamlar, maktablar va voqealar to'qima.",
tasks:[]
});
