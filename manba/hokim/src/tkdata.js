// Taksi haydovchisi: numbers and texts. Money is in so'm.
// Sources (checked December 2026):
//  BHM 440 000 so'm from 1 September 2026 (PF-115, 23.06.2026). Fines from 1 September 2026 (kursiv.media table, 25.06.2026):
//  belt 220 000, phone 1 320 000, speeding 440 000 / 2 200 000 / 3 960 000, red light 880 000, oncoming lane 4 400 000;
//  not giving way at a pedestrian crossing 0.5 BHM (osonprava.uz). Paid within 15 days, a fine is halved.
//  Yandex Go «Start» in Tashkent: minimum 4 600, 1 050 per km, 500 per minute (published upper limits, 20.10.2026, via voyage.uz).
//  Partner commission about 14.6% (Yandex Go, since December 2023, spot.uz).
//  Fuel in Tashkent on 14.12.2026: AI-92 12 300 - 14 800 so'm a litre (kursiv.media); methane 5 700 - 5 800 so'm a cubic metre since 1.06.2026 (spot.uz, daryo.uz).

export const BHM = 440000;
export const FINES = {
  belt: { n: "Xavfsizlik kamarini taqmaslik", k: .5 },
  red: { n: "Svetoforning taqiqlovchi ishorasida o'tish", k: 2 },
  phone: { n: "Haydash vaqtida telefondan foydalanish", k: 3 },
  sp1: { n: "Tezlikni 20 km/soatgacha oshirish", k: 1 },
  sp2: { n: "Tezlikni 20-40 km/soat oshirish", k: 5 },
  sp3: { n: "Tezlikni 40 km/soatdan ortiq oshirish", k: 9 },
  ped: { n: "Piyodalar o'tish joyida yo'l bermaslik", k: .5 },
  lane: { n: "Qarama-qarshi harakat bo'lagiga chiqish", k: 10 }
};
export const fineSum = id => Math.round(FINES[id].k * BHM);

export const TARIFF = { min: 4600, km: 1050, minute: 500, name: "Start" };
export const COMMISSION = .15;
export const FUEL = {
  tank: 46, cng: 16,
  per100: 8.5, cng100: 9,
  stations: [
    { id: "a", n: "AYoQSh", kind: "benzin", price: 12500 },
    { id: "b", n: "AYoQSh", kind: "benzin", price: 14200 },
    { id: "m", n: "Metan AGTKSh", kind: "metan", price: 5800 }
  ]
};

// one game metre counts as K metres of the real city; one game minute lasts MIN real seconds
export const K = 8;
export const MIN = 2.5;
export const SHIFT = 240;

export const DAYS = [
  { n: "Dushanba", h: 8, goal: 70000, peak: [8, 9.5], light: "day", note: "Ertalabki tig'iz payt: ishga va o'qishga shoshayotganlar ko'p." },
  { n: "Seshanba", h: 12, goal: 80000, peak: null, light: "day", note: "Kunduzi taomlar yetkazish ko'payadi." },
  { n: "Chorshanba", h: 16, goal: 90000, peak: [17.5, 19], light: "eve", note: "Kechki tig'iz payt: ishdan qaytayotganlar." },
  { n: "Payshanba", h: 20, goal: 90000, peak: null, light: "night", note: "Tungi smena: chiroqlar yonadi, yo'llar bo'shroq." },
  { n: "Juma", h: 8, goal: 100000, peak: [8, 9.5], light: "day", note: "Haftaning oxirgi kuni: reja to'liq bajarilsin." }
];

export const STREETS_X = ["Furqat ko'chasi", "Bunyodkor shoh ko'chasi", "Chilonzor ko'chasi", "Amir Temur shoh ko'chasi", "Oybek ko'chasi", "Shahrisabz ko'chasi", "Mirobod ko'chasi", "Buyuk Ipak yo'li"];
export const STREETS_Z = ["Qoratosh ko'chasi", "Navoiy ko'chasi", "Shota Rustaveli ko'chasi", "Mustaqillik shoh ko'chasi", "Bobur ko'chasi", "Afrosiyob ko'chasi", "Taras Shevchenko ko'chasi", "Istiqlol ko'chasi"];

// places on the map; kind decides the building and who goes there
export const POIS = [
  { id: "chorsu", n: "Chorsu bozori", kind: "bozor" },
  { id: "park", n: "Xiyobon", kind: "park" },
  { id: "metro1", n: "Metro bekati", kind: "metro" },
  { id: "metro2", n: "Metro bekati", kind: "metro" },
  { id: "maktab", n: "Maktab", kind: "maktab" },
  { id: "shifo", n: "Shifoxona", kind: "shifo" },
  { id: "univ", n: "Universitet", kind: "univ" },
  { id: "vokzal", n: "Vokzal", kind: "vokzal" },
  { id: "teatr", n: "Teatr", kind: "teatr" },
  { id: "savdo", n: "Savdo markazi", kind: "savdo" },
  { id: "city", n: "Ishbilarmonlar markazi", kind: "city" },
  { id: "osh", n: "Osh markazi", kind: "taom" },
  { id: "somsa", n: "Tandir somsa", kind: "taom" },
  { id: "lavash", n: "Lavash va burger", kind: "taom" },
  { id: "pitsa", n: "Pitsa", kind: "taom" },
  { id: "dori", n: "Dorixona", kind: "dori" },
  { id: "gul", n: "Gul do'koni", kind: "dokon" },
  { id: "market", n: "Oziq-ovqat do'koni", kind: "dokon" }
];

