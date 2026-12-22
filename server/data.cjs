// Platform content: fields, games and cases. Plain apostrophes here; the build turns them into ʻ and ʼ.
const FIELDS = [
 { id: "iqtisod", n: "Iqtisodiyot va moliya", c: "#3949ab", d: "Budjet, soliqlar va investitsiyalar: davlat va kompaniyalar pulni qanday rejalashtiradi va hisoblaydi.", jobs: ["Iqtisodchi", "Budjet mutaxassisi", "Moliyaviy tahlilchi"], games: ["moliya", "hokim", "soliq"] },
 { id: "bank", n: "Bank ishi", c: "#1565c0", d: "Kredit, risk va mijozlar: bank kimga, qancha va qanday shartlarda pul berishini hal qiladi.", jobs: ["Kredit mutaxassisi", "Risk tahlilchisi", "Mijozlar menejeri"], games: ["bank", "tadbirkor"] },
 { id: "davlat", n: "Davlat boshqaruvi va hududlar", c: "#0f7c86", d: "Tuman va mahalla muammolari: bogʻcha, yoʻl, suv, ish oʻrinlari. Cheklangan budjetni eng zarur joyga yoʻnaltirish.", jobs: ["Hokimlik mutaxassisi", "Hududiy rivojlanish tahlilchisi", "Davlat xizmatchisi"], games: ["hokim", "talim"] },
 { id: "talim", n: "Taʼlim", c: "#c2185b", d: "Oʻquvchilar natijasi, dars sifati va maktab boshqaruvi: raqamlardan sabab topib, reja tuzish.", jobs: ["Oʻqituvchi", "Metodist", "Taʼlim menejeri"], games: ["oqituvchi", "talim"] },
 { id: "sogliq", n: "Sogʻliqni saqlash", c: "#d23f3f", d: "Poliklinika va shifoxonalar ishi: bemorlar oqimi, navbat va xizmat sifati.", jobs: ["Oilaviy shifokor", "Poliklinika menejeri", "Hamshira"], games: ["shifokor"], soon: ["hamshira"] },
 { id: "it", n: "IT va maʼlumotlar", c: "#3d5560", d: "Ilovalar, toʻlov tizimlari va maʼlumotlar: xatoni topish, sababini isbotlash va tushuntirish.", jobs: ["Dasturchi", "QA muhandisi", "Maʼlumotlar tahlilchisi"], games: [] },
 { id: "logistika", n: "Logistika, bojxona va chegara", c: "#55762a", d: "Yuk oqimi, chegara postlari va bojxona: navbatni qisqartirish va xavfsizlikni saqlash.", jobs: ["Logistika menejeri", "Bojxona inspektori", "Chegarachi"], games: ["chegarachi", "taksi", "soliq"] },
 { id: "biznes", n: "Tadbirkorlik va marketing", c: "#b5602a", d: "Biznes ochish, narx belgilash va mijoz topish: zararsizlik nuqtasidan marketing rejasigacha.", jobs: ["Tadbirkor", "Marketolog", "Biznes tahlilchi"], games: ["tadbirkor", "bank"] },
 { id: "huquq", n: "Huquq", c: "#7a3e65", d: "Shartnomalar va isteʼmolchi huquqlari: hujjatdagi xavfni imzodan oldin koʻrish.", jobs: ["Yurist", "Advokat", "Kompaniya huquqshunosi"], games: ["ypx", "tadbirkor", "soliq"], soon: ["sudya", "advokat"] },
 { id: "agro", n: "Qishloq xoʻjaligi va ekologiya", c: "#4d7a2a", d: "Yer, suv va hosil: texnologiya oʻzini oqlaydimi, suvni qanday tejash mumkin.", jobs: ["Agronom", "Fermer xoʻjaligi iqtisodchisi", "Ekolog"], games: ["hokim", "tadbirkor"], soon: ["agronom"] }
];
const GAMES = [
 { id: "hokim", n: "Tuman hokimi", c: "#0f7c86", d: "5 yillik karyera: 3D tuman, real masalalar, vijdon sinovi.", big: true, av: { sk: "#d6a27a", hair: "short", hc: "#2a211d", out: "#24323b", acc: "tie", ac: "#b3263a" } },
 { id: "moliya", n: "Moliya vaziri", c: "#3949ab", d: "5 yillik karyera: 3D vazirlik, real budjet, qarz va gʻazna.", big: true, av: { sk: "#e0b18e", hair: "bun", hc: "#3b2a22", out: "#2c3350", acc: "brooch", ac: "#e2b33c", f: 1 } },
 { id: "chegarachi", n: "Chegarachi", c: "#55762a", d: "5 yillik karyera: har yili yangi punkt, 3D kabina, pasport va baza.", big: true, av: { sk: "#c98f68", hair: "cap", hc: "#1d1a17", out: "#4e6a2a", acc: "badge", ac: "#e2b33c" } },
 { id: "taksi", n: "Taksi haydovchisi", c: "#b7860b", d: "5 kunlik ish haftasi: 3D shahar, yoʻlovchi va taom yetkazish, haqiqiy tarif, yoqilgʻi va jarimalar.", big: true, av: { sk: "#e0ac83", hair: "short", hc: "#2b211b", out: "#2f6f8f", acc: "", ac: "#f2c14e" } },
 { id: "ypx", n: "YPX xodimi", c: "#1c3f7a", d: "5 kunlik smena: 3D shaharda patrul, qochgan haydovchini quvish, YTH va chorrahani tartibga solish, haqiqiy jarimalar.", big: true, av: { sk: "#e3b48e", hair: "cap", hc: "#16264a", out: "#16264a", acc: "", ac: "#c9f24a" } },
 { id: "talim", n: "Taʼlim vaziri", c: "#d9711c", d: "Maktabgacha va maktab taʼlimi, oʻqituvchilar va darsliklar siyosati.", av: { sk: "#c99067", hair: "grey", hc: "#a3a8ad", out: "#3b3f46", acc: "tie+glasses", ac: "#d9711c" } },
 { id: "oqituvchi", n: "Oʻqituvchi", c: "#c2185b", d: "Maktabda matematikadan dars beradi va sinf rahbarligini olib boradi.", av: { sk: "#e3b590", hair: "long", hc: "#4a2c1d", out: "#6d2a4a", acc: "glasses", ac: "#2b2b2b", f: 1 } },
 { id: "shifokor", n: "Shifokor", c: "#d23f3f", d: "Oilaviy poliklinikada aholiga birlamchi tibbiy yordam koʻrsatadi.", av: { sk: "#d9a27f", hair: "scarf", hc: "#8fbcd4", out: "#f3f6f8", acc: "steth", ac: "#4a5560", f: 1 } },
 { id: "soliq", n: "Soliq inspektori", c: "#6a4ca0", d: "Soliqlar toʻgʻri va adolatli toʻlanishini nazorat qiladi.", av: { sk: "#d8a57f", hair: "short", hc: "#141414", out: "#2f2a45", acc: "tie+folder", ac: "#6a4ca0" } },
 { id: "bank", n: "Bank kredit mutaxassisi", c: "#1565c0", d: "Aholi va biznesga kredit berish boʻyicha xulosa tayyorlaydi.", av: { sk: "#e6b996", hair: "long", hc: "#1f1a17", out: "#1d3557", acc: "scarf", ac: "#4fa3e0", f: 1 } },
 { id: "tadbirkor", n: "Tadbirkor", c: "#b5602a", d: "Oʻz biznesini boshlaydi: kafe ochadi, jamoa yigʻadi, mijoz topadi.", av: { sk: "#cf966c", hair: "curly", hc: "#2b1d16", out: "#f1ede6", acc: "apron", ac: "#b5602a" } },
];
const SOON = { sudya: "Sudya", advokat: "Advokat", agronom: "Agronom", hamshira: "Hamshira" };

