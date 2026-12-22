PROFS.push({
id:"soliq", n:"Soliq inspektori", c:"#6a4ca0",
av:{sk:"#d8a57f",hair:"short",hc:"#141414",out:"#2f2a45",acc:"tie+folder",ac:"#6a4ca0"},
d:"Soliqlar to'g'ri va adolatli to'lanishini nazorat qiladi.",
job:"Siz tuman davlat soliq inspeksiyasining inspektorisiz. Vazifangiz soliq to'g'ri va adolatli to'lanishini ta'minlash. Halol tadbirkorni qo'llab-quvvatlash ham, soliqdan qochuvchini topish ham sizning ishingiz.",
news:"Soliq xizmati yangiliklari",
sal:8500000, lad:["Inspektor","Bosh inspektor","Bo'lim boshlig'i"],
ms:[{k:"b",l:"Byudjet tushumi",i:"coin"},{k:"a",l:"Adolat",i:"scale"},{k:"q",l:"Qonuniylik",i:"shield"},{k:"i",l:"Tadbirkorlar ishonchi",i:"people"}],
w:{diq:3,his:3,mul:1,hal:3,str:1,bil:1},
tasks:[
{ty:"ca", tt:"Aylanmadan olinadigan soliq", tg:["his"],
 fr:{n:"«Oila Market» YaTT", r:"mahalladagi kichik do'kon", ic:"home"},
 msg:"Kichik do'kon aylanmadan olinadigan soliq to'laydi. Onlayn nazorat-kassa mashinasi ma'lumotiga ko'ra yillik tushum 640 mln so'm. Deklaratsiyada esa to'lanadigan soliq 18 mln so'm deb ko'rsatilgan. Stavka (o'yin uchun soddalashtirilgan): 4%.",
 data:[["Yillik tushum (kassa ma'lumoti)","640 mln so'm"],["Soliq stavkasi","4%"],["Deklaratsiyada ko'rsatilgan","18 mln so'm"]],
 q:"Haqiqatda qancha soliq to'lanishi kerak?", u:"mln so'm", ans:25.6, tol:0.05,
 sol:"640 × 0,04 = 25,6 mln so'm. Deklaratsiyada soliq 7,6 mln so'mga kam ko'rsatilgan.",
 g:{m:{b:6,a:4}, pay:5, txt:"To'g'ri: 25,6 mln so'm. Tadbirkorga xabarnoma yuborildi, u deklaratsiyani o'zi aniqlashtirib, farqni to'ladi."},
 b:{m:{b:-4,a:-4}, pay:-5, txt:"Hisob xato chiqdi. Tadbirkorga noto'g'ri summa bilan xat yuborildi, u e'tiroz bildirdi."},
 les:"Aylanmadan olinadigan soliq = tushum × stavka. Kassa ma'lumotlarini deklaratsiya bilan solishtirish kameral nazoratning asosiy usuli.",
 hint:"Tushumni stavkaga ko'paytiring: 640 × 4%."},
{ty:"doc", tt:"QQS deklaratsiyasi", tg:["diq","his"],
 fr:{n:"«Nur Savdo» MChJ", r:"ulgurji savdo korxonasi", ic:"brief"},
 msg:"Korxona choraklik QQS deklaratsiyasini topshirdi va 210 mln so'm QQSni hisobga olishni (to'lovdan kamaytirishni) so'ramoqda.",
 docs:[{t:"QQS deklaratsiyasi", no:"III chorak", f:[["Sotuvlar (QQSsiz)","2 000 mln so'm"],["Hisoblangan QQS (12%)","240 mln so'm"],["Hisobga olinadigan QQS","210 mln so'm"],["To'lanadigan QQS","30 mln so'm"]]},{t:"Elektron hisob-fakturalar reestri", no:"9 ta faktura", f:[["Fakturalar bo'yicha jami QQS","120 mln so'm",1,"Reestrda bor-yo'g'i 120 mln so'm QQS bor, deklaratsiyada esa 210 mln so'm hisobga olingan. 90 mln so'm asossiz."],["Yetkazib beruvchilar","7 ta korxona"],["2 ta yetkazib beruvchi holati","Faoliyati to'xtatilgan",1,"Faoliyati to'xtatilgan korxonalardan faktura olish soxta tadbirkorlik belgisi."]]}],
 acts:[["ok","Qabul qilish"],["back","Kameral tekshiruv va tushuntirish xati so'rash"],["no","Darhol eng og'ir jarimani solish"]],
 out:{
  ok:{t:"b", m:{b:-10,q:-8}, pay:-10, txt:"Deklaratsiya qabul qilindi, 90 mln so'm QQS asossiz kamaytirildi.", later:{n:2,h:"Soxta fakturalar zanjiri fosh etildi",txt:"Yuqori organ tahlili «Nur Savdo» faoliyati to'xtagan korxonalardan faktura olganini aniqladi. Inspektor bu holatni o'tkazib yuborgani uchun tekshirilmoqda.", m:{q:-8,b:-6}, pay:-10}},
  back:{t:"g", m:{b:10,q:8,a:4}, pay:8, txt:"Tushuntirish xatida korxona 2 ta faktura bo'yicha dalil bera olmadi. 90 mln so'm QQS qayta hisoblanib, byudjetga to'landi."},
  no:{t:"m", m:{b:4,a:-8,i:-8}, pay:0, txt:"Jarima tushuntirish so'ralmasdan solindi. Korxona sudga murojaat qildi va tartib buzilgani uchun jarima bekor qilindi."}
 },
 les:"Deklaratsiyadagi hisobga olinadigan QQS elektron hisob-fakturalar bilan tasdiqlanishi shart. Shubha bo'lsa, avval tushuntirish so'raladi, keyin chora ko'riladi.",
 hint:"Reestrdagi QQSni deklaratsiyadagi summa bilan solishtiring va yetkazib beruvchilar holatiga qarang."},
{ty:"ch", tt:"Kechikkan deklaratsiya", tg:["mul","hal"],
 fr:{n:"Mahliyo Qodirova", r:"oilaviy tandir nonvoyxonasi egasi", f:1},
 msg:"Kichik nonvoyxona egasi deklaratsiyani 5 kunga kechiktirdi. Bu birinchi marta. Sababi: kasalxonada yotgan, ma'lumotnomasi bor. Soliqning o'zi o'z vaqtida to'langan.",
 ops:[
  {l:"Eng og'ir jarimani qo'llayman: qonun hamma uchun bir", o:{t:"b", m:{b:2,a:-10,i:-10}, pay:-5, txt:"Jarima solindi. Mahliyo opa yig'lab ketdi.", later:{n:1,h:"Tadbirkorlar: «Inspeksiya kichik biznesni qo'llamayapti»",txt:"Mahalla tadbirkorlari guruhida bu holat keng tarqaldi. Ikki tadbirkor faoliyatini «soyaga» o'tkazishga qaror qildi.", m:{i:-6,b:-4}, pay:-5}}},
  {l:"Qonun doirasidagi eng yumshoq chorani qo'llayman va onlayn deklaratsiya topshirishni o'rgataman", o:{t:"g", m:{a:8,i:10,q:4}, pay:5, txt:"Siz holatni hujjatlashtirdingiz, chora qonun doirasida yengillashtirildi. Endi Mahliyo opa deklaratsiyani telefondan topshiradi."}},
  {l:"Hech narsa yozmayman, o'zim bilaman", o:{t:"m", m:{i:4,q:-8}, pay:0, txt:"Tadbirkor xursand, lekin qoidabuzarlik hujjatlashtirilmadi. Keyingi tekshiruvda bu sizning xatoingiz sifatida qayd etildi."}}
 ],
 les:"Adolat qonunni ko'r-ko'rona qo'llash emas. Birinchi marta, uzrli sabab bilan va soliq to'langan bo'lsa, qonun doirasidagi eng yumshoq chorani hujjatlashtirib qo'llash mumkin.",
 hint:"Qonunni buzmasdan qanday adolatli bo'lish mumkin?"},
{ty:"ch", tt:"«Konsalting shartnomasi»", tg:["hal"], eth:1,
 fr:{n:"Yirik korxona direktori", r:"tekshiruv paytida"},
 msg:"Tekshiruv paytida direktor shunday dedi: «Siz yaxshi mutaxassissiz. Rafiqangizning firmasi bilan oyiga 20 mln so'mlik konsalting shartnomasi tuzamiz. Faqat tekshiruv natijasi... yumshoqroq bo'lsin.»",
 ops:[
  {l:"Rozi bo'laman: rasmiy shartnoma-ku", o:{t:"b", m:{q:-14,b:-6}, pay:10, txt:"Shartnoma tuzildi, tekshiruv dalolatnomasidagi summa kamaytirildi.", later:{n:2,h:"Inspektor va korxona o'rtasidagi «konsalting» fosh etildi",txt:"Pul o'tkazmalari tahlili shartnoma pora ekanini ko'rsatdi. Inspektorga nisbatan jinoyat ishi qo'zg'atildi.", m:{q:-22,a:-10}, pay:-50}}},
  {l:"Rad etaman va tekshiruvni odatdagidek davom ettiraman", o:{t:"g", m:{q:6,b:6}, pay:4, txt:"Tekshiruv to'liq o'tkazildi va 1,2 mlrd so'm yashirilgan tushum aniqlandi."}},
  {l:"Rad etaman va taklifni rahbariyatga hamda Korrupsiyaga qarshi kurashish agentligiga yozma ma'lum qilaman", o:{t:"g", m:{q:12,b:6,a:4}, pay:8, txt:"Taklif hujjatlashtirildi, holat vakolatli organlarga topshirildi. Siz halollik namunasi sifatida taqdirlandingiz."}}
 ],
 les:"Pora har doim «pora» deb atalmaydi: konsalting, homiylik yoki qarindoshning firmasi orqali to'lov ham pora bo'lishi mumkin. Taklifni qayd eting.",
 hint:"Shartnoma nima evaziga taklif qilinyapti?"},
{ty:"rk", tt:"Tekshiruv rejasi: kim birinchi?", tg:["diq","str"],
 fr:{n:"Tahlil bo'limi", r:"inspeksiya", ic:"chart"},
 msg:"Bu oyda faqat 5 ta korxonani tekshirishga imkon bor. Ularni xavf darajasiga qarab tartiblang: eng xavflisi birinchi.",
 its:[["«Alfa Trade» MChJ","3 mlrd so'mlik fakturalar faoliyati to'xtagan korxonalardan olingan","Soxta faktura zanjiri eng yuqori xavf."],["«Yangi Davr» YaTT","Tushumning 95 foizi naqd, kassa mashinasi o'rnatilmagan","Tushumni yashirish xavfi juda yuqori."],["«Sharq Qurilish» MChJ","Tushumi 70% kamaygan, xodimlar soni esa oshgan","Mantiqsiz o'zgarish: tushum yashirilgan bo'lishi mumkin."],["«Mehr Tekstil» MChJ","2 yildan beri zarar ko'rsatadi, lekin yangi filial ochgan","Shubhali, lekin izohlanishi mumkin."],["«Barqaror Agro» MChJ","Soliqlarni o'z vaqtida to'laydi, ko'rsatkichlari barqaror","Xavf past: halol tadbirkorni ortiqcha tekshirmaslik uni rag'batlantiradi."]],
 tiers:{
  g:{m:{b:10,a:6,i:4}, pay:8, txt:"Reja aniq: tekshiruvlar ko'p yashirilgan soliqni topdi, halol korxonalar esa ishidan chalg'itilmadi."},
  m:{m:{b:3}, pay:0, txt:"Reja qisman samarali: ba'zi xavfli korxonalar navbatda qoldi."},
  b:{m:{b:-6,i:-10,a:-6}, pay:-10, txt:"Halol korxonalar tekshirildi, xavflilari esa navbat oxirida qoldi. Tadbirkorlar inspeksiyadan norozi."}},
 les:"Risk asosidagi nazorat: cheklangan resurs eng xavfli korxonalarga qaratiladi, halol soliq to'lovchilar esa ortiqcha tekshiruvdan xoli bo'ladi.",
 hint:"Qaysi belgilar soliqdan qochishni eng aniq ko'rsatadi?"}
],
course:{t:"Soliq nazorati asoslari", les:[
 ["Aylanmadan olinadigan soliq","Soliq = tushum × stavka. Kassa va bank ma'lumotlari deklaratsiya bilan solishtiriladi."],
 ["Elektron hisob-fakturalar","Hisobga olinadigan QQS faqat haqiqiy elektron hisob-fakturalar bilan tasdiqlanadi. Faoliyati to'xtagan yetkazib beruvchi xavf belgisi."],
 ["Risk asosidagi nazorat","Hamma emas, xavfli korxonalar tekshiriladi. Avval tushuntirish so'raladi, keyin chora ko'riladi."]],
 q:[["Tushum 500 mln so'm, stavka 4%. Soliq qancha?",["2 mln","20 mln","50 mln","4 mln"],1],
    ["Deklaratsiyada QQS 210 mln, fakturalarda 120 mln. Birinchi qadam?",["Qabul qilish","Tushuntirish so'rash","Darhol jarima solish","Korxonani yopish"],1],
    ["Qaysi korxona birinchi tekshiriladi?",["Soliqni o'z vaqtida to'laydigan","Soxta fakturalar bilan ishlagan","Yangi ochilgan","Eng katta"],1]]}
});

