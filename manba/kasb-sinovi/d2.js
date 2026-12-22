PROFS.push({
id:"oqituvchi", n:"O'qituvchi", c:"#c2185b",
av:{sk:"#e3b590",hair:"long",hc:"#4a2c1d",out:"#6d2a4a",acc:"glasses",ac:"#2b2b2b",f:1},
d:"Maktabda matematika fanidan dars beradi va sinf rahbarligini olib boradi.",
job:"Siz Bog'iston tumanidagi 21-maktabda matematika o'qituvchisi va 9-«B» sinf rahbarisiz. 32 o'quvchi, ularning ota-onalari, ma'muriyat va hisobotlar sizning zimmangizda.",
news:"Maktabning Telegram kanali",
sal:6500000, lad:["Birinchi toifali o'qituvchi","Oliy toifali o'qituvchi","Direktor o'rinbosari"],
ms:[{k:"n",l:"O'quvchilar natijasi",i:"chart"},{k:"o",l:"Ota-onalar ishonchi",i:"people"},{k:"m",l:"Ma'muriyat bahosi",i:"star"},{k:"e",l:"Energiya",i:"bolt"}],
w:{diq:2,his:1,mul:3,hal:2,str:1,bil:2},
tasks:[
{ty:"ch", tt:"Darsda telefon o'ynaydigan o'quvchi", tg:["mul"],
 fr:{n:"Sardor, 9-«B»", r:"o'quvchi"},
 msg:"Sardor oxirgi oyda darsda doim telefonga qaraydi, uy vazifasini qilmaydi, baholari «5»dan «3»ga tushdi. Bugun yana darsda telefon o'ynayapti.",
 ops:[
  {l:"Telefonini olib qo'yib, sinf oldida tanbeh beraman", o:{t:"m", m:{n:1,o:-6,e:-2}, pay:0, txt:"Sardor uyaldi va jim bo'lib qoldi. Ertasi kuni darsga kelmadi. Muammoning sababi aniqlanmadi."}},
  {l:"Darsdan keyin u bilan alohida gaplashaman", o:{t:"g", m:{n:8,o:8,e:-6}, pay:5, txt:"Ma'lum bo'ldiki, Sardor kechalari akasining do'konida ishlab, uxlamas ekan. Siz ota-onasi bilan uchrashdingiz, kechki ish to'xtatildi, haftada 2 marta qo'shimcha dars belgiladingiz. Chorak oxirida bahosi yana «4»ga ko'tarildi."}},
  {l:"E'tibor bermayman: o'zi xohlamasa, majburlab bo'lmaydi", o:{t:"b", m:{n:-8,o:-4}, pay:-5, txt:"Sardorning baholari tushishda davom etdi.", later:{n:2,h:"Sardor chorakni «2» bilan yakunladi",txt:"Ota-onasi direktorga shikoyat qildi: «Nega sinf rahbari bizga oldinroq aytmadi?»", m:{o:-6,m:-6}, pay:-5}}}
 ],
 les:"O'quvchi xulqi ortida ko'pincha sabab bo'ladi: charchoq, oiladagi muammo, ish. Avval yakka suhbat va ota-ona bilan aloqa, keyin chora.",
 hint:"Baholari birdan tushgan bo'lsa, sababi nima bo'lishi mumkin?"},
{ty:"doc", tt:"Nazorat ishini tekshirish", tg:["diq","his"],
 fr:{n:"Kamola", r:"pedagogika universiteti amaliyotchi talabasi", f:1},
 msg:"Domla, Malika Tursunovaning nazorat ishini tekshirib, «5» qo'ydim. Jurnalga kiritaymi? Baholash mezoni: 4 ta to'g'ri javob «5», 3 ta «4», 2 ta «3», 1 ta va undan kam «2».",
 docs:[{t:"Nazorat ishi, 9-«B»", no:"Malika Tursunova", f:[["1-misol","3x + 5 = 20  →  x = 5"],["2-misol","2(x − 3) = 10  →  x = 8"],["3-misol","240 ning 15 foizi  =  32",1,"240 × 0,15 = 36. O'quvchi 32 deb yozgan: javob xato."],["4-misol","Uchburchakning ikki burchagi 50° va 60°, uchinchisi = 80°",1,"180° − 50° − 60° = 70°. Javob 80° emas, 70°."]]}],
 acts:[["b5","«5» qoldirish"],["b4","«4» qo'yish"],["b3","«3» qo'yish"]],
 out:{
  b5:{t:"b", m:{m:-8,n:-2}, pay:-5, txt:"«5» jurnalga kiritildi. Ertasi kuni Malikaning dugonasi xuddi shunday xatolar uchun «3» olganini aytib, sinfda janjal chiqdi. Direktor baholash adolatini tekshirdi."},
  b4:{t:"m", m:{m:-2}, pay:0, txt:"Siz bitta xatoni topdingiz, ikkinchisi e'tibordan chetda qoldi. Baho bir pog'ona yuqori chiqdi."},
  b3:{t:"g", m:{m:6,n:4,o:2}, pay:5, txt:"To'g'ri: 2 ta xato bor, demak baho «3». Siz Malika va amaliyotchi bilan xatolarni tahlil qildingiz. Keyingi ishida Malika «5» oldi."}
 },
 les:"Baholash mezonini oldindan e'lon qiling va har bir ishni o'zingiz tekshiring. Bir xil xato uchun bir xil baho adolat asosidir.",
 hint:"Har bir misolni o'zingiz yechib ko'ring, keyin to'g'ri javoblar sonini mezon bilan solishtiring."},
{ty:"ch", tt:"Ota-onaning «sovg'asi»", tg:["hal"], eth:1,
 fr:{n:"Ota-ona", r:"9-«B» sinf o'quvchisining onasi", f:1},
 msg:"Domla, bu kichkina sovg'a, yangi telefon. Qizim chorakda «4» olyapti, «5» qo'yib bera olmaysizmi? Grant uchun hammasi «5» bo'lishi kerak.",
 ops:[
  {l:"Sovg'ani olaman va «5» qo'yaman", o:{t:"b", m:{o:2,m:-6}, pay:0, txt:"Baho o'zgartirildi.", later:{n:1,h:"Sinfda «sotib olingan baho» haqida gap tarqaldi",txt:"Boshqa ota-onalar adolatsizlikdan shikoyat qildi. Direktor va Korrupsiyaga qarshi kurashish agentligi holatni o'rganmoqda.", m:{m:-14,o:-10}, pay:-20}}},
  {l:"Muloyim rad etaman va qiziga qo'shimcha dars taklif qilaman", o:{t:"g", m:{o:6,n:4,e:-4}, pay:5, txt:"Ona avval xafa bo'ldi, keyin rozi bo'ldi. Qizi haftada 2 marta qo'shimcha darsga qatnab, chorakni haqiqiy «5» bilan yakunladi."}},
  {l:"Rad etaman va bu holatni direktorga ma'lum qilaman", o:{t:"g", m:{m:8,o:2}, pay:5, txt:"Direktor sizning halolligingizni ota-onalar yig'ilishida namuna sifatida keltirdi."}}
 ],
 les:"Baho evaziga sovg'a qiymatidan qat'i nazar pora hisoblanadi. O'qituvchi bahoni faqat bilimga qarab qo'yadi.",
 hint:"Sovg'a qanday maqsadda berilyapti?"},
{ty:"al", tt:"Haftalik bo'sh vaqtingizni rejalang", tg:["str"],
 fr:{n:"Kundalik reja", r:"o'zingiz", ic:"clock"},
 msg:"Darslardan tashqari haftada 10 soat vaqtingiz bor. Hammasiga ulgurish imkonsiz. Vaqtni qanday taqsimlaysiz?",
 tot:10, u:"soat",
 it:[["Dars rejasi va materiallar tayyorlash","Sifatli dars asosi",30],["Ortda qolgan o'quvchilar bilan qo'shimcha dars","5 nafar o'quvchi ortda qolmoqda",25],["Dam olish va oila","Charchagan o'qituvchi yaxshi dars bera olmaydi",20],["Olimpiadaga tayyorlash","2 nafar iqtidorli o'quvchi",15],["Hisobot qog'ozlari","Ma'muriyat talab qiladi",10]],
 tiers:{
  g:{m:{n:8,e:6,m:2}, pay:5, txt:"Muvozanat topildi: darslar sifatli, ortda qolganlar yetib olmoqda, o'zingiz ham charchamadingiz."},
  m:{m:{n:2,e:-2}, pay:0, txt:"Reja ishladi, lekin biror narsa yetishmay qoldi."},
  b:{m:{e:-14,n:-4}, pay:-5, txt:"Bir oyda juda charchadingiz yoki asosiy ishga vaqt qolmadi."}},
 les:"Yaxshi o'qituvchi o'z vaqtini ham rejalashtiradi: dars tayyorgarligi, yordamga muhtoj o'quvchilar va dam olish natijaga birdek ta'sir qiladi.",
 hint:"Dam olishni nolga tushirmang: energiya ham ko'rsatkich."},
{ty:"ch", tt:"Ochiq dars va inspektor", tg:["hal","mul"],
 fr:{n:"Maktab direktori", r:"rahbar"},
 msg:"Ertaga tumandan inspektor ochiq darsingizga keladi. Direktor: «O'quvchilarga savol-javobni oldindan yodlatib qo'ying, hamma qo'l ko'tarib tursin. Maktab sharafi sizning qo'lingizda.»",
 ops:[
  {l:"Savol-javobni yodlataman: «spektakl» qo'yamiz", o:{t:"m", m:{m:6,n:-4,e:-4}, pay:0, txt:"Dars chiroyli o'tdi. Lekin o'quvchilar soxtalikni his qildi, ikki kishi tanaffusda buni inspektorga aytib qo'ydi."}},
  {l:"Odatdagi, lekin yaxshi tayyorlangan interfaol dars o'taman", o:{t:"g", m:{n:6,m:6,o:2}, pay:6, txt:"Ba'zi o'quvchilar xato javob berdi, lekin siz ularni muhokamaga jalb qildingiz. Inspektor xulosasi: «Haqiqiy, jonli dars. Tajriba sifatida tavsiya etiladi.»"}},
  {l:"Ertaga kasal bo'lib qolaman", o:{t:"b", m:{m:-12,e:4}, pay:-5, txt:"Direktor ochiq dars boshqa kunga ko'chirilganidan norozi bo'ldi. Endi inspektor kutilmaganda keladi."}}
 ],
 les:"Ochiq dars namoyish emas, tajriba almashish. Xatolari bilan haqiqiy dars soxta «spektakl»dan qimmatroq.",
 hint:"Inspektor nimani ko'rishi kerak: yodlangan javoblarnimi yoki o'quvchilar qanday fikrlashinimi?"}
],
course:{t:"Zamonaviy o'qituvchi", les:[
 ["Xulq ortida sabab bor","Baholari keskin tushgan o'quvchi bilan avval yakka suhbat qiling. Sabab ko'pincha maktabdan tashqarida bo'ladi."],
 ["Adolatli baholash","Mezonni oldindan e'lon qiling, ishni o'zingiz tekshiring, bir xil xatoga bir xil baho qo'ying."],
 ["Baho sotilmaydi","Baho evaziga sovg'a qiymatidan qat'i nazar pora. Muloyim rad eting va o'quvchiga haqiqiy yordam taklif qiling."]],
 q:[["O'quvchining baholari birdan tushdi. Birinchi qadam?",["Sinf oldida tanbeh","Yakka suhbat","Ota-onani maktabga chaqirib urishish","E'tibor bermaslik"],1],
    ["4 ta misoldan 2 tasi to'g'ri. «4 ta — 5, 3 ta — 4, 2 ta — 3» mezonida baho qanday?",["5","4","3","2"],2],
    ["Ota-ona «5» uchun sovg'a taklif qildi.",["Olaman, kichik sovg'a","Rad etib, qo'shimcha dars taklif qilaman","Yarim ball qo'shaman","Boshqa o'qituvchiga yo'naltiraman"],1]]}
});