const CASES = [
{ id: "budjet", f: "iqtisod", t: "Tuman budjetida 9 milliardlik teshik", lvl: "Oʻrta", time: "45–60 daqiqa", skills: ["Budjet tahlili", "Hisob-kitob", "Xizmat xati"], jobs: ["Budjet mutaxassisi", "Iqtisodchi"],
 sum: "Yuqori budjetdan keladigan transfert qisqardi. Tuman budjetidagi tanqislikni hisoblang, uni yopish yoʻlini tanlang va hokimga xizmat xati yozing.",
 intro: ["Siz Bogʻiston tumani moliya boʻlimida yetakchi mutaxassissiz. Bugun ertalab xabar keldi: 2027-yilda tumanga yuqori budjetdan transfert 38 mlrd emas, 35 mlrd soʻm boʻladi.", "Hokim ertaga kechqurun yigʻilish oʻtkazadi. Unga uchta narsa kerak: teshik qancha, uni nima bilan yopamiz va bu qaror kimga qanday taʼsir qiladi."],
 tasks: [
  { t: "Tanqislikni hisoblang", brief: "Budjet loyihasi transfert 38 mlrd boʻlgan holatda tuzilgan. Transfert 3 mlrd ga kamaydi, xarajatlar oʻzgarmadi.",
   mat: [{ k: "table", cap: "Bogʻiston tumani budjeti loyihasi, 2027 (mlrd soʻm)", h: ["Daromadlar", "Summa"], r: [["Yer soligʻi", "9,8"], ["Jismoniy shaxslar mol-mulk soligʻi", "4,2"], ["Aylanmadan olinadigan soliqning tuman ulushi", "12,5"], ["Mahalliy yigʻimlar", "1,5"], ["Yuqori budjetdan transfert", "38,0"], ["Jami daromad", "66,0"]] },
         { k: "table", h: ["Xarajatlar", "Summa"], r: [["Taʼlim", "41,2"], ["Sogʻliqni saqlash", "14,6"], ["Obodonlashtirish va kommunal xoʻjalik", "9,4"], ["Ijtimoiy himoya", "3,1"], ["Boshqaruv", "3,7"], ["Jami xarajat", "72,0"]] }],
   q: { k: "num", p: "Transfert qisqargach, budjet tanqisligi necha mlrd soʻm boʻladi?", unit: "mlrd soʻm", a: 9, tol: 0.05, ex: "Yangi daromad: 66,0 − 3,0 = 63,0 mlrd. Xarajat 72,0 mlrd. Tanqislik: 72,0 − 63,0 = 9,0 mlrd soʻm. Eʼtibor bering: loyihada transfert qisqarmasdan oldin ham 6 mlrd tanqislik bor edi." } },
  { t: "Teshikni yopish yoʻlini tanlang", brief: "Moliya boʻlimi oltita chorani hisoblab chiqdi. Teshikni toʻliq yopadigan va odamlarga eng kam zarar keltiradigan toʻplamni tanlang.",
   mat: [{ k: "table", cap: "Mumkin boʻlgan choralar (2027-yil uchun taʼsiri)", h: ["Chora", "Budjetga", "Izoh"], r: [["A. Kadastrda yoʻq 3 400 ta uyni hisobga olish", "+2,4 mlrd", "Har yili takrorlanadi, 6 oylik ish"], ["B. Boʻsh 120 ga yerni auksionga chiqarish", "+5,5 mlrd", "Bir martalik daromad"], ["C. 11 ta maktab taʼmirini keyingi yilga surish", "+4,0 mlrd", "Bu maktablarda tom oqadi"], ["D. Mahalliy yigʻimlarni 2 barobar oshirish", "+1,5 mlrd", "Kichik biznesga qoʻshimcha yuk"], ["E. Koʻcha chiroqlarini LEDga almashtirish", "−1,5 mlrd", "2,4 mlrd sarmoya, yiliga 0,9 mlrd tejaydi"], ["F. Boshqaruv xarajatlarini 30% qisqartirish", "+1,1 mlrd", "Boʻsh shtatlar va xizmat avtomobillari"]] }],
   q: { k: "choice", p: "Qaysi toʻplamni taklif qilasiz?", o: [
    { t: "B + C", ok: false, w: "9,5 mlrd: teshik yopiladi, lekin 11 ta maktab yana bir qishni oqayotgan tom ostida oʻtkazadi. Ijtimoiy xarajatni kesish eng oxirgi chora boʻlishi kerak." },
    { t: "A + B + F", ok: true, w: "2,4 + 5,5 + 1,1 = 9,0 mlrd: teshik toʻliq yopiladi, maktab va kasalxonaga tegilmaydi. Faqat B bir martalik ekanini yodda tuting: 2028-yilda bu 5,5 mlrd yana kerak boʻladi." },
    { t: "A + D + E", ok: false, w: "2,4 + 1,5 − 1,5 = 2,4 mlrd. LED keyingi yillarda tejaydi, lekin birinchi yili pul talab qiladi. Teshik yopilmaydi." },
    { t: "B + D + F", ok: false, w: "5,5 + 1,5 + 1,1 = 8,1 mlrd: teshik toʻliq yopilmaydi, ustiga biznesga yuk tushadi." }] } },
  { t: "Hokimga xizmat xati yozing", brief: "Hokim uzun hisobot oʻqimaydi. 5–7 jumlada yozing: teshik qancha, nimani taklif qilasiz, qanday xavf bor va keyingi yil uchun nima qilish kerak.", mat: [],
   q: { k: "text", p: "Xizmat xati matni", min: 250,
    model: "Hurmatli hokim! Transfert 3 mlrd soʻmga qisqargani sababli 2027-yil budjeti tanqisligi 9,0 mlrd soʻmga yetdi. Uni ijtimoiy xarajatlarga tegmasdan yopishni taklif qilamiz: kadastrda yoʻq 3 400 ta uyni hisobga olish (+2,4 mlrd), boʻsh 120 ga yerni auksionga chiqarish (+5,5 mlrd) va boshqaruv xarajatlarini 30% qisqartirish (+1,1 mlrd). Maktablar taʼmiri va sogʻliqni saqlash xarajatlari oʻzgarmaydi. Asosiy xavf: auksion daromadi bir martalik, 2028-yilda bu 5,5 mlrd yana kerak boʻladi. Shuning uchun 2027-yil ichida doimiy daromad manbalarini kengaytirish rejasini tayyorlashni soʻraymiz: mol-mulk bazasini toʻliq inventarizatsiya qilish va koʻcha chiroqlarini LEDga bosqichma-bosqich oʻtkazish.",
    rub: ["Tanqislik summasi aniq koʻrsatilgan (9 mlrd)", "Har bir chora va uning summasi yozilgan", "Maktab va sogʻliqni saqlash xarajatlari himoya qilingani aytilgan", "Auksion daromadi bir martalik ekani xavf sifatida koʻrsatilgan", "Keyingi yil uchun doimiy yechim taklif qilingan", "Matn qisqa: 7 jumladan oshmagan"] } }
 ] },

{ id: "kredit", f: "bank", t: "Novvoyxonaga kredit: berasizmi?", lvl: "Oʻrta", time: "40–55 daqiqa", skills: ["Moliyaviy tahlil", "Risk baholash", "Kredit xulosasi"], jobs: ["Kredit mutaxassisi", "Risk tahlilchisi"],
 sum: "Oilaviy novvoyxona yangi pech uchun 180 mln soʻm soʻramoqda. Pul oqimini hisoblang, hujjatlardagi xavflarni toping va kredit qoʻmitasiga xulosa yozing.",
 intro: ["Siz tijorat bankining kichik biznes boʻlimida kredit mutaxassisisiz. «Non uyi» oilaviy korxonasi yangi tandir-pech uchun 180 mln soʻm soʻradi: 24 oyga, yillik 24% bilan. Oylik toʻlov 9,5 mln soʻm boʻladi.", "Bankning ichki qoidasi: mijozning barcha kredit toʻlovlari oylik sof pul oqimining 70% idan oshmasligi kerak. Mijozda allaqachon avtomashina krediti bor: oyiga 2,0 mln soʻm."],
 tasks: [
  { t: "Pech bilan pul oqimini hisoblang", brief: "Direktor: «Yangi pech bilan tushum 25% oshadi». Tekshirdingiz: xom ashyo ham 25% oshadi, elektr 2 mln soʻmga qimmatlaydi, soliq tushumning 4% i boʻlib qoladi. Ish haqi va ijara oʻzgarmaydi.",
   mat: [{ k: "table", cap: "Oxirgi 6 oy oʻrtachasi (mln soʻm, oyiga)", h: ["Koʻrsatkich", "Hozir"], r: [["Tushum", "96,0"], ["Xom ashyo (un, yogʻ, tuz)", "52,0"], ["Ish haqi", "18,0"], ["Ijara", "6,0"], ["Kommunal (elektr, gaz)", "5,0"], ["Soliq (tushumning 4%)", "3,84"], ["Sof pul oqimi", "11,16"]] }],
   q: { k: "num", p: "Pech ishga tushgach, oylik sof pul oqimi necha mln soʻm boʻladi?", unit: "mln soʻm", a: 19.2, tol: 0.15, ex: "Tushum: 96 × 1,25 = 120. Xom ashyo: 52 × 1,25 = 65. Kommunal: 5 + 2 = 7. Soliq: 120 × 4% = 4,8. Xarajat: 65 + 18 + 6 + 7 + 4,8 = 100,8. Sof pul oqimi: 120 − 100,8 = 19,2 mln soʻm. Barcha kredit toʻlovlari 9,5 + 2,0 = 11,5 mln, bu pul oqimining 60% i: bank qoidasi bajariladi. Pech boʻlmasa esa 11,5 / 11,16 = 103%: mijoz toʻlay olmaydi." } },
  { t: "Hujjatlardagi xavflarni baholang", brief: "Mijozning hujjatlarini tekshirdingiz. Toʻrtta topilma bor.",
   mat: [{ k: "table", cap: "Hujjatlarni tekshirish natijasi", h: ["Hujjat", "Topilma"], r: [["Ijara shartnomasi", "Sex binosi ijarasi 8 oydan keyin tugaydi, uzaytirish kelishilmagan"], ["Garov", "Faqat yangi pech: bozor qiymati 150 mln soʻm (kredit 180 mln)"], ["Kredit tarixi", "2 yil oldin 12 kunlik kechikish, hozir qarzdorlik yoʻq"], ["Tushumni tasdiqlash", "Kassa daftarida 96 mln, bank hisobi orqali 61 mln oʻtgan, qolgani naqd"]] }],
   q: { k: "choice", p: "Kredit qoʻmitasiga qanday qaror taklif qilasiz?", o: [
    { t: "Rad etish: hozirgi pul oqimi toʻlovni koʻtarmaydi", ok: false, w: "Hozir koʻtarmaydi, lekin kredit aynan pul oqimini oshirish uchun olinmoqda. Pech bilan yuk 60% chiqdi. Rad etish asosli emas, xavfni shartlar bilan kamaytirish mumkin." },
    { t: "Shartli maʼqullash: ijara kamida 24 oyga uzaytirilsin, qoʻshimcha garov qoʻyilsin, tushum bank hisobi orqali oʻtsin", ok: true, w: "Toʻgʻri. Uchta xavf bor: ijara kredit muddatidan oldin tugaydi, garov kreditdan arzon, tushumning uchdan biri tasdiqlanmagan. Har biriga shart qoʻyilsa, kredit xavfsizroq boʻladi. Eski 12 kunlik kechikish toʻsiq emas." },
    { t: "Maʼqullash: pech garov sifatida yetarli", ok: false, w: "Pech 150 mln turadi, kredit 180 mln. Garov qarzni qoplamaydi, sotilganda esa ishlatilgan pech yanada arzon boʻladi." },
    { t: "Rad etish: kredit tarixida kechikish bor", ok: false, w: "Bitta 12 kunlik kechikish 2 yil oldin boʻlgan va yopilgan. Yolgʻiz oʻzi rad etishga asos emas." }] } },
  { t: "Kredit qoʻmitasiga xulosa", brief: "5–7 jumla: tavsiyangiz, uni asoslaydigan raqamlar, shartlar va qolgan xavf.", mat: [],
   q: { k: "text", p: "Xulosa matni", min: 250,
    model: "«Non uyi» oilaviy korxonasiga 180 mln soʻm, 24 oyga kredit berishni shartli maʼqullashni taklif qilaman. Hozirgi pul oqimi (11,2 mln) toʻlovlarni koʻtarmaydi, lekin pech ishga tushgach sof pul oqimi 19,2 mln soʻmga yetadi va barcha kredit toʻlovlari (11,5 mln) uning 60% ini tashkil qiladi, bu bank chegarasidan (70%) past. Shartlar: sex ijarasi kamida kredit muddatigacha uzaytirilsin; pechdan tashqari qoʻshimcha garov qoʻyilsin, garov qiymati kreditning kamida 125% i boʻlsin; tushum bank hisobi orqali oʻtsin. Asosiy xavf: tushumning 35 mln soʻmi naqd va tasdiqlanmagan, prognoz shu tushumga tayanadi. Birinchi 6 oy davomida oylik tushum hisobotini kuzatishni taklif qilaman.",
    rub: ["Tavsiya aniq: shartli maʼqullash", "Pul oqimi va yuk ulushi raqamlari keltirilgan (19,2 mln, 60%)", "Ijara muddati boʻyicha shart bor", "Garov yetishmasligi va qoʻshimcha garov aytilgan", "Naqd tushum tasdiqlanmagani xavf sifatida koʻrsatilgan", "Kuzatuv (monitoring) taklif qilingan"] } }
 ] },

{ id: "bogcha", f: "davlat", t: "Yangi bogʻcha qaysi mahallaga kerak?", lvl: "Boshlangʻich", time: "35–45 daqiqa", skills: ["Maʼlumot tahlili", "Ustuvorlik belgilash", "Asoslash"], jobs: ["Hokimlik mutaxassisi", "Hududiy rivojlanish tahlilchisi"],
 sum: "Tumanda bitta yangi bogʻcha qurishga pul bor. Toʻrt mahalla maʼlumotlarini solishtiring, joyni tanlang va qaroringizni hokim yigʻilishida asoslang.",
 intro: ["Siz Bogʻiston tumani hokimligida ijtimoiy soha boʻyicha mutaxassissiz. 2027-yil budjetida 240 oʻrinli bitta davlat bogʻchasi uchun 8,5 mlrd soʻm ajratildi.", "Toʻrt mahalla raisi bogʻcha oʻzlarida boʻlishini soʻrab murojaat qildi. Hokim raqamlarga asoslangan taklif kutmoqda."],
 tasks: [
  { t: "Qamrovni hisoblang", brief: "Qamrov: mahalladagi bogʻcha oʻrinlari 3–6 yoshli bolalar soniga nisbatan necha foiz.",
   mat: [{ k: "table", cap: "Mahallalar boʻyicha maʼlumot", h: ["Mahalla", "3–6 yoshli bolalar", "Mavjud oʻrinlar", "Eng yaqin bogʻchagacha", "Boʻsh yer"], r: [["Navroʻz", "640", "260", "0,8 km", "0,6 ga, maktab yonida"], ["Bogʻbon", "410", "300", "0,5 km", "0,4 ga"], ["Yangiobod", "720", "180", "3,2 km", "0,9 ga, suv va kanalizatsiya yoʻq"], ["Doʻstlik", "350", "120", "2,1 km", "Yoʻq"]] }],
   q: { k: "num", p: "Yangiobod mahallasida qamrov necha foiz?", unit: "%", a: 25, tol: 0.5, ex: "180 / 720 = 0,25, yaʼni 25%. Solishtirish uchun: Navroʻz 40,6%, Bogʻbon 73,2%, Doʻstlik 34,3%. Yangiobodda har toʻrt boladan uchtasi bogʻchaga bormaydi, eng yaqin bogʻcha esa 3,2 km uzoqda." } },
  { t: "Joyni tanlang", brief: "Bogʻcha 240 oʻrinli. Yer tayyor boʻlsa narxi 8,5 mlrd soʻm. Yangiobodda yerni suv va kanalizatsiyaga ulash uchun yana 1,4 mlrd kerak, viloyat bu farqni qoplashga rozi.", mat: [],
   q: { k: "choice", p: "Bogʻchani qayerga qurishni taklif qilasiz?", o: [
    { t: "Navroʻz: yer tayyor, qoʻshimcha xarajat yoʻq", ok: false, w: "Arzonroq, lekin Navroʻzda qamrov 40,6% va bogʻcha 0,8 km da bor. Yangiobodda 540 bola oʻrinsiz, eng yaqin bogʻcha 3,2 km uzoqda. Navroʻz keyingi navbatda boʻlishi mumkin." },
    { t: "Yangiobod: eng past qamrov va eng uzoq masofa", ok: true, w: "Toʻgʻri. Qurilgandan keyin qamrov (180 + 240) / 720 = 58% ga koʻtariladi. Qoʻshimcha 1,4 mlrd viloyat hisobidan, jami 9,9 mlrd." },
    { t: "Doʻstlik: bolalar kam, lekin qamrov past", ok: false, w: "Doʻstlikda boʻsh yer yoʻq, bogʻcha qurib boʻlmaydi. U yerga arzonroq yechim kerak: oilaviy bogʻcha guruhlari yoki bino ijarasi." },
    { t: "Bogʻbon: eng koʻp oʻrin shu yerda bor", ok: false, w: "Bogʻbonda qamrov allaqachon 73%. Yangi bogʻcha eng kam kerak boʻlgan joy shu." }] } },
  { t: "Qaroringizni asoslang", brief: "Yigʻilishda toʻrtala mahalla raisi oʻtiradi. 5–7 jumlali nutq yozing: nega aynan shu mahalla va qolganlar uchun nima qilinadi.", mat: [],
   q: { k: "text", p: "Yigʻilish uchun nutq", min: 250,
    model: "Bogʻchani Yangiobod mahallasida qurishni taklif qilamiz. U yerda 720 nafar 3–6 yoshli bolaga atigi 180 oʻrin bor, qamrov 25%, eng yaqin bogʻcha esa 3,2 km uzoqda. Yangi 240 oʻrin qamrovni 58% ga koʻtaradi. Yerni suv va kanalizatsiyaga ulash uchun qoʻshimcha 1,4 mlrd soʻm kerak, viloyat buni qoplashga rozi, jami 9,9 mlrd. Navroʻzda qamrov 41%: bu mahalla keyingi yilgi dasturga birinchi boʻlib kiritiladi, maktab yonidagi 0,6 ga yer saqlab qolinadi. Doʻstlikda yer yoʻq, shuning uchun u yerda 2027-yildayoq oilaviy bogʻcha guruhlarini ochish va bino ijarasini koʻrib chiqishni taklif qilamiz.",
    rub: ["Tanlangan mahalla va uning qamrovi (25%) aytilgan", "Masofa (3,2 km) dalil sifatida keltirilgan", "Qurilgandan keyingi qamrov hisoblangan (taxminan 58%)", "Qoʻshimcha 1,4 mlrd va uni kim qoplashi aytilgan", "Navroʻz uchun keyingi qadam bor", "Doʻstlik uchun arzon yechim taklif qilingan"] } }
 ] },

{ id: "sinf", f: "talim", t: "8-B sinf: matematika natijasi nega tushdi?", lvl: "Boshlangʻich", time: "35–45 daqiqa", skills: ["Natijalar tahlili", "Sabab topish", "Reja tuzish"], jobs: ["Oʻqituvchi", "Metodist"],
 sum: "Ikkinchi chorakda sinfning matematika natijasi keskin tushdi. Mavzular boʻyicha ballarni tahlil qiling, asosiy sababni toping va 3 haftalik tiklash rejasini yozing.",
 intro: ["Siz maktabda matematika oʻqituvchisisiz va yangi chorakdan 8-B sinfni qabul qildingiz. Direktor oʻrinbosari sinfning 2-chorak natijalarini stolingizga qoʻydi: «Ota-onalar xavotirda. Nima boʻlganini va nima qilishimizni tushuntiring».", "Sinfda 30 nafar oʻquvchi. Noyabrda sinfning oldingi matematika oʻqituvchisi 3 hafta kasal boʻlgan, darslarni boshqa fan oʻqituvchisi oʻtgan."],
 tasks: [
  { t: "Oʻzgarishni hisoblang", brief: "Har chorakda bitta nazorat ishi: toʻrt mavzu, har biri teng ogʻirlikda.",
   mat: [{ k: "table", cap: "Nazorat ishi: mavzular boʻyicha oʻrtacha natija (%)", h: ["Mavzu", "1-chorak", "2-chorak"], r: [["Kasrlar", "72", "70"], ["Chiziqli tenglamalar", "68", "41"], ["Geometriya: uchburchaklar", "64", "62"], ["Matnli masalalar", "55", "52"]] },
         { k: "table", cap: "Qoʻshimcha maʼlumot", h: ["Koʻrsatkich", "1-chorak", "2-chorak"], r: [["Davomat", "94%", "86%"], ["40% dan past natija olganlar", "3 nafar", "9 nafar"]] }],
   q: { k: "num", p: "Sinfning umumiy oʻrtacha natijasi necha foiz punktga tushgan?", unit: "punkt", a: 8.5, tol: 0.1, ex: "1-chorak: (72 + 68 + 64 + 55) / 4 = 64,75%. 2-chorak: (70 + 41 + 62 + 52) / 4 = 56,25%. Farq: 8,5 punkt. Yoʻqotishning katta qismi bitta mavzuda: tenglamalar 27 punktga tushgan, qolgan uch mavzu 2–3 punkt." } },
  { t: "Asosiy sababni toping", brief: "Bitta asosiy sababni tanlang. Raqamlar nimani koʻrsatayotganiga eʼtibor bering.", mat: [],
   q: { k: "choice", p: "Natija tushishining asosiy sababi nima?", o: [
    { t: "Oʻquvchilar dangasa boʻlib qolgan", ok: false, w: "Unda hamma mavzu tushgan boʻlardi. Kasrlar, geometriya va masalalar deyarli oʻzgarmagan." },
    { t: "Tenglamalar mavzusi oʻqituvchi yoʻqligida oʻtilgan: sinfda bilim boʻshligʻi paydo boʻlgan", ok: true, w: "Toʻgʻri. Tenglamalar noyabrda, aynan oʻsha 3 haftada oʻtilgan. Bitta mavzu 27 punkt tushgan, qolganlari barqaror." },
    { t: "Davomat tushgani", ok: false, w: "Davomat ham taʼsir qilgan, lekin u barcha mavzularga teng taʼsir qilardi. Asosiy sabab bitta mavzuga bogʻliq." },
    { t: "Nazorat ishi juda qiyin boʻlgan", ok: false, w: "Ish toʻrt mavzudan iborat edi va uchtasida natija avvalgidek. Qiyinlik bitta mavzuda, testning oʻzida emas." }] } },
  { t: "3 haftalik tiklash rejasi", brief: "Direktor oʻrinbosari va ota-onalar uchun qisqa reja: nima qilinadi, kim bilan, qachon va natija qanday oʻlchanadi.", mat: [],
   q: { k: "text", p: "Tiklash rejasi", min: 250,
    model: "1-hafta: tenglamalar boʻyicha 15 daqiqalik diagnostika testi oʻtkazaman va har bir oʻquvchi qaysi qadamda xato qilishini aniqlayman. 1–2-haftalar: mavzuni qayta oʻtish uchun har darsning 20 daqiqasini ajrataman, qolgan vaqt yangi mavzuga. 40% dan past natija olgan 9 nafar oʻquvchi uchun haftada 2 marta darsdan keyin 30 daqiqalik guruh mashgʻuloti, kuchli oʻquvchilardan juft-yordamchi tayinlayman. Ota-onalarga sinf guruhida reja va uyda bajariladigan 10 ta masalani yuboraman. Davomati past oʻquvchilar bilan sinf rahbari alohida gaplashadi. 3-hafta oxirida qayta nazorat: maqsad tenglamalar boʻyicha kamida 60%.",
    rub: ["Diagnostika bilan boshlangan", "Tenglamalar mavzusini qayta oʻtish vaqti aniq", "9 nafar past natijali oʻquvchi uchun alohida yordam", "Ota-onalar bilan aloqa rejasi bor", "Davomat masalasi hisobga olingan", "Natijani oʻlchash: sana va maqsadli ball"] } }
 ] },

{ id: "navbat", f: "sogliq", t: "Poliklinikada ertalabki navbat", lvl: "Oʻrta", time: "40–50 daqiqa", skills: ["Oqim tahlili", "Jarayonni qayta qurish", "Boshqaruv qarori"], jobs: ["Poliklinika menejeri", "Oilaviy shifokor"],
 sum: "Ertalab bemorlar 3 soatgacha navbatda turibdi. Bemorlar oqimini hisoblang, eng samarali chorani tanlang va bosh shifokorga reja yozing.",
 intro: ["Siz oilaviy poliklinikada bosh shifokor oʻrinbosarisiz. Shikoyatlar koʻpaydi: ertalab bemorlar yoʻlakda 2–3 soat kutishmoqda, keksalar oʻtirishga joy topolmaydi.", "Qabulda 3 nafar oilaviy shifokor ishlaydi. Har biri soatiga 4 bemorni qabul qiladi (15 daqiqadan). Qabul 08:00 dan 13:00 gacha."],
 tasks: [
  { t: "Navbatni hisoblang", brief: "Bir haftalik kuzatuv: bemorlar soat boʻyicha qachon keladi. Shifokorlar soatiga jami 12 bemorni qabul qiladi.",
   mat: [{ k: "table", cap: "Bemorlar kelishi, oʻrtacha ish kuni", h: ["Vaqt", "Kelgan bemorlar"], r: [["08:00–09:00", "42"], ["09:00–10:00", "30"], ["10:00–11:00", "18"], ["11:00–12:00", "12"], ["12:00–13:00", "6"], ["Jami", "108"]] },
         { k: "table", cap: "Tashrif sabablari", h: ["Sabab", "Ulush"], r: [["Kasallik boʻyicha qabul", "60%"], ["Maʼlumotnoma (spravka) olish", "25%"], ["Retseptni yangilash", "15%"]] }],
   q: { k: "num", p: "Soat 13:00 da navbatda nechta bemor qabul qilinmay qoladi?", unit: "bemor", a: 48, tol: 0, ex: "Har soat: navbat = oldingi navbat + kelganlar − 12. 09:00 da 42 − 12 = 30; 10:00 da 30 + 30 − 12 = 48; 11:00 da 48 + 18 − 12 = 54; 12:00 da 54 + 12 − 12 = 54; 13:00 da 54 + 6 − 12 = 48. 5 soatda 108 bemor keladi, shifokorlar esa 60 tasini qabul qila oladi." } },
  { t: "Eng samarali chorani tanlang", brief: "Budjet cheklangan: yangi shifokor ishga olish qimmat, shifokor topish ham qiyin.", mat: [],
   q: { k: "choice", p: "Qaysi chora navbatni eng koʻp qisqartiradi?", o: [
    { t: "Toʻrtinchi shifokorni ishga olish", ok: false, w: "Quvvat 60 dan 80 ga oshadi, lekin 108 bemorga baribir yetmaydi va bu eng qimmat yoʻl." },
    { t: "Spravka va retseptlarni hamshiraga va onlayn xizmatga oʻtkazish, qabulga oldindan yozish", ok: true, w: "Toʻgʻri. Bemorlarning 40% i (43 kishi) shifokor koʻrigiga muhtoj emas. Shifokorga 65 bemor qoladi, oldindan yozilish ularni 5 soatga teng taqsimlaydi va ertalabki toʻplanish yoʻqoladi." },
    { t: "Qabulni soat 07:00 dan boshlash", ok: false, w: "Bir soat qoʻshiladi (+12 bemor), lekin bemorlar shunchaki ertaroq kela boshlaydi. Muammo ildizi oʻzgarmaydi." },
    { t: "Har bir bemorga 10 daqiqa ajratish", ok: false, w: "Quvvat oshadi, lekin qabul sifati tushadi: 10 daqiqada koʻrik va maslahatga ulgurib boʻlmaydi." }] } },
  { t: "Bosh shifokorga reja", brief: "Bir oyda navbatni qisqartirish rejasi, 5–7 jumla: nima oʻzgaradi, kim nimaga javob beradi, natija qanday oʻlchanadi.", mat: [],
   q: { k: "text", p: "Reja matni", min: 250,
    model: "Ertalab 5 soatda 108 bemor keladi, shifokorlar esa 60 tasini qabul qila oladi: 13:00 da 48 bemor navbatda qoladi. Bemorlarning 40% i spravka va retsept uchun keladi, ularga shifokor koʻrigi shart emas. Birinchi haftadan spravka va retseptlarni alohida xonada hamshira beradi, retseptni yangilashni onlayn ham qilish mumkin boʻladi. Shifokor qabuliga oldindan yozilish joriy qilinadi: registraturaga telefon orqali va onlayn, har 15 daqiqaga bitta bemor. Keksalar uchun telefon orqali yozilish va kutish zalida joy saqlanadi. Har hafta oʻrtacha kutish vaqtini oʻlchaymiz, maqsad bir oyda 30 daqiqadan kam.",
    rub: ["Muammo raqamlarda (108 va 60, 48 kishi)", "Talab qismlarga ajratilgan (40% shifokorsiz)", "Hamshira roli va onlayn xizmat aytilgan", "Oldindan yozilish tizimi taklif qilingan", "Keksalar va internetdan foydalanmaydiganlar hisobga olingan", "Oʻlchanadigan maqsad bor (kutish vaqti)"] } }
 ] },

{ id: "tolov", f: "it", t: "Ilovada pul ikki marta yechilyapti", lvl: "Oʻrta", time: "40–50 daqiqa", skills: ["Loglarni tahlil qilish", "Sababni aniqlash", "Incident hisoboti"], jobs: ["Dasturchi", "QA muhandisi"],
 sum: "Kommunal toʻlov ilovasida ayrim foydalanuvchilardan pul ikki marta yechildi. Taʼsir koʻlamini hisoblang, loglardan sababni toping va incident hisobotini yozing.",
 intro: ["Siz kommunal toʻlovlar ilovasini ishlab chiqadigan jamoada backend dasturchisiz. Ikki kunda qoʻllab-quvvatlash xizmatiga 37 ta shikoyat keldi: «Gaz uchun toʻladim, kartamdan ikki marta yechildi».", "Jamoa rahbari: «Sababni toping, nima qilishimizni ayting. Ertaga ertalab rahbariyatga hisobot beramiz»."],
 tasks: [
  { t: "Taʼsir koʻlamini hisoblang", brief: "Shikoyatlar va toʻlov loglarini solishtirdingiz: shikoyat qilgan 37 kishining hammasida haqiqatan ikkita bir xil toʻlov bor.",
   mat: [{ k: "table", cap: "Ikki kunlik statistika", h: ["Koʻrsatkich", "Qiymat"], r: [["Jami toʻlovlar", "1 850"], ["Ikki marta yechilgan toʻlovlar", "37"], ["Oʻrtacha toʻlov summasi", "210 000 soʻm"]] }],
   q: { k: "num", p: "Toʻlovlarning necha foizi ikki marta yechilgan?", unit: "%", a: 2, tol: 0.05, ex: "37 / 1 850 = 0,02, yaʼni 2%. Foydalanuvchilardan ortiqcha yechilgan pul: 37 × 210 000 = 7,77 mln soʻm. Uni qaytarish kerak." } },
  { t: "Sababni toping", brief: "Ikki marta yechilgan toʻlovlardan birining logi. Vaqt, soʻrov va javobga eʼtibor bering.",
   mat: [{ k: "log", cap: "payment-service log, 19:42 (soddalashtirilgan)", l: ["19:42:03.120  POST /pay  user=58213  amount=210000  order=G-77812", "19:42:03.140  -> provider: charge request sent", "19:42:13.140  ! client timeout after 10 s, retrying (1/3)", "19:42:13.160  POST /pay  user=58213  amount=210000  order=G-77812", "19:42:13.180  -> provider: charge request sent", "19:42:15.050  <- provider: charge OK  txn=P-901233  (first request, 12 s)", "19:42:16.410  <- provider: charge OK  txn=P-901247  (second request)", "19:42:16.430  order G-77812 marked PAID twice"] },
         { k: "table", cap: "Provayder javob vaqti, soat boʻyicha", h: ["Vaqt", "Oʻrtacha javob", "10 s dan oshgan"], r: [["09:00–12:00", "2,1 s", "0,1%"], ["12:00–19:00", "3,4 s", "0,4%"], ["19:00–21:00", "9,8 s", "6,5%"]] }],
   q: { k: "choice", p: "Ikki marta yechilishning asosiy sababi nima?", o: [
    { t: "Toʻlov provayderi xatoligi: u bitta soʻrovni ikki marta bajargan", ok: false, w: "Logda ikkita alohida soʻrov bor (P-901233 va P-901247). Provayder har birini bir marta bajargan." },
    { t: "Ilova 10 soniyada javob kelmasa soʻrovni takrorlaydi, server esa bir xil buyurtmaga ikkinchi toʻlovni rad etmaydi", ok: true, w: "Toʻgʻri. Kechqurun provayder sekinlashadi, ilova taymaut boʻlib qayta yuboradi. Bir xil buyurtma uchun idempotentlik kaliti yoʻq, shuning uchun ikkala soʻrov ham pul yechadi." },
    { t: "Foydalanuvchilar «Toʻlash» tugmasini ikki marta bosgan", ok: false, w: "Logda qayta urinish ilovaning oʻzidan: «client timeout after 10 s, retrying». Foydalanuvchi aybdor emas." },
    { t: "Internet sekin ishlagan", ok: false, w: "Sekinlik provayder tomonida va faqat kechqurun. Bu muammoni kuchaytiradi, lekin asosiy xato takroriy soʻrovni ajrata olmaslikda." }] } },
  { t: "Incident hisoboti", brief: "Rahbariyat uchun 5–7 jumla: nima boʻldi, kimga taʼsir qildi, hozir nima qilindi va qanday qilib takrorlanmasligi taʼminlanadi.", mat: [],
   q: { k: "text", p: "Hisobot matni", min: 250,
    model: "Ikki kunda 1 850 ta toʻlovdan 37 tasida (2%) foydalanuvchilardan pul ikki marta yechildi, jami 7,77 mln soʻm. Sabab: kechki soatlarda provayder javobi 10 soniyadan oshganda ilova soʻrovni avtomatik takrorlaydi, server esa bir xil buyurtmaga ikkinchi toʻlovni rad etmaydi. Bugun avtomatik takrorlash oʻchirildi va taymaut 30 soniyaga uzaytirildi. Ortiqcha yechilgan pul 37 foydalanuvchiga 3 ish kuni ichida qaytariladi, ularga SMS bilan xabar beriladi. Doimiy yechim: har bir buyurtmaga idempotentlik kaliti qoʻshiladi, server bir buyurtmaga faqat bitta muvaffaqiyatli toʻlovni qabul qiladi; bu hafta oxirigacha chiqadi. Ikki marta toʻlov holatlari uchun avtomatik ogohlantirish sozlandi.",
    rub: ["Koʻlam raqamlarda (37 ta, 2%, summa)", "Texnik sabab aniq yozilgan", "Bugungi tezkor chora bor", "Pulni qaytarish va foydalanuvchiga xabar berish rejasi", "Doimiy yechim: idempotentlik kaliti", "Monitoring yoki ogohlantirish taklif qilingan"] } }
 ] },

{ id: "chegara", f: "logistika", t: "Chegara postida yuk mashinalari navbati", lvl: "Oʻrta", time: "40–55 daqiqa", skills: ["Quvvat va navbat hisobi", "Chora tanlash", "Taklif yozish"], jobs: ["Logistika menejeri", "Bojxona inspektori", "Chegarachi"],
 sum: "Avtomobil oʻtkazish punktida kechqurun yuzlab yuk mashinasi navbatda qolmoqda. Navbatni hisoblang, eng tez taʼsir qiladigan chorani tanlang va taklif yozing.",
 real: [{ x: "Oʻzbekiston–Qozogʻiston chegarasidagi postlar orqali sutkasiga oʻtadigan yuk mashinalari 2021-yildagi 1 165 tadan 2026-yil noyabrida 3 130 taga yetdi.", s: "Spot, 2026-11-20", u: "https://www.spot.uz/oz/2026/11/20/uzb-kz-border/" },
        { x: "«Gʻishtkoʻprik» posti taʼmirdan keyin 2026-yil 25-noyabrda yangilangan holda qayta ochildi.", s: "Daryo, 2026-11-25", u: "https://daryo.uz/2026/11/25/ozbekiston-va-qozogiston-chegarasidagi-gishtkoprik-va-jibek-joli-bojxona-postlari-ochildi/" }],
 intro: ["Siz avtomobil oʻtkazish punktida logistika boʻyicha mutaxassissiz. Haydovchilar uyushmasi shikoyat qildi: kechqurun navbat kilometrlarga choʻziladi, haydovchilar tunni yoʻl chetida oʻtkazadi.", "Postda yuk mashinalari uchun 6 ta yoʻlak bor. Bitta yoʻlak bitta mashinani oʻrtacha 12 daqiqada tekshiradi. Post sutka davomida ishlaydi."],
 tasks: [
  { t: "Kun oxiridagi navbatni hisoblang", brief: "Bir yoʻlak soatiga 5 ta mashina oʻtkazadi, 6 ta yoʻlak soatiga 30 ta. Kun boshida (00:00) navbat yoʻq.",
   mat: [{ k: "table", cap: "Yuk mashinalari kelishi, oʻrtacha sutka", h: ["Vaqt", "Kelgan mashinalar", "Soatiga"], r: [["00:00–06:00", "60", "10"], ["06:00–12:00", "240", "40"], ["12:00–18:00", "270", "45"], ["18:00–24:00", "150", "25"], ["Sutka", "720", ""]] }],
   q: { k: "num", p: "Soat 24:00 da navbatda nechta mashina qoladi?", unit: "mashina", a: 120, tol: 0, ex: "Har 6 soatda post 180 ta mashina oʻtkazadi. 00–06: 60 keldi, hammasi oʻtdi, navbat 0. 06–12: 240 − 180 = 60. 12–18: 60 + 270 − 180 = 150. 18–24: 150 + 150 − 180 = 120. Sutkada 720 mashina keladi va post 720 tasini oʻtkaza oladi, lekin deyarli hammasi kunduzi keladi: tunda yoʻlaklar boʻsh turadi." } },
  { t: "Eng tez taʼsir qiladigan chorani tanlang", brief: "Choralarni narxi va qancha vaqtda ishga tushishi boʻyicha solishtiring.",
   mat: [{ k: "table", cap: "Taklif qilingan choralar", h: ["Chora", "Narxi", "Ishga tushadi"], r: [["Yana 2 ta yoʻlak qurish", "Yuqori", "1–2 yilda"], ["Elektron navbat: haydovchi kelish vaqtini oldindan band qiladi", "Past", "2–3 oyda"], ["Ishonchli tashuvchilarga «yashil yoʻlak»", "Past", "6 oyda"], ["Tunda tekshiruvni toʻxtatish", "Yoʻq", "Darhol"]] }],
   q: { k: "choice", p: "Qaysi chora navbatni eng tez va arzon kamaytiradi?", o: [
    { t: "Yana 2 ta yoʻlak qurish", ok: false, w: "Quvvat soatiga 40 taga oshadi va navbat deyarli yoʻqoladi, lekin qurilish 1–2 yil va katta pul. Muammo quvvatda emas, kelish vaqtida." },
    { t: "Elektron navbat: kelish vaqtini sutka boʻylab taqsimlash", ok: true, w: "Toʻgʻri. Sutkalik quvvat (720) kelayotgan mashinalarga teng. Kunduzgi mashinalarning bir qismi tunga oʻtsa, navbat deyarli yoʻqoladi va yangi yoʻlak shart boʻlmaydi." },
    { t: "Ishonchli tashuvchilarga «yashil yoʻlak»", ok: false, w: "Foydali: ishonchli tashuvchilarni tez oʻtkazadi. Lekin u 6 oyda ishga tushadi va kunduzgi toʻplanishni yolgʻiz oʻzi hal qilmaydi. Elektron navbatdan keyingi qadam." },
    { t: "Tunda tekshiruvni toʻxtatish", ok: false, w: "Aksincha: tun eng boʻsh vaqt. Toʻxtatsa, kunduzgi navbat yanada uzayadi." }] } },
  { t: "Taklif yozing", brief: "Post rahbariyati va haydovchilar uyushmasi uchun 5–7 jumlali taklif.", mat: [],
   q: { k: "text", p: "Taklif matni", min: 250,
    model: "Postga sutkasiga 720 ta yuk mashinasi keladi va post ham 720 tasini oʻtkaza oladi, lekin mashinalarning 90% dan ortigʻi soat 06:00 dan 24:00 gacha keladi. Natijada soat 18:00 da navbatda 150 ta mashina toʻplanadi va yarim tunda ham 120 tasi qoladi, tunda esa yoʻlaklar boʻsh. Taklif: 2–3 oy ichida elektron navbat joriy qilinsin, haydovchi kelish vaqtini oldindan band qiladi, tungi vaqtni band qilganlar ustuvor oʻtadi. Qoʻshni davlat posti bilan navbat jadvali kelishiladi, aks holda mashinalar narigi tomonda toʻplanadi. Ikkinchi bosqichda ishonchli tashuvchilar uchun «yashil yoʻlak» ochiladi. Natija har hafta oʻlchanadi: oʻrtacha kutish vaqti va soat 18:00 dagi navbat.",
    rub: ["Sabab: quvvat yetarli, lekin kelish kunduzi toʻplanadi", "Navbat raqamlari keltirilgan (150 va 120)", "Elektron navbat asosiy chora sifatida", "Qoʻshni davlat posti bilan kelishuv aytilgan", "«Yashil yoʻlak» keyingi bosqich sifatida", "Oʻlchanadigan natija bor"] } }
 ] },

{ id: "kofe", f: "biznes", t: "Universitet yonida kofe nuqtasi", lvl: "Boshlangʻich", time: "35–45 daqiqa", skills: ["Unit-iqtisodiyot", "Narx belgilash", "Marketing rejasi"], jobs: ["Tadbirkor", "Marketolog", "Biznes tahlilchi"],
 sum: "Kichik kofe nuqtasi qachon xarajatini qoplaydi? Zararsizlik nuqtasini hisoblang, narxni tanlang va birinchi oy uchun marketing rejasini tuzing.",
 intro: ["Siz kursdoshingiz bilan universitet kirish yoʻlagi yonida kichik kofe nuqtasi ochmoqchisiz. Joy topildi, kofe mashinasini lizingga olasiz.", "Oylik doimiy xarajat: ijara 8 mln, ikki barista ish haqi 9 mln, kommunal 2 mln, lizing va boshqa 1 mln, jami 20 mln soʻm. Bir stakan kofening oʻzgaruvchan xarajati (kofe, sut, stakan) 8 000 soʻm."],
 tasks: [
  { t: "Zararsizlik nuqtasi", brief: "Rejadagi narx: bir stakan 18 000 soʻm. Oyda 30 ish kuni.",
   mat: [{ k: "table", cap: "Xarajatlar (soʻm)", h: ["Modda", "Summa"], r: [["Doimiy xarajat, oyiga", "20 000 000"], ["Narx, bir stakan", "18 000"], ["Oʻzgaruvchan xarajat, bir stakan", "8 000"]] }],
   q: { k: "num", p: "Kuniga nechta stakan sotilsa, xarajat qoplanadi?", unit: "stakan", a: 66.7, tol: 0.8, ex: "Bir stakandan qoladigan marja: 18 000 − 8 000 = 10 000 soʻm. Oyiga kerak: 20 000 000 / 10 000 = 2 000 stakan. Kuniga: 2 000 / 30 ≈ 66,7, yaʼni 67 stakan." } },
  { t: "Narxni tanlang", brief: "200 nafar talaba oʻrtasida soʻrov oʻtkazdingiz va har bir narxda kuniga taxminan nechta stakan sotilishini hisobladingiz.",
   mat: [{ k: "table", cap: "Soʻrov asosida prognoz", h: ["Narx", "Kuniga sotuv", "Marja"], r: [["15 000 soʻm", "110 stakan", "7 000"], ["18 000 soʻm", "70 stakan", "10 000"], ["22 000 soʻm", "40 stakan", "14 000"]] }],
   q: { k: "choice", p: "Qaysi narx oyiga eng koʻp foyda beradi?", o: [
    { t: "15 000 soʻm", ok: true, w: "Toʻgʻri. 110 × 30 × 7 000 = 23,1 mln, xarajatdan keyin +3,1 mln soʻm. Kichik marja koʻp sotuv bilan qoplanadi." },
    { t: "18 000 soʻm", ok: false, w: "70 × 30 × 10 000 = 21 mln, xarajatdan keyin atigi +1 mln soʻm." },
    { t: "22 000 soʻm", ok: false, w: "40 × 30 × 14 000 = 16,8 mln: 3,2 mln soʻm zarar. Talabalar uchun narx yuqori." }] } },
  { t: "Birinchi oy uchun marketing rejasi", brief: "5–7 jumla: mijozingiz kim, nima taklif qilasiz, qayerda xabar berasiz va natijani qanday oʻlchaysiz.", mat: [],
   q: { k: "text", p: "Marketing rejasi", min: 250,
    model: "Asosiy mijoz: ertalab 08:00–10:00 da darsga kirayotgan va tanaffusdagi talabalar. Narx 15 000 soʻm, shu narxda xarajatni qoplash uchun kuniga 95 stakan kerak (20 mln / 7 000 / 30). Birinchi oy: talaba guvohnomasi bilan har 6-kofe bepul boʻladigan sodiqlik kartasi. Xabar fakultetlarning Telegram guruhlari va talabalar kengashi orqali tarqatiladi, kirish yoʻlagida ertalab namuna stakanlar beriladi. Ertalabki pik uchun oldindan buyurtma qabul qilinadi, navbat 3 daqiqadan oshmasligi kerak. Har kuni sotuv soni yoziladi: birinchi oy oxirida maqsad kuniga 100 stakan.",
    rub: ["Mijoz aniq tasvirlangan (talabalar, vaqt)", "Narx va yangi zararsizlik nuqtasi (taxminan 95 stakan)", "Sodiqlik yoki aksiya taklifi bor", "Talabalar foydalanadigan kanallar tanlangan", "Xizmat tezligi yoki sifati haqida oʻylangan", "Oʻlchanadigan maqsad bor"] } }
 ] },

{ id: "ijara", f: "huquq", t: "Ijara shartnomasidagi xavfli bandlar", lvl: "Boshlangʻich", time: "30–40 daqiqa", skills: ["Shartnoma tahlili", "Xavfni aniqlash", "Huquqiy yozuv"], jobs: ["Yurist", "Advokat"],
 sum: "Talaba kvartira ijarasi shartnomasini imzolashdan oldin maslahat soʻradi. Xavfli bandlarni toping va ularni adolatli qilib qayta yozing.",
 note: "Shartnoma oʻquv uchun tuzilgan. Haqiqiy shartnoma boʻyicha yuristga murojaat qiling.",
 intro: ["Siz yuridik klinikada amaliyot oʻtayotgan talabasiz. Ikkinchi kurs talabasi Laylo kvartira ijarasi shartnomasini olib keldi: «Ertaga imzolashim kerak. Biror narsa notoʻgʻri emasmi?»", "Kvartira egasi shoshiryapti va «hamma shunday shartnoma tuzadi» demoqda."],
 tasks: [
  { t: "Xavfli bandlarni toping", brief: "Shartnomani ijarachi (Laylo) nuqtai nazaridan oʻqing.",
   mat: [{ k: "clauses", cap: "Uy-joy ijarasi shartnomasidan parchalar", l: ["Ijara muddati: 11 oy.", "Oylik ijara haqi 4 000 000 soʻm, har oyning 5-sanasigacha toʻlanadi.", "Ijaraga beruvchi ijara haqini istalgan vaqtda bir tomonlama oshirishi mumkin.", "Garov puli 4 000 000 soʻm; shartnoma tugaganda ijaraga beruvchining qaroriga koʻra qaytariladi.", "Kvartiradagi barcha taʼmir, shu jumladan suv quvurlari va elektr tarmogʻi taʼmiri, ijarachi hisobidan.", "Ijaraga beruvchi oldindan xabar bermasdan istalgan vaqtda kvartiraga kirishi mumkin.", "Kommunal toʻlovlar hisoblagichlar boʻyicha ijarachi tomonidan toʻlanadi.", "Ijarachi muddatidan oldin chiqsa, qolgan barcha oylar uchun ijara haqini toʻlaydi."] }],
   q: { k: "choice", p: "Qaysi bandlar ijarachi uchun xavfli? Toʻliq va ortiqchasiz roʻyxatni tanlang.", o: [
    { t: "3, 4, 6, 8", ok: false, w: "Deyarli. 5-band ham xavfli: quvur va elektr tarmogʻi kabi asosiy taʼmir odatda mulk egasining zimmasida boʻladi." },
    { t: "3, 4, 5, 6, 8", ok: true, w: "Toʻgʻri. 3: narxni bir tomonlama oshirish. 4: garov egasining xohishiga bogʻliq. 5: asosiy taʼmir ijarachiga yuklangan. 6: oldindan xabarsiz kirish. 8: muddatidan oldin chiqsa butun yil uchun toʻlov." },
    { t: "1, 2, 7", ok: false, w: "Bu bandlar oddiy: muddat, narx va kommunal toʻlov tartibi aniq yozilgan." },
    { t: "3 va 6", ok: false, w: "Bular xavfli, lekin garov (4), taʼmir (5) va muddatidan oldin chiqish (8) ham ijarachiga katta zarar keltirishi mumkin." }] } },
  { t: "Garov bandini qayta yozing", brief: "4-band: «Garov puli 4 000 000 soʻm; shartnoma tugaganda ijaraga beruvchining qaroriga koʻra qaytariladi.»", mat: [],
   q: { k: "choice", p: "Qaysi variant ikkala tomon uchun ham adolatli?", o: [
    { t: "Garov olinmasin", ok: false, w: "Ijarachi uchun qulay, lekin egasi kvartiraga zarar yetsa himoyasiz qoladi va shartnomaga rozi boʻlmaydi." },
    { t: "Garov shartnoma tugagach 10 kun ichida qaytariladi; ushlab qolish faqat qabul-topshirish dalolatnomasida qayd etilgan va hujjat bilan tasdiqlangan zarar uchun", ok: true, w: "Toʻgʻri. Muddat aniq, ushlab qolish sababi va isboti koʻrsatilgan. Kirishda kvartira holatini suratga olib, dalolatnomaga ilova qilish kerak." },
    { t: "Garov ijarachining qaroriga koʻra qaytariladi", ok: false, w: "Bu boshqa tomonga ogʻish: endi egasi himoyasiz qoladi." },
    { t: "Garov ikki barobar oshirilsin, evaziga qaytarish kafolatlanadi", ok: false, w: "Ijarachiga yuk oshadi, «kafolat» esa baribir egasining qaroriga bogʻliq boʻlib qoladi." }] } },
  { t: "Uchta tuzatish yozing", brief: "3, 6 va 8-bandlar uchun yangi matn va bir jumlali sabab yozing. Laylo uni kvartira egasiga yuboradi.", mat: [],
   q: { k: "text", p: "Tuzatishlar", min: 250,
    model: "3-band: «Ijara haqi shartnoma muddati davomida oʻzgarmaydi. Uzaytirishda yangi narx tomonlar kelishuvi bilan belgilanadi.» Sabab: narxni bir tomonlama oshirish ijarachini istalgan payt chiqib ketishga majburlaydi. 6-band: «Ijaraga beruvchi kvartiraga ijarachi bilan oldindan kelishilgan vaqtda kiradi; avariya holatlari bundan mustasno.» Sabab: ijarachining shaxsiy hayoti va mulki himoyalanadi. 8-band: «Ijarachi muddatidan oldin chiqmoqchi boʻlsa, kamida 30 kun oldin yozma xabar beradi yoki bir oylik ijara haqini kompensatsiya sifatida toʻlaydi.» Sabab: egasining yoʻqotishi qoplanadi, lekin ijarachi butun yil uchun toʻlamaydi.",
    rub: ["3-band: narx faqat kelishuv bilan oʻzgaradi", "6-band: oldindan kelishilgan vaqt, avariya istisnosi", "8-band: oldindan ogohlantirish yoki cheklangan kompensatsiya", "Har bir tuzatishga sabab yozilgan", "Matn aniq va shartnomaga qoʻyishga tayyor"] } }
 ] },

{ id: "sugorish", f: "agro", t: "Tomchilatib sugʻorish oʻzini oqlaydimi?", lvl: "Oʻrta", time: "40–50 daqiqa", skills: ["Investitsiya hisobi", "Xavf tahlili", "Maslahat berish"], jobs: ["Agronom", "Fermer xoʻjaligi iqtisodchisi"],
 sum: "Fermer 10 gektar uzumzorga tomchilatib sugʻorish oʻrnatmoqchi. Oʻzini oqlash muddatini hisoblang, asosiy xavfni toping va fermerga tavsiya yozing.",
 intro: ["Siz tumandagi agroxizmatlar markazida agronom-iqtisodchisiz. Fermer Hamid aka 10 gektar uzumzoriga tomchilatib sugʻorish tizimini oʻrnatmoqchi, lekin ikkilanyapti: «Pulim necha yilda qaytadi?»", "Hisob-kitobda keysdagi raqamlardan foydalaning."],
 tasks: [
  { t: "Oʻzini oqlash muddatini hisoblang", brief: "Tizim narxi va kutilayotgan foyda jadvalda. Subsidiya tizim narxining 30% ini qoplaydi.",
   mat: [{ k: "table", cap: "10 ga uzumzor, yillik hisob", h: ["Koʻrsatkich", "Qiymat"], r: [["Tizim narxi", "18 mln soʻm/ga, jami 180 mln"], ["Subsidiya", "30%"], ["Suv tejash", "yiliga 8 mln soʻm"], ["Oʻgʻit tejash", "yiliga 4,5 mln soʻm"], ["Hosil oshishi: 10% (12 t/ga dan 13,2 t/ga), narx 4 000 soʻm/kg", "yiliga 48 mln soʻm"], ["Qoʻshimcha hosilni yigʻish xarajati", "yiliga 8 mln soʻm"], ["Tizimga xizmat koʻrsatish", "yiliga 12 mln soʻm"]] }],
   q: { k: "num", p: "Fermer oʻz pulini necha yilda qaytaradi?", unit: "yil", a: 3.11, tol: 0.06, ex: "Fermer toʻlaydi: 180 × 70% = 126 mln. Yillik sof foyda: 8 + 4,5 + 48 − 8 − 12 = 40,5 mln. Oʻzini oqlash: 126 / 40,5 ≈ 3,1 yil." } },
  { t: "Asosiy xavfni toping", brief: "Hisob-kitobdagi qaysi taxmin notoʻgʻri chiqsa, loyiha eng koʻp zarar koʻradi?", mat: [],
   q: { k: "choice", p: "Eng katta xavf qaysi?", o: [
    { t: "Hosil kutilganidek oshmasa", ok: true, w: "Toʻgʻri. Foydaning asosiy qismi hosil oshishidan. Hosil oshmasa, yillik natija 8 + 4,5 − 12 = 0,5 mln: tizim deyarli hech qachon oʻzini oqlamaydi." },
    { t: "Suv narxi 20% oshsa", ok: false, w: "Aksincha: suv qimmatlasa, tejalgan suv qimmatroq boʻladi va loyiha tezroq oʻzini oqlaydi." },
    { t: "Subsidiya 30% emas, 20% boʻlsa", ok: false, w: "Fermer 144 mln toʻlaydi, muddat 3,6 yilga choʻziladi. Yoqimsiz, lekin loyiha baribir oʻzini oqlaydi." },
    { t: "Uzum narxi 10% tushsa", ok: false, w: "Hosil oshishidan foyda 43,2 mln ga tushadi, muddat taxminan 3,5 yil. Taʼsir bor, lekin hal qiluvchi emas." }] } },
  { t: "Fermerga tavsiya", brief: "Hamid aka bilan suhbat uchun 5–7 jumla: hisob, xavf va nima qilish kerakligi oddiy tilda.", mat: [],
   q: { k: "text", p: "Tavsiya matni", min: 250,
    model: "Hamid aka, hisobimizcha subsidiya bilan siz 126 mln soʻm toʻlaysiz va tizim yiliga taxminan 40 mln sof foyda beradi: pul 3 yildan sal koʻproqda qaytadi. Lekin bu foydaning deyarli hammasi hosil 10% oshishiga bogʻliq. Hosil oshmasa, suv va oʻgʻit tejashi xizmat xarajatini zoʻrgʻa qoplaydi. Shuning uchun avval 2 gektarda sinab koʻrishni taklif qilaman: bir mavsumda hosilni sugʻorish usuli boʻyicha solishtiramiz. Tizimni agronom bilan birga sozlash, oʻgʻitni suv bilan berish va filtrlarni tozalash hosil oshishining sharti. Natija yaxshi boʻlsa, qolgan 8 gektarni keyingi yili lizing yoki kredit bilan oʻrnatamiz. Suv tejash esa yozgi suv tanqisligida qoʻshni fermerlar uchun ham foydali.",
    rub: ["Oʻzini oqlash muddati (taxminan 3,1 yil) va fermer toʻlaydigan summa", "Asosiy xavf: hosil oshishi", "Sinov maydoni yoki bosqichma-bosqich oʻrnatish", "Agronomik shartlar (sozlash, oʻgʻit, filtr)", "Moliyalashtirish yoʻli aytilgan", "Oddiy, fermerga tushunarli til"] } }
 ] }
];

