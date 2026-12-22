// Minister mode data: people, groups, cards with real sources, the monthly calendar, departments, endings.
import { CHARS as HCH, CARDS as HCARDS } from "./data.js";
const P = o => o; // specs are expanded by personSpec when the person is built

export const GROUPS = [
  { k: "aholi", n: "Aholi", d: "Oilalar, pensionerlar", w: 30, c: "#0d6b74" },
  { k: "budjetchi", n: "Budjet xodimlari", d: "O'qituvchi, shifokor, tarbiyachi", w: 20, c: "#3f7fbf" },
  { k: "biznes", n: "Tadbirkorlar", d: "Soliq to'lovchilar, eksportchilar", w: 20, c: "#1b9a8a" },
  { k: "hudud", n: "Hududlar", d: "Viloyat va tuman hokimlari", w: 15, c: "#b37609" },
  { k: "xalqaro", n: "Xalqaro hamkorlar", d: "XVF, Jahon banki, investorlar", w: 15, c: "#8e5ea2" }
];
export const CHARS = {
  dilfuza: { n: "Dilfuza Karimova", r: "Vazir yordamchisi", spec: P({ seed: 2101, female: true, age: "adult", skin: "#efc9a8", suit: true, hair: "#3b2414", scarf: null, glasses: false }) },
  sanjar: { n: "Sanjar Nazarov", r: "Birinchi o'rinbosar, davlat budjeti", spec: P({ seed: 2102, female: false, age: "adult", skin: "#e0ac83", suit: true, tie: "#1d3a6b", hair: "#2b211b", hat: "none", glasses: true }) },
  aziza: { n: "Aziza Yo'ldosheva", r: "O'rinbosar, davlat qarzi va xalqaro moliya", spec: P({ seed: 2103, female: true, age: "adult", skin: "#e3b48e", suit: true, hair: "#1d1612", scarf: null }) },
  farhod: { n: "Farhod Ergashev", r: "G'aznachilik boshlig'i", spec: P({ seed: 2104, female: false, age: "adult", skin: "#d2a07a", suit: true, tie: "#7a1a1a", hair: "#3b2414", hat: "none", moustache: true }) },
  shohruh: { n: "Shohruh Qodirov", r: "Soliq-budjet siyosati departamenti direktori", spec: P({ seed: 2105, female: false, age: "young", skin: "#efc9a8", suit: true, tie: "#0d6b74", hair: "#2b1a10", hat: "none" }) },
  bobur: { n: "Bobur Mirzayev", r: "Davlat xaridlari va ichki audit boshlig'i", spec: P({ seed: 2106, female: false, age: "adult", skin: "#e0ac83", suit: true, tie: "#2d3a4a", hair: "#1d1612", hat: "none", glasses: true }) },
  nigora: { n: "Nigora Usmonova", r: "Makroprognoz bo'limi boshlig'i", spec: P({ seed: 2107, female: true, age: "adult", skin: "#f6d9c0", suit: true, hair: "#4a2e1a", scarf: null, glasses: true }) },
  lola: { n: "Lola Hasanova", r: "«Ochiq budjet» markazi rahbari", spec: P({ seed: 2108, female: true, age: "young", skin: "#efc9a8", shirt: "#3f8f6b", dress: "modern", hair: "#3b2414", scarf: null }) },
  rashid: { n: "Rashid aka", r: "Xizmat haydovchisi", spec: P({ seed: 2109, female: false, age: "old", skin: "#c98d66", shirt: "#2d3a4a", hat: "cap" }) },
  jasurbek: { n: "Jasurbek Olimov", r: "Bosh mutaxassis, budjet departamenti", spec: P({ seed: 2110, female: false, age: "young", skin: "#e3b48e", shirt: "#dfe7f0", hair: "#2b1a10", hat: "none", glasses: true }) },
  maslahatchi: { n: "Otabek Rasulov", r: "Vazir maslahatchisi", spec: P({ seed: 2111, female: false, age: "young", skin: "#e0ac83", suit: true, tie: "#2f4f7f", hair: "#1d1612", hat: "none" }) },
  matbuot: { n: "Gulnoza Aminova", r: "Matbuot kotibi", spec: P({ seed: 2112, female: true, age: "young", skin: "#efc9a8", suit: true, hair: "#3b2414", scarf: null }) },
  protokol: { n: "Sardorbek Ismoilov", r: "Protokol xizmati", spec: P({ seed: 2113, female: false, age: "adult", skin: "#d2a07a", suit: true, tie: "#1d1d1d", hair: "#2b211b", hat: "none" }) },
  bosh_vazir: { n: "Bosh vazir", r: "Vazirlar Mahkamasi", spec: P({ seed: 2120, female: false, age: "adult", skin: "#e0ac83", suit: true, tie: "#1d3a6b", hair: "#9a9a9a", hat: "none" }) },
  pa: { n: "Jamshid Alimov", r: "Prezident Administratsiyasi, iqtisodiyot bo'limi", spec: P({ seed: 2121, female: false, age: "adult", skin: "#d2a07a", suit: true, tie: "#2b2b2b", hair: "#1d1612", hat: "none" }) },
  talim: { n: "Muazzam Hakimova", r: "Maktabgacha va maktab ta'limi vaziri", spec: P({ seed: 2122, female: true, age: "adult", skin: "#efc9a8", suit: true, hair: "#3b2414", scarf: "#3f6fb5" }) },
  sogliq: { n: "Botirjon Xolmatov", r: "Sog'liqni saqlash vaziri", spec: P({ seed: 2123, female: false, age: "adult", skin: "#e0ac83", suit: true, tie: "#1f6b74", hair: "#3b2a20", hat: "none", glasses: true }) },
  energetika: { n: "Javlon Tursunov", r: "Energetika vaziri o'rinbosari", spec: P({ seed: 2124, female: false, age: "adult", skin: "#d2a07a", suit: true, tie: "#b37609", hair: "#2b211b", hat: "none" }) },
  soliq_q: { n: "Elyor Mahmudov", r: "Soliq qo'mitasi raisi o'rinbosari", spec: P({ seed: 2125, female: false, age: "adult", skin: "#e3b48e", suit: true, tie: "#2d3a4a", hair: "#1d1612", hat: "none" }) },
  xvf: { n: "Elena Marchetti", r: "XVF missiyasi rahbari", spec: P({ seed: 2126, female: true, age: "adult", skin: "#f6d9c0", suit: true, hair: "#c9a26b", scarf: null, glasses: true }) },
  jb: { n: "Tomasz Nowak", r: "Jahon banki, mintaqaviy direktor", spec: P({ seed: 2127, female: false, age: "adult", skin: "#f6d9c0", suit: true, tie: "#2b4b8f", hair: "#8a6a4a", hat: "none" }) },
  reyting: { n: "James Whitfield", r: "Xalqaro reyting agentligi analitigi", spec: P({ seed: 2128, female: false, age: "adult", skin: "#efc9a8", suit: true, tie: "#7a1a1a", hair: "#5a3a22", hat: "none", glasses: true }) },
  investor: { n: "Priya Raman", r: "London investitsiya fondi menejeri", spec: P({ seed: 2129, female: true, age: "adult", skin: "#b98763", suit: true, hair: "#1d1612", scarf: null }) },
  hisob: { n: "Anvar Toshpo'latov", r: "Hisob palatasi auditori", spec: P({ seed: 2130, female: false, age: "adult", skin: "#e0ac83", suit: true, tie: "#3b3b58", hair: "#9a9a9a", hat: "none", glasses: true }) },
  deputat: { n: "Dilshod Yusupov", r: "Qonunchilik palatasi, Budjet va iqtisodiy masalalar qo'mitasi", spec: P({ seed: 2131, female: false, age: "adult", skin: "#d2a07a", suit: true, tie: "#0d6b74", hair: "#2b211b", hat: "none" }) },
  senator: { n: "Mavluda Ergasheva", r: "Senator", spec: P({ seed: 2132, female: true, age: "adult", skin: "#efc9a8", suit: true, hair: "#4a2e1a", scarf: "#8e5ea2" }) },
  tadbirkor: { n: "Bahodir Sultonov", r: "Tadbirkorlar assotsiatsiyasi raisi", spec: P({ seed: 2133, female: false, age: "adult", skin: "#e0ac83", suit: true, tie: "#c46a1a", hair: "#3b2a20", hat: "none", moustache: true }) },
  energo_aj: { n: "Nodir Fayziyev", r: "«Milliy energiya» AJ boshqaruv raisi", spec: P({ seed: 2134, female: false, age: "adult", skin: "#d2a07a", suit: true, tie: "#1d1d1d", hair: "#1d1612", hat: "none" }) },
  mb: { n: "Kamron Ahmedov", r: "Markaziy bank raisining o'rinbosari", spec: P({ seed: 2135, female: false, age: "adult", skin: "#efc9a8", suit: true, tie: "#1f5f8b", hair: "#2b211b", hat: "none", glasses: true }) },
  pudratchi: { n: "Ravshan Qosimov", r: "Qurilish kompaniyasi egasi", spec: P({ seed: 2136, female: false, age: "adult", skin: "#c98d66", suit: true, tie: "#8a6a2a", hair: "#1d1612", hat: "none" }) },
  qarindosh: { n: "Akbar tog'a", r: "Qarindoshingiz", spec: P({ seed: 2137, female: false, age: "old", skin: "#c98d66", shirt: "#6b5b95", hat: "doppi" }) },
  bogiston: { n: "Bog'iston tumani hokimi", r: "Tuman hokimi", spec: P({ seed: 8, female: false, age: "adult", skin: "#e0ac83", suit: true, tie: "#0d6b74", hair: "#2b211b", hat: "none" }) },
  agentlik: { n: "Agentlik tergovchisi", r: "Korrupsiyaga qarshi kurashish agentligi", spec: P({ seed: 2139, female: false, age: "adult", skin: "#e0ac83", suit: true, tie: "#2b2b2b", hair: "#1d1612", hat: "none" }) },
  oqituvchi: { n: "Zarifa opa", r: "Qashqadaryodagi maktab o'qituvchisi", spec: P({ seed: 2138, female: true, age: "adult", skin: "#d2a07a", shirt: "#11867f", dress: "atlas", scarf: "#e7b84b" }) },
  ...Object.fromEntries(["viloyat", "madina", "feruza", "rustam", "ona"].map(k => [k, HCH[k]])),
  // the minister's children: the eldest studies in the USA, the others go to expensive schools in Tashkent
  bekzod: { ...HCH.bekzod, r: "To'ng'ich o'g'lingiz, AQShda talaba, 20 yosh" },
  sevara: { ...HCH.sevara, r: "Qizingiz, xalqaro maktab, 10-sinf" },
  jasur: { ...HCH.jasur, r: "O'g'lingiz, xususiy maktab, 5-sinf" },
  mohinur: { ...HCH.mohinur, r: "Kenja qizingiz, xususiy maktab, 1-sinf" }
};
CHARS.viloyat = { ...CHARS.viloyat, r: "Viloyat hokimi" };
// on trips: the head of the region meets the minister; local people tell the problem
const VH = { qoraqalpogiston: "Qoraqalpog'iston Respublikasi Vazirlar Kengashi raisi", xorazm: "Xorazm viloyati hokimi", buxoro: "Buxoro viloyati hokimi", navoiy: "Navoiy viloyati hokimi", samarqand: "Samarqand viloyati hokimi", qashqadaryo: "Qashqadaryo viloyati hokimi", surxondaryo: "Surxondaryo viloyati hokimi", jizzax: "Jizzax viloyati hokimi", sirdaryo: "Sirdaryo viloyati hokimi", toshkent_v: "Toshkent viloyati hokimi", namangan: "Namangan viloyati hokimi", andijon: "Andijon viloyati hokimi", fargona: "Farg'ona viloyati hokimi" };
Object.entries(VH).forEach(([k, r], i) => { CHARS["vh_" + k] = { n: k === "qoraqalpogiston" ? "Vazirlar Kengashi raisi" : "Viloyat hokimi", r, spec: P({ seed: 2200 + i * 7, female: false, age: "adult", skin: ["#e0ac83", "#d2a07a", "#c98d66"][i % 3], suit: true, tie: ["#1d3a6b", "#7a1a1a", "#2b2b2b", "#0d6b74"][i % 4], hair: i % 3 ? "#2b211b" : "#9a9a9a", hat: "none", moustache: i % 4 === 1 }) }; });
Object.assign(CHARS, {
  shifokor_v: { n: "Bosh shifokor", r: "Viloyat ko'p tarmoqli tibbiyot markazi", spec: P({ seed: 2240, female: true, age: "adult", skin: "#efc9a8", shirt: "#f2efe6", dress: "modern", hair: "#3b2414", scarf: null, glasses: true }) },
  direktor_v: { n: "Maktab direktori", r: "Umumta'lim maktabi", spec: P({ seed: 2241, female: false, age: "adult", skin: "#d2a07a", suit: true, tie: "#0f7c74", hair: "#2b211b", hat: "none" }) },
  fermer_v: { n: "Abdurahmon aka", r: "Fermer", spec: P({ seed: 2242, female: false, age: "old", skin: "#c98d66", shirt: "#6b5b95", hat: "doppi" }) },
  kon_v: { n: "Kon direktori", r: "Tog'-kon kombinati", spec: P({ seed: 2243, female: false, age: "adult", skin: "#e0ac83", shirt: "#e0a030", hat: "cap" }) },
  tadbirkor_v: { n: "Jamshid Karimov", r: "Mahalliy tadbirkor", spec: P({ seed: 2244, female: false, age: "young", skin: "#efc9a8", suit: true, tie: "#c46a1a", hair: "#1d1612", hat: "none" }) },
  ona_v: { n: "Saodat opa", r: "Mahalla faoli", spec: P({ seed: 2245, female: true, age: "adult", skin: "#d2a07a", shirt: "#d43d5a", dress: "atlas", scarf: "#f4f1e8" }) },
  zavod_v: { n: "Zavod direktori", r: "Sanoat korxonasi", spec: P({ seed: 2246, female: false, age: "adult", skin: "#e3b48e", suit: true, tie: "#34495e", hair: "#3b2a20", hat: "none", glasses: true }) }
});

