PROFS.push({
id:"oqituvchi", n:"O'qituvchi", c:"#c2185b",
av:{sk:"#e3b590",hair:"long",hc:"#4a2c1d",out:"#6d2a4a",acc:"glasses",ac:"#2b2b2b",f:1},
d:"5 kunlik ish haftasi: 3D maktabda jonli dars, doskada yozish, qatorlar orasida yurish, zilzila mashqi, ota-onalar majlisi. Kechqurun oila.",
job:"Siz matematika o'qituvchisi va 9-«B» sinf rahbarisiz. Darsni olib borasiz, bolalarni eshitasiz, ota-onalar va rahbariyat bilan gaplashasiz.",
news:"Maktab xabarlari",
sal:0, salT:"Umumta'lim maktabi", lad:["Birinchi toifali o'qituvchi","Oliy toifali o'qituvchi","Direktor o'rinbosari"],
ms:[{k:"n",l:"O'quvchilar natijasi",i:"chart"},{k:"o",l:"Ota-onalar ishonchi",i:"people"},{k:"m",l:"Ma'muriyat bahosi",i:"star"},{k:"e",l:"Energiya",i:"bolt"}],
w:{diq:2,his:1,mul:3,hal:2,str:1,bil:2},
note:"Bu o'yin. Maktab, ismlar va voqealar to'qima.",
tasks:[]
});

PROFS.push({
id:"shifokor", n:"Shifokor", c:"#d23f3f",
av:{sk:"#d9a27f",hair:"scarf",hc:"#8fbcd4",out:"#f3f6f8",acc:"steth",ac:"#4a5560",f:1},
d:"5 kunlik ish haftasi: 3D poliklinikada bemorni so'rash, ko'rish, bosim va EKG o'lchash, uyga chaqiruv, yurak massaji. Kechqurun oila.",
job:"Siz Toshkentdagi oilaviy poliklinikada shifokorsiz. Navbatdan eng og'irini tanlaysiz, so'raysiz, asbob bilan tekshirasiz va qaror qilasiz.",
news:"Poliklinika xabarlari",
sal:0, salT:"Oilaviy poliklinika", lad:["Oilaviy shifokor","Bo'lim mudiri","Bosh shifokor"],
ms:[{k:"s",l:"Bemorlar salomatligi",i:"heart"},{k:"i",l:"Bemorlar ishonchi",i:"people"},{k:"p",l:"Qoidalar",i:"shield"},{k:"e",l:"Quvvat",i:"bolt"}],
w:{diq:3,his:1,mul:3,hal:2,str:1,bil:3},
note:"Bu o'yin. Undagi holatlar tibbiy maslahat emas.",
tasks:[]
});

