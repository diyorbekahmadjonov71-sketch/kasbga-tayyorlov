// Platform content: fields, games and cases. Plain apostrophes here; the build turns them into ʻ and ʼ.
const FIELDS = [
 { id: "iqtisod", n: "Iqtisodiyot va moliya", c: "#3949ab", d: "Budjet, soliqlar va investitsiyalar: davlat va kompaniyalar pulni qanday rejalashtiradi va hisoblaydi.", jobs: ["Iqtisodchi", "Budjet mutaxassisi", "Moliyaviy tahlilchi"], games: ["moliya", "hokim", "soliq"] },
 { id: "bank", n: "Bank ishi", c: "#1565c0", d: "Kredit, risk va mijozlar: bank kimga, qancha va qanday shartlarda pul berishini hal qiladi.", jobs: ["Kredit mutaxassisi", "Risk tahlilchisi", "Mijozlar menejeri"], games: ["bank", "tadbirkor"] },
 { id: "davlat", n: "Davlat boshqaruvi va hududlar", c: "#0f7c86", d: "Tuman va mahalla muammolari: bog'cha, yo'l, suv, ish o'rinlari. Cheklangan budjetni eng zarur joyga yo'naltirish.", jobs: ["Hokimlik mutaxassisi", "Hududiy rivojlanish tahlilchisi", "Davlat xizmatchisi"], games: ["hokim", "talim"] },
 { id: "talim", n: "Ta'lim", c: "#c2185b", d: "O'quvchilar natijasi, dars sifati va maktab boshqaruvi: raqamlardan sabab topib, reja tuzish.", jobs: ["O'qituvchi", "Metodist", "Ta'lim menejeri"], games: ["oqituvchi", "talim"] },
 { id: "sogliq", n: "Sog'liqni saqlash", c: "#d23f3f", d: "Poliklinika va shifoxonalar ishi: bemorlar oqimi, navbat va xizmat sifati.", jobs: ["Oilaviy shifokor", "Poliklinika menejeri", "Hamshira"], games: ["shifokor"], soon: ["hamshira"] },
 { id: "it", n: "IT va ma'lumotlar", c: "#3d5560", d: "Ilovalar, to'lov tizimlari va ma'lumotlar: xatoni topish, sababini isbotlash va tushuntirish.", jobs: ["Dasturchi", "QA muhandisi", "Ma'lumotlar tahlilchisi"], games: [] },
 { id: "logistika", n: "Logistika, bojxona va chegara", c: "#55762a", d: "Yuk oqimi, chegara postlari va bojxona: navbatni qisqartirish va xavfsizlikni saqlash.", jobs: ["Logistika menejeri", "Bojxona inspektori", "Chegarachi"], games: ["chegarachi", "taksi", "soliq"] },
 { id: "biznes", n: "Tadbirkorlik va marketing", c: "#b5602a", d: "Biznes ochish, narx belgilash va mijoz topish: zararsizlik nuqtasidan marketing rejasigacha.", jobs: ["Tadbirkor", "Marketolog", "Biznes tahlilchi"], games: ["tadbirkor", "bank"] },
 { id: "huquq", n: "Huquq", c: "#7a3e65", d: "Shartnomalar va iste'molchi huquqlari: hujjatdagi xavfni imzodan oldin ko'rish.", jobs: ["Yurist", "Advokat", "Kompaniya huquqshunosi"], games: ["ypx", "tadbirkor", "soliq"], soon: ["sudya", "advokat"] },
 { id: "agro", n: "Qishloq xo'jaligi va ekologiya", c: "#4d7a2a", d: "Yer, suv va hosil: texnologiya o'zini oqlaydimi, suvni qanday tejash mumkin.", jobs: ["Agronom", "Fermer xo'jaligi iqtisodchisi", "Ekolog"], games: ["hokim", "tadbirkor"], soon: ["agronom"] }
];
const GAMES = [
 { id: "hokim", n: "Tuman hokimi", c: "#0f7c86", d: "5 yillik karyera: 3D tuman, real masalalar, vijdon sinovi.", big: true, av: { sk: "#d6a27a", hair: "short", hc: "#2a211d", out: "#24323b", acc: "tie", ac: "#b3263a" } },
 { id: "moliya", n: "Moliya vaziri", c: "#3949ab", d: "5 yillik karyera: 3D vazirlik, real budjet, qarz va g'azna.", big: true, av: { sk: "#e0b18e", hair: "bun", hc: "#3b2a22", out: "#2c3350", acc: "brooch", ac: "#e2b33c", f: 1 } },
 { id: "chegarachi", n: "Chegarachi", c: "#55762a", d: "5 yillik karyera: har yili yangi punkt, 3D kabina, pasport va baza.", big: true, av: { sk: "#c98f68", hair: "cap", hc: "#1d1a17", out: "#4e6a2a", acc: "badge", ac: "#e2b33c" } },
 { id: "taksi", n: "Taksi haydovchisi", c: "#b7860b", d: "5 kunlik ish haftasi: 3D shahar, yo'lovchi va taom yetkazish, haqiqiy tarif, yoqilg'i va jarimalar.", big: true, av: { sk: "#e0ac83", hair: "short", hc: "#2b211b", out: "#2f6f8f", acc: "", ac: "#f2c14e" } },
 { id: "ypx", n: "YPX xodimi", c: "#1c3f7a", d: "5 kunlik smena: 3D shaharda patrul, qochgan haydovchini quvish, YTH va chorrahani tartibga solish, haqiqiy jarimalar.", big: true, av: { sk: "#e3b48e", hair: "cap", hc: "#16264a", out: "#16264a", acc: "", ac: "#c9f24a" } },
 { id: "talim", n: "Ta'lim vaziri", c: "#d9711c", d: "Maktabgacha va maktab ta'limi, o'qituvchilar va darsliklar siyosati.", av: { sk: "#c99067", hair: "grey", hc: "#a3a8ad", out: "#3b3f46", acc: "tie+glasses", ac: "#d9711c" } },
 { id: "oqituvchi", n: "O'qituvchi", c: "#c2185b", d: "Maktabda matematikadan dars beradi va sinf rahbarligini olib boradi.", av: { sk: "#e3b590", hair: "long", hc: "#4a2c1d", out: "#6d2a4a", acc: "glasses", ac: "#2b2b2b", f: 1 } },
 { id: "shifokor", n: "Shifokor", c: "#d23f3f", d: "Oilaviy poliklinikada aholiga birlamchi tibbiy yordam ko'rsatadi.", av: { sk: "#d9a27f", hair: "scarf", hc: "#8fbcd4", out: "#f3f6f8", acc: "steth", ac: "#4a5560", f: 1 } },
 { id: "soliq", n: "Soliq inspektori", c: "#6a4ca0", d: "Soliqlar to'g'ri va adolatli to'lanishini nazorat qiladi.", av: { sk: "#d8a57f", hair: "short", hc: "#141414", out: "#2f2a45", acc: "tie+folder", ac: "#6a4ca0" } },
 { id: "bank", n: "Bank kredit mutaxassisi", c: "#1565c0", d: "Aholi va biznesga kredit berish bo'yicha xulosa tayyorlaydi.", av: { sk: "#e6b996", hair: "long", hc: "#1f1a17", out: "#1d3557", acc: "scarf", ac: "#4fa3e0", f: 1 } },
 { id: "tadbirkor", n: "Tadbirkor", c: "#b5602a", d: "O'z biznesini boshlaydi: kafe ochadi, jamoa yig'adi, mijoz topadi.", av: { sk: "#cf966c", hair: "curly", hc: "#2b1d16", out: "#f1ede6", acc: "apron", ac: "#b5602a" } },
];
const SOON = { sudya: "Sudya", advokat: "Advokat", agronom: "Agronom", hamshira: "Hamshira" };