// ---------- registration lists ----------
const REGIONS = ["Qoraqalpogʻiston Respublikasi", "Andijon viloyati", "Buxoro viloyati", "Fargʻona viloyati", "Jizzax viloyati", "Xorazm viloyati", "Namangan viloyati", "Navoiy viloyati", "Qashqadaryo viloyati", "Samarqand viloyati", "Sirdaryo viloyati", "Surxondaryo viloyati", "Toshkent viloyati", "Toshkent shahri"];
const UNIS = ["Oʻzbekiston Milliy universiteti", "Toshkent davlat iqtisodiyot universiteti", "Jahon iqtisodiyoti va diplomatiya universiteti", "Toshkent davlat yuridik universiteti", "Toshkent axborot texnologiyalari universiteti", "Toshkent davlat texnika universiteti", "Toshkent davlat pedagogika universiteti", "Toshkentdagi Xalqaro Vestminster universiteti", "Toshkentdagi INHA universiteti", "New Uzbekistan University", "Samarqand davlat universiteti", "Buxoro davlat universiteti", "Fargʻona davlat universiteti", "Andijon davlat universiteti", "Namangan davlat universiteti", "Qarshi davlat universiteti", "Termiz davlat universiteti", "Urganch davlat universiteti", "Qoraqalpoq davlat universiteti"];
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
 { n: "Matematika oʻqitish metodikasi", f: ["talim", "it"] },
 { n: "Boshlangʻich taʼlim", f: ["talim"] },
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
 { n: "Suv xoʻjaligi va melioratsiya", f: ["agro", "davlat"] },
 { n: "Turizm va mehmondoʻstlik", f: ["biznes"] }
];
const COURSES = [["1", "1-kurs"], ["2", "2-kurs"], ["3", "3-kurs"], ["4", "4-kurs"], ["5", "Magistratura"], ["7", "Bitiruvchi"]];