PROFS.push({
id:"shifokor", n:"Shifokor", c:"#d23f3f",
av:{sk:"#d9a27f",hair:"scarf",hc:"#8fbcd4",out:"#f3f6f8",acc:"steth",ac:"#4a5560",f:1},
d:"Oilaviy poliklinikada aholiga birlamchi tibbiy yordam ko'rsatadi.",
job:"Siz oilaviy poliklinikada umumiy amaliyot shifokorisiz. Kuniga 30–40 bemor, navbat, retseptlar va ma'lumotnomalar. Har bir qaror kimningdir sog'lig'iga ta'sir qiladi.",
news:"Tuman tibbiyot birlashmasi axborotnomasi",
sal:8000000, lad:["Umumiy amaliyot shifokori","Bo'lim mudiri","Bosh shifokor"],
ms:[{k:"s",l:"Bemorlar salomatligi",i:"heart"},{k:"i",l:"Bemorlar ishonchi",i:"people"},{k:"p",l:"Protokolga rioya",i:"shield"},{k:"e",l:"Energiya",i:"bolt"}],
w:{diq:3,his:1,mul:3,hal:2,str:1,bil:3},
note:"Bu o'yin. Undagi holatlar tibbiy maslahat emas.",
tasks:[
{ty:"rk", tt:"Ertalabki navbat: kim birinchi?", tg:["diq","bil"],
 fr:{n:"Dilnoza", r:"navbatchi hamshira", f:1},
 msg:"Qabulxonada 5 bemor kutmoqda. Ularni shoshilinchlik darajasiga qarab tartiblang: kimni birinchi ko'rasiz?",
 its:[["Erkak, 58 yosh","Ko'krak qafasida 20 daqiqadan beri siquvchi og'riq, sovuq ter","Infarkt belgilari bo'lishi mumkin: darhol tez yordam (103) chaqiriladi, har daqiqa muhim."],["Ayol, 30 yosh, homiladorlik 32 hafta","Kuchli bosh og'rig'i, oyoq-qo'llari shishgan","Homiladorlikda bosh og'rig'i va shish xavfli asorat belgisi bo'lishi mumkin: shoshilinch ko'rik."],["Bola, 4 yosh","2 kundan beri 39,5° isitma, suv ichishdan bosh tortmoqda","Kichik bolada yuqori isitma va suvsizlanish tez og'irlashishi mumkin."],["Erkak, 62 yosh","Qon bosimi dorisi tugagan, retseptni yangilash kerak","Muhim, lekin hozir shikoyati yo'q: shoshilinch emas."],["Erkak, 45 yosh","3 kundan beri tishi og'riyapti","Stomatologga yo'llanma beriladi, shoshilinch emas."]],
 tiers:{
  g:{m:{s:10,i:4,p:4}, pay:6, txt:"To'g'ri tartib. Erkak 12 daqiqada kardiologiyaga yetkazildi: shifokorlar u o'z vaqtida yetib kelganini aytdi."},
  m:{m:{s:2,p:-2}, pay:0, txt:"Tartib qisman to'g'ri. Hammaga yordam berildi, lekin og'ir bemorlardan biri keragidan ko'p kutdi."},
  b:{m:{s:-14,p:-8}, pay:-10, txt:"Og'ir bemorlar navbat oxirida qoldi.", later:{n:1,h:"Navbatda kutgan bemor reanimatsiyaga tushdi",txt:"Ichki tekshiruv shoshilinch belgilarga ega bemor 40 daqiqa kutganini aniqladi. Triaj tartibi xodimlarga qayta o'rgatilmoqda.", m:{p:-8,i:-8}, pay:-10}}},
 les:"Triaj navbatni kelish tartibiga emas, xavf darajasiga qarab tuzish demak. Ko'krak og'rig'i, homiladorlikdagi og'ir belgilar va bolalardagi suvsizlanish «qizil bayroq» hisoblanadi.",
 hint:"Qaysi bemorning ahvoli daqiqalar ichida og'irlashishi mumkin?"},
{ty:"ch", tt:"«Antibiotik yozib bering!»", tg:["bil","mul"],
 fr:{n:"Otabek", r:"3 yoshli bemorning otasi"},
 msg:"Doktor, o'g'limning tumovi va yo'tali bor, isitmasi 37,8. Antibiotik yozib bering, tezroq tuzalsin, qo'shnimiz ham shunday qilgan. (Ko'rikda bakterial infeksiya belgilari yo'q, virusli shamollash belgilari bor.)",
 ops:[
  {l:"Ota talab qilyapti, antibiotik yozaman", o:{t:"b", m:{i:4,s:-6,p:-10}, pay:-5, txt:"Bola antibiotik ichdi, lekin u virusga ta'sir qilmadi: tuzalish odatdagi muddatda bo'ldi, ustiga ichak buzilishi qo'shildi."}},
  {l:"Antibiotik nega kerak emasligini tushuntiraman, simptomlarni yengillatish va 2 kundan keyin qayta ko'rik tayinlayman", o:{t:"g", m:{s:6,p:8,i:4,e:-4}, pay:5, txt:"Ota avval norozi edi, tushuntirishdan keyin rozi bo'ldi. 4 kunda bola tuzaldi, qayta ko'rikda asorat topilmadi."}},
  {l:"Boshqa shifokorga yuboraman, bahslashgim kelmaydi", o:{t:"m", m:{i:-6,e:2}, pay:0, txt:"Ota boshqa shifokor navbatida yana 2 soat kutdi va sizdan norozi bo'lib ketdi."}}
 ],
 les:"Antibiotiklar virusga ta'sir qilmaydi. Keraksiz antibiotik nojo'ya ta'sir beradi va bakteriyalarning dorilarga chidamliligini oshiradi.",
 hint:"Infeksiya virusli bo'lsa, antibiotik yordam beradimi?"},
{ty:"doc", tt:"Ishga kirish uchun tibbiy ma'lumotnoma", tg:["diq","hal"],
 fr:{n:"Akmal Rustamov", r:"ishga kirmoqchi, 28 yosh"},
 msg:"Doktor, ertaga ishga chiqishim kerak, ma'lumotnomani hoziroq imzolab bering. Mana, hammasi joyida. Kerak bo'lsa, rahmatimni ham qilaman.",
 docs:[{t:"Tibbiy ko'rik varaqasi", no:"Rustamov A., 1998", f:[["Terapevt ko'rigi","O'tgan, sog'lom"],["Qon tahlili","Me'yorda, 2 kun oldin"],["Flyuorografiya","2024-yil 3-fevral",1,"Flyuorografiya natijasi 2 yildan eski. Varaqa talabiga ko'ra u bir yildan eski bo'lmasligi kerak."],["Narkolog ko'rigi","Imzo va muhr yo'q",1,"Narkolog ko'rigi o'tkazilmagan: imzo va muhr yo'q. To'liq bo'lmagan ko'rik bilan ma'lumotnoma berilmaydi."],["Ko'z shifokori","O'tgan"]]}],
 acts:[["ok","Imzolab berish"],["back","Yetishmayotgan ko'riklarga yo'naltirish"],["no","Rad etish"]],
 out:{
  ok:{t:"b", m:{p:-14,i:2}, pay:-5, txt:"Ma'lumotnoma berildi.", later:{n:2,h:"Tekshiruv to'liq bo'lmagan tibbiy ma'lumotnomalarni aniqladi",txt:"Ichki audit flyuorografiyasi eskirgan va narkolog imzosi yo'q ma'lumotnomani topdi. Shifokorga hayfsan e'lon qilindi.", m:{p:-10,i:-4}, pay:-15}},
  back:{t:"g", m:{p:10,s:4}, pay:5, txt:"Siz Akmalni flyuorografiya va narkologga yo'naltirdingiz, «rahmat»ni muloyim rad etdingiz. Ertasi kuni u barcha ko'riklar bilan qaytdi va ma'lumotnomani oldi."},
  no:{t:"m", m:{p:4,i:-8}, pay:0, txt:"Rad etildi, lekin nima yetishmasligi tushuntirilmadi. Akmal sababini bilmay, boshqa poliklinikaga ketdi."}
 },
 les:"To'liq bo'lmagan ko'rik bilan hujjat imzolanmaydi. Bemorga aynan nima yetishmasligini tushuntirib, yo'llanma bering. Imzo evaziga «rahmat» pora hisoblanadi.",
 hint:"Har bir ko'rikning sanasi va imzosini tekshiring."},
{ty:"ch", tt:"Insulin zaxirasi tugayapti", tg:["str","mul"],
 fr:{n:"Shahlo", r:"poliklinika dorixonasi mudiri", f:1},
 msg:"Poliklinikada insulin zaxirasi 10 kunga qoldi. Navbatdagi yetkazib berish 3 haftadan keyin. Ro'yxatda insulin oladigan 46 nafar bemor bor.",
 ops:[
  {l:"Yuqori tashkilotga hisobot yozaman va kutaman", o:{t:"b", m:{s:-14,i:-6}, pay:-5, txt:"Hisobot yuborildi, javob kelmadi.", later:{n:1,h:"Insulin olmay qolgan bemorlar shifoxonaga tushdi",txt:"Ikki bemorning qondagi qand miqdori keskin oshib, shifoxonaga yotqizildi. Tekshiruv chora o'z vaqtida ko'rilmaganini aniqladi.", m:{s:-8,p:-6}, pay:-10}}},
  {l:"Tuman sog'liqni saqlash bo'limiga shoshilinch so'rov yuboraman, qo'shni poliklinikadan vaqtincha olaman va bemorlarni xavf darajasiga qarab nazoratga olaman", o:{t:"g", m:{s:10,i:6,p:4,e:-8}, pay:6, txt:"Qo'shni poliklinika 2 haftalik zaxira berdi, bo'lim navbatdan tashqari yetkazib berishni tashkil qildi. Birorta bemor dorisiz qolmadi."}},
  {l:"Bemorlarga «dorixonadan o'zingiz sotib oling» deyman", o:{t:"m", m:{i:-12,s:-4}, pay:0, txt:"Ko'p bemor dorini o'zi sotib oldi, lekin kam ta'minlangan oilalar qiynalib, shikoyat yozdi."}}
 ],
 les:"Dori taqchilligida shifokor kutib o'tirmaydi: zaxirani qayta taqsimlash, shoshilinch so'rov va xavfli bemorlarni nazoratga olish bir vaqtda qilinadi.",
 hint:"Kutish emas, bir nechta yo'lni bir vaqtda ishga solish kerak."},
{ty:"ca", tt:"Tana massasi indeksini hisoblang", tg:["his","bil"],
 fr:{n:"Bemor, 41 yosh", r:"profilaktik ko'rik"},
 msg:"Profilaktik ko'rikda bemorning bo'yi va vaznini o'lchadingiz. Tana massasi indeksini (TMI) hisoblang: TMI = vazn (kg) ÷ bo'y² (m).",
 data:[["Bo'yi","1,70 m"],["Vazni","92 kg"],["Me'yor","18,5–24,9"],["Semizlik","30 va undan yuqori"]],
 q:"Bemorning TMI qancha?", u:"kg/m²", ans:31.8, tol:0.2,
 sol:"1,70 × 1,70 = 2,89. 92 ÷ 2,89 ≈ 31,8. Bu semizlik darajasiga to'g'ri keladi.",
 g:{m:{s:6,p:4}, pay:5, txt:"To'g'ri: TMI ≈ 31,8. Siz bemor bilan ovqatlanish va jismoniy faollik rejasini tuzdingiz va qandni tekshirish uchun tahlilga yo'naltirdingiz."},
 b:{m:{s:-4,p:-4}, pay:-5, txt:"Hisob xato chiqdi, bemorga «hammasi joyida» deyildi. Xavf omili e'tibordan chetda qoldi."},
 les:"TMI = vazn ÷ bo'yning kvadrati. 30 dan yuqori ko'rsatkich qandli diabet va yurak kasalliklari xavfini oshiradi, shuning uchun profilaktika muhim.",
 hint:"Avval bo'yni o'z-o'ziga ko'paytiring, keyin vaznni shu songa bo'ling."}
],
course:{t:"Birlamchi tibbiy yordam", les:[
 ["Triaj va «qizil bayroqlar»","Navbat xavf darajasiga qarab tuziladi. Ko'krak og'rig'i va sovuq ter, homiladorlikda kuchli bosh og'rig'i va shish, bolalarda suvsizlanish shoshilinch belgilardir."],
 ["Antibiotiklar","Antibiotik bakteriyaga ta'sir qiladi, virusga emas. Keraksiz antibiotik dorilarga chidamlilikni oshiradi."],
 ["Hujjat va halollik","Ko'rik to'liq bo'lmasa, ma'lumotnoma imzolanmaydi. «Rahmat» evaziga imzo qo'yish pora hisoblanadi."]],
 q:[["Qaysi bemor birinchi ko'riladi?",["Tishi og'riyotgan","Retseptni yangilash uchun kelgan","Ko'kragida siquvchi og'riq va sovuq ter bor","Profilaktik ko'rikka kelgan"],2],
    ["Virusli shamollashda antibiotik...",["har doim kerak","yordam bermaydi","isitmani darhol tushiradi","faqat bolalarga kerak"],1],
    ["Bo'yi 1,60 m, vazni 64 kg. TMI qancha?",["25","40","20","30"],0]]}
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