const CASES = [
{ id: "budjet", f: "iqtisod", t: "Tuman budjetida 9 milliardlik teshik", lvl: "O'rta", time: "45–60 daqiqa", skills: ["Budjet tahlili", "Hisob-kitob", "Xizmat xati"], jobs: ["Budjet mutaxassisi", "Iqtisodchi"],
 sum: "Yuqori budjetdan keladigan transfert qisqardi. Tuman budjetidagi tanqislikni hisoblang, uni yopish yo'lini tanlang va hokimga xizmat xati yozing.",
 intro: ["Siz Bog'iston tumani moliya bo'limida yetakchi mutaxassissiz. Bugun ertalab xabar keldi: 2027-yilda tumanga yuqori budjetdan transfert 38 mlrd emas, 35 mlrd so'm bo'ladi.", "Hokim ertaga kechqurun yig'ilish o'tkazadi. Unga uchta narsa kerak: teshik qancha, uni nima bilan yopamiz va bu qaror kimga qanday ta'sir qiladi."],
 tasks: [
  { t: "Tanqislikni hisoblang", brief: "Budjet loyihasi transfert 38 mlrd bo'lgan holatda tuzilgan. Transfert 3 mlrd ga kamaydi, xarajatlar o'zgarmadi.",
   mat: [{ k: "table", cap: "Bog'iston tumani budjeti loyihasi, 2027 (mlrd so'm)", h: ["Daromadlar", "Summa"], r: [["Yer solig'i", "9,8"], ["Jismoniy shaxslar mol-mulk solig'i", "4,2"], ["Aylanmadan olinadigan soliqning tuman ulushi", "12,5"], ["Mahalliy yig'imlar", "1,5"], ["Yuqori budjetdan transfert", "38,0"], ["Jami daromad", "66,0"]] },
         { k: "table", h: ["Xarajatlar", "Summa"], r: [["Ta'lim", "41,2"], ["Sog'liqni saqlash", "14,6"], ["Obodonlashtirish va kommunal xo'jalik", "9,4"], ["Ijtimoiy himoya", "3,1"], ["Boshqaruv", "3,7"], ["Jami xarajat", "72,0"]] }],
   q: { k: "num", p: "Transfert qisqargach, budjet tanqisligi necha mlrd so'm bo'ladi?", unit: "mlrd so'm", a: 9, tol: 0.05, ex: "Yangi daromad: 66,0 − 3,0 = 63,0 mlrd. Xarajat 72,0 mlrd. Tanqislik: 72,0 − 63,0 = 9,0 mlrd so'm. E'tibor bering: loyihada transfert qisqarmasdan oldin ham 6 mlrd tanqislik bor edi." } },
  { t: "Teshikni yopish yo'lini tanlang", brief: "Moliya bo'limi oltita chorani hisoblab chiqdi. Teshikni to'liq yopadigan va odamlarga eng kam zarar keltiradigan to'plamni tanlang.",
   mat: [{ k: "table", cap: "Mumkin bo'lgan choralar (2027-yil uchun ta'siri)", h: ["Chora", "Budjetga", "Izoh"], r: [["A. Kadastrda yo'q 3 400 ta uyni hisobga olish", "+2,4 mlrd", "Har yili takrorlanadi, 6 oylik ish"], ["B. Bo'sh 120 ga yerni auksionga chiqarish", "+5,5 mlrd", "Bir martalik daromad"], ["C. 11 ta maktab ta'mirini keyingi yilga surish", "+4,0 mlrd", "Bu maktablarda tom oqadi"], ["D. Mahalliy yig'imlarni 2 barobar oshirish", "+1,5 mlrd", "Kichik biznesga qo'shimcha yuk"], ["E. Ko'cha chiroqlarini LEDga almashtirish", "−1,5 mlrd", "2,4 mlrd sarmoya, yiliga 0,9 mlrd tejaydi"], ["F. Boshqaruv xarajatlarini 30% qisqartirish", "+1,1 mlrd", "Bo'sh shtatlar va xizmat avtomobillari"]] }],
   q: { k: "choice", p: "Qaysi to'plamni taklif qilasiz?", o: [
    { t: "B + C", ok: false, w: "9,5 mlrd: teshik yopiladi, lekin 11 ta maktab yana bir qishni oqayotgan tom ostida o'tkazadi. Ijtimoiy xarajatni kesish eng oxirgi chora bo'lishi kerak." },
    { t: "A + B + F", ok: true, w: "2,4 + 5,5 + 1,1 = 9,0 mlrd: teshik to'liq yopiladi, maktab va kasalxonaga tegilmaydi. Faqat B bir martalik ekanini yodda tuting: 2028-yilda bu 5,5 mlrd yana kerak bo'ladi." },
    { t: "A + D + E", ok: false, w: "2,4 + 1,5 − 1,5 = 2,4 mlrd. LED keyingi yillarda tejaydi, lekin birinchi yili pul talab qiladi. Teshik yopilmaydi." },
    { t: "B + D + F", ok: false, w: "5,5 + 1,5 + 1,1 = 8,1 mlrd: teshik to'liq yopilmaydi, ustiga biznesga yuk tushadi." }] } },
  { t: "Hokimga xizmat xati yozing", brief: "Hokim uzun hisobot o'qimaydi. 5–7 jumlada yozing: teshik qancha, nimani taklif qilasiz, qanday xavf bor va keyingi yil uchun nima qilish kerak.", mat: [],
   q: { k: "text", p: "Xizmat xati matni", min: 250,
    model: "Hurmatli hokim! Transfert 3 mlrd so'mga qisqargani sababli 2027-yil budjeti tanqisligi 9,0 mlrd so'mga yetdi. Uni ijtimoiy xarajatlarga tegmasdan yopishni taklif qilamiz: kadastrda yo'q 3 400 ta uyni hisobga olish (+2,4 mlrd), bo'sh 120 ga yerni auksionga chiqarish (+5,5 mlrd) va boshqaruv xarajatlarini 30% qisqartirish (+1,1 mlrd). Maktablar ta'miri va sog'liqni saqlash xarajatlari o'zgarmaydi. Asosiy xavf: auksion daromadi bir martalik, 2028-yilda bu 5,5 mlrd yana kerak bo'ladi. Shuning uchun 2027-yil ichida doimiy daromad manbalarini kengaytirish rejasini tayyorlashni so'raymiz: mol-mulk bazasini to'liq inventarizatsiya qilish va ko'cha chiroqlarini LEDga bosqichma-bosqich o'tkazish.",
    rub: ["Tanqislik summasi aniq ko'rsatilgan (9 mlrd)", "Har bir chora va uning summasi yozilgan", "Maktab va sog'liqni saqlash xarajatlari himoya qilingani aytilgan", "Auksion daromadi bir martalik ekani xavf sifatida ko'rsatilgan", "Keyingi yil uchun doimiy yechim taklif qilingan", "Matn qisqa: 7 jumladan oshmagan"] } }
 ] },

{ id: "kredit", f: "bank", t: "Novvoyxonaga kredit: berasizmi?", lvl: "O'rta", time: "40–55 daqiqa", skills: ["Moliyaviy tahlil", "Risk baholash", "Kredit xulosasi"], jobs: ["Kredit mutaxassisi", "Risk tahlilchisi"],
 sum: "Oilaviy novvoyxona yangi pech uchun 180 mln so'm so'ramoqda. Pul oqimini hisoblang, hujjatlardagi xavflarni toping va kredit qo'mitasiga xulosa yozing.",
 intro: ["Siz tijorat bankining kichik biznes bo'limida kredit mutaxassisisiz. «Non uyi» oilaviy korxonasi yangi tandir-pech uchun 180 mln so'm so'radi: 24 oyga, yillik 24% bilan. Oylik to'lov 9,5 mln so'm bo'ladi.", "Bankning ichki qoidasi: mijozning barcha kredit to'lovlari oylik sof pul oqimining 70% idan oshmasligi kerak. Mijozda allaqachon avtomashina krediti bor: oyiga 2,0 mln so'm."],
 tasks: [
  { t: "Pech bilan pul oqimini hisoblang", brief: "Direktor: «Yangi pech bilan tushum 25% oshadi». Tekshirdingiz: xom ashyo ham 25% oshadi, elektr 2 mln so'mga qimmatlaydi, soliq tushumning 4% i bo'lib qoladi. Ish haqi va ijara o'zgarmaydi.",
   mat: [{ k: "table", cap: "Oxirgi 6 oy o'rtachasi (mln so'm, oyiga)", h: ["Ko'rsatkich", "Hozir"], r: [["Tushum", "96,0"], ["Xom ashyo (un, yog', tuz)", "52,0"], ["Ish haqi", "18,0"], ["Ijara", "6,0"], ["Kommunal (elektr, gaz)", "5,0"], ["Soliq (tushumning 4%)", "3,84"], ["Sof pul oqimi", "11,16"]] }],
   q: { k: "num", p: "Pech ishga tushgach, oylik sof pul oqimi necha mln so'm bo'ladi?", unit: "mln so'm", a: 19.2, tol: 0.15, ex: "Tushum: 96 × 1,25 = 120. Xom ashyo: 52 × 1,25 = 65. Kommunal: 5 + 2 = 7. Soliq: 120 × 4% = 4,8. Xarajat: 65 + 18 + 6 + 7 + 4,8 = 100,8. Sof pul oqimi: 120 − 100,8 = 19,2 mln so'm. Barcha kredit to'lovlari 9,5 + 2,0 = 11,5 mln, bu pul oqimining 60% i: bank qoidasi bajariladi. Pech bo'lmasa esa 11,5 / 11,16 = 103%: mijoz to'lay olmaydi." } },
  { t: "Hujjatlardagi xavflarni baholang", brief: "Mijozning hujjatlarini tekshirdingiz. To'rtta topilma bor.",
   mat: [{ k: "table", cap: "Hujjatlarni tekshirish natijasi", h: ["Hujjat", "Topilma"], r: [["Ijara shartnomasi", "Sex binosi ijarasi 8 oydan keyin tugaydi, uzaytirish kelishilmagan"], ["Garov", "Faqat yangi pech: bozor qiymati 150 mln so'm (kredit 180 mln)"], ["Kredit tarixi", "2 yil oldin 12 kunlik kechikish, hozir qarzdorlik yo'q"], ["Tushumni tasdiqlash", "Kassa daftarida 96 mln, bank hisobi orqali 61 mln o'tgan, qolgani naqd"]] }],
   q: { k: "choice", p: "Kredit qo'mitasiga qanday qaror taklif qilasiz?", o: [
    { t: "Rad etish: hozirgi pul oqimi to'lovni ko'tarmaydi", ok: false, w: "Hozir ko'tarmaydi, lekin kredit aynan pul oqimini oshirish uchun olinmoqda. Pech bilan yuk 60% chiqdi. Rad etish asosli emas, xavfni shartlar bilan kamaytirish mumkin." },
    { t: "Shartli ma'qullash: ijara kamida 24 oyga uzaytirilsin, qo'shimcha garov qo'yilsin, tushum bank hisobi orqali o'tsin", ok: true, w: "To'g'ri. Uchta xavf bor: ijara kredit muddatidan oldin tugaydi, garov kreditdan arzon, tushumning uchdan biri tasdiqlanmagan. Har biriga shart qo'yilsa, kredit xavfsizroq bo'ladi. Eski 12 kunlik kechikish to'siq emas." },
    { t: "Ma'qullash: pech garov sifatida yetarli", ok: false, w: "Pech 150 mln turadi, kredit 180 mln. Garov qarzni qoplamaydi, sotilganda esa ishlatilgan pech yanada arzon bo'ladi." },
    { t: "Rad etish: kredit tarixida kechikish bor", ok: false, w: "Bitta 12 kunlik kechikish 2 yil oldin bo'lgan va yopilgan. Yolg'iz o'zi rad etishga asos emas." }] } },
  { t: "Kredit qo'mitasiga xulosa", brief: "5–7 jumla: tavsiyangiz, uni asoslaydigan raqamlar, shartlar va qolgan xavf.", mat: [],
   q: { k: "text", p: "Xulosa matni", min: 250,
    model: "«Non uyi» oilaviy korxonasiga 180 mln so'm, 24 oyga kredit berishni shartli ma'qullashni taklif qilaman. Hozirgi pul oqimi (11,2 mln) to'lovlarni ko'tarmaydi, lekin pech ishga tushgach sof pul oqimi 19,2 mln so'mga yetadi va barcha kredit to'lovlari (11,5 mln) uning 60% ini tashkil qiladi, bu bank chegarasidan (70%) past. Shartlar: sex ijarasi kamida kredit muddatigacha uzaytirilsin; pechdan tashqari qo'shimcha garov qo'yilsin, garov qiymati kreditning kamida 125% i bo'lsin; tushum bank hisobi orqali o'tsin. Asosiy xavf: tushumning 35 mln so'mi naqd va tasdiqlanmagan, prognoz shu tushumga tayanadi. Birinchi 6 oy davomida oylik tushum hisobotini kuzatishni taklif qilaman.",
    rub: ["Tavsiya aniq: shartli ma'qullash", "Pul oqimi va yuk ulushi raqamlari keltirilgan (19,2 mln, 60%)", "Ijara muddati bo'yicha shart bor", "Garov yetishmasligi va qo'shimcha garov aytilgan", "Naqd tushum tasdiqlanmagani xavf sifatida ko'rsatilgan", "Kuzatuv (monitoring) taklif qilingan"] } }
 ] },

{ id: "bogcha", f: "davlat", t: "Yangi bog'cha qaysi mahallaga kerak?", lvl: "Boshlang'ich", time: "35–45 daqiqa", skills: ["Ma'lumot tahlili", "Ustuvorlik belgilash", "Asoslash"], jobs: ["Hokimlik mutaxassisi", "Hududiy rivojlanish tahlilchisi"],
 sum: "Tumanda bitta yangi bog'cha qurishga pul bor. To'rt mahalla ma'lumotlarini solishtiring, joyni tanlang va qaroringizni hokim yig'ilishida asoslang.",
 intro: ["Siz Bog'iston tumani hokimligida ijtimoiy soha bo'yicha mutaxassissiz. 2027-yil budjetida 240 o'rinli bitta davlat bog'chasi uchun 8,5 mlrd so'm ajratildi.", "To'rt mahalla raisi bog'cha o'zlarida bo'lishini so'rab murojaat qildi. Hokim raqamlarga asoslangan taklif kutmoqda."],
 tasks: [
  { t: "Qamrovni hisoblang", brief: "Qamrov: mahalladagi bog'cha o'rinlari 3–6 yoshli bolalar soniga nisbatan necha foiz.",
   mat: [{ k: "table", cap: "Mahallalar bo'yicha ma'lumot", h: ["Mahalla", "3–6 yoshli bolalar", "Mavjud o'rinlar", "Eng yaqin bog'chagacha", "Bo'sh yer"], r: [["Navro'z", "640", "260", "0,8 km", "0,6 ga, maktab yonida"], ["Bog'bon", "410", "300", "0,5 km", "0,4 ga"], ["Yangiobod", "720", "180", "3,2 km", "0,9 ga, suv va kanalizatsiya yo'q"], ["Do'stlik", "350", "120", "2,1 km", "Yo'q"]] }],
   q: { k: "num", p: "Yangiobod mahallasida qamrov necha foiz?", unit: "%", a: 25, tol: 0.5, ex: "180 / 720 = 0,25, ya'ni 25%. Solishtirish uchun: Navro'z 40,6%, Bog'bon 73,2%, Do'stlik 34,3%. Yangiobodda har to'rt boladan uchtasi bog'chaga bormaydi, eng yaqin bog'cha esa 3,2 km uzoqda." } },
  { t: "Joyni tanlang", brief: "Bog'cha 240 o'rinli. Yer tayyor bo'lsa narxi 8,5 mlrd so'm. Yangiobodda yerni suv va kanalizatsiyaga ulash uchun yana 1,4 mlrd kerak, viloyat bu farqni qoplashga rozi.", mat: [],
   q: { k: "choice", p: "Bog'chani qayerga qurishni taklif qilasiz?", o: [
    { t: "Navro'z: yer tayyor, qo'shimcha xarajat yo'q", ok: false, w: "Arzonroq, lekin Navro'zda qamrov 40,6% va bog'cha 0,8 km da bor. Yangiobodda 540 bola o'rinsiz, eng yaqin bog'cha 3,2 km uzoqda. Navro'z keyingi navbatda bo'lishi mumkin." },
    { t: "Yangiobod: eng past qamrov va eng uzoq masofa", ok: true, w: "To'g'ri. Qurilgandan keyin qamrov (180 + 240) / 720 = 58% ga ko'tariladi. Qo'shimcha 1,4 mlrd viloyat hisobidan, jami 9,9 mlrd." },
    { t: "Do'stlik: bolalar kam, lekin qamrov past", ok: false, w: "Do'stlikda bo'sh yer yo'q, bog'cha qurib bo'lmaydi. U yerga arzonroq yechim kerak: oilaviy bog'cha guruhlari yoki bino ijarasi." },
    { t: "Bog'bon: eng ko'p o'rin shu yerda bor", ok: false, w: "Bog'bonda qamrov allaqachon 73%. Yangi bog'cha eng kam kerak bo'lgan joy shu." }] } },
  { t: "Qaroringizni asoslang", brief: "Yig'ilishda to'rtala mahalla raisi o'tiradi. 5–7 jumlali nutq yozing: nega aynan shu mahalla va qolganlar uchun nima qilinadi.", mat: [],
   q: { k: "text", p: "Yig'ilish uchun nutq", min: 250,
    model: "Bog'chani Yangiobod mahallasida qurishni taklif qilamiz. U yerda 720 nafar 3–6 yoshli bolaga atigi 180 o'rin bor, qamrov 25%, eng yaqin bog'cha esa 3,2 km uzoqda. Yangi 240 o'rin qamrovni 58% ga ko'taradi. Yerni suv va kanalizatsiyaga ulash uchun qo'shimcha 1,4 mlrd so'm kerak, viloyat buni qoplashga rozi, jami 9,9 mlrd. Navro'zda qamrov 41%: bu mahalla keyingi yilgi dasturga birinchi bo'lib kiritiladi, maktab yonidagi 0,6 ga yer saqlab qolinadi. Do'stlikda yer yo'q, shuning uchun u yerda 2027-yildayoq oilaviy bog'cha guruhlarini ochish va bino ijarasini ko'rib chiqishni taklif qilamiz.",
    rub: ["Tanlangan mahalla va uning qamrovi (25%) aytilgan", "Masofa (3,2 km) dalil sifatida keltirilgan", "Qurilgandan keyingi qamrov hisoblangan (taxminan 58%)", "Qo'shimcha 1,4 mlrd va uni kim qoplashi aytilgan", "Navro'z uchun keyingi qadam bor", "Do'stlik uchun arzon yechim taklif qilingan"] } }
 ] },

{ id: "sinf", f: "talim", t: "8-B sinf: matematika natijasi nega tushdi?", lvl: "Boshlang'ich", time: "35–45 daqiqa", skills: ["Natijalar tahlili", "Sabab topish", "Reja tuzish"], jobs: ["O'qituvchi", "Metodist"],
 sum: "Ikkinchi chorakda sinfning matematika natijasi keskin tushdi. Mavzular bo'yicha ballarni tahlil qiling, asosiy sababni toping va 3 haftalik tiklash rejasini yozing.",
 intro: ["Siz maktabda matematika o'qituvchisisiz va yangi chorakdan 8-B sinfni qabul qildingiz. Direktor o'rinbosari sinfning 2-chorak natijalarini stolingizga qo'ydi: «Ota-onalar xavotirda. Nima bo'lganini va nima qilishimizni tushuntiring».", "Sinfda 30 nafar o'quvchi. Noyabrda sinfning oldingi matematika o'qituvchisi 3 hafta kasal bo'lgan, darslarni boshqa fan o'qituvchisi o'tgan."],
 tasks: [
  { t: "O'zgarishni hisoblang", brief: "Har chorakda bitta nazorat ishi: to'rt mavzu, har biri teng og'irlikda.",
   mat: [{ k: "table", cap: "Nazorat ishi: mavzular bo'yicha o'rtacha natija (%)", h: ["Mavzu", "1-chorak", "2-chorak"], r: [["Kasrlar", "72", "70"], ["Chiziqli tenglamalar", "68", "41"], ["Geometriya: uchburchaklar", "64", "62"], ["Matnli masalalar", "55", "52"]] },
         { k: "table", cap: "Qo'shimcha ma'lumot", h: ["Ko'rsatkich", "1-chorak", "2-chorak"], r: [["Davomat", "94%", "86%"], ["40% dan past natija olganlar", "3 nafar", "9 nafar"]] }],
   q: { k: "num", p: "Sinfning umumiy o'rtacha natijasi necha foiz punktga tushgan?", unit: "punkt", a: 8.5, tol: 0.1, ex: "1-chorak: (72 + 68 + 64 + 55) / 4 = 64,75%. 2-chorak: (70 + 41 + 62 + 52) / 4 = 56,25%. Farq: 8,5 punkt. Yo'qotishning katta qismi bitta mavzuda: tenglamalar 27 punktga tushgan, qolgan uch mavzu 2–3 punkt." } },
  { t: "Asosiy sababni toping", brief: "Bitta asosiy sababni tanlang. Raqamlar nimani ko'rsatayotganiga e'tibor bering.", mat: [],
   q: { k: "choice", p: "Natija tushishining asosiy sababi nima?", o: [
    { t: "O'quvchilar dangasa bo'lib qolgan", ok: false, w: "Unda hamma mavzu tushgan bo'lardi. Kasrlar, geometriya va masalalar deyarli o'zgarmagan." },
    { t: "Tenglamalar mavzusi o'qituvchi yo'qligida o'tilgan: sinfda bilim bo'shlig'i paydo bo'lgan", ok: true, w: "To'g'ri. Tenglamalar noyabrda, aynan o'sha 3 haftada o'tilgan. Bitta mavzu 27 punkt tushgan, qolganlari barqaror." },
    { t: "Davomat tushgani", ok: false, w: "Davomat ham ta'sir qilgan, lekin u barcha mavzularga teng ta'sir qilardi. Asosiy sabab bitta mavzuga bog'liq." },
    { t: "Nazorat ishi juda qiyin bo'lgan", ok: false, w: "Ish to'rt mavzudan iborat edi va uchtasida natija avvalgidek. Qiyinlik bitta mavzuda, testning o'zida emas." }] } },
  { t: "3 haftalik tiklash rejasi", brief: "Direktor o'rinbosari va ota-onalar uchun qisqa reja: nima qilinadi, kim bilan, qachon va natija qanday o'lchanadi.", mat: [],
   q: { k: "text", p: "Tiklash rejasi", min: 250,
    model: "1-hafta: tenglamalar bo'yicha 15 daqiqalik diagnostika testi o'tkazaman va har bir o'quvchi qaysi qadamda xato qilishini aniqlayman. 1–2-haftalar: mavzuni qayta o'tish uchun har darsning 20 daqiqasini ajrataman, qolgan vaqt yangi mavzuga. 40% dan past natija olgan 9 nafar o'quvchi uchun haftada 2 marta darsdan keyin 30 daqiqalik guruh mashg'uloti, kuchli o'quvchilardan juft-yordamchi tayinlayman. Ota-onalarga sinf guruhida reja va uyda bajariladigan 10 ta masalani yuboraman. Davomati past o'quvchilar bilan sinf rahbari alohida gaplashadi. 3-hafta oxirida qayta nazorat: maqsad tenglamalar bo'yicha kamida 60%.",
    rub: ["Diagnostika bilan boshlangan", "Tenglamalar mavzusini qayta o'tish vaqti aniq", "9 nafar past natijali o'quvchi uchun alohida yordam", "Ota-onalar bilan aloqa rejasi bor", "Davomat masalasi hisobga olingan", "Natijani o'lchash: sana va maqsadli ball"] } }
 ] },

{ id: "navbat", f: "sogliq", t: "Poliklinikada ertalabki navbat", lvl: "O'rta", time: "40–50 daqiqa", skills: ["Oqim tahlili", "Jarayonni qayta qurish", "Boshqaruv qarori"], jobs: ["Poliklinika menejeri", "Oilaviy shifokor"],
 sum: "Ertalab bemorlar 3 soatgacha navbatda turibdi. Bemorlar oqimini hisoblang, eng samarali chorani tanlang va bosh shifokorga reja yozing.",
 intro: ["Siz oilaviy poliklinikada bosh shifokor o'rinbosarisiz. Shikoyatlar ko'paydi: ertalab bemorlar yo'lakda 2–3 soat kutishmoqda, keksalar o'tirishga joy topolmaydi.", "Qabulda 3 nafar oilaviy shifokor ishlaydi. Har biri soatiga 4 bemorni qabul qiladi (15 daqiqadan). Qabul 08:00 dan 13:00 gacha."],
 tasks: [
  { t: "Navbatni hisoblang", brief: "Bir haftalik kuzatuv: bemorlar soat bo'yicha qachon keladi. Shifokorlar soatiga jami 12 bemorni qabul qiladi.",
   mat: [{ k: "table", cap: "Bemorlar kelishi, o'rtacha ish kuni", h: ["Vaqt", "Kelgan bemorlar"], r: [["08:00–09:00", "42"], ["09:00–10:00", "30"], ["10:00–11:00", "18"], ["11:00–12:00", "12"], ["12:00–13:00", "6"], ["Jami", "108"]] },
         { k: "table", cap: "Tashrif sabablari", h: ["Sabab", "Ulush"], r: [["Kasallik bo'yicha qabul", "60%"], ["Ma'lumotnoma (spravka) olish", "25%"], ["Retseptni yangilash", "15%"]] }],
   q: { k: "num", p: "Soat 13:00 da navbatda nechta bemor qabul qilinmay qoladi?", unit: "bemor", a: 48, tol: 0, ex: "Har soat: navbat = oldingi navbat + kelganlar − 12. 09:00 da 42 − 12 = 30; 10:00 da 30 + 30 − 12 = 48; 11:00 da 48 + 18 − 12 = 54; 12:00 da 54 + 12 − 12 = 54; 13:00 da 54 + 6 − 12 = 48. 5 soatda 108 bemor keladi, shifokorlar esa 60 tasini qabul qila oladi." } },
  { t: "Eng samarali chorani tanlang", brief: "Budjet cheklangan: yangi shifokor ishga olish qimmat, shifokor topish ham qiyin.", mat: [],
   q: { k: "choice", p: "Qaysi chora navbatni eng ko'p qisqartiradi?", o: [
    { t: "To'rtinchi shifokorni ishga olish", ok: false, w: "Quvvat 60 dan 80 ga oshadi, lekin 108 bemorga baribir yetmaydi va bu eng qimmat yo'l." },
    { t: "Spravka va retseptlarni hamshiraga va onlayn xizmatga o'tkazish, qabulga oldindan yozish", ok: true, w: "To'g'ri. Bemorlarning 40% i (43 kishi) shifokor ko'rigiga muhtoj emas. Shifokorga 65 bemor qoladi, oldindan yozilish ularni 5 soatga teng taqsimlaydi va ertalabki to'planish yo'qoladi." },
    { t: "Qabulni soat 07:00 dan boshlash", ok: false, w: "Bir soat qo'shiladi (+12 bemor), lekin bemorlar shunchaki ertaroq kela boshlaydi. Muammo ildizi o'zgarmaydi." },
    { t: "Har bir bemorga 10 daqiqa ajratish", ok: false, w: "Quvvat oshadi, lekin qabul sifati tushadi: 10 daqiqada ko'rik va maslahatga ulgurib bo'lmaydi." }] } },
  { t: "Bosh shifokorga reja", brief: "Bir oyda navbatni qisqartirish rejasi, 5–7 jumla: nima o'zgaradi, kim nimaga javob beradi, natija qanday o'lchanadi.", mat: [],
   q: { k: "text", p: "Reja matni", min: 250,
    model: "Ertalab 5 soatda 108 bemor keladi, shifokorlar esa 60 tasini qabul qila oladi: 13:00 da 48 bemor navbatda qoladi. Bemorlarning 40% i spravka va retsept uchun keladi, ularga shifokor ko'rigi shart emas. Birinchi haftadan spravka va retseptlarni alohida xonada hamshira beradi, retseptni yangilashni onlayn ham qilish mumkin bo'ladi. Shifokor qabuliga oldindan yozilish joriy qilinadi: registraturaga telefon orqali va onlayn, har 15 daqiqaga bitta bemor. Keksalar uchun telefon orqali yozilish va kutish zalida joy saqlanadi. Har hafta o'rtacha kutish vaqtini o'lchaymiz, maqsad bir oyda 30 daqiqadan kam.",
    rub: ["Muammo raqamlarda (108 va 60, 48 kishi)", "Talab qismlarga ajratilgan (40% shifokorsiz)", "Hamshira roli va onlayn xizmat aytilgan", "Oldindan yozilish tizimi taklif qilingan", "Keksalar va internetdan foydalanmaydiganlar hisobga olingan", "O'lchanadigan maqsad bor (kutish vaqti)"] } }
 ] },

{ id: "tolov", f: "it", t: "Ilovada pul ikki marta yechilyapti", lvl: "O'rta", time: "40–50 daqiqa", skills: ["Loglarni tahlil qilish", "Sababni aniqlash", "Incident hisoboti"], jobs: ["Dasturchi", "QA muhandisi"],
 sum: "Kommunal to'lov ilovasida ayrim foydalanuvchilardan pul ikki marta yechildi. Ta'sir ko'lamini hisoblang, loglardan sababni toping va incident hisobotini yozing.",
 intro: ["Siz kommunal to'lovlar ilovasini ishlab chiqadigan jamoada backend dasturchisiz. Ikki kunda qo'llab-quvvatlash xizmatiga 37 ta shikoyat keldi: «Gaz uchun to'ladim, kartamdan ikki marta yechildi».", "Jamoa rahbari: «Sababni toping, nima qilishimizni ayting. Ertaga ertalab rahbariyatga hisobot beramiz»."],
 tasks: [
  { t: "Ta'sir ko'lamini hisoblang", brief: "Shikoyatlar va to'lov loglarini solishtirdingiz: shikoyat qilgan 37 kishining hammasida haqiqatan ikkita bir xil to'lov bor.",
   mat: [{ k: "table", cap: "Ikki kunlik statistika", h: ["Ko'rsatkich", "Qiymat"], r: [["Jami to'lovlar", "1 850"], ["Ikki marta yechilgan to'lovlar", "37"], ["O'rtacha to'lov summasi", "210 000 so'm"]] }],
   q: { k: "num", p: "To'lovlarning necha foizi ikki marta yechilgan?", unit: "%", a: 2, tol: 0.05, ex: "37 / 1 850 = 0,02, ya'ni 2%. Foydalanuvchilardan ortiqcha yechilgan pul: 37 × 210 000 = 7,77 mln so'm. Uni qaytarish kerak." } },
  { t: "Sababni toping", brief: "Ikki marta yechilgan to'lovlardan birining logi. Vaqt, so'rov va javobga e'tibor bering.",
   mat: [{ k: "log", cap: "payment-service log, 19:42 (soddalashtirilgan)", l: ["19:42:03.120  POST /pay  user=58213  amount=210000  order=G-77812", "19:42:03.140  -> provider: charge request sent", "19:42:13.140  ! client timeout after 10 s, retrying (1/3)", "19:42:13.160  POST /pay  user=58213  amount=210000  order=G-77812", "19:42:13.180  -> provider: charge request sent", "19:42:15.050  <- provider: charge OK  txn=P-901233  (first request, 12 s)", "19:42:16.410  <- provider: charge OK  txn=P-901247  (second request)", "19:42:16.430  order G-77812 marked PAID twice"] },
         { k: "table", cap: "Provayder javob vaqti, soat bo'yicha", h: ["Vaqt", "O'rtacha javob", "10 s dan oshgan"], r: [["09:00–12:00", "2,1 s", "0,1%"], ["12:00–19:00", "3,4 s", "0,4%"], ["19:00–21:00", "9,8 s", "6,5%"]] }],
   q: { k: "choice", p: "Ikki marta yechilishning asosiy sababi nima?", o: [
    { t: "To'lov provayderi xatoligi: u bitta so'rovni ikki marta bajargan", ok: false, w: "Logda ikkita alohida so'rov bor (P-901233 va P-901247). Provayder har birini bir marta bajargan." },
    { t: "Ilova 10 soniyada javob kelmasa so'rovni takrorlaydi, server esa bir xil buyurtmaga ikkinchi to'lovni rad etmaydi", ok: true, w: "To'g'ri. Kechqurun provayder sekinlashadi, ilova taymaut bo'lib qayta yuboradi. Bir xil buyurtma uchun idempotentlik kaliti yo'q, shuning uchun ikkala so'rov ham pul yechadi." },
    { t: "Foydalanuvchilar «To'lash» tugmasini ikki marta bosgan", ok: false, w: "Logda qayta urinish ilovaning o'zidan: «client timeout after 10 s, retrying». Foydalanuvchi aybdor emas." },
    { t: "Internet sekin ishlagan", ok: false, w: "Sekinlik provayder tomonida va faqat kechqurun. Bu muammoni kuchaytiradi, lekin asosiy xato takroriy so'rovni ajrata olmaslikda." }] } },
  { t: "Incident hisoboti", brief: "Rahbariyat uchun 5–7 jumla: nima bo'ldi, kimga ta'sir qildi, hozir nima qilindi va qanday qilib takrorlanmasligi ta'minlanadi.", mat: [],
   q: { k: "text", p: "Hisobot matni", min: 250,
    model: "Ikki kunda 1 850 ta to'lovdan 37 tasida (2%) foydalanuvchilardan pul ikki marta yechildi, jami 7,77 mln so'm. Sabab: kechki soatlarda provayder javobi 10 soniyadan oshganda ilova so'rovni avtomatik takrorlaydi, server esa bir xil buyurtmaga ikkinchi to'lovni rad etmaydi. Bugun avtomatik takrorlash o'chirildi va taymaut 30 soniyaga uzaytirildi. Ortiqcha yechilgan pul 37 foydalanuvchiga 3 ish kuni ichida qaytariladi, ularga SMS bilan xabar beriladi. Doimiy yechim: har bir buyurtmaga idempotentlik kaliti qo'shiladi, server bir buyurtmaga faqat bitta muvaffaqiyatli to'lovni qabul qiladi; bu hafta oxirigacha chiqadi. Ikki marta to'lov holatlari uchun avtomatik ogohlantirish sozlandi.",
    rub: ["Ko'lam raqamlarda (37 ta, 2%, summa)", "Texnik sabab aniq yozilgan", "Bugungi tezkor chora bor", "Pulni qaytarish va foydalanuvchiga xabar berish rejasi", "Doimiy yechim: idempotentlik kaliti", "Monitoring yoki ogohlantirish taklif qilingan"] } }
 ] },

{ id: "chegara", f: "logistika", t: "Chegara postida yuk mashinalari navbati", lvl: "O'rta", time: "40–55 daqiqa", skills: ["Quvvat va navbat hisobi", "Chora tanlash", "Taklif yozish"], jobs: ["Logistika menejeri", "Bojxona inspektori", "Chegarachi"],
 sum: "Avtomobil o'tkazish punktida kechqurun yuzlab yuk mashinasi navbatda qolmoqda. Navbatni hisoblang, eng tez ta'sir qiladigan chorani tanlang va taklif yozing.",
 real: [{ x: "O'zbekiston–Qozog'iston chegarasidagi postlar orqali sutkasiga o'tadigan yuk mashinalari 2021-yildagi 1 165 tadan 2026-yil noyabrida 3 130 taga yetdi.", s: "Spot, 2026-11-20", u: "https://www.spot.uz/oz/2026/11/20/uzb-kz-border/" },
        { x: "«G'ishtko'prik» posti ta'mirdan keyin 2026-yil 25-noyabrda yangilangan holda qayta ochildi.", s: "Daryo, 2026-11-25", u: "https://daryo.uz/2026/11/25/ozbekiston-va-qozogiston-chegarasidagi-gishtkoprik-va-jibek-joli-bojxona-postlari-ochildi/" }],
 intro: ["Siz avtomobil o'tkazish punktida logistika bo'yicha mutaxassissiz. Haydovchilar uyushmasi shikoyat qildi: kechqurun navbat kilometrlarga cho'ziladi, haydovchilar tunni yo'l chetida o'tkazadi.", "Postda yuk mashinalari uchun 6 ta yo'lak bor. Bitta yo'lak bitta mashinani o'rtacha 12 daqiqada tekshiradi. Post sutka davomida ishlaydi."],
 tasks: [
  { t: "Kun oxiridagi navbatni hisoblang", brief: "Bir yo'lak soatiga 5 ta mashina o'tkazadi, 6 ta yo'lak soatiga 30 ta. Kun boshida (00:00) navbat yo'q.",
   mat: [{ k: "table", cap: "Yuk mashinalari kelishi, o'rtacha sutka", h: ["Vaqt", "Kelgan mashinalar", "Soatiga"], r: [["00:00–06:00", "60", "10"], ["06:00–12:00", "240", "40"], ["12:00–18:00", "270", "45"], ["18:00–24:00", "150", "25"], ["Sutka", "720", ""]] }],
   q: { k: "num", p: "Soat 24:00 da navbatda nechta mashina qoladi?", unit: "mashina", a: 120, tol: 0, ex: "Har 6 soatda post 180 ta mashina o'tkazadi. 00–06: 60 keldi, hammasi o'tdi, navbat 0. 06–12: 240 − 180 = 60. 12–18: 60 + 270 − 180 = 150. 18–24: 150 + 150 − 180 = 120. Sutkada 720 mashina keladi va post 720 tasini o'tkaza oladi, lekin deyarli hammasi kunduzi keladi: tunda yo'laklar bo'sh turadi." } },
  { t: "Eng tez ta'sir qiladigan chorani tanlang", brief: "Choralarni narxi va qancha vaqtda ishga tushishi bo'yicha solishtiring.",
   mat: [{ k: "table", cap: "Taklif qilingan choralar", h: ["Chora", "Narxi", "Ishga tushadi"], r: [["Yana 2 ta yo'lak qurish", "Yuqori", "1–2 yilda"], ["Elektron navbat: haydovchi kelish vaqtini oldindan band qiladi", "Past", "2–3 oyda"], ["Ishonchli tashuvchilarga «yashil yo'lak»", "Past", "6 oyda"], ["Tunda tekshiruvni to'xtatish", "Yo'q", "Darhol"]] }],
   q: { k: "choice", p: "Qaysi chora navbatni eng tez va arzon kamaytiradi?", o: [
    { t: "Yana 2 ta yo'lak qurish", ok: false, w: "Quvvat soatiga 40 taga oshadi va navbat deyarli yo'qoladi, lekin qurilish 1–2 yil va katta pul. Muammo quvvatda emas, kelish vaqtida." },
    { t: "Elektron navbat: kelish vaqtini sutka bo'ylab taqsimlash", ok: true, w: "To'g'ri. Sutkalik quvvat (720) kelayotgan mashinalarga teng. Kunduzgi mashinalarning bir qismi tunga o'tsa, navbat deyarli yo'qoladi va yangi yo'lak shart bo'lmaydi." },
    { t: "Ishonchli tashuvchilarga «yashil yo'lak»", ok: false, w: "Foydali: ishonchli tashuvchilarni tez o'tkazadi. Lekin u 6 oyda ishga tushadi va kunduzgi to'planishni yolg'iz o'zi hal qilmaydi. Elektron navbatdan keyingi qadam." },
    { t: "Tunda tekshiruvni to'xtatish", ok: false, w: "Aksincha: tun eng bo'sh vaqt. To'xtatsa, kunduzgi navbat yanada uzayadi." }] } },
  { t: "Taklif yozing", brief: "Post rahbariyati va haydovchilar uyushmasi uchun 5–7 jumlali taklif.", mat: [],
   q: { k: "text", p: "Taklif matni", min: 250,
    model: "Postga sutkasiga 720 ta yuk mashinasi keladi va post ham 720 tasini o'tkaza oladi, lekin mashinalarning 90% dan ortig'i soat 06:00 dan 24:00 gacha keladi. Natijada soat 18:00 da navbatda 150 ta mashina to'planadi va yarim tunda ham 120 tasi qoladi, tunda esa yo'laklar bo'sh. Taklif: 2–3 oy ichida elektron navbat joriy qilinsin, haydovchi kelish vaqtini oldindan band qiladi, tungi vaqtni band qilganlar ustuvor o'tadi. Qo'shni davlat posti bilan navbat jadvali kelishiladi, aks holda mashinalar narigi tomonda to'planadi. Ikkinchi bosqichda ishonchli tashuvchilar uchun «yashil yo'lak» ochiladi. Natija har hafta o'lchanadi: o'rtacha kutish vaqti va soat 18:00 dagi navbat.",
    rub: ["Sabab: quvvat yetarli, lekin kelish kunduzi to'planadi", "Navbat raqamlari keltirilgan (150 va 120)", "Elektron navbat asosiy chora sifatida", "Qo'shni davlat posti bilan kelishuv aytilgan", "«Yashil yo'lak» keyingi bosqich sifatida", "O'lchanadigan natija bor"] } }
 ] },

{ id: "kofe", f: "biznes", t: "Universitet yonida kofe nuqtasi", lvl: "Boshlang'ich", time: "35–45 daqiqa", skills: ["Unit-iqtisodiyot", "Narx belgilash", "Marketing rejasi"], jobs: ["Tadbirkor", "Marketolog", "Biznes tahlilchi"],
 sum: "Kichik kofe nuqtasi qachon xarajatini qoplaydi? Zararsizlik nuqtasini hisoblang, narxni tanlang va birinchi oy uchun marketing rejasini tuzing.",
 intro: ["Siz kursdoshingiz bilan universitet kirish yo'lagi yonida kichik kofe nuqtasi ochmoqchisiz. Joy topildi, kofe mashinasini lizingga olasiz.", "Oylik doimiy xarajat: ijara 8 mln, ikki barista ish haqi 9 mln, kommunal 2 mln, lizing va boshqa 1 mln, jami 20 mln so'm. Bir stakan kofening o'zgaruvchan xarajati (kofe, sut, stakan) 8 000 so'm."],
 tasks: [
  { t: "Zararsizlik nuqtasi", brief: "Rejadagi narx: bir stakan 18 000 so'm. Oyda 30 ish kuni.",
   mat: [{ k: "table", cap: "Xarajatlar (so'm)", h: ["Modda", "Summa"], r: [["Doimiy xarajat, oyiga", "20 000 000"], ["Narx, bir stakan", "18 000"], ["O'zgaruvchan xarajat, bir stakan", "8 000"]] }],
   q: { k: "num", p: "Kuniga nechta stakan sotilsa, xarajat qoplanadi?", unit: "stakan", a: 66.7, tol: 0.8, ex: "Bir stakandan qoladigan marja: 18 000 − 8 000 = 10 000 so'm. Oyiga kerak: 20 000 000 / 10 000 = 2 000 stakan. Kuniga: 2 000 / 30 ≈ 66,7, ya'ni 67 stakan." } },
  { t: "Narxni tanlang", brief: "200 nafar talaba o'rtasida so'rov o'tkazdingiz va har bir narxda kuniga taxminan nechta stakan sotilishini hisobladingiz.",
   mat: [{ k: "table", cap: "So'rov asosida prognoz", h: ["Narx", "Kuniga sotuv", "Marja"], r: [["15 000 so'm", "110 stakan", "7 000"], ["18 000 so'm", "70 stakan", "10 000"], ["22 000 so'm", "40 stakan", "14 000"]] }],
   q: { k: "choice", p: "Qaysi narx oyiga eng ko'p foyda beradi?", o: [
    { t: "15 000 so'm", ok: true, w: "To'g'ri. 110 × 30 × 7 000 = 23,1 mln, xarajatdan keyin +3,1 mln so'm. Kichik marja ko'p sotuv bilan qoplanadi." },
    { t: "18 000 so'm", ok: false, w: "70 × 30 × 10 000 = 21 mln, xarajatdan keyin atigi +1 mln so'm." },
    { t: "22 000 so'm", ok: false, w: "40 × 30 × 14 000 = 16,8 mln: 3,2 mln so'm zarar. Talabalar uchun narx yuqori." }] } },
  { t: "Birinchi oy uchun marketing rejasi", brief: "5–7 jumla: mijozingiz kim, nima taklif qilasiz, qayerda xabar berasiz va natijani qanday o'lchaysiz.", mat: [],
   q: { k: "text", p: "Marketing rejasi", min: 250,
    model: "Asosiy mijoz: ertalab 08:00–10:00 da darsga kirayotgan va tanaffusdagi talabalar. Narx 15 000 so'm, shu narxda xarajatni qoplash uchun kuniga 95 stakan kerak (20 mln / 7 000 / 30). Birinchi oy: talaba guvohnomasi bilan har 6-kofe bepul bo'ladigan sodiqlik kartasi. Xabar fakultetlarning Telegram guruhlari va talabalar kengashi orqali tarqatiladi, kirish yo'lagida ertalab namuna stakanlar beriladi. Ertalabki pik uchun oldindan buyurtma qabul qilinadi, navbat 3 daqiqadan oshmasligi kerak. Har kuni sotuv soni yoziladi: birinchi oy oxirida maqsad kuniga 100 stakan.",
    rub: ["Mijoz aniq tasvirlangan (talabalar, vaqt)", "Narx va yangi zararsizlik nuqtasi (taxminan 95 stakan)", "Sodiqlik yoki aksiya taklifi bor", "Talabalar foydalanadigan kanallar tanlangan", "Xizmat tezligi yoki sifati haqida o'ylangan", "O'lchanadigan maqsad bor"] } }
 ] },

{ id: "ijara", f: "huquq", t: "Ijara shartnomasidagi xavfli bandlar", lvl: "Boshlang'ich", time: "30–40 daqiqa", skills: ["Shartnoma tahlili", "Xavfni aniqlash", "Huquqiy yozuv"], jobs: ["Yurist", "Advokat"],
 sum: "Talaba kvartira ijarasi shartnomasini imzolashdan oldin maslahat so'radi. Xavfli bandlarni toping va ularni adolatli qilib qayta yozing.",
 note: "Shartnoma o'quv uchun tuzilgan. Haqiqiy shartnoma bo'yicha yuristga murojaat qiling.",
 intro: ["Siz yuridik klinikada amaliyot o'tayotgan talabasiz. Ikkinchi kurs talabasi Laylo kvartira ijarasi shartnomasini olib keldi: «Ertaga imzolashim kerak. Biror narsa noto'g'ri emasmi?»", "Kvartira egasi shoshiryapti va «hamma shunday shartnoma tuzadi» demoqda."],
 tasks: [
  { t: "Xavfli bandlarni toping", brief: "Shartnomani ijarachi (Laylo) nuqtai nazaridan o'qing.",
   mat: [{ k: "clauses", cap: "Uy-joy ijarasi shartnomasidan parchalar", l: ["Ijara muddati: 11 oy.", "Oylik ijara haqi 4 000 000 so'm, har oyning 5-sanasigacha to'lanadi.", "Ijaraga beruvchi ijara haqini istalgan vaqtda bir tomonlama oshirishi mumkin.", "Garov puli 4 000 000 so'm; shartnoma tugaganda ijaraga beruvchining qaroriga ko'ra qaytariladi.", "Kvartiradagi barcha ta'mir, shu jumladan suv quvurlari va elektr tarmog'i ta'miri, ijarachi hisobidan.", "Ijaraga beruvchi oldindan xabar bermasdan istalgan vaqtda kvartiraga kirishi mumkin.", "Kommunal to'lovlar hisoblagichlar bo'yicha ijarachi tomonidan to'lanadi.", "Ijarachi muddatidan oldin chiqsa, qolgan barcha oylar uchun ijara haqini to'laydi."] }],
   q: { k: "choice", p: "Qaysi bandlar ijarachi uchun xavfli? To'liq va ortiqchasiz ro'yxatni tanlang.", o: [
    { t: "3, 4, 6, 8", ok: false, w: "Deyarli. 5-band ham xavfli: quvur va elektr tarmog'i kabi asosiy ta'mir odatda mulk egasining zimmasida bo'ladi." },
    { t: "3, 4, 5, 6, 8", ok: true, w: "To'g'ri. 3: narxni bir tomonlama oshirish. 4: garov egasining xohishiga bog'liq. 5: asosiy ta'mir ijarachiga yuklangan. 6: oldindan xabarsiz kirish. 8: muddatidan oldin chiqsa butun yil uchun to'lov." },
    { t: "1, 2, 7", ok: false, w: "Bu bandlar oddiy: muddat, narx va kommunal to'lov tartibi aniq yozilgan." },
    { t: "3 va 6", ok: false, w: "Bular xavfli, lekin garov (4), ta'mir (5) va muddatidan oldin chiqish (8) ham ijarachiga katta zarar keltirishi mumkin." }] } },
  { t: "Garov bandini qayta yozing", brief: "4-band: «Garov puli 4 000 000 so'm; shartnoma tugaganda ijaraga beruvchining qaroriga ko'ra qaytariladi.»", mat: [],
   q: { k: "choice", p: "Qaysi variant ikkala tomon uchun ham adolatli?", o: [
    { t: "Garov olinmasin", ok: false, w: "Ijarachi uchun qulay, lekin egasi kvartiraga zarar yetsa himoyasiz qoladi va shartnomaga rozi bo'lmaydi." },
    { t: "Garov shartnoma tugagach 10 kun ichida qaytariladi; ushlab qolish faqat qabul-topshirish dalolatnomasida qayd etilgan va hujjat bilan tasdiqlangan zarar uchun", ok: true, w: "To'g'ri. Muddat aniq, ushlab qolish sababi va isboti ko'rsatilgan. Kirishda kvartira holatini suratga olib, dalolatnomaga ilova qilish kerak." },
    { t: "Garov ijarachining qaroriga ko'ra qaytariladi", ok: false, w: "Bu boshqa tomonga og'ish: endi egasi himoyasiz qoladi." },
    { t: "Garov ikki barobar oshirilsin, evaziga qaytarish kafolatlanadi", ok: false, w: "Ijarachiga yuk oshadi, «kafolat» esa baribir egasining qaroriga bog'liq bo'lib qoladi." }] } },
  { t: "Uchta tuzatish yozing", brief: "3, 6 va 8-bandlar uchun yangi matn va bir jumlali sabab yozing. Laylo uni kvartira egasiga yuboradi.", mat: [],
   q: { k: "text", p: "Tuzatishlar", min: 250,
    model: "3-band: «Ijara haqi shartnoma muddati davomida o'zgarmaydi. Uzaytirishda yangi narx tomonlar kelishuvi bilan belgilanadi.» Sabab: narxni bir tomonlama oshirish ijarachini istalgan payt chiqib ketishga majburlaydi. 6-band: «Ijaraga beruvchi kvartiraga ijarachi bilan oldindan kelishilgan vaqtda kiradi; avariya holatlari bundan mustasno.» Sabab: ijarachining shaxsiy hayoti va mulki himoyalanadi. 8-band: «Ijarachi muddatidan oldin chiqmoqchi bo'lsa, kamida 30 kun oldin yozma xabar beradi yoki bir oylik ijara haqini kompensatsiya sifatida to'laydi.» Sabab: egasining yo'qotishi qoplanadi, lekin ijarachi butun yil uchun to'lamaydi.",
    rub: ["3-band: narx faqat kelishuv bilan o'zgaradi", "6-band: oldindan kelishilgan vaqt, avariya istisnosi", "8-band: oldindan ogohlantirish yoki cheklangan kompensatsiya", "Har bir tuzatishga sabab yozilgan", "Matn aniq va shartnomaga qo'yishga tayyor"] } }
 ] },

{ id: "sugorish", f: "agro", t: "Tomchilatib sug'orish o'zini oqlaydimi?", lvl: "O'rta", time: "40–50 daqiqa", skills: ["Investitsiya hisobi", "Xavf tahlili", "Maslahat berish"], jobs: ["Agronom", "Fermer xo'jaligi iqtisodchisi"],
 sum: "Fermer 10 gektar uzumzorga tomchilatib sug'orish o'rnatmoqchi. O'zini oqlash muddatini hisoblang, asosiy xavfni toping va fermerga tavsiya yozing.",
 intro: ["Siz tumandagi agroxizmatlar markazida agronom-iqtisodchisiz. Fermer Hamid aka 10 gektar uzumzoriga tomchilatib sug'orish tizimini o'rnatmoqchi, lekin ikkilanyapti: «Pulim necha yilda qaytadi?»", "Hisob-kitobda keysdagi raqamlardan foydalaning."],
 tasks: [
  { t: "O'zini oqlash muddatini hisoblang", brief: "Tizim narxi va kutilayotgan foyda jadvalda. Subsidiya tizim narxining 30% ini qoplaydi.",
   mat: [{ k: "table", cap: "10 ga uzumzor, yillik hisob", h: ["Ko'rsatkich", "Qiymat"], r: [["Tizim narxi", "18 mln so'm/ga, jami 180 mln"], ["Subsidiya", "30%"], ["Suv tejash", "yiliga 8 mln so'm"], ["O'g'it tejash", "yiliga 4,5 mln so'm"], ["Hosil oshishi: 10% (12 t/ga dan 13,2 t/ga), narx 4 000 so'm/kg", "yiliga 48 mln so'm"], ["Qo'shimcha hosilni yig'ish xarajati", "yiliga 8 mln so'm"], ["Tizimga xizmat ko'rsatish", "yiliga 12 mln so'm"]] }],
   q: { k: "num", p: "Fermer o'z pulini necha yilda qaytaradi?", unit: "yil", a: 3.11, tol: 0.06, ex: "Fermer to'laydi: 180 × 70% = 126 mln. Yillik sof foyda: 8 + 4,5 + 48 − 8 − 12 = 40,5 mln. O'zini oqlash: 126 / 40,5 ≈ 3,1 yil." } },
  { t: "Asosiy xavfni toping", brief: "Hisob-kitobdagi qaysi taxmin noto'g'ri chiqsa, loyiha eng ko'p zarar ko'radi?", mat: [],
   q: { k: "choice", p: "Eng katta xavf qaysi?", o: [
    { t: "Hosil kutilganidek oshmasa", ok: true, w: "To'g'ri. Foydaning asosiy qismi hosil oshishidan. Hosil oshmasa, yillik natija 8 + 4,5 − 12 = 0,5 mln: tizim deyarli hech qachon o'zini oqlamaydi." },
    { t: "Suv narxi 20% oshsa", ok: false, w: "Aksincha: suv qimmatlasa, tejalgan suv qimmatroq bo'ladi va loyiha tezroq o'zini oqlaydi." },
    { t: "Subsidiya 30% emas, 20% bo'lsa", ok: false, w: "Fermer 144 mln to'laydi, muddat 3,6 yilga cho'ziladi. Yoqimsiz, lekin loyiha baribir o'zini oqlaydi." },
    { t: "Uzum narxi 10% tushsa", ok: false, w: "Hosil oshishidan foyda 43,2 mln ga tushadi, muddat taxminan 3,5 yil. Ta'sir bor, lekin hal qiluvchi emas." }] } },
  { t: "Fermerga tavsiya", brief: "Hamid aka bilan suhbat uchun 5–7 jumla: hisob, xavf va nima qilish kerakligi oddiy tilda.", mat: [],
   q: { k: "text", p: "Tavsiya matni", min: 250,
    model: "Hamid aka, hisobimizcha subsidiya bilan siz 126 mln so'm to'laysiz va tizim yiliga taxminan 40 mln sof foyda beradi: pul 3 yildan sal ko'proqda qaytadi. Lekin bu foydaning deyarli hammasi hosil 10% oshishiga bog'liq. Hosil oshmasa, suv va o'g'it tejashi xizmat xarajatini zo'rg'a qoplaydi. Shuning uchun avval 2 gektarda sinab ko'rishni taklif qilaman: bir mavsumda hosilni sug'orish usuli bo'yicha solishtiramiz. Tizimni agronom bilan birga sozlash, o'g'itni suv bilan berish va filtrlarni tozalash hosil oshishining sharti. Natija yaxshi bo'lsa, qolgan 8 gektarni keyingi yili lizing yoki kredit bilan o'rnatamiz. Suv tejash esa yozgi suv tanqisligida qo'shni fermerlar uchun ham foydali.",
    rub: ["O'zini oqlash muddati (taxminan 3,1 yil) va fermer to'laydigan summa", "Asosiy xavf: hosil oshishi", "Sinov maydoni yoki bosqichma-bosqich o'rnatish", "Agronomik shartlar (sozlash, o'g'it, filtr)", "Moliyalashtirish yo'li aytilgan", "Oddiy, fermerga tushunarli til"] } }
 ] }
];