// ---------- profile: levels and badges ----------
const LEVELS = [[0, "Yangi kelgan"], [50, "Stajyor"], [150, "Yosh mutaxassis"], [300, "Mutaxassis"], [500, "Katta mutaxassis"], [800, "Ekspert"]];
const BADGES = [
 { id: "qadam", n: "Birinchi qadam", d: "Birinchi topshiriqni yuboring", c: "#3949ab" },
 { id: "hisob", n: "Aniq hisob", d: "5 ta hisob topshirigʻini toʻgʻri yeching", c: "#0f7c86" },
 { id: "yuz", n: "100%", d: "Keys yoki dasturni 100% bilan yakunlang", c: "#c98a00" },
 { id: "uch", n: "Koʻp qirrali", d: "3 xil sohada topshiriq bajaring", c: "#7a3e65" },
 { id: "qabul", n: "Jamoaga qabul", d: "Firma dasturiga qabul qilining", c: "#1565c0" },
 { id: "maqtov", n: "Mentor maqtovi", d: "Mentordan 90+ baho oling", c: "#d23f3f" },
 { id: "marra", n: "Marraga yetdi", d: "Firma dasturini oxirigacha bajaring", c: "#55762a" },
 { id: "taklif", n: "Suhbatga taklif", d: "Firmadan suhbatga taklif oling", c: "#b5602a" },
 { id: "seriya", n: "3 kunlik seriya", d: "3 kun ketma-ket topshiriq bajaring", c: "#3d5560" },
 { id: "oyin", n: "Oʻyinchi", d: "Bitta kasb oʻyinini oxirigacha oʻynang", c: "#4d7a2a" }
];
const COLORS = ["#101418", "#3949ab", "#0f7c86", "#c2185b", "#55762a", "#b5602a"];