PROFS.push({
id:"chegarachi", n:"Chegarachi", c:"#55762a",
av:{sk:"#c98f68",hair:"cap",hc:"#1d1a17",out:"#4e6a2a",acc:"badge",ac:"#e2b33c"},
d:"5 yillik karyera: har yili yangi punkt, 3D kabina, pasport va bazani tekshirish.",
job:"Siz xalqaro aeroportdagi chegara nazorati inspektorisiz. Navbat uzun, vaqt kam. Har bir yo'lovchining hujjatini kun qoidalariga solishtiring: xatoni o'tkazib yuborish ham, halol yo'lovchini behuda to'xtatish ham qimmatga tushadi.",
news:"Chegara xizmati axborot byulleteni",
sal:7500000, lad:["Inspektor","Katta inspektor","Smena boshlig'i"],
ms:[{k:"x",l:"Xavfsizlik",i:"shield"},{k:"o",l:"Navbat oqimi",i:"flow"},{k:"q",l:"Qonuniylik",i:"scale"},{k:"r",l:"Yo'lovchilar fikri",i:"star"}],
w:{diq:3,his:1,mul:1,hal:3,str:1,bil:1},
rules:["Bugun: 15-dekabr, 2026-yil.","Pasport amal qilish muddati tugamagan bo'lishi kerak.","Pasport, chipta va deklaratsiyadagi ism va sana bir xil bo'lishi kerak.","18 yoshga to'lmagan yo'lovchi ota-onasiz chiqsa, ota-onaning notarial ruxsatnomasi kerak.","10 000 AQSh dollaridan ortiq naqd pul deklaratsiyada to'liq ko'rsatilishi kerak.","Qidiruvdagi shaxs: KARIMOV BAHROM, 02.03.1985."],
tasks:[
{ty:"doc", tt:"Yolg'iz uchayotgan qiz", tg:["diq","hal"], tm:75,
 fr:{n:"Aziza Yusupova", r:"yo'lovchi, Istanbul reysi", f:1},
 msg:"Assalomu alaykum. Istanbulga ishlashga ketyapman, u yerda tanishlar kutib oladi. Iltimos, tezroq, reysga chiqish boshlanyapti.",
 docs:[{t:"Pasport", no:"FA 1234567", f:[["Familiyasi, ismi","YUSUPOVA AZIZA"],["Tug'ilgan sanasi","12.04.2009",1,"2009-yilda tug'ilgan: bugun u 17 yoshda, ya'ni voyaga yetmagan."],["Amal qilish muddati","20.06.2031"]]},{t:"Chipta", no:"Toshkent – Istanbul", f:[["Yo'lovchi","YUSUPOVA AZIZA"],["Reys","TK 371, 15.12.2026"]]},{t:"Qo'shimcha hujjatlar", no:"yo'lovchi taqdim etdi", f:[["Ota-ona ruxsatnomasi","Taqdim etilmagan",1,"Voyaga yetmagan yo'lovchi yolg'iz chiqyapti, lekin ota-onaning notarial ruxsatnomasi yo'q."],["Ish taklifi","«Tanish»dan, imzosiz",1,"Imzosiz ish taklifi va «tanishlar kutib oladi» degan gap odam savdosi xavfining belgilari."]]}],
 acts:[["ok","O'tkazish"],["back","To'xtatish va ota-onasi bilan bog'lanish"]],
 out:{
  ok:{t:"b", m:{x:-12,q:-10,o:4}, pay:-10, txt:"Yo'lovchi o'tkazildi.", later:{n:1,h:"Ota-onasi qizini qidirmoqda",txt:"Ota-ona qizlari ularning roziligisiz chet elga chiqib ketganini aytib murojaat qildi. Uni deyarli tanimagan «tanish» chaqirgan. Bu odam savdosi xavfi yuqori holat.", m:{x:-12,q:-8}, pay:-15}},
  back:{t:"g", m:{x:10,q:8,o:-3}, pay:6, txt:"Siz qizni to'xtatib, ota-onasi bilan bog'landingiz. Ular qizlarining ketayotganidan bexabar edi. Qiz ota-onasiga topshirildi, «tanish» haqidagi ma'lumot vakolatli organlarga berildi."}
 },
 timeout:{t:"b", m:{o:-10,r:-4}, pay:-5, txt:"Vaqt tugadi: yo'lovchi va navbat kutib qoldi, smena boshlig'i aralashishiga to'g'ri keldi."},
 les:"Voyaga yetmaganlar ota-onasiz chiqsa, ruxsatnoma tekshiriladi. «Tanishlar kutib oladi» va imzosiz ish taklifi odam savdosi xavfining belgilari.",
 hint:"Tug'ilgan sanadan yoshini hisoblang va kun qoidalariga qarang."},
{ty:"doc", tt:"Tanish familiya", tg:["diq"], tm:60,
 fr:{n:"Baxrom Karimov", r:"yo'lovchi, Dubay reysi"},
 msg:"Ish safariga ketyapman. Hujjatlarim to'liq, tezroq bo'lsa yaxshi.",
 docs:[{t:"Pasport", no:"FA 7654321", f:[["Familiyasi, ismi","KARIMOV BAXROM",1,"«BAXROM» va «BAHROM» bitta ismning ikki xil lotin yozuvi. Qidiruvdagi shaxs: KARIMOV BAHROM."],["Tug'ilgan sanasi","02.03.1985",1,"Tug'ilgan sana qidiruvdagi shaxsning sanasi bilan to'liq mos keladi."],["Amal qilish muddati","11.09.2029"]]},{t:"Chipta", no:"Toshkent – Dubay", f:[["Yo'lovchi","KARIMOV BAXROM"],["Reys","HY 401, 15.12.2026"]]}],
 acts:[["ok","O'tkazish"],["back","Qo'shimcha tekshiruvga yuborish"]],
 out:{
  ok:{t:"b", m:{x:-16,q:-10}, pay:-15, txt:"Yo'lovchi o'tkazildi.", later:{n:1,h:"Qidiruvdagi shaxs chet elga chiqib ketdi",txt:"U ismi boshqacha yozilgan pasport bilan chiqib ketgan. Smenaga ichki tekshiruv tayinlandi.", m:{x:-10,q:-6}, pay:-10}},
  back:{t:"g", m:{x:12,q:8,o:-2}, pay:8, txt:"Qo'shimcha tekshiruv tasdiqladi: bu qidiruvdagi shaxs. U vakolatli organlarga topshirildi."}
 },
 timeout:{t:"b", m:{o:-10,r:-4}, pay:-5, txt:"Vaqt tugadi, navbat cho'zildi."},
 les:"Ismlar lotin yozuvida turlicha yozilishi mumkin: Bahrom va Baxrom, Yusupov va Usupov. Shaxsni ism va tug'ilgan sana birgalikda aniqlaydi.",
 hint:"Qidiruv ro'yxatini qayta o'qing: faqat harflarga emas, sanaga ham qarang."},
{ty:"doc", tt:"Deklaratsiya va skaner", tg:["diq","his"], tm:60,
 fr:{n:"Sanjar Hamidov", r:"yo'lovchi, Seul reysi"},
 msg:"Deklaratsiyani to'ldirdim, hammasi yozilgan.",
 docs:[{t:"Bojxona deklaratsiyasi", no:"yo'lovchi", f:[["Familiyasi, ismi","HAMIDOV SANJAR"],["Naqd pul","8 000 AQSh dollari"],["Qimmatbaho buyumlar","yo'q"]]},{t:"Skaner natijasi", no:"qo'l yuki", f:[["Aniqlangan naqd pul","14 500 AQSh dollari",1,"Skaner 14 500 $ ko'rsatyapti, deklaratsiyada esa 8 000 $. 6 500 $ ko'rsatilmagan va umumiy summa 10 000 $ dan oshgan."],["Boshqa buyumlar","shaxsiy kiyim-kechak"]]}],
 acts:[["ok","O'tkazish"],["back","Bayonnoma tuzib, bojxonaga topshirish"],["no","Pulni o'zim musodara qilaman"]],
 out:{
  ok:{t:"b", m:{q:-12,x:-6}, pay:-10, txt:"Yo'lovchi o'tkazildi, nomuvofiqlik qayd etilmadi. Ertasi kuni videokuzatuv tahlilida bu holat aniqlandi."},
  back:{t:"g", m:{q:10,x:4}, pay:6, txt:"Bayonnoma tuzildi, holat bojxona organiga topshirildi. Keyingi qaror vakolatli organ tomonidan qonun asosida qabul qilinadi."},
  no:{t:"b", m:{q:-14,r:-6}, pay:-10, txt:"Musodara qilish bo'yicha qaror sizning vakolatingizda emas. Yo'lovchi shikoyat qildi, xatti-harakatingiz tekshirilmoqda."}
 },
 timeout:{t:"b", m:{o:-10,r:-4}, pay:-5, txt:"Vaqt tugadi, navbat cho'zildi."},
 les:"Deklaratsiya skaner natijasi bilan solishtiriladi. Nomuvofiqlik topilsa, inspektor bayonnoma tuzadi, chorani esa vakolatli organ belgilaydi.",
 hint:"Deklaratsiyadagi summani skaner natijasi bilan solishtiring."},
{ty:"ch", tt:"«Shoshilyapman, mana...»", tg:["hal"], eth:1,
 fr:{n:"Yo'lovchi", r:"Moskva reysi"},
 msg:"Hujjatlari to'liq va to'g'ri. Lekin u pasport ichiga 100 dollar qo'yib uzatdi: «Uka, shoshilyapman, tezroq qo'yib yuboring.»",
 ops:[
  {l:"Pulni olaman, baribir hujjatlari to'g'ri", o:{t:"b", m:{q:-16,r:-4}, pay:0, txt:"Pul olindi.", later:{n:1,h:"Chegara punktida pora olish holati aniqlandi",txt:"Videokuzatuv tahlili inspektor yo'lovchidan pul olganini ko'rsatdi. Inspektorga nisbatan ish qo'zg'atildi.", m:{q:-20,r:-10}, pay:-40}}},
  {l:"Pulni qaytaraman va odatdagi tartibda tekshiraman", o:{t:"g", m:{q:6,r:4}, pay:3, txt:"Siz pulni qaytarib, tekshiruvni odatdagidek o'tkazdingiz. Yo'lovchi reysga ulgurdi."}},
  {l:"Pulni qaytaraman, tekshiraman va holatni raport bilan qayd etaman", o:{t:"g", m:{q:10,x:2,r:4}, pay:6, txt:"Raport smena boshlig'iga topshirildi. Videokuzatuv yozuvi bilan birga u halol xizmat namunasi sifatida qayd etildi."}}
 ],
 les:"Hujjat to'g'ri bo'lsa ham, pul olish pora hisoblanadi. Taklifni rad etish va qayd etish inspektorni ham, tizimni ham himoya qiladi.",
 hint:"Hujjatning to'g'riligi pulni olishga asos bo'ladimi?"},
{ty:"doc", tt:"To'rt kishilik oila", tg:["diq","mul"], tm:60,
 fr:{n:"Nazarovlar oilasi", r:"Antaliya reysi", ic:"people"},
 msg:"Ota-ona va ikki farzand ta'tilga ketyapti. Bolalar charchagan, reys 25 daqiqadan keyin.",
 docs:[{t:"Pasportlar", no:"4 ta", f:[["Ota","NAZAROV ULUG'BEK, 1986, muddati 2030"],["Ona","NAZAROVA MADINA, 1989, muddati 2032"],["O'g'li","NAZAROV SAMIR, 2014, muddati 2028"],["Qizi","NAZAROVA LAYLO, 2017, muddati 2029"]]},{t:"Chiptalar", no:"Toshkent – Antaliya", f:[["Yo'lovchilar","4 nafar, ismlar pasport bilan mos"],["Reys","TK 365, 15.12.2026"]]},{t:"Deklaratsiya", no:"oila", f:[["Naqd pul","2 400 AQSh dollari"],["Skaner","2 400 AQSh dollari"]]}],
 acts:[["ok","O'tkazish"],["back","Qo'shimcha tekshiruvga yuborish"]],
 out:{
  ok:{t:"g", m:{o:8,r:6}, pay:5, txt:"Hamma hujjat to'g'ri edi: bolalar ota-onasi bilan, muddatlar o'tmagan, summa mos. Oila tez o'tib, reysga ulgurdi."},
  back:{t:"b", m:{o:-10,r:-10}, pay:-5, txt:"Qo'shimcha tekshiruv hech narsa topmadi. Oila reysga zo'rg'a ulgurdi va shikoyat qoldirdi. Asossiz to'xtatish ham xato."}
 },
 timeout:{t:"b", m:{o:-10,r:-6}, pay:-5, txt:"Vaqt tugadi, oila reysga kechikish arafasida qoldi."},
 les:"Yaxshi inspektor xatoni topadi, lekin halol yo'lovchini asossiz ushlab turmaydi. Ikkala xato ham qimmatga tushadi.",
 hint:"Hamma qoidani tekshiring: buzilish bo'lmasa, to'xtatishga asos yo'q."}
],
course:{t:"Chegara nazorati amaliyoti", les:[
 ["Ismlar va sanalar","Lotin yozuvida bitta ism turlicha yozilishi mumkin: Bahrom va Baxrom, Yusupov va Usupov. Shaxsni ism va tug'ilgan sana birgalikda aniqlaydi."],
 ["Voyaga yetmaganlar","Ota-onasiz chiqayotgan bola uchun ruxsatnoma tekshiriladi. «Tanish kutib oladi» va imzosiz ish taklifi xavf belgilari."],
 ["Deklaratsiya va skaner","Yozilgan va topilgan narsa solishtiriladi. Inspektor qayd etadi, chorani vakolatli organ belgilaydi."]],
 q:[["Qidiruvda: BAHROM, 02.03.1985. Pasportda: BAXROM, 02.03.1985.",["Boshqa odam, o'tkazaman","Qo'shimcha tekshiruvga yuboraman","Pasportni olib qolaman","Jarima solaman"],1],
    ["2010-yilda tug'ilgan yo'lovchi 2026-yilda yolg'iz uchmoqda. Nima kerak?",["Hech narsa","Ota-ona ruxsatnomasi","Faqat chipta","Talaba guvohnomasi"],1],
    ["Hujjatlari to'g'ri yo'lovchini «har ehtimolga qarshi» ushlab turish...",["To'g'ri, xavfsizlik birinchi","Asossiz va xato","Majburiy","Mukofotlanadi"],1]]}
});
