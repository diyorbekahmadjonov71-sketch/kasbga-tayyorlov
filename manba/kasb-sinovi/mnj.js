// MyNextJobs: kasb tanlash aylanasi uchun har kasbning o'yin turi va «O'yinda nimalarni o'rganasiz».
// Kasb egasining rasmi kasb/<id>.webp (manba: rasm/<id>.webp, manba/hokim/ichki/kasbrasm.py chizadi).
// Kasb 3D o'yinga o'tsa (engine.js dagi UCH3D), «5 ta topshiriq» o'rniga o'zi «3D o'yin · 5 kunlik ish haftasi» chiqadi.
// Yangi kasb qo'shilsa, shu yerga ham qator qo'shing; qatori yo'q kasb aylanada eski multfilm portreti bilan chiqadi.
window.MNJ = {
hokim:{fy:0.180, fmt:"3D o'yin · 5 yillik karyera", learn:[
 "Fuqarolar arizasini hujjatlar bilan solishtirib, adolatli qaror chiqarish",
 "Tuman budjetini taqsimlash: avval hayot va sog'liq, keyin ko'pchilikning ehtiyoji",
 "Tender, «otkat» va tanish-bilish bosimini tanish, rad etish va xabar berish"]},
sudya:{fy:0.222, fmt:"3D o'yin · 5 kunlik ish haftasi", learn:[
 "Yordamchi: da'vo arizasini tekshirish, zalni majlisga tayyorlash, bayonnoma yozish",
 "Advokat: guvohni so'roq qilish, qonunsiz olingan dalilni chiqarib tashlash, himoya nutqi",
 "Sudya: ikki tomonni tinglash, jazo va undiruvni modda bo'yicha belgilash, bosim va porani rad etish"]},
talim:{fy:0.231, fmt:"3D o'yin · 5 kunlik ish haftasi", learn:[
 "Maktabni joyida tekshirish: sinfdagi haroratni o'zingiz o'lchash, ko'rgazma darsni farqlash",
 "Bog'chadagi xavfli joylarni topish va cheklangan mablag'ni taqsimlash",
 "Shartnomadagi shubhali qatorlarni topish va matbuotga ochiq gapirish"]},
oqituvchi:{fy:0.211, fmt:"3D o'yin · 5 kunlik ish haftasi", learn:[
 "Dars o'tish: doskada yozish, qatorlar orasida yurib, har bir o'quvchini ko'rish",
 "Janjal, zilzila mashqi va ota-onalar majlisida xotirjam qaror qilish",
 "Baho qo'yish, ish rejasini tuzish va rahbariyat bilan gaplashish"]},
shifokor:{fy:0.212, fmt:"3D o'yin · 5 kunlik ish haftasi", learn:[
 "Bemorni so'rash va ko'rish, qon bosimi va EKGni o'lchash",
 "Navbatdan eng og'ir bemorni tanlash va uyga chaqiruvga borish",
 "Yurak to'xtaganda yurak massaji: qadamlar va to'g'ri sur'at"]},
chegarachi:{fy:0.171, fmt:"3D o'yin · 5 yillik karyera", learn:[
 "Pasportni yo'lovchining yuzi va bazadagi ma'lumot bilan solishtirish",
 "Soxta hujjat, yolg'iz voyaga yetmagan yo'lovchi va odam savdosi belgilarini sezish",
 "Pora taklifini rad etib qayd etish, halol yo'lovchini asossiz ushlamaslik"]},
soliq:{fy:0.178, fmt:"3D o'yin · 5 kunlik ish haftasi", learn:[
 "Kassa va cheklarni hisobot bilan solishtirib, yashirilgan tushumni topish",
 "Tekshiruvni xavf darajasiga qarab rejalash: kuch eng xavfli korxonalarga, halol tadbirkorga ortiqcha tekshiruv yo'q",
 "«Sovg'a», «konsalting» yoki «homiylik» ko'rinishidagi porani tanish va rad etish"]},
bank:{fy:0.227, fmt:"3D o'yin · 5 kunlik ish haftasi", learn:[
 "Mijozning qarz yukini hisoblash va kreditning jami summasini ochiq aytish",
 "Daromadni rasmiy manba bilan tekshirish va firibgarlik belgilarini tanish",
 "Keraksiz xizmatni bog'lab sotmaslik va kredit evaziga «rahmat»ni rad etish"]},
tadbirkor:{fy:0.252, fmt:"3D o'yin · 5 muhim kun", learn:[
 "Kafe uchun joy tanlash va ijara shartlarini shartnomaga yozish",
 "Zararsizlik nuqtasi, narx va kassa pulini hisoblash",
 "Taom xavfsizligi, mehmon shikoyati va soxta tekshiruvchiga to'g'ri javob"]},
taksi:{fy:0.212, fmt:"3D o'yin · 5 kunlik ish haftasi", learn:[
 "Toshkent ko'chalarida qoida bilan haydash: kamar, svetofor, tezlik",
 "Tarif, servis komissiyasi va yoqilg'i xarajatidan kunlik daromadni chiqarish",
 "Yo'lovchi va taom buyurtmasida mijoz bilan muomala, reytingni saqlash"]},
ypx:{fy:0.171, fmt:"3D o'yin · 5 kunlik smena", learn:[
 "Patrul: qoidabuzarni to'xtatish va moddasi bilan jarima yozish",
 "Qochgan haydovchini quvish va chorrahani qo'lda boshqarish",
 "Yo'l-transport hodisasida odamlarga yordam berish va poradan voz kechish"]}
};