// ---------- demo partner firms (fictional, marked as samples) ----------
const MOTIV = { t: "Tanishuv: motivatsion xat", brief: "Firma haqida oʻqing va 5–7 jumlada yozing: nega shu dasturni tanladingiz, oʻqishingiz yoki tajribangizdan qaysi koʻnikma foydali boʻladi va dasturdan nima kutasiz.",
 q: { k: "text", p: "Motivatsion xat", min: 200, model: "Men iqtisodiyot yoʻnalishida 3-kursda oʻqiyman va bu sohada real ish qanday boʻlishini koʻrmoqchiman. Kurs ishimda mahalliy budjet daromadlarini tahlil qilganman, Excelʼda jadval va diagramma bilan ishlay olaman. Sizning firmangizni tanlaganimning sababi: siz yoshlarga mentor biriktirasiz va topshiriqlar haqiqiy ishga yaqin. Dastur oxirida hisob-kitobni tezroq qilishni va rahbarga qisqa xulosa yozishni oʻrganmoqchiman. Keyingi yil shu sohada amaliyot oʻtashni rejalashtiryapman.", rub: ["Nega aynan shu firma va soha ekani aniq", "Oʻqish yoki tajribadan aniq misol bor", "Dasturdan aniq kutilma yozilgan", "Qisqa, tushunarli va xatosiz"] } };
