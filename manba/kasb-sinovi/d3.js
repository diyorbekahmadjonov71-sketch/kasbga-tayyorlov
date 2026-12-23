PROFS.push({
id:"soliq", n:"Soliq inspektori", c:"#6a4ca0",
av:{sk:"#d8a57f",hair:"short",hc:"#141414",out:"#2f2a45",acc:"tie+folder",ac:"#6a4ca0"},
d:"5 kunlik ish haftasi: 3D inspeksiya, do'konda kassa va ichimliklar kodini tekshirish, mebel sexida ishchi va taxtalarni sanash. Kechqurun oila.",
job:"Siz tuman davlat soliq inspeksiyasining inspektorisiz. Halol tadbirkorga yordam berish ham, soliqdan qochuvchini topish ham sizning ishingiz.",
news:"Soliq xizmati yangiliklari",
sal:0, salT:"Davlat soliq inspeksiyasi", lad:["Inspektor","Bosh inspektor","Bo'lim boshlig'i"],
ms:[{k:"s",l:"Qonun",i:"scale"},{k:"i",l:"Ishonch",i:"people"},{k:"b",l:"Byudjet",i:"coin"},{k:"e",l:"Energiya",i:"bolt"}],
w:{diq:3,his:3,mul:2,hal:3,str:1,bil:1},
note:"Bu o'yin. Odamlar, firmalar va voqealar to'qima.",
tasks:[]
});

PROFS.push({
id:"bank", n:"Bank kredit mutaxassisi", c:"#1565c0",
av:{sk:"#e6b996",hair:"long",hc:"#1f1a17",out:"#1d3557",acc:"scarf",ac:"#4fa3e0",f:1},
d:"5 kunlik ish haftasi: 3D bank filiali, guvohnoma va daromadni tekshirish, do'kon va mebel sexiga chiqish, kredit qo'mitasi. Kechqurun oila.",
job:"Siz bank filialining kredit mutaxassisisiz. Yaxshi kredit oilaga va biznesga yo'l ochadi, yomoni esa odamni qarzga botiradi. Qaysi biri ekanini siz ajratasiz.",
news:"Bank ichki byulleteni",
sal:0, salT:"Bank filiali", lad:["Kredit mutaxassisi","Bosh mutaxassis","Kredit bo'limi boshlig'i"],
ms:[{k:"p",l:"Portfel",i:"shield"},{k:"i",l:"Ishonch",i:"people"},{k:"d",l:"Daromad",i:"coin"},{k:"e",l:"Energiya",i:"bolt"}],
w:{diq:3,his:3,mul:3,hal:3,str:1,bil:1},
note:"Bu o'yin. Bank, odamlar va voqealar to'qima.",
tasks:[]
});

