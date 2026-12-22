// ---------------- KECHKI ISH VA OILA ----------------

=== vs_dilfuza ===
Kech soat sakkizdan oshdi. Dilfuza kabinetga paltosini qo'lida ushlab kirdi. #kind:kechki #title:«Siz ketmaguningizcha...» #xona:qabulxona
~ sahna("tod:eve")
Vazir, uzr. Siz ketmaguningizcha qabulxonadan hech kim chiqmaydi: departament boshliqlari ham, men ham. O'g'limni bugun ham qo'shnim maktabdan olib ketdi. #who:dilfuza #mood:worried
+ [Bundan buyon 18:30 da hamma ketsin, faqat navbatchi qoladi]
  ~ ochish("xodim_erkin")
  ~ ijro(0.03)
  ~ m("bosim", -1)
  Rahmat, vazir. Ertaga hamma dam olgan holda keladi. #who:dilfuza #mood:happy
+ [Bugun hamma qoladi: ertaga hukumat yig'ilishi]
  ~ ijro(-0.03)
  ~ m("bosim", 2)
  Dilfuza indamay chiqdi. Koridordagi chiroqlar yarim tungacha yondi. #who:dilfuza #mood:angry
+ [Siz keting, qolganini o'zim tugataman]
  ~ m("bosim", 3)
  ~ sogliq(-1)
  Vazir, ish tugamaydi. Siz ham uyga boring. #who:dilfuza
- -> DONE

=== vs_rashid ===
Soat to'qqiz. Haydovchi Rashid aka qabulxonada mashina kalitini aylantirib o'tiribdi. #kind:kechki #title:Rashid aka kutmoqda #xona:qabulxona
~ sahna("tod:night")
Vazir, kechirasiz... Kampir uchinchi marta qo'ng'iroq qildi. Bugun nevaramning beshigi to'yi edi. Ertalab olti yarimdan beri rul ortidaman. #who:rashid #mood:worried
+ [Rashid aka, uyga boring. Men taksida ketaman]
  ~ hamyon(-0.05)
  ~ m("bosim", -1)
  Rashid aka qo'lingizni ikki qo'llab siqdi. #who:rashid #mood:happy
+ [Ikkinchi haydovchi olamiz: kechki qatnovlar smena bilan]
  ~ ochish("xodim_erkin")
  Endi kampirim sizni duo qiladi. #who:rashid #mood:happy
+ [Yarim soat, Rashid aka]
  ~ m("bosim", 1)
  Yarim soat bir yarim soatga cho'zildi. #who:rashid
- -> DONE

=== vs_jasurbek ===
Yarim tun. Budjet departamentida yolg'iz chiroq yonib turibdi. Bosh mutaxassis Jasurbek jadval ustida uxlab qolgan. #kind:kechki #title:Yarim tun #xona:budjet
~ sahna("tod:night")
Vazir? Kechirasiz... Uch haftadan beri har kuni shu yerdaman. Xotinim «yo ish, yo oila» dedi. Ish yaxshi, lekin ikkinchi farzandimizning birinchi qadamini ko'rmadim. #who:jasurbek #mood:worried
+ [Budjet mavsumida ham smena: kim qaysi kuni kech qolishi jadval bilan]
  ~ ochish("xodim_erkin")
  ~ ijro(0.02)
  Jasurbek jilmaydi: «Bu birinchi marta eshitayotgan gapim». #who:jasurbek #mood:happy
+ [Budjet mavsumi — hamma uchun og'ir. Mukofot beramiz]
  ~ m("bosim", 1)
  Pul yaxshi, lekin uyga erta borish yaxshiroq edi. #who:jasurbek
- -> DONE

=== vh_kech ===
Soat {kech_vaqt}. Uyda ovqat sovib qolgan, bolalar o'z xonalarida. #kind:uy #title:Kech qaytdingiz
Yana kech. Bolalar sizni kutib-kutib, televizorda yangiliklardan ko'rishdi: «{ayol:oyimiz|dadamiz} televizorda». #who:turmush #mood:angry
+ [Kechirasan. Budjet mavsumi tugasa, hammasi o'zgaradi]
  ~ baxt(1)
  Budjet mavsumi har yili keladi. #who:turmush #mood:worried
+ [Bolalarning xonasiga kirib, har biri bilan gaplashaman]
  ~ baxt(3)
  ~ m("bosim", -2)
  Mohinur ko'zini ochib: «{ayol:Oyi|Dada}, bugun ham davlatni qutqardingizmi?» dedi.
+ [Men ham dam olmayapman-ku!]
  ~ baxt(-4)
  ~ m("bosim", 3)
  Hech kim sizni dam olyapsan demadi. #who:turmush #mood:angry
- -> DONE

=== vh_telefon ===
Soat {kech_vaqt}. Telefoningizda to'qqizta javobsiz qo'ng'iroq: hammasi uydan. #kind:uy #title:To'qqiz qo'ng'iroq
Nega telefonni olmaysiz? Vazir bo'lsangiz ham, bitta xabar yozish mumkin-ku! #who:turmush #mood:angry
+ [Kechir. Bundan buyon kech qolsam, albatta yozaman]
  ~ baxt(2)
  Bitta xabar. Ko'p so'ramayman. #who:turmush #mood:worried
+ [Hukumat yig'ilishida telefon o'chiq edi, tushun]
  ~ baxt(-4)
  Tushunaman. Siz ham bizni tushuning. #who:turmush #mood:angry
- -> DONE

=== vh_janjal ===
Soat {kech_vaqt}. Ostonadan o'tishingiz bilan janjal boshlandi. #kind:uy #title:Janjal
Butun mamlakat budjetini hisoblaysiz, lekin o'z uyingizga vaqt topolmaysiz! Bolalarning maktabi, onangizning dorisi, uyning hamma ishi — menda. #who:turmush #mood:angry
+ [Haqsan. Dam olish kunlari telefonni o'chiraman]
  ~ baxt(4)
  Va'dalaringizni ko'p eshitganman. #who:turmush #mood:worried
+ [Bu uydagi hamma narsa shu ish tufayli!]
  ~ baxt(-8)
  ~ m("bosim", 4)
  Eshik qattiq yopildi. Bolalar xonasidan yig'i eshitildi. #who:turmush #mood:angry
+ [Indamay eshitaman, keyin kechirim so'rayman]
  ~ baxt(1)
  Oxirida u charchab o'tirdi: «Men sizni sog'inaman, xolos». #who:turmush #mood:worried
- -> DONE

=== vh_tugilgan ===
Soat {kech_vaqt}. Stolda shami o'chib qolgan tort. #kind:uy #title:Unutilgan kun
Bugun Jasurning tug'ilgan kuni edi. U sizni kutib, uch marta eshikka chiqdi. #who:turmush #mood:angry
+ [Jasurni uyg'otib, ertangi kunni unga ajrataman]
  ~ baxt(3)
  ~ m("bosim", 1)
  Jasur ko'zini ishqab: «Rostdanmi? Ertaga futbolga boramizmi?» #who:jasur #mood:happy
+ [Ertaga yaxshi sovg'a olib beraman]
  ~ hamyon(-1.5)
  ~ baxt(-2)
  Sovg'ani oldi, «rahmat» deb xonasiga kirib ketdi. #who:jasur
- -> DONE

=== vh_ultimatum ===
Soat {kech_vaqt}. Turmush o'rtog'ingiz oshxonada kutib o'tiribdi. #kind:uy #title:Jiddiy gap
Uch oydan beri bolalar sizni kechki ovqatda ko'rmadi. Men bolalarni olib onamnikiga ketmoqchiman. Bir oz o'ylab olishim kerak. #who:turmush #mood:angry
+ [Ketma. Har haftada uch kun kechki ovqatda bo'laman — bu so'zim]
  ~ ochish("vada")
  ~ baxt(5)
  Ko'ramiz. Bu safar so'zingizda turing. #who:turmush #mood:worried
+ [Oilaviy psixologga birga boramiz]
  ~ hamyon(-1.5)
  ~ baxt(4)
  ~ m("bosim", -2)
  Birinchi suhbatdan keyin u yig'lamay gapirdi. #who:turmush
+ [Hozir boshqa iloji yo'q]
  ~ baxt(-10)
  ~ m("bosim", 5)
  Ertasi kuni uy bo'm-bo'sh edi. Stolda xat qoldi. #who:dilfuza #mood:worried
- -> DONE

=== vh_sovuq ===
Bugun soat yettida uyga keldingiz. Bolalar hayron qarashdi. #kind:uy #title:Kutilmagan erta kelish
Uydamisiz? Kalendarga belgilab qo'yaman. #who:turmush #mood:worried
+ [Hammaga kiyinglar: kechki sayrga chiqamiz]
  ~ baxt(4)
  ~ m("bosim", -2)
  Kechki bog'da Mohinur charxpalakka chiqdi, Jasur esa sizga yangi o'yinini ko'rsatdi. #who:jasur #mood:happy
+ [Charchadim, dam olaman]
  ~ baxt(-2)
  Erta kelganingiz hech narsani o'zgartirmadi. #who:turmush
- -> DONE

=== vh_kechki ===
Oddiy kechki ovqat. Hamma joyida. #kind:uy #title:Kechki ovqat
{ayol:Oyi|Dada}, maktabda o'qituvchi «davlat qarzi» haqida gapirdi. Bizning qarzimiz ko'pmi? #who:jasur
+ [Qog'oz olib, bolalarga budjetni tushuntiraman]
  ~ baxt(3)
  ~ m("bosim", -3)
  Jasur hammasini tushunmadi, lekin «qarzni qaytarish kerak» degan gapni yaxshi esladi.
+ [Bugun charchadim, keyin]
  ~ baxt(-1)
  Jasur qoshiq bilan tarelkani chertib o'tirdi.
- -> DONE