const DEMO_FIRMS = [
 { id: "f_moliya", n: "Bogʻiston tumani moliya boʻlimi", fields: ["iqtisod", "davlat"], region: "Toshkent viloyati", size: "35 xodim", color: "#3949ab", kind: "Davlat tashkiloti",
   about: "Tuman budjetini tuzadi, daromad va xarajatlar ijrosini kuzatadi, mahalliy soliqlar boʻyicha tahlil tayyorlaydi.", case: "budjet",
   prog: { t: "Budjet tahlili amaliyoti", about: "Tuman budjetining real masalalari: tanqislikni hisoblash, uni yopish yoʻlini tanlash va mustaqil gʻoya.", skills: ["Budjet tahlili", "Excel", "Xizmat xati"], min: 2, seats: 15,
     fin: { t: "Mustaqil loyiha: soliqsiz daromad gʻoyasi", brief: "Tuman budjetiga soliq stavkalarini oshirmasdan qoʻshimcha daromad keltiradigan bitta gʻoya taklif qiling: nima, qancha, kimga taʼsir qiladi va qanday xavf bor.", model: "Tuman markazidagi 40 ta boʻsh turgan davlat binosini kichik biznesga ochiq auksion orqali ijaraga berishni taklif qilaman. Oʻrtacha oylik ijara 6 mln soʻm boʻlsa, yiliga taxminan 2,9 mlrd soʻm daromad keladi. Soliq stavkalari oʻzgarmaydi, binolar taʼmirini ijarachi oʻz zimmasiga oladi. Xavf: ayrim binolarga talab boʻlmasligi mumkin, shuning uchun birinchi yili 15 ta bino bilan sinab koʻrish kerak. Natija har chorakda moliya boʻlimiga hisobot qilinadi.", rub: ["Gʻoya soliq stavkasini oshirmaydi", "Taxminiy daromad hisob-kitobi bor", "Kimga taʼsir qilishi aytilgan", "Xavf va sinov bosqichi taklif qilingan"] } } },
 { id: "f_bank", n: "Oltinsoy Bank", fields: ["bank", "iqtisod", "it"], region: "Toshkent shahri", size: "2 400 xodim", color: "#1565c0", kind: "Tijorat banki",
   about: "Kichik biznes va aholiga kredit beradigan tijorat banki. Har yili 30 ga yaqin bitiruvchini kredit va risk boʻlimlariga oladi.", case: "kredit",
   prog: { t: "Kredit tahlilchisi amaliyoti", about: "Kichik biznes krediti: pul oqimini hisoblash, hujjatlardagi xavfni topish va kredit qoʻmitasiga xulosa. Oxirida oʻz mahsulot gʻoyangiz.", skills: ["Moliyaviy tahlil", "Risk baholash", "Kredit xulosasi"], min: 3, seats: 20,
     fin: { t: "Mustaqil loyiha: talabalar uchun kredit mahsuloti", brief: "Talabalar uchun bitta kredit mahsulotini tasvirlang: maqsadi, summasi, muddati, kim olishi mumkin, qaytmaslik xavfi qanday kamaytiriladi.", model: "«Birinchi noutbuk» krediti: 3–4-kurs talabalari uchun 8 mln soʻmgacha, 18 oyga. Pul doʻkonga toʻgʻridan-toʻgʻri oʻtadi, naqd berilmaydi. Shart: talaba stipendiya yoki ish haqi kartasini bankda ochadi, birinchi 6 oy toʻlov kamaytirilgan. Xavfni kamaytirish: ota-ona kafilligi yoki oʻqish joyidan maʼlumotnoma, oylik toʻlov daromadning 40% idan oshmaydi. Muvaffaqiyat oʻlchovi: 90 kundan ortiq kechikkanlar ulushi 3% dan past boʻlishi.", rub: ["Mahsulot parametrlari aniq (summa, muddat, kimga)", "Qaytmaslik xavfi va uni kamaytirish yoʻli bor", "Pul maqsadli ishlatilishi taʼminlangan", "Oʻlchanadigan maqsad bor"] } } },
 { id: "f_hokim", n: "Bogʻiston tumani hokimligi", fields: ["davlat", "iqtisod", "agro"], region: "Toshkent viloyati", size: "120 xodim", color: "#0f7c86", kind: "Davlat tashkiloti",
   about: "Tumandagi ijtimoiy obyektlar, mahallalar muammolari va investitsiya loyihalari bilan shugʻullanadi.", case: "bogcha",
   prog: { t: "Hududiy rivojlanish amaliyoti", about: "Mahallalar maʼlumotini tahlil qilish, ijtimoiy obyekt joyini tanlash va oʻz mahallangiz uchun loyiha pasporti.", skills: ["Maʼlumot tahlili", "Ustuvorlik belgilash", "Loyiha pasporti"], min: 1, seats: 25,
     fin: { t: "Mustaqil loyiha: mahalla muammosi pasporti", brief: "Oʻzingiz yashaydigan mahalladagi bitta muammoni tanlang (yoʻl, suv, bogʻcha, ish oʻrni) va loyiha pasportini yozing: muammo raqamda, yechim, narx, masʼul va muddat.", model: "Muammo: Yangihayot mahallasida 1,2 km koʻcha yoritilmagan, kechqurun maktab oʻquvchilari qorongʻida qaytadi. Yechim: 40 ta quyosh panelli chiroq oʻrnatish. Narx: bittasi taxminan 3,5 mln soʻm, jami 140 mln. Masʼul: tuman obodonlashtirish boshqarmasi va mahalla raisi. Muddat: 3 oy. Natija: kechki yoritilganlik va aholi shikoyatlari soni oyma-oy kuzatiladi.", rub: ["Muammo raqam bilan tasvirlangan", "Yechim va narx aniq", "Masʼul va muddat koʻrsatilgan", "Natijani oʻlchash usuli bor"] } } },
 { id: "f_talim", n: "Ziyokor maktablari tarmogʻi", fields: ["talim"], region: "Samarqand viloyati", size: "6 ta maktab", color: "#c2185b", kind: "Xususiy maktablar",
   about: "Samarqand viloyatidagi oltita xususiy maktab. Yosh oʻqituvchilarni ustoz-shogird tizimida tayyorlaydi.", case: "sinf",
   prog: { t: "Yosh oʻqituvchi dasturi", about: "Sinf natijalarini tahlil qilish, sababni topish, tiklash rejasi va oʻz dars rejangiz.", skills: ["Natijalar tahlili", "Reja tuzish", "Dars loyihalash"], min: 2, seats: 12,
     fin: { t: "Mustaqil loyiha: oʻyin orqali dars", brief: "Chiziqli tenglamalar mavzusida 45 daqiqalik dars rejasini yozing: maqsad, boshlanish, oʻyin yoki faoliyat, tekshiruv va uy vazifasi.", model: "Maqsad: oʻquvchilar bir nomaʼlumli chiziqli tenglamani 3 qadamda yechadi. Boshlanish (5 daqiqa): «tarozi» rasmi bilan tenglik tushunchasi. Asosiy qism (25 daqiqa): «Sirli son» oʻyini, jamoalar bir-biriga tenglama tuzib beradi va yechadi. Tekshiruv (10 daqiqa): 5 ta masalali qisqa test, javoblar darhol muhokama qilinadi. Uy vazifasi (5 daqiqa): hayotdan 3 ta masala tuzish va yechish.", rub: ["Dars maqsadi aniq va oʻlchanadigan", "Vaqt boʻyicha boʻlimlar bor", "Oʻquvchilar faol ishlaydigan faoliyat bor", "Tushunganini tekshirish usuli bor"] } } },
 { id: "f_klinika", n: "Sogʻlom Oila klinikasi", fields: ["sogliq", "biznes"], region: "Fargʻona viloyati", size: "180 xodim", color: "#d23f3f", kind: "Xususiy klinika",
   about: "Oilaviy poliklinika va diagnostika markazi. Bemorlar oqimi va xizmat sifatini boshqarish boʻyicha yosh menejerlarni tayyorlaydi.", case: "navbat",
   prog: { t: "Klinika menejmenti amaliyoti", about: "Bemorlar oqimi va navbatni hisoblash, chora tanlash va bemorlar fikrini oʻlchash rejasi.", skills: ["Oqim tahlili", "Jarayonni qayta qurish", "Soʻrovnoma"], min: 2, seats: 10,
     fin: { t: "Mustaqil loyiha: bemorlar fikrini oʻlchash", brief: "Navbat boʻyicha oʻzgarishlardan keyin bemorlar fikrini bilish uchun 5 ta savoldan iborat qisqa soʻrovnoma tuzing va natijani qanday hisoblashni yozing.", model: "1) Qabulni qancha kutdingiz? (15 daqiqagacha / 15–30 / 30–60 / 1 soatdan koʻp). 2) Oldindan yozilish qulaymi? (1–5 ball). 3) Shifokor sizga yetarli vaqt ajratdimi? (ha / qisman / yoʻq). 4) Kutish zalida joy bormidi? (ha / yoʻq). 5) Klinikani tanishlaringizga tavsiya qilasizmi? (0–10). Har hafta kamida 100 bemordan soʻraladi. Asosiy koʻrsatkichlar: 30 daqiqadan kam kutganlar ulushi va tavsiya indeksi (9–10 qoʻyganlar minus 0–6 qoʻyganlar).", rub: ["5 ta aniq va qisqa savol", "Javob variantlari oʻlchanadigan", "Soʻrov hajmi va davriyligi aytilgan", "Natijani hisoblash usuli bor"] } } },
 { id: "f_it", n: "Raqamtech", fields: ["it", "bank"], region: "Toshkent shahri", size: "90 xodim", color: "#3d5560", kind: "IT kompaniya",
   about: "Toʻlov va kommunal xizmatlar uchun mobil ilovalar ishlab chiqaradi. Har chorakda backend va QA yoʻnalishlariga stajyor oladi.", case: "tolov",
   prog: { t: "Backend dasturchi amaliyoti", about: "Toʻlov xatosini loglardan topish, sababni isbotlash, incident hisoboti va texnik yechim dizayni.", skills: ["Loglar tahlili", "Incident hisoboti", "Texnik dizayn"], min: 2, seats: 15,
     fin: { t: "Mustaqil loyiha: idempotentlik kaliti dizayni", brief: "Bir buyurtma uchun pul ikki marta yechilmasligi uchun idempotentlik kalitini qanday joriy qilishni 5–7 jumlada tasvirlang: kalit qayerda yaratiladi, server nima saqlaydi, takroriy soʻrovga nima javob beradi.", model: "Ilova har bir toʻlov tugmasi bosilganda bitta UUID yaratadi va uni Idempotency-Key sarlavhasida yuboradi; qayta urinishda oʻsha kalit ishlatiladi. Server kalitni buyurtma raqami bilan birga jadvalda saqlaydi, ustunda unikal cheklov bor. Birinchi soʻrov kelganda yozuv «jarayonda» holatida yaratiladi, provayder javobi kelgach natija saqlanadi. Xuddi shu kalit bilan takroriy soʻrov kelsa, server provayderga bormaydi va saqlangan natijani qaytaradi. Kalitlar 24 soatdan keyin oʻchiriladi. Test: taymaut va qayta urinishni avtomatik testda simulyatsiya qilish.", rub: ["Kalit mijoz tomonda yaratilishi va qayta ishlatilishi", "Serverda unikal saqlash", "Takroriy soʻrovga saqlangan javob qaytarilishi", "Test yoki monitoring rejasi"] } } },
 { id: "f_logistika", n: "Karvon Logistik", fields: ["logistika", "biznes"], region: "Toshkent viloyati", size: "300 xodim", color: "#55762a", kind: "Logistika kompaniyasi",
   about: "Markaziy Osiyo boʻylab yuk tashiydi va bojxona rasmiylashtiruvini qiladi. Chegara postlari bilan kundalik ishlaydi.", case: "chegara",
   prog: { t: "Logistika va bojxona amaliyoti", about: "Chegara postidagi navbatni hisoblash, chora tanlash va mijozga professional xat.", skills: ["Navbat hisobi", "Chora tanlash", "Mijoz bilan yozishma"], min: 2, seats: 15,
     fin: { t: "Mustaqil loyiha: mijozga kechikish haqida xat", brief: "Mijozning yuki chegarada 2 kunga kechikdi. Mijozga xat yozing: nima boʻldi, hozir qayerda, qachon yetib keladi, kompaniya nima qilyapti va qanday kompensatsiya taklif qilinadi.", model: "Hurmatli mijoz, 12-dekabrda joʻnatilgan yukingiz chegara postidagi navbat sababli 2 kunga kechikmoqda. Mashina hozir postdan 3 km uzoqlikda, navbatda 40-oʻrinda turibdi. Bojxona hujjatlari oldindan tayyorlangan, post kesib oʻtilgach yuk 18 soatda omboringizga yetadi: taxminan 16-dekabr soat 14:00 da. Har 6 soatda sizga mashina joylashuvini yuboramiz. Kechikish uchun ushbu reys narxidan 5% chegirma taklif qilamiz. Savollar boʻlsa, menejeringiz 24/7 aloqada.", rub: ["Sabab ochiq aytilgan", "Hozirgi holat va yangi muddat aniq", "Kompaniya choralari va aloqa davriyligi", "Kompensatsiya taklif qilingan, ohang xushmuomala"] } } },
 { id: "f_biznes", n: "Bodomzor Foods", fields: ["biznes", "agro"], region: "Toshkent shahri", size: "450 xodim", color: "#b5602a", kind: "Oziq-ovqat ishlab chiqaruvchi",
   about: "Quritilgan meva va yongʻoq mahsulotlari ishlab chiqaradi, oʻz doʻkonlari va kofe nuqtalari bor.", case: "kofe",
   prog: { t: "Marketing amaliyoti", about: "Kofe nuqtasi iqtisodi, narx tanlash, marketing rejasi va yangi mahsulot reklamasi.", skills: ["Unit-iqtisodiyot", "Narx belgilash", "Reklama matni"], min: 1, seats: 20,
     fin: { t: "Mustaqil loyiha: yangi mahsulot reklamasi", brief: "«Bodom va mayiz» sogʻlom gazak paketi uchun Telegram kanaliga reklama matni (300 belgigacha) yozing va reklama samarasini qanday oʻlchashni tushuntiring.", model: "Matn: «Dars orasida charchadingizmi? «Bodom va mayiz» paketi: 40 gramm, shakar qoʻshilmagan, energiya 2 soatga. Universitet yonidagi doʻkonlarimizda talaba guvohnomasi bilan 15% chegirma. Bugundan sotuvda!» Oʻlchov: reklamaga maxsus promokod qoʻyiladi, 2 hafta ichida promokod bilan sotilgan paketlar soni sanaladi. Reklama narxi ushbu sotuvdan kelgan foyda bilan solishtiriladi.", rub: ["Matn qisqa va maqsadli auditoriyaga mos", "Mahsulot foydasi aniq", "Harakatga undov bor", "Samarani oʻlchash usuli (promokod yoki havola)"] } } },
 { id: "f_huquq", n: "Mezon Legal", fields: ["huquq", "biznes"], region: "Toshkent shahri", size: "25 yurist", color: "#7a3e65", kind: "Yuridik firma",
   about: "Kichik biznes va jismoniy shaxslarga shartnoma, mehnat va isteʼmolchi huquqlari boʻyicha maslahat beradi.", case: "ijara",
   prog: { t: "Yuridik amaliyot", about: "Shartnomadagi xavfli bandlarni topish, adolatli tuzatishlar va mijozga tushunarli maslahat xati.", skills: ["Shartnoma tahlili", "Huquqiy yozuv", "Mijoz bilan muloqot"], min: 3, seats: 8,
     fin: { t: "Mustaqil loyiha: mijozga oddiy tilda xat", brief: "Ijara shartnomasini koʻrib chiqqaningizdan keyin mijozga (Layloga) yuridik atamalarsiz xat yozing: qaysi bandlar xavfli, nimani oʻzgartirish kerak va egasi rozi boʻlmasa nima qilish mumkin.", model: "Laylo, shartnomani oʻqib chiqdim. Uchta joy sizga qimmatga tushishi mumkin: egasi narxni xohlagan payt oshira oladi, oldindan aytmasdan uyga kira oladi va siz erta chiqsangiz qolgan oylarning hammasini toʻlaysiz. Bulardan tashqari garov pulini qaytarish faqat uning xohishiga bogʻliq va quvur hamda elektr taʼmiri sizning zimmangizda. Egasiga yuborish uchun tuzatishlar matnini ilova qildim. Agar u rozi boʻlmasa, imzolashga shoshilmang: shartnomani bizning yurist bilan yana bir bor koʻrib chiqamiz yoki boshqa variant qidirish maʼqul.", rub: ["Xavfli bandlar oddiy tilda tushuntirilgan", "Nima oʻzgartirilishi aniq", "Egasi rozi boʻlmasa keyingi qadam bor", "Ohang xotirjam va mijozga hurmatli"] } } },
 { id: "f_agro", n: "Yashil Vodiy Agro", fields: ["agro", "biznes"], region: "Surxondaryo viloyati", size: "60 xodim", color: "#4d7a2a", kind: "Agroxizmat markazi",
   about: "Fermerlarga tomchilatib sugʻorish, oʻgʻit va agronom maslahati xizmatlarini koʻrsatadi.", case: "sugorish",
   prog: { t: "Agronom-iqtisodchi amaliyoti", about: "Sugʻorish tizimining iqtisodi, asosiy xavf va fermerlar uchun amaliy eslatma.", skills: ["Investitsiya hisobi", "Xavf tahlili", "Fermerga maslahat"], min: 2, seats: 10,
     fin: { t: "Mustaqil loyiha: fermerlar uchun eslatma", brief: "Yozgi suv tanqisligida suvni tejash boʻyicha fermerlar uchun bir sahifalik eslatma yozing: 5 ta amaliy maslahat va har biri nega foydali.", model: "1) Sugʻorishni erta tongda yoki kechqurun qiling: bugʻlanish kamayadi. 2) Ariq va egatlarni mavsum boshida tozalang: suv yoʻqotilishi kamayadi. 3) Tuproq namligini barmoq yoki arzon datchik bilan tekshirib, keyin sugʻoring: ortiqcha suv ketmaydi. 4) Qator oraligʻini somon yoki oʻt bilan yoping (mulchalash): namlik uzoq saqlanadi. 5) Qoʻshnilar bilan sugʻorish navbatini kelishib oling: suv kanalda bekor oqmaydi.", rub: ["Kamida 5 ta amaliy maslahat", "Har biriga sabab yozilgan", "Fermer tushunadigan oddiy til", "Narxi past yoki bepul choralar ustun"] } } }
];

// Real vacancies for students without experience, collected by hand from hh.uz (Tashkent, 17.12.2026).
// Only the title, employer, city, pay and link are taken; the short descriptions are Bilgaʼs own. Applications go to the source.
const SEED_JOBS = [
 { org: "PepsiCo", t: "PepsiCo Go stajyori: taʼminot zanjirida talabni rejalashtirish", orig: "Стажер PepsiCo Go (Планирование спроса в цепях поставок)", kind: "stajirovka", format: "ofis", field: "logistika", pay: "", prog: "p_logistika", url: "https://tashkent.hh.uz/vacancy/140147051", about: "Xalqaro kompaniyaning yosh mutaxassislar dasturi: mahsulotga boʻlgan talabni rejalashtirish va taʼminot zanjiri bilan ishlash boʻyicha stajirovka." },
 { org: "InFinBank", t: "Ish oʻrganuvchi (Intern): marketing va mijozlar tajribasi departamenti", orig: "Ish oʻrganuvchi (Intern) Marketing va mijozlar tajribasi departamenti", kind: "stajirovka", format: "ofis", field: "bank", pay: "", prog: "p_biznes", url: "https://tashkent.hh.uz/vacancy/140447452", about: "Bankning marketing va mijozlar tajribasi boʻlimida amaliyot: kampaniyalar, mijozlar fikrini oʻrganish va xizmat sifatini yaxshilash." },
 { org: "Green White Solutions", t: "IT transformatsiya boʻyicha intern", orig: "IT transformatsiya boʻyicha intern", kind: "stajirovka", format: "ofis", field: "it", pay: "", prog: "p_it", url: "https://tashkent.hh.uz/vacancy/140469705", about: "Tashkilotlarning ish jarayonlarini raqamlashtirish loyihalarida yordamchi rolida amaliyot." },
 { org: "Andersen", t: "Android dasturchi (trainee)", orig: "Android Trainee", kind: "stajirovka", format: "masofaviy", field: "it", pay: "", prog: "p_it", url: "https://tashkent.hh.uz/vacancy/140163986", about: "Xalqaro IT kompaniyada mobil ilovalar yaratish boʻyicha boshlangʻich lavozim. Masofadan ishlash mumkin." },
 { org: "Andersen", t: "Full stack test muhandisi (trainee)", orig: "Full Stack Test Engineer-Trainee", kind: "stajirovka", format: "masofaviy", field: "it", pay: "", prog: "p_it", url: "https://tashkent.hh.uz/vacancy/140162860", about: "Dasturiy taʼminot sifatini tekshirish: qoʻlda va avtomatlashtirilgan testlar. Masofadan ishlash mumkin." },
 { org: "Первый Бит", t: "1C:Buxgalteriyani joriy qilish boʻyicha stajyor", orig: "Стажер по внедрению 1C:Бухгалтерия", kind: "stajirovka", format: "ofis", field: "iqtisod", pay: "", prog: "p_moliya", url: "https://tashkent.hh.uz/vacancy/140461807", about: "Mijoz korxonalarda buxgalteriya dasturini sozlash va xodimlarga oʻrgatish boʻyicha amaliyot." },
 { org: "EUROSNAB TECHNOLOGY", t: "Buxgalter-stajyor (TMZ, asosiy vositalar va xizmatlar)", orig: "Бухгалтер-стажер (ТМЦ, ОС и услуги)", kind: "stajirovka", format: "ofis", field: "iqtisod", pay: "", prog: "p_moliya", url: "https://tashkent.hh.uz/vacancy/140433727", about: "Tovar-moddiy zaxiralar, asosiy vositalar va xizmatlar hisobini yuritishda buxgalterga yordam." },
 { org: "GFS Trucking", t: "Buxgalteriya mutaxassisi (intern)", orig: "Accounting Specialist (Intern)", kind: "stajirovka", format: "ofis", field: "iqtisod", pay: "", prog: "p_moliya", url: "https://tashkent.hh.uz/vacancy/140315228", about: "Yuk tashish kompaniyasining moliya boʻlimida hisob-kitob va hujjatlar bilan ishlash." },
 { org: "International Beverages Tashkent", t: "Yuridik boʻlim stajyori", orig: "Стажер юридического отдела", kind: "stajirovka", format: "ofis", field: "huquq", pay: "", prog: "p_huquq", url: "https://tashkent.hh.uz/vacancy/140414653", about: "Ishlab chiqaruvchi kompaniyaning yuridik boʻlimida shartnomalar va hujjatlar bilan ishlash boʻyicha amaliyot." },
 { org: "Eastline General Services Group", t: "Operatsion boʻlim va logistika stajyori", orig: "Стажёр операционного отдела и логистики", kind: "stajirovka", format: "ofis", field: "logistika", pay: "", prog: "p_logistika", url: "https://tashkent.hh.uz/vacancy/140247788", about: "Yuklarni rejalashtirish, hujjatlar va operatsion jarayonlarda amaliyot." },
 { org: "Balton Trading Asia", t: "Ombor boshqaruvi tizimi (WMS) mutaxassisi, stajyor", orig: "Специалист WMS (стажер)", kind: "stajirovka", format: "ofis", field: "logistika", pay: "", prog: "p_logistika", url: "https://tashkent.hh.uz/vacancy/140553592", about: "Ombor hisobini yurituvchi dasturiy tizim bilan ishlash: qoldiqlar, kirim-chiqim va hisobotlar." }
];

