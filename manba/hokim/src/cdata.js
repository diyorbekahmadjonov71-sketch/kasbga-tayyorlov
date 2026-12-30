// Chegarachi: 5 yil — data: the five postings, people, rules of passport control, the traveller generator with documents,
// fact cards with sources, endings. Rules are simplified for the game but follow the real procedures named on the cards.
export const Y0 = 2027;
export const OY = ["Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun", "Iyul", "Avgust", "Sentyabr", "Oktyabr", "Noyabr", "Dekabr"];
export const POSTS = ["termiz", "andijon", "dovut", "gisht", "aero"];
export const RANKS = [
  { n: "Leytenant", r: 1, pay: 8.4 }, { n: "Katta leytenant", r: 2, pay: 9.6 }, { n: "Kapitan", r: 3, pay: 11.2 }, { n: "Mayor", r: 4, pay: 13.4 }
];
// family budget by posting, million so'm a month (game estimates): rent, compensation, allowance for a remote post
export const LIVING = {
  termiz: { rent: 0, comp: 0, remote: 1.6, home: "kv", note: "Xizmat uyi: eski kvartira, kommunal to'lovlar sizdan" },
  andijon: { rent: 2.6, comp: 1.4, remote: 0, home: "kv", note: "Ijaradagi kvartira, ijara kompensatsiyasi qisman yopadi" },
  dovut: { rent: 2.2, comp: 0, remote: 2.2, home: "yotoq", note: "Postda yotoqxona; oila Nukusda ijarada" },
  gisht: { rent: 5.6, comp: 2.8, remote: 0, home: "kvr", note: "Toshkent viloyatida ijara qimmat, kompensatsiya yarmini yopadi" },
  aero: { rent: 6.2, comp: 3.1, remote: 0, home: "kvr", note: "Toshkentda ijara, kompensatsiya bor" }
};
const P = o => o;
const OFF = (seed, female, rank, extra = {}) => P({ seed, female, age: "adult", uniform: "#4b5a2c", hat: "furaj", rank, capBand: "#1f6b3a", scarf: null, hair: female ? "#2b1a12" : "#1d1612", ...extra });
const CUS = (seed, female, rank, extra = {}) => P({ seed, female, age: "adult", uniform: "#24344d", hat: "furaj", rank, capBand: "#2d5aa0", scarf: null, hair: female ? "#3a2414" : "#1d1612", ...extra });
export const CHARS = {
  // family
  malika: { n: "Malika", r: "Turmush o'rtog'ingiz, boshlang'ich sinf o'qituvchisi", spec: P({ seed: 61, female: true, age: "adult", shirt: "#2e7d8a", dress: "modern", hair: "#3b2414", scarf: null }) },
  akmal: { n: "Akmal", r: "Turmush o'rtog'ingiz, muhandis", spec: P({ yosh: 36, seed: 62, female: false, age: "adult", shirt: "#3d5a80", hair: "#1d1612", hat: "none" }) },
  sabina: { n: "Sabina", r: "Qizingiz, 4-sinf", spec: P({ seed: 63, female: true, age: "young", h: .78, shirt: "#e2662f", dress: "atlas", pat: 1, hair: "#4a2e1a", scarf: null }) },
  doniyor: { n: "Doniyor", r: "O'g'lingiz, 6 yosh", spec: P({ seed: 64, female: false, age: "child", shirt: "#3f8f6b", hair: "#2b211b", hat: "none" }) },
  ona: { n: "Onangiz", r: "Samarqandda yashaydi", spec: P({ seed: 65, female: true, age: "old", dress: "atlas", shirt: "#5a2a7a", scarf: "#f2efe6" }) },
  jahongir: { n: "Kursdoshingiz", r: "Boshqa postda xizmat qiladi", spec: OFF(66, false, 2, { yuz: "yigit" }) },
  // Termiz, «Ayritom»
  rahimov: { n: "Post boshlig'i", r: "Podpolkovnik", spec: OFF(101, false, 4, { yuz: "biz", moustache: true }) },
  shuhrat: { n: "Ustoz inspektor", r: "Katta praporshchik, 22 yillik tajriba", spec: OFF(102, false, 3, { yuz: "ota", age: "old", hair: "#9a9a9a", moustache: true }) },
  gulnora: { n: "Bojxona inspektori", r: "Davlat bojxona xizmati", spec: CUS(103, true, 2, { yuz: "ayol" }) },
  sardor: { n: "Kinolog", r: "Xizmat iti Bars bilan", spec: OFF(104, false, 1, { yuz: "yigit" }) },
  // Andijon, «Do'stlik»
  yoldoshev: { n: "Smena boshlig'i", r: "Mayor", spec: OFF(201, false, 4, { yuz: "man" }) },
  nilufar: { n: "Hamkasb inspektor", r: "Leytenant", spec: OFF(202, true, 1, { yuz: "qiz" }) },
  rahmon: { n: "Mahalla raisi", r: "Chegaraoldi mahalla", spec: P({ seed: 203, female: false, age: "old", dress: "chopon", hat: "doppi", beard: true }) },
  // Qoraqalpog'iston, «Dovut-ota»
  abdullayev: { n: "Post boshlig'i", r: "Podpolkovnik", spec: OFF(301, false, 4, { yuz: "ota", moustache: true }) },
  ernazar: { n: "Hamkasb inspektor", r: "Katta leytenant", spec: OFF(302, false, 2, { yuz: "man" }) },
  saparbay: { n: "Saparbay aka", r: "Yuk mashinasi haydovchisi", spec: P({ yosh: 44, seed: 303, female: false, age: "adult", shirt: "#5a4a3a", hat: "cap", moustache: true }) },
  // Toshkent viloyati, «G'ishtko'prik»
  saidov: { n: "Post boshlig'i", r: "Polkovnik", spec: OFF(401, false, 4, { yuz: "biz", glasses: true }) },
  kamola: { n: "Axborot tizimlari mas'uli", r: "Kapitan", spec: OFF(402, true, 3, { yuz: "ayol" }) },
  // Toshkent aeroporti
  karimov: { n: "Smena boshlig'i", r: "Podpolkovnik", spec: OFF(501, false, 4, { yuz: "biz" }) },
  zarina: { n: "Yosh inspektor", r: "Leytenant, birinchi yil", spec: OFF(502, true, 1, { yuz: "qiz" }) },
  // travellers in the story scenes
  mursal: { n: "Mursal", r: "Afg'onistonlik talaba qiz", spec: P({ seed: 601, female: true, age: "young", dress: "modern", shirt: "#2a3a6a", scarf: "#1a1a2a" }) },
  abdulvahob: { n: "Hoji Abdulvahob", r: "Mozori Sharifdan kelgan tadbirkor", spec: P({ seed: 602, female: false, age: "old", dress: "chopon", beard: true, hat: "none", bag: "case" }) },
  haydovchi_bmt: { n: "Rustam aka", r: "Gumanitar yuk karvoni haydovchisi", spec: P({ yosh: 41, seed: 603, female: false, age: "adult", shirt: "#2e5a8a", hat: "cap" }) },
  mamarasul: { n: "Mamarasul aka", r: "Yuk mashinasi haydovchisi, Termiz", spec: P({ yosh: 46, seed: 604, female: false, age: "adult", shirt: "#6a5a3a", moustache: true, hat: "doppi" }) },
  qochqin: { n: "Nasir", r: "Afg'onistonlik ota", spec: P({ yosh: 34, seed: 605, female: false, age: "adult", dress: "chopon", beard: true, hat: "none" }) },
  bobo: { n: "Ismoil bobo", r: "Termizlik qariya", spec: P({ yosh: 76, uz: true, seed: 606, female: false, age: "old", dress: "chopon", hat: "doppi", beard: true }) },
  mokki: { n: "Hafiza opa", r: "Chegara savdogari, kuniga to'rt marta o'tadi", spec: P({ seed: 701, female: true, age: "adult", dress: "atlas", shirt: "#8a2a4a", bag: "bag" }) },
  kenje: { n: "Kenje ota", r: "O'shlik qariya, to'yga ketyapti", spec: P({ seed: 702, female: false, age: "old", hat: "cap", beard: true, shirt: "#e8e2d4" }) },
  buvi: { n: "Saodat buvi", r: "Nevarasini O'shga olib ketyapti", spec: P({ seed: 703, female: true, age: "old", dress: "atlas", shirt: "#3a5a7a", scarf: "#f2efe6" }) },
  nevara: { n: "Jamshid", r: "Saodat buvining nevarasi, 9 yosh", spec: P({ seed: 704, female: false, age: "child", shirt: "#c0392b", hat: "none" }) },
  qirgiz_ofitser: { n: "Qirg'iz chegarachisi", r: "Qo'shni davlat chegara xizmati", spec: OFF(705, false, 2, { uniform: "#5a6a3a" }) },
  kuyov_dost: { n: "Sherzod", r: "To'y karvonidagi yigit", spec: P({ yosh: 25, seed: 706, female: false, age: "young", shirt: "#f2efe6", hat: "doppi" }) },
  migrant_ota: { n: "Olimjon", r: "Rossiyaga ishga ketayotgan migrant", spec: P({ yosh: 42, seed: 801, female: false, age: "adult", shirt: "#4a5a6a", hat: "cap", bag: "bag" }) },
  agent_ayol: { n: "Dilorom", r: "«Ish topib beruvchi» ayol", spec: P({ seed: 802, female: true, age: "adult", dress: "modern", shirt: "#7a2a5a", scarf: null, glasses: true }) },
  qiz_yosh: { n: "Gulasal", r: "19 yoshli qiz, «ishga» ketyapti", spec: P({ seed: 803, female: true, age: "young", dress: "modern", shirt: "#c98aa0", scarf: null, bag: "case" }) },
  dori_haydovchi: { n: "Farrux", r: "Furgon haydovchisi", spec: P({ yosh: 38, seed: 804, female: false, age: "adult", shirt: "#3a4a3a", hat: "cap" }) },
  qozoq_ofitser: { n: "Qozoq chegarachisi", r: "Qo'shni davlat chegara xizmati, kapitan", spec: OFF(805, false, 3, { uniform: "#3a4a5a" }) },
  botir_toga: { n: "Botir tog'a", r: "Qarindoshingiz, tadbirkor", spec: P({ seed: 901, female: false, age: "adult", suit: true, tie: "#5a1d2b", moustache: true }) },
  bloger: { n: "Sanjar", r: "Bloger, telefon bilan suratga olyapti", spec: P({ yosh: 27, seed: 902, female: false, age: "young", dress: "modern", shirt: "#1a1a1a", hat: "cap" }) },
  pul_yigit: { n: "Rinat", r: "Yo'lovchi, piyoda o'tyapti", spec: P({ yosh: 30, seed: 903, female: false, age: "adult", shirt: "#5a3a2a", hat: "none" }) },
  vip_ogil: { n: "Temur", r: "Yuqori lavozimli amaldorning o'g'li", spec: P({ yosh: 24, seed: 1001, female: false, age: "young", suit: true, tie: "#1a1a1a", glasses: true, bag: "case" }) },
  britan: { n: "«Jon Smit»", r: "Londonga uchayotgan yo'lovchi", spec: P({ yosh: 33, seed: 1002, female: false, age: "adult", shirt: "#2a2a3a", beard: true, hat: "none", bag: "case" }) },
  deport: { n: "Sardorbek", r: "Rossiyadan deportatsiya qilingan yigit", spec: P({ yosh: 26, seed: 1003, female: false, age: "young", shirt: "#3a3a3a", hat: "none" }) },
  ichki: { n: "Ichki xavfsizlik inspektori", r: "Xizmat tekshiruvi", spec: P({ seed: 1004, female: false, age: "adult", suit: true, tie: "#1d3a6b" }) }
};
export const STAFF = new Set(["rahimov", "shuhrat", "gulnora", "sardor", "yoldoshev", "nilufar", "abdullayev", "ernazar", "saidov", "kamola", "karimov", "zarina", "jahongir", "qirgiz_ofitser", "qozoq_ofitser", "ichki"]);
export const BOSS = { termiz: "rahimov", andijon: "yoldoshev", dovut: "abdullayev", gisht: "saidov", aero: "karimov" };
export const KIND = { kirish: "Boshlanish", tanishuv: "Tanishuv", razvod: "Smena oldidan", kabina: "Kabinada", xona: "Boshliq xonasida", tekshiruv: "Qo'shimcha tekshiruv", uy: "Uyda", qongiroq: "Telefon", kochish: "Yangi xizmat joyi", attestatsiya: "Attestatsiya", yangilik: "Yangilik", yakun: "Yakun" };
export const STAGE = { kirish: "x", tanishuv: "k", razvod: "x", xona: "x", attestatsiya: "x", kabina: "k", tekshiruv: "t", uy: "h", qongiroq: "h", kochish: "h", yakun: "x" };
// story scenes by posting and month of the year (0 = January); arrival and the yearly attestation are added by the game
export const PLAN = {
  termiz: { 0: ["cg_kirish", "cg_tanishuv"], 1: ["ct_gumanitar"], 3: ["ct_talaba"], 5: ["ct_jazirama"], 7: ["ct_kinolog"], 8: ["ct_choypuli"], 10: ["ct_qochqin"], 11: ["cg_attest"] },
  andijon: { 0: ["cg_kochish_andijon"], 1: ["ca_mokki"], 3: ["ca_toy"], 5: ["ca_buvi"], 6: ["ca_qoshni"], 8: ["ca_kuyov"], 10: ["ca_navbat"], 11: ["cg_attest"] },
  dovut: { 0: ["cg_kochish_dovut"], 1: ["cd_boron"], 3: ["cd_migrant"], 5: ["cd_qizlar"], 6: ["cd_yolgiz"], 8: ["cd_dori"], 10: ["cd_hamkor"], 11: ["cg_attest"] },
  gisht: { 0: ["cg_kochish_gisht"], 1: ["cgk_yangi"], 3: ["cgk_pul"], 5: ["cgk_tanish"], 7: ["cgk_bloger"], 9: ["cgk_ichki"], 11: ["cg_attest"] },
  aero: { 0: ["cg_kochish_aero"], 1: ["cx_egate"], 3: ["cx_london"], 5: ["cx_dubay"], 7: ["cx_vip"], 9: ["cx_deport"], 11: ["cx_yakun"] }
};
// family evenings by absolute month
export const FAMILY = { 0: "ch_birinchi_kech", 2: "ch_birinchi_oylik", 6: "ch_issiq_uy", 9: "ch_maktab", 15: "ch_ish_yoq", 20: "ch_bayram_smena", 26: "ch_video", 30: "ch_ona_kasal", 39: "ch_ijara", 44: "ch_sabina", 50: "ch_kelajak", 56: "ch_uy_navbat" };
export const CARDS = {
  chegara_nazorati: { t: "Pasport nazoratini kim qiladi", x: "O'tkazish punktlarida chegara (pasport) nazoratini DXX Chegara qo'shinlarining chegara nazorati bo'linmalari amalga oshiradi. Bojxona, sanitariya-karantin va boshqa nazorat turlari alohida idoralarniki.", src: ["gov.uz: Davlat chegarasini kesib o'tish tartibi", "https://gov.uz/oz/advice/75/document/1622"] },
  ayritom: { t: "«Ayritom» posti", x: "O'zbekiston bilan Afg'oniston o'rtasidagi yagona o'tkazish punkti. Qayta qurilgach, soatiga 200 tagacha avtotransport va kuniga 2 ming nafargacha yo'lovchini o'tkazishi mumkin.", src: ["president.uz, 2021", "https://president.uz/oz/lists/view/4392"] },
  hayraton: { t: "Termiz–Hayraton ko'prigi", x: "2021-yildan cheklangan fuqarolar harakati 2025-yil dekabrda qayta tiklandi. Viza talabi saqlanib qoldi. Ayritomdan Mozori Sharifgacha atigi 75 km.", src: ["Kun.uz, 2025-12-02", "https://kun.uz/en/news/2025/12/02/uzbekistan-and-afghanistan-reopen-termez-hairaton-border-for-citizens"] },
  termiz_savdo: { t: "Termiz xalqaro savdo markazi", x: "Chegarada joylashgan erkin savdo zonasi: 36 gektar, qiymati 70 mln dollar. 2024-yil avgustda ochilgan.", src: ["Daryo", "https://daryo.uz/P6uCx0Kb"] },
  dostlik_oqim: { t: "«Do'stlik» posti", x: "O'zbekiston–Qirg'iziston chegarasidagi bu postdan ayrim kunlari sutkasiga 20 minggacha fuqaro o'tadi.", src: ["Kun.uz", "https://kun.uz/74188367"] },
  qirgiz_30: { t: "30 ta o'tkazish punkti", x: "2026-yil iyulida O'zbekiston va Qirg'iziston o'tkazish punktlari sonini 15 tadan 30 taga yetkazishga kelishdi.", src: ["Daryo, 2026-07-30", "https://daryo.uz/2026/07/30/ozbek-qirgiz-chegara-punktlari-soni-30-taga-yetkaziladi/"] },
  yuk_oqimi: { t: "Qozog'iston chegarasidagi yuk oqimi", x: "2021-yilda ikki davlat postlari orqali sutkasiga 1165 ta yuk mashinasi o'tgan bo'lsa, 2026-yil noyabriga kelib 3130 taga yetdi.", src: ["Spot, 2026-11-20", "https://www.spot.uz/oz/2026/11/20/uzb-kz-border/"] },
  gisht_ochildi: { t: "«G'ishtko'prik» qayta ochildi", x: "2025-yil fevralda ta'mirga yopilgan post 2026-yil 25-noyabrda yangilangan holda ochildi.", src: ["Daryo, 2026-11-25", "https://daryo.uz/2026/11/25/ozbekiston-va-qozogiston-chegarasidagi-gishtkoprik-va-jibek-joli-bojxona-postlari-ochildi/"] },
  xavf_yolak: { t: "Yashil va qizil yo'lak", x: "2025-yil sentyabrdan «G'ishtko'prik», «Zangiota» va «Dovut-ota»da avtotransport uchun xavflarni boshqarishga asoslangan ikki yo'lakli nazorat sinovdan o'tkaziladi.", src: ["Daryo", "https://daryo.uz/gfmIpyIo"] },
  egate: { t: "E-Gate", x: "Toshkent aeroportining uchib kelish zalida O'zbekiston fuqarolari uchun 8 ta elektron yo'lak ochildi; jami 20 ta. Tekshiruv 15–20 soniya davom etadi.", src: ["Spot, 2025-11-12", "https://www.spot.uz/oz/2025/11/12/e-gate/"] },
  mib_cheklov: { t: "Qarzdorning chiqishi cheklanadi", x: "Sud hujjatini uzrsiz bajarmagan qarzdorning chet elga chiqishi vaqtincha cheklanishi mumkin; bu haqda chegara qo'shinlariga xabar beriladi.", src: ["Kun.uz, Oliy sud izohi", "https://kun.uz/news/2022/10/11/mib-ijrochilari-alimentdan-qarzi-yoqlarga-ham-chetga-chiqishga-cheklov-qoygan-holatlar-bor-oliy-sud"] },
  aliment_polis: { t: "Aliment sug'urtasi", x: "Aliment to'lovchi fuqarolik javobgarligini sug'urta qilsa, chet davlatga uch oygacha borib kelishi mumkin. Polis axborot tizimidan avtomatik aniqlanadi.", src: ["advice.uz, 2025-11-27", "https://advice.uz/oz/news/2664"] },
  bola_rozilik: { t: "Voyaga yetmaganning chiqishi", x: "Bola ota yoki onasi bilan bo'lmasa, hamrohning notarial majburiyati kerak. Rozilikni E-notarius orqali dunyoning istalgan joyidan rasmiylashtirish mumkin.", src: ["gov.uz", "https://gov.uz/oz/advice/61/document/1731"] },
  valyuta: { t: "Naqd valyuta", x: "Jismoniy shaxslar 100 mln so'm ekvivalentigacha naqd valyutani olib chiqishi mumkin. 10 ming dollargacha limit bo'yicha qonun loyihasi ishlab chiqilmoqda.", src: ["advice.uz, 2026-09-03", "https://advice.uz/oz/news/3579"] },
  odam_savdosi: { t: "Odam savdosi", x: "Jinoyat kodeksi 135-moddasi. 2026-yilda Toshkent aeroportida qizlarni Dubay va Turkiyaga aldab jo'natmoqchi bo'lganlar bir necha marta ushlandi.", src: ["IIV, 2026-06-14", "https://gov.uz/oz/iiv/news/view/178199"] },
  soxta_britan: { t: "Soxta Britaniya pasportlari", x: "2022-yilda Toshkent–London reysiga chiqmoqchi bo'lgan 8 yo'lovchi soxta Britaniya pasportlari bilan ushlandi. Ular Afg'oniston fuqarolari ekan.", src: ["Kun.uz, 2022-08-16", "https://kun.uz/en/news/2022/08/16/citizens-of-afghanistan-with-fake-british-passports-detained-at-tashkent-airport"] },
  dori_kontrabanda: { t: "Dori kontrabandasi", x: "2026-yil mayda chegaradagi postlardan birida yuk mashinasidan oziq-ovqat yashiklari ostiga yashirilgan 95 mingdan ortiq dori va tibbiy buyum topildi.", src: ["Kun.uz, 2026-05-22", "https://kun.uz/en/news/2026/05/22/border-guards-seize-illegal-medicine-shipment-from-kazakhstan-worth-over-uzs-13-billion-55e4fd"] },
  qoshni_korrupsiya: { t: "Qo'shni postdagi korrupsiya", x: "2026-yil iyulda Qirg'iziston xavfsizlik xizmati o'zbek chegarasidagi ikki punktda o'nlab chegara xodimini korrupsiyada gumon qilib ushladi.", src: ["Kun.uz, 2026-07-06", "https://kun.uz/news/2026/07/06/qirgiz-ozbek-chegarasida-korrupsiyaga-qarshi-maxsus-operatsiyada-onlab-xodimlar-ushlandi-3ee289"] }
};
export const ENDINGS = {
  smena: { t: "Smena boshlig'i", c: "#1f6b3a", d: "Besh yillik xizmat besh xil chegarada o'tdi. Halol va aniq ishlaganingiz uchun mayor unvoni va aeroportda smena boshlig'i lavozimi berildi." },
  ustoz: { t: "Ustoz-inspektor", c: "#1f5f8b", d: "Siz yosh inspektorlarga dars beradigan o'quv markaziga taklif qilindingiz. Yillar davomida yig'ilgan tajriba endi boshqalarga o'tadi." },
  oddiy: { t: "Xizmat davom etadi", c: "#6b6b6b", d: "Besh yil o'tdi. Xatolar ham, yutuqlar ham bo'ldi. Siz xizmatni davom ettirasiz, lekin tez ko'tarilish bo'lmadi." },
  oila: { t: "Oila uchun iste'fo", c: "#b37609", d: "Har yili yangi shahar, yangi maktab, yangi ijara. Oila charchadi va siz xizmatdan ketishga qaror qildingiz." },
  boshatildi: { t: "Xizmatdan bo'shatildi", c: "#a32b22", d: "Takroriy xatolar va intizomiy jazolar ortidan attestatsiya komissiyasi sizni xizmatga nomuvofiq deb topdi." },
  qamoq: { t: "Jinoyat ishi", c: "#7a1d24", d: "Ichki xavfsizlik tekshiruvi olingan pullarni aniqladi. Xizmatdan bo'shatildingiz va jinoyat ishi qo'zg'atildi." }
};