// ---------- registration lists ----------
const REGIONS = ["Qoraqalpog'iston Respublikasi", "Andijon viloyati", "Buxoro viloyati", "Farg'ona viloyati", "Jizzax viloyati", "Xorazm viloyati", "Namangan viloyati", "Navoiy viloyati", "Qashqadaryo viloyati", "Samarqand viloyati", "Sirdaryo viloyati", "Surxondaryo viloyati", "Toshkent viloyati", "Toshkent shahri"];
const UNIS = ["O'zbekiston Milliy universiteti", "Toshkent davlat iqtisodiyot universiteti", "Jahon iqtisodiyoti va diplomatiya universiteti", "Toshkent davlat yuridik universiteti", "Toshkent axborot texnologiyalari universiteti", "Toshkent davlat texnika universiteti", "Toshkent davlat pedagogika universiteti", "Toshkentdagi Xalqaro Vestminster universiteti", "Toshkentdagi INHA universiteti", "New Uzbekistan University", "Samarqand davlat universiteti", "Buxoro davlat universiteti", "Farg'ona davlat universiteti", "Andijon davlat universiteti", "Namangan davlat universiteti", "Qarshi davlat universiteti", "Termiz davlat universiteti", "Urganch davlat universiteti", "Qoraqalpoq davlat universiteti"];
// a major points to the fields where its graduates usually work (first = main)
const MAJORS = [
 { n: "Iqtisodiyot", f: ["iqtisod", "bank", "davlat"] },
 { n: "Moliya va moliyaviy texnologiyalar", f: ["iqtisod", "bank", "it"] },
 { n: "Bank ishi va audit", f: ["bank", "iqtisod"] },
 { n: "Buxgalteriya hisobi va audit", f: ["iqtisod", "bank", "biznes"] },
 { n: "Soliqlar va soliqqa tortish", f: ["iqtisod", "davlat"] },
 { n: "Menejment", f: ["biznes", "davlat", "sogliq"] },
 { n: "Marketing", f: ["biznes"] },
 { n: "Xalqaro iqtisodiy munosabatlar", f: ["iqtisod", "logistika", "biznes"] },
 { n: "Davlat va jamiyat boshqaruvi", f: ["davlat", "iqtisod"] },
 { n: "Yurisprudensiya", f: ["huquq", "davlat"] },
 { n: "Pedagogika va psixologiya", f: ["talim"] },
 { n: "Matematika o'qitish metodikasi", f: ["talim", "it"] },
 { n: "Boshlang'ich ta'lim", f: ["talim"] },
 { n: "Davolash ishi", f: ["sogliq"] },
 { n: "Hamshiralik ishi", f: ["sogliq"] },
 { n: "Dasturiy injiniring", f: ["it", "bank"] },
 { n: "Kompyuter injiniringi", f: ["it"] },
 { n: "Axborot xavfsizligi", f: ["it", "bank"] },
 { n: "Amaliy matematika", f: ["it", "iqtisod"] },
 { n: "Logistika", f: ["logistika", "biznes"] },
 { n: "Bojxona ishi", f: ["logistika", "davlat"] },
 { n: "Agronomiya", f: ["agro"] },
 { n: "Ekologiya va atrof-muhit muhofazasi", f: ["agro", "davlat"] },
 { n: "Suv xo'jaligi va melioratsiya", f: ["agro", "davlat"] },
 { n: "Turizm va mehmondo'stlik", f: ["biznes"] }
];
const COURSES = [["1", "1-kurs"], ["2", "2-kurs"], ["3", "3-kurs"], ["4", "4-kurs"], ["5", "Magistratura"], ["7", "Bitiruvchi"]];