// ---------- levels: Explorer (open), Pro (selective), Advanced (competitive) ----------
const TIERS = [
 { id: "explorer", n: "Explorer", en: "Discover yourself", uz: "Oʻzingni kashf et", entry: "Hamma uchun ochiq", c: "#17ad9e" },
 { id: "pro", n: "Pro", en: "Prove yourself", uz: "Salohiyatingni koʻrsat", entry: "Kirish sinovi va Explorer natijalari asosida", c: "#2f48d4" },
 { id: "advanced", n: "Advanced", en: "Excel yourself", uz: "Oʻzingdan yuqoriga chiq", entry: "Qatʼiy saralash, himoya va cheklangan oʻrinlar", c: "#7a3e9d" }
];
// composite scores for admission; gates are minimums on single parts
const RULES = {
 pro: { pass: 70, mins: 40, parts: [["amaliy", "Explorer amaliy topshiriqlari", 35], ["loyiha", "Yakuniy loyiha", 25], ["tushuntirish", "Yechimni tushuntirish", 20], ["mustaqil", "Mustaqil yangi vazifa", 15], ["intizom", "Muntazamlik va masʼuliyat", 5]], gates: [["amaliy", 50], ["mustaqil", 50]] },
 advanced: { pass: 80, mins: 60, parts: [["pro", "Pro natijalari", 30], ["sinov", "Kirish sinovi", 25], ["portfolio", "Portfolio tahlili", 15], ["himoya", "Himoya (suhbat)", 30]], gates: [["sinov", 60], ["himoya", 60]] }
};
const fx = (n, d) => { const s = Number(n).toFixed(d || 0); const [i, f] = s.split("."); return i.replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (f ? "," + f : ""); };
const r1 = x => Math.round(x * 10) / 10;
// one generator per field: r(lo, hi, step) gives this studentʼs own numbers; q[0..1] for Pro, q[0..2] for Advanced
const EXAMS = {
 iqtisod: r => { const D = r(80, 140), X = D + r(5, 25), s = r(30, 50), k = r(5, 15), m = r(2, 6), i = r(3, 8);
  return { sit: `Tuman budjeti: yillik daromad ${fx(D)} mlrd soʻm, xarajat ${fx(X)} mlrd soʻm. Daromadning ${s}% i mahalliy soliqlardan tushadi.`,
   q: [{ p: "Tanqislik (xarajat minus daromad) daromadning necha foizini tashkil qiladi?", a: r1((X - D) / D * 100), unit: "%" },
    { p: `Mahalliy soliqlar yigʻimi ${k}% ga oshsa, tanqislik necha mlrd soʻmga qisqaradi?`, a: r1(D * s / 100 * k / 100), unit: "mlrd soʻm" },
    { p: `Xarajatlar ${m}% ga qisqartirilsa va soliq yigʻimi ${k}% ga oshsa, budjet balansi (daromad minus xarajat) necha mlrd soʻm boʻladi? Tanqislik boʻlsa, manfiy son yozing.`, a: r1(D + D * s / 100 * k / 100 - X * (1 - m / 100)), unit: "mlrd soʻm" }],
   ex: [`Inflyatsiya tufayli xarajatlar yana ${i}% ga oshsa, xulosangiz qanday oʻzgaradi? Oʻz raqamlaringiz bilan tushuntiring.`, "Hokim uchun tanqislikni yopish rejasini yozing: 3 band, har biri qancha mablagʻ beradi, qanday xavf bor va natijani qanday oʻlchaysiz."] }; },
 bank: r => { const I = r(6, 15), E = r(5, 30) / 10, N = r(10, 40) / 10, K = r(200, 500, 10), Q = r(20, 60), p = r(3, 9), d = r(10, 25);
  return { sit: `Mijozning oylik daromadi ${fx(I)} mln soʻm, mavjud kredit toʻlovi oyiga ${fx(E, 1)} mln soʻm. U yangi kredit soʻramoqda: oylik toʻlov ${fx(N, 1)} mln soʻm. Bank qoidasi: barcha kredit toʻlovlari daromadning 50% idan oshmasligi kerak.`,
   q: [{ p: "Yangi kredit bilan qarz yuki (barcha toʻlovlar daromadga nisbatan) necha foiz boʻladi?", a: r1((E + N) / I * 100), unit: "%" },
    { p: "Qoidadan oshmaslik uchun yangi kreditning oylik toʻlovi koʻpi bilan necha mln soʻm boʻlishi mumkin?", a: r1(0.5 * I - E), unit: "mln soʻm" },
    { p: `Filial portfelida ${K} ta kredit bor, oʻrtacha qoldiq ${Q} mln soʻm, muammoli kreditlar ulushi ${p}%. Muammoli qoldiqning yarmi miqdorida zaxira kerak. Zaxira necha mln soʻm?`, a: r1(K * Q * p / 100 * 0.5), unit: "mln soʻm" }],
   ex: [`Mijozning daromadi ${d}% ga kamaysa, kredit boʻyicha qaroringiz qanday oʻzgaradi? Hisob bilan tushuntiring.`, "Kredit qoʻmitasi uchun xulosa yozing: muammoli kreditlar ulushini pasaytirishning 3 yoʻli, har birining xavfi va qaysi koʻrsatkich bilan kuzatiladi."] }; },
 davlat: r => { const B = r(4000, 9000, 100), O = Math.round(B * r(40, 70) / 100), C = r(25, 45), s = r(30, 60), g = r(2, 5);
  return { sit: `Tumanda 3–6 yoshli bolalar soni ${fx(B)} nafar, bogʻchalarda ${fx(O)} ta oʻrin bor. Maqsad: qamrovni 80% ga yetkazish. Bitta yangi oʻrin ${C} mln soʻm turadi.`,
   q: [{ p: "Hozirgi qamrov darajasi necha foiz?", a: r1(O / B * 100), unit: "%" },
    { p: "80% qamrovga yetish uchun nechta qoʻshimcha oʻrin kerak?", a: Math.round(0.8 * B - O), unit: "oʻrin" },
    { p: `Davlat-xususiy sheriklikda xarajatning ${s}% ini davlat qoplaydi. Budjetdan necha mlrd soʻm kerak boʻladi?`, a: r1((0.8 * B - O) * C * s / 100 / 1000), unit: "mlrd soʻm" }],
   ex: [`Bolalar soni keyingi yili ${g}% ga oshsa, rejangiz qanday oʻzgaradi? Oʻz raqamlaringiz bilan tushuntiring.`, "Hokimlik uchun reja yozing: qaysi mahallalardan boshlaysiz, mablagʻ manbalari, asosiy xavflar va natijani qanday oʻlchaysiz."] }; },
 talim: r => { const n = r(24, 34), A = r(52, 68), m = r(6, 12), d = r(15, 25), s = r(4, 8), c = r(60, 120, 10);
  return { sit: `Sinfda ${n} oʻquvchi, matematika testining oʻrtacha bali ${A}. ${m} oʻquvchi 40 baldan past natija koʻrsatgan.`,
   q: [{ p: "40 baldan past natija olganlar ulushi necha foiz?", a: r1(m / n * 100), unit: "%" },
    { p: `Past natija olganlarning har biri ${d} ball qoʻshsa, sinfning oʻrtacha bali nechaga teng boʻladi?`, a: r1(A + m * d / n), unit: "ball" },
    { p: `Maktabda shunday ${s} ta sinf bor. Qoʻshimcha dars bir oʻquvchiga oyiga ${c} ming soʻm turadi. Barcha past natijali oʻquvchilar uchun oylik xarajat necha mln soʻm?`, a: r1(s * m * c / 1000), unit: "mln soʻm" }],
   ex: ["Qoʻshimcha darslarga past natijali oʻquvchilarning faqat yarmi qatnasha olsa, natija qanday oʻzgaradi? Oʻz raqamlaringiz bilan tushuntiring.", "Direktor uchun reja yozing: kimga qanday yordam beriladi, qancha xarajat ketadi va natijani qanday tekshirasiz."] }; },
 sogliq: r => { const S = r(6, 10), h = r(3, 5), cap = S * h * 8, P = Math.round(cap * r(110, 140) / 100), W = r(8, 14);
  return { sit: `Poliklinikaga kuniga ${P} bemor keladi. ${S} nafar shifokor ishlaydi, har biri soatiga ${h} bemor qabul qiladi, ish kuni 8 soat.`,
   q: [{ p: "Poliklinikaning kunlik qabul imkoniyati necha bemor?", a: cap, unit: "bemor" },
    { p: "Kelgan bemorlarning necha foizi shu kuni qabulga ulgurmaydi?", a: r1((P - cap) / P * 100), unit: "%" },
    { p: `Navbatni toʻliq yoʻqotish uchun qoʻshimcha shifokorlar kerak (soni butun songa yuqoriga yaxlitlanadi), har biriga oyiga ${W} mln soʻm. Oylik qoʻshimcha xarajat necha mln soʻm?`, a: Math.ceil((P - cap) / (h * 8)) * W, unit: "mln soʻm" }],
   ex: ["Onlayn navbat bemorlarning 20% ini kunning ikkinchi yarmiga oʻtkazsa, xulosangiz qanday oʻzgaradi? Oʻz raqamlaringiz bilan tushuntiring.", "Bosh shifokor uchun 3 chorali reja yozing: har birining xarajati, xavfi va natijani qanday oʻlchaysiz."] }; },
 it: r => { const T = r(40000, 90000, 1000), e = r(3, 12) / 10, k = r(4, 9), q = r(60, 85);
  return { sit: `Toʻlov tizimida kuniga ${fx(T)} ta tranzaksiya boʻladi, ulardan ${fx(e, 1)}% i xato bilan tugaydi. Bitta xato tranzaksiyani qoʻlda tekshirish ${k} daqiqa oladi.`,
   q: [{ p: "Kuniga nechta xato tranzaksiya boʻladi?", a: r1(T * e / 100), unit: "ta" },
    { p: "Ularni tekshirish uchun kuniga necha soat xodim vaqti kerak?", a: r1(T * e / 100 * k / 60), unit: "soat" },
    { p: `Avtomatik tekshiruv xatolarning ${q}% ini oʻzi hal qiladi. Qolganini tekshirish uchun 8 soatlik nechta xodim kerak (kasr bilan)?`, a: r1(T * e / 100 * (1 - q / 100) * k / 60 / 8), unit: "xodim" }],
   ex: ["Tranzaksiyalar soni ikki baravar oshsa va xato ulushi oʻzgarmasa, nima qilasiz? Oʻz raqamlaringiz bilan tushuntiring.", "Texnik rahbar uchun reja yozing: xato sababini topish, monitoring va mijozlarga taʼsirni kamaytirish, natijani oʻlchash."] }; },
 logistika: r => { const M = r(500, 900, 10), c = r(25, 40), q = r(55, 75), L = r(80, 150, 10), w = r(2, 5);
  return { sit: `Chegara postiga sutkasiga ${M} ta yuk mashinasi keladi. Post soatiga ${c} ta mashinani oʻtkaza oladi. Mashinalarning ${q}% i 08:00 dan 14:00 gacha keladi.`,
   q: [{ p: "08:00–14:00 oraligʻida nechta mashina keladi?", a: Math.round(M * q / 100), unit: "ta" },
    { p: "Soat 14:00 da navbatda nechta mashina qoladi?", a: Math.round(M * q / 100 - c * 6), unit: "ta" },
    { p: `Navbatdagi har bir mashina bir soat turishi ${L} ming soʻm yoʻqotish keltiradi. Navbat oʻrtacha ${w} soat tursa, bir kunlik yoʻqotish necha mln soʻm?`, a: r1((M * q / 100 - c * 6) * w * L / 1000), unit: "mln soʻm" }],
   ex: ["Post sigʻimi 20% ga oshirilsa, navbat qanday oʻzgaradi? Oʻz raqamlaringiz bilan tushuntiring.", "Post rahbariyati uchun 3 chorali reja yozing: har birining narxi, xavfi va natijani qanday oʻlchaysiz."] }; },
 biznes: r => { const B = r(6, 15), V = r(80, 200, 5), c = r(10, 30) / 10, P = r(35, 70), m = r(25, 45);
  return { sit: `Gazak mahsulotining reklama byudjeti ${B} mln soʻm. Reklamani ${V} ming kishi koʻrdi, ulardan ${fx(c, 1)}% i xarid qildi. Oʻrtacha chek ${P} ming soʻm, marja ${m}%.`,
   q: [{ p: "Reklama orqali nechta xarid boʻldi?", a: Math.round(V * 1000 * c / 100), unit: "ta" },
    { p: "Reklamadan sof foyda (marja boʻyicha foyda minus byudjet) necha mln soʻm?", a: r1(V * 1000 * c / 100 * P / 1000 * m / 100 - B), unit: "mln soʻm" },
    { p: "Reklama rentabelligi (sof foyda byudjetga nisbatan) necha foiz?", a: r1((V * 1000 * c / 100 * P / 1000 * m / 100 - B) / B * 100), unit: "%" }],
   ex: ["Xaridga oʻtish ulushi 0,5 punktga tushsa, reklamani davom ettirasizmi? Oʻz raqamlaringiz bilan tushuntiring.", "Marketing rahbari uchun reja yozing: 3 kanal, byudjet taqsimoti, xavflar va qaysi koʻrsatkich bilan oʻlchanadi."] }; },
 huquq: r => { const R = r(4, 12), k = r(2, 5), p = r(5, 10) / 100;
  const debt = R * k, pen = Math.min(debt * p / 100 * 90, debt * 0.5);
  return { sit: `Ijara shartnomasi: oylik toʻlov ${R} mln soʻm. Ijarachi ${k} oy toʻlamagan. Shartnomaga koʻra kechiktirilgan summaga kuniga ${fx(p, 2)}% penya hisoblanadi, lekin penya qarzning 50% idan oshmaydi. Masala shartiga koʻra davlat boji daʼvo summasining 2% i.`,
   q: [{ p: "Asosiy qarz necha mln soʻm?", a: debt, unit: "mln soʻm" },
    { p: "90 kunlik penya necha mln soʻm?", a: r1(pen), unit: "mln soʻm" },
    { p: "Asosiy qarz va penya boʻyicha daʼvo uchun boj necha mln soʻm?", a: r1((debt + pen) * 0.02), unit: "mln soʻm" }],
   ex: ["Ijarachi qarzning yarmini darhol toʻlashni taklif qilsa, mijozga nima maslahat berasiz? Oʻz raqamlaringiz bilan tushuntiring.", "Mijoz uchun yuridik xulosa yozing: talab, dalillar, xavflar va keyingi qadamlar."] }; },
 agro: r => { const S = r(40, 120, 5), Y = r(25, 45) / 10, g = r(15, 30), C = r(3, 6), K = r(15, 25);
  const ext = S * Y * g / 100;
  return { sit: `Fermer xoʻjaligi ${S} gektar yerda hosil yetishtiradi, hosildorlik gektariga ${fx(Y, 1)} tonna. Tomchilatib sugʻorish hosilni ${g}% ga oshiradi. Mahsulot narxi tonnasiga ${C} mln soʻm, tizim gektariga ${K} mln soʻm turadi.`,
   q: [{ p: "Qoʻshimcha hosil necha tonna boʻladi?", a: r1(ext), unit: "tonna" },
    { p: "Qoʻshimcha tushum necha mln soʻm?", a: r1(ext * C), unit: "mln soʻm" },
    { p: "Tizim necha yilda oʻzini oqlaydi (qoʻshimcha tushum hisobidan)?", a: r1(S * K / (ext * C)), unit: "yil" }],
   ex: ["Mahsulot narxi 20% ga tushsa, xulosangiz qanday oʻzgaradi? Oʻz raqamlaringiz bilan tushuntiring.", "Fermer uchun reja yozing: qaysi maydondan boshlash, mablagʻ manbai, xavflar va natijani qanday oʻlchash."] }; }
};
// Pro and Advanced programs of the sample firms (Explorer programs are built from the open cases)
const TIER_PROGS = [
 { id: "p_bank_pro", firm: "f_bank", lvl: "pro", t: "Kredit riski: Pro dasturi", seats: 12, min: 3, skills: ["Kredit riski", "Moliyaviy tahlil", "Hisobot"],
  about: "Kredit tahlilchisi ishini chuqurroq bajarasiz: biznes mijozning moliyaviy holatini baholaysiz, portfel xavfini hisoblaysiz va kredit qoʻmitasi uchun xulosa yozasiz.",
  tasks: [
   { week: 1, t: "Biznes mijozning qarz yuki", brief: "«Oq Tosh» MChJ yillik foydasi (EBITDA) 1 200 mln soʻm, jami qarzi 3 000 mln soʻm. Bank qoidasi: qarz EBITDA ning 3 baravaridan oshmasligi kerak. Firma yana 800 mln soʻm kredit soʻramoqda.", q: { k: "num", p: "Yangi kredit bilan qarz EBITDA ning necha baravari boʻladi?", a: 3.2, tol: 0.05, unit: "baravar", ex: "(3 000 + 800) / 1 200 = 3,17, yaxlitlab 3,2. Bu bank chegarasidan yuqori." } },
   { week: 1, t: "Qaror", brief: "Qarz yuki chegaradan oshdi, lekin firma barqaror ishlaydi va garovi bor.", q: { k: "choice", p: "Eng toʻgʻri qaror qaysi?", o: [{ t: "Kreditni darhol rad etish", ok: false, w: "Garov va barqarorlikni hisobga olmaysiz: yaxshi mijoz yoʻqoladi." }, { t: "Summani chegaraga mos 600 mln soʻmgacha kamaytirib, garov bilan berish", ok: true, w: "Toʻgʻri: 3 600 / 1 200 = 3 baravar, qoida bajariladi." }, { t: "Soʻralgan summani toʻliq berish", ok: false, w: "Bank qoidasi buziladi." }] } },
   { week: 2, t: "Kredit qoʻmitasi uchun xulosa", brief: "Yuqoridagi hisob-kitob asosida kredit qoʻmitasi uchun xulosa yozing: taklif, asosiy raqamlar, xavflar va monitoring.", q: { k: "text", p: "Xulosa matni", min: 300, model: "Taklif: «Oq Tosh» MChJga 600 mln soʻm kredit, garov bilan. Shunda qarz EBITDA ning 3 baravariga teng boʻladi va bank qoidasi bajariladi. Xavflar: savdo pasaysa EBITDA tushadi; garov qiymati bozor narxiga bogʻliq. Monitoring: har chorakda moliyaviy hisobot, qarz yuki 3 baravardan oshsa, qoʻshimcha garov talab qilinadi.", rub: ["Aniq taklif va summa", "Hisob-kitob toʻgʻri", "Kamida ikki xavf", "Monitoring koʻrsatkichi"] } }
  ] },
 { id: "p_it_pro", firm: "f_it", lvl: "pro", t: "Backend: Pro dasturi", seats: 12, min: 2, skills: ["API", "Maʼlumotlar bazasi", "Monitoring"],
  about: "Toʻlov xizmatining haqiqiy muammolari ustida ishlaysiz: soʻrovlar yuklamasini hisoblaysiz, maʼlumotlar bazasi xatosini topasiz va texnik qaror hujjatini yozasiz.",
  tasks: [
   { week: 1, t: "Yuklamani hisoblang", brief: "Xizmatga kuniga 2 160 000 soʻrov keladi, ularning 40% i soat 18:00–21:00 oraligʻida. Bitta server sekundiga 60 ta soʻrovni bemalol koʻtaradi.", q: { k: "num", p: "Eng band soatlarda sekundiga oʻrtacha nechta soʻrov keladi?", a: 80, tol: 0.5, unit: "soʻrov", ex: "2 160 000 × 0,4 = 864 000 soʻrov 3 soatda; 864 000 / 10 800 = 80 soʻrov sekundiga." } },
   { week: 1, t: "Server soni", brief: "Bir server sekundiga 60 ta soʻrovni koʻtaradi. Zaxira uchun yana bitta server qoʻshiladi.", q: { k: "choice", p: "Eng band soatlarda nechta server kerak?", o: [{ t: "1 ta", ok: false, w: "60 < 80: bitta server yetmaydi." }, { t: "2 ta", ok: false, w: "Ikkita server yetadi, lekin zaxira qolmaydi." }, { t: "3 ta", ok: true, w: "Toʻgʻri: 2 ta yuklama uchun, 1 ta zaxira." }] } },
   { week: 2, t: "Texnik qaror hujjati", brief: "Jamoa uchun qisqa hujjat yozing: yuklama, server soni, maʼlumotlar bazasini himoyalash va monitoring.", q: { k: "text", p: "Hujjat matni", min: 300, model: "Eng band soatlarda sekundiga 80 soʻrov keladi. Bir server 60 tasini koʻtaradi, shuning uchun 2 ta server va 1 ta zaxira kerak. Maʼlumotlar bazasiga ulanishlar puli (connection pool) bilan cheklanadi, ogʻir soʻrovlar navbatga qoʻyiladi. Monitoring: javob vaqti, xatolar ulushi va maʼlumotlar bazasi yuklamasi kuzatiladi, chegaradan oshsa ogohlantirish yuboriladi.", rub: ["Yuklama hisobi toʻgʻri", "Server soni asoslangan", "Maʼlumotlar bazasi himoyasi", "Monitoring koʻrsatkichlari"] } }
  ] },
 { id: "p_bank_adv", firm: "f_bank", lvl: "advanced", reqs: ["acca_bt", "acca_ma"], t: "Risk tahlili: Advanced loyihasi", seats: 5, min: 3, skills: ["Risk modeli", "Portfel tahlili", "Taqdimot"],
  about: "Eng kuchli nomzodlar uchun: bank mentori bilan kredit portfelining xavf koʻrsatkichlarini tahlil qilasiz va rahbariyat uchun yakuniy loyiha tayyorlab, uni himoya qilasiz.",
  tasks: [
   { week: 1, t: "Kutilayotgan yoʻqotish", brief: "Portfel 50 mlrd soʻm. Defolt ehtimoli 4%, defoltda yoʻqotish ulushi 45%.", q: { k: "num", p: "Kutilayotgan yoʻqotish necha mlrd soʻm?", a: 0.9, tol: 0.01, unit: "mlrd soʻm", ex: "50 × 0,04 × 0,45 = 0,9 mlrd soʻm." } },
   { week: 2, t: "Rahbariyat uchun loyiha", brief: "Portfel xavfini kamaytirish boʻyicha loyiha yozing: hozirgi holat, 3 ta chora, har birining taʼsiri raqamda, xavflar va kuzatish rejasi.", q: { k: "text", p: "Loyiha matni", min: 500, model: "Hozir kutilayotgan yoʻqotish 0,9 mlrd soʻm. Chora 1: yangi kreditlarda qarz yuki chegarasini qatʼiy qoʻllash, defolt ehtimolini 4% dan 3,5% ga tushirish (yoʻqotish 0,79 mlrd). Chora 2: garov sifatini oshirish, yoʻqotish ulushini 45% dan 40% ga tushirish. Chora 3: muammoli kreditlarni erta aniqlash tizimi. Xavflar: savdo hajmi kamayishi, mijozlar ketishi. Kuzatish: har oy defolt ulushi va yoʻqotish ulushi hisoboti.", rub: ["Hozirgi holat raqamda", "Uchta aniq chora", "Taʼsir hisoblangan", "Xavflar va kuzatish"] } }
  ] }
];
// external certificates a firm can require before its Advanced programme. dom: official sites a verification link may lead to; fields: [] means every field
const CREDS = [
 { id: "acca_bt", n: "ACCA BT (F1)", full: "Business and Technology", org: "ACCA", url: "https://www.accaglobal.com", dom: ["accaglobal.com"], fields: ["iqtisod", "bank", "biznes"], d: "ACCA malakasining birinchi, Applied Knowledge bosqichidagi imtihon. Biznes qanday ishlashi, boshqaruv, buxgalteriya va auditning vazifasi.", how: "Imtihon natijasi hujjati va ACCA roʻyxat raqami bilan." },
 { id: "acca_ma", n: "ACCA MA (F2)", full: "Management Accounting", org: "ACCA", url: "https://www.accaglobal.com", dom: ["accaglobal.com"], fields: ["iqtisod", "bank", "biznes"], d: "Applied Knowledge bosqichidagi imtihon: tannarx, budjet, rejalashtirish va natijani nazorat qilish.", how: "Imtihon natijasi hujjati va ACCA roʻyxat raqami bilan." },
 { id: "acca_fa", n: "ACCA FA (F3)", full: "Financial Accounting", org: "ACCA", url: "https://www.accaglobal.com", dom: ["accaglobal.com"], fields: ["iqtisod", "bank", "biznes"], d: "Applied Knowledge bosqichidagi imtihon: operatsiyalarni hisobga olish va moliyaviy hisobot tayyorlash.", how: "Imtihon natijasi hujjati va ACCA roʻyxat raqami bilan." },
 { id: "dipifr", n: "ACCA DipIFR", full: "Diploma in International Financial Reporting", org: "ACCA", url: "https://www.accaglobal.com", dom: ["accaglobal.com"], fields: ["iqtisod", "bank"], d: "Xalqaro moliyaviy hisobot standartlari (MHXS) boʻyicha diplom. Bitta imtihon, oʻtish bali 50%, sessiyalar iyun va dekabrda.", how: "Diplom yoki imtihon natijasi va ACCA roʻyxat raqami bilan." },
 { id: "cfa1", n: "CFA Level I", full: "CFA Program, Level I", org: "CFA Institute", url: "https://www.cfainstitute.org", dom: ["cfainstitute.org"], fields: ["iqtisod", "bank"], d: "Investitsiya tahlilchilari uchun uch bosqichli dasturning birinchisi: asosiy tushunchalar, etika va moliyaviy tahlil.", how: "CFA Institute natija xati bilan." },
 { id: "ielts", n: "IELTS", full: "International English Language Testing System", org: "IELTS", url: "https://ielts.org", dom: ["ielts.org"], fields: [], d: "Ingliz tili darajasini baholovchi xalqaro imtihon. Firmalar odatda kerakli umumiy ballni koʻrsatadi.", how: "Test Report Form (TRF) raqami bilan: tashkilotlar uni IELTS natijalar xizmatida tekshiradi." },
 { id: "aws_ccp", n: "AWS Cloud Practitioner", full: "AWS Certified Cloud Practitioner", org: "Amazon Web Services", url: "https://aws.amazon.com/certification/", dom: ["credly.com", "aws.amazon.com"], fields: ["it"], d: "Bulutli texnologiyalar boʻyicha boshlangʻich sertifikat: asosiy AWS xizmatlari, xavfsizlik va narxlar.", how: "Credlyʼdagi raqamli nishon havolasi bilan." }
];
// sample advertising slots in the Knowledge section (clearly marked as samples)
const ADS_DEMO = [
 { id: "ad_s1", n: "Namuna oʻquv markazi", city: "Toshkent", creds: ["acca_bt", "dipifr"], text: "Bu yerda ACCA va DipIFRʼga tayyorlaydigan oʻquv markazining eʼloni turadi.", url: "" },
 { id: "ad_s2", n: "Namuna til markazi", city: "Samarqand", creds: ["ielts"], text: "Bu yerda IELTSʼga tayyorlaydigan til markazining eʼloni turadi.", url: "" }
];
// Online programmes that firms run themselves, outside Bilga. Each row is taken from the firmʼs own page
// (campus.epam.com, December 2026); people apply there. Duration is left out on purpose.
const EXTP_CHECKED = "dekabr 2026";
const EXTP = [
 { id: "x_epam_qa", firm: "EPAM", color: "#2a6ef4", field: "it", t: "Software Functional Testing", lvl: "Boshlangʻich", start: "Istalgan vaqtda", fmt: "Onlayn, oʻz surʼatingizda, bepul, ingliz tilida (B1 va yuqori)", who: "Oʻzbekiston fuqarolari va doimiy yashovchilar, 18 yoshdan: bitiruvchi kurs talabalari, bitiruvchilar, kasbini oʻzgartirayotganlar.", url: "https://campus.epam.com/en/training/5487" },
 { id: "x_epam_qalab", firm: "EPAM", color: "#2a6ef4", field: "it", t: "Software Functional Testing Internship at EPAM Lab", lvl: "Amaliyot", start: "Istalgan vaqtda", fmt: "Onlayn, bepul, ingliz tilida (B1 va yuqori)", who: "Oʻzbekiston fuqarolari va doimiy yashovchilar, 18 yoshdan; dasturiy taʼminotni test qilish asoslarini biladiganlar.", note: "Roʻyxatdan oʻtgach, ingliz tili va texnik testni 5 kun ichida topshirish kerak.", url: "https://campus.epam.com/en/training/5491" },
 { id: "x_epam_net", firm: "EPAM", color: "#2a6ef4", field: "it", t: ".NET Development", lvl: "Boshlangʻich", start: "2027-yil yanvar", fmt: "Onlayn, murabbiy bilan, bepul, ingliz tilida (B1 va yuqori)", who: "Oʻzbekiston fuqarolari va doimiy yashovchilar, 18 yoshdan; .NET va Gitʼni biladiganlar.", note: "Ingliz tili testi va texnik sinov 11-yanvargacha. Sana oʻzgarishi mumkin.", url: "https://campus.epam.com/en/training/5944" }
];
if (typeof module !== "undefined") module.exports = { EXTP, EXTP_CHECKED, CREDS, ADS_DEMO, TIERS, RULES, EXAMS, TIER_PROGS, FIELDS, GAMES, SOON, CASES, REGIONS, UNIS, MAJORS, COURSES, LEVELS, BADGES, COLORS, MOTIV, DEMO_FIRMS, SEED_JOBS };