// "Bilasizmi?" cards: short facts in our own words, each with its source
export const CARDS = {
  budjet2027: { t: "2027-yil budjeti", x: "Iqtisodiyot va moliya vazirligi loyihasiga ko'ra, 2027-yilda Davlat budjetidan 464,7 trln so'm sarflanadi. Umumiy fiskal taqchillik 83,4 trln so'm, ya'ni YaIMning 3 foizi atrofida rejalashtirilgan.", src: ["Daryo", "https://daryo.uz/p/728598/"] },
  qarz_limit: { t: "Yagona qarz limiti", x: "2027-yildan budjetni qo'llab-quvvatlash uchun ichki va tashqi qarz uchun alohida emas, bitta umumiy limit taklif qilindi: yangi shartnomalar 85 trln so'mdan oshmasligi kerak. Investitsiya loyihalari uchun alohida 4 mlrd dollar, DXSH uchun 6 mlrd dollar chegara qo'yiladi.", src: ["Kun.uz", "https://kun.uz/en/news/2026/12/09/uzbekistan-plans-to-raise-state-borrowing-limits-by-48-in-2027-64084"] },
  qarz50: { t: "Qarzning 50 foizlik chegarasi", x: "Davlat qarzi YaIMning 50 foiziga yetsa, hukumat qarzni chegaradan oshirmaslik choralarini parlamentga kiritishi shart.", src: ["Kursiv", "https://uz.kursiv.media/uz/2026-12-09/ozbekiston-2027-yildan-qarz-jalb-qilis-tartibini-ozgartirmoqci/"] },
  foiz: { t: "Qarz foizlari", x: "2027-yilgi budjetnomaga ko'ra, davlat qarzi bo'yicha foizlarga 28,5 trln so'm ajratiladi. Bu summa qarzning o'zini qaytarishga ketadigan pulga kirmaydi.", src: ["Daryo", "https://daryo.uz/p/728598/"] },
  hisob236: { t: "Hisob palatasining ogohlantirishi", x: "Hisob palatasi 2027-yilgi budjet loyihasiga xulosasida qarzni qaytarish va unga xizmat ko'rsatish 2029-yilda budjet daromadlarining 23,6 foizini olishi mumkinligini aytdi. Ichki va tashqi qarzga alohida limit yo'qligini ham xavf sifatida ko'rsatdi.", src: ["UzDaily", "https://www.uzdaily.uz/en/uzbekistans-debt-servicing-costs-may-reach-236-of-revenue/"] },
  evrobond: { t: "So'mdagi rekord obligatsiya", x: "2026-yil aprelda O'zbekiston xalqaro bozorda 12,2 trln so'mlik uch yillik obligatsiyani 12,25 foizda joylashtirdi. Talab rejadagidan qariyb to'rt baravar ko'p, 23,4 trln so'm bo'ldi.", src: ["Kun.uz", "https://kun.uz/en/news/2026/04/03/uzbekistan-issues-record-low-rate-local-currency-bonds-amounting-to-1-billion"] },
  reyting: { t: "Suveren reyting", x: "2026-yil aprelgi obligatsiya hujjatlarida O'zbekistonning reytingi Moody's, S&P va Fitch shkalasida Ba3/BB/BB deb ko'rsatilgan. Investitsion daraja BBB- dan boshlanadi.", src: ["CreditFlow", "https://creditflowresearch.com/post-117514"] },
  tashabbus: { t: "Tashabbusli budjet", x: "2027-yil uchun tashabbusli budjetga 6 trln so'm rejalashtirilgan, 2026-yildagi bilan bir xil. 2026-yilning 1-mavsumida fuqarolar 21 049 ta loyiha kiritgan, 17 390 tasi ovoz berishga o'tgan.", src: ["Kun.uz", "https://kun.uz/news/2026/03/11/turli-oyinlar-sabab-10-ta-tuman-va-shahar-tashabbusli-budjetda-sanksiyaga-uchradi"] },
  tashabbus_ovoz: { t: "Ovoz uchun pul va'dasi", x: "Norasmiy Telegram botlar ovoz evaziga pul va'da qilishi ko'paygan, va'da qilingan pul berilmayotgani haqida yuzlab shikoyat kelgan. Vazirlik ovoz faqat rasmiy portal, ilova va botda, bepul berilishini eslatdi.", src: ["Anhor", "https://anhor.uz/uzl/yangiliklar/iqtisodiyot-moliya-tashabbusli-budjet-mukofotlar"] },
  kodeks97: { t: "15-oktyabr muddati", x: "Budjet kodeksining 97-moddasiga ko'ra, Davlat budjeti to'g'risidagi qonun loyihasi va budjetnoma Oliy Majlisga, qoida tariqasida, 15-oktyabrdan kechiktirmay kiritiladi.", src: ["Kun.uz", "https://kun.uz/news/2021/11/10/hukumat-bu-yil-ham-budjet-loyihasini-parlamentga-vaqtida-kiritmadi"] },
  xarid59: { t: "To'g'ridan-to'g'ri xaridlar", x: "2026-yilning sakkiz oyida g'aznachilikda 95 trln so'mlik davlat xaridi shartnomasi ro'yxatdan o'tgan: 41 foizi raqobatli usulda, 59 foizi to'g'ridan-to'g'ri tuzilgan.", src: ["Iqtisodiyot va moliya vazirligi", "https://gov.uz/uz/imv/news/view/248799"] },
  hisob_xarid: { t: "Xaridlardagi qoidabuzarliklar", x: "Hisob palatasi 2026-yilning to'qqiz oyida davlat xaridlarida 18 788 ta qoidabuzarlik topgan, ularning umumiy summasi 10,2 trln so'm.", src: ["Spot", "https://www.spot.uz/oz/2026/11/05/procurement-violations/"] },
  subsidiya: { t: "Subsidiyalar", x: "2027-yilda yirik subsidiyalarga 29,2 trln so'm rejalashtirilgan. Aholiga gaz uchun subsidiya 2025-yildagi 7 trln dan 2027-yilda 5 trln so'mgacha kamayadi: sabab 2024-yildagi tarif islohoti.", src: ["UzDaily", "https://www.uzdaily.uz/en/uzbekistan-cuts-household-gas-subsidies-to-5-trillion-soums/"] },
  tarif10: { t: "Tarif indeksatsiyasi", x: "2026-yil boshidan aholi uchun elektr va gaz tariflarini har yili inflyatsiyaga qarab, lekin 10 foizdan oshirmay indeksatsiya qilish tartibi ishlaydi.", src: ["Spot", "https://www.spot.uz/oz/2026/11/16/tariff-table/"] },
  xvf_tarif: { t: "XVF va tariflar", x: "XVF tariflarni xarajatni qoplaydigan darajagacha oshirishni qo'llab-quvvatlaydi: past tarif energiyani isrof qilishga undaydi va budjetga katta subsidiya yuki tushadi.", src: ["Kun.uz", "https://kun.uz/en/news/2026/11/17/imf-says-uzbekistan-should-continue-raising-utility-tariffs-despite-inflationary-pressure-61000"] },
  kompensatsiya: { t: "Muhtojlarga energiya kompensatsiyasi", x: "2026-yilning birinchi yarmida 562 918 ta muhtoj oilaga elektr va gaz uchun jami 92,1 mlrd so'm kompensatsiya to'langan.", src: ["Daryo", "https://daryo.uz/2026/08/13/uzbekistan-pays-771mn-in-energy-compensation-to-562918-needy-families/"] },
  soe46: { t: "Davlat korxonalari", x: "XVF hisobotiga ko'ra, 2024-yilda davlat korxonalarining atigi 46 foizi foyda ko'rgan. Davlatga tushgan dividendlarning taxminan 80 foizi tog'-kon sohasidan kelgan.", src: ["UzDaily", "https://www.uzdaily.uz/en/imf-warns-state-owned-enterprises-pose-budget-risks-in-uzbekistan/"] },
  kafolat: { t: "Davlat kafolati ostidagi qarz", x: "Budjetnomaga ko'ra, davlat kafolati bilan olingan qarz 9,5 foizga kamayib, 3,8 mlrd dollarga tushgan: kompaniyalar kafolatsiz, bozordan qarz olishga o'tmoqda.", src: ["UzDaily", "https://www.uzdaily.uz/en/external-debt-of-major-state-linked-firms-rises-to-us98bn/"] },
  qqs12: { t: "QQS 12 foiz", x: "QQS stavkasi 12 foiz. Tadbirkorlar QQSni qaytarish oson bo'lmasa, aylanmadan 6 foizlik soliqni muqobil sifatida taklif qilgan.", src: ["Kun.uz", "https://kun.uz/news/2026/04/23/qqsni-oson-qaytarib-olish-taminlanmasa-stavkani-6-foizga-tushirishni-taklif-qilamiz-davron-vahobov"] },
  qqs_avto: { t: "QQSni avtomatik qaytarish", x: "Soliq kodeksidagi o'zgarishlarga ko'ra, ayrim tadbirkorlarga QQS tekshiruvsiz ikki kun ichida qaytariladi, 10 mln so'mgacha bo'lgan summalar ham tekshiruvsiz qaytariladi. Xavfli belgilari bor korxonalarga cheklov qo'yiladi.", src: ["O'zA", "https://uza.uz/ar/posts/qqsni-avtomatik-qaytarish-kimlar-1-kunda-pulni-oladi-kimlarga-cheklov-qoyiladi_900704"] },
  shaffoflik: { t: "Fiskal shaffoflik", x: "AQSh Davlat departamenti hisobotida O'zbekiston fiskal shaffoflik talablariga to'liq javob bermagan: yirik davlat korxonalarining qarzlari to'liq oshkor qilinmagan.", src: ["Kun.uz", "https://kun.uz/en/news/2026/08/20/uzbekistan-fails-us-fiscal-transparency-test-as-debt-and-procurement-disclosures-fall-short"] },
  stavka7: { t: "Soliq stavkalari", x: "Soliq kodeksi yangi tahrirda qabul qilinganidan beri yetti yil davomida asosiy soliq stavkalarining birortasi oshirilmagan. 2027-yilda ham ular o'zgarmaydi.", src: ["Spot", "https://www.spot.uz/oz/2026/12/09/budget-revenue/"] },
  dori: { t: "Dori va vaksinalar", x: "2027-yilgi budjet loyihasida dori vositalari va vaksinalarga ajratiladigan mablag' 2,3 trln so'mdan 4,8 trln so'mga oshadi.", src: ["Daryo", "https://daryo.uz/p/728233/"] },
  transfert: { t: "Hududlarga transfertlar", x: "2027-yilda Iqtisodiyot va moliya vazirligiga ajratilgan 115,6 trln so'mning katta qismi tranzit: masalan, hududlar budjetiga 28,17 trln so'm transfert shu vazirlik orqali o'tadi.", src: ["Daryo", "https://daryo.uz/2026/12/09/qaysi-davlat-idorasi-2027-yilda-byudjetdan-qancha-oladi-toliq-royxat/"] },
  daromad_kam: { t: "Nega daromad kamaymoqda?", x: "Vazirlik 2027-yilda budjet daromadini 416 trln so'm deb kutmoqda, bu 2026-yildagidan 5,9 foiz kam. Sabablardan biri: oltin narxi ehtiyotkorlik bilan past olingan.", src: ["UzDaily", "https://www.uzdaily.uz/en/uzbekistan-forecasts-lower-budget-revenue-in-2027/"] },
  fargona_ovoz: { t: "Farg'onada ovoz berish to'xtatilgan edi", x: "2026-yil 2-mavsumda Farg'ona shahrida ishchi komissiyalar loyihalarni asossiz rad etgani uchun ovoz berish vaqtincha cheklangan. Vazirlik talabi bilan loyihalar qayta ko'rib chiqilgach, ovoz berish tiklangan.", src: ["Daryo", "https://daryo.uz/2026/08/25/fargonada-tashabbusli-byudjet-uchun-ovoz-berish-tiklandi/"] },
  tibbiy_sugurta: { t: HCARDS.shifoxona.t, x: HCARDS.shifoxona.x, src: HCARDS.shifoxona.src },
  qqs_reyting: { t: "QQS va barqarorlik reytingi", x: "2026-yil 27-avgustdagi Prezident farmoni bilan to'langan QQSning bir qismini qaytarish tadbirkorning barqarorlik reytingidan qat'i nazar amalga oshiriladigan bo'ldi.", src: ["Soliq qo'mitasi", "https://gov.uz/oz/soliq/news/view/220746"] }
};
export const KIND = { safar: "Viloyatga safar", kabinet: "Kabinetda", kollegiya: "Kollegiya", bolim: "Departamentda", qongiroq: "Video qo'ng'iroq", hukumat: "Hukumat yig'ilishi", parlament: "Oliy Majlis", xalqaro: "Xalqaro uchrashuv", inqiroz: "Inqiroz", uy: "Uyda", kechki: "Kechki soat", kirish: "Boshlanish", tanishuv: "Tanishuv", yangilik: "Yangilik", yakun: "Yakun" };
// where each kind of scene is played: o = the cabinet, b = the ministry floor, h = at home
export const STAGE = { safar: "t", kabinet: "o", qongiroq: "o", hukumat: "o", inqiroz: "o", xalqaro: "o", kirish: "b", tanishuv: "b", kollegiya: "b", bolim: "b", parlament: "b", kechki: "b", uy: "h", yakun: "o" };
// people of the ministry are in the room even during a video call; the others appear on the screen
export const STAFF = new Set(["dilfuza", "sanjar", "aziza", "farhod", "shohruh", "bobur", "nigora", "lola", "jasurbek", "maslahatchi", "matbuot", "protokol"]);
export const RETINUE = ["dilfuza", "maslahatchi", "matbuot", "protokol"];
export const STAJ = ["Yangi vazir", "Tajribali vazir", "Ishonchli vazir", "Hukumat tayanchi", "Yakuniy yil"];