// ---------- profile: levels and badges ----------
const LEVELS = [[0, "Yangi kelgan"], [50, "Stajyor"], [150, "Yosh mutaxassis"], [300, "Mutaxassis"], [500, "Katta mutaxassis"], [800, "Ekspert"]];
const BADGES = [
 { id: "qadam", n: "Birinchi qadam", d: "Birinchi topshiriqni yuboring", c: "#3949ab" },
 { id: "hisob", n: "Aniq hisob", d: "5 ta hisob topshirig'ini to'g'ri yeching", c: "#0f7c86" },
 { id: "yuz", n: "100%", d: "Keys yoki dasturni 100% bilan yakunlang", c: "#c98a00" },
 { id: "uch", n: "Ko'p qirrali", d: "3 xil sohada topshiriq bajaring", c: "#7a3e65" },
 { id: "qabul", n: "Jamoaga qabul", d: "Firma dasturiga qabul qilining", c: "#1565c0" },
 { id: "maqtov", n: "Mentor maqtovi", d: "Mentordan 90+ baho oling", c: "#d23f3f" },
 { id: "marra", n: "Marraga yetdi", d: "Firma dasturini oxirigacha bajaring", c: "#55762a" },
 { id: "taklif", n: "Suhbatga taklif", d: "Firmadan suhbatga taklif oling", c: "#b5602a" },
 { id: "seriya", n: "3 kunlik seriya", d: "3 kun ketma-ket topshiriq bajaring", c: "#3d5560" },
 { id: "oyin", n: "O'yinchi", d: "Bitta kasb o'yinini oxirigacha o'ynang", c: "#4d7a2a" }
];
const COLORS = ["#101418", "#3949ab", "#0f7c86", "#c2185b", "#55762a", "#b5602a"];

