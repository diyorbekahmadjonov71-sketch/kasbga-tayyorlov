// Chegarachi o'yini interfeysi uch tilda: har qatorda «o'zbekcha|ruscha|inglizcha». O'zbekchasi koddagi matn bilan aynan bir xil bo'lishi kerak (cgame.js, cdata.js, chpost.js, chuy.js).
// {0}, {1} — qiymat o'rni; {0#год;года;лет} — songa mos shakl; {f#сдала;сдал} — ayol yoki erkak uchun shakl. Hikoya matnlari bu yerda emas, cstory/til/*.txt da. Tekshirish: node test/til.mjs.
export default `
// yuqori qator va doimiy tugmalar
{0}, {1}|{0} {1}|{0} {1}
{0} mln|{0} млн|{0}M soums
{0} s|{0} с|{0} s
Chegarachi: 5 yil|Пограничник: 5 лет|Border officer: 5 years
Chegara o'tkazish punktining 3D ko'rinishi|3D-вид пункта пропуска|3D view of the border checkpoint
Chegara nazorati inspektori|Инспектор пограничного контроля|Border control inspector
Yuklanmoqda…|Загрузка…|Loading…
Qoidalar|Правила|Rules
Daftar|Блокнот|Notebook
Pauza|Пауза|Pause
O'yinni to'xtatib turish (P)|Приостановить игру (P)|Pause the game (P)
Chiqish|Выход|Exit
Tarix|История|History
Davom etish|Продолжить|Continue
Keyingisi|Дальше|Next
Yopish|Закрыть|Close
Rahbariyat bahosi|Оценка руководства|Leadership's rating
Rahbar.|Рук-во|Leaders
Xavfsizlik|Безопасность|Security
Xavfsiz.|Безоп.|Security
Navbat oqimi|Поток очереди|Queue flow
Navbat|Очередь|Queue
Halollik|Честность|Integrity
Halol|Честн.|Integrity
Charchoq|Усталость|Fatigue
Rahbariyat|Руководство|Leadership

// boshlash oynasi
KARYERA REJIMI · 5 YIL · 5 XIL CHEGARA|КАРЬЕРА · 5 ЛЕТ · 5 РАЗНЫХ ГРАНИЦ|CAREER MODE · 5 YEARS · 5 DIFFERENT BORDERS
Siz DXX Chegara qo'shinlarining yosh ofitserisiz: o'tkazish punktida pasport nazorati inspektori. Har yili yangi postga: Termiz (Afg'oniston), Andijon (Qirg'iziston), Qoraqalpog'iston (Qozog'iston), G'ishtko'prik va Toshkent aeroporti. Oila ham siz bilan ko'chadi.|Вы молодой офицер Пограничных войск СГБ, инспектор паспортного контроля в пункте пропуска. Каждый год новый пост: Термез (Афганистан), Андижан (Кыргызстан), Каракалпакстан (Казахстан), Гишткуприк и аэропорт Ташкента. Семья переезжает вместе с вами.|You are a young officer of the Border Troops, a passport control inspector at a border checkpoint. Every year brings a new posting: Termez (Afghanistan), Andijan (Kyrgyzstan), Karakalpakstan (Kazakhstan), Gishtkoprik and Tashkent airport. Your family moves with you.
Real voqealar|Реальные события|Real events
Pasport, viza, bola hujjatlari, MRZ qatori, baza va savollar|Паспорт, виза, документы ребёнка, строка MRZ, база и вопросы|Passport, visa, a child's papers, the MRZ, the database and questions
Hayraton ko'prigi, «Do'stlik» navbatlari, soxta pasportlar, odam savdosi|Хайратонский мост, очереди на «Дустлике», поддельные паспорта, торговля людьми|The Hairatan bridge, the queues at Dostlik, forged passports, human trafficking
MIB cheklovi, aliment polisi, E-notarius roziligi, kirish taqiqi|Ограничение БПИ, полис по алиментам, согласие через E-notarius, запрет на въезд|Exit restrictions, child support insurance, E-notarius consent, entry bans
Har bir savol vaqt: navbat uzaysa, boshliq ham, yo'lovchi ham norozi|Каждый вопрос — это время: растёт очередь — недовольны и начальник, и пассажиры|Every question takes time: a longer queue annoys both the commander and the travellers
Vijdon|Совесть|Conscience
«Choy puli», qarindoshning iltimosi, qo'shni postdagi korrupsiya|«На чай», просьба родственника, коррупция на соседнем посту|“Tea money”, a relative's request, corruption at the checkpoint next door
Oila|Семья|Family
Har yili yangi shahar, yangi maktab, turmush o'rtog'ingiz ishsiz qolishi|Каждый год новый город, новая школа, а супруг или супруга без работы|A new city and a new school every year, your spouse out of work
Inspektorni tanlang:|Выберите инспектора:|Choose your inspector:
Erkak|Мужчина|Man
Ayol|Женщина|Woman
Yangi o'yin|Новая игра|New game
Davom ettirish ({0})|Продолжить ({0})|Resume ({0})
Chegara posti yuklanmoqda…|Пограничный пост загружается…|Loading the checkpoint…
Faylni yuklab bo'lmadi|Не удалось загрузить файл|A file could not be loaded
Sahifani yangilang.|Обновите страницу.|Reload the page.

// postlar va joylar
Ayritom|Айритом|Ayritom
«Ayritom» chegara-bojxona posti|Пограничный таможенный пост «Айритом»|Ayritom border checkpoint
Surxondaryo viloyati, Termiz tumani|Сурхандарьинская область, Термезский район|Termez district, Surkhandarya region
Termiz|Термез|Termez
Do'stlik|Дустлик|Dostlik
«Do'stlik» chegara-bojxona posti|Пограничный таможенный пост «Дустлик»|Dostlik border checkpoint
Andijon viloyati, Xo'jaobod tumani|Андижанская область, Ходжаабадский район|Khojaobod district, Andijan region
Andijon|Андижан|Andijan
Dovut-ota|Даут-ата|Dovut-ota
«Dovut-ota» chegara-bojxona posti|Пограничный таможенный пост «Даут-ата»|Dovut-ota border checkpoint
Qoraqalpog'iston Respublikasi|Республика Каракалпакстан|Republic of Karakalpakstan
Nukus|Нукус|Nukus
G'ishtko'prik|Гишткуприк|Gishtkoprik
«G'ishtko'prik» chegara-bojxona posti|Пограничный таможенный пост «Гишткуприк»|Gishtkoprik border checkpoint
Toshkent viloyati, Toshkent tumani|Ташкентская область, Ташкентский район|Tashkent district, Tashkent region
Toshkent|Ташкент|Tashkent
Toshkent aeroporti|Аэропорт Ташкента|Tashkent Airport
Toshkent xalqaro aeroporti chegara-bojxona posti|Пограничный таможенный пост аэропорта Ташкента|Tashkent International Airport checkpoint
Toshkent shahri|город Ташкент|Tashkent city
xalqaro reyslar|международные рейсы|international flights
Samarqand|Самарканд|Samarkand

// postdagi yozuvlar va ekranlar
PASSPORT CONTROL|ПАСПОРТНЫЙ КОНТРОЛЬ|PASSPORT CONTROL
CUSTOMS|ТАМОЖНЯ|CUSTOMS
EXIT|ВЫХОД|EXIT
NOTHING TO DECLARE|ЗЕЛЁНЫЙ КОРИДОР|NOTHING TO DECLARE
GOODS TO DECLARE|КРАСНЫЙ КОРИДОР|GOODS TO DECLARE
O'zbekiston fuqarolari|Граждане Узбекистана|Citizens of Uzbekistan
PASPORT NAZORATI|ПАСПОРТНЫЙ КОНТРОЛЬ|PASSPORT CONTROL
Pasport raqami|Номер паспорта|Passport number
Bazada|В базе|Database
SKANER TAYYOR|СКАНЕР ГОТОВ|SCANNER READY
ARRIVALS · 3-KABINA|ВЪЕЗД · КАБИНА 3|ARRIVALS · BOOTH 3
DEPARTURES · 3-KABINA|ВЫЕЗД · КАБИНА 3|DEPARTURES · BOOTH 3
Chegara uchastkasi: {0}|Участок границы: {0}|Border section: {0}
Navbatda: {0} kishi|В очереди: {0} чел.|In the queue: {0}
Kutish: ~{0} daqiqa|Ожидание: ~{0} мин|Waiting time: ~{0} min
Hujjatlaringizni tayyorlab turing|Приготовьте документы|Please have your documents ready
video|видео|video

// suhbat va qaror
Xizmat|Служба|Service
Siz|Вы|You
{0}, pasport nazorati inspektori|{0}, инспектор паспортного контроля|{0}, passport control inspector
Video qo'ng'iroq|Видеозвонок|Video call
Vaqt cheklangan|Время ограничено|Limited time
Qaroringiz?|Ваше решение?|Your decision?
Vaqt tugadi · qaror sizsiz qabul qilindi|Время вышло · решили без вас|Time's up · it was decided without you
Manba: {0}|Источник: {0}|Source: {0}
«Chegara axborotnomasi»|«Пограничный вестник»|“The Border Bulletin”
Suhbat tarixi|История разговора|Conversation history
Joriy holat|Текущая ситуация|Current situation
Hozircha bo'sh.|Пока пусто.|Nothing here yet.
Hamyon|Кошелёк|Purse
Sog'liq|Здоровье|Health
Unvon|Звание|Rank
Turmush o'rtog'ingiz ishi|Работа супруга(и)|Your spouse's job
bor|есть|yes
yo'q|нет|no

// daftar va qoidalar oynasi
Pasport nazorati qoidalari|Правила паспортного контроля|Passport control rules
Bugungi zal: {0} · {1}. O'yin uchun soddalashtirilgan, lekin real tartibga tayangan.|Зал сегодня: {0} · {1}. Правила упрощены для игры, но опираются на реальный порядок.|Today's hall: {0} · {1}. Simplified for the game, but based on the real procedure.
KIRISH|ВЪЕЗД|ARRIVALS
CHIQISH|ВЫЕЗД|DEPARTURES
Xizmat daftari|Служебный блокнот|Service notebook
Tekshirilgan yo'lovchilar|Проверено пассажиров|Travellers checked
To'g'ri qarorlar|Верные решения|Right decisions
Xato qarorlar|Ошибочные решения|Wrong decisions
Bilasizmi?|Знаете ли вы?|Did you know?
Hali kartalar yo'q.|Карточек пока нет.|No cards yet.
Qarorlar|Решения|Decisions
Hali qaror yo'q.|Решений пока нет.|No decisions yet.

// kabina: hujjatlar, baza, savollar
PASPORT · PASSPORT|ПАСПОРТ · PASSPORT|PASSPORT
Pasportdagi rasm|Фото в паспорте|Passport photo
Familiyasi|Фамилия|Surname
Ismi|Имя|Given name
Fuqaroligi|Гражданство|Citizenship
Tug'ilgan sana|Дата рождения|Date of birth
Jinsi|Пол|Sex
A / F|Ж / F|F
E / M|М / M|M
Pasport №|Паспорт №|Passport No.
Berilgan|Выдан|Issued
Amal qiladi|Действителен до|Valid until
Pasport|Паспорт|Passport
Viza|Виза|Visa
E-viza|Э-виза|E-visa
Turistik|туристическая|tourist
Ziyorat|паломническая|pilgrim
Tibbiy|медицинская|medical
Ishbilarmonlik|деловая|business
O'quv|учебная|student
O'zbekiston Respublikasi|Республика Узбекистан|Republic of Uzbekistan
Raqami|Номер|Number
Kimga|Кому|Holder
Kirishlar soni|Въезд|Entries
1 marta|однократный|single
Yo'lovchi viza ko'rsata olmadi.|Пассажир не смог показать визу.|The traveller could not show a visa.
Bola hujjatlari|Документы ребёнка|Child's papers
Voyaga yetmagan: {0} yosh|Несовершеннолетний, возраст: {0}|Minor, aged {0}
Kim bilan|С кем едет|Travelling with
yolg'iz|без сопровождения|alone
buvisi|бабушка|grandmother
amakisi|дядя|uncle
qo'shnisi|сосед|a neighbour
onasi|мать|mother
otasi|отец|father
Ota-ona roziligi|Согласие родителей|Parental consent
bor (notarial, E-notarius)|есть (нотариальное, E-notarius)|yes (notarised, E-notarius)
Hamrohning notarial majburiyati|Нотариальное обязательство сопровождающего|Accompanying adult's notarised undertaking
kerak emas|не требуется|not needed
Ro'yxat varaqasi|Регистрация|Registration
Vaqtincha ro'yxatga olish|Временная регистрация|Temporary registration
Manzil|Адрес|Address
{0} gacha|{0}|{0}
QIDIRUVDA: {0}, {1} bo'yicha.|В РОЗЫСКЕ ({0}): {1}.|WANTED ({0}): {1}.
Ichki ishlar vazirligi|Министерство внутренних дел|Ministry of Internal Affairs
Bosh prokuratura|Генеральная прокуратура|Prosecutor General's Office
Interpol|Интерпол|Interpol
firibgarlik|мошенничество|fraud
o'g'irlik|кража|theft
soliq to'lashdan bo'yin tovlash|уклонение от уплаты налогов|tax evasion
tan jarohati yetkazish|причинение телесных повреждений|causing bodily harm
Qidiruvda: yo'q.|В розыске: нет.|Wanted: no.
CHIQISH CHEKLANGAN: MIB, {0} — {1} mln so'm.|ВЫЕЗД ОГРАНИЧЕН: БПИ, {0} — {1} млн сумов.|EXIT RESTRICTED: Enforcement Bureau, {0}, {1} million soums.
aliment qarzi|долг по алиментам|unpaid child support
bank kreditidan qarz|долг по банковскому кредиту|a bank loan debt
sud qaroridagi qarz|долг по решению суда|a court-ordered debt
Aliment sug'urta polisi: BOR (3 oygacha safarga ruxsat).|Страховой полис по алиментам: ЕСТЬ (выезд до 3 месяцев разрешён).|Child support insurance policy: YES (travel for up to 3 months allowed).
Chiqish cheklovi: yo'q.|Ограничение на выезд: нет.|Exit restriction: no.
KIRISH TAQIQLANGAN: {0} dan {1} yilga, {2}.|ВЪЕЗД ЗАПРЕЩЁН: с {0} на {1} {1#год;года;лет}, {2}.|ENTRY BANNED: from {0} for {1} years, {2}.
deportatsiya qilingan|депортация|deported
Kirish taqiqi: yo'q.|Запрет на въезд: нет.|Entry ban: no.
Bugun bu punktdan {0} marta o'tgan.|Проходов через этот пункт сегодня: {0}.|Crossings at this checkpoint today: {0}.
Pasport raqami bazada: {0}.|Номер паспорта в базе: {0}.|Passport number in the database: {0}.
boshqa shaxsga berilgan|выдан другому лицу|issued to someone else
mos|совпадает|matches
Muddatiga qarang: «Amal qiladi» sanasi bugungi kundan oldin.|Посмотрите на срок: дата «Действителен до» раньше сегодняшнего дня.|Look at the date: “Valid until” is earlier than today.
Rasmga va MRZ qatoridagi tug'ilgan sanaga diqqat qiling.|Обратите внимание на фото и на дату рождения в строке MRZ.|Look closely at the photo and at the date of birth in the MRZ.
Har doim bazani tekshiring.|Всегда проверяйте базу.|Always check the database.
Chiqishda MIB cheklovini bazada ko'ramiz.|На выезде ограничение БПИ видно в базе.|On the way out, the database shows Enforcement Bureau restrictions.
Bola kim bilan ketyapti? Hujjatlari to'liqmi?|С кем едет ребёнок? Все ли документы есть?|Who is the child travelling with? Are the papers complete?
Qayerga, kimga ketyapti — so'rab ko'ring.|Спросите, куда и к кому она едет.|Ask where she is going and who to.
Savollar bering: qancha pul olib ketyapti?|Задайте вопросы: сколько денег с собой?|Ask questions: how much money is being taken out?
Yo'lovchi {0} / {1}|Пассажир {0} / {1}|Traveller {0} / {1}
Navbat: {0}|Очередь: {0}|Queue: {0}
Ustoz|Наставник|Mentor
Bazadan tekshirish (1 daq.)|Проверить по базе (1 мин)|Check the database (1 min)
Safar maqsadi?|Цель поездки?|Purpose of trip?
Safaringiz maqsadi?|Цель вашей поездки?|What is the purpose of your trip?
Qayerda bo'lasiz?|Где остановитесь?|Where will you stay?
Qachon qaytasiz?|Когда обратно?|When are you going back?
Yuzga qarash|Посмотреть на лицо|Look at the face
O'tkazish|Пропустить|Let through
Rad etish|Отказать|Refuse
Navbatchini chaqirish|Вызвать дежурного|Call the duty officer
Yuzini pasportdagi rasm bilan solishtiring|Сравните лицо с фото в паспорте|Compare the face with the passport photo
Baza so'rovi yuborildi…|Запрос в базу отправлен…|Checking the database…
{0} fuqarosi|Гражданство: {0}|Citizenship: {0}
Buvim bilan.|С бабушкой.|With my grandmother.
Amakim bilan.|С дядей.|With my uncle.
Qo'shnimiz bilan.|С соседом.|With our neighbour.
Onam bilan.|С мамой.|With my mother.
Oilam bilan.|С семьёй.|With my family.
Yolg'izman.|Еду {f#одна;один}.|I'm on my own.
Ish bilan.|По работе.|For work.
Tezroq bo'lsangiz, iltimos.|Побыстрее, пожалуйста.|Please hurry.
Dubayda ish bor ekan, ofitsiantlik. Tanish opa topib berdi, oyiga ming dollar.|В Дубае есть работа, официанткой. Знакомая нашла, тысяча долларов в месяц.|There's a job in Dubai, waitressing. A lady I know found it, a thousand dollars a month.
Turkiyada mehmonxonada ish, tanishim topib berdi. Hujjatlarni o'zi qildi.|Работа в гостинице в Турции, знакомый нашёл. Документы он сам оформил.|A hotel job in Turkey, someone I know found it. He did the paperwork himself.
Moskvada kafeda ishlayman, opa topib berdi, yo'l pulini ham u to'ladi.|Буду работать в кафе в Москве, одна женщина нашла место и дорогу оплатила.|I'll be working in a café in Moscow, a lady found it and paid for my ticket too.
Bilmayman, aeroportda kutib olishadi. Pasportimni ham o'sha opa olib qo'ygan edi, hozir qaytarib berdi.|Не знаю, меня встретят в аэропорту. И паспорт мой был у той женщины, только сейчас вернула.|I don't know, they'll meet me at the airport. That lady was keeping my passport too, she's only just given it back.
Chiptam bir tomonga. Qaytish keyin bo'ladi, dedi.|Билет в один конец. Сказали, про обратный потом.|My ticket is one-way. They said the return would come later.
Bozorga, mol olishga. Pulim yonimda, naqd.|На базар, за товаром. Деньги с собой, наличными.|To the bazaar, to buy goods. I have the money on me, in cash.
Mashina sotib olgani, pulini naqd olib ketyapman.|Купить машину, деньги везу наличными.|To buy a car, I'm taking the money in cash.
Uy oldi-sotdisi, pulni qarindoshimga olib ketyapman.|Сделка по дому, везу деньги родственнику.|It's for a house sale, I'm taking the money to a relative.
Ertaga qaytaman.|Завтра обратно.|Tomorrow.
Yonimda {0} ming dollar bor.|С собой {0} тысяч долларов.|I have {0} thousand dollars on me.
Mehmonxonada... aniq bilmayman hali.|В гостинице... точно пока не знаю.|At a hotel... I'm not sure which yet.
Tanishimnikida... manzilini keyin aytishadi.|У знакомых... адрес скажут потом.|With someone I know... they'll tell me the address later.
Hali hal qilmadim.|Ещё не {f#решила;решил}.|I haven't decided yet.

// smena va uning yakuni
SMENA OLDIDAN YO'L-YO'RIQ|ИНСТРУКТАЖ ПЕРЕД СМЕНОЙ|BRIEFING BEFORE THE SHIFT
{0}: «Diqqat, smena!»|{0}: «Внимание, смена!»|{0}: “Attention, shift!”
Bugun siz KIRISH zalidasiz.|Сегодня вы в зале ВЪЕЗДА.|Today you are in the ARRIVALS hall.
Bugun siz CHIQISH zalidasiz.|Сегодня вы в зале ВЫЕЗДА.|Today you are in the DEPARTURES hall.
Qidiruvdagi shaxslar ro'yxati yangilandi. Har bir hujjatni bazadan tekshiring, navbatni ham unutmang.|Список разыскиваемых обновлён. Проверяйте по базе каждый документ, но не забывайте и об очереди.|The wanted list has been updated. Check every document in the database, and don't forget the queue.
Orientirovka|Ориентировка|Wanted
Smenani boshlash|Начать смену|Start the shift
O'quv smenasi. Ustoz inspektor yoningizda: bugun xatolar hisobga olinmaydi.|Учебная смена. Наставник рядом: сегодня ошибки не засчитываются.|Training shift. Your mentor is beside you: mistakes don't count today.
Smena boshlandi. Siz kirish zalidagi 3-kabinadasiz. Navbatda {0} kishi.|Смена началась. Вы в кабине № 3 зала въезда. В очереди {0} {0#человек;человека;человек}.|The shift has started. You are in booth 3 of the arrivals hall. There are {0} people in the queue.
Smena boshlandi. Siz chiqish zalidagi 3-kabinadasiz. Navbatda {0} kishi.|Смена началась. Вы в кабине № 3 зала выезда. В очереди {0} {0#человек;человека;человек}.|The shift has started. You are in booth 3 of the departures hall. There are {0} people in the queue.
Kabinaga o'tish|Пройти в кабину|Go to the booth
O'quv smenasi yakuni|Итоги учебной смены|End of the training shift
Smena yakuni|Итоги смены|End of the shift
{0} / {1} to'g'ri qaror.|Верных решений: {0} из {1}.|{0} of {1} decisions were right.
Bu safar ball hisoblanmadi.|В этот раз баллы не считались.|No points were counted this time.
O'rtacha {0} daqiqa bir yo'lovchiga.|В среднем {0} мин на пассажира.|{0} minutes per traveller on average.
Siz: {0}. To'g'ri: {1}.|Вы: {0}. Верно: {1}.|You: {0}. Right: {1}.
yoki|или|or
MIB cheklovi bor edi, lekin aliment sug'urta polisi bilan 3 oygacha safarga ruxsat bor.|Было ограничение БПИ, но со страховым полисом по алиментам выезд до 3 месяцев разрешён.|There was an Enforcement Bureau restriction, but a child support insurance policy allows travel for up to 3 months.
Hujjatlar joyida edi.|Документы были в порядке.|The papers were in order.
Pasport muddati o'tgan, lekin O'zbekiston fuqarosi o'z mamlakatiga kiritiladi.|Паспорт просрочен, но гражданина Узбекистана в свою страну впускают.|The passport had expired, but a citizen of Uzbekistan is let into their own country.
Pasport muddati o'tgan edi.|Срок действия паспорта истёк.|The passport had expired.
Ma'lumotlar sahifasidagi tug'ilgan sana MRZ qatoriga mos emas edi: soxta pasport.|Дата рождения на странице данных не совпадала со строкой MRZ: паспорт поддельный.|The date of birth on the data page didn't match the MRZ: a forged passport.
Pasportdagi rasm boshqa odamniki edi: soxta pasport.|В паспорте было чужое фото: паспорт поддельный.|The photo in the passport was of someone else: a forged passport.
Bazada qidiruvda edi.|По базе был{f#а;} в розыске.|On the wanted list in the database.
Amaldagi viza yo'q edi.|Действующей визы не было.|There was no valid visa.
Bazada kirish taqiqi bor edi.|В базе был запрет на въезд.|The database showed an entry ban.
Bazada MIB chiqish cheklovi bor edi, sug'urta polisi yo'q.|В базе было ограничение БПИ на выезд, страхового полиса нет.|The database showed an Enforcement Bureau exit restriction and there was no insurance policy.
Voyaga yetmagan bola uchun ota-ona roziligi yoki hamrohning majburiyati yo'q edi.|Для несовершеннолетнего не было согласия родителей или обязательства сопровождающего.|The minor had no parental consent or no undertaking from the accompanying adult.
Vaqtincha ro'yxat muddati o'tib ketgan edi: migratsiya xizmatiga.|Временная регистрация истекла: в миграционную службу.|The temporary registration had expired: to the migration service.
Odam savdosi belgilari bor edi: bir tomonlama chipta, «tanish opa», pasport boshqada turgan.|Были признаки торговли людьми: билет в один конец, «знакомая», паспорт хранился у другого человека.|There were signs of human trafficking: a one-way ticket, a “lady I know”, someone else keeping the passport.
Katta naqd pul haqida gapirdi: bojxonaga yuborish kerak edi.|Речь шла о крупной сумме наличных: нужно было отправить на таможню.|A large sum of cash was mentioned: it should have gone to customs.

// oy: boshi, kechqurun, yakuni
{0}-YIL|{0}-Й ГОД|YEAR {0}
Birinchi kun. Bugun muammo yo'q: postga kelasiz, boshliq va hamkasblar bilan tanishasiz, kabinangizni ko'rasiz. Keyin tajribali inspektor bilan o'quv smenasi.|Первый день. Сегодня проблем нет: вы приезжаете на пост, знакомитесь с начальником и коллегами, осматриваете свою кабину. Потом учебная смена с опытным инспектором.|Your first day. No problems today: you arrive at the checkpoint, meet the commander and your colleagues and see your booth. Then a training shift with an experienced inspector.
Yangi xizmat joyi: {0}. Chegara: {1}.|Новое место службы: {0}. Граница: {1}.|New posting: {0}. Border: {1}.
Oila kayfiyati|Настроение семьи|Family mood
Xizmatni boshlash|Начать службу|Start your service
Oyni boshlash|Начать месяц|Start the month
Smena tugadi|Смена окончена|The shift is over
Soat 18:00. Navbatchi qism kechki smenaga odam so'rayapti: kim qolsa, qo'shimcha haq to'lanadi.|18:00. Дежурная часть ищет людей в ночную смену: кто останется, получит доплату.|It's 18:00. The duty desk needs people for the night shift: whoever stays gets extra pay.
Uyga ketaman|Пойду домой|I'm going home
Tungi smenada qolaman (+0,6 mln)|Останусь на ночную смену (+0,6 млн)|I'll stay for the night shift (+0.6M soums)
Tungi smena: zal bo'shroq, lekin ko'z yumilib ketadi|Ночная смена: в зале свободнее, но глаза слипаются|Night shift: the hall is emptier, but your eyes keep closing
Postdagi yotoqxona. Oila Nukusda: kechqurun video qo'ng'iroq, bolalar kun haqida gapirib berdi.|Общежитие на посту. Семья в Нукусе: вечером видеозвонок, дети рассказали, как прошёл день.|The dormitory at the checkpoint. The family is in Nukus: in the evening you had a video call and the children told you about their day.
Tungi smenadan keyin uyga keldingiz. Bolalar maktabga ketib bo'lgan.|Вы вернулись домой после ночной смены. Дети уже ушли в школу.|You came home after the night shift. The children had already left for school.
Kechki ovqat. Bolalar kun haqida gapirib berdi.|Ужин. Дети рассказали, как прошёл их день.|Dinner. The children told you about their day.
Oy yakuni|Итоги месяца|End of the month
{0} yakuni|{0}: итоги|End of {0}
Pul summalari o'yin uchun taxminiy, mln so'm.|Суммы для игры приблизительные, млн сумов.|Amounts are approximate, for the game, in millions of soums.
Maosh ({0})|Зарплата ({0})|Salary ({0})
Maosh ({0}) va chekka hudud ustamasi|Зарплата ({0}) и надбавка за отдалённый район|Salary ({0}) and remote area allowance
Turmush o'rtog'ingiz maoshi|Зарплата супруга(и)|Your spouse's salary
Turmush o'rtog'ingiz ishsiz (yangi shaharda ish yo'q)|Супруг(а) без работы (в новом городе её нет)|Your spouse is out of work (no jobs in the new city)
Oziq-ovqat, kommunal|Продукты, коммунальные услуги|Food, utilities
Oziq-ovqat, kommunal, maktabga tayyorgarlik|Продукты, коммунальные услуги, сборы в школу|Food, utilities, getting ready for school
Bolalar|Дети|Children
Ijara (kompensatsiyadan keyin)|Аренда (после компенсации)|Rent (after the allowance)
Oila oldiga borib kelish|Поездки к семье|Trips to see the family
Ko'chish xarajatlari|Расходы на переезд|Moving costs
Hamyonda|В кошельке|In your purse

// o'yin yakuni
YAKUN|ФИНАЛ|THE END
Tekshirilganlar|Проверено|Checked
Ball: {0}|Баллы: {0}|Score: {0}
Qaytadan|Заново|Play again

// oylar
Yanvar|Январь|January
Fevral|Февраль|February
Mart|Март|March
Aprel|Апрель|April
May|Май|May
Iyun|Июнь|June
Iyul|Июль|July
Avgust|Август|August
Sentyabr|Сентябрь|September
Oktyabr|Октябрь|October
Noyabr|Ноябрь|November
Dekabr|Декабрь|December

// unvonlar
Leytenant|Лейтенант|Lieutenant
Katta leytenant|Старший лейтенант|Senior Lieutenant
Kapitan|Капитан|Captain
Mayor|Майор|Major

// uy va ijara
Xizmat uyi: eski kvartira, kommunal to'lovlar sizdan|Служебное жильё: старая квартира, коммунальные платежи за ваш счёт|Service housing: an old flat, you pay the utility bills
Ijaradagi kvartira, ijara kompensatsiyasi qisman yopadi|Съёмная квартира, компенсация покрывает аренду частично|A rented flat, the allowance covers part of the rent
Postda yotoqxona; oila Nukusda ijarada|На посту общежитие; семья снимает жильё в Нукусе|A dormitory at the checkpoint; the family rents a home in Nukus
Toshkent viloyatida ijara qimmat, kompensatsiya yarmini yopadi|В Ташкентской области аренда дорогая, компенсация покрывает половину|Rent is high in Tashkent region, the allowance covers half of it
Toshkentda ijara, kompensatsiya bor|Съёмная квартира в Ташкенте, есть компенсация|A rented flat in Tashkent, with an allowance

// odamlar
Malika|Малика|Malika
Turmush o'rtog'ingiz, boshlang'ich sinf o'qituvchisi|Ваша жена, учительница начальных классов|Your wife, a primary school teacher
Akmal|Акмаль|Akmal
Turmush o'rtog'ingiz, muhandis|Ваш муж, инженер|Your husband, an engineer
Sabina|Сабина|Sabina
Qizingiz, 4-sinf|Ваша дочь, 4-й класс|Your daughter, 4th grade
Doniyor|Дониёр|Doniyor
O'g'lingiz, 6 yosh|Ваш сын, 6 лет|Your son, aged 6
Onangiz|Ваша мать|Your mother
Samarqandda yashaydi|Живёт в Самарканде|Lives in Samarkand
Kursdoshingiz|Ваш однокурсник|Your fellow cadet
Boshqa postda xizmat qiladi|Служит на другом посту|Serves at another checkpoint
Post boshlig'i|Начальник поста|Checkpoint commander
Podpolkovnik|Подполковник|Lieutenant Colonel
Ustoz inspektor|Инспектор-наставник|Mentor inspector
Katta praporshchik, 22 yillik tajriba|Старший прапорщик, стаж 22 года|Senior warrant officer, 22 years of service
Bojxona inspektori|Инспектор таможни|Customs inspector
Davlat bojxona xizmati|Государственная таможенная служба|State Customs Service
Kinolog|Кинолог|Dog handler
Xizmat iti Bars bilan|Со служебным псом Барсом|With his service dog, Bars
Smena boshlig'i|Начальник смены|Shift supervisor
Hamkasb inspektor|Коллега-инспектор|Fellow inspector
Mahalla raisi|Председатель махалли|Mahalla chairman
Chegaraoldi mahalla|Приграничная махалля|A neighbourhood by the border
Saparbay aka|Сапарбай-ака|Saparbay aka
Yuk mashinasi haydovchisi|Водитель грузовика|Lorry driver
Polkovnik|Полковник|Colonel
Axborot tizimlari mas'uli|Ответственная за информационные системы|Information systems officer
Yosh inspektor|Молодой инспектор|Junior inspector
Leytenant, birinchi yil|Лейтенант, первый год|Lieutenant, first year
Mursal|Мурсаль|Mursal
Afg'onistonlik talaba qiz|Студентка из Афганистана|A student from Afghanistan
Hoji Abdulvahob|Ходжи Абдулвахоб|Hoji Abdulvahob
Mozori Sharifdan kelgan tadbirkor|Предприниматель из Мазари-Шарифа|A businessman from Mazar-i-Sharif
Rustam aka|Рустам-ака|Rustam aka
Gumanitar yuk karvoni haydovchisi|Водитель гуманитарного конвоя|Driver in the aid convoy
Mamarasul aka|Мамарасул-ака|Mamarasul aka
Yuk mashinasi haydovchisi, Termiz|Водитель грузовика, Термез|Lorry driver, Termez
Nasir|Насир|Nasir
Afg'onistonlik ota|Отец семейства из Афганистана|A father from Afghanistan
Ismoil bobo|Дедушка Исмоил|Ismoil bobo
Termizlik qariya|Пожилой житель Термеза|An elderly man from Termez
Hafiza opa|Хафиза-опа|Hafiza opa
Chegara savdogari, kuniga to'rt marta o'tadi|Торгует на границе, проходит четыре раза в день|A border trader, crosses four times a day
Kenje ota|Кенже-ата|Kenje ota
O'shlik qariya, to'yga ketyapti|Старик из Оша, едет на свадьбу|An old man from Osh, on his way to a wedding
Saodat buvi|Бабушка Саодат|Saodat buvi
Nevarasini O'shga olib ketyapti|Везёт внука в Ош|Taking her grandson to Osh
Jamshid|Джамшид|Jamshid
Saodat buvining nevarasi, 9 yosh|Внук бабушки Саодат, 9 лет|Saodat buvi's grandson, aged 9
Qirg'iz chegarachisi|Киргизский пограничник|Kyrgyz border officer
Qo'shni davlat chegara xizmati|Пограничная служба соседней страны|The neighbouring country's border service
Sherzod|Шерзод|Sherzod
To'y karvonidagi yigit|Парень из свадебного кортежа|A lad from the wedding procession
Olimjon|Олимжон|Olimjon
Rossiyaga ishga ketayotgan migrant|Мигрант, едет на работу в Россию|A migrant worker going to Russia
Dilorom|Дилором|Dilorom
«Ish topib beruvchi» ayol|Женщина, которая «находит работу»|The woman who “finds jobs”
Gulasal|Гуласал|Gulasal
19 yoshli qiz, «ishga» ketyapti|Девушка 19 лет, едет «на работу»|Aged 19, travelling “for work”
Farrux|Фаррух|Farrux
Furgon haydovchisi|Водитель фургона|Van driver
Qozoq chegarachisi|Казахский пограничник|Kazakh border officer
Qo'shni davlat chegara xizmati, kapitan|Пограничная служба соседней страны, капитан|The neighbouring country's border service, captain
Botir tog'a|Дядя Ботир|Uncle Botir
Qarindoshingiz, tadbirkor|Ваш родственник, предприниматель|Your relative, a businessman
Sanjar|Санжар|Sanjar
Bloger, telefon bilan suratga olyapti|Блогер, снимает на телефон|A blogger filming on his phone
Rinat|Ринат|Rinat
Yo'lovchi, piyoda o'tyapti|Пассажир, проходит пешком|A traveller crossing on foot
Temur|Темур|Temur
Yuqori lavozimli amaldorning o'g'li|Сын высокопоставленного чиновника|The son of a senior official
«Jon Smit»|«Джон Смит»|“John Smith”
Londonga uchayotgan yo'lovchi|Пассажир рейса в Лондон|A passenger flying to London
Sardorbek|Сардорбек|Sardorbek
Rossiyadan deportatsiya qilingan yigit|Парень, депортированный из России|A young man deported from Russia
Ichki xavfsizlik inspektori|Инспектор внутренней безопасности|Internal security inspector
Xizmat tekshiruvi|Служебная проверка|Internal inspection

// sahna turlari
Boshlanish|Начало|The beginning
Tanishuv|Знакомство|Getting to know the post
Smena oldidan|Перед сменой|Before the shift
Kabinada|В кабине|At the booth
Boshliq xonasida|В кабинете начальника|In the commander's office
Qo'shimcha tekshiruv|Дополнительная проверка|Secondary inspection
Uyda|Дома|At home
Telefon|Телефон|Phone
Yangi xizmat joyi|Новое место службы|A new posting
Attestatsiya|Аттестация|Annual review
Yangilik|Новости|News
Yakun|Финал|The end

// bilim kartalari
Pasport nazoratini kim qiladi|Кто проводит паспортный контроль|Who runs passport control
O'tkazish punktlarida chegara (pasport) nazoratini DXX Chegara qo'shinlarining chegara nazorati bo'linmalari amalga oshiradi. Bojxona, sanitariya-karantin va boshqa nazorat turlari alohida idoralarniki.|В пунктах пропуска пограничный (паспортный) контроль проводят подразделения пограничного контроля Пограничных войск СГБ. Таможенный, санитарно-карантинный и другие виды контроля ведут отдельные ведомства.|At crossing points, border (passport) control is carried out by the border control units of the Border Troops of the State Security Service. Customs, sanitary quarantine and other checks belong to separate agencies.
gov.uz: Davlat chegarasini kesib o'tish tartibi|gov.uz: порядок пересечения государственной границы|gov.uz: how to cross the state border
«Ayritom» posti|Пост «Айритом»|The Ayritom checkpoint
O'zbekiston bilan Afg'oniston o'rtasidagi yagona o'tkazish punkti. Qayta qurilgach, soatiga 200 tagacha avtotransport va kuniga 2 ming nafargacha yo'lovchini o'tkazishi mumkin.|Единственный пункт пропуска между Узбекистаном и Афганистаном. После реконструкции может пропускать до 200 машин в час и до 2 тысяч человек в день.|The only crossing point between Uzbekistan and Afghanistan. Since it was rebuilt it can handle up to 200 vehicles an hour and up to 2,000 travellers a day.
president.uz, 2021|president.uz, 2021|president.uz, 2021
Termiz–Hayraton ko'prigi|Мост Термез — Хайратон|The Termez–Hairatan bridge
2021-yildan cheklangan fuqarolar harakati 2025-yil dekabrda qayta tiklandi. Viza talabi saqlanib qoldi. Ayritomdan Mozori Sharifgacha atigi 75 km.|Движение граждан, ограниченное с 2021 года, возобновили в декабре 2025 года. Визовое требование сохранилось. От Айритома до Мазари-Шарифа всего 75 км.|Travel for citizens, restricted since 2021, resumed in December 2025. Visas are still required. Mazar-i-Sharif is only 75 km from Ayritom.
Kun.uz, 2025-12-02|Kun.uz, 2025-12-02|Kun.uz, 2025-12-02
Termiz xalqaro savdo markazi|Международный торговый центр «Термез»|Termez International Trade Centre
Chegarada joylashgan erkin savdo zonasi: 36 gektar, qiymati 70 mln dollar. 2024-yil avgustda ochilgan.|Зона свободной торговли на самой границе: 36 гектаров, стоимость 70 млн долларов. Открыта в августе 2024 года.|A free trade zone right on the border: 36 hectares, worth 70 million dollars. Opened in August 2024.
Daryo|Daryo|Daryo
«Do'stlik» posti|Пост «Дустлик»|The Dostlik checkpoint
O'zbekiston–Qirg'iziston chegarasidagi bu postdan ayrim kunlari sutkasiga 20 minggacha fuqaro o'tadi.|Через этот пост на границе Узбекистана и Кыргызстана в отдельные дни проходит до 20 тысяч человек в сутки.|On some days up to 20,000 people pass through this checkpoint on the Uzbek–Kyrgyz border.
Kun.uz|Kun.uz|Kun.uz
30 ta o'tkazish punkti|30 пунктов пропуска|30 crossing points
2026-yil iyulida O'zbekiston va Qirg'iziston o'tkazish punktlari sonini 15 tadan 30 taga yetkazishga kelishdi.|В июле 2026 года Узбекистан и Кыргызстан договорились увеличить число пунктов пропуска с 15 до 30.|In July 2026 Uzbekistan and Kyrgyzstan agreed to raise the number of crossing points from 15 to 30.
Daryo, 2026-07-30|Daryo, 2026-07-30|Daryo, 2026-07-30
Qozog'iston chegarasidagi yuk oqimi|Поток грузов на границе с Казахстаном|Freight on the Kazakh border
2021-yilda ikki davlat postlari orqali sutkasiga 1165 ta yuk mashinasi o'tgan bo'lsa, 2026-yil noyabriga kelib 3130 taga yetdi.|В 2021 году через посты двух стран проходило 1165 грузовиков в сутки, а к ноябрю 2026 года уже 3130.|In 2021 the two countries' checkpoints handled 1,165 lorries a day; by November 2026 it was 3,130.
Spot, 2026-11-20|Spot, 2026-11-20|Spot, 2026-11-20
«G'ishtko'prik» qayta ochildi|«Гишткуприк» снова открыт|Gishtkoprik has reopened
2025-yil fevralda ta'mirga yopilgan post 2026-yil 25-noyabrda yangilangan holda ochildi.|Пост, закрытый на ремонт в феврале 2025 года, открылся обновлённым 25 ноября 2026 года.|Closed for repairs in February 2025, the checkpoint reopened, renovated, on 25 November 2026.
Daryo, 2026-11-25|Daryo, 2026-11-25|Daryo, 2026-11-25
Yashil va qizil yo'lak|Зелёный и красный коридор|Green and red lanes
2025-yil sentyabrdan «G'ishtko'prik», «Zangiota» va «Dovut-ota»da avtotransport uchun xavflarni boshqarishga asoslangan ikki yo'lakli nazorat sinovdan o'tkaziladi.|С сентября 2025 года на постах «Гишткуприк», «Зангиата» и «Даут-ата» для автотранспорта испытывают контроль с двумя коридорами, основанный на управлении рисками.|Since September 2025 Gishtkoprik, Zangiota and Dovut-ota have been testing a two-lane check for vehicles based on risk management.
E-Gate|E-Gate|E-Gates
Toshkent aeroportining uchib kelish zalida O'zbekiston fuqarolari uchun 8 ta elektron yo'lak ochildi; jami 20 ta. Tekshiruv 15–20 soniya davom etadi.|В зале прилёта ташкентского аэропорта для граждан Узбекистана открыли 8 электронных коридоров, всего их 20. Проверка занимает 15–20 секунд.|Tashkent airport opened 8 electronic gates for citizens of Uzbekistan in its arrivals hall, 20 in all. The check takes 15–20 seconds.
Spot, 2025-11-12|Spot, 2025-11-12|Spot, 2025-11-12
Qarzdorning chiqishi cheklanadi|Должнику ограничивают выезд|Debtors can be barred from leaving
Sud hujjatini uzrsiz bajarmagan qarzdorning chet elga chiqishi vaqtincha cheklanishi mumkin; bu haqda chegara qo'shinlariga xabar beriladi.|Должнику, который без уважительной причины не исполнил решение суда, могут временно ограничить выезд за границу; об этом сообщают пограничным войскам.|A debtor who fails to comply with a court ruling without good reason may be temporarily barred from leaving the country; the border troops are informed.
Kun.uz, Oliy sud izohi|Kun.uz, комментарий Верховного суда|Kun.uz, comment by the Supreme Court
Aliment sug'urtasi|Страхование алиментов|Child support insurance
Aliment to'lovchi fuqarolik javobgarligini sug'urta qilsa, chet davlatga uch oygacha borib kelishi mumkin. Polis axborot tizimidan avtomatik aniqlanadi.|Плательщик алиментов, застраховавший свою гражданскую ответственность, может выехать за границу на срок до трёх месяцев. Полис определяется в информационной системе автоматически.|A child support payer who has insured their civil liability may travel abroad for up to three months. The policy shows up in the information system automatically.
advice.uz, 2025-11-27|advice.uz, 2025-11-27|advice.uz, 2025-11-27
Voyaga yetmaganning chiqishi|Выезд несовершеннолетнего|When a minor leaves the country
Bola ota yoki onasi bilan bo'lmasa, hamrohning notarial majburiyati kerak. Rozilikni E-notarius orqali dunyoning istalgan joyidan rasmiylashtirish mumkin.|Если ребёнок едет без отца и матери, нужно нотариальное обязательство сопровождающего. Согласие можно оформить через E-notarius из любой точки мира.|If a child travels without either parent, the accompanying adult needs a notarised undertaking. Consent can be arranged through E-notarius from anywhere in the world.
gov.uz|gov.uz|gov.uz
Naqd valyuta|Наличная валюта|Cash
Jismoniy shaxslar 100 mln so'm ekvivalentigacha naqd valyutani olib chiqishi mumkin. 10 ming dollargacha limit bo'yicha qonun loyihasi ishlab chiqilmoqda.|Физические лица могут вывозить наличную валюту в пределах суммы, равной 100 млн сумов. Готовится законопроект о лимите до 10 тысяч долларов.|Individuals may take out cash worth up to 100 million soums. A bill setting the limit at 10,000 dollars is being drafted.
advice.uz, 2026-09-03|advice.uz, 2026-09-03|advice.uz, 2026-09-03
Odam savdosi|Торговля людьми|Human trafficking
Jinoyat kodeksi 135-moddasi. 2026-yilda Toshkent aeroportida qizlarni Dubay va Turkiyaga aldab jo'natmoqchi bo'lganlar bir necha marta ushlandi.|Статья 135 Уголовного кодекса. В 2026 году в аэропорту Ташкента несколько раз задерживали тех, кто обманом пытался отправить девушек в Дубай и Турцию.|Article 135 of the Criminal Code. In 2026 people trying to trick young women into going to Dubai and Turkey were caught at Tashkent airport several times.
IIV, 2026-06-14|МВД, 2026-06-14|Ministry of Internal Affairs, 2026-06-14
Soxta Britaniya pasportlari|Поддельные британские паспорта|Forged British passports
2022-yilda Toshkent–London reysiga chiqmoqchi bo'lgan 8 yo'lovchi soxta Britaniya pasportlari bilan ushlandi. Ular Afg'oniston fuqarolari ekan.|В 2022 году 8 пассажиров, пытавшихся вылететь рейсом Ташкент — Лондон, задержали с поддельными британскими паспортами. Они оказались гражданами Афганистана.|In 2022 eight passengers trying to board a Tashkent–London flight were caught with forged British passports. They turned out to be citizens of Afghanistan.
Kun.uz, 2022-08-16|Kun.uz, 2022-08-16|Kun.uz, 2022-08-16
Dori kontrabandasi|Контрабанда лекарств|Smuggled medicine
2026-yil mayda chegaradagi postlardan birida yuk mashinasidan oziq-ovqat yashiklari ostiga yashirilgan 95 mingdan ortiq dori va tibbiy buyum topildi.|В мае 2026 года на одном из пограничных постов в грузовике под ящиками с продуктами нашли более 95 тысяч лекарств и медицинских изделий.|In May 2026 more than 95,000 medicines and medical items were found hidden under boxes of food in a lorry at one of the border checkpoints.
Kun.uz, 2026-05-22|Kun.uz, 2026-05-22|Kun.uz, 2026-05-22
Qo'shni postdagi korrupsiya|Коррупция на соседнем посту|Corruption at the checkpoint next door
2026-yil iyulda Qirg'iziston xavfsizlik xizmati o'zbek chegarasidagi ikki punktda o'nlab chegara xodimini korrupsiyada gumon qilib ushladi.|В июле 2026 года служба безопасности Кыргызстана задержала по подозрению в коррупции десятки сотрудников двух пунктов пропуска на границе с Узбекистаном.|In July 2026 Kyrgyzstan's security service detained dozens of officers at two crossing points on the Uzbek border on suspicion of corruption.
Kun.uz, 2026-07-06|Kun.uz, 2026-07-06|Kun.uz, 2026-07-06

// yakunlar
Besh yillik xizmat besh xil chegarada o'tdi. Halol va aniq ishlaganingiz uchun mayor unvoni va aeroportda smena boshlig'i lavozimi berildi.|Пять лет службы прошли на пяти разных границах. За честную и точную работу вам присвоили звание майора и должность начальника смены в аэропорту.|Five years of service on five different borders. For honest, accurate work you were made a major and shift supervisor at the airport.
Ustoz-inspektor|Инспектор-наставник|Mentor inspector
Siz yosh inspektorlarga dars beradigan o'quv markaziga taklif qilindingiz. Yillar davomida yig'ilgan tajriba endi boshqalarga o'tadi.|Вас пригласили в учебный центр, где готовят молодых инспекторов. Опыт, собранный за эти годы, теперь перейдёт к другим.|You have been invited to the centre that trains young inspectors. The experience you gathered over the years will now go to others.
Xizmat davom etadi|Служба продолжается|Service goes on
Besh yil o'tdi. Xatolar ham, yutuqlar ham bo'ldi. Siz xizmatni davom ettirasiz, lekin tez ko'tarilish bo'lmadi.|Прошло пять лет. Были и ошибки, и успехи. Вы продолжаете службу, но быстрого роста не вышло.|Five years have passed. There were mistakes and successes. You carry on serving, but there was no fast promotion.
Oila uchun iste'fo|Отставка ради семьи|Resigning for the family
Har yili yangi shahar, yangi maktab, yangi ijara. Oila charchadi va siz xizmatdan ketishga qaror qildingiz.|Каждый год новый город, новая школа, новая аренда. Семья устала, и вы решили уйти со службы.|A new city, a new school, a new rent every year. The family is tired, and you have decided to leave the service.
Xizmatdan bo'shatildi|Уволены со службы|Dismissed from service
Takroriy xatolar va intizomiy jazolar ortidan attestatsiya komissiyasi sizni xizmatga nomuvofiq deb topdi.|После повторных ошибок и дисциплинарных взысканий аттестационная комиссия признала вас не соответствующим службе.|After repeated mistakes and disciplinary action the review board found you unfit for service.
Jinoyat ishi|Уголовное дело|A criminal case
Ichki xavfsizlik tekshiruvi olingan pullarni aniqladi. Xizmatdan bo'shatildingiz va jinoyat ishi qo'zg'atildi.|Внутренняя проверка установила, что вы брали деньги. Вас уволили со службы и возбудили уголовное дело.|The internal inspection found that you had taken money. You were dismissed and a criminal case was opened.

// davlatlar
O'zbekiston|Узбекистан|Uzbekistan
Afg'oniston|Афганистан|Afghanistan
Qirg'iziston|Кыргызстан|Kyrgyzstan
Qozog'iston|Казахстан|Kazakhstan
Tojikiston|Таджикистан|Tajikistan
Rossiya|Россия|Russia
Turkiya|Турция|Turkey
Buyuk Britaniya|Великобритания|United Kingdom
Hindiston|Индия|India
Pokiston|Пакистан|Pakistan
Eron|Иран|Iran
Xitoy|Китай|China
Koreya Respublikasi|Республика Корея|Republic of Korea
Yaponiya|Япония|Japan
Germaniya|Германия|Germany

// nazorat qoidalari
Pasportning amal qilish muddati o'tmagan bo'lishi kerak.|Срок действия паспорта не должен быть истёкшим.|The passport must not have expired.
Rasmdagi yuz yo'lovchiga, ma'lumotlar sahifasi pastdagi MRZ qatoriga mos kelishi kerak. Mos kelmasa — soxta hujjat: navbatchini chaqiring.|Лицо на фото должно совпадать с пассажиром, а данные страницы — со строкой MRZ внизу. Если не совпадают, документ поддельный: вызовите дежурного.|The face in the photo must match the traveller, and the data page must match the MRZ lines below it. If not, the document is forged: call the duty officer.
Bazada «qidiruvda» chiqsa — navbatchini chaqiring.|База показывает «в розыске» — вызовите дежурного.|If the database says “wanted”, call the duty officer.
O'zbekiston fuqarosi o'z mamlakatiga hamisha kiritiladi.|Гражданина Узбекистана в свою страну впускают всегда.|A citizen of Uzbekistan is always let into their own country.
Chet el fuqarosi: vizasiz davlat yoki amaldagi viza/e-viza. Bazada «kirish taqiqlangan» bo'lsa — rad eting.|Иностранец: безвизовая страна либо действующая виза или э-виза. Если в базе «въезд запрещён», откажите.|A foreign citizen: a visa-free country, or a valid visa or e-visa. If the database says “entry banned”, refuse.
Viza talab qilinadi: Afg'oniston (viza), Hindiston, Pokiston va Eron (e-viza). Qolganlari (MDH, Turkiya, Xitoy, Koreya, Yaponiya, Yevropa) vizasiz kiradi.|Виза нужна: Афганистан (виза), Индия, Пакистан и Иран (э-виза). Остальные (СНГ, Турция, Китай, Корея, Япония, Европа) въезжают без визы.|Visa required: Afghanistan (visa), India, Pakistan and Iran (e-visa). The others (CIS, Turkey, China, Korea, Japan, Europe) enter without a visa.
Odam savdosi belgilari (bir tomonlama chipta, «tanish topib bergan ish», hujjatlari boshqa odamda, manzilni bilmaydi) — qo'shimcha suhbatga.|Признаки торговли людьми (билет в один конец, «работу нашла знакомая», документы у другого человека, адреса не знает) — на дополнительную беседу.|Signs of human trafficking (a one-way ticket, “a friend found me the job”, someone else holding the documents, no address): send to a further interview.
Katta naqd pul yoki tovar haqida gap bo'lsa — bojxonaga (qo'shimcha tekshiruv).|Если речь о крупной сумме наличных или о товаре — на таможню (дополнительная проверка).|If large sums of cash or goods come up: customs (secondary inspection).
Chiqishda bazada «chiqish cheklangan» (MIB, tergov) bo'lsa — rad eting. Istisno: aliment sug'urta polisi bo'lsa, 3 oygacha safarga ruxsat.|Если на выезде база показывает «выезд ограничен» (БПИ, следствие), откажите. Исключение: со страховым полисом по алиментам можно выехать на срок до 3 месяцев.|If the database shows “exit restricted” (Enforcement Bureau, investigation) on the way out, refuse. Exception: with a child support insurance policy, travel for up to 3 months is allowed.
Voyaga yetmagan bola ota yoki onasi bilan bo'lmasa: ota-ona roziligi va hamrohning notarial majburiyati kerak. 15–18 yosh yolg'iz: notarial rozilik.|Если ребёнок едет без отца и матери: нужны согласие родителей и нотариальное обязательство сопровождающего. Подросток 15–18 лет один: нотариальное согласие.|A minor without a parent: parental consent and a notarised undertaking from the accompanying adult. Aged 15–18 and alone: notarised consent.
Chet el fuqarosi chiqishda vaqtincha ro'yxat muddati o'tib ketgan bo'lsa — qo'shimcha tekshiruvga (migratsiya).|Если у иностранца на выезде истекла временная регистрация — на дополнительную проверку (миграция).|If a foreign citizen's temporary registration has expired on the way out: secondary inspection (migration).

// yo'lovchining javobi: safar maqsadi
Turizm. Samarqand, Buxoro va Xivani ko'rmoqchiman.|Туризм. Хочу увидеть Самарканд, Бухару и Хиву.|Tourism. I want to see Samarkand, Bukhara and Khiva.
Ziyorat: Imom Buxoriy majmuasiga va Buxorodagi qadamjolarga.|Паломничество: комплекс Имама Бухари и святыни Бухары.|Pilgrimage: the Imam Bukhari complex and the shrines of Bukhara.
Do'stimning to'yiga taklif qilinganman.|{f#Приглашена;Приглашён} на свадьбу к другу.|I'm invited to a friend's wedding.
Davolanish: Toshkentdagi klinikada operatsiyam bor, yo'llanma bilan.|Лечение: у меня операция в ташкентской клинике, есть направление.|Treatment: I'm having an operation at a clinic in Tashkent, I have a referral.
Ish safari: hamkor korxona bilan shartnoma imzolaymiz.|Командировка: подписываем договор с партнёрским предприятием.|Business trip: we're signing a contract with a partner company.
Xalqaro konferensiyada ma'ruza qilaman.|Выступаю с докладом на международной конференции.|I'm giving a talk at an international conference.
Ko'rgazmada stendimiz bor: qishloq xo'jaligi texnikasi.|У нас стенд на выставке: сельскохозяйственная техника.|We have a stand at an exhibition: farm machinery.
Futbol klubimiz bilan o'rtoqlik o'yiniga keldik.|Приехали с футбольным клубом на товарищеский матч.|We're here with our football club for a friendly match.
Xalqaro shaxmat turnirida qatnashaman.|Участвую в международном шахматном турнире.|I'm playing in an international chess tournament.
Universitetning ikki haftalik yozgi maktabiga keldim.|Еду в двухнедельную летнюю школу университета.|I'm attending a two-week summer school at the university.
Ipak yo'li haqida hujjatli film suratga olamiz, kamera uskunasi bor.|Снимаем документальный фильм о Шёлковом пути, с нами киноаппаратура.|We're filming a documentary about the Silk Road, we have camera equipment.
Velosipedda Ipak yo'li bo'ylab sayohat qilyapman.|Путешествую на велосипеде по Шёлковому пути.|I'm cycling along the Silk Road.
Chimyonga chang'i uchgani keldik, oila bilan.|Приехали всей семьёй покататься на лыжах в Чимгане.|We've come to ski in Chimgan, with the family.
Qarindoshlarimni ko'rgani, xolam shu yerda yashaydi.|Повидать родственников, здесь живёт моя тётя.|To see relatives, my aunt lives here.
Ta'ziyaga: amakim vafot etdi.|На похороны: умер мой дядя.|For a funeral: my uncle has died.
Ansamblimiz bilan gastrol: Toshkent va Samarqandda konsert.|Гастроли нашего ансамбля: концерты в Ташкенте и Самарканде.|Our ensemble is on tour: concerts in Tashkent and Samarkand.
Sayohat blogini yuritaman, video olgani keldim.|Веду блог о путешествиях, еду снимать видео.|I run a travel blog, I'm here to film.
Investorman: qurilish materiallari zavodi uchun yer ko'rgani.|Я инвестор: смотрю землю под завод стройматериалов.|I'm an investor: looking at land for a building materials plant.
Quyosh elektr stansiyasi qurilishida muhandisman.|Я инженер на строительстве солнечной электростанции.|I'm an engineer on a solar power plant project.
Hamshiralar uchun malaka oshirish kursida trenerman.|Веду курсы повышения квалификации для медсестёр.|I'm a trainer on a course for nurses.
Turizm: Toshkent metrosi va Chorsu bozorini ko'rmoqchiman.|Туризм: хочу увидеть ташкентское метро и базар Чорсу.|Tourism: I want to see the Tashkent metro and Chorsu bazaar.
Buxorodagi ipak va ziravorlar festivaliga.|На фестиваль шёлка и специй в Бухаре.|For the silk and spice festival in Bukhara.
Xivaga, Ichan qal'ani ko'rgani.|В Хиву, посмотреть Ичан-калу.|To Khiva, to see Ichan Kala.
Zomin tog'larida piyoda sayohat.|Пеший поход в горах Заамина.|Hiking in the Zaamin mountains.
Universitet bilan qo'shma ilmiy tadqiqot.|Совместное научное исследование с университетом.|A joint research project with the university.
Termiz xalqaro savdo markaziga quritilgan meva va mayiz olib keldim.|Везу сухофрукты и изюм в термезский международный торговый центр.|I'm bringing dried fruit and raisins to the Termez trade centre.
Davolanish: Termizdagi viloyat shifoxonasiga yo'llanmam bor.|Лечение: у меня направление в областную больницу Термеза.|Treatment: I have a referral to the regional hospital in Termez.
Termizdagi afg'on fuqarolari ta'lim markazida o'qiyman, ta'tildan qaytdim.|Учусь в центре образования граждан Афганистана в Термезе, возвращаюсь с каникул.|I study at the education centre for Afghan citizens in Termez, I'm back from the holidays.
Sement va armatura sotib olaman, qurilishimiz bor.|Покупаю цемент и арматуру, у нас стройка.|I'm buying cement and steel bars, we're building.
Anor va uzum yuklangan mashinani bojxona terminaliga olib keldim.|Пригнал машину с гранатами и виноградом на таможенный терминал.|I've brought a lorry of pomegranates and grapes to the customs terminal.
Qizimning to'yiga sep olgani, Termiz bozoriga.|На базар в Термезе, за приданым к свадьбе дочери.|To the bazaar in Termez, to buy things for my daughter's wedding.
Ziyorat: Hakim at-Termiziy maqbarasiga.|Паломничество: мавзолей Хакима ат-Термизи.|Pilgrimage: the mausoleum of Hakim at-Termizi.
Termizdagi logistika markazida yuk ekspeditoriman.|Работаю экспедитором в логистическом центре Термеза.|I'm a freight forwarder at the logistics centre in Termez.
Toshkentdagi universitetga magistraturaga hujjat topshiraman.|Подаю документы в магистратуру ташкентского университета.|I'm applying for a master's degree at a university in Tashkent.
O'g'limni Termizdagi bolalar shifoxonasiga ko'rsatgani.|Показать сына врачам в детской больнице Термеза.|To take my son to the children's hospital in Termez.
Trans-Afg'on yo'li bilan Pokistondan mato va dori olib keldim.|Везу ткани и лекарства из Пакистана по Трансафганской дороге.|I'm bringing fabric and medicine from Pakistan by the Trans-Afghan route.
Paxta ipi sotib olish bo'yicha muzokara.|Переговоры о закупке хлопковой пряжи.|Negotiations on buying cotton yarn.
Samarqanddagi tibbiyot universitetida o'qiyman.|Учусь в медицинском университете Самарканда.|I study at the medical university in Samarkand.
Samarqanddagi tibbiyot universitetida 3-kursda o'qiyman, ta'tildan qaytdim.|Учусь на 3-м курсе медицинского университета в Самарканде, возвращаюсь с каникул.|I'm a third-year student at the medical university in Samarkand, back from the holidays.
Kino suratga olish guruhidaman: Samarqandda qo'shiq sahnalari.|Я из съёмочной группы: снимаем в Самарканде сцены с песнями.|I'm with a film crew: we're shooting song scenes in Samarkand.
Farmatsevtika kompaniyasidanman, dori zavodi bo'yicha muzokara.|Я из фармацевтической компании, переговоры о заводе лекарств.|I'm from a pharmaceutical company, talks about a medicine plant.
Oilam bilan Samarqand va Buxoroga sayohat.|Путешествие с семьёй в Самарканд и Бухару.|A trip to Samarkand and Bukhara with my family.
Buxoroga: savdo va ziyorat.|В Бухару: торговля и паломничество.|To Bukhara: trade and pilgrimage.
Toshkentdagi qurilish kompaniyasiga kafel sotish bo'yicha.|Продаю керамическую плитку ташкентской строительной компании.|I'm selling ceramic tiles to a construction company in Tashkent.
Jizzaxdagi avtomobil zavodida muhandisman.|Я инженер на автомобильном заводе в Джизаке.|I'm an engineer at the car plant in Jizzakh.
Yuk mashinasida Xitoydan uskunalar olib keldim.|Везу на грузовике оборудование из Китая.|I'm bringing equipment from China by lorry.
Turistman, Registonni ko'rgani keldim.|Я турист, хочу посмотреть Регистан.|I'm a tourist, I've come to see the Registan.
Toshkentda telefon do'konlari tarmog'ini ochmoqchimiz.|Хотим открыть в Ташкенте сеть магазинов телефонов.|We want to open a chain of phone shops in Tashkent.
Samarqanddagi universitetda koreys tilini o'qitaman.|Преподаю корейский язык в университете Самарканда.|I teach Korean at a university in Samarkand.
To'qimachilik korxonasiga investitsiya bo'yicha uchrashuvlar.|Встречи по инвестициям в текстильное предприятие.|Meetings about investing in a textile company.
Bobom Toshkentda tug'ilgan, oilamizning eski uyini ko'rgani keldim.|Мой дед родился в Ташкенте, хочу увидеть старый дом нашей семьи.|My grandfather was born in Tashkent, I've come to see our family's old house.
Termizdagi qadimiy buddaviylik yodgorliklarida arxeologik qazishmalar.|Археологические раскопки древних буддийских памятников в Термезе.|Archaeological digs at the ancient Buddhist sites in Termez.
Samarqand va Xivaga sayohat.|Путешествие в Самарканд и Хиву.|A trip to Samarkand and Khiva.
Velosayohat: Toshkentdan Pomir tomonga.|Велопутешествие: из Ташкента в сторону Памира.|A cycling trip: from Tashkent towards the Pamirs.
Kasb-hunar kollejlari bilan hamkorlik dasturi.|Программа сотрудничества с профессиональными колледжами.|A cooperation programme with vocational colleges.
Orol dengizi bo'yicha ilmiy ekspeditsiya, Mo'ynoqqa.|Научная экспедиция по Аральскому морю, в Муйнак.|A scientific expedition on the Aral Sea, to Moynaq.
Xalqaro tashkilot loyihasini baholash ishi.|Оцениваю проект международной организации.|I'm evaluating a project for an international organisation.
Ipak yo'li bo'ylab guruh sayohati.|Групповой тур по Шёлковому пути.|A group tour along the Silk Road.
Gumanitar tashkilot xodimiman, Termizdagi logistika markaziga.|Я сотрудник гуманитарной организации, еду в логистический центр Термеза.|I work for an aid organisation, I'm going to the logistics centre in Termez.
Turk qurilish kompaniyasidanman: Toshkentdagi turar-joy majmuasi.|Я из турецкой строительной компании: жилой комплекс в Ташкенте.|I'm with a Turkish construction company: a housing complex in Tashkent.
To'qimachilik fabrikasiga uskunalarni o'rnatgani.|Устанавливаю оборудование на текстильной фабрике.|I'm installing equipment at a textile factory.
Haydovchiman, Turkiyadan tranzit yuk.|Я водитель, транзитный груз из Турции.|I'm a driver, transit freight from Turkey.
Gumanitar yordam karvoni bilan, Afg'onistonga o'tamiz.|С конвоем гуманитарной помощи, едем в Афганистан.|With an aid convoy, we're going on to Afghanistan.
IT kompaniyada masofadan ishlayman, Toshkentda bir oy yashayman.|Работаю удалённо в IT-компании, месяц поживу в Ташкенте.|I work remotely for an IT company, I'm staying in Tashkent for a month.
Fotografman, Mo'ynoqdagi kemalar qabristonini suratga olgani.|Я фотограф, снимаю кладбище кораблей в Муйнаке.|I'm a photographer, I'm going to shoot the ship graveyard in Moynaq.
Onamni ko'rgani, u Toshkentda yashaydi.|Повидать маму, она живёт в Ташкенте.|To see my mother, she lives in Tashkent.
Toshkentga, Chorsu bozoriga xarid qilgani.|В Ташкент, за покупками на базар Чорсу.|To Tashkent, shopping at Chorsu bazaar.
Toshkentdagi stomatologiya klinikasiga, tishlarimni davolatgani.|В стоматологическую клинику в Ташкенте, лечить зубы.|To a dental clinic in Tashkent, to have my teeth done.
Toshkentdagi teatrga, do'stlar bilan spektaklga.|В ташкентский театр, на спектакль с друзьями.|To the theatre in Tashkent, to see a play with friends.
Mo'ynoqdagi musiqa festivaliga.|На музыкальный фестиваль в Муйнаке.|To the music festival in Moynaq.
Nukusdagi san'at muzeyini ko'rgani.|В музей искусств в Нукусе.|To see the art museum in Nukus.
Qo'ng'irotdagi qarindoshlarim yoniga, bizniki qozoq-qoraqalpoq oila.|К родственникам в Кунград, у нас казахско-каракалпакская семья.|To my relatives in Kungrad, we're a Kazakh-Karakalpak family.
Yuk mashinasi haydovchisiman, Afg'onistonga un olib ketyapman.|Я водитель грузовика, везу муку в Афганистан.|I drive a lorry, I'm taking flour to Afghanistan.
Xivaga turistik safar.|Туристическая поездка в Хиву.|A tourist trip to Khiva.
Andijon bozoriga kartoshka va olma sotgani.|Продать картошку и яблоки на базаре в Андижане.|To sell potatoes and apples at the bazaar in Andijan.
Andijondagi shifoxonada onam davolanyapti, yoniga.|Мама лечится в больнице в Андижане, еду к ней.|My mother is in hospital in Andijan, I'm going to be with her.
Jiyanim uylanyapti, to'yga.|Племянник женится, еду на свадьбу.|My nephew is getting married, I'm going to the wedding.
Avtosalondan yangi mashina sotib olgani.|Купить новую машину в автосалоне.|To buy a new car from a dealer.
Marg'ilondagi fabrikadan atlas va adras olgani.|За атласом и адрасом на фабрику в Маргилане.|To buy atlas and adras silk from the factory in Margilan.
Avtobozorga ehtiyot qismlar olgani.|За запчастями на авторынок.|To the car market, for spare parts.
Farg'onadagi kollejda o'qiyman.|Учусь в колледже в Фергане.|I study at a college in Fergana.
Toshkentdagi klinikaga otamni ko'rsatgani.|Показать отца врачам в ташкентской клинике.|To take my father to a clinic in Tashkent.
Toshkent bozoridan tovar olgani.|За товаром на ташкентский базар.|To buy goods at the bazaar in Tashkent.
Qarindoshimning to'yiga, Farg'onaga.|На свадьбу родственника, в Фергану.|To a relative's wedding, in Fergana.
Ish safaridan qaytyapman.|Возвращаюсь из командировки.|I'm coming back from a business trip.
Ta'tilga keldim, chet elda o'qiyman.|{f#Приехала;Приехал} на каникулы, учусь за границей.|I'm home for the holidays, I study abroad.
Qozog'istonda mavsumiy ishda edim, mavsum tugadi.|{f#Была;Был} на сезонной работе в Казахстане, сезон закончился.|I was doing seasonal work in Kazakhstan, the season is over.
Rossiyadan qaytyapman, uyda farzandim tug'ildi.|Возвращаюсь из России, дома родился ребёнок.|I'm coming back from Russia, we've had a baby at home.
Koreyadan qaytdim, ishchi shartnomam tugadi.|{f#Вернулась;Вернулся} из Кореи, рабочий контракт закончился.|I'm back from Korea, my work contract has ended.
Umradan qaytyapman.|Возвращаюсь с умры.|I'm coming back from umrah.
Mozori Sharifdagi temir yo'l stansiyasida smenam tugadi.|Закончилась моя смена на железнодорожной станции в Мазари-Шарифе.|I've finished my shift at the railway station in Mazar-i-Sharif.
Afg'onistonga un yetkazib keldim, yuk hamrohi edim.|{f#Доставила;Доставил} муку в Афганистан, {f#сопровождала;сопровождал} груз.|I took a load of flour to Afghanistan, I was escorting the freight.
O'shdagi qarindoshlarimnikidan qaytyapman.|Возвращаюсь от родственников из Оша.|I'm coming back from my relatives in Osh.
Issiqko'lda dam olib qaytdik.|Отдыхали на Иссык-Куле, возвращаемся.|We've been on holiday at Issyk-Kul, now we're going home.
Chimkent bozoridan qaytyapman.|Возвращаюсь с базара в Шымкенте.|I'm coming back from the bazaar in Shymkent.
Olimpiadadan qaytdik, bronza medal oldim!|Возвращаемся с олимпиады, у меня бронзовая медаль!|We're back from the olympiad, I won a bronze medal!
Turkiyada dam olib qaytdik.|Отдыхали в Турции, возвращаемся.|We've been on holiday in Turkey, now we're going home.
Xitoydan tovar olib qaytdim, yuk keyin keladi.|{f#Закупила;Закупил} товар в Китае, груз придёт позже.|I've been buying goods in China, the freight comes later.
Germaniyada malaka oshirishdan qaytdim, shifokorman.|{f#Вернулась;Вернулся} с курсов повышения квалификации в Германии, я врач.|I'm back from advanced training in Germany, I'm a doctor.
Ish safari, hamkor kompaniya bilan uchrashuv.|Командировка, встреча с компанией-партнёром.|Business trip, a meeting with a partner company.
Qarindoshlarimni ko'rgani.|Повидать родственников.|To see my relatives.
Mozori Sharifdagi temir yo'l stansiyasida ishlayman, smenaga.|Работаю на железнодорожной станции в Мазари-Шарифе, еду на смену.|I work at the railway station in Mazar-i-Sharif, I'm going for my shift.
Elektr uzatish liniyasi ta'miriga, Afg'oniston tomonda.|На ремонт линии электропередачи, на афганской стороне.|To repair a power line, on the Afghan side.
Shifokorman, Mozori Sharifdagi kasalxonada tibbiy yordam missiyasi.|Я врач, медицинская миссия в больнице Мазари-Шарифа.|I'm a doctor, on a medical mission at the hospital in Mazar-i-Sharif.
Hayratondagi bojxona terminalida ekspeditorman.|Я экспедитор на таможенном терминале в Хайратоне.|I'm a freight forwarder at the customs terminal in Hairatan.
Afg'onistonga o'simlik yog'i eksporti, yuk hamrohiman.|Экспорт растительного масла в Афганистан, сопровождаю груз.|Exporting vegetable oil to Afghanistan, I'm escorting the freight.
O'sh bozoriga mol olgani.|За товаром на базар в Ош.|To buy goods at the bazaar in Osh.
O'shdagi tibbiyot universitetida o'qiyman.|Учусь в медицинском университете в Оше.|I study at the medical university in Osh.
Jalolobodda qarindoshlarimning beshik to'yiga.|В Джалал-Абад, к родственникам на бешик-той.|To Jalal-Abad, for my relatives' cradle ceremony.
Arslonbobga dam olishga, oila bilan.|На отдых в Арсланбоб, с семьёй.|To Arslanbob for a holiday, with the family.
Issiqko'lga dam olishga.|На отдых на Иссык-Куль.|To Issyk-Kul for a holiday.
Qirg'izistondagi qurilishda ishlayman, usta.|Работаю на стройке в Кыргызстане, я мастер.|I work in construction in Kyrgyzstan, I'm a builder.
Qozog'istonga mavsumiy ishga, Mang'istaudagi qurilishga.|В Казахстан на сезонную работу, на стройку в Мангистау.|To Kazakhstan for seasonal work, a building site in Mangystau.
Rossiyaga ishga, Beyneudan poyezdga o'taman.|В Россию на работу, в Бейнеу пересяду на поезд.|To Russia for work, I'll change to the train in Beyneu.
Aqtau portigacha yuk olib ketyapman, haydovchiman.|Везу груз до порта Актау, я водитель.|I'm taking freight to the port of Aktau, I'm a driver.
Beyneudagi qizimnikiga, nevaram tug'ildi.|К дочери в Бейнеу, у меня родился внук.|To my daughter in Beyneu, I have a new grandchild.
Chimkent bozoriga kiyim olgani.|За одеждой на базар в Шымкент.|To buy clothes at the bazaar in Shymkent.
Olmaotaga, IT kompaniyada ish suhbatiga.|В Алматы, на собеседование в IT-компанию.|To Almaty, for a job interview at an IT company.
Astanadagi universitetda magistraturada o'qiyman.|Учусь в магистратуре университета в Астане.|I'm doing a master's degree at a university in Astana.
Turkistondagi Xoja Ahmad Yassaviy maqbarasiga ziyoratga.|В Туркестан, в мавзолей Ходжи Ахмеда Ясави.|To Turkistan, to the mausoleum of Khoja Ahmed Yasawi.
Chimkentdagi futbol o'yiniga, muxlislar bilan.|В Шымкент на футбол, с болельщиками.|To a football match in Shymkent, with other fans.
Qozog'istondagi hamkorimizga paxta ipi namunalarini olib ketyapman.|Везу образцы хлопковой пряжи партнёру в Казахстан.|I'm taking cotton yarn samples to our partner in Kazakhstan.
Koreyaga ishga, EPS dasturi bo'yicha zavodga.|В Корею на работу, на завод по программе EPS.|To Korea for work, a factory job on the EPS programme.
Buyuk Britaniyaga mavsumiy ishga, fermada meva teraman.|В Великобританию на сезонную работу, собирать ягоды на ферме.|To the UK for seasonal work, picking fruit on a farm.
Umra ziyoratiga, guruh bilan.|На умру, с группой.|For umrah, with a group.
Germaniyaga hamshira bo'lib ishlashga, til imtihonidan o'tdim.|В Германию работать {f#медсестрой;медбратом}, экзамен по языку {f#сдала;сдал}.|To Germany to work as a nurse, I've passed the language exam.
Antalyaga dam olishga, oila bilan.|В Анталью на отдых, с семьёй.|To Antalya for a holiday, with the family.
Malayziyada o'qiyman, ta'tildan qaytyapman.|Учусь в Малайзии, возвращаюсь с каникул.|I study in Malaysia, I'm going back after the holidays.
Yaponiyaga, malakali ishchilar dasturi bo'yicha.|В Японию, по программе для квалифицированных рабочих.|To Japan, on the skilled worker programme.
Xitoyga, Ivu bozoriga tovar olgani.|В Китай, за товаром на рынок в Иу.|To China, to buy goods at the Yiwu market.
Dubaydagi ko'rgazmaga, kompaniyamiz stendi bor.|На выставку в Дубай, у нашей компании там стенд.|To an exhibition in Dubai, our company has a stand there.
Xalqaro matematika olimpiadasiga, jamoa bilan.|На международную олимпиаду по математике, с командой.|To the international mathematics olympiad, with the team.
Kurash terma jamoasi bilan jahon chempionatiga.|На чемпионат мира, со сборной по курашу.|To the world championship, with the kurash team.
Kanadaga, qizimni va nevaralarimni ko'rgani.|В Канаду, повидать дочь и внуков.|To Canada, to see my daughter and grandchildren.
Istanbulda tibbiy ko'rikdan o'taman.|На медицинское обследование в Стамбуле.|For a medical check-up in Istanbul.
Moskvaga, akamning yoniga, qurilishda ishlaymiz.|В Москву, к брату, вместе работаем на стройке.|To Moscow, to my brother, we work on a building site together.
Varshavadagi ilmiy konferensiyaga.|На научную конференцию в Варшаве.|To a research conference in Warsaw.
Grant yutdim, Amerikada magistraturada o'qiyman.|{f#Выиграла;Выиграл} грант, учусь в магистратуре в Америке.|I won a grant, I'm doing a master's degree in America.
Sayohat tugadi, uyga qaytyapman.|Путешествие закончилось, возвращаюсь домой.|The trip is over, I'm going home.
Ish safari tugadi.|Командировка закончилась.|My business trip is over.
Davolanish tugadi, uyga.|Лечение закончилось, еду домой.|My treatment is over, I'm going home.
Savdo markazida mollarimni sotdim, uyga qaytyapman.|{f#Продала;Продал} товар в торговом центре, возвращаюсь домой.|I've sold my goods at the trade centre, I'm going home.
Davolanish tugadi, Mozorga qaytyapman.|Лечение закончилось, возвращаюсь в Мазари.|My treatment is over, I'm going back to Mazar.
Ta'tilda oilamni ko'rgani, Termizda o'qiyman.|На каникулах еду к семье, учусь в Термезе.|I'm visiting my family for the holidays, I study in Termez.
Qurilish materiallarini olib ketyapman, hujjatlari shu yerda.|Везу стройматериалы, документы здесь.|I'm taking building materials, the papers are here.
Bozordan qaytyapman.|Возвращаюсь с базара.|I'm coming back from the bazaar.
Xariddan qaytyapman.|Возвращаюсь с покупками.|I'm going home after shopping.
Tranzit yukni olib ketyapman, haydovchiman.|Везу транзитный груз, я водитель.|I'm taking transit freight, I'm a driver.
Uskunani topshirdim, qaytyapman.|{f#Сдала;Сдал} оборудование, возвращаюсь.|I've delivered the equipment, I'm going back.
Yozgi ta'tilga uyga, Dehliga.|Домой на летние каникулы, в Дели.|Home for the summer holidays, to Delhi.
Yukni topshirdim, Afg'oniston orqali qaytyapman.|{f#Сдала;Сдал} груз, возвращаюсь через Афганистан.|I've delivered the freight, I'm going back through Afghanistan.
Loyiha tugadi, Istanbulga.|Проект закончился, еду в Стамбул.|The project is over, I'm going to Istanbul.
Uyga, Londonga. Buxoro juda yoqdi!|Домой, в Лондон. Бухара очень понравилась!|Home, to London. I loved Bukhara!
Uyga qaytyapman.|Возвращаюсь домой.|I'm going home.
Uyga, Seulga.|Домой, в Сеул.|Home, to Seoul.
Qazishma mavsumi tugadi.|Сезон раскопок закончился.|The digging season is over.
Uyga, Berlinga.|Домой, в Берлин.|Home, to Berlin.
Uyga, Xo'jandga.|Домой, в Худжанд.|Home, to Khujand.
Ziyorat va savdo tugadi.|Паломничество и торговля закончились.|The pilgrimage and the trading are done.

// qayerda bo'ladi
Samarqanddagi mehmonxonada, bron qilinganini ko'rsataman.|В гостинице в Самарканде, покажу бронь.|At a hotel in Samarkand, I can show you the booking.
Ziyoratchilar guruhi bilan mehmonxonada.|В гостинице, с группой паломников.|At a hotel, with a group of pilgrims.
Do'stimning uyida, Toshkentda.|У друга дома, в Ташкенте.|At my friend's home, in Tashkent.
Klinika yonidagi ijara uyda, qizim men bilan.|В съёмной квартире рядом с клиникой, со мной дочь.|In a rented flat by the clinic, my daughter is with me.
Toshkentdagi mehmonxonada.|В гостинице в Ташкенте.|At a hotel in Tashkent.
Konferensiya bo'ladigan mehmonxonada.|В гостинице, где проходит конференция.|At the conference hotel.
Ko'rgazma markazi yonidagi mehmonxonada.|В гостинице рядом с выставочным центром.|At a hotel by the exhibition centre.
Jamoa bilan sport bazasida.|С командой, на спортивной базе.|At a training base, with the team.
Turnir mehmonxonasida.|В гостинице турнира.|At the tournament hotel.
Talabalar yotoqxonasida.|В студенческом общежитии.|In a student dormitory.
Har shaharda mehmonxonada, ro'yxati shu yerda.|В гостиницах, в каждом городе; вот список.|At a hotel in each city, here's the list.
Yo'l bo'yidagi mehmon uylarda.|В гостевых домах по дороге.|At guest houses along the way.
Chimyondagi dam olish maskanida.|На базе отдыха в Чимгане.|At a resort in Chimgan.
Xolamning uyida.|У тёти дома.|At my aunt's home.
Amakimning xonadonida.|В доме дяди.|At my uncle's home.
Guruh bilan mehmonxonada.|В гостинице, с группой.|At a hotel, with the group.
Buxoroda mehmon uyda.|В Бухаре, в гостевом доме.|At a guest house in Bukhara.
Qurilish maydonchasidagi yotoqxonada.|В общежитии на стройплощадке.|In the dormitory at the construction site.
Tibbiyot markazi mehmonxonasida.|В гостинице медицинского центра.|At the medical centre's hotel.
Hostelda, Chorsu yonida.|В хостеле, рядом с Чорсу.|At a hostel, near Chorsu.
Buxorodagi mehmon uyda.|В гостевом доме в Бухаре.|At a guest house in Bukhara.
Ichan qal'adagi mehmon uyda.|В гостевом доме в Ичан-кале.|At a guest house in Ichan Kala.
Zomindagi oilaviy mehmon uyda.|В семейном гостевом доме в Заамине.|At a family guest house in Zaamin.
Universitet mehmonxonasida.|В гостинице университета.|At the university's hotel.
Savdo markazi hududidagi mehmonxonada.|В гостинице на территории торгового центра.|At the hotel inside the trade centre.
Shifoxona yonida, tanishlarimnikida.|У знакомых, рядом с больницей.|With people I know, near the hospital.
Ta'lim markazi yotoqxonasida.|В общежитии учебного центра.|In the education centre's dormitory.
Termizdagi mehmonxonada.|В гостинице в Термезе.|At a hotel in Termez.
Terminal hududida, mashinamda.|На территории терминала, в своей машине.|At the terminal, in my lorry.
Termizdagi tanishlarimnikida.|У знакомых в Термезе.|With people I know in Termez.
Ziyoratgoh yonidagi mehmonxonada.|В гостинице рядом со святыней.|At a hotel by the shrine.
Markaz yotoqxonasida.|В общежитии центра.|In the centre's dormitory.
Toshkentda tanishimnikida.|У знакомых в Ташкенте.|With someone I know in Tashkent.
Shifoxona yonidagi ijara xonada.|В съёмной комнате рядом с больницей.|In a rented room by the hospital.
Termizdagi bojxona terminalida.|На таможенном терминале в Термезе.|At the customs terminal in Termez.
Universitet yotoqxonasida.|В университетском общежитии.|In the university dormitory.
Samarqanddagi mehmonxonada.|В гостинице в Самарканде.|At a hotel in Samarkand.
Mehmonxonada, bron bor.|В гостинице, бронь есть.|At a hotel, I have a booking.
Buxorodagi mehmonxonada.|В гостинице в Бухаре.|At a hotel in Bukhara.
Mehmonxonada.|В гостинице.|At a hotel.
Zavod yonidagi turar joyda.|В жилье рядом с заводом.|In housing by the plant.
Mashinamda, terminalda.|В своей машине, на терминале.|In my lorry, at the terminal.
Universitet bergan kvartirada.|В квартире от университета.|In a flat provided by the university.
Termizdagi ekspeditsiya uyida.|В доме экспедиции в Термезе.|At the expedition house in Termez.
Mehmonxonalarda.|В гостиницах.|At hotels.
Chodirda va mehmon uylarda.|В палатке и в гостевых домах.|In a tent and at guest houses.
Nukusdagi mehmonxonada.|В гостинице в Нукусе.|At a hotel in Nukus.
Guruh mehmonxonalarida.|В гостиницах, с группой.|At the group's hotels.
Tashkilotning mehmon uyida.|В гостевом доме организации.|At the organisation's guest house.
Kompaniya kvartirasida.|В квартире от компании.|In the company's flat.
Farg'onadagi mehmonxonada.|В гостинице в Фергане.|At a hotel in Fergana.
Mashinamda.|В своей машине.|In my lorry.
Ijara kvartirada.|В съёмной квартире.|In a rented flat.
Mo'ynoqdagi mehmon uyda.|В гостевом доме в Муйнаке.|At a guest house in Moynaq.
Onamning uyida.|У мамы дома.|At my mother's home.
Kechqurun qaytaman.|Вечером вернусь.|I'll be back this evening.
Klinika yonidagi mehmonxonada.|В гостинице рядом с клиникой.|At a hotel by the clinic.
Festival chodirlarida.|В палатках фестиваля.|In the festival tents.
Qarindoshlarimnikida.|У родственников.|With my relatives.
Xivadagi mehmon uyda.|В гостевом доме в Хиве.|At a guest house in Khiva.
Kechqurun uyga qaytaman.|Вечером вернусь домой.|I'll go back home this evening.
Jiyanimning uyida.|У племянника дома.|At my nephew's home.
Tanishimnikida.|У знакомых.|With someone I know.
Marg'ilonda mehmonxonada.|В гостинице в Маргилане.|At a hotel in Margilan.
Kollej yotoqxonasida.|В общежитии колледжа.|In the college dormitory.
Klinika yonida ijarada.|Снимаем жильё рядом с клиникой.|In a rented place by the clinic.
O'z uyimga.|К себе домой.|At my own home.
Ota-onamnikiga.|У родителей.|At my parents' home.
Uyimga.|Еду домой.|I'm going home.
Uyimga, Samarqandga.|Домой, в Самарканд.|Home, to Samarkand.
Termizdagi uyimga.|Домой, в Термез.|Home, to Termez.
Stansiya yotoqxonasida.|В общежитии станции.|In the station's dormitory.
Ish joyidagi lagerda.|В лагере на месте работ.|At the camp on site.
Kasalxonaning mehmon uyida.|В гостевом доме больницы.|At the hospital's guest house.
Terminal yonida.|Рядом с терминалом.|Near the terminal.
Mozorda, hamkorimizning omborida.|В Мазари, на складе нашего партнёра.|In Mazar, at our partner's warehouse.
Yotoqxonada.|В общежитии.|In a dormitory.
Mehmon uyda.|В гостевом доме.|At a guest house.
Pansionatda.|В пансионате.|At a holiday resort.
Qurilish yonidagi yotoqxonada.|В общежитии рядом со стройкой.|In a dormitory by the building site.
Ish beruvchining yotoqxonasida.|В общежитии работодателя.|In the employer's dormitory.
Sankt-Peterburgdagi qurilishda.|На стройке в Санкт-Петербурге.|At a building site in Saint Petersburg.
Yo'lda, mashinamda.|В дороге, в своей машине.|On the road, in my lorry.
Qizimnikida.|У дочери.|At my daughter's.
Do'stimnikida.|У друга.|At a friend's.
Turkistondagi mehmonxonada.|В гостинице в Туркестане.|At a hotel in Turkistan.
O'yindan keyin qaytamiz.|После матча сразу обратно.|We're coming back right after the match.
Chimkentdagi mehmonxonada.|В гостинице в Шымкенте.|At a hotel in Shymkent.
Zavod yotoqxonasida.|В общежитии завода.|In the factory dormitory.
Ferma yotoqxonasida.|В общежитии фермы.|In the farm's dormitory.
Madinadagi mehmonxonada.|В гостинице в Медине.|At a hotel in Medina.
Kasalxona bergan kvartirada.|В квартире от больницы.|In a flat provided by the hospital.
Kompaniya yotoqxonasida.|В общежитии компании.|In the company's dormitory.
Olimpiada mehmonxonasida.|В гостинице олимпиады.|At the olympiad hotel.
Jamoa bilan.|С командой.|With the team.
Akamning ijara uyida.|У брата, он снимает квартиру.|At my brother's rented flat.
Konferensiya mehmonxonasida.|В гостинице конференции.|At the conference hotel.
Mozori Sharifga.|В Мазари-Шариф.|To Mazar-i-Sharif.
Uyimga, Mozori Sharifga.|Домой, в Мазари-Шариф.|Home, to Mazar-i-Sharif.
Balxdagi qurilishga.|На стройку в Балхе.|To a building site in Balkh.
Uyimga, O'shga.|Домой, в Ош.|Home, to Osh.
Peshovarga.|В Пешавар.|To Peshawar.
Moskvaga.|В Москву.|To Moscow.
Tokioga.|В Токио.|To Tokyo.
Tehronga.|В Тегеран.|To Tehran.

// qachon qaytadi
10 kundan keyin, qaytish chiptam bor.|Через 10 дней, обратный билет есть.|In 10 days, I have a return ticket.
Bir haftadan keyin, guruh bilan qaytamiz.|Через неделю, всей группой.|In a week, with the group.
To'ydan keyin, bir haftada.|После свадьбы, через неделю.|After the wedding, in a week.
Davolanish tugagach, taxminan uch haftada.|После лечения, примерно через три недели.|After the treatment, in about three weeks.
Uch kundan keyin.|Через три дня.|In three days.
Konferensiya tugagach, to'rt kundan keyin.|После конференции, через четыре дня.|After the conference, in four days.
Bir haftadan keyin.|Через неделю.|In a week.
O'yindan keyin, uch kunda.|После матча, через три дня.|After the match, in three days.
Turnir tugagach, 9 kundan keyin.|После турнира, через 9 дней.|After the tournament, in 9 days.
Ikki haftadan keyin.|Через две недели.|In two weeks.
Uch haftadan keyin.|Через три недели.|In three weeks.
Uch haftada Tojikiston tomonga chiqaman.|Через три недели выеду в Таджикистан.|In three weeks I'll cross into Tajikistan.
Besh kundan keyin.|Через пять дней.|In five days.
Oxirgi konsertdan keyin, olti kunda.|После последнего концерта, через шесть дней.|After the last concert, in six days.
Bir oydan keyin almashinamiz.|Через месяц, у нас вахта.|In a month, we work in rotation.
Festivaldan keyin, besh kunda.|После фестиваля, через пять дней.|After the festival, in five days.
10 kundan keyin.|Через 10 дней.|In 10 days.
Mollarni sotsam, uch kunda qaytaman.|Продам товар и через три дня обратно.|Once I've sold my goods, in three days.
Davolanish tugagach, ikki haftada.|После лечения, через две недели.|After the treatment, in two weeks.
Semestr oxirida, yozda.|В конце семестра, летом.|At the end of the semester, in summer.
Shartnoma bo'lsa, bir haftada.|Если подпишем договор, через неделю.|In a week, if we get the contract.
Yukni topshirgach, ertaga.|Сдам груз, и завтра обратно.|Tomorrow, once I've delivered the freight.
Bir oydan keyin.|Через месяц.|In a month.
Imtihondan keyin, ikki haftada.|После экзамена, через две недели.|After the exam, in two weeks.
Shifokor nima desa, bir haftacha.|Как скажет врач, примерно через неделю.|When the doctor says so, about a week.
Yukni topshirib, ikki kunda qaytaman.|Сдам груз и через два дня обратно.|In two days, once I've delivered the freight.
Yozgi ta'tilda.|На летних каникулах.|In the summer holidays.
Yozgi ta'tilda uyga boraman.|На летних каникулах поеду домой.|I'll go home for the summer holidays.
To'rt kundan keyin.|Через четыре дня.|In four days.
Bir oydan keyin almashamiz.|Через месяц, мы сменяемся.|In a month, when we change over.
Semestr oxirida.|В конце семестра.|At the end of the semester.
Mavsum tugagach, bir oyda.|После окончания сезона, через месяц.|When the season ends, in a month.
Uch haftada Tojikistonga o'taman.|Через три недели уеду в Таджикистан.|In three weeks I'll go on to Tajikistan.
12 kundan keyin.|Через 12 дней.|In 12 days.
Ertaga chegaradan chiqaman.|Завтра выеду из страны.|I'll leave the country tomorrow.
Ertaga.|Завтра.|Tomorrow.
Bugun kechqurun.|Сегодня вечером.|This evening.
Festivaldan keyin, to'rt kunda.|После фестиваля, через четыре дня.|After the festival, in four days.
Bir-ikki kunda Termizdan chiqaman.|Через день-два выеду через Термез.|I'll leave through Termez in a day or two.
Bugun.|Сегодня.|Today.
Onam tuzalgach.|Когда мама поправится.|When my mother gets better.
To'ydan keyin, ertaga.|После свадьбы, завтра.|After the wedding, tomorrow.
Hujjatlar bitsa, ikki kunda.|Как будут готовы документы, через два дня.|When the papers are ready, in two days.
Juma kuni uyga boraman.|В пятницу поеду домой.|I'll go home on Friday.
To'ydan keyin.|После свадьбы.|After the wedding.
Endi shu yerda bo'laman.|Теперь я здесь, дома.|I'm staying here now.
Bir oydan keyin qaytib ketaman.|Через месяц уеду обратно.|I'm going back in a month.
Bahorda yana ketaman.|Весной снова уеду.|I'll leave again in spring.
Bir oy uyda bo'laman.|Месяц побуду дома.|I'll be at home for a month.
Endi shu yerda kichik biznes ochaman.|Теперь открою здесь свой небольшой бизнес.|I'm going to start a small business here.
Ziyorat tugadi, uyda bo'laman.|Паломничество закончилось, буду дома.|The pilgrimage is over, I'll be at home.
Ikki haftadan keyin yana smenaga.|Через две недели опять на смену.|Back to my shift in two weeks.
Keyingi reys bir haftada.|Следующий рейс через неделю.|The next run is in a week.
Endi uyda bo'laman.|Теперь буду дома.|I'll be at home now.
Endi maktabga.|Теперь в школу.|Back to school now.
Yuk kelgach, yana boraman.|Придёт груз — поеду снова.|I'll go again once the freight arrives.
Endi ishga chiqaman.|Теперь выйду на работу.|I'm going back to work now.
Ta'mir tugagach, bir haftada.|После ремонта, через неделю.|After the repair, in a week.
Dam olish kuni uyga kelaman.|На выходные приеду домой.|I'll come home at the weekend.
Oy oxirida.|В конце месяца.|At the end of the month.
Kuzda.|Осенью.|In autumn.
Bir yildan keyin.|Через год.|In a year.
Qishki ta'tilda.|На зимних каникулах.|In the winter holidays.
Bugun tunda.|Сегодня ночью.|Tonight.
Ikki kundan keyin.|Через два дня.|In two days.
Shartnoma uch yillik.|Контракт на три года.|It's a three-year contract.
Olti oydan keyin.|Через полгода.|In six months.
Ta'tilda kelaman.|Приеду в отпуск.|I'll come back on leave.
Yozda.|Летом.|In summer.
Shartnoma besh yillik.|Контракт на пять лет.|It's a five-year contract.
Musobaqadan keyin.|После соревнований.|After the competition.
Uch oydan keyin.|Через три месяца.|In three months.
Ikki yildan keyin.|Через два года.|In two years.
Yana kelaman, albatta!|Обязательно приеду ещё!|I'll be back, for sure!
Keyingi oy yana kelaman.|Приеду снова в следующем месяце.|I'll come again next month.
Uch oydan keyin ko'rikka kelaman.|Через три месяца приеду на осмотр.|I'll come for a check-up in three months.
Shifokor bir oydan keyin ko'rikka chaqirdi.|Врач ждёт меня на осмотр через месяц.|The doctor wants to see me again in a month.
Keyingi oy.|В следующем месяце.|Next month.
Ertaga yana kelaman.|Завтра снова приду.|I'll be back tomorrow.
Keyingi reysda.|Следующим рейсом.|On my next run.
Keyingi reys bir oyda.|Следующий рейс через месяц.|The next run is in a month.
Sentyabrda qaytaman, o'qishim bor.|Вернусь в сентябре, у меня учёба.|I'll be back in September, I have classes.
Yangi loyiha bo'lsa, kelaman.|Будет новый проект — приеду.|I'll come if there's a new project.
Keyingi yil Xivaga kelaman.|В следующем году приеду в Хиву.|Next year I'm coming to Khiva.
Yozda yana kelaman.|Летом приеду снова.|I'll come again in summer.
Keyingi semestrda qaytaman.|Вернусь к следующему семестру.|I'll be back next semester.
Kelasi yil yana.|В следующем году снова.|Next year again.
Hali bilmayman.|Пока не знаю.|I don't know yet.
Keyingi bahorda.|Следующей весной.|Next spring.

// viza turlari
Turistik viza|Туристическая виза|Tourist visa
Ziyorat vizasi|Паломническая виза|Pilgrim visa
Tibbiy viza|Медицинская виза|Medical visa
Ishbilarmonlik vizasi|Деловая виза|Business visa
O'quv vizasi|Учебная виза|Student visa

// bola va uning hamrohi
Ta'tilda qarindoshlarimiznikiga boramiz.|Едем на каникулы к родственникам.|We're going to our relatives for the holidays.
Xolamnikida.|У тёти.|At my aunt's.
Sport musobaqasiga, murabbiy bilan.|На спортивные соревнования, с тренером.|To a sports competition, with the coach.
Jamoa bilan mehmonxonada.|В гостинице, с командой.|At a hotel, with the team.
Yozgi oromgohga.|В летний лагерь.|To summer camp.
Oromgohda.|В лагере.|At the camp.
To'yga ketyapmiz.|Едем на свадьбу.|We're going to a wedding.
Qarindoshlarimiznikida.|У наших родственников.|With our relatives.
Raqs ansambli bilan festivalga.|На фестиваль, с танцевальным ансамблем.|To a festival, with a dance ensemble.
Ansambl bilan mehmonxonada.|В гостинице, с ансамблем.|At a hotel, with the ensemble.
`;