// cabinet matters for each month (year, month): the budget cycle is the same every year, the other matters change
const CYCLE = { 0: ["k_yil_boshi"], 3: ["q_bozor"], 5: ["f_strategiya"], 6: ["b_sorovlar"], 7: ["h_parametr"], 8: ["b_muzokara"], 9: ["b_15oktyabr"], 10: ["p_birinchi"], 11: ["d_yil_oxiri"] };
const YEAR = [
  { 0: ["v_kirish", "v_joylash", "v_tanishuv"], 1: ["v_brifing", "c_dori"], 2: ["c_qqs"], 3: [], 4: ["c_xvf_tarif"], 6: ["c_kafolat"], 8: ["c_bogiston"], 9: ["c_oltin"], 10: ["c_hisob_xarid"], 11: ["c_pensiya"] },
  { 1: ["c_otkazma"], 2: ["c_kurs"], 4: ["c_dxsh"], 5: ["c_xususiy"], 7: ["c_shaffof"], 9: ["c_oqituvchi"], 10: ["c_pudratchi"], 11: ["c_qarindosh"] },
  { 1: ["c_qarz_xizmat"], 2: ["c_zilzila"], 4: ["c_reyting"], 5: ["c_amnistiya"], 6: ["c_qqs_stavka"], 8: ["c_hudud_maosh"], 10: ["c_soe_zarar"] },
  { 1: ["c_saylov"], 2: ["c_ipoteka"], 4: ["c_xvf2"], 5: ["c_fond"], 6: ["c_suv"], 10: ["c_gazna_it"] },
  { 1: ["c_yashil"], 3: ["c_bbb"], 5: ["c_meros"], 8: ["c_vorisi"] }
];
// trips to the regions (one knot each): the minister flies there, sees the problem, decides and flies back
export const SAFAR = [
  { 2: "s_navoiy", 4: "s_sirdaryo", 7: "s_fargona" },
  { 2: "s_qoraqalpogiston", 4: "s_samarqand", 7: "s_surxondaryo" },
  { 2: "s_namangan", 4: "s_jizzax", 7: "s_xorazm" },
  { 2: "s_qashqadaryo", 4: "s_andijon", 7: "s_buxoro" },
  { 2: "s_toshkent_v" }
];
export const tripOf = m => (SAFAR[Math.floor(m / 12)] || {})[m % 12] || null;
export function monthPlan(m){ const y = Math.floor(m / 12), mo = m % 12; return [...(YEAR[y] && YEAR[y][mo] || []), ...(tripOf(m) ? [tripOf(m)] : []), ...(CYCLE[mo] || [])].filter((k, i, a) => !(y === 0 && mo === 0 && k === "k_yil_boshi")); }
// departments and their matters (two of the marked rooms can be visited in a day)
export const DEPT = {
  gazna: ["t_gazna_navbat", "t_gazna_dekabr", "t_gazna_soxta", "t_gazna_kassa"],
  qarz: ["t_qarz_auksion", "t_qarz_valyuta", "t_qarz_kafolat"],
  budjet: ["t_budjet_smeta", "t_budjet_qoldiq", "t_budjet_kechki", "t_budjet_dastur"],
  soliq: ["t_soliq_prognoz", "t_soliq_imtiyoz", "t_soliq_aksiz"],
  xarid: ["t_xarid_mashina", "t_xarid_bitta", "t_xarid_it"],
  ochiq: ["t_ochiq_bot", "t_ochiq_komissiya"],
  kollegiya: ["t_kol_intizom"]
};
// the first day: every department shows how it works, no problems yet
export const TOUR = [["gazna", "tn_gazna"], ["qarz", "tn_qarz"], ["budjet", "tn_budjet"], ["soliq", "tn_soliq"], ["xarid", "tn_xarid"], ["ochiq", "tn_ochiq"]];
// family evenings at fixed months (the son in the USA, the expensive schools, the money)
export const FAMILY = { 4: "vh_maktab_narx", 7: "vh_aqsh_tolov", 10: "vh_bekzod_tun", 14: "vh_jurnalist", 17: "vh_sevara_chet", 19: "vh_sinfdosh", 22: "vh_villa_xarajat", 28: "vh_bekzod_bitiruv", 41: "vh_mohinur_olimpiada", 53: "vh_jasur_tanlov" };
// fixed department matters in some months (the open budget seasons)
export const DEPT_FIX = { 1: ["ochiq", "t_ochiq_komissiya"], 2: ["ochiq", "t_ochiq_bot"], 7: ["ochiq", "t_ochiq_bot"], 11: ["gazna", "t_gazna_dekabr"] };
export const ROOM_OF = k => Object.keys(DEPT).find(r => DEPT[r].includes(k)) || null;
export const ENDINGS = {
  orinbosar: { t: "Bosh vazir o'rinbosari", d: "Siz Bosh vazir o'rinbosari etib tayinlandingiz. Besh yil budjetni yetkazdingiz: qarz nazoratda, maoshlar vaqtida, raqamlar halol.", c: "#1b8a4c" },
  barqaror: { t: "Ishonchli vazir", d: "Siz lavozimda qoldingiz. Budjet ba'zan qiynaldi, lekin davlat to'lovlari to'xtamadi va xalqaro bozor sizga ishondi.", c: "#0d6b74" },
  xalq: { t: "Xalq vaziri", d: "Odamlar sizni maoshlar va nafaqalar uchun eslaydi. Lekin qarz va taqchillik vorisingizga og'ir meros bo'lib qoldi.", c: "#b37609" },
  inqiroz: { t: "Fiskal inqiroz", d: "G'aznada pul qayta-qayta tugadi, reyting tushdi, qarz qimmatlashdi. Hukumat moliya vazirini almashtirdi.", c: "#a32b2b" },
  istefo: { t: "Iste'fo", d: "Rahbariyat ishonchi tiklanmadi. Moliya vazirligi ishonchsiz yurmaydi.", c: "#b37609" },
  jinoyat: { t: "Jinoyat ishi", d: "Olingan «sovg'alar» tekshiruvda ochildi. Vazirlik kabinetidan tergovchi xonasiga yo'l qisqa ekan.", c: "#5a1a1a" }
};