// ---------- demo partner firms (fictional, marked as samples) ----------
const MOTIV = { t: "Tanishuv: motivatsion xat", brief: "Firma haqida o'qing va 5–7 jumlada yozing: nega shu dasturni tanladingiz, o'qishingiz yoki tajribangizdan qaysi ko'nikma foydali bo'ladi va dasturdan nima kutasiz.",
 q: { k: "text", p: "Motivatsion xat", min: 200, model: "Men iqtisodiyot yo'nalishida 3-kursda o'qiyman va bu sohada real ish qanday bo'lishini ko'rmoqchiman. Kurs ishimda mahalliy budjet daromadlarini tahlil qilganman, Excel'da jadval va diagramma bilan ishlay olaman. Sizning firmangizni tanlaganimning sababi: siz yoshlarga mentor biriktirasiz va topshiriqlar haqiqiy ishga yaqin. Dastur oxirida hisob-kitobni tezroq qilishni va rahbarga qisqa xulosa yozishni o'rganmoqchiman. Keyingi yil shu sohada amaliyot o'tashni rejalashtiryapman.", rub: ["Nega aynan shu firma va soha ekani aniq", "O'qish yoki tajribadan aniq misol bor", "Dasturdan aniq kutilma yozilgan", "Qisqa, tushunarli va xatosiz"] } };