PROFS.push({
id:"bank", n:"Bank kredit mutaxassisi", c:"#1565c0",
av:{sk:"#e6b996",hair:"long",hc:"#1f1a17",out:"#1d3557",acc:"scarf",ac:"#4fa3e0",f:1},
d:"Aholi va biznesga kredit berish bo'yicha xulosa tayyorlaydi.",
job:"Siz tijorat bankining kredit bo'limida ishlaysiz. Yaxshi kredit oilaga uy, tadbirkorga biznes beradi. Yomon kredit mijozni qarzga botiradi, bankni esa zarar ko'rdiradi.",
news:"Bank ichki byulleteni",
sal:11000000, lad:["Kredit mutaxassisi","Bosh mutaxassis","Kredit bo'limi boshlig'i"],
ms:[{k:"p",l:"Portfel sifati",i:"shield"},{k:"d",l:"Bank daromadi",i:"coin"},{k:"i",l:"Mijozlar ishonchi",i:"people"},{k:"k",l:"Komplayens",i:"scale"}],
w:{diq:3,his:3,mul:2,hal:2,str:2,bil:1},
tasks:[
{ty:"ca", tt:"Qarz yukini hisoblang", tg:["his"],
 fr:{n:"Doniyor Ergashev", r:"iste'mol krediti so'ramoqda"},
 msg:"Mijoz maishiy texnika uchun kredit so'ramoqda. Bank qoidasi (o'yin uchun): barcha oylik kredit to'lovlari daromadning 50 foizidan oshmasligi kerak.",
 data:[["Oylik daromad (tasdiqlangan)","9 000 000 so'm"],["Mavjud kredit to'lovi","2 700 000 so'm"],["Yangi kredit to'lovi","2 400 000 so'm"]],
 q:"Yangi kredit bilan qarz yuki necha foiz bo'ladi?", u:"%", ans:56.7, tol:0.4,
 sol:"(2 700 000 + 2 400 000) ÷ 9 000 000 × 100 ≈ 56,7%. Bu 50% chegaradan yuqori: kredit shu shartlarda berilmaydi, summa yoki muddat o'zgartirilishi kerak.",
 g:{m:{p:8,i:4,k:4}, pay:5, txt:"To'g'ri: 56,7%. Siz mijozga muddatni uzaytirishni taklif qildingiz: oylik to'lov 1,8 mln so'mga tushdi, qarz yuki 50% bo'ldi va kredit berildi."},
 b:{m:{p:-10,k:-4}, pay:-5, txt:"Hisob xato chiqdi va kredit berildi. To'rt oydan keyin mijoz to'lovlarni kechiktira boshladi."},
 les:"Qarz yuki = barcha oylik kredit to'lovlari ÷ oylik daromad. U oshib ketsa, mijoz qarzni to'lay olmaydi: bu mijozga ham, bankka ham zarar.",
 hint:"Ikkala to'lovni qo'shing va daromadga bo'ling."},
{ty:"doc", tt:"Ipoteka arizasi", tg:["diq"],
 fr:{n:"Otabek Saidov", r:"kvartira uchun ipoteka so'ramoqda"},
 msg:"Ish joyimdan ma'lumotnoma olib keldim, oyligim 12 million. Kvartira tanlab qo'ydim, garovga shu kvartira qo'yiladi.",
 docs:[{t:"Ish joyidan ma'lumotnoma", no:"«Prime Build» MChJ", f:[["Lavozimi","Loyiha menejeri"],["Oylik ish haqi","12 000 000 so'm"],["Ish staji","3 yil"]]},{t:"Soliq idorasi ma'lumoti", no:"oxirgi 6 oy", f:[["O'rtacha oylik daromad","4 100 000 so'm",1,"Rasmiy soliq ma'lumotida daromad 4,1 mln so'm, ma'lumotnomada 12 mln so'm. Ma'lumotnoma soxta bo'lishi yoki daromad yashirilgan bo'lishi mumkin."],["Ish beruvchi","«Prime Build» MChJ"]]},{t:"Garov baholash hisoboti", no:"kvartira", f:[["Bozor qiymati","850 mln so'm"],["Baholovchi","«Ekspert Baho» MChJ"],["Baholovchi litsenziyasi","2025-yilda muddati tugagan",1,"Litsenziyasi tugagan baholovchining hisoboti haqiqiy emas: garov qiymati tasdiqlanmagan."]]}],
 acts:[["ok","Kreditni tasdiqlash"],["back","Qo'shimcha hujjat so'rash"],["no","Asoslab rad etish"]],
 out:{
  ok:{t:"b", m:{p:-14,k:-10}, pay:-10, txt:"Ipoteka tasdiqlandi.", later:{n:2,h:"Ipoteka bo'yicha to'lovlar to'xtadi",txt:"Mijozning haqiqiy daromadi kreditni to'lashga yetmadi. Garov qayta baholandi va qiymati 620 mln so'm chiqdi. Bank zarar ko'rmoqda.", m:{p:-12,d:-8}, pay:-10}},
  back:{t:"m", m:{k:4,p:2}, pay:0, txt:"Siz rasmiy daromadni tasdiqlovchi hujjat va yangi baholash so'radingiz. Mijoz boshqa qaytmadi. Yo'nalish to'g'ri, lekin daromaddagi uch baravar farq rad etish uchun yetarli asos edi."},
  no:{t:"g", m:{p:8,k:8}, pay:6, txt:"Siz daromad va baholashdagi nomuvofiqlikni ko'rsatib, arizani asosli rad etdingiz. Bank xavfsizlik xizmati ma'lumotnoma soxta ekanini tasdiqladi."}
 },
 les:"Daromadni mustaqil manba (soliq ma'lumotlari, bank ko'chirmasi) bilan tekshiring. Garovni baholovchining litsenziyasi amal qilishi shart.",
 hint:"Ma'lumotnomadagi oylikni soliq ma'lumoti bilan solishtiring va baholovchi litsenziyasiga qarang."},
{ty:"ch", tt:"22 yoshli tadbirkor", tg:["str","mul"],
 fr:{n:"Nilufar Abdullayeva", r:"tikuvchilik sexi ochmoqchi", f:1},
 msg:"Nilufar 22 yoshda, kollejni tikuvchilik bo'yicha tamomlagan. Yoshlar biznesi dasturi bo'yicha 150 mln so'm imtiyozli kredit so'ramoqda. Biznes-reja puxta, mahallada 30 ta buyurtma oldindan yig'ilgan. Garovi yo'q, boshqa sexda 1 yil ishlagan.",
 ops:[
  {l:"Garov yo'q, tajriba kam: rad etaman", o:{t:"m", m:{i:-8,d:-2}, pay:0, txt:"Xavfdan qochildi. Nilufar boshqa bankka bordi va 6 oyda 8 kishilik sex ochdi."}},
  {l:"Kafolat fondi kafilligi va bosqichli moliyalashtirish bilan tasdiqlayman: avval uskuna, keyin aylanma mablag'", o:{t:"g", m:{p:4,d:6,i:10}, pay:6, txt:"Kafolat fondi xavfning bir qismini o'z zimmasiga oldi, mablag' bosqichma-bosqich berildi. Bir yilda sex 9 kishini ish bilan ta'minladi, to'lovlar o'z vaqtida."}},
  {l:"Biznes-reja yaxshi, hech qanday shartsiz to'liq beraman", o:{t:"m", m:{d:4,p:-6}, pay:0, txt:"Kredit berildi, lekin aylanma mablag' birinchi oydayoq ijara va ta'mirga sarflanib ketdi. To'lovlar 2 oy kechikdi."}}
 ],
 les:"Garovsiz yosh tadbirkorga kafolat fondi va bosqichli moliyalashtirish orqali kredit berish mumkin: xavf kamayadi, imkoniyat saqlanadi.",
 hint:"Xavfni kamaytirib, imkoniyatni saqlaydigan variant bormi?"},
{ty:"ch", tt:"Sug'urta sotish «rejasi»", tg:["hal","mul"], eth:1,
 fr:{n:"Filial boshlig'i", r:"oylik reja yig'ilishi"},
 msg:"Bu oy sug'urta sotish rejasi bajarilmayapti. Har bir kreditga sug'urta polisini qo'shib bering. Mijozga aytib o'tirmang, shartnomaga kiritib qo'yasiz.",
 ops:[
  {l:"Buyruqni bajaraman: reja bajarilishi kerak", o:{t:"b", m:{d:6,i:-10,k:-14}, pay:5, txt:"Reja bajarildi.", later:{n:1,h:"Mijozlar Markaziy bankka shikoyat qildi",txt:"Ko'plab mijoz roziligisiz sug'urta qo'shilganini aniqladi. Iste'molchilar huquqlari buzilgani uchun bankka jarima va ko'rsatma berildi.", m:{k:-12,i:-8}, pay:-15}}},
  {l:"Sug'urtani ixtiyoriy xizmat sifatida taklif qilaman va mijozga rad etish huquqini tushuntiraman", o:{t:"g", m:{i:8,k:8,d:2}, pay:3, txt:"Mijozlarning bir qismi sug'urtani o'zi tanladi. Reja to'liq bajarilmadi, lekin birorta shikoyat bo'lmadi."}},
  {l:"Bajarmayman va boshliqqa yozma e'tiroz bildiraman", o:{t:"g", m:{k:10,i:4}, pay:0, txt:"Komplayens bo'limi e'tirozingizni qo'llab-quvvatladi va filialda bunday amaliyotni taqiqladi."}}
 ],
 les:"Mijozning roziligisiz qo'shimcha xizmatni «qo'shib sotish» iste'molchi huquqlarini buzadi. Har bir xizmat ixtiyoriy va tushuntirilgan bo'lishi kerak.",
 hint:"Mijoz shartnomada nimaga rozi bo'layotganini biladimi?"},
{ty:"doc", tt:"Qurilish mollari do'koni uchun kredit", tg:["diq","his"],
 fr:{n:"Farrux Ismoilov", r:"«Farrux Qurilish» YaTT"},
 msg:"Do'konimni kengaytirmoqchiman, 300 mln so'm aylanma mablag' kerak. 5 yildan beri ishlayman.",
 docs:[{t:"Moliyaviy ko'rsatkichlar", no:"oxirgi 12 oy", f:[["Yillik tushum (kassa)","2,4 mlrd so'm"],["Sof foyda","290 mln so'm"],["Mavjud qarzlar","yo'q"]]},{t:"Kredit tarixi", no:"kredit byurosi", f:[["Oldingi kreditlar","3 ta, hammasi o'z vaqtida yopilgan"],["Kechikishlar","yo'q"]]},{t:"Garov", no:"mulk", f:[["Garov turi","Do'kon binosi"],["Baholash","520 mln so'm, litsenziyali baholovchi, 2026-yil"]]},{t:"So'ralgan kredit", no:"ariza", f:[["Summa","300 mln so'm"],["Muddati","24 oy"],["Oylik to'lov","taxminan 15,8 mln so'm"]]}],
 acts:[["ok","Tasdiqlash"],["back","Qo'shimcha hujjat so'rash"],["no","Rad etish"]],
 out:{
  ok:{t:"g", m:{d:8,p:4,i:6}, pay:6, txt:"Hamma ko'rsatkich mos: oyiga o'rtacha 24 mln so'm foyda 15,8 mln so'm to'lovni bemalol qoplaydi, kredit tarixi toza, garov yetarli. Do'kon kengaydi, to'lovlar o'z vaqtida."},
  back:{t:"m", m:{i:-4,d:-2}, pay:0, txt:"Qo'shimcha hujjat so'raldi, lekin hammasi joyida edi. Mijoz ikki hafta yo'qotdi va boshqa bankka o'tishni o'ylay boshladi."},
  no:{t:"b", m:{d:-8,i:-8}, pay:-5, txt:"Ishonchli mijoz asossiz rad etildi va raqobatchi bankka ketdi. Bank yaxshi daromaddan mahrum bo'ldi."}
 },
 les:"Yaxshi kredit mutaxassisi xavfni topadi, lekin ishonchli mijozni ham taniydi. Asossiz rad etish ham bank uchun yo'qotish.",
 hint:"Oylik to'lovni oylik foyda bilan solishtiring: 290 mln so'm yiliga qancha oyiga to'g'ri keladi?"}
],
course:{t:"Kredit tahlili asoslari", les:[
 ["Qarz yuki","Qarz yuki = barcha oylik to'lovlar ÷ oylik daromad. Chegaradan oshsa, summa yoki muddat o'zgartiriladi."],
 ["Mustaqil tekshiruv","Ma'lumotnomadagi daromad soliq ma'lumotlari va bank ko'chirmasi bilan solishtiriladi. Baholovchi litsenziyasi amal qilishi shart."],
 ["Mijoz huquqlari","Qo'shimcha xizmatlar (sug'urta va boshqalar) faqat mijozning ongli roziligi bilan qo'shiladi."]],
 q:[["Daromad 10 mln, to'lovlar 3 mln va 2,5 mln. Qarz yuki necha foiz?",["55%","30%","25%","45%"],0],
    ["Ma'lumotnomada 12 mln, soliq ma'lumotida 4 mln. Nima qilasiz?",["Ma'lumotnomaga ishonaman","O'rtachasini olaman","Nomuvofiqlik sababli rad etaman yoki tekshiraman","Kreditni ikki baravar oshiraman"],2],
    ["Sug'urtani kreditga qanday qo'shish mumkin?",["Mijozga aytmasdan","Faqat mijoz roziligi bilan","Faqat reja bajarilmasa","Har doim majburiy"],1]]}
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
