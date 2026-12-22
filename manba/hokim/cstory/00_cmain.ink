// Chegarachi: 5 yil. Summalar mln so'mda.
EXTERNAL m(k, v)
EXTERNAL baxt(v)
EXTERNAL hamyon(v)
EXTERNAL sogliq(v)
EXTERNAL pora(v)
EXTERNAL ochish(k)
EXTERNAL karta(id)
EXTERNAL sahna(cue)
EXTERNAL keyin(knot, q)
EXTERNAL unvon(v)
EXTERNAL oila(k, v)
EXTERNAL navbat(v)

VAR yil = 1
VAR oy = 0
VAR ayol = false
VAR rahbar = 60
VAR xavf = 60
VAR halol = 75
VAR charchoq = 15
VAR daraja = "Leytenant"
VAR post = "Ayritom"
VAR hamyon_t = "14"
VAR pora_bor = false
VAR attest_ok = false
VAR xato_soni = 0
VAR toliq = 0
VAR yakun = ""

=== cg_kirish ===
Termiz. Ertalab soat yetti, havo allaqachon qizib ketgan. Siz harbiy oliygoh diplomi va leytenant pogonlari bilan «Ayritom» postiga keldingiz. #kind:kirish #title:Birinchi kun #karta:chegara_nazorati
Xush kelibsiz, leytenant. Men post boshlig'iman. Bugun hech kim sizdan natija so'ramaydi: avval postni, odamlarni, kabinangizni ko'ring. #who:boshliq #mood:happy
Bu yer — O'zbekiston bilan Afg'oniston o'rtasidagi yagona o'tkazish punkti. Ko'prikning narigi tomoni Hayraton, undan Mozori Sharifgacha bir soatlik yo'l. #who:boshliq #karta:ayritom
Siz pasport nazoratidasiz: har bir yo'lovchi sizning kabinangiz oldida to'xtaydi. Bojxona, karantin, veterinariya — ular alohida. Lekin birinchi «qo'riqchi» siz. #who:boshliq
+ [«Tushundim, o'rtoq podpolkovnik. Qoidalarni o'rganaman»]
  ~ m("rahbar", 1)
  Yaxshi. Sizni ustoz inspektorga biriktiraman: 22 yildan beri shu kabinada. Uning bir haftasi sizning bir yilingizga teng. #who:boshliq
+ [«Navbatlar qanchalik uzun bo'ladi?»]
  Savdo kuni — kuniga mingdan ortiq odam, yuzlab yuk mashinasi. Navbatni ham, xavfsizlikni ham birdek ushlab turish — eng qiyini. #who:boshliq
- Hozircha kiyim-boshingizni oling, xizmat uyining kalitini ham. Oilangiz kechqurun keladimi? #who:boshliq
-> DONE

=== cg_tanishuv ===
Ustoz inspektor sizni 3-kabinaga olib keldi. Stol ustida skaner, monitor, muhr. #kind:tanishuv #title:Kabina bilan tanishuv
Mana sizning joyingiz. Pasportni skanerga qo'yasiz — baza o'zi so'raydi: qidiruv, cheklovlar, kirish taqiqi. Lekin baza hammasini bilmaydi. Ko'z bilan ham ko'rish kerak. #who:shuhrat #mood:happy
Birinchi: rasm. Yuzga qarang, keyin rasmga. Ikkinchi: pastdagi ikki qator — MRZ. Undagi sana sahifadagi sana bilan bir xil bo'lishi kerak. Soxtalashtiruvchilar ko'pincha shu yerda adashadi. #who:shuhrat
Uchinchi: odamning o'zi. Qo'li titrayaptimi, ko'zini olib qochyaptimi, savolga tutilib javob beryaptimi. Bularni hech qaysi baza yozmaydi. #who:shuhrat
+ [«Siz qachondir xato qilganmisiz?»]
  ~ m("xavf", 1)
  Bir marta. Yosh edim, navbat uzun edi, bitta yigitni shoshib o'tkazdim. Keyin bilsam, qidiruvda ekan. O'shandan beri bazani har doim tekshiraman, navbat qancha bo'lmasin. #who:shuhrat #mood:sad
+ [«Navbat uzaysa-chi? Boshliq shoshiradi-ku»]
  ~ m("oqim", 1)
  Shoshiradi. Lekin xato o'tkazgan odam uchun javobni boshliq emas, siz berasiz. Tez ishlang, lekin ko'zingiz ochiq bo'lsin. #who:shuhrat
- Bugun o'quv smenasi: yonimda o'tirasiz, men faqat maslahat beraman. #who:shuhrat #mood:happy
-> DONE

=== cg_attest ===
Dekabr. Postda yillik attestatsiya komissiyasi. Stol ustida sizning yil davomidagi ish ko'rsatkichlaringiz. #kind:attestatsiya #title:Yillik attestatsiya
Bu yil {toliq} nafar yo'lovchi sizdan o'tdi, xato qarorlar soni — {xato_soni}. Komissiya xulosasini aytaman. #who:boshliq
{attest_ok:
  Xizmat yaxshi. Komissiya navbatdagi unvonga tavsiya qildi. Tabriklayman! #who:boshliq #mood:happy
  ~ unvon(1)
- else:
  Bu yil unvon berilmaydi. Xatolar ko'p, rahbariyat bahosi past. Kelasi yil ko'rsatkichlaringizni ko'raman. #who:boshliq #mood:worried
}
Yana bir gap: siz haqingizda buyruq keldi. Yanvardan boshqa postga o'tkazilasiz. Biz uchun bu odatiy: bugun shu yerda, ertaga boshqa chegarada. #who:boshliq
+ [«Buyruq — buyruq. Tayyorman»]
  ~ m("rahbar", 2)
  ~ baxt(-2)
  To'g'ri. Uyda esa bu gapni boshqacha qabul qilishadi, buni ham bilaman. #who:boshliq
+ [«Oilam yana ko'chadi... Iltimos qilsam bo'ladimi?»]
  ~ m("rahbar", -1)
  ~ baxt(1)
  Iltimos qabul qilinmaydi, lekin oilangizga xizmat uyi masalasini so'rab ko'raman. #who:boshliq
- -> DONE