const DEMO_FIRMS = [
 { id: "f_moliya", n: "Bog'iston tumani moliya bo'limi", fields: ["iqtisod", "davlat"], region: "Toshkent viloyati", size: "35 xodim", color: "#3949ab", kind: "Davlat tashkiloti",
   about: "Tuman budjetini tuzadi, daromad va xarajatlar ijrosini kuzatadi, mahalliy soliqlar bo'yicha tahlil tayyorlaydi.", case: "budjet",
   prog: { t: "Budjet tahlili amaliyoti", about: "Tuman budjetining real masalalari: tanqislikni hisoblash, uni yopish yo'lini tanlash va mustaqil g'oya.", skills: ["Budjet tahlili", "Excel", "Xizmat xati"], min: 2, seats: 15,
     fin: { t: "Mustaqil loyiha: soliqsiz daromad g'oyasi", brief: "Tuman budjetiga soliq stavkalarini oshirmasdan qo'shimcha daromad keltiradigan bitta g'oya taklif qiling: nima, qancha, kimga ta'sir qiladi va qanday xavf bor.", model: "Tuman markazidagi 40 ta bo'sh turgan davlat binosini kichik biznesga ochiq auksion orqali ijaraga berishni taklif qilaman. O'rtacha oylik ijara 6 mln so'm bo'lsa, yiliga taxminan 2,9 mlrd so'm daromad keladi. Soliq stavkalari o'zgarmaydi, binolar ta'mirini ijarachi o'z zimmasiga oladi. Xavf: ayrim binolarga talab bo'lmasligi mumkin, shuning uchun birinchi yili 15 ta bino bilan sinab ko'rish kerak. Natija har chorakda moliya bo'limiga hisobot qilinadi.", rub: ["G'oya soliq stavkasini oshirmaydi", "Taxminiy daromad hisob-kitobi bor", "Kimga ta'sir qilishi aytilgan", "Xavf va sinov bosqichi taklif qilingan"] } } },
 { id: "f_bank", n: "Oltinsoy Bank", fields: ["bank", "iqtisod", "it"], region: "Toshkent shahri", size: "2 400 xodim", color: "#1565c0", kind: "Tijorat banki",
   about: "Kichik biznes va aholiga kredit beradigan tijorat banki. Har yili 30 ga yaqin bitiruvchini kredit va risk bo'limlariga oladi.", case: "kredit",
   prog: { t: "Kredit tahlilchisi amaliyoti", about: "Kichik biznes krediti: pul oqimini hisoblash, hujjatlardagi xavfni topish va kredit qo'mitasiga xulosa. Oxirida o'z mahsulot g'oyangiz.", skills: ["Moliyaviy tahlil", "Risk baholash", "Kredit xulosasi"], min: 3, seats: 20,
     fin: { t: "Mustaqil loyiha: talabalar uchun kredit mahsuloti", brief: "Talabalar uchun bitta kredit mahsulotini tasvirlang: maqsadi, summasi, muddati, kim olishi mumkin, qaytmaslik xavfi qanday kamaytiriladi.", model: "«Birinchi noutbuk» krediti: 3–4-kurs talabalari uchun 8 mln so'mgacha, 18 oyga. Pul do'konga to'g'ridan-to'g'ri o'tadi, naqd berilmaydi. Shart: talaba stipendiya yoki ish haqi kartasini bankda ochadi, birinchi 6 oy to'lov kamaytirilgan. Xavfni kamaytirish: ota-ona kafilligi yoki o'qish joyidan ma'lumotnoma, oylik to'lov daromadning 40% idan oshmaydi. Muvaffaqiyat o'lchovi: 90 kundan ortiq kechikkanlar ulushi 3% dan past bo'lishi.", rub: ["Mahsulot parametrlari aniq (summa, muddat, kimga)", "Qaytmaslik xavfi va uni kamaytirish yo'li bor", "Pul maqsadli ishlatilishi ta'minlangan", "O'lchanadigan maqsad bor"] } } },
 { id: "f_hokim", n: "Bog'iston tumani hokimligi", fields: ["davlat", "iqtisod", "agro"], region: "Toshkent viloyati", size: "120 xodim", color: "#0f7c86", kind: "Davlat tashkiloti",
   about: "Tumandagi ijtimoiy obyektlar, mahallalar muammolari va investitsiya loyihalari bilan shug'ullanadi.", case: "bogcha",
   prog: { t: "Hududiy rivojlanish amaliyoti", about: "Mahallalar ma'lumotini tahlil qilish, ijtimoiy obyekt joyini tanlash va o'z mahallangiz uchun loyiha pasporti.", skills: ["Ma'lumot tahlili", "Ustuvorlik belgilash", "Loyiha pasporti"], min: 1, seats: 25,
     fin: { t: "Mustaqil loyiha: mahalla muammosi pasporti", brief: "O'zingiz yashaydigan mahalladagi bitta muammoni tanlang (yo'l, suv, bog'cha, ish o'rni) va loyiha pasportini yozing: muammo raqamda, yechim, narx, mas'ul va muddat.", model: "Muammo: Yangihayot mahallasida 1,2 km ko'cha yoritilmagan, kechqurun maktab o'quvchilari qorong'ida qaytadi. Yechim: 40 ta quyosh panelli chiroq o'rnatish. Narx: bittasi taxminan 3,5 mln so'm, jami 140 mln. Mas'ul: tuman obodonlashtirish boshqarmasi va mahalla raisi. Muddat: 3 oy. Natija: kechki yoritilganlik va aholi shikoyatlari soni oyma-oy kuzatiladi.", rub: ["Muammo raqam bilan tasvirlangan", "Yechim va narx aniq", "Mas'ul va muddat ko'rsatilgan", "Natijani o'lchash usuli bor"] } } },
 { id: "f_talim", n: "Ziyokor maktablari tarmog'i", fields: ["talim"], region: "Samarqand viloyati", size: "6 ta maktab", color: "#c2185b", kind: "Xususiy maktablar",
   about: "Samarqand viloyatidagi oltita xususiy maktab. Yosh o'qituvchilarni ustoz-shogird tizimida tayyorlaydi.", case: "sinf",
   prog: { t: "Yosh o'qituvchi dasturi", about: "Sinf natijalarini tahlil qilish, sababni topish, tiklash rejasi va o'z dars rejangiz.", skills: ["Natijalar tahlili", "Reja tuzish", "Dars loyihalash"], min: 2, seats: 12,
     fin: { t: "Mustaqil loyiha: o'yin orqali dars", brief: "Chiziqli tenglamalar mavzusida 45 daqiqalik dars rejasini yozing: maqsad, boshlanish, o'yin yoki faoliyat, tekshiruv va uy vazifasi.", model: "Maqsad: o'quvchilar bir noma'lumli chiziqli tenglamani 3 qadamda yechadi. Boshlanish (5 daqiqa): «tarozi» rasmi bilan tenglik tushunchasi. Asosiy qism (25 daqiqa): «Sirli son» o'yini, jamoalar bir-biriga tenglama tuzib beradi va yechadi. Tekshiruv (10 daqiqa): 5 ta masalali qisqa test, javoblar darhol muhokama qilinadi. Uy vazifasi (5 daqiqa): hayotdan 3 ta masala tuzish va yechish.", rub: ["Dars maqsadi aniq va o'lchanadigan", "Vaqt bo'yicha bo'limlar bor", "O'quvchilar faol ishlaydigan faoliyat bor", "Tushunganini tekshirish usuli bor"] } } },
 { id: "f_klinika", n: "Sog'lom Oila klinikasi", fields: ["sogliq", "biznes"], region: "Farg'ona viloyati", size: "180 xodim", color: "#d23f3f", kind: "Xususiy klinika",
   about: "Oilaviy poliklinika va diagnostika markazi. Bemorlar oqimi va xizmat sifatini boshqarish bo'yicha yosh menejerlarni tayyorlaydi.", case: "navbat",
   prog: { t: "Klinika menejmenti amaliyoti", about: "Bemorlar oqimi va navbatni hisoblash, chora tanlash va bemorlar fikrini o'lchash rejasi.", skills: ["Oqim tahlili", "Jarayonni qayta qurish", "So'rovnoma"], min: 2, seats: 10,
     fin: { t: "Mustaqil loyiha: bemorlar fikrini o'lchash", brief: "Navbat bo'yicha o'zgarishlardan keyin bemorlar fikrini bilish uchun 5 ta savoldan iborat qisqa so'rovnoma tuzing va natijani qanday hisoblashni yozing.", model: "1) Qabulni qancha kutdingiz? (15 daqiqagacha / 15–30 / 30–60 / 1 soatdan ko'p). 2) Oldindan yozilish qulaymi? (1–5 ball). 3) Shifokor sizga yetarli vaqt ajratdimi? (ha / qisman / yo'q). 4) Kutish zalida joy bormidi? (ha / yo'q). 5) Klinikani tanishlaringizga tavsiya qilasizmi? (0–10). Har hafta kamida 100 bemordan so'raladi. Asosiy ko'rsatkichlar: 30 daqiqadan kam kutganlar ulushi va tavsiya indeksi (9–10 qo'yganlar minus 0–6 qo'yganlar).", rub: ["5 ta aniq va qisqa savol", "Javob variantlari o'lchanadigan", "So'rov hajmi va davriyligi aytilgan", "Natijani hisoblash usuli bor"] } } },
 { id: "f_it", n: "Raqamtech", fields: ["it", "bank"], region: "Toshkent shahri", size: "90 xodim", color: "#3d5560", kind: "IT kompaniya",
   about: "To'lov va kommunal xizmatlar uchun mobil ilovalar ishlab chiqaradi. Har chorakda backend va QA yo'nalishlariga stajyor oladi.", case: "tolov",
   prog: { t: "Backend dasturchi amaliyoti", about: "To'lov xatosini loglardan topish, sababni isbotlash, incident hisoboti va texnik yechim dizayni.", skills: ["Loglar tahlili", "Incident hisoboti", "Texnik dizayn"], min: 2, seats: 15,
     fin: { t: "Mustaqil loyiha: idempotentlik kaliti dizayni", brief: "Bir buyurtma uchun pul ikki marta yechilmasligi uchun idempotentlik kalitini qanday joriy qilishni 5–7 jumlada tasvirlang: kalit qayerda yaratiladi, server nima saqlaydi, takroriy so'rovga nima javob beradi.", model: "Ilova har bir to'lov tugmasi bosilganda bitta UUID yaratadi va uni Idempotency-Key sarlavhasida yuboradi; qayta urinishda o'sha kalit ishlatiladi. Server kalitni buyurtma raqami bilan birga jadvalda saqlaydi, ustunda unikal cheklov bor. Birinchi so'rov kelganda yozuv «jarayonda» holatida yaratiladi, provayder javobi kelgach natija saqlanadi. Xuddi shu kalit bilan takroriy so'rov kelsa, server provayderga bormaydi va saqlangan natijani qaytaradi. Kalitlar 24 soatdan keyin o'chiriladi. Test: taymaut va qayta urinishni avtomatik testda simulyatsiya qilish.", rub: ["Kalit mijoz tomonda yaratilishi va qayta ishlatilishi", "Serverda unikal saqlash", "Takroriy so'rovga saqlangan javob qaytarilishi", "Test yoki monitoring rejasi"] } } },
 { id: "f_logistika", n: "Karvon Logistik", fields: ["logistika", "biznes"], region: "Toshkent viloyati", size: "300 xodim", color: "#55762a", kind: "Logistika kompaniyasi",
   about: "Markaziy Osiyo bo'ylab yuk tashiydi va bojxona rasmiylashtiruvini qiladi. Chegara postlari bilan kundalik ishlaydi.", case: "chegara",
   prog: { t: "Logistika va bojxona amaliyoti", about: "Chegara postidagi navbatni hisoblash, chora tanlash va mijozga professional xat.", skills: ["Navbat hisobi", "Chora tanlash", "Mijoz bilan yozishma"], min: 2, seats: 15,
     fin: { t: "Mustaqil loyiha: mijozga kechikish haqida xat", brief: "Mijozning yuki chegarada 2 kunga kechikdi. Mijozga xat yozing: nima bo'ldi, hozir qayerda, qachon yetib keladi, kompaniya nima qilyapti va qanday kompensatsiya taklif qilinadi.", model: "Hurmatli mijoz, 12-dekabrda jo'natilgan yukingiz chegara postidagi navbat sababli 2 kunga kechikmoqda. Mashina hozir postdan 3 km uzoqlikda, navbatda 40-o'rinda turibdi. Bojxona hujjatlari oldindan tayyorlangan, post kesib o'tilgach yuk 18 soatda omboringizga yetadi: taxminan 16-dekabr soat 14:00 da. Har 6 soatda sizga mashina joylashuvini yuboramiz. Kechikish uchun ushbu reys narxidan 5% chegirma taklif qilamiz. Savollar bo'lsa, menejeringiz 24/7 aloqada.", rub: ["Sabab ochiq aytilgan", "Hozirgi holat va yangi muddat aniq", "Kompaniya choralari va aloqa davriyligi", "Kompensatsiya taklif qilingan, ohang xushmuomala"] } } },
 { id: "f_biznes", n: "Bodomzor Foods", fields: ["biznes", "agro"], region: "Toshkent shahri", size: "450 xodim", color: "#b5602a", kind: "Oziq-ovqat ishlab chiqaruvchi",
   about: "Quritilgan meva va yong'oq mahsulotlari ishlab chiqaradi, o'z do'konlari va kofe nuqtalari bor.", case: "kofe",
   prog: { t: "Marketing amaliyoti", about: "Kofe nuqtasi iqtisodi, narx tanlash, marketing rejasi va yangi mahsulot reklamasi.", skills: ["Unit-iqtisodiyot", "Narx belgilash", "Reklama matni"], min: 1, seats: 20,
     fin: { t: "Mustaqil loyiha: yangi mahsulot reklamasi", brief: "«Bodom va mayiz» sog'lom gazak paketi uchun Telegram kanaliga reklama matni (300 belgigacha) yozing va reklama samarasini qanday o'lchashni tushuntiring.", model: "Matn: «Dars orasida charchadingizmi? «Bodom va mayiz» paketi: 40 gramm, shakar qo'shilmagan, energiya 2 soatga. Universitet yonidagi do'konlarimizda talaba guvohnomasi bilan 15% chegirma. Bugundan sotuvda!» O'lchov: reklamaga maxsus promokod qo'yiladi, 2 hafta ichida promokod bilan sotilgan paketlar soni sanaladi. Reklama narxi ushbu sotuvdan kelgan foyda bilan solishtiriladi.", rub: ["Matn qisqa va maqsadli auditoriyaga mos", "Mahsulot foydasi aniq", "Harakatga undov bor", "Samarani o'lchash usuli (promokod yoki havola)"] } } },
 { id: "f_huquq", n: "Mezon Legal", fields: ["huquq", "biznes"], region: "Toshkent shahri", size: "25 yurist", color: "#7a3e65", kind: "Yuridik firma",
   about: "Kichik biznes va jismoniy shaxslarga shartnoma, mehnat va iste'molchi huquqlari bo'yicha maslahat beradi.", case: "ijara",
   prog: { t: "Yuridik amaliyot", about: "Shartnomadagi xavfli bandlarni topish, adolatli tuzatishlar va mijozga tushunarli maslahat xati.", skills: ["Shartnoma tahlili", "Huquqiy yozuv", "Mijoz bilan muloqot"], min: 3, seats: 8,
     fin: { t: "Mustaqil loyiha: mijozga oddiy tilda xat", brief: "Ijara shartnomasini ko'rib chiqqaningizdan keyin mijozga (Layloga) yuridik atamalarsiz xat yozing: qaysi bandlar xavfli, nimani o'zgartirish kerak va egasi rozi bo'lmasa nima qilish mumkin.", model: "Laylo, shartnomani o'qib chiqdim. Uchta joy sizga qimmatga tushishi mumkin: egasi narxni xohlagan payt oshira oladi, oldindan aytmasdan uyga kira oladi va siz erta chiqsangiz qolgan oylarning hammasini to'laysiz. Bulardan tashqari garov pulini qaytarish faqat uning xohishiga bog'liq va quvur hamda elektr ta'miri sizning zimmangizda. Egasiga yuborish uchun tuzatishlar matnini ilova qildim. Agar u rozi bo'lmasa, imzolashga shoshilmang: shartnomani bizning yurist bilan yana bir bor ko'rib chiqamiz yoki boshqa variant qidirish ma'qul.", rub: ["Xavfli bandlar oddiy tilda tushuntirilgan", "Nima o'zgartirilishi aniq", "Egasi rozi bo'lmasa keyingi qadam bor", "Ohang xotirjam va mijozga hurmatli"] } } },
 { id: "f_agro", n: "Yashil Vodiy Agro", fields: ["agro", "biznes"], region: "Surxondaryo viloyati", size: "60 xodim", color: "#4d7a2a", kind: "Agroxizmat markazi",
   about: "Fermerlarga tomchilatib sug'orish, o'g'it va agronom maslahati xizmatlarini ko'rsatadi.", case: "sugorish",
   prog: { t: "Agronom-iqtisodchi amaliyoti", about: "Sug'orish tizimining iqtisodi, asosiy xavf va fermerlar uchun amaliy eslatma.", skills: ["Investitsiya hisobi", "Xavf tahlili", "Fermerga maslahat"], min: 2, seats: 10,
     fin: { t: "Mustaqil loyiha: fermerlar uchun eslatma", brief: "Yozgi suv tanqisligida suvni tejash bo'yicha fermerlar uchun bir sahifalik eslatma yozing: 5 ta amaliy maslahat va har biri nega foydali.", model: "1) Sug'orishni erta tongda yoki kechqurun qiling: bug'lanish kamayadi. 2) Ariq va egatlarni mavsum boshida tozalang: suv yo'qotilishi kamayadi. 3) Tuproq namligini barmoq yoki arzon datchik bilan tekshirib, keyin sug'oring: ortiqcha suv ketmaydi. 4) Qator oralig'ini somon yoki o't bilan yoping (mulchalash): namlik uzoq saqlanadi. 5) Qo'shnilar bilan sug'orish navbatini kelishib oling: suv kanalda bekor oqmaydi.", rub: ["Kamida 5 ta amaliy maslahat", "Har biriga sabab yozilgan", "Fermer tushunadigan oddiy til", "Narxi past yoki bepul choralar ustun"] } } }
];

// Real vacancies for students without experience, collected by hand from hh.uz (Tashkent, 17.12.2026).
// Only the title, employer, city, pay and link are taken; the short descriptions are Bilga's own. Applications go to the source.
const SEED_JOBS = [
 { org: "PepsiCo", t: "PepsiCo Go stajyori: ta'minot zanjirida talabni rejalashtirish", orig: "Стажер PepsiCo Go (Планирование спроса в цепях поставок)", kind: "stajirovka", format: "ofis", field: "logistika", pay: "", prog: "p_logistika", url: "https://tashkent.hh.uz/vacancy/140147051", about: "Xalqaro kompaniyaning yosh mutaxassislar dasturi: mahsulotga bo'lgan talabni rejalashtirish va ta'minot zanjiri bilan ishlash bo'yicha stajirovka." },
 { org: "InFinBank", t: "Ish o'rganuvchi (Intern): marketing va mijozlar tajribasi departamenti", orig: "Ish o'rganuvchi (Intern) Marketing va mijozlar tajribasi departamenti", kind: "stajirovka", format: "ofis", field: "bank", pay: "", prog: "p_biznes", url: "https://tashkent.hh.uz/vacancy/140447452", about: "Bankning marketing va mijozlar tajribasi bo'limida amaliyot: kampaniyalar, mijozlar fikrini o'rganish va xizmat sifatini yaxshilash." },
 { org: "Green White Solutions", t: "IT transformatsiya bo'yicha intern", orig: "IT transformatsiya bo'yicha intern", kind: "stajirovka", format: "ofis", field: "it", pay: "", prog: "p_it", url: "https://tashkent.hh.uz/vacancy/140469705", about: "Tashkilotlarning ish jarayonlarini raqamlashtirish loyihalarida yordamchi rolida amaliyot." },
 { org: "Andersen", t: "Android dasturchi (trainee)", orig: "Android Trainee", kind: "stajirovka", format: "masofaviy", field: "it", pay: "", prog: "p_it", url: "https://tashkent.hh.uz/vacancy/140163986", about: "Xalqaro IT kompaniyada mobil ilovalar yaratish bo'yicha boshlang'ich lavozim. Masofadan ishlash mumkin." },
 { org: "Andersen", t: "Full stack test muhandisi (trainee)", orig: "Full Stack Test Engineer-Trainee", kind: "stajirovka", format: "masofaviy", field: "it", pay: "", prog: "p_it", url: "https://tashkent.hh.uz/vacancy/140162860", about: "Dasturiy ta'minot sifatini tekshirish: qo'lda va avtomatlashtirilgan testlar. Masofadan ishlash mumkin." },
 { org: "Первый Бит", t: "1C:Buxgalteriyani joriy qilish bo'yicha stajyor", orig: "Стажер по внедрению 1C:Бухгалтерия", kind: "stajirovka", format: "ofis", field: "iqtisod", pay: "", prog: "p_moliya", url: "https://tashkent.hh.uz/vacancy/140461807", about: "Mijoz korxonalarda buxgalteriya dasturini sozlash va xodimlarga o'rgatish bo'yicha amaliyot." },
 { org: "EUROSNAB TECHNOLOGY", t: "Buxgalter-stajyor (TMZ, asosiy vositalar va xizmatlar)", orig: "Бухгалтер-стажер (ТМЦ, ОС и услуги)", kind: "stajirovka", format: "ofis", field: "iqtisod", pay: "", prog: "p_moliya", url: "https://tashkent.hh.uz/vacancy/140433727", about: "Tovar-moddiy zaxiralar, asosiy vositalar va xizmatlar hisobini yuritishda buxgalterga yordam." },
 { org: "GFS Trucking", t: "Buxgalteriya mutaxassisi (intern)", orig: "Accounting Specialist (Intern)", kind: "stajirovka", format: "ofis", field: "iqtisod", pay: "", prog: "p_moliya", url: "https://tashkent.hh.uz/vacancy/140315228", about: "Yuk tashish kompaniyasining moliya bo'limida hisob-kitob va hujjatlar bilan ishlash." },
 { org: "International Beverages Tashkent", t: "Yuridik bo'lim stajyori", orig: "Стажер юридического отдела", kind: "stajirovka", format: "ofis", field: "huquq", pay: "", prog: "p_huquq", url: "https://tashkent.hh.uz/vacancy/140414653", about: "Ishlab chiqaruvchi kompaniyaning yuridik bo'limida shartnomalar va hujjatlar bilan ishlash bo'yicha amaliyot." },
 { org: "Eastline General Services Group", t: "Operatsion bo'lim va logistika stajyori", orig: "Стажёр операционного отдела и логистики", kind: "stajirovka", format: "ofis", field: "logistika", pay: "", prog: "p_logistika", url: "https://tashkent.hh.uz/vacancy/140247788", about: "Yuklarni rejalashtirish, hujjatlar va operatsion jarayonlarda amaliyot." },
 { org: "Balton Trading Asia", t: "Ombor boshqaruvi tizimi (WMS) mutaxassisi, stajyor", orig: "Специалист WMS (стажер)", kind: "stajirovka", format: "ofis", field: "logistika", pay: "", prog: "p_logistika", url: "https://tashkent.hh.uz/vacancy/140553592", about: "Ombor hisobini yurituvchi dasturiy tizim bilan ishlash: qoldiqlar, kirim-chiqim va hisobotlar." }
];