export const NAMES_M = ["Javohir", "Sardor", "Bekzod", "Otabek", "Akmal", "Rustam", "Sherzod", "Doniyor", "Jamshid", "Ulug'bek", "Farrux", "Bobur", "Islom", "Aziz"];
export const NAMES_F = ["Madina", "Dilnoza", "Zarina", "Nilufar", "Gulnora", "Shahnoza", "Malika", "Sevara", "Kamola", "Dildora", "Nodira", "Mohira", "Feruza", "Laylo"];

// what passengers say when they get in, by where they are going
export const HELLO = {
  metro: ["Assalomu alaykum. Metroga, iltimos, poyezdga ulgurishim kerak.", "Salom! Metro bekatiga qadar."],
  maktab: ["Assalomu alaykum, maktabga. Farzandimni olib ketaman.", "Maktabga, iltimos. Ota-onalar majlisi bor."],
  shifo: ["Shifoxonaga, iltimos. Navbatim soat to'qqizda.", "Assalomu alaykum. Shifoxonaga, onamni ko'rgani boryapman."],
  univ: ["Universitetga, iltimos, imtihonim bor!", "Salom! Universitetga, birinchi juftlikka kech qolyapman."],
  vokzal: ["Vokzalga, iltimos. Samarqand poyezdi bor.", "Assalomu alaykum, vokzalga. Yuklarim ko'p."],
  bozor: ["Chorsuga, iltimos. Bozorlik qilaman.", "Assalomu alaykum. Chorsu bozoriga."],
  teatr: ["Teatrga, iltimos. Spektakl kechqurun boshlanadi.", "Salom! Teatrga, chiptam bor."],
  savdo: ["Savdo markaziga, iltimos.", "Assalomu alaykum. Savdo markaziga qadar."],
  city: ["Ishbilarmonlar markaziga. Uchrashuvim bor.", "Assalomu alaykum. Ofisga, iltimos."],
  park: ["Xiyobonga, iltimos. Do'stlarim kutyapti.", "Salom! Xiyobon tomonga."],
  uy: ["Assalomu alaykum. Uyga, manzil ilovada.", "Salom, uyga ketyapman. Charchadim.", "Assalomu alaykum. Manzil ilovada yozilgan."],
  taom: ["Assalomu alaykum. Osh markaziga, iltimos.", "Salom! Tushlikka boryapmiz."],
  dori: ["Dorixonaga, iltimos.", "Assalomu alaykum. Dorixonaga qadar."],
  dokon: ["Do'konga, iltimos.", "Salom! Do'kon oldiga."]
};
export const RUSH = ["Iltimos, tezroq! Kech qolyapman.", "Aka, biroz tezroq yursak bo'ladimi?", "Shoshilyapman, iltimos."];
export const BRIBE = { q: "Haydovchi, qizil chiroqdan o'tib keting, hech kim ko'rmaydi. Ustiga 20 000 so'm beraman.", yes: "Mayli", no: "Yo'q, qoidani buzmayman", tip: 20000 };
export const THANKS = ["Rahmat, yaxshi yetib keldik!", "Rahmat, xayr!", "Katta rahmat, ehtiyotkor haydaysiz.", "Rahmat, omad!"];
export const UPSET = ["Juda qo'pol haydadingiz.", "Qo'rqib ketdim-ku!", "Shuncha kutdim..."];
export const FOOD = ["Osh", "Somsa", "Lavash", "Pitsa", "Shashlik", "Manti"];

// short rules for the help panel
export const RULES = [
  ["Shahar ichida", "Tezlik chegarasi belgilarda: asosiy ko'chalarda 70, maktab yonida 40 km/soat."],
  ["Kameralar", "Svetofor va radar kameralari qizil chiroq, tezlik, kamar, telefon va qarama-qarshi bo'lakni qayd etadi."],
  ["Telefon", "Buyurtmani mashinani to'xtatib qabul qiling: harakatda telefonga tegish 3 BHM jarima."],
  ["Kamar", "Smena boshida kamarni taqing (B tugmasi)."],
  ["Piyodalar", "O'tish joyida piyoda bo'lsa, to'xtab yo'l bering."],
  ["Yoqilg'i", "Metan arzon, lekin shoxobchada navbat bo'lishi mumkin. Benzin narxi shoxobchaga qarab farq qiladi."],
  ["Daromad", "Yo'l haqidan agregator komissiyasi (taxminan 15%) ushlanadi, yoqilg'i va jarimalar sizning hisobingizdan."]
];