PROFS.push({
id:"tadbirkor", n:"Tadbirkor", c:"#b5602a",
av:{sk:"#cf966c",hair:"curly",hc:"#2b1d16",out:"#f1ede6",acc:"apron",ac:"#b5602a"},
d:"O'z biznesini boshlaydi: kafe ochadi, jamoa yig'adi, mijoz topadi.",
job:"Siz birinchi kafengizni ochyapsiz. Qo'lingizda 300 mln so'm jamg'arma va bitta g'oya bor: oilaviy milliy taomlar kafesi. Har bir qaror kassangizdagi pulga ta'sir qiladi.",
news:"«Biznes dunyosi» kanali",
sal:10000000, salL:"Oylik foyda", lad:["Kichik kafe egasi","Ikki filialli kafe egasi","Restoranlar tarmog'i asoschisi"],
ms:[{k:"k",l:"Kassa",i:"coin"},{k:"m",l:"Mijozlar",i:"people"},{k:"j",l:"Jamoa",i:"star"},{k:"q",l:"Qonuniylik",i:"scale"}],
w:{diq:1,his:2,mul:3,hal:1,str:3,bil:1},
tasks:[
{ty:"ch", tt:"Kafeni qayerda ochish kerak?", tg:["str","his"],
 fr:{n:"Rieltor", r:"3 ta joy taklif qildi", ic:"home"},
 msg:"Uchta bo'sh joy bor. Mahallalar xizmatlari xatlovidagi ma'lumotlarni ham ko'rib chiqing: qayerda talab bor, qayerda raqobat kuchli?",
 ctx:[["Markaziy ko'cha","ijara 25 mln, atrofda 6 ta kafe"],["Yangi turar-joy massivi","ijara 9 mln, 12 ming aholi, kafe yo'q"],["Universitet yoni","ijara 14 mln, yozda 3 oy bo'sh"]],
 ops:[
  {l:"Markaziy ko'cha: odam ko'p", o:{t:"m", m:{k:-12,m:6}, pay:-10, txt:"Odam ko'p, lekin raqobat kuchli va ijara qimmat. Birinchi oylarda foyda ijaraga zo'rg'a yetdi."}},
  {l:"Yangi turar-joy massivi: talab bor, raqobat yo'q", o:{t:"g", m:{k:8,m:10}, pay:10, txt:"To'g'ri tanlov: atrofda 12 ming aholi bor, lekin birorta umumiy ovqatlanish shoxobchasi yo'q edi. Ikkinchi oydan kafe to'la, oilalar doimiy mijozga aylandi."}},
  {l:"Universitet yoni: talabalar ko'p", o:{t:"m", m:{k:-4,m:4}, pay:0, txt:"O'quv yilida yaxshi, lekin yozgi 3 oyda kafe deyarli bo'sh qoldi."}}
 ],
 les:"Joy tanlashda uch narsaga qarang: talab (aholi), raqobat (atrofdagi o'xshash joylar) va xarajat (ijara). Xizmat yetishmaydigan hudud biznes uchun imkoniyat.",
 hint:"Qayerda odamlar bor-u, kafe yo'q?"},
{ty:"ca", tt:"Zararsizlik nuqtasi", tg:["his"],
 fr:{n:"Buxgalter", r:"moliyaviy reja"},
 msg:"Kafe oyiga qancha tushlik sotsa, zararga ishlamaydi? Hisoblang.",
 data:[["Ijara","9 mln so'm/oy"],["Xodimlar maoshi","18 mln so'm/oy"],["Kommunal to'lovlar","3 mln so'm/oy"],["Bir tushlik narxi","45 000 so'm"],["Bir tushlik tannarxi (mahsulot)","27 000 so'm"]],
 q:"Oyiga kamida nechta tushlik sotish kerak?", u:"ta", ans:1667, tol:5,
 sol:"Doimiy xarajat: 9 + 18 + 3 = 30 mln so'm. Bir tushlikdan qoladigan foyda: 45 000 − 27 000 = 18 000 so'm. 30 000 000 ÷ 18 000 ≈ 1 667 ta tushlik, ya'ni kuniga taxminan 56 ta.",
 g:{m:{k:6,j:2}, pay:5, txt:"To'g'ri: oyiga taxminan 1 667 ta, kuniga 56 ta tushlik. Siz bu maqsadni jamoaga e'lon qildingiz va kunlik savdoni kuzata boshladingiz."},
 b:{m:{k:-8}, pay:-5, txt:"Hisob xato chiqdi: reja noto'g'ri tuzildi va ikkinchi oyda kassa bo'shab qoldi."},
 les:"Zararsizlik nuqtasi = doimiy xarajatlar ÷ (narx − o'zgaruvchan xarajat). Bu raqamni bilmagan tadbirkor ko'r-ko'rona ishlaydi.",
 hint:"Avval barcha doimiy xarajatlarni qo'shing, keyin bitta tushlikdan qoladigan foydaga bo'ling."},
{ty:"doc", tt:"Go'sht yetkazib beruvchi", tg:["diq","hal"],
 fr:{n:"«Arzon Go'sht» MChJ", r:"yetkazib beruvchi", ic:"brief"},
 msg:"Bozordan 15% arzon go'sht beramiz! Faqat to'lov oldindan bo'lsin, shartnoma tayyor.",
 docs:[{t:"Yetkazib berish shartnomasi", no:"№ 7", f:[["Mahsulot","Mol go'shti, 1-nav"],["Narxi","92 000 so'm/kg (bozorda 108 000)"],["To'lov sharti","100% oldindan, qaytarilmaydi",1,"Pulni to'liq oldindan, qaytarish shartisiz to'lash katta xavf. Mahsulot sifatsiz chiqsa, pulni qaytara olmaysiz."],["Yetkazish","Haftada 2 marta"]]},{t:"Veterinariya sertifikati", no:"partiya", f:[["Sertifikat raqami","VS-2291"],["Amal qilish muddati","Tugagan (10.11.2026)",1,"Veterinariya sertifikati muddati o'tgan. Bunday go'sht bilan ishlash sanitariya talablarini buzadi va mijozlar sog'lig'iga xavf soladi."],["So'yish joyi","Ko'rsatilmagan",1,"Go'shtning kelib chiqishi noma'lum."]]}],
 acts:[["ok","Shartnomani imzolash"],["back","Narxni yanada tushirishga harakat qilish"],["no","Rad etib, boshqa yetkazib beruvchi qidirish"]],
 out:{
  ok:{t:"b", m:{k:6,q:-10}, pay:5, txt:"Arzon go'sht keldi, foyda oshdi.", later:{n:1,h:"Kafeda ovqatdan zaharlanish holati",txt:"Uch mijoz ovqatdan zaharlanib, shifokorga murojaat qildi. Sanitariya tekshiruvi kafeni 2 haftaga yopdi va jarima soldi.", m:{m:-18,k:-14,q:-10}, pay:-30}},
  back:{t:"b", m:{q:-6}, pay:0, txt:"Narx yanada tushdi, lekin muammo narxda emas edi: sertifikat muddati o'tgan va go'shtning kelib chiqishi noma'lum."},
  no:{t:"g", m:{q:8,m:4,k:-2}, pay:0, txt:"Siz sertifikati joyida yetkazib beruvchini topdingiz: biroz qimmatroq, lekin xavfsiz. Mijozlar ovqat sifatini maqtadi."}
 },
 les:"Oziq-ovqat biznesida arzonlik xavfsizlikdan muhim emas. Sertifikat, mahsulotning kelib chiqishi va to'lov shartini doim tekshiring.",
 hint:"Sertifikat muddati va to'lov shartlariga qarang."},
{ty:"ch", tt:"«Tekshiruvchi» keldi", tg:["hal","bil"], eth:1,
 fr:{n:"Noma'lum shaxs", r:"o'zini nazorat organi xodimi deb tanishtirdi"},
 msg:"Kafengizda 10 ta qoidabuzarlik topdim. Rasmiylashtirsam, kafe yopiladi. Lekin «kelishib» olsak, 5 million so'mga hammasi unutiladi. Tekshiruv buyrug'imi? Keyin olib kelaman.",
 ops:[
  {l:"Pulni beraman, kafe yopilmasin", o:{t:"b", m:{k:-8,q:-10}, pay:-5, txt:"Pul berildi.", later:{n:1,h:"«Tekshiruvchi» yana keldi",txt:"Bir oydan keyin u yana keldi, bu safar 10 million so'm so'radi. Pora bergan tadbirkor doimiy nishonga aylanadi.", m:{k:-10,q:-6}, pay:-10}}},
  {l:"Tekshiruv buyrug'ini va uning rasmiy ro'yxatdan o'tganini so'rayman, shubha bo'lsa Biznes ombudsmanga murojaat qilaman", o:{t:"g", m:{q:10,k:2}, pay:3, txt:"«Tekshiruvchi» hujjat ko'rsata olmadi va ketib qoldi. Murojaatingizdan keyin u firibgar ekani aniqlandi."}},
  {l:"Haydab chiqaraman va hech kimga aytmayman", o:{t:"m", m:{q:2}, pay:0, txt:"U ketdi, lekin boshqa tadbirkorlarga ham shu usul bilan bordi. Murojaat qilganingizda u ertaroq to'xtatilgan bo'lardi."}}
 ],
 les:"Tadbirkorlik subyektini tekshirish qonuniy asos va rasmiy buyruq bilan o'tkaziladi. Buyruqni so'rash sizning huquqingiz. Shubhali holatda Biznes ombudsmanga murojaat qiling.",
 hint:"Haqiqiy tekshiruvchida qanday hujjat bo'lishi kerak?"},
{ty:"al", tt:"Birinchi oy byudjeti: 40 mln so'm", tg:["str","his"],
 fr:{n:"O'zingiz", r:"reja", ic:"coin"},
 msg:"Ochilishdan keyingi birinchi oy uchun 40 mln so'm qo'shimcha mablag'ingiz bor. Qanday taqsimlaysiz?",
 tot:40, u:"mln so'm",
 it:[["Yaxshi oshpazga munosib maosh","Ovqat mazasi asosiy reklama",30],["Sanitariya va gigiyena jihozlari","Mijozlar sog'lig'i va tekshiruvlar",25],["Telegram va Instagram reklama","Massiv aholisiga xabar berish",25],["Interyer bezagi","Qulay muhit",20],["O'zingizga yangi avtomobil","Shaxsiy xarajat",0]],
 tiers:{
  g:{m:{m:10,j:6,k:4}, pay:10, txt:"Ovqat mazali, oshxona toza, odamlar kafe haqida bilishdi. Uchinchi oyda stollar band bo'lib qoldi."},
  m:{m:{m:3}, pay:0, txt:"Natija o'rtacha: biror muhim soha yetarli mablag' olmadi."},
  b:{m:{k:-12,m:-6,j:-6}, pay:-15, txt:"Mablag' asosiy narsalarga yetmadi: oshpaz ketib qoldi, mijozlar kamaydi."}},
 les:"Yangi biznesda pul avval mahsulot sifatiga, xavfsizlikka va mijozlarga xabar berishga sarflanadi. Shaxsiy xarajatlar foyda chiqqandan keyin.",
 hint:"Mijoz qaytib kelishi uchun nima eng muhim?"}
],
course:{t:"Tadbirkorlik asoslari", les:[
 ["Joy tanlash","Talab (aholi), raqobat (atrofdagi o'xshash joylar) va xarajat (ijara) solishtiriladi. Xizmat yetishmaydigan mahalla biznes uchun imkoniyat."],
 ["Zararsizlik nuqtasi","Doimiy xarajatlar ÷ (narx − o'zgaruvchan xarajat). Har kuni qancha sotish kerakligini biling."],
 ["Huquqlaringiz","Tekshiruv faqat rasmiy buyruq bilan o'tkaziladi. Shubhali talab bo'lsa, Biznes ombudsmanga murojaat qiling."]],
 q:[["Doimiy xarajat 20 mln, narx 50 ming, tannarx 30 ming. Oyiga nechta sotish kerak?",["400","1 000","667","2 000"],1],
    ["Kafe uchun qaysi joy eng yaxshi?",["Atrofida 6 ta kafe bor ko'cha","Aholisi ko'p, kafe yo'q massiv","Eng qimmat ijarali joy","Eng arzon, lekin odam yo'q joy"],1],
    ["«Tekshiruvchi» buyruqsiz pul so'radi.",["Beraman","Buyruqni so'rayman va ombudsmanga murojaat qilaman","Kafeni yopaman","Javob bermayman"],1]]}
});