// ---------- levels: Explorer (open), Pro (selective), Advanced (competitive) ----------
const TIERS = [
 { id: "explorer", n: "Explorer", en: "Discover yourself", uz: "O'zingni kashf et", entry: "Hamma uchun ochiq", c: "#17ad9e" },
 { id: "pro", n: "Pro", en: "Prove yourself", uz: "Salohiyatingni ko'rsat", entry: "Kirish sinovi va Explorer natijalari asosida", c: "#2f48d4" },
 { id: "advanced", n: "Advanced", en: "Excel yourself", uz: "O'zingdan yuqoriga chiq", entry: "Qat'iy saralash, himoya va cheklangan o'rinlar", c: "#7a3e9d" }
];
// composite scores for admission; gates are minimums on single parts
const RULES = {
 pro: { pass: 70, mins: 40, parts: [["amaliy", "Explorer amaliy topshiriqlari", 35], ["loyiha", "Yakuniy loyiha", 25], ["tushuntirish", "Yechimni tushuntirish", 20], ["mustaqil", "Mustaqil yangi vazifa", 15], ["intizom", "Muntazamlik va mas'uliyat", 5]], gates: [["amaliy", 50], ["mustaqil", 50]] },
 advanced: { pass: 80, mins: 60, parts: [["pro", "Pro natijalari", 30], ["sinov", "Kirish sinovi", 25], ["portfolio", "Portfolio tahlili", 15], ["himoya", "Himoya (suhbat)", 30]], gates: [["sinov", 60], ["himoya", 60]] }
};
const fx = (n, d) => { const s = Number(n).toFixed(d || 0); const [i, f] = s.split("."); return i.replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (f ? "," + f : ""); };
const r1 = x => Math.round(x * 10) / 10;
// one generator per field: r(lo, hi, step) gives this student's own numbers; q[0..1] for Pro, q[0..2] for Advanced
const EXAMS = {
 iqtisod: r => { const D = r(80, 140), X = D + r(5, 25), s = r(30, 50), k = r(5, 15), m = r(2, 6), i = r(3, 8);
  return { sit: `Tuman budjeti: yillik daromad ${fx(D)} mlrd so'm, xarajat ${fx(X)} mlrd so'm. Daromadning ${s}% i mahalliy soliqlardan tushadi.`,
   q: [{ p: "Tanqislik (xarajat minus daromad) daromadning necha foizini tashkil qiladi?", a: r1((X - D) / D * 100), unit: "%" },
    { p: `Mahalliy soliqlar yig'imi ${k}% ga oshsa, tanqislik necha mlrd so'mga qisqaradi?`, a: r1(D * s / 100 * k / 100), unit: "mlrd so'm" },
    { p: `Xarajatlar ${m}% ga qisqartirilsa va soliq yig'imi ${k}% ga oshsa, budjet balansi (daromad minus xarajat) necha mlrd so'm bo'ladi? Tanqislik bo'lsa, manfiy son yozing.`, a: r1(D + D * s / 100 * k / 100 - X * (1 - m / 100)), unit: "mlrd so'm" }],
   ex: [`Inflyatsiya tufayli xarajatlar yana ${i}% ga oshsa, xulosangiz qanday o'zgaradi? O'z raqamlaringiz bilan tushuntiring.`, "Hokim uchun tanqislikni yopish rejasini yozing: 3 band, har biri qancha mablag' beradi, qanday xavf bor va natijani qanday o'lchaysiz."] }; },
 bank: r => { const I = r(6, 15), E = r(5, 30) / 10, N = r(10, 40) / 10, K = r(200, 500, 10), Q = r(20, 60), p = r(3, 9), d = r(10, 25);
  return { sit: `Mijozning oylik daromadi ${fx(I)} mln so'm, mavjud kredit to'lovi oyiga ${fx(E, 1)} mln so'm. U yangi kredit so'ramoqda: oylik to'lov ${fx(N, 1)} mln so'm. Bank qoidasi: barcha kredit to'lovlari daromadning 50% idan oshmasligi kerak.`,
   q: [{ p: "Yangi kredit bilan qarz yuki (barcha to'lovlar daromadga nisbatan) necha foiz bo'ladi?", a: r1((E + N) / I * 100), unit: "%" },
    { p: "Qoidadan oshmaslik uchun yangi kreditning oylik to'lovi ko'pi bilan necha mln so'm bo'lishi mumkin?", a: r1(0.5 * I - E), unit: "mln so'm" },
    { p: `Filial portfelida ${K} ta kredit bor, o'rtacha qoldiq ${Q} mln so'm, muammoli kreditlar ulushi ${p}%. Muammoli qoldiqning yarmi miqdorida zaxira kerak. Zaxira necha mln so'm?`, a: r1(K * Q * p / 100 * 0.5), unit: "mln so'm" }],
   ex: [`Mijozning daromadi ${d}% ga kamaysa, kredit bo'yicha qaroringiz qanday o'zgaradi? Hisob bilan tushuntiring.`, "Kredit qo'mitasi uchun xulosa yozing: muammoli kreditlar ulushini pasaytirishning 3 yo'li, har birining xavfi va qaysi ko'rsatkich bilan kuzatiladi."] }; },
 davlat: r => { const B = r(4000, 9000, 100), O = Math.round(B * r(40, 70) / 100), C = r(25, 45), s = r(30, 60), g = r(2, 5);
  return { sit: `Tumanda 3–6 yoshli bolalar soni ${fx(B)} nafar, bog'chalarda ${fx(O)} ta o'rin bor. Maqsad: qamrovni 80% ga yetkazish. Bitta yangi o'rin ${C} mln so'm turadi.`,
   q: [{ p: "Hozirgi qamrov darajasi necha foiz?", a: r1(O / B * 100), unit: "%" },
    { p: "80% qamrovga yetish uchun nechta qo'shimcha o'rin kerak?", a: Math.round(0.8 * B - O), unit: "o'rin" },
    { p: `Davlat-xususiy sheriklikda xarajatning ${s}% ini davlat qoplaydi. Budjetdan necha mlrd so'm kerak bo'ladi?`, a: r1((0.8 * B - O) * C * s / 100 / 1000), unit: "mlrd so'm" }],
   ex: [`Bolalar soni keyingi yili ${g}% ga oshsa, rejangiz qanday o'zgaradi? O'z raqamlaringiz bilan tushuntiring.`, "Hokimlik uchun reja yozing: qaysi mahallalardan boshlaysiz, mablag' manbalari, asosiy xavflar va natijani qanday o'lchaysiz."] }; },
 talim: r => { const n = r(24, 34), A = r(52, 68), m = r(6, 12), d = r(15, 25), s = r(4, 8), c = r(60, 120, 10);
  return { sit: `Sinfda ${n} o'quvchi, matematika testining o'rtacha bali ${A}. ${m} o'quvchi 40 baldan past natija ko'rsatgan.`,
   q: [{ p: "40 baldan past natija olganlar ulushi necha foiz?", a: r1(m / n * 100), unit: "%" },
    { p: `Past natija olganlarning har biri ${d} ball qo'shsa, sinfning o'rtacha bali nechaga teng bo'ladi?`, a: r1(A + m * d / n), unit: "ball" },
    { p: `Maktabda shunday ${s} ta sinf bor. Qo'shimcha dars bir o'quvchiga oyiga ${c} ming so'm turadi. Barcha past natijali o'quvchilar uchun oylik xarajat necha mln so'm?`, a: r1(s * m * c / 1000), unit: "mln so'm" }],
   ex: ["Qo'shimcha darslarga past natijali o'quvchilarning faqat yarmi qatnasha olsa, natija qanday o'zgaradi? O'z raqamlaringiz bilan tushuntiring.", "Direktor uchun reja yozing: kimga qanday yordam beriladi, qancha xarajat ketadi va natijani qanday tekshirasiz."] }; },
 sogliq: r => { const S = r(6, 10), h = r(3, 5), cap = S * h * 8, P = Math.round(cap * r(110, 140) / 100), W = r(8, 14);
  return { sit: `Poliklinikaga kuniga ${P} bemor keladi. ${S} nafar shifokor ishlaydi, har biri soatiga ${h} bemor qabul qiladi, ish kuni 8 soat.`,
   q: [{ p: "Poliklinikaning kunlik qabul imkoniyati necha bemor?", a: cap, unit: "bemor" },
    { p: "Kelgan bemorlarning necha foizi shu kuni qabulga ulgurmaydi?", a: r1((P - cap) / P * 100), unit: "%" },
    { p: `Navbatni to'liq yo'qotish uchun qo'shimcha shifokorlar kerak (soni butun songa yuqoriga yaxlitlanadi), har biriga oyiga ${W} mln so'm. Oylik qo'shimcha xarajat necha mln so'm?`, a: Math.ceil((P - cap) / (h * 8)) * W, unit: "mln so'm" }],
   ex: ["Onlayn navbat bemorlarning 20% ini kunning ikkinchi yarmiga o'tkazsa, xulosangiz qanday o'zgaradi? O'z raqamlaringiz bilan tushuntiring.", "Bosh shifokor uchun 3 chorali reja yozing: har birining xarajati, xavfi va natijani qanday o'lchaysiz."] }; },
 it: r => { const T = r(40000, 90000, 1000), e = r(3, 12) / 10, k = r(4, 9), q = r(60, 85);
  return { sit: `To'lov tizimida kuniga ${fx(T)} ta tranzaksiya bo'ladi, ulardan ${fx(e, 1)}% i xato bilan tugaydi. Bitta xato tranzaksiyani qo'lda tekshirish ${k} daqiqa oladi.`,
   q: [{ p: "Kuniga nechta xato tranzaksiya bo'ladi?", a: r1(T * e / 100), unit: "ta" },
    { p: "Ularni tekshirish uchun kuniga necha soat xodim vaqti kerak?", a: r1(T * e / 100 * k / 60), unit: "soat" },
    { p: `Avtomatik tekshiruv xatolarning ${q}% ini o'zi hal qiladi. Qolganini tekshirish uchun 8 soatlik nechta xodim kerak (kasr bilan)?`, a: r1(T * e / 100 * (1 - q / 100) * k / 60 / 8), unit: "xodim" }],
   ex: ["Tranzaksiyalar soni ikki baravar oshsa va xato ulushi o'zgarmasa, nima qilasiz? O'z raqamlaringiz bilan tushuntiring.", "Texnik rahbar uchun reja yozing: xato sababini topish, monitoring va mijozlarga ta'sirni kamaytirish, natijani o'lchash."] }; },
 logistika: r => { const M = r(500, 900, 10), c = r(25, 40), q = r(55, 75), L = r(80, 150, 10), w = r(2, 5);
  return { sit: `Chegara postiga sutkasiga ${M} ta yuk mashinasi keladi. Post soatiga ${c} ta mashinani o'tkaza oladi. Mashinalarning ${q}% i 08:00 dan 14:00 gacha keladi.`,
   q: [{ p: "08:00–14:00 oralig'ida nechta mashina keladi?", a: Math.round(M * q / 100), unit: "ta" },
    { p: "Soat 14:00 da navbatda nechta mashina qoladi?", a: Math.round(M * q / 100 - c * 6), unit: "ta" },
    { p: `Navbatdagi har bir mashina bir soat turishi ${L} ming so'm yo'qotish keltiradi. Navbat o'rtacha ${w} soat tursa, bir kunlik yo'qotish necha mln so'm?`, a: r1((M * q / 100 - c * 6) * w * L / 1000), unit: "mln so'm" }],
   ex: ["Post sig'imi 20% ga oshirilsa, navbat qanday o'zgaradi? O'z raqamlaringiz bilan tushuntiring.", "Post rahbariyati uchun 3 chorali reja yozing: har birining narxi, xavfi va natijani qanday o'lchaysiz."] }; },
 biznes: r => { const B = r(6, 15), V = r(80, 200, 5), c = r(10, 30) / 10, P = r(35, 70), m = r(25, 45);
  return { sit: `Gazak mahsulotining reklama byudjeti ${B} mln so'm. Reklamani ${V} ming kishi ko'rdi, ulardan ${fx(c, 1)}% i xarid qildi. O'rtacha chek ${P} ming so'm, marja ${m}%.`,
   q: [{ p: "Reklama orqali nechta xarid bo'ldi?", a: Math.round(V * 1000 * c / 100), unit: "ta" },
    { p: "Reklamadan sof foyda (marja bo'yicha foyda minus byudjet) necha mln so'm?", a: r1(V * 1000 * c / 100 * P / 1000 * m / 100 - B), unit: "mln so'm" },
    { p: "Reklama rentabelligi (sof foyda byudjetga nisbatan) necha foiz?", a: r1((V * 1000 * c / 100 * P / 1000 * m / 100 - B) / B * 100), unit: "%" }],
   ex: ["Xaridga o'tish ulushi 0,5 punktga tushsa, reklamani davom ettirasizmi? O'z raqamlaringiz bilan tushuntiring.", "Marketing rahbari uchun reja yozing: 3 kanal, byudjet taqsimoti, xavflar va qaysi ko'rsatkich bilan o'lchanadi."] }; },
 huquq: r => { const R = r(4, 12), k = r(2, 5), p = r(5, 10) / 100;
  const debt = R * k, pen = Math.min(debt * p / 100 * 90, debt * 0.5);
  return { sit: `Ijara shartnomasi: oylik to'lov ${R} mln so'm. Ijarachi ${k} oy to'lamagan. Shartnomaga ko'ra kechiktirilgan summaga kuniga ${fx(p, 2)}% penya hisoblanadi, lekin penya qarzning 50% idan oshmaydi. Masala shartiga ko'ra davlat boji da'vo summasining 2% i.`,
   q: [{ p: "Asosiy qarz necha mln so'm?", a: debt, unit: "mln so'm" },
    { p: "90 kunlik penya necha mln so'm?", a: r1(pen), unit: "mln so'm" },
    { p: "Asosiy qarz va penya bo'yicha da'vo uchun boj necha mln so'm?", a: r1((debt + pen) * 0.02), unit: "mln so'm" }],
   ex: ["Ijarachi qarzning yarmini darhol to'lashni taklif qilsa, mijozga nima maslahat berasiz? O'z raqamlaringiz bilan tushuntiring.", "Mijoz uchun yuridik xulosa yozing: talab, dalillar, xavflar va keyingi qadamlar."] }; },
 agro: r => { const S = r(40, 120, 5), Y = r(25, 45) / 10, g = r(15, 30), C = r(3, 6), K = r(15, 25);
  const ext = S * Y * g / 100;
  return { sit: `Fermer xo'jaligi ${S} gektar yerda hosil yetishtiradi, hosildorlik gektariga ${fx(Y, 1)} tonna. Tomchilatib sug'orish hosilni ${g}% ga oshiradi. Mahsulot narxi tonnasiga ${C} mln so'm, tizim gektariga ${K} mln so'm turadi.`,
   q: [{ p: "Qo'shimcha hosil necha tonna bo'ladi?", a: r1(ext), unit: "tonna" },
    { p: "Qo'shimcha tushum necha mln so'm?", a: r1(ext * C), unit: "mln so'm" },
    { p: "Tizim necha yilda o'zini oqlaydi (qo'shimcha tushum hisobidan)?", a: r1(S * K / (ext * C)), unit: "yil" }],
   ex: ["Mahsulot narxi 20% ga tushsa, xulosangiz qanday o'zgaradi? O'z raqamlaringiz bilan tushuntiring.", "Fermer uchun reja yozing: qaysi maydondan boshlash, mablag' manbai, xavflar va natijani qanday o'lchash."] }; }
};
// Pro and Advanced programs of the sample firms (Explorer programs are built from the open cases)
const TIER_PROGS = [
 { id: "p_bank_pro", firm: "f_bank", lvl: "pro", t: "Kredit riski: Pro dasturi", seats: 12, min: 3, skills: ["Kredit riski", "Moliyaviy tahlil", "Hisobot"],
  about: "Kredit tahlilchisi ishini chuqurroq bajarasiz: biznes mijozning moliyaviy holatini baholaysiz, portfel xavfini hisoblaysiz va kredit qo'mitasi uchun xulosa yozasiz.",
  tasks: [
   { week: 1, t: "Biznes mijozning qarz yuki", brief: "«Oq Tosh» MChJ yillik foydasi (EBITDA) 1 200 mln so'm, jami qarzi 3 000 mln so'm. Bank qoidasi: qarz EBITDA ning 3 baravaridan oshmasligi kerak. Firma yana 800 mln so'm kredit so'ramoqda.", q: { k: "num", p: "Yangi kredit bilan qarz EBITDA ning necha baravari bo'ladi?", a: 3.2, tol: 0.05, unit: "baravar", ex: "(3 000 + 800) / 1 200 = 3,17, yaxlitlab 3,2. Bu bank chegarasidan yuqori." } },
   { week: 1, t: "Qaror", brief: "Qarz yuki chegaradan oshdi, lekin firma barqaror ishlaydi va garovi bor.", q: { k: "choice", p: "Eng to'g'ri qaror qaysi?", o: [{ t: "Kreditni darhol rad etish", ok: false, w: "Garov va barqarorlikni hisobga olmaysiz: yaxshi mijoz yo'qoladi." }, { t: "Summani chegaraga mos 600 mln so'mgacha kamaytirib, garov bilan berish", ok: true, w: "To'g'ri: 3 600 / 1 200 = 3 baravar, qoida bajariladi." }, { t: "So'ralgan summani to'liq berish", ok: false, w: "Bank qoidasi buziladi." }] } },
   { week: 2, t: "Kredit qo'mitasi uchun xulosa", brief: "Yuqoridagi hisob-kitob asosida kredit qo'mitasi uchun xulosa yozing: taklif, asosiy raqamlar, xavflar va monitoring.", q: { k: "text", p: "Xulosa matni", min: 300, model: "Taklif: «Oq Tosh» MChJga 600 mln so'm kredit, garov bilan. Shunda qarz EBITDA ning 3 baravariga teng bo'ladi va bank qoidasi bajariladi. Xavflar: savdo pasaysa EBITDA tushadi; garov qiymati bozor narxiga bog'liq. Monitoring: har chorakda moliyaviy hisobot, qarz yuki 3 baravardan oshsa, qo'shimcha garov talab qilinadi.", rub: ["Aniq taklif va summa", "Hisob-kitob to'g'ri", "Kamida ikki xavf", "Monitoring ko'rsatkichi"] } }
  ] },
 { id: "p_it_pro", firm: "f_it", lvl: "pro", t: "Backend: Pro dasturi", seats: 12, min: 2, skills: ["API", "Ma'lumotlar bazasi", "Monitoring"],
  about: "To'lov xizmatining haqiqiy muammolari ustida ishlaysiz: so'rovlar yuklamasini hisoblaysiz, ma'lumotlar bazasi xatosini topasiz va texnik qaror hujjatini yozasiz.",
  tasks: [
   { week: 1, t: "Yuklamani hisoblang", brief: "Xizmatga kuniga 2 160 000 so'rov keladi, ularning 40% i soat 18:00–21:00 oralig'ida. Bitta server sekundiga 60 ta so'rovni bemalol ko'taradi.", q: { k: "num", p: "Eng band soatlarda sekundiga o'rtacha nechta so'rov keladi?", a: 80, tol: 0.5, unit: "so'rov", ex: "2 160 000 × 0,4 = 864 000 so'rov 3 soatda; 864 000 / 10 800 = 80 so'rov sekundiga." } },
   { week: 1, t: "Server soni", brief: "Bir server sekundiga 60 ta so'rovni ko'taradi. Zaxira uchun yana bitta server qo'shiladi.", q: { k: "choice", p: "Eng band soatlarda nechta server kerak?", o: [{ t: "1 ta", ok: false, w: "60 < 80: bitta server yetmaydi." }, { t: "2 ta", ok: false, w: "Ikkita server yetadi, lekin zaxira qolmaydi." }, { t: "3 ta", ok: true, w: "To'g'ri: 2 ta yuklama uchun, 1 ta zaxira." }] } },
   { week: 2, t: "Texnik qaror hujjati", brief: "Jamoa uchun qisqa hujjat yozing: yuklama, server soni, ma'lumotlar bazasini himoyalash va monitoring.", q: { k: "text", p: "Hujjat matni", min: 300, model: "Eng band soatlarda sekundiga 80 so'rov keladi. Bir server 60 tasini ko'taradi, shuning uchun 2 ta server va 1 ta zaxira kerak. Ma'lumotlar bazasiga ulanishlar puli (connection pool) bilan cheklanadi, og'ir so'rovlar navbatga qo'yiladi. Monitoring: javob vaqti, xatolar ulushi va ma'lumotlar bazasi yuklamasi kuzatiladi, chegaradan oshsa ogohlantirish yuboriladi.", rub: ["Yuklama hisobi to'g'ri", "Server soni asoslangan", "Ma'lumotlar bazasi himoyasi", "Monitoring ko'rsatkichlari"] } }
  ] },
 { id: "p_bank_adv", firm: "f_bank", lvl: "advanced", reqs: ["acca_bt", "acca_ma"], t: "Risk tahlili: Advanced loyihasi", seats: 5, min: 3, skills: ["Risk modeli", "Portfel tahlili", "Taqdimot"],
  about: "Eng kuchli nomzodlar uchun: bank mentori bilan kredit portfelining xavf ko'rsatkichlarini tahlil qilasiz va rahbariyat uchun yakuniy loyiha tayyorlab, uni himoya qilasiz.",
  tasks: [
   { week: 1, t: "Kutilayotgan yo'qotish", brief: "Portfel 50 mlrd so'm. Defolt ehtimoli 4%, defoltda yo'qotish ulushi 45%.", q: { k: "num", p: "Kutilayotgan yo'qotish necha mlrd so'm?", a: 0.9, tol: 0.01, unit: "mlrd so'm", ex: "50 × 0,04 × 0,45 = 0,9 mlrd so'm." } },
   { week: 2, t: "Rahbariyat uchun loyiha", brief: "Portfel xavfini kamaytirish bo'yicha loyiha yozing: hozirgi holat, 3 ta chora, har birining ta'siri raqamda, xavflar va kuzatish rejasi.", q: { k: "text", p: "Loyiha matni", min: 500, model: "Hozir kutilayotgan yo'qotish 0,9 mlrd so'm. Chora 1: yangi kreditlarda qarz yuki chegarasini qat'iy qo'llash, defolt ehtimolini 4% dan 3,5% ga tushirish (yo'qotish 0,79 mlrd). Chora 2: garov sifatini oshirish, yo'qotish ulushini 45% dan 40% ga tushirish. Chora 3: muammoli kreditlarni erta aniqlash tizimi. Xavflar: savdo hajmi kamayishi, mijozlar ketishi. Kuzatish: har oy defolt ulushi va yo'qotish ulushi hisoboti.", rub: ["Hozirgi holat raqamda", "Uchta aniq chora", "Ta'sir hisoblangan", "Xavflar va kuzatish"] } }
  ] }
];
// external certificates a firm can require before its Advanced programme. dom: official sites a verification link may lead to; fields: [] means every field
const CREDS = [
 { id: "acca_bt", n: "ACCA BT (F1)", full: "Business and Technology", org: "ACCA", url: "https://www.accaglobal.com", dom: ["accaglobal.com"], fields: ["iqtisod", "bank", "biznes"], d: "ACCA malakasining birinchi, Applied Knowledge bosqichidagi imtihon. Biznes qanday ishlashi, boshqaruv, buxgalteriya va auditning vazifasi.", how: "Imtihon natijasi hujjati va ACCA ro'yxat raqami bilan." },
 { id: "acca_ma", n: "ACCA MA (F2)", full: "Management Accounting", org: "ACCA", url: "https://www.accaglobal.com", dom: ["accaglobal.com"], fields: ["iqtisod", "bank", "biznes"], d: "Applied Knowledge bosqichidagi imtihon: tannarx, budjet, rejalashtirish va natijani nazorat qilish.", how: "Imtihon natijasi hujjati va ACCA ro'yxat raqami bilan." },
 { id: "acca_fa", n: "ACCA FA (F3)", full: "Financial Accounting", org: "ACCA", url: "https://www.accaglobal.com", dom: ["accaglobal.com"], fields: ["iqtisod", "bank", "biznes"], d: "Applied Knowledge bosqichidagi imtihon: operatsiyalarni hisobga olish va moliyaviy hisobot tayyorlash.", how: "Imtihon natijasi hujjati va ACCA ro'yxat raqami bilan." },
 { id: "dipifr", n: "ACCA DipIFR", full: "Diploma in International Financial Reporting", org: "ACCA", url: "https://www.accaglobal.com", dom: ["accaglobal.com"], fields: ["iqtisod", "bank"], d: "Xalqaro moliyaviy hisobot standartlari (MHXS) bo'yicha diplom. Bitta imtihon, o'tish bali 50%, sessiyalar iyun va dekabrda.", how: "Diplom yoki imtihon natijasi va ACCA ro'yxat raqami bilan." },
 { id: "cfa1", n: "CFA Level I", full: "CFA Program, Level I", org: "CFA Institute", url: "https://www.cfainstitute.org", dom: ["cfainstitute.org"], fields: ["iqtisod", "bank"], d: "Investitsiya tahlilchilari uchun uch bosqichli dasturning birinchisi: asosiy tushunchalar, etika va moliyaviy tahlil.", how: "CFA Institute natija xati bilan." },
 { id: "ielts", n: "IELTS", full: "International English Language Testing System", org: "IELTS", url: "https://ielts.org", dom: ["ielts.org"], fields: [], d: "Ingliz tili darajasini baholovchi xalqaro imtihon. Firmalar odatda kerakli umumiy ballni ko'rsatadi.", how: "Test Report Form (TRF) raqami bilan: tashkilotlar uni IELTS natijalar xizmatida tekshiradi." },
 { id: "aws_ccp", n: "AWS Cloud Practitioner", full: "AWS Certified Cloud Practitioner", org: "Amazon Web Services", url: "https://aws.amazon.com/certification/", dom: ["credly.com", "aws.amazon.com"], fields: ["it"], d: "Bulutli texnologiyalar bo'yicha boshlang'ich sertifikat: asosiy AWS xizmatlari, xavfsizlik va narxlar.", how: "Credly'dagi raqamli nishon havolasi bilan." }
];
// sample advertising slots in the Knowledge section (clearly marked as samples)
const ADS_DEMO = [
 { id: "ad_s1", n: "Namuna o'quv markazi", city: "Toshkent", creds: ["acca_bt", "dipifr"], text: "Bu yerda ACCA va DipIFR'ga tayyorlaydigan o'quv markazining e'loni turadi.", url: "" },
 { id: "ad_s2", n: "Namuna til markazi", city: "Samarqand", creds: ["ielts"], text: "Bu yerda IELTS'ga tayyorlaydigan til markazining e'loni turadi.", url: "" }
];
// Online programmes that firms run themselves, outside Bilga. Each row is taken from the firm's own page
// (campus.epam.com, December 2026); people apply there. Duration is left out on purpose.
const EXTP_CHECKED = "dekabr 2026";
const EXTP = [
 { id: "x_epam_qa", firm: "EPAM", color: "#2a6ef4", field: "it", t: "Software Functional Testing", lvl: "Boshlang'ich", start: "Istalgan vaqtda", fmt: "Onlayn, o'z sur'atingizda, bepul, ingliz tilida (B1 va yuqori)", who: "O'zbekiston fuqarolari va doimiy yashovchilar, 18 yoshdan: bitiruvchi kurs talabalari, bitiruvchilar, kasbini o'zgartirayotganlar.", url: "https://campus.epam.com/en/training/5487" },
 { id: "x_epam_qalab", firm: "EPAM", color: "#2a6ef4", field: "it", t: "Software Functional Testing Internship at EPAM Lab", lvl: "Amaliyot", start: "Istalgan vaqtda", fmt: "Onlayn, bepul, ingliz tilida (B1 va yuqori)", who: "O'zbekiston fuqarolari va doimiy yashovchilar, 18 yoshdan; dasturiy ta'minotni test qilish asoslarini biladiganlar.", note: "Ro'yxatdan o'tgach, ingliz tili va texnik testni 5 kun ichida topshirish kerak.", url: "https://campus.epam.com/en/training/5491" },
 { id: "x_epam_net", firm: "EPAM", color: "#2a6ef4", field: "it", t: ".NET Development", lvl: "Boshlang'ich", start: "2027-yil yanvar", fmt: "Onlayn, murabbiy bilan, bepul, ingliz tilida (B1 va yuqori)", who: "O'zbekiston fuqarolari va doimiy yashovchilar, 18 yoshdan; .NET va Git'ni biladiganlar.", note: "Ingliz tili testi va texnik sinov 11-yanvargacha. Sana o'zgarishi mumkin.", url: "https://campus.epam.com/en/training/5944" }
];
if (typeof module !== "undefined") module.exports = { EXTP, EXTP_CHECKED, CREDS, ADS_DEMO, TIERS, RULES, EXAMS, TIER_PROGS, FIELDS, GAMES, SOON, CASES, REGIONS, UNIS, MAJORS, COURSES, LEVELS, BADGES, COLORS, MOTIV, DEMO_FIRMS, SEED_JOBS };