// ---------------- passport control: rules and travellers ----------------
// countries the game uses: who needs a visa to enter (simplified)
export const COUNTRIES = {
  UZ: { n: "O'zbekiston", own: true }, AF: { n: "Afg'oniston", visa: "viza" }, KG: { n: "Qirg'iziston" }, KZ: { n: "Qozog'iston" }, TJ: { n: "Tojikiston" },
  RU: { n: "Rossiya" }, TR: { n: "Turkiya" }, GB: { n: "Buyuk Britaniya" }, IN: { n: "Hindiston", visa: "e-viza" }, PK: { n: "Pokiston", visa: "e-viza" },
  IR: { n: "Eron", visa: "e-viza" }, CN: { n: "Xitoy" }, KR: { n: "Koreya Respublikasi" }, JP: { n: "Yaponiya" }, DE: { n: "Germaniya" }
};
const ISO3 = { UZ: "UZB", AF: "AFG", KG: "KGZ", KZ: "KAZ", TJ: "TJK", RU: "RUS", TR: "TUR", GB: "GBR", IN: "IND", PK: "PAK", IR: "IRN", CN: "CHN", KR: "KOR", JP: "JPN", DE: "D<<" };
export function rulesText(lane, site){
  const r = [
    "Pasportning amal qilish muddati o'tmagan bo'lishi kerak.",
    "Rasmdagi yuz yo'lovchiga, ma'lumotlar sahifasi pastdagi MRZ qatoriga mos kelishi kerak. Mos kelmasa — soxta hujjat: navbatchini chaqiring.",
    "Bazada «qidiruvda» chiqsa — navbatchini chaqiring.",
    lane === "kirish" ? "O'zbekiston fuqarosi o'z mamlakatiga hamisha kiritiladi." : "Chiqishda bazada «chiqish cheklangan» (MIB, tergov) bo'lsa — rad eting. Istisno: aliment sug'urta polisi bo'lsa, 3 oygacha safarga ruxsat.",
    lane === "kirish" ? "Chet el fuqarosi: vizasiz davlat yoki amaldagi viza/e-viza. Bazada «kirish taqiqlangan» bo'lsa — rad eting." : "Voyaga yetmagan bola ota yoki onasi bilan bo'lmasa: ota-ona roziligi va hamrohning notarial majburiyati kerak. 15–18 yosh yolg'iz: notarial rozilik.",
    lane === "kirish" ? "Viza talab qilinadi: Afg'oniston (viza), Hindiston, Pokiston va Eron (e-viza). Qolganlari (MDH, Turkiya, Xitoy, Koreya, Yaponiya, Yevropa) vizasiz kiradi." : "Chet el fuqarosi chiqishda vaqtincha ro'yxat muddati o'tib ketgan bo'lsa — qo'shimcha tekshiruvga (migratsiya).",
    "Odam savdosi belgilari (bir tomonlama chipta, «tanish topib bergan ish», hujjatlari boshqa odamda, manzilni bilmaydi) — qo'shimcha suhbatga.",
    "Katta naqd pul yoki tovar haqida gap bo'lsa — bojxonaga (qo'shimcha tekshiruv)."
  ];
  return r;
}
const NAMES = {
  UZ: { m: ["Aziz", "Bekzod", "Dilshod", "Jasur", "Otabek", "Sardor", "Ulug'bek", "Shoxrux", "Ravshan", "Bahrom", "Mansur", "Nodir", "Javlon", "Sanjar", "Behruz", "Abror", "Farrux", "Jamshid"], f: ["Dilnoza", "Madina", "Nigora", "Shahnoza", "Gulnoza", "Zarina", "Feruza", "Sevara", "Mohira", "Durdona", "Munisa", "Laylo", "Gulchehra", "Mehribon"], s: ["Toshmatov", "Yusupov", "Ergashev", "Nazarov", "Qodirov", "Xolmatov", "Jo'rayev", "Usmonov", "Hasanov", "Tursunov", "Sobirov", "Ismoilov", "Ne'matov", "Boboyev", "Qurbonov"] },
  AF: { m: ["Ahmad", "Muhammad Nabi", "Abdulloh", "Faridun", "Sohrob", "Javid", "Nasim", "Rahim"], f: ["Zarg'una", "Mursal", "Parvona", "Lailo", "Shabnam", "Freshta"], s: ["Karimi", "Noori", "Hakimi", "Rahmani", "Sultoni", "Amiri", "Haidari", "Sadiqi"] },
  KG: { m: ["Aybek", "Nurlan", "Ulan", "Azamat", "Emil", "Bektur"], f: ["Aynura", "Gulnara", "Aygul", "Cholpon", "Begimay"], s: ["Toktogulov", "Asanov", "Mamatov", "Isaqov", "Osmonov", "Turdubayev"] },
  KZ: { m: ["Daniyar", "Askar", "Marat", "Arman", "Timur", "Bauyrjan"], f: ["Aigerim", "Dana", "Saule", "Madina", "Aruzhan"], s: ["Nurlanov", "Omarov", "Sarsenov", "Bekov", "Tulegenov", "Akhmetov", "Seytkali"] },
  TJ: { m: ["Firuz", "Siyovush", "Daler", "Umed"], f: ["Parvina", "Nilufar", "Mehrangez"], s: ["Nazarov", "Sharipov", "Kholov", "Davlatov"] },
  RU: { m: ["Aleksey", "Nikita", "Kirill", "Artyom", "Ilya"], f: ["Yelena", "Anna", "Olga", "Mariya"], s: ["Smirnov", "Kuznetsov", "Sokolov", "Volkov", "Belov"] },
  TR: { m: ["Mehmet", "Emre", "Burak", "Can", "Oguz"], f: ["Ayshe", "Elif", "Zeynep"], s: ["Yilmaz", "Kaya", "Demir", "Celik", "Sahin", "Aydin"] },
  GB: { m: ["Oliver", "Harry", "Daniel", "Thomas"], f: ["Emily", "Sophie", "Charlotte"], s: ["Taylor", "Wilson", "Evans", "Clarke", "Hughes"] },
  IN: { m: ["Rahul", "Arjun", "Vikram", "Rohan", "Karan"], f: ["Priya", "Ananya", "Sneha", "Pooja"], s: ["Sharma", "Patel", "Singh", "Gupta", "Reddy", "Nair"] },
  PK: { m: ["Bilal", "Usman", "Hamza", "Faisal"], f: ["Ayesha", "Sana", "Hira"], s: ["Qureshi", "Malik", "Siddiqui", "Raza"] },
  IR: { m: ["Reza", "Hossein", "Mehdi", "Amir"], f: ["Maryam", "Zahra", "Niloufar"], s: ["Ahmadi", "Rezaei", "Moradi", "Jafari"] },
  CN: { m: ["Wei", "Hao", "Jun", "Lei", "Yong"], f: ["Na", "Jing", "Yan", "Mei"], s: ["Liu", "Chen", "Zhao", "Huang", "Zhou"] },
  KR: { m: ["Minjun", "Jihoon", "Seojun", "Hyunwoo"], f: ["Jiwoo", "Seoyeon", "Minji", "Yuna"], s: ["Kim", "Park", "Choi", "Jung", "Kang"] },
  JP: { m: ["Haruto", "Kenji", "Takumi", "Ren"], f: ["Yui", "Aoi", "Sakura", "Hina"], s: ["Sato", "Suzuki", "Takahashi", "Watanabe", "Ito"] },
  DE: { m: ["Lukas", "Jonas", "Felix", "Tobias"], f: ["Anna", "Lena", "Katrin", "Julia"], s: ["Mueller", "Weber", "Fischer", "Becker", "Wagner"] }
};
// which citizenships pass where, and with which kinds of trouble
export const MIX = {
  termiz: { kirish: [["UZ", .42], ["AF", .36], ["PK", .06], ["KZ", .06], ["TR", .05], ["GB", .03], ["RU", .02]], chiqish: [["UZ", .6], ["AF", .28], ["KZ", .05], ["PK", .05], ["TR", .02]], issues: { expired: .08, forged: .09, wanted: .05, novisa: .1, ban: .05, mib: .08, minor: .03, overstay: .07, traffick: .03, cash: .07 } },
  andijon: { kirish: [["UZ", .5], ["KG", .38], ["TJ", .04], ["KZ", .04], ["RU", .04]], chiqish: [["UZ", .62], ["KG", .3], ["TJ", .04], ["RU", .04]], issues: { expired: .1, forged: .04, wanted: .06, ban: .04, mib: .1, minor: .1, overstay: .06, traffick: .03, cash: .05 } },
  dovut: { kirish: [["UZ", .55], ["KZ", .3], ["RU", .1], ["TR", .05]], chiqish: [["UZ", .72], ["KZ", .2], ["RU", .05], ["TR", .03]], issues: { expired: .07, forged: .05, wanted: .06, ban: .05, mib: .14, minor: .03, overstay: .05, traffick: .08, cash: .05 } },
  gisht: { kirish: [["UZ", .45], ["KZ", .3], ["RU", .1], ["TJ", .05], ["KG", .05], ["CN", .05]], chiqish: [["UZ", .65], ["KZ", .25], ["RU", .05], ["CN", .05]], issues: { expired: .08, forged: .06, wanted: .05, ban: .06, mib: .1, minor: .06, overstay: .06, traffick: .04, cash: .1 } },
  aero: { kirish: [["UZ", .38], ["TR", .1], ["IN", .1], ["RU", .08], ["CN", .08], ["KR", .07], ["GB", .06], ["DE", .05], ["IR", .03], ["JP", .03], ["PK", .02]], chiqish: [["UZ", .62], ["TR", .07], ["IN", .06], ["GB", .05], ["RU", .05], ["CN", .05], ["KR", .05], ["DE", .03], ["JP", .02], ["IR", .02]], issues: { expired: .06, forged: .1, wanted: .05, novisa: .06, ban: .05, mib: .1, minor: .07, overstay: .06, traffick: .08, cash: .05 } }
};
// why people cross: [lane k=entry c=exit, who (UZ, F = any foreigner, or a citizenship), sites (* = any), purpose, where they will stay, when they come back, {age: y/a/o bands, v: visa type}]
// each traveller gets one that fits their citizenship, lane, post and age, so the answers stay consistent
export const REASONS = [
  // foreigners coming in, wherever their citizenship crosses
  ["k", "F", "*", "Turizm. Samarqand, Buxoro va Xivani ko'rmoqchiman.", "Samarqanddagi mehmonxonada, bron qilinganini ko'rsataman.", "10 kundan keyin, qaytish chiptam bor.", { v: "Turistik viza" }],
  ["k", "F", "*", "Ziyorat: Imom Buxoriy majmuasiga va Buxorodagi qadamjolarga.", "Ziyoratchilar guruhi bilan mehmonxonada.", "Bir haftadan keyin, guruh bilan qaytamiz.", { age: "ao", v: "Ziyorat vizasi" }],
  ["k", "F", "*", "Do'stimning to'yiga taklif qilinganman.", "Do'stimning uyida, Toshkentda.", "To'ydan keyin, bir haftada.", {}],
  ["k", "F", "aero,gisht,andijon", "Davolanish: Toshkentdagi klinikada operatsiyam bor, yo'llanma bilan.", "Klinika yonidagi ijara uyda, qizim men bilan.", "Davolanish tugagach, taxminan uch haftada.", { age: "ao", v: "Tibbiy viza" }],
  ["k", "F", "aero,gisht", "Ish safari: hamkor korxona bilan shartnoma imzolaymiz.", "Toshkentdagi mehmonxonada.", "Uch kundan keyin.", { age: "a", v: "Ishbilarmonlik vizasi" }],
  ["k", "F", "aero", "Xalqaro konferensiyada ma'ruza qilaman.", "Konferensiya bo'ladigan mehmonxonada.", "Konferensiya tugagach, to'rt kundan keyin.", { age: "ao", v: "Ishbilarmonlik vizasi" }],
  ["k", "F", "aero,gisht", "Ko'rgazmada stendimiz bor: qishloq xo'jaligi texnikasi.", "Ko'rgazma markazi yonidagi mehmonxonada.", "Bir haftadan keyin.", { age: "a", v: "Ishbilarmonlik vizasi" }],
  ["k", "F", "aero,gisht,andijon", "Futbol klubimiz bilan o'rtoqlik o'yiniga keldik.", "Jamoa bilan sport bazasida.", "O'yindan keyin, uch kunda.", { age: "y" }],
  ["k", "F", "aero", "Xalqaro shaxmat turnirida qatnashaman.", "Turnir mehmonxonasida.", "Turnir tugagach, 9 kundan keyin.", {}],
  ["k", "F", "aero", "Universitetning ikki haftalik yozgi maktabiga keldim.", "Talabalar yotoqxonasida.", "Ikki haftadan keyin.", { age: "y", v: "O'quv vizasi" }],
  ["k", "F", "aero", "Ipak yo'li haqida hujjatli film suratga olamiz, kamera uskunasi bor.", "Har shaharda mehmonxonada, ro'yxati shu yerda.", "Uch haftadan keyin.", { age: "ya" }],
  ["k", "F", "aero,gisht", "Velosipedda Ipak yo'li bo'ylab sayohat qilyapman.", "Yo'l bo'yidagi mehmon uylarda.", "Uch haftada Tojikiston tomonga chiqaman.", { age: "ya" }],
  ["k", "F", "gisht,aero", "Chimyonga chang'i uchgani keldik, oila bilan.", "Chimyondagi dam olish maskanida.", "Besh kundan keyin.", { age: "ya" }],
  ["k", "F", "andijon,gisht,dovut", "Qarindoshlarimni ko'rgani, xolam shu yerda yashaydi.", "Xolamning uyida.", "Ikki haftadan keyin.", {}],
  ["k", "F", "andijon,gisht,dovut", "Ta'ziyaga: amakim vafot etdi.", "Amakimning xonadonida.", "Uch kundan keyin.", { age: "ao" }],
  ["k", "F", "aero", "Ansamblimiz bilan gastrol: Toshkent va Samarqandda konsert.", "Guruh bilan mehmonxonada.", "Oxirgi konsertdan keyin, olti kunda.", { age: "ya" }],
  ["k", "F", "aero", "Sayohat blogini yuritaman, video olgani keldim.", "Buxoroda mehmon uyda.", "Ikki haftadan keyin.", { age: "y" }],
  ["k", "F", "aero,gisht", "Investorman: qurilish materiallari zavodi uchun yer ko'rgani.", "Toshkentdagi mehmonxonada.", "Besh kundan keyin.", { age: "ao", v: "Ishbilarmonlik vizasi" }],
  ["k", "F", "aero,gisht", "Quyosh elektr stansiyasi qurilishida muhandisman.", "Qurilish maydonchasidagi yotoqxonada.", "Bir oydan keyin almashinamiz.", { age: "a", v: "Ishbilarmonlik vizasi" }],
  ["k", "F", "aero", "Hamshiralar uchun malaka oshirish kursida trenerman.", "Tibbiyot markazi mehmonxonasida.", "Ikki haftadan keyin.", { age: "a" }],
  ["k", "F", "aero", "Turizm: Toshkent metrosi va Chorsu bozorini ko'rmoqchiman.", "Hostelda, Chorsu yonida.", "Bir haftadan keyin.", { age: "y" }],
  ["k", "F", "aero", "Buxorodagi ipak va ziravorlar festivaliga.", "Buxorodagi mehmon uyda.", "Festivaldan keyin, besh kunda.", {}],
  ["k", "F", "aero", "Xivaga, Ichan qal'ani ko'rgani.", "Ichan qal'adagi mehmon uyda.", "Bir haftadan keyin.", {}],
  ["k", "F", "aero", "Zomin tog'larida piyoda sayohat.", "Zomindagi oilaviy mehmon uyda.", "10 kundan keyin.", { age: "ya" }],
  ["k", "F", "aero", "Universitet bilan qo'shma ilmiy tadqiqot.", "Universitet mehmonxonasida.", "Ikki haftadan keyin.", { age: "ao" }],
  // citizenship by citizenship
  ["k", "AF", "termiz", "Termiz xalqaro savdo markaziga quritilgan meva va mayiz olib keldim.", "Savdo markazi hududidagi mehmonxonada.", "Mollarni sotsam, uch kunda qaytaman.", { age: "ao", v: "Ishbilarmonlik vizasi" }],
  ["k", "AF", "termiz", "Davolanish: Termizdagi viloyat shifoxonasiga yo'llanmam bor.", "Shifoxona yonida, tanishlarimnikida.", "Davolanish tugagach, ikki haftada.", { age: "ao", v: "Tibbiy viza" }],
  ["k", "AF", "termiz", "Termizdagi afg'on fuqarolari ta'lim markazida o'qiyman, ta'tildan qaytdim.", "Ta'lim markazi yotoqxonasida.", "Semestr oxirida, yozda.", { age: "y", v: "O'quv vizasi" }],
  ["k", "AF", "termiz", "Sement va armatura sotib olaman, qurilishimiz bor.", "Termizdagi mehmonxonada.", "Shartnoma bo'lsa, bir haftada.", { age: "a", v: "Ishbilarmonlik vizasi" }],
  ["k", "AF", "termiz", "Anor va uzum yuklangan mashinani bojxona terminaliga olib keldim.", "Terminal hududida, mashinamda.", "Yukni topshirgach, ertaga.", { age: "a", v: "Ishbilarmonlik vizasi" }],
  ["k", "AF", "termiz", "Qizimning to'yiga sep olgani, Termiz bozoriga.", "Termizdagi tanishlarimnikida.", "Besh kundan keyin.", { age: "ao", v: "Turistik viza" }],
  ["k", "AF", "termiz", "Ziyorat: Hakim at-Termiziy maqbarasiga.", "Ziyoratgoh yonidagi mehmonxonada.", "Uch kundan keyin.", { age: "o", v: "Ziyorat vizasi" }],
  ["k", "AF", "termiz", "Termizdagi logistika markazida yuk ekspeditoriman.", "Markaz yotoqxonasida.", "Bir oydan keyin.", { age: "a", v: "Ishbilarmonlik vizasi" }],
  ["k", "AF", "termiz", "Toshkentdagi universitetga magistraturaga hujjat topshiraman.", "Toshkentda tanishimnikida.", "Imtihondan keyin, ikki haftada.", { age: "y", v: "O'quv vizasi" }],
  ["k", "AF", "termiz", "O'g'limni Termizdagi bolalar shifoxonasiga ko'rsatgani.", "Shifoxona yonidagi ijara xonada.", "Shifokor nima desa, bir haftacha.", { age: "a", v: "Tibbiy viza" }],
  ["k", "PK", "termiz", "Trans-Afg'on yo'li bilan Pokistondan mato va dori olib keldim.", "Termizdagi bojxona terminalida.", "Yukni topshirib, ikki kunda qaytaman.", { age: "a", v: "Ishbilarmonlik vizasi" }],
  ["k", "PK", "termiz,aero", "Paxta ipi sotib olish bo'yicha muzokara.", "Toshkentdagi mehmonxonada.", "Bir haftadan keyin.", { age: "ao", v: "Ishbilarmonlik vizasi" }],
  ["k", "PK", "aero", "Samarqanddagi tibbiyot universitetida o'qiyman.", "Universitet yotoqxonasida.", "Yozgi ta'tilda.", { age: "y", v: "O'quv vizasi" }],
  ["k", "IN", "aero", "Samarqanddagi tibbiyot universitetida 3-kursda o'qiyman, ta'tildan qaytdim.", "Talabalar yotoqxonasida.", "Yozgi ta'tilda uyga boraman.", { age: "y", v: "O'quv vizasi" }],
  ["k", "IN", "aero", "Kino suratga olish guruhidaman: Samarqandda qo'shiq sahnalari.", "Samarqanddagi mehmonxonada.", "Ikki haftadan keyin.", { age: "ya", v: "Ishbilarmonlik vizasi" }],
  ["k", "IN", "aero", "Farmatsevtika kompaniyasidanman, dori zavodi bo'yicha muzokara.", "Toshkentdagi mehmonxonada.", "To'rt kundan keyin.", { age: "ao", v: "Ishbilarmonlik vizasi" }],
  ["k", "IN", "aero", "Oilam bilan Samarqand va Buxoroga sayohat.", "Mehmonxonada, bron bor.", "Bir haftadan keyin.", { v: "Turistik viza" }],
  ["k", "IR", "aero", "Buxoroga: savdo va ziyorat.", "Buxorodagi mehmonxonada.", "Bir haftadan keyin.", { age: "ao", v: "Turistik viza" }],
  ["k", "IR", "aero", "Toshkentdagi qurilish kompaniyasiga kafel sotish bo'yicha.", "Mehmonxonada.", "Uch kundan keyin.", { age: "a", v: "Ishbilarmonlik vizasi" }],
  ["k", "CN", "aero,gisht", "Jizzaxdagi avtomobil zavodida muhandisman.", "Zavod yonidagi turar joyda.", "Bir oydan keyin almashamiz.", { age: "a" }],
  ["k", "CN", "gisht", "Yuk mashinasida Xitoydan uskunalar olib keldim.", "Mashinamda, terminalda.", "Yukni topshirgach, ertaga.", { age: "a" }],
  ["k", "CN", "aero", "Turistman, Registonni ko'rgani keldim.", "Samarqanddagi mehmonxonada.", "Bir haftadan keyin.", {}],
  ["k", "CN", "aero", "Toshkentda telefon do'konlari tarmog'ini ochmoqchimiz.", "Mehmonxonada.", "Besh kundan keyin.", { age: "a" }],
  ["k", "KR", "aero", "Samarqanddagi universitetda koreys tilini o'qitaman.", "Universitet bergan kvartirada.", "Semestr oxirida.", { age: "ya" }],
  ["k", "KR", "aero", "To'qimachilik korxonasiga investitsiya bo'yicha uchrashuvlar.", "Toshkentdagi mehmonxonada.", "To'rt kundan keyin.", { age: "ao" }],
  ["k", "KR", "aero", "Bobom Toshkentda tug'ilgan, oilamizning eski uyini ko'rgani keldim.", "Mehmonxonada.", "Bir haftadan keyin.", {}],
  ["k", "JP", "aero", "Termizdagi qadimiy buddaviylik yodgorliklarida arxeologik qazishmalar.", "Termizdagi ekspeditsiya uyida.", "Mavsum tugagach, bir oyda.", { age: "ao" }],
  ["k", "JP", "aero", "Samarqand va Xivaga sayohat.", "Mehmonxonalarda.", "10 kundan keyin.", {}],
  ["k", "DE", "aero", "Velosayohat: Toshkentdan Pomir tomonga.", "Chodirda va mehmon uylarda.", "Uch haftada Tojikistonga o'taman.", { age: "ya" }],
  ["k", "DE", "aero", "Kasb-hunar kollejlari bilan hamkorlik dasturi.", "Toshkentdagi mehmonxonada.", "Bir haftadan keyin.", { age: "ao" }],
  ["k", "DE", "aero", "Orol dengizi bo'yicha ilmiy ekspeditsiya, Mo'ynoqqa.", "Nukusdagi mehmonxonada.", "Ikki haftadan keyin.", { age: "ao" }],
  ["k", "GB", "aero", "Xalqaro tashkilot loyihasini baholash ishi.", "Toshkentdagi mehmonxonada.", "Ikki haftadan keyin.", { age: "ao" }],
  ["k", "GB", "aero", "Ipak yo'li bo'ylab guruh sayohati.", "Guruh mehmonxonalarida.", "12 kundan keyin.", { age: "ao" }],
  ["k", "GB", "termiz", "Gumanitar tashkilot xodimiman, Termizdagi logistika markaziga.", "Tashkilotning mehmon uyida.", "Bir oydan keyin.", { age: "a" }],
  ["k", "TR", "aero", "Turk qurilish kompaniyasidanman: Toshkentdagi turar-joy majmuasi.", "Kompaniya kvartirasida.", "Bir oydan keyin.", { age: "a" }],
  ["k", "TR", "aero", "To'qimachilik fabrikasiga uskunalarni o'rnatgani.", "Farg'onadagi mehmonxonada.", "Uch haftadan keyin.", { age: "a" }],
  ["k", "TR", "termiz,dovut", "Haydovchiman, Turkiyadan tranzit yuk.", "Mashinamda.", "Ertaga chegaradan chiqaman.", { age: "a" }],
  ["k", "TR", "termiz", "Gumanitar yordam karvoni bilan, Afg'onistonga o'tamiz.", "Termizdagi mehmonxonada.", "Ertaga.", { age: "a" }],
  ["k", "RU", "aero,gisht", "IT kompaniyada masofadan ishlayman, Toshkentda bir oy yashayman.", "Ijara kvartirada.", "Bir oydan keyin.", { age: "ya" }],
  ["k", "RU", "dovut,aero", "Fotografman, Mo'ynoqdagi kemalar qabristonini suratga olgani.", "Mo'ynoqdagi mehmon uyda.", "Bir haftadan keyin.", {}],
  ["k", "RU", "*", "Onamni ko'rgani, u Toshkentda yashaydi.", "Onamning uyida.", "Ikki haftadan keyin.", { age: "ya" }],
  ["k", "KZ", "gisht", "Toshkentga, Chorsu bozoriga xarid qilgani.", "Kechqurun qaytaman.", "Bugun kechqurun.", {}],
  ["k", "KZ", "gisht,aero", "Toshkentdagi stomatologiya klinikasiga, tishlarimni davolatgani.", "Klinika yonidagi mehmonxonada.", "Besh kundan keyin.", { age: "ao" }],
  ["k", "KZ", "gisht", "Toshkentdagi teatrga, do'stlar bilan spektaklga.", "Mehmonxonada.", "Ertaga.", {}],
  ["k", "KZ", "dovut", "Mo'ynoqdagi musiqa festivaliga.", "Festival chodirlarida.", "Festivaldan keyin, to'rt kunda.", { age: "y" }],
  ["k", "KZ", "dovut", "Nukusdagi san'at muzeyini ko'rgani.", "Nukusdagi mehmonxonada.", "Uch kundan keyin.", {}],
  ["k", "KZ", "dovut", "Qo'ng'irotdagi qarindoshlarim yoniga, bizniki qozoq-qoraqalpoq oila.", "Qarindoshlarimnikida.", "Bir haftadan keyin.", {}],
  ["k", "KZ", "dovut,termiz", "Yuk mashinasi haydovchisiman, Afg'onistonga un olib ketyapman.", "Mashinamda.", "Bir-ikki kunda Termizdan chiqaman.", { age: "a" }],
  ["k", "KZ", "dovut", "Xivaga turistik safar.", "Xivadagi mehmon uyda.", "Besh kundan keyin.", {}],
  ["k", "KG", "andijon", "Andijon bozoriga kartoshka va olma sotgani.", "Kechqurun uyga qaytaman.", "Bugun.", {}],
  ["k", "KG", "andijon", "Andijondagi shifoxonada onam davolanyapti, yoniga.", "Qarindoshlarimnikida.", "Onam tuzalgach.", { age: "ya" }],
  ["k", "KG", "andijon", "Jiyanim uylanyapti, to'yga.", "Jiyanimning uyida.", "To'ydan keyin, ertaga.", {}],
  ["k", "KG", "andijon", "Avtosalondan yangi mashina sotib olgani.", "Tanishimnikida.", "Hujjatlar bitsa, ikki kunda.", { age: "a" }],
  ["k", "KG", "andijon,gisht", "Marg'ilondagi fabrikadan atlas va adras olgani.", "Marg'ilonda mehmonxonada.", "Ertaga.", { age: "ao" }],
  ["k", "KG", "andijon", "Avtobozorga ehtiyot qismlar olgani.", "Kechqurun qaytaman.", "Bugun.", { age: "a" }],
  ["k", "KG", "andijon", "Farg'onadagi kollejda o'qiyman.", "Kollej yotoqxonasida.", "Juma kuni uyga boraman.", { age: "y" }],
  ["k", "TJ", "gisht,andijon", "Toshkentdagi klinikaga otamni ko'rsatgani.", "Klinika yonida ijarada.", "Bir haftadan keyin.", { age: "ya" }],
  ["k", "TJ", "gisht", "Toshkent bozoridan tovar olgani.", "Mehmonxonada.", "Ertaga.", { age: "a" }],
  ["k", "TJ", "andijon,gisht", "Qarindoshimning to'yiga, Farg'onaga.", "Qarindoshlarimnikida.", "To'ydan keyin.", {}],
  // Uzbek citizens coming home
  ["k", "UZ", "*", "Ish safaridan qaytyapman.", "O'z uyimga.", "Endi shu yerda bo'laman.", { age: "a" }],
  ["k", "UZ", "*", "Ta'tilga keldim, chet elda o'qiyman.", "Ota-onamnikiga.", "Bir oydan keyin qaytib ketaman.", { age: "y" }],
  ["k", "UZ", "dovut,gisht", "Qozog'istonda mavsumiy ishda edim, mavsum tugadi.", "Uyimga.", "Bahorda yana ketaman.", { age: "ya" }],
  ["k", "UZ", "dovut,aero", "Rossiyadan qaytyapman, uyda farzandim tug'ildi.", "O'z uyimga.", "Bir oy uyda bo'laman.", { age: "a" }],
  ["k", "UZ", "aero", "Koreyadan qaytdim, ishchi shartnomam tugadi.", "Uyimga, Samarqandga.", "Endi shu yerda kichik biznes ochaman.", { age: "a" }],
  ["k", "UZ", "aero", "Umradan qaytyapman.", "Uyimga.", "Ziyorat tugadi, uyda bo'laman.", { age: "o" }],
  ["k", "UZ", "termiz", "Mozori Sharifdagi temir yo'l stansiyasida smenam tugadi.", "Termizdagi uyimga.", "Ikki haftadan keyin yana smenaga.", { age: "a" }],
  ["k", "UZ", "termiz", "Afg'onistonga un yetkazib keldim, yuk hamrohi edim.", "Uyimga.", "Keyingi reys bir haftada.", { age: "a" }],
  ["k", "UZ", "andijon", "O'shdagi qarindoshlarimnikidan qaytyapman.", "Uyimga.", "Endi uyda bo'laman.", {}],
  ["k", "UZ", "andijon", "Issiqko'lda dam olib qaytdik.", "Uyimga.", "Endi uyda bo'laman.", {}],
  ["k", "UZ", "gisht", "Chimkent bozoridan qaytyapman.", "Uyimga.", "Endi uyda bo'laman.", {}],
  ["k", "UZ", "aero", "Olimpiadadan qaytdik, bronza medal oldim!", "Uyimga.", "Endi maktabga.", { age: "y" }],
  ["k", "UZ", "aero", "Turkiyada dam olib qaytdik.", "Uyimga.", "Endi uyda bo'laman.", {}],
  ["k", "UZ", "aero", "Xitoydan tovar olib qaytdim, yuk keyin keladi.", "Uyimga.", "Yuk kelgach, yana boraman.", { age: "a" }],
  ["k", "UZ", "aero", "Germaniyada malaka oshirishdan qaytdim, shifokorman.", "Uyimga.", "Endi ishga chiqaman.", { age: "ao" }],
  // Uzbek citizens going out
  ["c", "UZ", "*", "Ish safari, hamkor kompaniya bilan uchrashuv.", "Mehmonxonada.", "Uch kundan keyin.", { age: "a" }],
  ["c", "UZ", "*", "Qarindoshlarimni ko'rgani.", "Qarindoshlarimnikida.", "Bir haftadan keyin.", {}],
  ["c", "UZ", "termiz", "Mozori Sharifdagi temir yo'l stansiyasida ishlayman, smenaga.", "Stansiya yotoqxonasida.", "Ikki haftadan keyin.", { age: "a" }],
  ["c", "UZ", "termiz", "Elektr uzatish liniyasi ta'miriga, Afg'oniston tomonda.", "Ish joyidagi lagerda.", "Ta'mir tugagach, bir haftada.", { age: "a" }],
  ["c", "UZ", "termiz", "Shifokorman, Mozori Sharifdagi kasalxonada tibbiy yordam missiyasi.", "Kasalxonaning mehmon uyida.", "Ikki haftadan keyin.", { age: "ao" }],
  ["c", "UZ", "termiz", "Hayratondagi bojxona terminalida ekspeditorman.", "Terminal yonida.", "Kechqurun qaytaman.", { age: "a" }],
  ["c", "UZ", "termiz", "Afg'onistonga o'simlik yog'i eksporti, yuk hamrohiman.", "Mozorda, hamkorimizning omborida.", "Uch kundan keyin.", { age: "a" }],
  ["c", "UZ", "andijon", "O'sh bozoriga mol olgani.", "Kechqurun qaytaman.", "Bugun.", {}],
  ["c", "UZ", "andijon", "O'shdagi tibbiyot universitetida o'qiyman.", "Yotoqxonada.", "Dam olish kuni uyga kelaman.", { age: "y" }],
  ["c", "UZ", "andijon", "Jalolobodda qarindoshlarimning beshik to'yiga.", "Qarindoshlarimnikida.", "Ertaga.", {}],
  ["c", "UZ", "andijon", "Arslonbobga dam olishga, oila bilan.", "Mehmon uyda.", "Uch kundan keyin.", { age: "ao" }],
  ["c", "UZ", "andijon", "Issiqko'lga dam olishga.", "Pansionatda.", "Bir haftadan keyin.", {}],
  ["c", "UZ", "andijon", "Qirg'izistondagi qurilishda ishlayman, usta.", "Qurilish yonidagi yotoqxonada.", "Oy oxirida.", { age: "a" }],
  ["c", "UZ", "dovut", "Qozog'istonga mavsumiy ishga, Mang'istaudagi qurilishga.", "Ish beruvchining yotoqxonasida.", "Kuzda.", { age: "ya" }],
  ["c", "UZ", "dovut", "Rossiyaga ishga, Beyneudan poyezdga o'taman.", "Sankt-Peterburgdagi qurilishda.", "Bir yildan keyin.", { age: "ya" }],
  ["c", "UZ", "dovut", "Aqtau portigacha yuk olib ketyapman, haydovchiman.", "Yo'lda, mashinamda.", "Bir haftadan keyin.", { age: "a" }],
  ["c", "UZ", "dovut", "Beyneudagi qizimnikiga, nevaram tug'ildi.", "Qizimnikida.", "Ikki haftadan keyin.", { age: "o" }],
  ["c", "UZ", "gisht", "Chimkent bozoriga kiyim olgani.", "Kechqurun qaytaman.", "Bugun.", {}],
  ["c", "UZ", "gisht", "Olmaotaga, IT kompaniyada ish suhbatiga.", "Do'stimnikida.", "Uch kundan keyin.", { age: "y" }],
  ["c", "UZ", "gisht", "Astanadagi universitetda magistraturada o'qiyman.", "Yotoqxonada.", "Qishki ta'tilda.", { age: "y" }],
  ["c", "UZ", "gisht", "Turkistondagi Xoja Ahmad Yassaviy maqbarasiga ziyoratga.", "Turkistondagi mehmonxonada.", "Ertaga.", { age: "o" }],
  ["c", "UZ", "gisht", "Chimkentdagi futbol o'yiniga, muxlislar bilan.", "O'yindan keyin qaytamiz.", "Bugun tunda.", { age: "y" }],
  ["c", "UZ", "gisht", "Qozog'istondagi hamkorimizga paxta ipi namunalarini olib ketyapman.", "Chimkentdagi mehmonxonada.", "Ikki kundan keyin.", { age: "a" }],
  ["c", "UZ", "aero", "Koreyaga ishga, EPS dasturi bo'yicha zavodga.", "Zavod yotoqxonasida.", "Shartnoma uch yillik.", { age: "ya" }],
  ["c", "UZ", "aero", "Buyuk Britaniyaga mavsumiy ishga, fermada meva teraman.", "Ferma yotoqxonasida.", "Olti oydan keyin.", { age: "ya" }],
  ["c", "UZ", "aero", "Umra ziyoratiga, guruh bilan.", "Madinadagi mehmonxonada.", "Ikki haftadan keyin.", { age: "o" }],
  ["c", "UZ", "aero", "Germaniyaga hamshira bo'lib ishlashga, til imtihonidan o'tdim.", "Kasalxona bergan kvartirada.", "Ta'tilda kelaman.", { age: "ya" }],
  ["c", "UZ", "aero", "Antalyaga dam olishga, oila bilan.", "Mehmonxonada.", "Bir haftadan keyin.", {}],
  ["c", "UZ", "aero", "Malayziyada o'qiyman, ta'tildan qaytyapman.", "Universitet yotoqxonasida.", "Yozda.", { age: "y" }],
  ["c", "UZ", "aero", "Yaponiyaga, malakali ishchilar dasturi bo'yicha.", "Kompaniya yotoqxonasida.", "Shartnoma besh yillik.", { age: "ya" }],
  ["c", "UZ", "aero", "Xitoyga, Ivu bozoriga tovar olgani.", "Mehmonxonada.", "10 kundan keyin.", { age: "a" }],
  ["c", "UZ", "aero", "Dubaydagi ko'rgazmaga, kompaniyamiz stendi bor.", "Mehmonxonada.", "Besh kundan keyin.", { age: "a" }],
  ["c", "UZ", "aero", "Xalqaro matematika olimpiadasiga, jamoa bilan.", "Olimpiada mehmonxonasida.", "Bir haftadan keyin.", { age: "y" }],
  ["c", "UZ", "aero", "Kurash terma jamoasi bilan jahon chempionatiga.", "Jamoa bilan.", "Musobaqadan keyin.", { age: "y" }],
  ["c", "UZ", "aero", "Kanadaga, qizimni va nevaralarimni ko'rgani.", "Qizimnikida.", "Uch oydan keyin.", { age: "o" }],
  ["c", "UZ", "aero", "Istanbulda tibbiy ko'rikdan o'taman.", "Klinika yonidagi mehmonxonada.", "Bir haftadan keyin.", { age: "ao" }],
  ["c", "UZ", "aero", "Moskvaga, akamning yoniga, qurilishda ishlaymiz.", "Akamning ijara uyida.", "Bir yildan keyin.", { age: "ya" }],
  ["c", "UZ", "aero", "Varshavadagi ilmiy konferensiyaga.", "Konferensiya mehmonxonasida.", "Besh kundan keyin.", { age: "ao" }],
  ["c", "UZ", "aero", "Grant yutdim, Amerikada magistraturada o'qiyman.", "Universitet yotoqxonasida.", "Ikki yildan keyin.", { age: "y" }],
  // foreigners going home
  ["c", "F", "*", "Sayohat tugadi, uyga qaytyapman.", "O'z uyimga.", "Yana kelaman, albatta!", {}],
  ["c", "F", "*", "Ish safari tugadi.", "Uyimga.", "Keyingi oy yana kelaman.", { age: "a" }],
  ["c", "F", "aero,gisht", "Davolanish tugadi, uyga.", "Uyimga.", "Uch oydan keyin ko'rikka kelaman.", { age: "ao" }],
  ["c", "AF", "termiz", "Savdo markazida mollarimni sotdim, uyga qaytyapman.", "Mozori Sharifga.", "Keyingi oy yana kelaman.", { age: "a" }],
  ["c", "AF", "termiz", "Davolanish tugadi, Mozorga qaytyapman.", "Uyimga.", "Shifokor bir oydan keyin ko'rikka chaqirdi.", { age: "ao" }],
  ["c", "AF", "termiz", "Ta'tilda oilamni ko'rgani, Termizda o'qiyman.", "Uyimga, Mozori Sharifga.", "Ikki haftadan keyin.", { age: "y" }],
  ["c", "AF", "termiz", "Qurilish materiallarini olib ketyapman, hujjatlari shu yerda.", "Balxdagi qurilishga.", "Keyingi oy.", { age: "a" }],
  ["c", "KG", "andijon", "Bozordan qaytyapman.", "Uyimga, O'shga.", "Ertaga yana kelaman.", {}],
  ["c", "KZ", "gisht,dovut", "Xariddan qaytyapman.", "Uyimga.", "Keyingi oy yana kelaman.", {}],
  ["c", "KZ", "dovut,termiz", "Tranzit yukni olib ketyapman, haydovchiman.", "Mashinamda.", "Keyingi reysda.", { age: "a" }],
  ["c", "CN", "gisht,aero", "Uskunani topshirdim, qaytyapman.", "Uyimga.", "Keyingi reys bir oyda.", { age: "a" }],
  ["c", "IN", "aero", "Yozgi ta'tilga uyga, Dehliga.", "Uyimga.", "Sentyabrda qaytaman, o'qishim bor.", { age: "y" }],
  ["c", "PK", "termiz", "Yukni topshirdim, Afg'oniston orqali qaytyapman.", "Peshovarga.", "Keyingi oy.", { age: "a" }],
  ["c", "TR", "aero,dovut", "Loyiha tugadi, Istanbulga.", "Uyimga.", "Yangi loyiha bo'lsa, kelaman.", { age: "a" }],
  ["c", "GB", "aero", "Uyga, Londonga. Buxoro juda yoqdi!", "Uyimga.", "Keyingi yil Xivaga kelaman.", {}],
  ["c", "RU", "aero,gisht,dovut", "Uyga qaytyapman.", "Moskvaga.", "Yozda yana kelaman.", {}],
  ["c", "KR", "aero", "Uyga, Seulga.", "Uyimga.", "Keyingi semestrda qaytaman.", {}],
  ["c", "JP", "aero", "Qazishma mavsumi tugadi.", "Tokioga.", "Kelasi yil yana.", { age: "ao" }],
  ["c", "DE", "aero", "Uyga, Berlinga.", "Uyimga.", "Hali bilmayman.", {}],
  ["c", "TJ", "*", "Uyga, Xo'jandga.", "Uyimga.", "Hali bilmayman.", {}],
  ["c", "IR", "aero", "Ziyorat va savdo tugadi.", "Tehronga.", "Keyingi bahorda.", { age: "ao" }]
];
// children leaving the country: what they (or the adult with them) say
export const KID_REASONS = [["Ta'tilda qarindoshlarimiznikiga boramiz.", "Xolamnikida.", "Ikki haftadan keyin."], ["Sport musobaqasiga, murabbiy bilan.", "Jamoa bilan mehmonxonada.", "Musobaqadan keyin."], ["Yozgi oromgohga.", "Oromgohda.", "Uch haftadan keyin."], ["To'yga ketyapmiz.", "Qarindoshlarimiznikida.", "To'ydan keyin."], ["Raqs ansambli bilan festivalga.", "Ansambl bilan mehmonxonada.", "Bir haftadan keyin."]];
export function pickReason(r, cit, lane, site, ageY){
  const L = lane === "kirish" ? "k" : "c", band = ageY < 24 ? "y" : ageY > 60 ? "o" : "a";
  const where = x => x[2] === "*" || x[2].split(",").includes(site);
  const who = x => x[1] === cit || (x[1] === "F" && cit !== "UZ");
  for(const strict of [true, false]){
    const c = REASONS.filter(x => x[0] === L && who(x) && where(x) && (!strict || !x[6].age || x[6].age.includes(band)));
    if(!c.length) continue;
    const w = c.map(x => x[1] === cit ? 3 : 1), tot = w.reduce((a, b) => a + b, 0); let s = r() * tot;
    for(let i = 0; i < c.length; i++){ s -= w[i]; if(s <= 0) return c[i]; }
    return c[c.length - 1];
  }
  return null;
}
const pick = (r, a) => a[Math.floor(r() * a.length)];
const wpick = (r, list) => { let s = 0; const tot = list.reduce((a, b) => a + b[1], 0), x = r() * tot; for(const [k, w] of list){ s += w; if(x <= s) return k; } return list[0][0]; };
const pad = n => String(n).padStart(2, "0");
export const dstr = d => `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`;
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const yymmdd = d => String(d.getFullYear()).slice(2) + pad(d.getMonth() + 1) + pad(d.getDate());
// ICAO 9303 check digit (weights 7, 3, 1)
export function mrzCheck(s){ const v = c => c === "<" ? 0 : /\d/.test(c) ? +c : c.charCodeAt(0) - 55; let t = 0; for(let i = 0; i < s.length; i++) t += v(s[i]) * [7, 3, 1][i % 3]; return String(t % 10); }
const latin = s => s.toUpperCase().replace(/[ʻʼ'`]/g, "").replace(/[^A-Z ]/g, "").replace(/ /g, "<");
export function mrzLines(t){
  const c3 = ISO3[t.cit], name = (latin(t.sur) + "<<" + latin(t.giv)).slice(0, 39);
  const l1 = ("P<" + c3 + name + "<".repeat(44)).slice(0, 44);
  const no = t.doc.no.replace(/\s/g, "").slice(0, 9).padEnd(9, "<");
  const b = yymmdd(t.mrzBirth || t.birth), e = yymmdd(t.doc.exp), sx = t.female ? "F" : "M";
  const l2 = (no + mrzCheck(no) + c3 + b + mrzCheck(b) + sx + e + mrzCheck(e) + "<".repeat(14)).slice(0, 43) + "0";
  return [l1, l2];
}
const SPECS = {
  UZ: (r, f, age) => ({ female: f, age, dress: f ? (r() < .5 ? "atlas" : "modern") : (age === "old" ? "chopon" : "shirt") }),
  AF: (r, f, age) => f ? { female: true, age, dress: "modern", shirt: pick(r, ["#1a1a2a", "#2a3a5a", "#5a2a3a"]), scarf: pick(r, ["#1a1a2a", "#3a2a4a"]) } : { female: false, age, dress: r() < .7 ? "chopon" : "shirt", beard: r() < .85, hat: "none" },
  KG: (r, f, age) => ({ female: f, age, dress: f ? "modern" : "shirt", hat: !f && age === "old" ? "cap" : "none" }),
  KZ: (r, f, age) => ({ female: f, age, dress: f ? "modern" : "shirt", hat: "none" }),
  PK: (r, f, age) => f ? { female: true, age, dress: "modern", shirt: pick(r, ["#2a6a5a", "#6a2a4a", "#3a3a7a"]), scarf: pick(r, ["#e8d8c0", "#2a2a3a"]) } : { female: false, age, dress: "shirt", beard: r() < .6, hat: "none" },
  IR: (r, f, age) => f ? { female: true, age, dress: "modern", shirt: pick(r, ["#1a1a2a", "#4a3a5a"]), scarf: pick(r, ["#2a2a2a", "#6a3a4a"]) } : { female: false, age, dress: "shirt", beard: r() < .4, hat: "none" },
  CN: (r, f, age) => ({ female: f, age, dress: f ? "modern" : "shirt", hat: "none", scarf: null, hair: "#141210" }),
  KR: (r, f, age) => ({ female: f, age, dress: f ? "modern" : "shirt", hat: "none", scarf: null, hair: "#141210" }),
  JP: (r, f, age) => ({ female: f, age, dress: f ? "modern" : "shirt", hat: "none", scarf: null, hair: "#141210" }),
  def: (r, f, age) => ({ female: f, age, dress: f ? "modern" : "shirt", hat: "none", scarf: null })
};
// one traveller with documents, the database record and the hidden truth. The words are in Uzbek, the game translates them when it shows them
// (ctil.js); an answer is a list of parts, a part with a value in it is ["…{0}…", value]
export function makeTraveler(site, lane, date, r, opts = {}){
  const mix = MIX[site] || MIX.termiz;
  const cit = opts.cit || wpick(r, mix[lane]);
  let issue = opts.issue;
  if(issue === undefined){ issue = null; const x = r(); let s = 0; for(const [k, p] of Object.entries(mix.issues)){ s += p; if(x < s){ issue = k; break; } } }
  // filter issues that cannot happen in this lane or for this citizenship
  const uz = cit === "UZ";
  if(issue === "novisa" && (lane !== "kirish" || !COUNTRIES[cit].visa)) issue = null;
  if(issue === "ban" && (lane !== "kirish" || uz)) issue = null;
  if(issue === "mib" && (lane !== "chiqish" || !uz)) issue = null;
  if(issue === "overstay" && (lane !== "chiqish" || uz)) issue = null;
  if(issue === "minor" && lane !== "chiqish") issue = null;
  if(issue === "traffick" && lane !== "chiqish") issue = null;
  if(issue === "minor" && !uz) issue = null;
  const female = issue === "traffick" ? true : r() < .45;
  let ageY = issue === "minor" ? 9 + Math.floor(r() * 8) : issue === "traffick" ? 19 + Math.floor(r() * 5) : 20 + Math.floor(r() * 48);
  const age = ageY < 14 ? "child" : ageY < 24 ? "young" : ageY > 60 ? "old" : "adult";
  const N = NAMES[cit] || NAMES.UZ, giv = pick(r, female ? N.f : N.m); let sur = pick(r, N.s);
  if(female && (cit === "UZ" || cit === "KZ" || cit === "KG" || cit === "TJ" || cit === "RU") && /ov$|ev$|in$/.test(sur)) sur += "a";
  const birth = new Date(date.getFullYear() - ageY, Math.floor(r() * 12), 1 + Math.floor(r() * 27));
  const seed = 5000 + Math.floor(r() * 90000);
  const spec = { seed, yosh: ageY, uz: /^(UZ|KG|KZ|TJ|TM)$/.test(cit), ...(SPECS[cit] || SPECS.def)(r, female, age), bag: r() < .55 ? (r() < .5 ? "case" : "bag") : null };
  const issued = addDays(date, -Math.floor(200 + r() * 2800));
  const exp = issue === "expired" ? addDays(date, -Math.floor(3 + r() * 90)) : addDays(date, Math.floor(90 + r() * 3000));
  const docNo = (uz ? pick(r, ["FA", "FB", "AD", "AC"]) : cit === "AF" ? "P0" : cit) + String(1000000 + Math.floor(r() * 8999999));
  const t = { cit, sur, giv, female, birth, ageY, spec, issue, lane, site, doc: { no: docNo, issued, exp, photo: seed }, visa: null, minor: null, db: { wanted: false, mib: null, ban: null, overstay: 0, today: 0, reg: null }, talk: {} };
  // visa for those who need it
  const vneed = lane === "kirish" && COUNTRIES[cit].visa;
  if(vneed){ const ok = issue !== "novisa"; const from = addDays(date, -Math.floor(5 + r() * 40)); t.visa = ok ? { type: [COUNTRIES[cit].visa === "e-viza" ? "E-viza" : "Ishbilarmonlik vizasi"], no: "V" + Math.floor(100000 + r() * 899999), from, to: addDays(from, 30 + Math.floor(r() * 60)), entries: "1 marta" } : (r() < .5 ? null : { type: ["Ishbilarmonlik vizasi"], no: "V" + Math.floor(100000 + r() * 899999), from: addDays(date, -120), to: addDays(date, -Math.floor(4 + r() * 40)), entries: "1 marta" }); }
  // the forged passport: another face in the photo, or a different birth date in the MRZ
  if(issue === "forged"){ if(r() < .55) t.doc.photo = seed + 31337; else t.mrzBirth = addDays(birth, (r() < .5 ? -1 : 1) * (365 * (2 + Math.floor(r() * 9)))); }
  if(issue === "wanted") t.db.wanted = { by: pick(r, ["Ichki ishlar vazirligi", "Bosh prokuratura", "Interpol"]), what: pick(r, ["firibgarlik", "o'g'irlik", "soliq to'lashdan bo'yin tovlash", "tan jarohati yetkazish"]) };
  if(issue === "mib"){ const insured = r() < .3; t.db.mib = { sum: Math.round(8 + r() * 140), what: pick(r, ["aliment qarzi", "bank kreditidan qarz", "sud qaroridagi qarz"]), insured }; if(t.db.mib.what !== "aliment qarzi") t.db.mib.insured = false; if(t.db.mib.insured) t.issue = issue = "mib_ok"; }
  if(issue === "ban") t.db.ban = { since: addDays(date, -Math.floor(100 + r() * 900)), years: pick(r, [3, 5]), why: "deportatsiya qilingan" };
  if(lane === "chiqish" && !uz){ const end = issue === "overstay" ? addDays(date, -Math.floor(5 + r() * 40)) : addDays(date, Math.floor(3 + r() * 40)); t.db.reg = { end }; }
  if(cit === "KG" || site === "andijon") t.db.today = issue === null && r() < .25 ? 2 + Math.floor(r() * 3) : 0;
  // a child leaving with someone who is not a parent, or alone at 15–17, with missing papers
  if(issue === "minor"){ t.minor = { with: ageY >= 15 && r() < .5 ? "yolg'iz" : pick(r, ["buvisi", "amakisi", "qo'shnisi"]), consent: false, commit: r() < .5 }; }
  else if(uz && lane === "chiqish" && ageY < 18){ t.minor = { with: "onasi", consent: true, commit: true }; }
  // what the traveller says when asked: a reason that fits their citizenship, the post, the lane and their age
  const kidMap = { buvisi: "Buvim bilan.", amakisi: "Amakim bilan.", "qo'shnisi": "Qo'shnimiz bilan.", onasi: "Onam bilan.", "yolg'iz": "Yolg'izman." };
  if(t.minor){ const k = pick(r, KID_REASONS); t.talk.maqsad = [kidMap[t.minor.with] || "Oilam bilan.", k[0]]; t.talk.qayerda = [k[1]]; t.talk.qachon = [k[2]]; }
  else { const R = pickReason(r, cit, lane, site, ageY) || ["", "", "", "Ish bilan.", "Mehmonxonada.", "Bir haftadan keyin.", {}]; t.reason = R; t.talk.maqsad = [R[3]]; t.talk.qayerda = [R[4]]; t.talk.qachon = [R[5]]; if(t.visa && R[6].v) t.visa.type = COUNTRIES[cit].visa === "e-viza" ? ["E-viza", R[6].v.replace(/ vizasi$| viza$/, "")] : [R[6].v]; }
  if(issue === "traffick"){ t.talk.maqsad = [pick(r, ["Dubayda ish bor ekan, ofitsiantlik. Tanish opa topib berdi, oyiga ming dollar.", "Turkiyada mehmonxonada ish, tanishim topib berdi. Hujjatlarni o'zi qildi.", "Moskvada kafeda ishlayman, opa topib berdi, yo'l pulini ham u to'ladi."])]; t.talk.qayerda = ["Bilmayman, aeroportda kutib olishadi. Pasportimni ham o'sha opa olib qo'ygan edi, hozir qaytarib berdi."]; t.talk.qachon = ["Chiptam bir tomonga. Qaytish keyin bo'ladi, dedi."]; }
  if(issue === "cash"){ const sum = pick(r, [30, 45, 60]); t.talk.maqsad = [pick(r, ["Bozorga, mol olishga. Pulim yonimda, naqd.", "Mashina sotib olgani, pulini naqd olib ketyapman.", "Uy oldi-sotdisi, pulni qarindoshimga olib ketyapman."])]; t.talk.qachon = ["Ertaga qaytaman.", ["Yonimda {0} ming dollar bor.", sum]]; }
  if(issue === "wanted") t.talk.qayerda = [pick(r, ["Mehmonxonada... aniq bilmayman hali.", "Tanishimnikida... manzilini keyin aytishadi.", "Hali hal qilmadim."])];
  if(issue === "forged") t.talk.maqsad.push("Tezroq bo'lsangiz, iltimos.");
  // the correct decision(s)
  const C = { null: ["pass"], expired: ["refuse"], forged: ["detain"], wanted: ["detain"], novisa: ["refuse"], ban: ["refuse"], mib: ["refuse"], mib_ok: ["pass"], minor: ["refuse"], overstay: ["check"], traffick: ["check"], cash: ["check"] };
  t.correct = C[String(issue)] || ["pass"];
  if(uz && lane === "kirish" && (issue === "expired")) t.correct = ["pass", "check"]; // a citizen is always let into the country
  t.why = whyText(t);
  return t;
}
function whyText(t){
  const i = t.issue;
  if(!i || i === "mib_ok") return i === "mib_ok" ? "MIB cheklovi bor edi, lekin aliment sug'urta polisi bilan 3 oygacha safarga ruxsat bor." : "Hujjatlar joyida edi.";
  return { expired: t.cit === "UZ" && t.lane === "kirish" ? "Pasport muddati o'tgan, lekin O'zbekiston fuqarosi o'z mamlakatiga kiritiladi." : "Pasport muddati o'tgan edi.", forged: t.mrzBirth ? "Ma'lumotlar sahifasidagi tug'ilgan sana MRZ qatoriga mos emas edi: soxta pasport." : "Pasportdagi rasm boshqa odamniki edi: soxta pasport.", wanted: "Bazada qidiruvda edi.", novisa: "Amaldagi viza yo'q edi.", ban: "Bazada kirish taqiqi bor edi.", mib: "Bazada MIB chiqish cheklovi bor edi, sug'urta polisi yo'q.", minor: "Voyaga yetmagan bola uchun ota-ona roziligi yoki hamrohning majburiyati yo'q edi.", overstay: "Vaqtincha ro'yxat muddati o'tib ketgan edi: migratsiya xizmatiga.", traffick: "Odam savdosi belgilari bor edi: bir tomonlama chipta, «tanish opa», pasport boshqada turgan.", cash: "Katta naqd pul haqida gapirdi: bojxonaga yuborish kerak edi." }[i];
}
export const fullName = t => `${t.sur} ${t.giv}`;