PROFS.push({
id:"taksi", n:"Taksi haydovchisi", c:"#b7860b",
av:{sk:"#e0ac83",hair:"short",hc:"#2b211b",out:"#2f6f8f",acc:"",ac:"#f2c14e"},
d:"5 kunlik ish haftasi: Toshkent markazining haqiqiy ko'chalarida Chevrolet Cobalt bilan yo'lovchi va taom yetkazish, tarif, yoqilg'i va kamera jarimalari.",
job:"Siz Toshkentda taksi va yetkazib berish xizmatida ishlaysiz. Buyurtmalar telefonga keladi: yo'lovchini manzilga olib borasiz yoki taomni mijozga yetkazasiz. Yoqilg'ini o'zingiz quyasiz, jarimani ham o'zingiz to'laysiz.",
news:"Haydovchilar chati",
sal:0, salT:"Daromad safarlarga bog'liq", lad:["Haydovchi","Tajribali haydovchi","Taksopark rahbari"],
ms:[{k:"d",l:"Daromad",i:"coin"},{k:"x",l:"Xavfsizlik",i:"shield"},{k:"r",l:"Reyting",i:"star"},{k:"q",l:"Qonuniylik",i:"scale"}],
w:{diq:3,his:2,mul:2,hal:2,str:2,bil:1},
tasks:[]
});
PROFS.push({
id:"ypx", n:"YPX xodimi", c:"#1c3f7a",
av:{sk:"#e3b48e",hair:"cap",hc:"#16264a",out:"#16264a",acc:"",ac:"#c9f24a"},
d:"5 kunlik smena: Toshkent markazining haqiqiy ko'chalarida patrul, qochgan haydovchini quvish, YTH va chorrahani tartibga solish, haqiqiy jarimalar.",
job:"Siz Toshkentda yo'l-patrul xizmati inspektorisiz. Shaharni patrul qilasiz, qoidabuzarni to'xtatasiz, qochganning ortidan quvasiz, hodisa joyida odamlarga yordam berasiz.",
news:"Ratsiya",
sal:0, salT:"Xizmat maoshi", lad:["Inspektor","Katta inspektor","Vzvod komandiri"],
ms:[{k:"i",l:"Ishonch",i:"star"},{k:"x",l:"Xavfsizlik",i:"shield"},{k:"q",l:"Qonuniylik",i:"scale"},{k:"h",l:"Halollik",i:"coin"}],
w:{diq:3,his:2,mul:2,hal:3,str:3,bil:2},
tasks:[]
});
