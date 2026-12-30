// Hokim o'yini interfeysi uch tilda: har qatorda «o'zbekcha|ruscha|inglizcha». O'zbekchasi koddagi matn bilan aynan bir xil bo'lishi kerak (game.js, data.js, hot.js, sim.js, office.js, world.js, map.js).
// {0}, {1} — qiymat o'rni; {0#год;года;лет} — songa mos shakl; {f#сдала;сдал} — ayol yoki erkak uchun shakl. Hikoya matnlari bu yerda emas, story/til/*.txt da. Tekshirish: node test/til.mjs.
export default `
// oylar, fasllar, ob-havo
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
Yan|Янв|Jan
Fev|Фев|Feb
Mar|Мар|Mar
Apr|Апр|Apr
Iyn|Июн|Jun
Iyl|Июл|Jul
Avg|Авг|Aug
Sen|Сен|Sep
Okt|Окт|Oct
Noy|Ноя|Nov
Dek|Дек|Dec
Qish|Зима|Winter
Bahor|Весна|Spring
Yoz|Лето|Summer
Kuz|Осень|Autumn
qor yog'yapti|идёт снег|snow
yomg'ir|дождь|rain
tuman|туман|fog
bulutli|облачно|cloudy

// sonlar va birliklar
{0}, {1}|{0} {1}|{0} {1}
{0} mlrd|{0} млрд|{0} bn
{0} mln|{0} млн|{0}M
{0} ming|{0} тыс.|{0}k
{0} mln so'm|{0} млн сумов|{0}M soums
{0} million {1} ming so'm|{0} {0#миллион;миллиона;миллионов} {1} {1#тысяча;тысячи;тысяч} сумов|{2} soums
{0} million so'm|{0} {0#миллион;миллиона;миллионов} сумов|{0} million soums
{0} ming so'm|{0} {0#тысяча;тысячи;тысяч} сумов|{0},000 soums
{0} s|{0} с|{0} s
{0} oy|{0} мес.|{0} mo.
{0} t|{0} т|{0} t
{0} m|{0} м|{0} m
{0} daqiqa|{0} мин|{0} min
{0} pp|{0} п.п.|{0} pp
{0} o'rin|{0} мест|{0} places
{0} barobar|в {0} раза|{0} times
{0} mln/oy|{0} млн/мес.|{0}M/month
+{0} t, {1} mlrd|+{0} т, {1} млрд|+{0} t, {1} bn
{0}: {1} t, {2} mlrd|{0}: {1} т, {2} млрд|{0}: {1} t, {2} bn
km/soat|км/ч|km/h

// yuqori qator va doimiy tugmalar
Hokim: 5 yil|Хоким: 5 лет|Governor: 5 years
Bog'iston tumani hokimi|Хоким Багистанского района|Governor of Bogiston district
Bog'iston tumanining 3D xaritasi. Sichqoncha yoki barmoq bilan aylantiring va yaqinlashtiring.|3D-карта Багистанского района. Вращайте и приближайте мышью или пальцем.|3D map of Bogiston district. Turn and zoom it with the mouse or a finger.
Tuman ma'lumotlari|Данные района|District data
Tuman|Район|District
Hamyon|Кошелёк|Wallet
Budjet|Бюджет|Budget
Budjet, mlrd|Бюджет, млрд|Budget, bn
Daftar|Блокнот|Notebook
Ovoz|Голос|Voice
Pauza|Пауза|Pause
O'yinni to'xtatib turish (P)|Приостановить игру (P)|Pause the game (P)
Chiqish|Выход|Exit
Hujjat|Документ|Document
Tarix|История|History
Davom etish|Продолжить|Continue
Keyingisi|Дальше|Next
Keyingi|Дальше|Next
Yopish|Закрыть|Close
Yuklanmoqda…|Загрузка…|Loading…
Bog'iston yuklanmoqda…|Багистан загружается…|Loading Bogiston…
Faylni yuklab bo'lmadi|Не удалось загрузить файл|The file could not be loaded
{0}. Sahifani yangilang.|{0}. Обновите страницу.|{0}. Refresh the page.
Staj: {0}-yil|Стаж: {0}-й год|Year {0} in office
Hamyon: {0} mln|Кошелёк: {0} млн|Wallet: {0}M soums
Aholi ishonchi|Доверие жителей|Residents' trust
Aholi|Жители|Residents
Viloyat ishonchi|Доверие области|Region's trust
Viloyat|Область|Region
Halollik|Честность|Integrity
Halol|Честн.|Integrity
Bosim|Давление|Pressure
Bilasizmi?|А вы знали?|Did you know?
O'zbekcha ovoz topilmadi: Microsoft Edge'da oching yoki ovoz fayllarini qo'shing|Русский голос не найден: попробуйте Microsoft Edge или Chrome|No English voice found: try Microsoft Edge or Chrome
Bu brauzerda o'zbekcha ovoz topilmadi. Microsoft Edge'da oching yoki ovoz fayllarini qo'shing.|В этом браузере нет русского голоса. Попробуйте Microsoft Edge или Chrome.|This browser has no English voice. Try Microsoft Edge or Chrome.
Ovoz yoqilgan|Голос включён|Voice on
Ovoz o'chirilgan|Голос выключен|Voice off

// boshlash oynasi
KARYERA REJIMI · 5 YIL · 60 OY|КАРЬЕРА · 5 ЛЕТ · 60 МЕСЯЦЕВ|CAREER MODE · 5 YEARS · 60 MONTHS
Siz Bog'iston tumanining yangi hokimisiz. Oddiy arizalardan boshlaysiz, staj ortgan sari masalalar murakkablashadi: ikki zarur yo'l orasida tanlov, inqirozlar, vaqt bosimi va yuqoridan kelgan buyruqlar.|Вы новый хоким Багистанского района. Начнёте с простых обращений, а с опытом дела станут сложнее: выбор между двумя нужными решениями, кризисы, нехватка времени и приказы сверху.|You are the new governor of Bogiston district. You start with simple requests, and the longer you serve, the harder it gets: choices between two good causes, crises, time pressure and orders from above.
Hokimni tanlang:|Выберите хокима:|Choose your governor:
Erkak|Мужчина|Man
Ayol|Женщина|Woman
Boshlash|Начать|Start
Yangidan boshlash|Начать заново|Start again
Orqaga|Назад|Back
Davom ettirish ({0})|Продолжить ({0})|Continue ({0})
Real ma'lumotlar|Реальные данные|Real data
Demografiya, bog'cha, maktab, migratsiya: stat.uz va rasmiy manbalar asosida|Демография, детсады, школы, миграция: по stat.uz и официальным источникам|Population, kindergartens, schools, migration: from stat.uz and official sources
Buyruqni bajarasizmi yoki xalq manfaatini himoya qilasizmi?|Выполните приказ или защитите интересы людей?|Will you carry out the order or defend the people's interests?
Bosimga chidamlilik|Стойкость под давлением|Standing up to pressure
Taymerli qarorlar, qo'ng'iroqlar, inqirozlar|Решения на время, звонки, кризисы|Timed decisions, phone calls, crises
Bilim daftari|Блокнот знаний|Knowledge notebook
Har qarordan keyin qonun va raqam bilan izoh|После каждого решения — пояснение с законом и цифрами|After every decision, an explanation with the law and the figures
Shaxsiy hayot|Личная жизнь|Personal life
Oila, 4 farzand, oylik, kredit, odatlar va vasvasalar|Семья, 4 детей, зарплата, кредит, привычки и соблазны|Family, 4 children, pay, loans, habits and temptations
Tuman iqtisodi|Экономика района|The district's economy
Soliq, prognoz, qish ko'miri, zaxira va eksport|Налоги, прогноз, уголь на зиму, резерв и экспорт|Taxes, forecasts, winter coal, reserves and exports

// sahna turlari
Uyda|Дома|At home
Ziyofat|Застолье|Dinner party
Fuqarolar qabuli|Приём граждан|Residents' reception
Asosiy masala|Главный вопрос|The main issue
Masala|Вопрос|Issue
Inqiroz|Кризис|Crisis
Qo'ng'iroq|Звонок|Phone call
Kengash|Кенгаш|Council
Kechki soat|Вечерний час|Evening
Boshlanish|Начало|The beginning
Yangilik|Новость|News
Yakun|Итог|The outcome
Kengaytirilgan majlis|Расширенное совещание|The big meeting
Katta loyiha|Большой проект|Major project
Mavsumiy biznes|Сезонный бизнес|Seasonal business
Bayram|Праздник|Holiday
{0}-yil · {1}-chorak|{0} год · {1}-й квартал|{0} · quarter {1}
{0}-yil, {1}-chorak|{0} год, {1}-й квартал|{0}, quarter {1}
{0}-yil|{0} год|{0}
{0}-YIL|{0}-Й ГОД|YEAR {0}

// stoldagi hujjat va televizor
FUQARO MUROJAATI|ОБРАЩЕНИЕ ГРАЖДАНИНА|RESIDENT'S REQUEST
MA'LUMOTNOMA|СПРАВКА|BRIEFING NOTE
KENGASH SESSIYASI|СЕССИЯ КЕНГАША|COUNCIL SESSION
SHOSHILINCH|СРОЧНО|URGENT
TAYINLOV|НАЗНАЧЕНИЕ|APPOINTMENT
QO'NG'IROQ|ЗВОНОК|PHONE CALL
SHAXSIY|ЛИЧНОЕ|PERSONAL
MAJLIS KUN TARTIBI|ПОВЕСТКА СОВЕЩАНИЯ|MEETING AGENDA
LOYIHA TAKLIFI|ПРЕДЛОЖЕНИЕ ПРОЕКТА|PROJECT PROPOSAL
TADBIRKOR TAKLIFI|ПРЕДЛОЖЕНИЕ БИЗНЕСА|BUSINESS PROPOSAL
KO'RIB CHIQILSIN|РАССМОТРЕТЬ|FOR REVIEW
IJRO UCHUN|К ИСПОЛНЕНИЮ|FOR ACTION
O'ZBEKISTON RESPUBLIKASI · BOG'ISTON TUMANI HOKIMLIGI|РЕСПУБЛИКА УЗБЕКИСТАН · ХОКИМИЯТ БАГИСТАНСКОГО РАЙОНА|REPUBLIC OF UZBEKISTAN · BOGISTON DISTRICT OFFICE
O'zbekiston Respublikasi · Bog'iston tumani hokimligi|Республика Узбекистан · Хокимият Багистанского района|Republic of Uzbekistan · Bogiston district office
Murojaatchi: {0}|Заявитель: {0}|From: {0}
Tuman xalq deputatlari Kengashi|Районный Кенгаш народных депутатов|District council of people's deputies
Tayyorladi: N. Qosimova, iqtisodiyot bo'yicha o'rinbosar|Подготовила: Н. Касымова, заместитель по экономике|Prepared by N. Qosimova, deputy for the economy
JONLI|ЭФИР|LIVE
BOG'ISTON 24|БАГИСТАН 24|BOGISTON 24
Video qo'ng'iroq|Видеозвонок|Video call
Telefonda|По телефону|On the phone

// qaror va suhbat
Siz|Вы|You
Tuman hokimi|Хоким района|District governor
Qaroringiz?|Ваше решение?|Your decision?
Vaqt cheklangan|Время ограничено|Limited time
Vaqt tugadi · qaror sizsiz qabul qilindi|Время вышло · решение приняли без вас|Time's up · the decision was made without you
Vaqt tugadi: qaror sizsiz qabul qilindi|Время вышло: решение приняли без вас|Time's up: the decision was made without you
Suhbat tarixi|История разговора|Conversation history
Joriy masala|Текущий вопрос|The current issue
Hozircha bo'sh.|Пока пусто.|Nothing here yet.
Manba: {0}|Источник: {0}|Source: {0}
«Bog'iston haqiqati»|«Правда Багистана»|“The Bogiston Truth”

// tuman ma'lumotlari
Bog'iston tumani|Багистанский район|Bogiston district
Tug'ilish, {0}|Рождаемость, {0}|Births, {0}
Ishsizlik|Безработица|Unemployment
Kambag'allik|Бедность|Poverty
Xorijda ishlaydi|Работают за рубежом|Working abroad
Ichimlik suvi|Питьевая вода|Drinking water
Yillik tug'ilishlar (tuman)|Рождаемость по годам (район)|Births by year (district)
Yosh tarkibi, %|Возрастной состав, %|Age groups, %
Bog'cha va maktab|Детсады и школы|Kindergartens and schools
Bog'cha qamrovi (3–6 yosh)|Охват детсадами (3–6 лет)|Kindergarten coverage (ages 3–6)
Bog'cha qamrovi|Охват детсадами|Kindergarten coverage
Maqsad 80%|Цель 80%|Target 80%
Maktab yuklamasi|Загрузка школ|School load
O'quvchilar / o'rinlar|Ученики / места|Pupils / places
Infratuzilma|Инфраструктура|Infrastructure
Qoniqarsiz yo'llar|Плохие дороги|Roads in poor condition
Havo sifati indeksi|Индекс качества воздуха|Air quality index
Aholi guruhlari (ishonch)|Группы жителей (доверие)|Groups of residents (trust)
ovoz vazni {0}%|вес голоса {0}%|{0}% of the vote
Respublika (rasmiy)|Республика (официально)|The country (official figures)
Aholi, 1.01.2026|Население, 1.01.2026|Population, 1 Jan 2026
Tug'ilish, 2025|Рождаемость, 2025|Births, 2025
Ishsizlik, 2025 III ch.|Безработица, III кв. 2025|Unemployment, Q3 2025
Bog'iston tumani o'yin uchun to'qilgan. Uning ko'rsatkichlari shartli, lekin respublika o'rtacha ko'rsatkichlari va tendensiyalariga (stat.uz, Bandlik vazirligi, Hisob palatasi) tayanadi. Shtrixlangan ustunlar o'yindagi prognoz.|Багистанский район придуман для игры. Его показатели условны, но опираются на средние показатели и тенденции по республике (stat.uz, Министерство занятости, Счётная палата). Заштрихованные столбцы — прогноз в игре.|Bogiston district was invented for the game. Its figures are not real, but they follow national averages and trends (stat.uz, Ministry of Employment, Accounts Chamber). The striped bars are the game's forecast.
Yomon yo'llar|Плохие дороги|Bad roads
Maktab o'rinlari|Места в школах|School places
Havo sifati|Качество воздуха|Air quality
Migrantlar|Мигранты|Migrants

// chorak va yil
Yangi yil budjeti: {0} mlrd so'm. Shundan taxminan {1} mlrd majburiy xarajatlarga ketadi (kommunal to'lovlar, oshxonalar, yo'l, obodonlashtirish, avariyalar): qarorlar uchun {2} mlrd qoladi.|Бюджет на новый год: {0} млрд сумов. Из них примерно {1} млрд уйдёт на обязательные расходы (коммунальные платежи, столовые, дороги, благоустройство, аварии): на решения останется {2} млрд.|This year's budget is {0} bn soums. About {1} bn goes on compulsory costs (utilities, meals, roads, public works, breakdowns), which leaves {2} bn for your decisions.
Endi qarorlar vaqt bilan cheklangan.|Теперь время на решения ограничено.|From now on decisions are timed.
Bu chorakda: {0}.|В этом квартале: {0}.|This quarter: {0}.
{0} ta fuqaro qabuli|{0} {0#приём;приёма;приёмов} граждан|{0} resident{0#;s} to receive
qabul yo'q|приёма граждан нет|no residents to receive
{0} ta katta masala|{0} {0#крупный вопрос;крупных вопроса;крупных вопросов}|{0} major issue{0#;s}
Budjet qoldig'i|Остаток бюджета|Budget left
Maslahat: qaror oldidan yuqoridagi «Tuman» tugmasini bosib, ma'lumotlarga qarang. Xaritani sichqoncha yoki barmoq bilan aylantirish mumkin.|Совет: перед решением нажмите наверху «Район» и посмотрите на данные. Карту можно вращать мышью или пальцем.|Tip: before you decide, press District at the top and look at the figures. You can turn the map with the mouse or a finger.
Chorakni boshlash|Начать квартал|Start the quarter
Chorak yakunlandi|Квартал завершён|The quarter is over
Bosim: {0}/100. Bosim 70 dan oshsa, qaror vaqti qisqaradi, 100 ga yetsa, majburiy dam olasiz.|Давление: {0}/100. Выше 70 — времени на решения меньше, на 100 вам придётся отдыхать.|Pressure: {0}/100. Above 70 you get less time to decide; at 100 you are forced to rest.
Oila bilan kechki ovqat.|Ужин с семьёй.|Dinner with the family.
Bosim −8|Давление −8|Pressure −8
Sport va sayr.|Спорт и прогулки.|Sport and walks.
Bosim −6, keyingi chorakda bosim sekinroq o'sadi|Давление −6, в следующем квартале растёт медленнее|Pressure −6, and it rises more slowly next quarter
Shanba-yakshanba ham ishlayman.|Буду работать и в выходные.|Work at weekends too.
Viloyat ishonchi +3, bosim +5|Доверие области +3, давление +5|Region's trust +3, pressure +5
MALAKA OSHIRISH|ПОВЫШЕНИЕ КВАЛИФИКАЦИИ|TRAINING
Malaka oshirish: {0}|Повышение квалификации: {0}|Training: {0}
To'g'ri.|Верно.|Correct.
Noto'g'ri.|Неверно.|Wrong.
Malaka darajangiz oshdi ({0}): endi qaror vaqti 10% uzoqroq.|Ваша квалификация выросла ({0}): теперь на решения на 10% больше времени.|Your skill level has gone up ({0}): you now have 10% more time to decide.
Bu safar malaka oshmadi. Daftardagi kartalarni qayta o'qing.|На этот раз квалификация не выросла. Перечитайте карточки в блокноте.|No improvement this time. Read the cards in your notebook again.
{0} ta karta to'plandi. Yil oxirida ulardan savollar beriladi.|Собрано {0} {0#карточка;карточки;карточек}. В конце года по ним будут вопросы.|{0} card{0#;s} collected. At the end of the year there are questions about them.
Hali kartalar yo'q. Qaror qabul qilganingizda «Bilasizmi?» kartalari shu yerga yig'iladi.|Карточек пока нет. Когда вы принимаете решения, карточки «А вы знали?» собираются здесь.|No cards yet. The “Did you know?” cards you get after decisions are kept here.
Budjet kamomadi: viloyat ishonchi −5|Дефицит бюджета: доверие области −5|Budget deficit: region's trust −5

// va'dalar
12 ta ko'cha asfaltlanadi|заасфальтировать 12 улиц|to pave 12 streets
bog'cha navbati qisqaradi|сократить очередь в детсады|to shorten the kindergarten queue
ishsizlik kamayadi|снизить безработицу|to bring unemployment down
suvsiz mahallalarga suv keladi|дать воду махаллям, где её нет|to bring water to the mahallas without it
Va'da berildi|Обещание дано|Promise made

// shaxsiy hayot belgilari
Hovliga ko'chdingiz|Вы переехали в дом с двором|You moved into a house with a yard
Kvartira remont qilindi|Квартира отремонтирована|The flat has been renovated
Ipoteka|Ипотека|Mortgage
oyiga {0} mln|{0} млн в месяц|{0}M a month
Stavka yutdi|Ставка выиграла|Bet won
Stavka yutqazdi|Ставка проиграла|Bet lost
Oila baxti|Счастье семьи|Family happiness
Sog'liq|Здоровье|Health
Chekish boshlandi|Вы начали курить|You started smoking
Chekish tashlandi|Вы бросили курить|You quit smoking
Ichkilik|Алкоголь|Alcohol
+{0} qadah|+{0} {0#бокал;бокала;бокалов}|+{0} glass{0#;es}
Qimorga moyillik|Тяга к азартным играм|Urge to gamble
Sport|Спорт|Sport
har kuni|каждый день|every day
Budjetdan olindi|Взято из бюджета|Taken from the budget
«Loyiha»ga qo'yildi|Вложено в «проект»|Put into the “project”
Kredit|Кредит|Loan
+{0} mln qarz|+{0} млн долга|+{0}M of debt
To'y xarajati|Расходы на свадьбу|Wedding costs
Ko'mir|Уголь|Coal
{0} zaxiraga|{0}: в резерв|{0} for the reserve
{0} eksportga|{0}: на экспорт|{0} exported
{0} bozorga|{0}: на базар|{0} to the bazaar
Bozor narxi|Цены на базаре|Bazaar prices
pasaydi|снизились|went down
baland qoldi|остались высокими|stayed high
Har oylik majburiyat|Ежемесячное обязательство|Monthly commitment
{0} mlrd × {1} oy|{0} млрд × {1} мес.|{0} bn × {1} months
Tejash rejimi|Режим экономии|Savings mode
Ijro intizomi|Исполнительская дисциплина|Follow-through on orders
kuchaydi|усилилась|improved
susaydi|ослабла|slipped
Lavozimga tiklandingiz: {0} oylik maosh qoplandi (+{1} mln)|Вас восстановили в должности: выплачена зарплата за {0} мес. (+{1} млн)|You have been reinstated: {0} months of pay refunded (+{1}M)
Intizom: ogohlantirish bali ({0})|Дисциплина: балл предупреждения ({0})|Discipline: a warning point ({0})

// topshiriq va nazorat
Topshiriq berildi|Поручение дано|Order given
natijasi keyinroq|результат позже|results later
Nazoratga olindi|Взято на контроль|Marked for follow-up
bir oydan keyin o'zingiz tekshirasiz|через месяц проверите лично|you check it yourself in a month
Muddat belgilandi: bir oydan keyin shu yerga qaytib tekshirasiz|Срок назначен: через месяц вы вернётесь сюда с проверкой|Deadline set: you will come back here in a month to check
{0}ga ma'muriy jarima qo'llandi, ish uning hisobidan bajariladi|{0}: административный штраф, работа за счёт виновного|{0}: fined, and the work is at their expense
Kechirildi: ikki haftadan keyin yana tekshirasiz|Прощено: через две недели проверите снова|Let off: you check again in two weeks
Nazorat: {0}|Контроль: {0}|Follow-up: {0}
Hokim, siz bergan topshiriq bajarildi. O'zingiz ko'ring: odamlar rozi.|Хоким, ваше поручение выполнено. Посмотрите сами: люди довольны.|Governor, your order has been carried out. See for yourself: people are happy.
Bir oyda ish bitdi. Mas'ullar ikki marta kelib tekshirib ketishdi, rahmat.|За месяц всё сделали. Ответственные дважды приезжали с проверкой, спасибо.|It was finished within a month. The people in charge came twice to check. Thank you.
Hammasi joyida. Avval ishonmagandik, lekin bu safar so'z ustidan chiqishdi.|Всё в порядке. Мы сначала не верили, но в этот раз слово сдержали.|Everything's fine. We didn't believe it at first, but this time they kept their word.
Bir oy o'tdi, hech narsa o'zgarmadi. Mas'ullar «mablag' yo'q» deyapti.|Прошёл месяц, ничего не изменилось. Ответственные говорят: «денег нет».|A month has passed and nothing has changed. They say “there's no money”.
Ishni boshlashdi-yu, yarmida tashlab ketishdi. Yana o'sha ahvol.|Начали работу и бросили на половине. Всё как было.|They started and gave up halfway. We're back where we were.
Topshiriq qog'ozda qoldi. Bir marta ham hech kim kelmadi.|Поручение осталось на бумаге. Никто так и не приехал.|The order stayed on paper. Nobody came, not even once.
Kechirgan edingiz, ikki hafta muddat ham o'tdi.|Вы их простили, прошли и эти две недели.|You let them off, and the two extra weeks are up too.
Mas'ullarga rahmat, natija tuman kanalida e'lon qilinsin|Поблагодарить ответственных и рассказать о результате на канале района|Thank those responsible and post the result on the district channel
Nazoratdan olaman|Снять с контроля|Close the follow-up
Mas'ulni intizomiy javobgarlikka tortaman va jarima, ish uning hisobidan|Наказать ответственного и оштрафовать, работа за его счёт|Discipline and fine the person in charge, and make them pay for the work
Mas'ulga ma'muriy jarima, ish bir haftada uning hisobidan|Штраф ответственному, за неделю сделать за его счёт|Fine the person in charge: a week to do it at their own expense
Yana kechiraman, yana ikki hafta|Простить ещё раз, ещё две недели|Let them off again, two more weeks
Kechiraman: oxirgi marta, ikki hafta muddat|Простить в последний раз: две недели срока|Let them off one last time: two weeks
Hokimlik o'zi bajaradi, xarajat keyin undiriladi (0,03 mlrd)|Хокимият сделает сам, расходы взыщем потом (0,03 млрд)|The district does it and recovers the cost later (0.03 bn)
Mas'ul tashkilot|Ответственная организация|The organisation in charge
Ko'cha chiroqlari yonmaydi|Не горят уличные фонари|The street lights are out

// tuman bo'ylab
Tuman bo'ylab|По району|Around the district
Uydagilar kutyapti: soat 20:00 dan keyin qaytsangiz, oila norozi bo'ladi.|Дома ждут: вернётесь после 20:00 — семья обидится.|They're waiting at home: come back after 8 p.m. and your family will be upset.
Uyga o'zingiz haydab ketyapsiz: chiziq bo'ylab boring va uy oldida to'xtang.|Вы сами ведёте машину домой: держитесь линии и остановитесь у дома.|You are driving yourself home: follow the line and stop outside your home.
Uyga ketyapsiz.|Вы едете домой.|You are on your way home.
Hamid aka olib boradi: joyni tanlang. Yo'lda probka bo'lishi mumkin.|Хамид-ака отвезёт: выберите место. В пути бывают пробки.|Hamid aka will drive you: choose a place. There may be traffic jams.
majburiy|обязательно|must do
nazorat|контроль|follow-up
Avval majburiy ishni tugating|Сначала закончите обязательное дело|Finish the urgent job first
Majburiy ish bor|Есть обязательное дело|There's an urgent job
Uyga qaytish|Вернуться домой|Go home
Boshqarish: ← → rul, ↑ gaz, ↓ tormoz va orqaga. O'rtadagi to'siqdan o'tib bo'lmaydi: ko'k qayrilish belgisi yonida yoki chorrahada orqaga buriling.|Управление: ← → руль, ↑ газ, ↓ тормоз и задний ход. Через разделитель не проехать: разворачивайтесь у синего знака разворота или на перекрёстке.|Controls: ← → steer, ↑ accelerate, ↓ brake and reverse. You can't cross the central barrier: turn round at a blue U-turn sign or at a crossroads.
Bugungi joylar ko'rib chiqildi|Все места на сегодня осмотрены|You have seen every place for today
Uyga ketasiz: {0}. Kim olib boradi?|Пора домой: {0}. Как поедете?|Time to go home: {0}. How will you travel?
Avtobusda ketaman|Поеду на автобусе|Take the bus
Hamid aka tashlab qo'ysin|Пусть довезёт Хамид-ака|Have Hamid aka drop me off
O'zim haydab ketaman|Поведу сам{f#а;}|Drive myself
Yaqin bekatdan avtobusga chiqasiz, Hamid aka mashinani garajga olib ketadi|Вы сядете в автобус на ближайшей остановке, а Хамид-ака отгонит машину в гараж|You catch the bus at the nearest stop, and Hamid aka takes the car back to the garage
Rul sizda: o'ng qatorda, svetoforga qarab yuring|Вы за рулём: держитесь правого ряда и следите за светофором|You're at the wheel: keep to the right lane and watch the traffic lights
Soat {0}. Ish kuni tugadi, lekin «{1}» hal bo'lmaguncha uyga keta olmaysiz.|{0}. Рабочий день закончился, но домой нельзя, пока не решено «{1}».|It's {0}. The working day is over, but you can't go home until “{1}” is dealt with.
Ishni davom ettiraman|Продолжу работать|Carry on working
Soat {0}. Ish kuni tugadi. Nodira: «Hokim, uyga qaytamizmi?»|{0}. Рабочий день закончился. Нодира: «Хоким, едем домой?»|It's {0}. The working day is over. Nodira: “Shall we go home, governor?”
Uyga ketaman: oila kutyapti|Поеду домой: семья ждёт|Go home: the family is waiting
Ishni davom ettiraman: yana bir-ikki joyni ko'raman|Продолжу: посмотрю ещё одно-два места|Carry on: see another place or two
Haydovchi Hamid aka mashinani shu yerga olib keldi|Водитель Хамид-ака пригнал машину сюда|Your driver Hamid aka has brought the car here
Manzil yaqin: to'xtang|Место рядом: остановитесь|You're nearly there: stop
Yo'lda|В пути|On the road

// yo'l harakati va avariya
YHXX · jarima|ДПС · штраф|Traffic police · fine
Svetoforning qizil chirog'ida o'tdingiz (kamera). 3 BHM: {0}. Hamyondan yechildi.|Вы проехали на красный (камера). 3 БРВ: {0}. Списано из кошелька.|You went through a red light (camera). 3 base units: {0}. Taken from your wallet.
Bloger videosi: «Hokimning mashinasi yana qizil chiroqdan o'tdi»|Видео блогера: «Машина хокима снова проехала на красный»|A blogger's video: “The governor's car runs a red light again”
Hamid aka keskin tormoz berdi: «Kechirasiz, hokim!»|Хамид-ака резко затормозил: «Простите, хоким!»|Hamid aka braked hard: “Sorry, governor!”
Urilib ketdingiz: ehtiyot bo'ling!|Вы врезались: осторожнее!|You hit something: be careful!
Piyodaga tegib ketdingiz. U yiqilmadi, kechirim so'radingiz.|Вы задели пешехода. Он не упал, вы извинились.|You brushed against a pedestrian. They didn't fall, and you apologised.
Avariya! Oldingizdagi mashinaga {0} km/soat tezlikda urilib ketdingiz. Uning haydovchisi tushib keldi, YHXX chaqirildi.|Авария! Вы врезались в машину впереди на скорости {0} км/ч. Её водитель вышел, вызвали ДПС.|A crash! You ran into the car in front at {0} km/h. Its driver has got out and the traffic police have been called.
Aybimni tan olaman: zararni o'zim to'layman (2,4 mln so'm)|Признаю вину: ущерб оплачу из своих (2,4 млн сумов)|Admit it was my fault: I'll pay for the damage (2.4M soums)
Hokim ekanimni aytib, YHXX bilan «kelishaman»|Скажу, что я хоким, и «договорюсь» с ДПС|Say I'm the governor and “sort it out” with the police
YHXX · bayonnoma|ДПС · протокол|Traffic police · report
Yo'l-transport hodisasi. Aybdor: siz. Zarar {0}, hamyondan to'landi.|ДТП. Виновник: вы. Ущерб {0} оплачен из кошелька.|Road accident. At fault: you. Damage of {0} paid from your wallet.
Jabrlangan haydovchi voqeani telefonga yozib, internetga joyladi|Пострадавший водитель снял всё на телефон и выложил в интернет|The other driver filmed it all and put it online
Siz piyodani urib yubordingiz ({0} km/soat)! U yerda yotibdi, oyog'i jarohatlangan. Atrofga odamlar yig'ilyapti.|Вы сбили пешехода ({0} км/ч)! Он лежит на дороге, ранена нога. Собираются люди.|You have hit a pedestrian ({0} km/h)! He is lying on the road with an injured leg. A crowd is gathering.
Tez yordam chaqiraman, yonida qolaman va aybimni tan olaman|Вызову скорую, останусь рядом и признаю вину|Call an ambulance, stay with him and admit it was my fault
Hokim ekanimni aytib, ishni yopdirishga harakat qilaman|Скажу, что я хоким, и попробую замять дело|Say I'm the governor and try to have it hushed up
YHXX · tekshiruv|ДПС · проверка|Traffic police · inquiry
Piyoda urib yuborilgan hodisa bo'yicha tekshiruv boshlandi. Jabrlanuvchini davolash: {0}.|Начата проверка по наезду на пешехода. Лечение пострадавшего: {0}.|An inquiry into the accident has begun. Treatment for the injured man: {0}.
Guvohlar videoni tarqatdi: «Hokim piyodani urib, ishni yopdirmoqchi bo'ldi»|Свидетели выложили видео: «Хоким сбил пешехода и хотел замять дело»|Witnesses shared a video: “The governor hit a pedestrian and tried to hush it up”
Mashinani Hamid akaga qoldirib, avtobusda ketasiz|Машина остаётся Хамиду-ака, а вы едете на автобусе|You leave the car with Hamid aka and take the bus

// probkalar
Probka: {0}|Пробка: {0}|Traffic jam: {0}
Probka: {0}. Nodira: «{1}»|Пробка: {0}. Нодира: «{1}»|Traffic jam: {0}. Nodira: “{1}”
Avtobusga o'taman: avtobus yo'lagi bo'sh|Пересяду в автобус: его полоса свободна|Switch to the bus: its lane is clear
Piyoda boraman|Пойду пешком|Walk
Ortga qaytib, aylanma yo'ldan boraman|Вернусь и поеду в объезд|Turn back and go round
Probka tarqalishini kutaman (~35 daqiqa)|Подожду, пока рассосётся (~35 минут)|Wait for it to clear (~35 minutes)
«{0}» kutib turmaydi. Qanday yetib borasiz?|«{0}» ждать не будет. Как доберётесь?|“{0}” won't wait. How will you get there?
Qanday yetib borasiz?|Как доберётесь?|How will you get there?
Yaqin bekatga borasiz: avtobus o'z yo'lagida probkani chetlab o'tadi|Идёте к ближайшей остановке: автобус объедет пробку по своей полосе|You walk to the nearest stop: the bus passes the jam in its own lane
Navigator boshqa yo'lni ko'rsatdi|Навигатор показал другую дорогу|The navigator found another way
Kunduzi yo'l ta'miri, aylanma yo'l belgisi yo'q|дорогу чинят днём, знаков объезда нет|daytime roadworks and no diversion signs
Hokim, oldinda yo'l ta'miri. Pudratchi kunduzi, eng gavjum paytda asfaltni buzgan, aylanma yo'lni ham ko'rsatmagan.|Хоким, впереди ремонт дороги. Подрядчик вскрыл асфальт днём, в самый час пик, и объезд не обозначил.|Governor, there are roadworks ahead. The contractor dug up the asphalt in the busiest hours and didn't mark a diversion.
Ta'mirni tungi soatlarga ko'chirish: pudratchiga yozma topshiriq|Перенести ремонт на ночь: письменное поручение подрядчику|Move the work to the night: a written order to the contractor
Pudratchi endi 22:00 dan keyin ishlaydi, kunduzi probka yo'q.|Подрядчик теперь работает после 22:00, днём пробок нет.|The contractor now works after 10 p.m. and there are no jams by day.
YHXX bilan aylanma yo'l va belgilar qo'yish|Сделать с ДПС объезд и поставить знаки|Set up a diversion and signs with the traffic police
Aylanma yo'l belgilari qo'yildi, haydovchilar oldindan biladi.|Знаки объезда стоят, водители знают заранее.|The diversion signs are up and drivers know in advance.
Aralashmayman, ta'mir tugashi kerak|Не вмешиваюсь, ремонт надо закончить|Leave it: the work has to be finished
Chorrahada svetofor ishlamayapti|на перекрёстке не работает светофор|the traffic lights are out at the crossroads
Svetofor ertalabdan o'chgan. Hamma bir-biriga yo'l bermay, chorraha tiqilib qolgan.|Светофор погас с утра. Никто никому не уступает, перекрёсток встал.|The lights have been out since morning. Nobody gives way and the crossroads is jammed.
Bugunoq ta'mirlash va inspektor qo'yish (0,01 mlrd)|Починить сегодня и поставить инспектора (0,01 млрд)|Repair them today and post an officer (0.01 bn)
Svetofor kechqurungacha ishga tushdi.|К вечеру светофор заработал.|The lights were working by evening.
Aqlli svetofor tizimi loyihasi (0,08 mlrd)|Проект умных светофоров (0,08 млрд)|A smart traffic light project (0.08 bn)
Asosiy chorrahalarga aqlli svetofor o'rnatildi, kutish vaqti kamaydi.|На главных перекрёстках стоят умные светофоры, ждать приходится меньше.|Smart lights are in at the main crossroads and waiting times are down.
Bozor oldida ikki qator to'xtab olgan mashinalar|у базара машины стоят в два ряда|cars parked two deep outside the bazaar
Bozor oldida mashinalar ikki qator to'xtab olgan, yo'lning yarmi yopiq. Har kuni shu ahvol.|У базара машины встали в два ряда, полдороги закрыто. И так каждый день.|Cars are parked two deep outside the bazaar and half the road is blocked. It's like this every day.
Bozor yonida to'xtash joyi va evakuator xizmati|Парковка у базара и эвакуатор|A car park by the bazaar and a tow truck
Bozor yonida 60 o'rinli to'xtash joyi ochildi, yo'l bo'shadi.|У базара открыли парковку на 60 мест, дорога свободна.|A 60-space car park has opened by the bazaar and the road is clear.
YHXX reydi o'tkazsin|Пусть ДПС проведёт рейд|Have the traffic police run a raid
Reyd o'tdi, bir hafta tartib bo'ldi.|Рейд прошёл, неделю был порядок.|The raid took place, and there was order for a week.
To'y korteji yo'lni to'sib qo'ygan|свадебный кортеж перегородил дорогу|a wedding motorcade is blocking the road
To'y korteji yo'l o'rtasida to'xtab, yarim soatdan beri suratga tushyapti. Orqada o'nlab mashina.|Свадебный кортеж встал посреди дороги и уже полчаса фотографируется. Сзади десятки машин.|A wedding motorcade has stopped in the middle of the road and has been taking photos for half an hour. Dozens of cars are waiting behind it.
Mahalla raislari orqali kortej qoidalarini tushuntirish|Объяснить правила кортежей через председателей махаллей|Explain the motorcade rules through the mahalla chairmen
Mahallalarda kortej tartibi bo'yicha suhbatlar o'tdi, bunday holat kamaydi.|В махаллях провели беседы о кортежах, таких случаев стало меньше.|There were talks in the mahallas and it happens less often now.
YHXX jarima qo'llasin|Пусть ДПС оштрафует|Have the traffic police fine them
Kortej ishtirokchilariga jarima yozildi.|Участникам кортежа выписали штрафы.|The people in the motorcade were fined.
Yo'l-transport hodisasi: ikki mashina to'qnashgan|ДТП, столкнулись две машины|an accident, two cars have collided
Oldinda ikki mashina to'qnashgan, YHXX hali kelmagan. Yo'l butunlay yopilgan.|Впереди столкнулись две машины, ДПС ещё не приехала. Дорога полностью закрыта.|Two cars have collided ahead and the traffic police aren't here yet. The road is completely blocked.
Tez yordam va YHXXni chaqiraman, xavfli joyni qayta loyihalash (0,05 mlrd)|Вызвать скорую и ДПС, перепроектировать опасное место (0,05 млрд)|Call an ambulance and the police, and redesign the dangerous spot (0.05 bn)
Xavfli burilish qayta chizildi, to'siq va belgilar qo'yildi.|Опасный поворот переделали, поставили ограждение и знаки.|The dangerous bend was redrawn, with a barrier and signs.
YHXX o'zi hal qiladi|ДПС разберётся сама|The traffic police can handle it
Maktab oldida ota-onalar mashinalari|машины родителей у школы|parents' cars outside the school
Maktab tarqaldi: ota-onalar mashinalari yo'lni to'sib qo'ygan, bolalar mashinalar orasidan yuguradi.|Уроки кончились: машины родителей перегородили дорогу, дети бегают между ними.|School is out: parents' cars are blocking the road and children are running between them.
Maktab oldida qisqa to'xtash joyi va navbatchi (0,02 mlrd)|Место короткой остановки у школы и дежурный (0,02 млрд)|A drop-off bay by the school and someone on duty (0.02 bn)
Maktab oldida to'xtash joyi chizildi, navbatchi o'qituvchi turadi.|У школы разметили место остановки, дежурит учитель.|A drop-off bay has been marked by the school, with a teacher on duty.
Maktab avtobusi yo'lga qo'yish (0,04 mlrd)|Запустить школьный автобус (0,04 млрд)|Start a school bus (0.04 bn)
Maktab avtobusi qatnay boshladi, ertalab yo'l bo'shadi.|Школьный автобус начал ходить, утром дорога свободна.|The school bus is running and the road is clear in the mornings.

// kechqurun va oy yakuni
Va'da buzildi: bu oy ham kech qoldingiz|Обещание нарушено: вы снова задержались|Promise broken: you were late again this month
Va'dangizda turdingiz: oila xursand|Вы сдержали обещание: семья рада|You kept your promise: the family is happy
Tinch kechki ovqat. Bolalar kun haqida gapirib berdi.|Спокойный ужин. Дети рассказали, как прошёл день.|A quiet dinner. The children told you about their day.
Oy yakuni|Итоги месяца|Month-end
Eksport kooperativi soliq to'ladi: +{0} mlrd|Экспортный кооператив заплатил налоги: +{0} млрд|The export cooperative paid its taxes: +{0} bn
Eksport bozori yo'qotildi: subsidiya qaytmadi|Экспортный рынок потерян: субсидия не вернулась|The export market was lost: the subsidy didn't pay off
Do'stingizning biznesi kasod bo'ldi|Бизнес вашего друга прогорел|Your friend's business has failed
Kasalxonada bir hafta yotdingiz: davolanish 6 mln|Вы неделю лежали в больнице: лечение 6 млн|You spent a week in hospital: treatment cost 6M
Intizomiy jazo muddati o'tdi: yaxshi ish uchun|Дисциплинарное взыскание снято: за хорошую работу|Your disciplinary penalty has been lifted for good work
Topshiriqlar natijasi|Результаты поручений|How your orders went
Bu oy bergan topshiriqlaringiz qanday bajarildi. Ba'zilari bajarilmaydi: ijro nazoratini kuchaytiring.|Как выполнены ваши поручения за этот месяц. Некоторые не выполняются: усиливайте контроль исполнения.|How this month's orders were carried out. Some of them aren't: keep a closer check on the work.
Bajarildi|Выполнено|Done
Bajarilmadi|Не выполнено|Not done
Topshiriq bajarildi, aholi natijani ko'rdi.|Поручение выполнено, люди увидели результат.|The order was carried out and people saw the result.
Ijrochi muddatni o'tkazib yubordi, ish boshlanmadi.|Исполнитель сорвал срок, работа не началась.|The person in charge missed the deadline and the work never started.
Mablag' o'z vaqtida yetib bormadi, ish yarim yo'lda qoldi.|Деньги не пришли вовремя, работа встала на полпути.|The money didn't arrive in time and the work stopped halfway.
Mas'ul xodim hisobotda «bajarildi» deb yozgan, aslida o'zgarish yo'q.|Сотрудник написал в отчёте «выполнено», а на деле ничего не изменилось.|The official wrote “done” in the report, but nothing has changed.
Pudratchi sifatsiz ishladi, aholi yana shikoyat qilmoqda.|Подрядчик сделал плохо, люди снова жалуются.|The contractor did poor work and people are complaining again.
Tashkilotlar bir-biriga ishni yuklab, hech kim bajarmadi.|Организации перекладывали дело друг на друга, и никто его не сделал.|The organisations passed the job to one another and nobody did it.
Pul yetmadi|Не хватило денег|You've run out of money
Oy yakunida hamyon: {0}. To'lovlar kutib turmaydi.|В кошельке в конце месяца: {0}. Платежи ждать не будут.|Your wallet at the end of the month: {0}. The bills won't wait.
Jamg'armadan yopaman (omonat, dollar, oltin): {0} mln|Закрою из сбережений (вклад, доллары, золото): {0} млн|Use my savings (deposit, dollars, gold): {0}M
Bank krediti: {0} mln, oyiga 2,8%|Кредит в банке: {0} млн, 2,8% в месяц|Bank loan: {0}M at 2.8% a month
Qarindoshlardan qarz: {0} mln (oila baxti −6, 6 oyda qaytariladi)|Занять у родственников: {0} млн (счастье семьи −6, вернуть за 6 месяцев)|Borrow from relatives: {0}M (family happiness −6, repaid over 6 months)
Tuman budjetidan «vaqtincha» olaman: {0} mln|Взять «на время» из бюджета района: {0} млн|“Borrow” from the district budget: {0}M
Qarindoshlarga qarz qaytarish|Возврат долга родственникам|Repaying relatives
{0} {1} · OY YAKUNI|{0} {1} · ИТОГИ МЕСЯЦА|{0} {1} · MONTH-END
Hamyoningiz, mln so'm|Ваш кошелёк, млн сумов|Your wallet, million soums
Jamg'arma va qarz o'zgarishi|Изменение сбережений и долгов|Changes in savings and debts
Naqd|Наличные|Cash
Jami boylik|Всего имущества|Total wealth
Qarz|Долг|Debt
chekasiz|вы курите|you smoke
qimorga moyillik {0}|тяга к азартным играм {0}|urge to gamble {0}
budjetdan olingan {0} mln qaytarilmagan|взятые из бюджета {0} млн не возвращены|{0}M taken from the budget not returned
Tuman budjeti, mlrd so'm|Бюджет района, млрд сумов|District budget, billion soums
Mahalliy soliq rejasi|План местных налогов|Local tax plan
Haqiqiy tushum|Поступило фактически|Actually received
Qozonxonalar ko'miri|Уголь для котельных|Coal for boiler houses
{0} t sarflandi|израсходовано {0} т|{0} t used
{0} t yetmadi: shoshilinch xarid {1} mlrd|не хватило {0} т: срочная закупка {1} млрд|{0} t short: emergency purchase {1} bn
Majburiy xarajatlar jami|Всего обязательных расходов|Compulsory costs in total
Shu sur'atda budjet yetadi|При таком темпе бюджета хватит|At this rate the budget lasts
tugadi|закончился|it's gone
~{0} oy|на ~{0} мес.|~{0} months
Ko'mir zaxirasi|Запас угля|Coal in store
Ombor: saqlash va chirish|Склад: хранение и порча|Cold store: storage and spoilage
Intizom|Дисциплина|Discipline
jazo yo'q|взысканий нет|no penalties
ogohlantirish ballari {0}|баллы предупреждения {0}|warning points {0}
Keyingi oy|Следующий месяц|Next month
Hayfsan|Выговор|Reprimand
Jarima: maoshning 30%|Штраф: 30% зарплаты|Fine: 30% of pay
Lavozimidan ozod etish|Освобождение от должности|Dismissal

// oy hisobi qatorlari
Maosh yo'q: lavozimdan chetlatilgansiz|Зарплаты нет: вы отстранены от должности|No pay: you are suspended
Oylik maosh|Зарплата за месяц|Monthly pay
Turmush o'rtog'ingiz tejadi|Супруг{f#;а} сэкономил{f#;а}|Your spouse saved some money
Intizomiy jarima (maoshning 30%)|Дисциплинарный штраф (30% зарплаты)|Disciplinary fine (30% of pay)
Uy xarajatlari: oziq-ovqat, yo'l kira|Расходы на дом: продукты, проезд|Household costs: food, fares
Kommunal: gaz, svet (qish)|Коммунальные: газ, свет (зима)|Utilities: gas, electricity (winter)
Kommunal: gaz, svet, suv|Коммунальные: газ, свет, вода|Utilities: gas, electricity, water
Ipoteka to'lovi (hovli uchun)|Платёж по ипотеке (за дом)|Mortgage payment (for the house)
Ipoteka foizi (yiliga ~18%)|Проценты по ипотеке (~18% в год)|Mortgage interest (~18% a year)
Bolalar: maktab, bog'cha, kiyim|Дети: школа, детсад, одежда|Children: school, kindergarten, clothes
Sigaret: kuniga bir quti × 30 kun|Сигареты: пачка в день × 30 дней|Cigarettes: a pack a day × 30 days
Kredit to'lovi (foizi bilan)|Платёж по кредиту (с процентами)|Loan payment (with interest)
Kredit foizi (oyiga 2,8%)|Проценты по кредиту (2,8% в месяц)|Loan interest (2.8% a month)
Avtomatik jamg'arma (omonatga)|Автоматические сбережения (на вклад)|Automatic savings (to the deposit)
Do'stning biznesi kasod bo'ldi|Бизнес друга прогорел|Friend's business failed
«Loyiha» to'lovi (oyiga 10%)|Выплата «проекта» (10% в месяц)|“Project” payout (10% a month)
«Loyiha» yopildi, pul qaytmadi|«Проект» закрылся, деньги не вернулись|The “project” closed and the money is lost
Sevara: repetitor|Севара: репетитор|Sevara: tutor
Maktab, bog'cha va poliklinikalar kommunal to'lovi|Коммунальные платежи школ, детсадов и поликлиник|Utilities for schools, kindergartens and clinics
Obodonlashtirish va ko'cha yoritish|Благоустройство и уличное освещение|Public works and street lighting
Yo'llarni saqlash va qor tozalash|Содержание дорог и уборка снега|Road upkeep and snow clearing
Bog'cha va maktab oshxonalari|Столовые детсадов и школ|Kindergarten and school meals
Bayram tadbirlari (viloyat topshirig'i)|Праздничные мероприятия (поручение области)|Holiday events (ordered by the region)
Suv quvuri yorildi: shoshilinch ta'mir|Прорвало водопровод: срочный ремонт|Burst water main: emergency repair
Transformator kuydi: yangisi olindi|Сгорел трансформатор: куплен новый|Transformer burnt out: a new one bought
Maktab tomi oqdi: shoshilinch ta'mir|Потекла крыша школы: срочный ремонт|School roof leaked: emergency repair
Qozonxona qozoni ishdan chiqdi|Сломался котёл в котельной|A boiler broke down
Ko'prik tayanchi yemirildi|Размыло опору моста|A bridge support was washed away
Kanalizatsiya kollektori to'sildi|Засорился канализационный коллектор|The main sewer was blocked
Bog'cha isitish tizimi buzildi|Сломалось отопление в детсаду|Kindergarten heating broke down
Sel: ariq va yo'l yuvilib ketdi|Сель: размыло арык и дорогу|Mudflow: a ditch and a road washed away
Yordamchi mutaxassis oyligi|Зарплата помощника специалиста|Assistant specialist's pay
Ikkinchi haydovchi oyligi|Зарплата второго водителя|Second driver's pay
Bank kreditini qaytarish|Возврат банковского кредита|Repaying the bank loan
Savdo markazi qurib bitkazildi|Торговый центр построен|The shopping centre is finished
Qurilish yakunlandi|Строительство завершено|The building work is finished

// hamyon oynasi
Shaxsiy pulingiz (mln so'm). Oylik: {0} mln. Har oy oxirida hisob-kitob chiqadi.|Ваши личные деньги (млн сумов). Зарплата: {0} млн. Итоги подводятся в конце каждого месяца.|Your own money (million soums). Pay: {0}M. Accounts are drawn up at the end of every month.
Uy|Жильё|Home
Hovli|Дом с двором|House with a yard
Kvartira (remont)|Квартира (с ремонтом)|Flat (renovated)
Kvartira|Квартира|Flat
Ipoteka qoldig'i|Остаток ипотеки|Mortgage left
«Silk Profit» loyihasida: {0} mln. Oyiga 10% to'layapti... hozircha.|В проекте «Silk Profit»: {0} млн. Платит 10% в месяц... пока.|In the Silk Profit project: {0}M. It pays 10% a month... for now.
Qarzdan 5 mln to'lash|Погасить 5 млн долга|Pay off 5M of debt
Budjetdan olingan {0} mln ni qaytarish|Вернуть взятые из бюджета {0} млн|Return the {0}M taken from the budget
Chekishni tashlash (bosim +6)|Бросить курить (давление +6)|Quit smoking (pressure +6)
Oila va sog'liq|Семья и здоровье|Family and health
Bukmeker ilovasi|Приложение букмекера|Betting app
Yutish ehtimoli taxminan 45%, yutuq 1,9 baravar: o'rtacha har stavkadan 15% yo'qotasiz.|Вероятность выигрыша примерно 45%, выигрыш 1,9 к ставке: в среднем вы теряете 15% с каждой ставки.|The chance of winning is about 45% and a win pays 1.9 times the stake: on average you lose 15% of every bet.
1 mln tikish|Поставить 1 млн|Bet 1M
5 mln tikish|Поставить 5 млн|Bet 5M
Ilovani o'chirish|Удалить приложение|Delete the app
O'tgan oy|Прошлый месяц|Last month
Naqd pul yo'q|Нет наличных|No cash
Biznesdan erta chiqish: 8% yo'qotish|Ранний выход из бизнеса: потеря 8%|Leaving the business early: 8% lost
Pul qaytarildi. Xavf kamaydi, lekin hujjatlar izi qoldi.|Деньги возвращены. Риск снизился, но след в документах остался.|The money is back. The risk is lower, but there is still a paper trail.
Qisman qaytarildi, yana {0} mln qoldi|Возвращено частично, осталось ещё {0} млн|Partly returned, {0}M still to go
Chekishni tashladingiz. Oyiga {0} mln tejaladi.|Вы бросили курить. Экономия {0} млн в месяц.|You quit smoking. You save {0}M a month.
Yutdingiz: +{0} mln. Yana tikkingiz keladi...|Вы выиграли: +{0} млн. Хочется поставить ещё...|You won: +{0}M. You feel like betting again...
Yutqazdingiz: −{0} mln.|Вы проиграли: −{0} млн.|You lost: −{0}M.
Qaramlik kuchaymoqda.|Зависимость растёт.|The addiction is growing.
Ilova o'chirildi.|Приложение удалено.|App deleted.
Bank omonati|Вклад в банке|Bank deposit
Xavfsiz. Oyiga taxminan 1,4% foiz qo'shiladi, istalgan payt yechish mumkin.|Надёжно. Около 1,4% в месяц, снять можно в любой момент.|Safe. Earns about 1.4% a month and you can withdraw at any time.
Oltin|Золото|Gold
Uzoq muddatda qimmatini saqlaydi, lekin oyma-oy narxi tebranadi.|Надолго сохраняет ценность, но от месяца к месяцу цена колеблется.|Holds its value in the long run, but the price moves from month to month.
Dollar|Доллары|Dollars
So'm qadrsizlansa foyda beradi. Foiz bermaydi.|Выгодно, если сум дешевеет. Процентов не даёт.|Pays off if the soum weakens. Earns no interest.
Aksiyalar (fond birjasi)|Акции (фондовая биржа)|Shares (stock exchange)
Daromadi yuqoriroq bo'lishi mumkin, lekin xavfi ham katta: bir oyda 10% tushishi mumkin.|Доход может быть выше, но и риск больше: за месяц могут упасть на 10%.|Can earn more, but the risk is greater: they can fall 10% in a month.
Do'stning biznesi|Бизнес друга|A friend's business
Yaxshi oylarda 3% daromad, lekin biznes kasod bo'lsa, pulning katta qismi yo'qoladi.|В хорошие месяцы 3% дохода, но если бизнес прогорит, пропадёт большая часть денег.|3% in good months, but if the business fails you lose most of the money.

// budjet oynasi
Tuman budjeti|Бюджет района|District budget
Shu oy soliq rejasi|План налогов на месяц|This month's tax plan
Kutilayotgan tushum|Ожидаемые поступления|Expected revenue
Soliqlar|Налоги|Taxes
Ombor va eksport|Склад и экспорт|Store and exports
Tumanning o'z daromadlari (yer, mol-mulk solig'i, daromad solig'i ulushi), mlrd so'm/oy. Kulrang: reja, yashil: haqiqiy tushum, soya: keyingi 3 oy prognozi.|Собственные доходы района (налог на землю и имущество, доля подоходного налога), млрд сумов в месяц. Серым — план, зелёным — факт, тенью — прогноз на 3 месяца.|The district's own income (land and property tax, a share of income tax), bn soums a month. Grey: plan, green: actual, shaded: forecast for the next 3 months.
Soliq tushumi|Налоговые поступления|Tax revenue
Birinchi oy yakunidan keyin grafik paydo bo'ladi.|График появится после первого месяца.|The chart appears after the first month.
Soliq nazorati|Налоговый контроль|Tax enforcement
Yumshoq|Мягкий|Light
Qochish ~22%. Tadbirkorlar mamnun.|Уклонение ~22%. Предприниматели довольны.|Evasion ~22%. Businesses are pleased.
Me'yoriy|Обычный|Normal
Qochish ~15%.|Уклонение ~15%.|Evasion ~15%.
Qattiq|Жёсткий|Strict
Qochish ~10%. Tadbirkorlar norozi, tekshiruvchilarda pora xavfi.|Уклонение ~10%. Предприниматели недовольны, у проверяющих риск взяток.|Evasion ~10%. Businesses are unhappy, and inspectors may take bribes.
Yer solig'i koeffitsiyenti: {0}. Tushum rejadan 13% dan ko'p kam bo'lsa, viloyat ogohlantirish beradi.|Коэффициент земельного налога: {0}. Если поступит меньше плана более чем на 13%, область вынесет предупреждение.|Land tax coefficient: {0}. If revenue falls more than 13% short of the plan, the region issues a warning.
tabaqalashgan (0,7–2,5)|дифференцированный (0,7–2,5)|graded (0.7–2.5)
tabaqalashgan, 1,3x chegara bilan|дифференцированный, с пределом 1,3x|graded, capped at 1.3x
hammaga bir xil|одинаковый для всех|the same for everyone
hali Kengashda ko'rilmagan|Кенгаш ещё не рассматривал|not yet discussed by the council
Yumshoq nazorat: tadbirkorlar ishonchi oshadi, tushum kamayadi.|Мягкий контроль: доверие предпринимателей растёт, поступления падают.|Light enforcement: businesses trust you more, revenue falls.
Me'yoriy nazorat.|Обычный контроль.|Normal enforcement.
Qattiq nazorat: tushum oshadi, tadbirkorlar har oy norozi bo'ladi.|Жёсткий контроль: поступления растут, предприниматели недовольны каждый месяц.|Strict enforcement: revenue rises, and businesses grow unhappier every month.
Maktab, bog'cha va poliklinika qozonxonalari qishda oyiga 800 tonnagacha ko'mir yoqadi. Yozda arzon, qishda qimmat.|Котельные школ, детсадов и поликлиник зимой сжигают до 800 тонн угля в месяц. Летом он дешевле, зимой дороже.|In winter the boiler houses of schools, kindergartens and clinics burn up to 800 tonnes of coal a month. It's cheap in summer and expensive in winter.
Zaxira|Запас|In store
Hozirgi narx|Цена сейчас|Price now
1 tonna uchun|за 1 тонну|per tonne
Kelgusi qish prognozi|Прогноз на зиму|Winter forecast
iliq/odatiy/qattiq|тёплая/обычная/суровая|mild/average/severe
Odatiy qishga {0} t, qattiq qishga {1} t kerak. Ko'mir tugasa, qishda 1,5 baravar narxda shoshilinch olinadi va viloyat ogohlantiradi.|На обычную зиму нужно {0} т, на суровую — {1} т. Если уголь кончится, его срочно купят в 1,5 раза дороже, а область вынесет предупреждение.|An average winter takes {0} t, a severe one {1} t. If the coal runs out, it is bought in a hurry at 1.5 times the price and the region issues a warning.
+{0} t ({1} mlrd)|+{0} т ({1} млрд)|+{0} t ({1} bn)
Narxni barqarorlashtirish zaxirasi: sovutgichli ombor {0} t, band: {1} t. Mahsulot oyiga 2,5-3,5% chiriydi. Narx so'm/kg; soya: 6 oylik prognoz oralig'i.|Резерв для стабилизации цен: холодильный склад на {0} т, занято {1} т. В месяц портится 2,5–3,5% продуктов. Цена в сумах за кг; тень — диапазон прогноза на 6 месяцев.|The price reserve: a cold store for {0} t, {1} t in use. 2.5–3.5% spoils every month. Prices in soums per kg; the shading is the 6-month forecast range.
{0}: {1} so'm/kg · omborda {2} t|{0}: {1} сумов/кг · на складе {2} т|{0}: {1} soums/kg · {2} t in store
{0}: narxi|{0}: цена|{0}: price
Sotib olish 100 t ({0} mlrd)|Купить 100 т ({0} млрд)|Buy 100 t ({0} bn)
Ichki bozorga 100 t|100 т на внутренний рынок|100 t to the local market
Eksportga 100 t (+20%, logistika)|100 т на экспорт (+20%, логистика)|100 t for export (+20%, transport)
{0} t ko'mir olindi: {1} mlrd|Куплено {0} т угля: {1} млрд|{0} t of coal bought: {1} bn
Bozorda narx biroz tushdi.|Цены на базаре немного снизились.|Bazaar prices came down a little.
Narx baland paytda eksport: odamlar norozi.|Экспорт при высоких ценах: люди недовольны.|Exporting while prices are high: people are unhappy.
Ombor to'la|Склад заполнен|The store is full
Budjetda mablag' yetmaydi|В бюджете не хватает денег|There isn't enough money in the budget
Omborda yo'q|На складе нет|None in store
Kartoshka|Картофель|Potatoes
Piyoz|Лук|Onions

// intizom sabablari
{0}: e'tiborsiz qoldi|{0}: осталось без внимания|{0}: ignored
tartib buzilishi|нарушение порядка|a breach of the rules
xizmat mashinasida ketma-ket avariyalar|аварии на служебной машине одна за другой|one accident after another in the official car
piyodani urib yuborish: yo'l-transport hodisasi|наезд на пешехода: ДТП|hitting a pedestrian: a road accident
piyodani urib, ishni yashirishga urinish|наезд на пешехода и попытка это скрыть|hitting a pedestrian and trying to hide it
shoshilinch ish oxiriga yetkazilmadi|срочное дело не доведено до конца|an urgent job left unfinished
soliq tushumi rejadan ancha kam|налогов собрано намного меньше плана|tax revenue well below plan
maktab va bog'chalarda ko'mir yetmadi|школам и детсадам не хватило угля|schools and kindergartens ran out of coal
viloyat topshiriqlari bajarilmadi|поручения области не выполнены|the region's orders not carried out
tuman budjeti kamomadda|дефицит бюджета района|a deficit in the district budget

// yakun
BESH YILLIK YAKUN|ИТОГ ПЯТИ ЛЕТ|FIVE YEARS IN OFFICE
Raqam bilan ishlovchi|Работает с цифрами|Works with figures
Halol rahbar|Честный руководитель|An honest leader
Bosimga chidamli|Устойчив к давлению|Stands up to pressure
Nomi oqlangan|Доброе имя восстановлено|Name cleared
Xalq ishonchi|Доверие людей|The people's trust
Bilimdon|Знаток|Well read
Sizning so'nggi katta qarorlaringiz|Ваши последние крупные решения|Your latest major decisions
Qaytadan boshlash|Начать заново|Start again
Kasblarga qaytish|Вернуться к профессиям|Back to the jobs

// plakatlar
SUV KERAK!|НУЖНА ВОДА!|WE NEED WATER!
RAHMAT!|СПАСИБО!|THANK YOU!
BOZORNI QOLDIRING!|ОСТАВЬТЕ БАЗАР!|KEEP THE BAZAAR!
3-SMENA YETAR!|ХВАТИТ 3-Й СМЕНЫ!|NO MORE 3RD SHIFT!
TOZA HAVO!|ЧИСТЫЙ ВОЗДУХ!|CLEAN AIR!
BIZ HALI KAMBAG'ALMIZ|МЫ ВСЁ ЕЩЁ БЕДНЫЕ|WE ARE STILL POOR
BOG'NI QAYTARING!|ВЕРНИТЕ ПАРК!|GIVE BACK THE PARK!
XUSH KELIBSIZ!|ДОБРО ПОЖАЛОВАТЬ!|WELCOME!
MAKTAB KERAK!|НУЖНА ШКОЛА!|WE NEED A SCHOOL!
ISTE'FO!|В ОТСТАВКУ!|RESIGN!
NAVRO'Z|НАВРУЗ|NAVRUZ
TABRIK!|ПОЗДРАВЛЯЕМ!|CONGRATULATIONS!

// tugmalar (rul)
Chapga burish|Повернуть влево|Turn left
O'ngga burish|Повернуть вправо|Turn right
Tormoz|Тормоз|Brake
Gaz|Газ|Accelerator

// joylar
Tuman hokimligi|Районный хокимият|District office
Qabul kuni|День приёма|Reception day
14-maktab|Школа № 14|School No. 14
Bog'cha uchun yer|Участок под детсад|Kindergarten site
Istiqlol bog'i|Парк Истиклол|Istiqlol Park
{0} mahallasi|Махалля {0}|{0} mahalla
Navbahor mahallasi|Махалля Навбахор|Navbahor mahalla
Oqsoy mahallasi|Махалля Аксай|Oqsoy mahalla
Sho'rko'l mahallasi|Махалля Шуркуль|Shorkol mahalla
Oqsoy mahallasi va daryo bo'yi|Махалля Аксай и берег реки|Oqsoy mahalla and the riverside
Fermer dalalari va kanal|Поля фермеров и канал|Farm fields and the canal
Fermer dalalari|Поля фермеров|Farm fields
Sanoat zonasi|Промзона|Industrial zone
Uyingiz|Ваш дом|Your home
Uyingiz (hovli)|Ваш дом (с двором)|Your home (house with a yard)
Uyingiz (kvartira)|Ваш дом (квартира)|Your home (flat)
Sharqiy yo'l|Восточная дорога|East road
Yangi dehqon bozori|Новый дехканский рынок|New farmers' market
Tuman ko'p tarmoqli shifoxonasi|Районная многопрофильная больница|District general hospital
Bosh archa, hokimlik maydoni|Главная ёлка, площадь у хокимията|The New Year tree, district office square
Lunapark|Лунапарк|Funfair
«Oybarchin» muz saroyi|Ледовый дворец «Ойбарчин»|Oybarchin ice palace
Bog'iston teleminorasi|Телебашня Багистана|Bogiston TV tower
Markaziy ko'cha|Центральная улица|Main street
Markaziy ko'cha, do'konlar|Центральная улица, магазины|Main street, shops
Maktab oldidagi chorraha|Перекрёсток у школы|Crossroads by the school
Kanal bo'yi|Берег канала|Canal bank
Daryo ko'prigi|Мост через реку|River bridge
Daryo bo'yi|Берег реки|Riverside
Avtobus bekati|Автобусная остановка|Bus stop

// guruhlar
Oilalar|Семьи|Families
Bolali oilalar, ota-onalar|Семьи с детьми, родители|Families with children, parents
Yoshlar|Молодёжь|Young people
18–30 yoshlilar|От 18 до 30 лет|Aged 18–30
Ishchilar|Рабочие|Workers
Ishchilar va migrant oilalari|Рабочие и семьи мигрантов|Workers and migrants' families
Keksalar|Пожилые|Older people
Pensionerlar, nuroniylar|Пенсионеры, ветераны|Pensioners, veterans
Fermerlar|Фермеры|Farmers
Fermer va dehqonlar|Фермеры и дехкане|Farmers and smallholders
Tadbirkorlar|Предприниматели|Entrepreneurs
Kichik biznes|Малый бизнес|Small business

// odamlar
Nodira Qosimova|Нодира Касымова|Nodira Qosimova
Hokim o'rinbosari, iqtisodiyot|Заместитель хокима, экономика|Deputy governor, economy
Botir Salimov|Ботир Салимов|Botir Salimov
Viloyat hokimining birinchi o'rinbosari|Первый заместитель хокима области|First deputy to the regional governor
Karim Yo'ldoshev|Карим Юлдашев|Karim Yo'ldoshev
Navbahor mahallasi raisi|Председатель махалли Навбахор|Chairman of Navbahor mahalla
Laylo Hamidova|Лайло Хамидова|Laylo Hamidova
Tuman Kengashi raisi|Председатель районного Кенгаша|Chair of the district council
Madina Tursunova|Мадина Турсунова|Madina Tursunova
«Bog'iston 24» blogeri|Блогер «Багистан 24»|Blogger, Bogiston 24
Anvar Rahimov|Анвар Рахимов|Anvar Rahimov
«Oltin Saroy Invest» MChJ direktori|Директор ООО «Oltin Saroy Invest»|Director of Oltin Saroy Invest LLC
Feruza|Феруза|Feruza
Turmush o'rtog'ingiz, o'qituvchi|Ваша жена, учительница|Your wife, a teacher
Rustam|Рустам|Rustam
Turmush o'rtog'ingiz, muhandis|Ваш муж, инженер|Your husband, an engineer
Bekzod|Бекзод|Bekzod
To'ng'ich o'g'lingiz, talaba, 19 yosh|Ваш старший сын, студент, 19 лет|Your eldest son, a student, 19
Sevara|Севара|Sevara
Qizingiz, 11-sinf, 16 yosh|Ваша дочь, 11-й класс, 16 лет|Your daughter, year 11, aged 16
Jasur|Жасур|Jasur
O'g'lingiz, 5-sinf, 11 yosh|Ваш сын, 5-й класс, 11 лет|Your son, year 5, aged 11
Mohinur|Мохинур|Mohinur
Kenja qizingiz, 6 yosh|Ваша младшая дочь, 6 лет|Your youngest daughter, aged 6
Sherali|Шерали|Sherali
Sinfdoshingiz, «ishbilarmon»|Ваш одноклассник, «делец»|Your old classmate, a “dealmaker”
Ilhom Karimov|Илхом Каримов|Ilhom Karimov
Tuman moliya bo'limi boshlig'i|Начальник финансового отдела района|Head of the district finance department
Davron Saidov|Даврон Саидов|Davron Saidov
Tadbirkor, «Saidov Qurilish» MChJ|Предприниматель, ООО «Saidov Qurilish»|Entrepreneur, Saidov Qurilish LLC
Jahongir Tursunov|Жахонгир Турсунов|Jahongir Tursunov
Hokimlik bosh mutaxassisi|Главный специалист хокимията|Chief specialist at the district office
Hamid aka|Хамид-ака|Hamid aka
Xizmat haydovchisi|Служебный водитель|Your official driver
Bank xodimi|Сотрудница банка|Bank employee
Tijorat banki filiali|Филиал коммерческого банка|Commercial bank branch
Kompaniya vakili|Представитель компании|Company representative
Xorijiy investor|Иностранный инвестор|Foreign investor
Sherzod Aliyev|Шерзод Алиев|Sherzod Aliyev
Tuman prokurori|Прокурор района|District prosecutor
Advokat|Адвокат|Lawyer
Yuridik maslahatchi|Юридический советник|Legal adviser
Onangiz|Ваша мама|Your mother
Oila|Семья|Family
Ra'no opa|Раъно-опа|Ra'no opa
Navbahor mahallasi, 67 yosh|Махалля Навбахор, 67 лет|Navbahor mahalla, aged 67
Dilnoza Rahimova|Дилноза Рахимова|Dilnoza Rahimova
Sho'rko'l, 27 yosh, tarbiyachi|Шуркуль, 27 лет, воспитательница|Shorkol, 27, kindergarten teacher
Sardor Qodirov|Сардор Кодиров|Sardor Qodirov
Oqsoy, 24 yosh, qaytgan migrant|Аксай, 24 года, вернулся с заработков|Oqsoy, 24, a returned migrant
Qodir Usmonov|Кодир Усмонов|Qodir Usmonov
Fermer|Фермер|Farmer
To'lqin ota|Тулкин-ата|To'lqin ota
Oqsoy, 71 yosh, pensioner|Аксай, 71 год, пенсионер|Oqsoy, 71, pensioner
Malika Tursunova|Малика Турсунова|Malika Tursunova
Tikuvchilik sexi egasi|Владелица швейного цеха|Owner of a sewing workshop
Bozor sotuvchisi|Продавщица на базаре|Market trader
Markaziy bozor|Центральный базар|Central bazaar
Bahrom Nazarov|Бахром Назаров|Bahrom Nazarov
Quruvchi tadbirkor|Предприниматель-строитель|Building contractor
Bahodir Aliyev|Баходир Алиев|Bahodir Aliyev
41 yosh, nogironligi bor|41 год, имеет инвалидность|41, has a disability
Muqaddas opa|Мукаддас-опа|Muqaddas opa
Oqsoy, 58 yosh|Аксай, 58 лет|Oqsoy, aged 58
Jamshid|Жамшид|Jamshid
Qarindoshingiz, 33 yosh|Ваш родственник, 33 года|Your relative, aged 33
Zarina Ergasheva|Зарина Эргашева|Zarina Ergasheva
Talaba, 19 yosh|Студентка, 19 лет|Student, aged 19
Ravshan Hamidov|Равшан Хамидов|Ravshan Hamidov
Navbahor, 45 yosh|Навбахор, 45 лет|Navbahor, aged 45
Zavod egasi|Владелец завода|Factory owner
G'isht zavodi|Кирпичный завод|Brick factory
Saodat|Саодат|Saodat
31 yosh|31 год|Aged 31
Talabalar|Студенты|Students
Oqsoy kolleji|Колледж в Аксае|Oqsoy college
Ota-onalar vakili|Представитель родителей|Parents' representative
Tashabbus guruhi|Инициативная группа|Campaign group
Pudratchi|Подрядчик|Contractor
Yo'l qurilishi|Дорожное строительство|Road building
Hamida opa|Хамида-опа|Hamida opa
74 yosh, yolg'iz|74 года, живёт одна|74, lives alone
Ulug'bek|Улугбек|Ulug'bek
11-sinf o'quvchisi|Ученик 11-го класса|Year 11 pupil
Gulnora Ergasheva|Гульнора Эргашева|Gulnora Ergasheva
14-maktab direktori|Директор школы № 14|Head of School No. 14
Bosh shifokor|Главный врач|Chief doctor
Tuman poliklinikasi|Районная поликлиника|District clinic
Bandlik bo'limi boshlig'i|Начальник отдела занятости|Head of the employment department
Hokimlik|Хокимият|District office
Otabek|Отабек|Otabek
IT-startap asoschisi|Основатель IT-стартапа|IT start-up founder
Zulfiya opa|Зульфия-опа|Zulfiya opa
Oqsoy, 49 yosh|Аксай, 49 лет|Oqsoy, aged 49
Nilufar|Нилуфар|Nilufar
29 yosh, Koreyadan qaytgan|29 лет, вернулась из Кореи|29, back from Korea
Abdurahmon ota|Абдурахмон-ата|Abdurahmon ota
76 yosh|76 лет|Aged 76
Baxtiyor Sobirov|Бахтиёр Собиров|Baxtiyor Sobirov
Hokim o'rinbosari: qurilish va kommunal|Заместитель хокима: строительство и ЖКХ|Deputy governor: construction and utilities
Akmal Yusupov|Акмаль Юсупов|Akmal Yusupov
«Yusupov Yo'l Qurilish» MChJ direktori|Директор ООО «Yusupov Yo‘l Qurilish»|Director of Yusupov Yo'l Qurilish LLC
Sherzod Mirzayev|Шерзод Мирзаев|Sherzod Mirzayev
«Kompyuter Servis» MChJ|ООО «Kompyuter Servis»|Kompyuter Servis LLC
Farrux Rasulov|Фаррух Расулов|Farrux Rasulov
«Agro Savdo Invest» direktori|Директор «Agro Savdo Invest»|Director of Agro Savdo Invest
Kamola Nazarova|Камола Назарова|Kamola Nazarova
Tadbirkor|Предпринимательница|Entrepreneur
Avtosalon vakili|Представитель автосалона|Car showroom representative
Avtomobil dileri|Автодилер|Car dealer
Shahnoza|Шахноза|Shahnoza
36 yosh, ona|36 лет, мама|36, a mother

// kartalar
Intizomiy jazolar|Дисциплинарные взыскания|Disciplinary penalties
Davlat fuqarolik xizmatchisiga intizomiy jazo sifatida hayfsan yoki o'rtacha oylik ish haqining 30 foizidan ko'p bo'lmagan miqdorda jarima qo'llanishi mumkin. Jiddiy holatlarda xizmatchi lavozimdan ozod etiladi.|За дисциплинарный проступок государственному служащему могут объявить выговор или назначить штраф не более 30 процентов среднемесячной зарплаты. В серьёзных случаях служащего освобождают от должности.|As a disciplinary penalty, a civil servant can be given a reprimand or a fine of no more than 30 per cent of average monthly pay. In serious cases the person is dismissed.
Daryo.uz|Daryo.uz|Daryo.uz
Davlat xizmatchisiga intizomiy jarima maoshning qancha qismigacha bo'lishi mumkin?|До какой части зарплаты может доходить дисциплинарный штраф госслужащего?|How much of a civil servant's pay can a disciplinary fine take?
30 foizigacha|До 30 процентов|Up to 30 per cent
50 foizigacha|До 50 процентов|Up to 50 per cent
To'liq oylik|Вся зарплата|The whole month's pay
Yer solig'i koeffitsiyentlari|Коэффициенты земельного налога|Land tax coefficients
Tuman Kengashlari yer solig'i stavkalariga mahalla, ko'cha kesimida 0,7 dan 3,0 gacha kamaytiruvchi va oshiruvchi koeffitsiyent qo'llaydi. Ayrim tumanlar jismoniy shaxslar uchun soliq o'tgan yilgidan 1,3 baravardan oshmasligini ham belgilagan.|Районные Кенгаши применяют к ставкам земельного налога понижающие и повышающие коэффициенты от 0,7 до 3,0 по махаллям и улицам. Некоторые районы установили также, что налог для граждан не может превышать прошлогодний более чем в 1,3 раза.|District councils apply coefficients from 0.7 to 3.0 to the land tax rates, mahalla by mahalla and street by street. Some districts have also ruled that the tax on individuals may not exceed last year's by more than 1.3 times.
Lex.uz: Jalaquduq tumani Kengashi qarori|Lex.uz: решение Кенгаша Джалакудукского района|Lex.uz: decision of the Jalaquduq district council
Yer solig'iga mahalla kesimida koeffitsiyentni kim belgilaydi?|Кто устанавливает коэффициенты земельного налога по махаллям?|Who sets the land tax coefficients for each mahalla?
Tuman Kengashi|Районный Кенгаш|The district council
Bank|Банк|The bank
Mahalla raisi|Председатель махалли|The mahalla chairman
Qimor va bukmekerlik|Азартные игры и букмекеры|Gambling and bookmakers
2025-yildan O'zbekistonda lotereya, bukmekerlik va internetdagi tavakkal o'yinlar faqat litsenziya asosida qonuniy. Qonun o'yinga qaram bo'lgan shaxslar reyestrini ham nazarda tutadi. Bukmekerda o'rtacha hisobda o'yinchi emas, bukmeker yutadi.|С 2025 года лотереи, букмекеры и азартные игры в интернете в Узбекистане законны только по лицензии. Закон предусматривает и реестр людей с игровой зависимостью. В среднем у букмекера выигрывает не игрок, а букмекер.|Since 2025 lotteries, bookmakers and online gambling have been legal in Uzbekistan only with a licence. The law also provides for a register of people addicted to gambling. On average it is the bookmaker who wins, not the player.
Spot.uz|Spot.uz|Spot.uz
Bukmekerda uzoq muddatda kim yutadi?|Кто выигрывает у букмекера на долгом отрезке?|Who wins at a bookmaker's in the long run?
Bukmeker|Букмекер|The bookmaker
Ko'p o'ynagan odam|Тот, кто много играл|Whoever plays the most
Hamma teng|Все одинаково|Everyone equally
Moliyaviy piramida|Финансовая пирамида|Financial pyramid
«Oyiga 10% kafolatli daromad» va'da qilgan loyihalar ko'pincha piramida bo'ladi: eski ishtirokchilarga yangilarning puli to'lanadi, oqim to'xtagach hamma pul yo'qoladi. Litsenziyasi yo'q tashkilotga pul bermang.|Проекты с обещанием «гарантированные 10% в месяц» часто оказываются пирамидой: старым участникам платят деньгами новых, а когда приток кончается, пропадают все деньги. Не отдавайте деньги организации без лицензии.|Projects that promise “a guaranteed 10% a month” are often pyramids: old members are paid with the money of new ones, and when the flow stops, all the money is lost. Don't give money to an organisation without a licence.
Oyiga 10% kafolatli daromad va'dasi nimaning belgisi?|О чём говорит обещание гарантированных 10% в месяц?|What does a promise of a guaranteed 10% a month tell you?
Piramida xavfi|О риске пирамиды|It may be a pyramid
Yaxshi bank|О хорошем банке|It is a good bank
Davlat dasturi|О государственной программе|It is a state programme
Oila budjeti|Семейный бюджет|The family budget
Oylik kelishi bilan avval jamg'armaga (masalan, 10-20%) ajratish, keyin xarajat qilish odatini ko'pchilik moliyachilar maslahat beradi. Shunda kutilmagan xarajat (kasallik, kontrakt) qarzsiz yopiladi.|Многие финансисты советуют сразу после зарплаты откладывать часть (например, 10–20%), а уже потом тратить. Тогда непредвиденные расходы (болезнь, контракт) покрываются без долгов.|Many financial advisers suggest putting part of your pay aside as soon as it arrives (say, 10–20%) and only then spending. Unexpected costs such as illness or tuition fees can then be met without debt.
Jamg'armani qachon ajratish kerak?|Когда нужно откладывать сбережения?|When should you put savings aside?
Oylik kelishi bilan|Сразу после зарплаты|As soon as you are paid
Oy oxirida qolsa|В конце месяца, если останется|At the end of the month, if anything is left
Faqat bayramda|Только в праздники|Only on holidays
Kreditning narxi|Цена кредита|What a loan costs
Oyiga 2,8% ko'rinishi kichik, lekin bir yilda bu taxminan 39% ga teng. Iste'mol krediti faqat aniq to'lov rejasi bo'lsa olinadi.|2,8% в месяц выглядят скромно, но за год это примерно 39%. Потребительский кредит берут только с чётким планом выплат.|2.8% a month looks small, but over a year it comes to about 39%. Take a consumer loan only if you have a clear plan for repaying it.
Oyiga 2,8% foiz yiliga taxminan qancha bo'ladi?|Сколько примерно составят за год 2,8% в месяц?|Roughly how much is 2.8% a month over a year?
Taxminan 39%|Примерно 39%|About 39%
Prognoz ehtimol bilan aytiladi|Прогноз говорит о вероятности|A forecast is a probability
Ob-havo, narx va soliq tushumi prognozi aniq son emas, oraliq: «70% ehtimol bilan». Yaxshi rejalashtiruvchi yomon ssenariyga ham zaxira qoldiradi.|Прогноз погоды, цен и налогов — это не точное число, а диапазон: «с вероятностью 70%». Хороший плановик оставляет запас и на плохой сценарий.|A forecast of weather, prices or tax revenue is a range, not an exact figure: “with 70% probability”. A good planner keeps a reserve for the bad scenario too.
Prognozdan to'g'ri foydalanish qanday?|Как правильно пользоваться прогнозом?|How should you use a forecast?
Yomon ssenariyga ham zaxira qoldirish|Оставить запас и на плохой сценарий|Keep a reserve for the bad scenario too
Faqat o'rtacha songa ishonish|Верить только средней цифре|Trust only the average figure
Prognozga qaramaslik|Не смотреть на прогноз|Ignore the forecast
Narxni barqarorlashtirish zaxirasi|Резерв для стабилизации цен|A reserve to steady prices
Kuzda hosil arzon paytida kartoshka, piyoz kabi mahsulotlarni sovutgichli omborga olib, qish-bahorda bozorga chiqarish narx sakrashini yumshatadi. Lekin omborda mahsulot chiriydi, saqlash pul turadi, narx ham har doim oshavermaydi.|Если осенью, когда урожай дешёвый, заложить картофель и лук в холодильный склад, а зимой и весной вывести на базар, скачок цен смягчается. Но продукты на складе портятся, хранение стоит денег, и цены растут не всегда.|Buying potatoes and onions in autumn, when the harvest is cheap, keeping them in cold storage and selling them in winter and spring softens price jumps. But stored food spoils, storage costs money, and prices don't always rise.
Zaxiraning asosiy xavfi nima?|В чём главный риск резерва?|What is the main risk of a reserve?
Chirish va narx kutilganidek oshmasligi|Порча и то, что цена не вырастет, как ждали|Spoilage, and prices that don't rise as expected
Hech qanday xavf yo'q|Никакого риска нет|There is no risk
Faqat ob-havo|Только погода|Only the weather
Chekishning narxi|Цена курения|What smoking costs
Kuniga bir quti sigaret bir oyda taxminan 30 quti, bir yilda 365 quti degani. Pul bilan birga yurak-qon tomir va o'pka kasalliklari xavfi ham ortadi.|Пачка сигарет в день — это примерно 30 пачек в месяц и 365 в год. Вместе с расходами растёт и риск болезней сердца, сосудов и лёгких.|A pack a day is about 30 packs a month and 365 a year. Along with the cost, the risk of heart, blood vessel and lung disease goes up.
Kuniga bir quti chekish bir yilda necha qutiga teng?|Пачка в день — это сколько пачек в год?|A pack a day is how many packs a year?
Tug'ilish kamaymoqda|Рождаемость снижается|Fewer babies are being born
2026-yil 1-yanvar holatiga O'zbekiston doimiy aholisi 38 236,7 ming kishi. 2025-yilda 879,6 ming chaqaloq tug'ilgan, bu 2024-yilga nisbatan 46,8 ming kam. Tug'ilish kamaysa, bog'chaga talab 3–6 yildan keyin, maktabga talab esa 7 yildan keyin o'zgaradi.|На 1 января 2026 года постоянное население Узбекистана — 38 236,7 тыс. человек. В 2025 году родилось 879,6 тыс. детей, на 46,8 тыс. меньше, чем в 2024-м. Если рождаемость падает, спрос на детсады меняется через 3–6 лет, а на школы — через 7.|On 1 January 2026 Uzbekistan had 38,236,700 permanent residents. 879,600 babies were born in 2025, 46,800 fewer than in 2024. When births fall, demand for kindergartens changes after 3–6 years and for schools after 7.
Milliy statistika qo'mitasi: demografik holat, 2025|Национальный комитет по статистике: демографическая ситуация, 2025|National Statistics Committee: demographic situation, 2025
Tug'ilish kamaya boshlasa, qaysi talab birinchi bo'lib o'zgaradi?|Если рождаемость начинает снижаться, какой спрос изменится первым?|When births start to fall, which demand changes first?
Bog'cha o'rinlari|Места в детсадах|Kindergarten places
Pensiya xarajatlari|Расходы на пенсии|Pension spending
Bog'cha qamrovi va xususiy sheriklik|Охват детсадами и частные партнёры|Kindergarten coverage and private partners
Mamlakatda maktabgacha ta'lim qamrovi 78% ga yetgan, lekin 39 ta tuman va shaharda 70% dan past. Qamrovi past hududlarda kamida 150 o'rinli nodavlat bog'cha ochilsa, 7 yilgacha 5 mlrd so'mgacha imtiyozli kredit beriladi.|Охват дошкольным образованием в стране достиг 78%, но в 39 районах и городах он ниже 70%. Там, где охват низкий, на частный детсад не менее чем на 150 мест дают льготный кредит до 5 млрд сумов на срок до 7 лет.|Pre-school coverage has reached 78% nationwide, but in 39 districts and cities it is below 70%. Where coverage is low, a private kindergarten with at least 150 places can get a subsidised loan of up to 5 bn soums for up to 7 years.
President.uz|President.uz|President.uz
Qamrov past hududda 150 o'rinli nodavlat bog'chaga qanday imtiyozli kredit beriladi?|Какой льготный кредит дают на частный детсад на 150 мест там, где охват низкий?|What subsidised loan can a private kindergarten with 150 places get where coverage is low?
5 mlrd so'mgacha, 7 yilgacha|До 5 млрд сумов, до 7 лет|Up to 5 bn soums, up to 7 years
1 mlrd so'mgacha, 1 yilga|До 1 млрд сумов, на 1 год|Up to 1 bn soums, for 1 year
Hech qanday kredit yo'q|Никакого кредита|No loan at all
Bog'cha navbati ochiq|Очередь в детсад открыта|The kindergarten queue is public
Bog'chaga navbat my.gov.uz orqali onlayn yuritiladi. 2025-yil 1-yanvardan kambag'al oilalar farzandlari davlat bog'chalariga imtiyozli asosda qabul qilinadi. Navbatni tanish orqali aylanib o'tish boshqa bolalarning huquqini buzadi.|Очередь в детсад ведётся онлайн через my.gov.uz. С 1 января 2025 года детей из малообеспеченных семей принимают в государственные сады на льготных условиях. Обходить очередь по знакомству — значит нарушать права других детей.|The kindergarten queue is kept online at my.gov.uz. Since 1 January 2025 children from poor families have had priority in state kindergartens. Jumping the queue through connections violates other children's rights.
Bog'chaga imtiyozli qabul qilinadiganlar kimlar?|Кого принимают в детсад на льготных условиях?|Who gets priority for a kindergarten place?
Kambag'al oilalar farzandlari|Детей из малообеспеченных семей|Children from poor families
Hokimlik xodimlari farzandlari|Детей сотрудников хокимията|Children of district office staff
Birinchi kelganlar|Тех, кто пришёл первым|Whoever comes first
Maktab o'rinlarini raqam bilan rejalash|Школьные места планируют по цифрам|Plan school places by the numbers
2025/2026 o'quv yili boshida maktablarda 6,87 mln o'quvchi bor. Hisob palatasi 2 427 ta maktabda o'quvchilar o'rindan 1,5 barobar ko'pligini, 4 021 ta maktabda esa bo'sh o'rin borligini qayd etgan. Ba'zan bo'sh o'rni bor maktablarga qo'shimcha bino qurilgan.|В начале 2025/2026 учебного года в школах было 6,87 млн учеников. Счётная палата отметила, что в 2 427 школах учеников в 1,5 раза больше, чем мест, а в 4 021 школе есть свободные места. Иногда пристройку делали к школе, где места и так были.|At the start of the 2025/2026 school year there were 6.87 million pupils. The Accounts Chamber found that 2,427 schools had 1.5 times more pupils than places, while 4,021 schools had empty places. Sometimes extensions were built at schools that already had room.
Ta'lim xabarlari: Hisob palatasi tahlili|Ta'lim xabarlari: анализ Счётной палаты|Ta'lim xabarlari: Accounts Chamber analysis
Hisob palatasi maktab qurilishida qanday xatoni qayd etgan?|Какую ошибку в строительстве школ отметила Счётная палата?|What mistake in school building did the Accounts Chamber point out?
Bo'sh o'rni bor maktablarga ilova qurilgan|Пристройки к школам со свободными местами|Extensions at schools with empty places
Maktablar juda kichik qurilgan|Школы строили слишком маленькими|Schools were built too small
Maktablar faqat shaharda qurilgan|Школы строили только в городе|Schools were built only in towns
Yer faqat auksion orqali|Земля — только через аукцион|Land only by auction
Qishloq xo'jaligiga mo'ljallanmagan bo'sh yer uchastkalari tadbirkorlik va shaharsozlik uchun faqat «E-IJRO AUKSION» orqali elektron onlayn-auksion bilan beriladi. Istisno: yirik investitsiya loyihalari uchun Prezident yoki Vazirlar Mahkamasi qarori.|Свободные участки несельскохозяйственного назначения для бизнеса и застройки дают только через электронный онлайн-аукцион «E-IJRO AUKSION». Исключение: крупные инвестиционные проекты по решению Президента или Кабинета Министров.|Vacant non-agricultural plots for business and construction are allocated only through the E-IJRO AUKSION online auction. The exception is large investment projects approved by the President or the Cabinet of Ministers.
Lex.uz|Lex.uz|Lex.uz
Tadbirkorlik uchun bo'sh yer qanday beriladi?|Как дают свободную землю под бизнес?|How is vacant land given out for business?
Faqat elektron onlayn-auksion orqali|Только через электронный онлайн-аукцион|Only through the online auction
Hokim farmoyishi bilan|По распоряжению хокима|By order of the governor
Mahalla raisi ruxsati bilan|С разрешения председателя махалли|With the mahalla chairman's permission
«Buyruqni bajardim» himoya emas|«Я выполнял приказ» — не защита|“I followed orders” is no defence
Jinoyat kodeksining 40-moddasi: jinoiyligi oldindan ayon bo'lgan buyruqni bajargan shaxs umumiy asosda javob beradi. Qonunga xilof buyruqni bajarmagan shaxs esa javobgarlikka tortilmaydi.|Статья 40 Уголовного кодекса: тот, кто выполнил заведомо преступный приказ, отвечает на общих основаниях. А тот, кто незаконный приказ не выполнил, ответственности не несёт.|Article 40 of the Criminal Code: a person who carries out an order they know to be criminal is liable like anyone else. A person who refuses an unlawful order is not liable.
Jinoyat kodeksi, lex.uz|Уголовный кодекс, lex.uz|Criminal Code, lex.uz
Qonunga xilof ekanligi aniq buyruqni bajargan shaxs-chi?|Что будет с тем, кто выполнил явно незаконный приказ?|What about someone who carries out an order that is clearly unlawful?
Umumiy asosda javob beradi|Отвечает на общих основаниях|Liable like anyone else
Javobgar bo'lmaydi|Не отвечает|Not liable
Faqat ogohlantiriladi|Только предупреждение|Only a warning
Xizmatchining himoyasi|Защита служащего|How a civil servant is protected
«Davlat fuqarolik xizmati to'g'risida»gi qonun (2022) xizmatchiga rahbariyatning noqonuniy topshiriqlarini bajarishdan bosh tortish va korrupsiya faktlari haqida xabar berish huquqini beradi. Qonunga xilof bo'shatilib, lavozimga tiklangan xizmatchiga zarar byudjetdan qoplanadi va aybdordan regress tartibida undiriladi (51-modda).|Закон «О государственной гражданской службе» (2022) даёт служащему право отказаться от незаконных поручений руководства и сообщать о фактах коррупции. Если его уволили незаконно и восстановили, ущерб возмещают из бюджета, а затем взыскивают с виновного в порядке регресса (статья 51).|The Civil Service Law (2022) gives civil servants the right to refuse unlawful instructions and to report corruption. If someone is unlawfully dismissed and then reinstated, the damage is paid from the budget and then recovered from the person at fault (article 51).
Daryo.uz: 51-modda haqida|Daryo.uz: о статье 51|Daryo.uz: on article 51
Qonunga xilof bo'shatilib tiklangan xizmatchiga zarar qanday qoplanadi?|Как возмещают ущерб незаконно уволенному и восстановленному служащему?|How is an unlawfully dismissed and reinstated civil servant compensated?
Byudjetdan, keyin aybdordan undiriladi|Из бюджета, потом взыскивают с виновного|From the budget, then recovered from the person at fault
Hech qanday qoplanmaydi|Никак не возмещают|Not compensated at all
Xizmatchining o'zi to'laydi|Платит сам служащий|The civil servant pays
Korrupsiya haqida xabar berish|Сообщить о коррупции|Reporting corruption
Pora olish ham, berish ham, pora taklif qilish ham jinoyat. Korrupsiya holatlari haqida Korrupsiyaga qarshi kurashish agentligi va prokuraturaga murojaat qilish mumkin. Davlat xizmatchisi korrupsiya faktlari haqida xabar berishga haqli.|Брать взятку, давать её и предлагать — преступление. О коррупции можно сообщить в Агентство по противодействию коррупции и в прокуратуру. Госслужащий вправе сообщать о таких фактах.|Taking, giving and offering a bribe are all crimes. Corruption can be reported to the Anti-Corruption Agency and the prosecutor's office. Civil servants have the right to report it.
Davlat fuqarolik xizmati qonuni matni|Текст закона о государственной гражданской службе|Text of the Civil Service Law
Pora taklif qilish nima hisoblanadi?|Чем считается предложение взятки?|What is offering a bribe?
Huquqbuzarlik, xabar berish kerak|Правонарушением, надо сообщить|An offence: report it
Odatiy minnatdorchilik|Обычной благодарностью|An ordinary thank-you
Faqat odob masalasi|Просто вопросом этикета|Just a matter of manners
Davlat xaridlari ochiq bo'lishi shart|Госзакупки должны быть открытыми|Public procurement must be open
«Davlat xaridlari to'g'risida»gi qonun (2021-yil 22-aprel, O'RQ-684) bo'yicha davlat buyurtmachisi ijrochini raqobatli usulda — tender, auksion yoki eng yaxshi takliflarni tanlash orqali — davlat xaridlari elektron tizimida aniqlaydi. E'lonlar, takliflar va yakunlar tizimda ochiq e'lon qilinadi.|По закону «О государственных закупках» (22 апреля 2021 года, ЗРУ-684) заказчик выбирает исполнителя на конкурентной основе — через тендер, аукцион или отбор лучших предложений — в электронной системе госзакупок. Объявления, предложения и итоги публикуются открыто.|Under the Public Procurement Law (22 April 2021, No. ZRU-684) a state buyer chooses a contractor by competition — a tender, an auction or selection of the best offer — in the electronic procurement system. Notices, bids and results are published openly.
Lex.uz: O'RQ-684|Lex.uz: ЗРУ-684|Lex.uz: ZRU-684
Hokimlik ta'mir pudratchisini qanday tanlashi kerak?|Как хокимият должен выбирать подрядчика для ремонта?|How should the district office choose a repair contractor?
Elektron tizimda raqobatli usulda|На конкурентной основе в электронной системе|By competition in the electronic system
Hokimning tanishini|Знакомого хокима|The governor's acquaintance
Eng birinchi kelgan firmani|Фирму, которая пришла первой|The first company to turn up
Tender va «otkat»|Тендер и «откат»|Tenders and kickbacks
Tenderda g'olibdan shartnoma summasining bir qismini «ulush» qilib olish pora hisoblanadi: Jinoyat kodeksining 210-moddasi (pora olish) bo'yicha jinoyat. Bunday tenderda narx sun'iy oshadi, sifat esa tushadi: tejalgan pul pora uchun ketadi.|Взять с победителя тендера часть суммы договора как «долю» — это взятка: преступление по статье 210 Уголовного кодекса (получение взятки). В таком тендере цена искусственно растёт, а качество падает: сэкономленное уходит на взятку.|Taking part of the contract sum from the winner of a tender as a “share” is a bribe: a crime under article 210 of the Criminal Code (taking a bribe). In such a tender the price goes up artificially and quality goes down: what is saved pays for the bribe.
Lex.uz: Jinoyat kodeksi|Lex.uz: Уголовный кодекс|Lex.uz: Criminal Code
Tender g'olibidan «ulush» olish nima?|Что такое «доля» от победителя тендера?|What is a “share” taken from the winner of a tender?
Pora: jinoyat|Взятка: преступление|A bribe: a crime
Biznes sheriklik|Деловое партнёрство|A business partnership
Davlat-xususiy sheriklik|Государственно-частное партнёрство|Public-private partnership
«Davlat-xususiy sheriklik to'g'risida»gi qonun (2019-yil 10-may, O'RQ-537) davlat va xususiy sherik obyektni birgalikda qurishi va boshqarishi, xavf va daromadni shartnoma asosida bo'lishini tartibga soladi. Shartnomada narx, sifat va majburiyatlar aniq yozilmasa, xarajat oxir-oqibat aholiga tushadi.|Закон «О государственно-частном партнёрстве» (10 мая 2019 года, ЗРУ-537) регулирует, как государство и частный партнёр вместе строят объект и управляют им, делят риски и доходы по договору. Если цена, качество и обязательства не прописаны чётко, расходы в итоге ложатся на жителей.|The Public-Private Partnership Law (10 May 2019, No. ZRU-537) governs how the state and a private partner build and run a facility together and share risks and income under a contract. If price, quality and duties are not written down clearly, residents end up paying.
Lex.uz: O'RQ-537|Lex.uz: ЗРУ-537|Lex.uz: ZRU-537
DXSH shartnomasida nima albatta yozilishi kerak?|Что обязательно должно быть в договоре ГЧП?|What must a public-private partnership contract contain?
Narx, sifat va tomonlar majburiyati|Цена, качество и обязательства сторон|Price, quality and each side's duties
Faqat investor nomi|Только имя инвестора|Only the investor's name
Hech narsa: ishonch yetarli|Ничего: достаточно доверия|Nothing: trust is enough
Davlat tibbiy sug'urtasi|Государственное медицинское страхование|State health insurance
Davlat tibbiy sug'urtasi jamg'armasi 2020-yil 1-dekabrdan tashkil etilgan. Tizim 2021-yil 1-iyuldan Sirdaryo viloyatida tajriba-sinov tariqasida joriy etildi: shifoxonalar kafolatlangan paket bo'yicha ko'rsatilgan xizmat uchun jamg'arma bilan shartnoma asosida pul oladi.|Фонд государственного медицинского страхования создан с 1 декабря 2020 года. С 1 июля 2021 года систему в порядке эксперимента ввели в Сырдарьинской области: больницы получают деньги по договору с фондом за услуги из гарантированного пакета.|The State Health Insurance Fund was set up on 1 December 2020. From 1 July 2021 the system was introduced as a pilot in Sirdaryo region: hospitals are paid under a contract with the fund for the services they provide within the guaranteed package.
Lex.uz: PQ-4890, 12.11.2020|Lex.uz: ПП-4890, 12.11.2020|Lex.uz: PP-4890, 12.11.2020
Davlat tibbiy sug'urtasi dastlab qaysi viloyatda sinovdan o'tkazildi?|В какой области сначала опробовали государственное медстрахование?|In which region was state health insurance tried out first?
Sirdaryo|Сырдарьинская|Sirdaryo
Xorazm|Хорезмская|Khorezm
Namangan|Наманганская|Namangan
Manfaatlar to'qnashuvi|Конфликт интересов|Conflict of interest
«Manfaatlar to'qnashuvi to'g'risida»gi qonun 2024-yil 6-dekabrdan kuchga kirgan. Yaqin qarindosh bevosita bo'ysunuvga ishga olinsa, xodim bu haqda xabar berishi shart. Manfaatlar to'qnashuvi bilan qabul qilingan qarorlar sud tartibida haqiqiy emas deb topilishi mumkin.|Закон «О конфликте интересов» действует с 6 декабря 2024 года. Если близкого родственника берут в прямое подчинение, сотрудник обязан сообщить об этом. Решения, принятые при конфликте интересов, суд может признать недействительными.|The Conflict of Interest Law has been in force since 6 December 2024. If a close relative is hired into direct subordination, the employee must report it. A court can declare decisions made under a conflict of interest invalid.
Qarindoshingiz sizga bo'ysunuvchi lavozimga nomzod bo'lsa, nima qilasiz?|Ваш родственник — кандидат на должность в вашем подчинении. Что вы сделаете?|A relative of yours is a candidate for a job under you. What do you do?
Manfaatlar to'qnashuvini e'lon qilib, qarordan chetlanaman|Заявлю о конфликте интересов и не буду участвовать в решении|Declare the conflict of interest and step back from the decision
O'zim tayinlayman|Назначу его своим решением|Appoint them myself
Hech kimga aytmayman|Никому не скажу|Tell no one
Soxta hisobot jinoyat|Ложный отчёт — преступление|A false report is a crime
Rasmiy hujjatlarga bila turib yolg'on ma'lumot kiritish Jinoyat kodeksining 209-moddasi bilan mansab soxtakorligi hisoblanadi. Ko'rsatkichni «qog'ozda» bajarish odamlarni real yordamdan mahrum qiladi.|Заведомо ложные сведения в официальных документах — это должностной подлог, статья 209 Уголовного кодекса. Выполнение показателя «на бумаге» лишает людей настоящей помощи.|Knowingly entering false information in official documents is forgery by an official under article 209 of the Criminal Code. Meeting a target “on paper” deprives people of real help.
Daryo.uz: JK 209-modda bo'yicha ish|Daryo.uz: дело по статье 209 УК|Daryo.uz: a case under article 209
Ko'rsatkichni qog'ozda «bajarish» qaysi modda bilan bog'liq?|С какой статьёй связано «выполнение» показателя на бумаге?|Which article covers “meeting” a target on paper?
JK 209-modda: mansab soxtakorligi|Статья 209 УК: должностной подлог|Article 209: forgery by an official
Hech qanday modda yo'q|Ни с какой|None
Faqat intizomiy jazo|Только дисциплинарное взыскание|Only a disciplinary penalty
Tashabbusli budjet|Инициативный бюджет|Participatory budget
Aholi «Ochiq budjet» portalida o'z mahallasi uchun loyihalarga ovoz beradi, g'oliblar moliyalashtiriladi. 2026-yildan g'olib bo'lmagan loyihalarni deputatlar tashabbusi bilan moliyalashtirish mexanizmi joriy etildi.|На портале «Открытый бюджет» жители голосуют за проекты для своей махалли, победителей финансируют. С 2026 года введён механизм финансирования не победивших проектов по инициативе депутатов.|On the Open Budget portal residents vote for projects in their mahalla, and the winners are funded. Since 2026 projects that didn't win can also be funded on the initiative of deputies.
Tashabbusli budjetda g'olib bo'lmagan loyiha 2026-yildan qanday moliyalashishi mumkin?|Как с 2026 года может получить деньги проект, не победивший в «Инициативном бюджете»?|How can a project that didn't win the participatory vote be funded since 2026?
Deputatlar tashabbusi bilan|По инициативе депутатов|On the initiative of deputies
Hokimning shaxsiy qarori bilan|По личному решению хокима|By the governor's personal decision
Hech qanday|Никак|It can't
Hokim va Kengash|Хоким и Кенгаш|The governor and the council
2023-yilgi yangi Konstitutsiya joylarda hokim va Kengash vakolatlarini ajratdi: hokim bir vaqtning o'zida xalq deputatlari Kengashining raisi bo'la olmaydi. Kengash hokim faoliyatini nazorat qiladi.|Новая Конституция 2023 года разделила на местах полномочия хокима и Кенгаша: хоким не может одновременно быть председателем Кенгаша народных депутатов. Кенгаш контролирует работу хокима.|The new Constitution of 2023 separated the powers of the governor and the council: the governor cannot also chair the council of people's deputies. The council oversees the governor's work.
Yuz.uz|Yuz.uz|Yuz.uz
2023-yildan hokim Kengash raisi bo'la oladimi?|Может ли хоким с 2023 года быть председателем Кенгаша?|Since 2023, can the governor chair the council?
Yo'q, lavozimlar ajratilgan|Нет, должности разделены|No, the posts are separate
Ha, avtomatik ravishda|Да, автоматически|Yes, automatically
Faqat viloyatda|Только в области|Only at regional level
Mahalla yettiligi|«Семёрка» махалли|The mahalla team of seven
Mahalla yettiligi: mahalla raisi, hokim yordamchisi, yoshlar yetakchisi, xotin-qizlar faoli, profilaktika inspektori, ijtimoiy xodim va soliq inspektori. Ular bandlik, ijtimoiy himoya va yordamga muhtoj oilalar bilan mahalla darajasida ishlaydi.|«Семёрка» махалли: председатель, помощник хокима, лидер молодёжи, активистка по делам женщин, инспектор профилактики, соцработник и налоговый инспектор. Они занимаются в махалле занятостью, соцзащитой и семьями, которым нужна помощь.|The seven: the mahalla chairman, the governor's assistant, the youth leader, the women's officer, the prevention inspector, the social worker and the tax inspector. In the mahalla they deal with jobs, social protection and families in need.
Gov.uz|Gov.uz|Gov.uz
Mahalla yettiligiga kim kirmaydi?|Кто не входит в «семёрку» махалли?|Who is not one of the seven?
Ijtimoiy xodim|Соцработник|The social worker
Yoshlar yetakchisi|Лидер молодёжи|The youth leader
Migratsiya va pul o'tkazmalari|Миграция и денежные переводы|Migration and money sent home
2025-yilda O'zbekistonga xorijdan 18,9 mlrd dollar pul o'tkazmasi kelgan. Bandlik vazirligi ma'lumotiga ko'ra 2025-yil o'rtasida xorijda 1,8–1,9 mln fuqaro ishlagan, Migratsiya agentligi esa 1,2 mln deydi: ta'riflar farq qiladi. Yo'nalish Yevropa va Sharqiy Osiyo tomon siljimoqda.|В 2025 году в Узбекистан из-за рубежа поступило 18,9 млрд долларов переводов. По данным Министерства занятости, в середине 2025 года за рубежом работали 1,8–1,9 млн граждан, а Агентство миграции говорит о 1,2 млн: определения разные. Поток смещается в Европу и Восточную Азию.|In 2025 Uzbekistan received $18.9 bn in money transfers from abroad. According to the Ministry of Employment, 1.8–1.9 million citizens were working abroad in mid-2025; the Migration Agency says 1.2 million, because the definitions differ. The flow is shifting towards Europe and East Asia.
Kun.uz|Kun.uz|Kun.uz
Nega xorijdagi migrantlar soni turli manbalarda har xil?|Почему число мигрантов за рубежом в разных источниках разное?|Why do sources give different numbers of migrants abroad?
Ta'riflar va hisoblash usuli farq qiladi|Разные определения и способы подсчёта|Definitions and counting methods differ
Biri albatta yolg'on|Кто-то точно врёт|One of them must be lying
Migrantlar hisoblanmaydi|Мигрантов не считают|Migrants aren't counted
«Ishga marhamat» monomarkazlari|Моноцентры «Ишга мархамат»|Ishga Marhamat training centres
Monomarkazlar ishsizlarni kasb, xorijiy til, raqamli ko'nikma va tadbirkorlikka o'qitadi. Ayrim kurslar vaucher asosida bepul.|Моноцентры учат безработных профессии, иностранному языку, цифровым навыкам и предпринимательству. Часть курсов бесплатна по ваучеру.|These centres teach unemployed people trades, foreign languages, digital skills and how to run a business. Some courses are free with a voucher.
Monomarkazda nimaga o'qitiladi?|Чему учат в моноцентре?|What do the centres teach?
Kasb, til va tadbirkorlikka|Профессии, языку и предпринимательству|Trades, languages and business
Faqat haydovchilikka|Только вождению|Only driving
Faqat oliy ta'limga|Только высшему образованию|Only university courses
Daraxt kesishga moratoriy|Мораторий на вырубку деревьев|A ban on felling trees
Davlat o'rmon fondiga kirmaydigan qimmatbaho daraxtlarni kesishga moratoriy muddatsiz uzaytirilgan. Daraxt kesishni nazarda tutuvchi mahalliy hokimiyat hujjatlarini qabul qilish qat'iyan taqiqlangan.|Мораторий на вырубку ценных деревьев вне государственного лесного фонда продлён бессрочно. Местным властям строго запрещено принимать документы, разрешающие вырубку.|The moratorium on felling valuable trees outside the state forests has been extended indefinitely. Local authorities are strictly forbidden to issue documents allowing trees to be cut down.
Hokim qimmatbaho daraxtlarni kesishga ruxsat bera oladimi?|Может ли хоким разрешить вырубку ценных деревьев?|Can the governor allow valuable trees to be felled?
Yo'q, moratoriy bor|Нет, действует мораторий|No, there is a moratorium
Ha, farmoyish bilan|Да, распоряжением|Yes, by an order
Ha, agar yo'l kerak bo'lsa|Да, если нужна дорога|Yes, if a road is needed
«3-30-300» standarti|Стандарт «3-30-300»|The 3-30-300 standard
2026-yil sentabrdagi farmon mahallalarda «3-30-300» xalqaro standartini joriy qiladi: har bir uydan 3 ta daraxt ko'rinsin, mahallada 30% daraxt soyasi bo'lsin, 300 metr ichida yashil hudud bo'lsin.|Указ от сентября 2026 года вводит в махаллях международный стандарт «3-30-300»: из каждого дома видно 3 дерева, 30% махалли в тени деревьев, зелёная зона не дальше 300 метров.|A decree of September 2026 introduces the international 3-30-300 standard in mahallas: 3 trees visible from every home, 30% tree cover in the mahalla, and a green space within 300 metres.
Gov.uz, Ekologiya vazirligi|Gov.uz, Министерство экологии|Gov.uz, Ministry of Ecology
«3-30-300» da 300 nimani anglatadi?|Что означает 300 в «3-30-300»?|What does the 300 in 3-30-300 stand for?
300 metr ichida yashil hudud|Зелёная зона не дальше 300 метров|A green space within 300 metres
300 ta daraxt|300 деревьев|300 trees
300 kun sug'orish|300 дней полива|300 days of watering
Qishda imtiyozli elektr|Льготное электричество зимой|Cheaper electricity in winter
Vazirlar Mahkamasining 2026-yil 31-oktabrdagi 601-son qaroriga ko'ra, gazlashtirilmagan xonadonlar isitish mavsumida oyiga 350 kVt·soatgacha elektrni 1 kVt·soat uchun 650 so'mlik bazaviy tarifda oladi. Ariza talab qilinmaydi.|По постановлению Кабинета Министров № 601 от 31 октября 2026 года дома без газа в отопительный сезон получают до 350 кВт·ч в месяц по базовому тарифу 650 сумов за 1 кВт·ч. Заявление не нужно.|Under Cabinet of Ministers resolution No. 601 of 31 October 2026, homes without gas get up to 350 kWh a month in the heating season at the basic rate of 650 soums per kWh. No application is needed.
UzA|УзА|UzA
Gazlashtirilmagan xonadon imtiyozli me'yorga qanday kiradi?|Как дом без газа получает льготную норму?|How does a home without gas get the cheaper rate?
Ro'yxat avtomatik, ariza shart emas|Список составляют автоматически, заявление не нужно|The list is automatic, no application needed
Hokimga ariza yozadi|Пишет заявление хокиму|By applying to the governor
Pul to'laydi|Платит деньги|By paying for it
Ochiq ma'lumotlar|Открытые данные|Open data
Tuman hokimliklari davlat xaridlari, tenderlar va budjet ijrosi haqidagi ma'lumotlarni rasmiy saytida chorak sayin e'lon qiladi. Ochiqlik narxlarni pasaytiradi va ishonchni oshiradi.|Районные хокимияты каждый квартал публикуют на официальном сайте сведения о госзакупках, тендерах и исполнении бюджета. Открытость снижает цены и повышает доверие.|District offices publish information on procurement, tenders and budget execution on their official website every quarter. Openness lowers prices and builds trust.
Gov.uz, tuman sahifasi namunasi|Gov.uz, пример страницы района|Gov.uz, example of a district page
Tender hujjatlarini ochiq e'lon qilishning asosiy foydasi?|Главная польза открытой публикации тендерных документов?|What is the main benefit of publishing tender documents?
Narx va ishonch nazorat qilinadi|Цена и доверие под контролем|Prices are checked and people trust the process
Ish sekinlashadi|Работа замедляется|Work slows down
Foydasi yo'q|Пользы нет|There is none
Bandlik ko'rsatkichlari|Показатели занятости|Employment figures
2025-yil III choragida respublikada ishsizlik 4,9% ga tushgan. 2025-yil 1-iyul holatiga kambag'allik darajasi 6,8% bo'lgan.|В III квартале 2025 года безработица в республике снизилась до 4,9%. Уровень бедности на 1 июля 2025 года — 6,8%.|In the third quarter of 2025 unemployment in the country fell to 4.9%. On 1 July 2025 the poverty rate was 6.8%.
2025-yil III choragida ishsizlik qancha bo'lgan?|Какой была безработица в III квартале 2025 года?|What was unemployment in the third quarter of 2025?
Ikki yaxshi yo'l orasida|Между двумя хорошими решениями|Between two good options
Ikkala variant ham kerak bo'lsa, to'rt narsani solishtiring: ta'sir qilinadigan odamlar soni, zararning og'irligi, keyin tuzatib bo'ladimi, kim kutishga majbur bo'ladi. Qaytarib bo'lmaydigan zarar (sog'liq, hayot, daraxt) odatda birinchi navbatda turadi.|Если нужны оба варианта, сравните четыре вещи: сколько людей это затронет, насколько тяжёл вред, можно ли потом исправить и кому придётся ждать. Необратимый вред (здоровье, жизнь, дерево) обычно стоит на первом месте.|If both options are needed, compare four things: how many people are affected, how serious the harm is, whether it can be put right later, and who will have to wait. Irreversible harm (health, life, a tree) usually comes first.
Ikki loyihani solishtirganda nimaga birinchi navbatda qaraladi?|На что смотреть в первую очередь, сравнивая два проекта?|What should you look at first when comparing two projects?
Qaytarib bo'lmaydigan zararga|На необратимый вред|Harm that can't be undone
Qaysi biri chiroyli ko'rinishiga|На то, какой красивее выглядит|Which one looks nicer
Qaysi birini rahbar yoqtirishiga|На то, какой нравится начальству|Which one the boss likes
Bosimni boshqarish|Как справляться с давлением|Coping with pressure
Bosim ostida xato ko'payadi. Vazifalarni muhimlik va shoshilinchlik bo'yicha ajrating, ishonchli o'rinbosarlarga topshiring, dam olishni ham ishning bir qismi deb biling. «Yo'q» deya olish ham ko'nikma.|Под давлением ошибок больше. Делите задачи по важности и срочности, поручайте часть надёжным заместителям, считайте отдых частью работы. Умение сказать «нет» — тоже навык.|People make more mistakes under pressure. Sort tasks by importance and urgency, hand some to deputies you trust, and treat rest as part of the job. Being able to say no is a skill too.
Bosim juda oshganda eng to'g'ri qadam?|Что лучше сделать, когда давление слишком сильное?|What is the best step when the pressure gets too high?
Vazifalarni taqsimlash va dam olish|Распределить задачи и отдохнуть|Share out the tasks and rest
Uyqusiz ishlashni davom ettirish|Работать дальше без сна|Keep working without sleep
Hamma qarorni kechiktirish|Отложить все решения|Put off every decision

// staj
Yangi hokim|Новый хоким|The new governor
Ikki yaxshi yo'l|Два хороших пути|Two good options
Bosim ostida|Под давлением|Under pressure
Vijdon sinovi|Испытание совести|A test of conscience
Strategiya|Стратегия|Strategy

// yakunlar
Xalq hokimi|Народный хоким|The people's governor
Siz viloyat hokimining o'rinbosari etib tayinlandingiz. Besh yil davomida raqamlar bilan ishladingiz, bosimga chidadingiz va vijdoningizni sotmadingiz.|Вас назначили заместителем хокима области. Все пять лет вы работали с цифрами, выдерживали давление и не продали свою совесть.|You have been appointed deputy to the regional governor. For five years you worked with figures, stood up to pressure and never sold your conscience.
Ish davom etadi|Работа продолжается|The work goes on
Siz lavozimda qoldingiz. Ba'zi qarorlar yaxshi natija berdi, ba'zilari darsga aylandi.|Вы остались в должности. Одни решения дали хороший результат, другие стали уроком.|You kept your post. Some decisions turned out well, others became lessons.
Iste'fo|Отставка|Resignation
Aholi ishonchi tiklanmadi. Hokimlik ishi odamlarning ishonchisiz yurmaydi.|Доверие жителей не вернулось. Хокимият не может работать без доверия людей.|The residents' trust did not return. A district office can't work without it.
Lavozimdan ozod|Освобождение от должности|Dismissed
Viloyat bilan munosabat butunlay buzildi va qaytarilmadi.|Отношения с областью окончательно испортились, и вернуть их не удалось.|Relations with the region broke down completely and could not be repaired.
Sud, lekin halol ko'rsatma|Суд, но честные показания|Court, but honest testimony
Buyruqni bajarganingiz uchun javob berdingiz. Tergovga hamkorlik jazoni yengillashtirdi, lekin davlat xizmatiga yo'l yopildi.|Вы ответили за то, что выполнили приказ. Помощь следствию смягчила наказание, но дорога на госслужбу закрыта.|You were held to account for carrying out the order. Cooperating with the investigation softened the sentence, but public service is closed to you.
Jinoyat ishi|Уголовное дело|Criminal case
«Buyruqni bajardim» degan dalil sudda himoya bo'lmadi. Jinoiyligi ayon buyruqni bajargan shaxs o'zi javob beradi.|Довод «я выполнял приказ» в суде не защитил. Кто выполнил явно преступный приказ, отвечает сам.|“I was following orders” was no defence in court. Whoever carries out a clearly criminal order answers for it.
Og'ir jazo|Тяжёлое наказание|A heavy sentence
Aybni boshqaga ag'darishga urindingiz, hujjatlar esa haqiqatni ko'rsatdi.|Вы пытались переложить вину на других, но документы показали правду.|You tried to shift the blame onto others, but the documents showed the truth.
Konvert soyasi|Тень конверта|The shadow of an envelope
Bitta olingan konvert besh yillik mehnatni yo'qqa chiqardi.|Один взятый конверт перечеркнул труд пяти лет.|One envelope wiped out five years of work.
Lavozimidan ozod etildingiz|Вы освобождены от должности|You have been dismissed
Hayfsan, keyin jarima ogohlantirish edi. Xatolar takrorlandi va viloyat hokimi sizni lavozimdan ozod etdi. Qaytadan boshlab, xatolarni takrorlamaslikka harakat qiling.|Выговор, а потом штраф были предупреждением. Ошибки повторились, и хоким области освободил вас от должности. Начните заново и постарайтесь их не повторять.|The reprimand and then the fine were warnings. The mistakes were repeated and the regional governor dismissed you. Start again and try not to repeat them.
Budjet pulini o'zlashtirish|Присвоение бюджетных денег|Embezzling budget money
«Vaqtincha oldim, qaytaraman» degan pul tekshiruvda topildi. Budjet mablag'ini o'zlashtirish jinoyat: lavozim ham, obro' ham ketdi.|Деньги, взятые «на время, верну», нашла проверка. Присвоение бюджетных средств — преступление: нет больше ни должности, ни доброго имени.|The audit found the money you had “borrowed for a while”. Embezzling budget funds is a crime: your post and your good name are both gone.
Qarz botqog'i|Долговая яма|The debt trap
Shaxsiy qarzlar va o'yinlar oilani ham, ishni ham yutib yubordi. Siz iste'foga chiqdingiz.|Личные долги и азартные игры поглотили и семью, и работу. Вы ушли в отставку.|Personal debts and gambling swallowed up both your family and your job. You resigned.
Boshqa yo'l|Другой путь|Another path
Siz sukut evaziga yaxshi maoshni tanladingiz. Sxema baribir ochildi, nomingiz esa unga bog'lanib qoldi.|Вы выбрали хорошую зарплату в обмен на молчание. Схема всё равно раскрылась, а ваше имя осталось связано с ней.|You chose a good salary in return for silence. The scheme came to light anyway, and your name stayed tied to it.

// joylar 1
Qor tozalanmagan ko'cha|Неубранный снег на улице|Snow not cleared from the street
Hokim, uch kundan beri ko'chamizga texnika kirmadi. Keksalar uydan chiqolmayapti, tez yordam ham qiynaladi.|Хоким, третий день на нашу улицу не заходит техника. Пожилые не могут выйти из дома, и скорой трудно проехать.|Governor, no snowplough has been down our street for three days. Older people can't leave their homes, and ambulances struggle to get through.
Texnika yuboraman, bugunoq tozalansin (0,15 mlrd)|Отправлю технику, расчистить сегодня же (0,15 млрд)|I'll send machines: clear it today (0.15 bn)
Mahalla bilan hashar uyushtiramiz, men ham qatnashaman|Устроим с махаллей хашар, я тоже приду|We'll hold a hashar with the mahalla, and I'll join in
Navbat bo'yicha boradi|Дойдёт по очереди|They'll get to it in turn
Maktab qozonxonasi|Школьная котельная|The school boiler house
Ko'mir bir haftaga yetadi xolos. Sinflarda harorat 14 daraja, bolalar paltoda o'tiribdi.|Угля осталось на неделю. В классах 14 градусов, дети сидят в пальто.|There's only a week's coal left. It's 14 degrees in the classrooms and the children sit in their coats.
Ombordan zudlik bilan 300 tonna olib kelinsin (qish narxida)|Срочно привезти со склада 300 тонн (по зимней цене)|Bring 300 tonnes from the depot at once (at the winter price)
Poliklinikadan vaqtincha bo'lib beramiz|Временно поделимся углём поликлиники|Share some of the clinic's coal for now
Direktor o'zi hal qilsin|Пусть директор решает сам|Let the head teacher sort it out
Gaz bosimi past|Слабое давление газа|Low gas pressure
Kechqurun gaz deyarli yo'q. Odamlar ballon navbatida, narxi ikki baravar oshgan.|По вечерам газа почти нет. Люди стоят в очереди за баллонами, а цена на них выросла вдвое.|There's hardly any gas in the evenings. People queue for gas cylinders, and the price has doubled.
Gaz ta'minoti bilan grafik tuzamiz, ballon narxini tekshirtiraman|Составим график с газовиками, цену баллонов проверят|Agree a schedule with the gas company and have cylinder prices checked
Mahallaga ijtimoiy ballon ajratamiz (0,2 mlrd)|Выделим махалле социальные баллоны (0,2 млрд)|Give the mahalla subsidised cylinders (0.2 bn)
Bu viloyat masalasi|Это вопрос области|That's a matter for the region
Ariq tozalanmagan|Неочищенный арык|A blocked irrigation ditch
Bahorgi suv ko'payyapti, ariq esa to'lib yotibdi. Yomg'ir yog'sa, hovlilarni suv bosadi.|Весенней воды всё больше, а арык забит. Пойдёт дождь — зальёт дворы.|The spring water is rising and the ditch is full of silt. If it rains, the yards will flood.
Hashar va texnika: bugun tozalaymiz (0,08 mlrd)|Хашар и техника: очистим сегодня (0,08 млрд)|A hashar plus machines: we'll clear it today (0.08 bn)
Mahalla o'zi tozalasin|Пусть махалля чистит сама|Let the mahalla clean it
Bozorda narx ko'tarildi|Цены на базаре выросли|Prices at the bazaar are up
Piyoz, kartoshka narxi har kuni ko'tarilyapti. Xaridor kam, odamlar kilolab emas, donalab olyapti.|Лук и картофель дорожают каждый день. Покупателей мало, берут не килограммами, а поштучно.|Onions and potatoes cost more every day. There are few customers, and they buy by the piece, not by the kilo.
Zaxiradagi mahsulotni bozorga chiqaramiz (Budjet panelida)|Вывести на базар продукты из резерва (в окне «Бюджет»)|Put the reserve stock on the market (in the Budget panel)
Monopol ulgurji sotuvchini tekshirtiraman|Проверить оптовика-монополиста|Have the monopoly wholesaler inspected
Bozor o'zi tartibga soladi|Базар сам всё отрегулирует|The market will sort itself out
Kartoshka arzon, fermer sotolmayapti|Картофель дешёвый, фермер не может продать|Potatoes are cheap and the farmer can't sell
Hosil yaxshi bo'ldi, lekin ulgurjichilar kilosiga juda past narx beryapti. Saqlashga omborimiz yo'q.|Урожай хороший, но оптовики дают за килограмм совсем мало. А хранить нам негде.|The harvest was good, but the wholesalers offer next to nothing per kilo. And we have nowhere to store it.
Tuman zaxirasi uchun sotib olamiz (Budjet panelida)|Купить в резерв района (в окне «Бюджет»)|Buy it for the district reserve (in the Budget panel)
Eksportchilar bilan uchrashtiraman|Сведу вас с экспортёрами|I'll put you in touch with exporters
Bozor narxi shu|Такая цена на базаре|That's the market price
Poliklinikada navbat|Очередь в поликлинике|A queue at the clinic
Ertalab yettidan navbatdaman. Elektron navbat ishlamayapti, shifokor ikkitasi ta'tilda.|Стою в очереди с семи утра. Электронная очередь не работает, двое врачей в отпуске.|I've been queuing since seven. The electronic queue is down and two of the doctors are on leave.
Bosh shifokorga topshiriq: elektron navbat bir oyda tiklansin, men tekshiraman|Поручение главврачу: за месяц восстановить электронную очередь, я проверю|Tell the chief doctor to restore the electronic queue within a month. I'll check
Bugunga qo'shimcha shifokor chaqirtiraman|Вызвать на сегодня дополнительного врача|Call in an extra doctor for today
Bu sog'liqni saqlash bo'limi ishi|Это дело отдела здравоохранения|That's the health department's job
Yo'ldagi chuqurlar|Ямы на дороге|Potholes in the road
Shu chuqurga har kuni bitta mashina tushadi. Yamoq qilish ikki kunlik ish.|В эту яму каждый день попадает машина. Залатать — работы на два дня.|Every day a car drops into this hole. Patching it is two days' work.
Yamoq brigadasi yuborilsin (0,1 mlrd)|Отправить бригаду на ямочный ремонт (0,1 млрд)|Send a patching crew (0.1 bn)
Keyingi yil rejasiga kiritamiz|Включим в план на следующий год|Put it in next year's plan
Chiqindi uyumi|Куча мусора|A rubbish heap
Sanoat zonasi orqasiga chiqindi tashlashadi. Yozda hid butun mahallaga tarqaladi.|За промзоной сваливают мусор. Летом запах идёт на всю махаллю.|People dump rubbish behind the industrial zone. In summer the whole mahalla smells of it.
Tozalab, kamera o'rnatamiz va jarima solamiz (0,06 mlrd)|Уберём, поставим камеру и будем штрафовать (0,06 млрд)|Clear it, put up a camera and issue fines (0.06 bn)
Sanoat zonasidagi korxonalarga bir oy muddat: tozalamasa, jarima|Предприятиям промзоны — месяц срока: не уберут — штраф|Give the companies in the zone a month: clear it or be fined
Yoshlar sport maydoni so'raydi|Молодёжь просит спортплощадку|Young people want a sports ground
Parkdagi eski maydonni o'zimiz tozaladik. Darvoza va to'r bo'lsa, kechqurun ko'chada yurmaymiz.|Старую площадку в парке мы очистили сами. Были бы ворота и сетка, вечером не слонялись бы по улице.|We cleaned up the old pitch in the park ourselves. If there were goals and a net, we wouldn't hang around the streets at night.
Darvoza va yoritgich o'rnatamiz (0,05 mlrd)|Поставим ворота и освещение (0,05 млрд)|Put in goals and floodlights (0.05 bn)
Homiy topishga yordam beraman|Помогу найти спонсора|I'll help you find a sponsor
Hozir mablag' yo'q|Сейчас денег нет|There's no money right now
Pandus yo'q|Нет пандуса|No ramp
Yangi do'konga kirish uchun zinapoyadan boshqa yo'l yo'q. Aravachada kira olmayman.|В новый магазин можно попасть только по лестнице. На коляске мне не заехать.|The only way into the new shop is up the steps. I can't get in with my wheelchair.
Do'kon egasiga bir oy muddat: qurmasa, jarima va pandus uning hisobidan|Владельцу месяц срока: не построит — штраф и пандус за его счёт|Give the owner a month: no ramp means a fine and a ramp built at his expense
Hokimlik hisobidan pandus quramiz (0,02 mlrd)|Построим пандус за счёт хокимията (0,02 млрд)|Build the ramp at the district's expense (0.02 bn)
Yangi do'kon ochilishi|Открытие нового магазина|A new shop is opening
Hokim, lentani o'zingiz kessangiz, bizga katta sharaf. Televideniye ham shu yerda.|Хоким, если вы сами перережете ленту, для нас это большая честь. И телевидение уже здесь.|Governor, it would be a great honour if you cut the ribbon yourself. The television crew is here too.
Lentani kesaman, yoshlarga ish o'rni uchun rahmat aytaman|Перережу ленту и поблагодарю за рабочие места для молодёжи|Cut the ribbon and thank them for giving young people jobs
Vaqtim yo'q, o'rinbosarim boradi|Времени нет, поедет мой заместитель|I have no time, my deputy will go
Tadbirkor kutib turibdi|Вас ждёт предприниматель|An entrepreneur is waiting for you
Hokim, bog'cha yonidagi yer bo'yicha arizam bor edi. Mana, kichik «minnatdorchilik». Hech kim bilmaydi.|Хоким, у меня было заявление на землю возле детсада. Вот, маленькая «благодарность». Никто не узнает.|Governor, I applied for the land next to the kindergarten. Here's a small “thank-you”. No one will know.
Konvertni qaytaraman. Ariza faqat E-auksion orqali|Верну конверт. Заявление — только через E-auksion|Return the envelope. Applications go through E-auksion only
Olaman (25 mln)|Возьму (25 млн)|Take it (25M)
Qaytaraman va korrupsiyaga qarshi agentlikka xabar beraman|Верну и сообщу в антикоррупционное агентство|Return it and report it to the Anti-Corruption Agency
Noqonuniy qurilish|Незаконная стройка|Illegal building work
Ruxsat keyin bo'ladi, hokim. Hamma shunday quryapti, siz ham ko'z yumib turing.|Разрешение будет потом, хоким. Все так строят, закройте и вы глаза.|The permit will come later, governor. Everyone builds like this. Just look the other way.
Qurilish to'xtatilsin, bir oyda hujjat ko'rsatsin|Остановить стройку, документы показать за месяц|Stop the work: show the papers within a month
Ko'z yumaman|Закрою глаза|Look the other way
Ichimlik suvi kelmayapti|Нет питьевой воды|No drinking water
Uch kundan beri jo'mrakda suv yo'q. Suvni idishda tashib kelyapmiz.|Третий день в кране нет воды. Носим её в вёдрах.|There's been no water in the tap for three days. We carry it home in buckets.
Suv tashuvchi mashina va nasos ta'miri (0,12 mlrd)|Водовоз и ремонт насоса (0,12 млрд)|A water truck and a repair for the pump (0.12 bn)
Grafik bo'yicha suv beramiz|Будем давать воду по графику|Supply water on a schedule

// nazorat 1
Pandus: muddat tugadi|Пандус: срок истёк|The ramp: time's up
Hokim, do'kon egasi pandus qurib qo'ydi. Endi aravachada bemalol kirib chiqyapman. Rahmat!|Хоким, владелец магазина построил пандус. Теперь я спокойно заезжаю на коляске. Спасибо!|Governor, the shop owner has built the ramp. Now I can get in and out in my wheelchair with no trouble. Thank you!
Boshqa binolarni ham tekshirishni topshiraman|Поручу проверить и другие здания|Have the other buildings checked too
Bir oy o'tdi, pandus yo'q. Do'kon egasi «pul yo'q, keyin quraman» deydi. Men hamon zinapoya oldida qolyapman.|Прошёл месяц, пандуса нет. Владелец говорит: «денег нет, потом построю». А я всё так же остаюсь у лестницы.|A month has passed and there's no ramp. The owner says “no money, I'll build it later”. I still get stuck at the steps.
Ma'muriy bayonnoma: jarima undiriladi, pandus do'kon egasi hisobidan quriladi|Административный протокол: штраф и пандус за счёт владельца|An official report: a fine, and a ramp at the owner's expense
Do'kon egasi|Владелец магазина|The shop owner
Hokimlik o'zi quradi, xarajat do'kon egasidan undiriladi (0,02 mlrd)|Хокимият построит сам и взыщет расходы с владельца (0,02 млрд)|The district builds it and recovers the cost from the owner (0.02 bn)
Yana bir oy muddat beraman|Дам ещё месяц|Give him another month
Chiqindi: muddat tugadi|Мусор: срок истёк|The rubbish: time's up
Korxonalar uyumni olib ketishdi, kamera ham qo'yishdi. Hid yo'qoldi.|Предприятия вывезли кучу и поставили камеру. Запаха больше нет.|The companies took the heap away and put up a camera. The smell is gone.
Har chorakda nazorat qilinsin|Проверять каждый квартал|Check it every quarter
Hech narsa o'zgarmadi, yana ikki mashina tashlab ketdi. Korxonalar bir-biriga ag'daryapti.|Ничего не изменилось, ещё две машины свалили мусор. Предприятия кивают друг на друга.|Nothing has changed. Two more trucks have dumped their loads. The companies just blame each other.
Kamera yozuvi bo'yicha aybdor korxonaga jarima, tozalash uning hisobidan|По записи камеры — штраф виновному, уборка за его счёт|Use the camera footage: fine the guilty company and make it pay for the clean-up
Korxona|Предприятие|The company
Hokimlik tozalaydi (0,06 mlrd), keyin undiramiz|Хокимият уберёт сам (0,06 млрд), потом взыщем|The district clears it (0.06 bn) and recovers the cost later
Korxonalarni kechiraman: oxirgi ogohlantirish, yana bir oy|Прощу предприятия: последнее предупреждение, ещё месяц|Let the companies off: a final warning, one more month
Poliklinika: elektron navbat|Поликлиника: электронная очередь|The clinic: electronic queue
Elektron navbat ishlayapti, ertalabki tirbandlik yo'q. Shifokorlar ham to'liq.|Электронная очередь работает, утренней давки нет. И врачи все на месте.|The electronic queue works and there's no more morning crush. All the doctors are in, too.
Bosh shifokorga minnatdorchilik|Поблагодарить главврача|Thank the chief doctor
Bir oy o'tdi, navbat o'sha-o'sha. Bosh shifokor «dasturchi kelmadi» deydi.|Прошёл месяц, очередь всё та же. Главврач говорит: «программист не пришёл».|A month on, the queue is just the same. The chief doctor says “the programmer never came”.
Bosh shifokorga hayfsan va bir hafta muddat|Главврачу выговор и неделя срока|Reprimand the chief doctor and give a week
Hokimlik hisobidan dasturchi yollaymiz (0,03 mlrd)|Наймём программиста за счёт хокимията (0,03 млрд)|Hire a programmer at the district's expense (0.03 bn)
Bosh shifokorni kechiraman, yana bir oy muddat|Прощу главврача, ещё месяц срока|Let the chief doctor off, another month
Noqonuniy qurilish: tekshiruv|Незаконная стройка: проверка|Illegal building work: a check
Ruxsatnomani olib keldim, loyiha ekspertizadan o'tdi. Endi qonuniy quryapmiz.|Я принёс разрешение, проект прошёл экспертизу. Теперь строим по закону.|I've brought the permit, and the design has passed its review. Now we're building legally.
Ishni davom ettirishga ruxsat|Разрешить продолжать|Allow the work to go on
Hujjat yo'q, lekin qurilish kechasi davom etgan. Ikki qavat ko'tarilibdi.|Документов нет, но строили по ночам. Уже поднялись два этажа.|There are no papers, but they've been building at night. Two storeys are already up.
Jarima va noqonuniy qismini buzish to'g'risida sudga da'vo|Штраф и иск о сносе незаконной части|A fine, and a court claim to pull down the illegal part
Jarima bilan cheklanamiz|Ограничимся штрафом|Just a fine
Kechiraman: ogohlantirish, bir oyda hujjatlarni olib kelsin|Прощу: предупреждение, документы за месяц|Let it go: a warning, and the papers within a month

// majburiy 1
Suv quvuri yorildi|Прорвало водопровод|A water main has burst
Hokim, magistral quvur yorildi, uch ko'chaga suv kelmayapti. Brigada keldi, lekin qaror sizdan: kecha bo'yi ishlaymizmi?|Хоким, прорвало магистральную трубу, на трёх улицах нет воды. Бригада приехала, но решать вам: работаем всю ночь?|Governor, the main has burst and three streets have no water. The crew is here, but it's your decision: do we work all night?
Tunda ishlaymiz, men ham shu yerdaman (0,2 mlrd)|Работаем ночью, я тоже остаюсь (0,2 млрд)|We work through the night, and I'm staying too (0.2 bn)
Ertalabgacha suv tashuvchi mashina, ta'mir ertaga (0,08 mlrd)|До утра водовоз, ремонт завтра (0,08 млрд)|A water truck until morning, repairs tomorrow (0.08 bn)
Viloyatga shoshilinch hisobot|Срочный отчёт в область|An urgent report for the region
Viloyatdan qo'ng'iroq: investitsiya dasturi bo'yicha hisobot ertalab soat sakkizgacha stolda bo'lishi kerak. Raqamlar hali yig'ilmagan.|Звонили из области: отчёт по инвестпрограмме должен лежать на столе к восьми утра. Цифры ещё не собраны.|The region called: the investment programme report must be on the desk by eight in the morning. The figures haven't been collected yet.
Hammasini o'zim tekshirib, tunda tayyorlaymiz|Всё проверю лично, подготовим ночью|I'll check everything myself: we'll finish it tonight
Nodira tayyorlasin, men asosiy raqamlarni tekshiraman|Пусть готовит Нодира, я проверю главные цифры|Let Nodira prepare it, I'll check the key figures
Qor bo'roni: yo'l yopildi|Снежная буря: дорога закрыта|Snowstorm: the road is blocked
Shahar chiqishida yo'lni qor bosdi, o'nlab mashina qolib ketgan, ichida bolalar ham bor. Texnika yetmayapti.|На выезде из города дорогу занесло, застряли десятки машин, внутри есть и дети. Техники не хватает.|The road out of town is buried in snow. Dozens of cars are stuck, some with children inside. We don't have enough machines.
Hamma texnikani shu yerga, men shtabda qolaman (0,15 mlrd)|Всю технику сюда, я остаюсь в штабе (0,15 млрд)|All machines here: I'm staying at the command post (0.15 bn)
Qutqaruvchilarga topshiraman, natijani telefonda kutaman|Поручу спасателям и буду ждать результат по телефону|Leave it to the rescuers and wait for news by phone
Bozorda yong'in|Пожар на базаре|Fire at the bazaar
Kiyim rastasida yong'in chiqdi! O't o'chiruvchilar keldi, lekin do'kondorlar mollarini qutqarishga urinib, ichkariga kirib ketyapti.|Горят ряды с одеждой! Пожарные приехали, но торговцы лезут внутрь спасать товар.|The clothing stalls are on fire! The fire brigade is here, but traders keep running in to save their goods.
Hududni o'rab, odamlarni chiqaramiz, zararni ertaga baholaymiz|Оцепить место, вывести людей, ущерб оценим завтра|Seal off the area and get people out: we'll assess the damage tomorrow
Zarar ko'rganlarga darhol yordam fondi e'lon qilaman (0,3 mlrd)|Сразу объявлю фонд помощи пострадавшим (0,3 млрд)|Announce a relief fund for the victims right away (0.3 bn)

// joylar 2
Maktab yo'lagi muz bog'lagan|Дорожка к школе обледенела|Ice on the path to the school
Shahlo opa|Шахло-опа|Shahlo opa
boshlang'ich sinf o'qituvchisi|учительница начальных классов|primary school teacher
Ertalab ikki bola yiqilib tushdi, biri qo'lini sindirdi. Maktab oldidagi yo'lak muz, hech kim tuz sepmayapti.|Утром упали двое детей, один сломал руку. Дорожка у школы — сплошной лёд, никто не посыпает солью.|Two children fell this morning and one broke an arm. The path to the school is sheer ice and nobody puts salt down.
Qum-tuz va farroshlar navbatchiligi bugundan (0,03 mlrd)|С сегодняшнего дня песок с солью и дежурство дворников (0,03 млрд)|Sand, salt and a cleaning rota from today (0.03 bn)
Maktab qo'riqchisi tozalasin, direktorga topshiriq|Пусть чистит охранник школы, поручение директору|The school caretaker can clear it: tell the head teacher
Bu maktab ma'muriyatining ishi|Это дело администрации школы|That's the school's own business
Transformator kuydi, 40 xonadon chiroqsiz|Сгорел трансформатор, 40 домов без света|A transformer has burnt out: 40 homes without power
Sobir aka|Собир-ака|Sobir aka
mahalla faoli|активист махалли|mahalla activist
Kecha transformator portlab ketdi. Qirq xonadon chiroqsiz, isitgich ham, nasos ham ishlamayapti. Elektr tarmoqlari «navbat bilan» deydi.|Вчера взорвался трансформатор. Сорок домов без света, не работают ни обогреватели, ни насос. Электросети говорят: «по очереди».|The transformer blew up yesterday. Forty homes have no light, no heating and no pump. The power company says “wait your turn”.
Zaxira transformator bugun o'rnatilsin, xarajatni tarmoq bilan bo'lishamiz (0,18 mlrd)|Поставить сегодня запасной, расходы поделим с сетями (0,18 млрд)|Install a spare one today and split the cost with the power company (0.18 bn)
Elektr tarmoqlari rahbariga 48 soat muddat|Руководителю электросетей 48 часов срока|Give the head of the power company 48 hours
Navbat bo'yicha|В порядке очереди|In turn
Ko'p qavatli uyda issiq suv yo'q|В многоэтажке нет горячей воды|No hot water in a block of flats
Gulchehra opa|Гульчехра-опа|Gulchehra opa
uy-joy mulkdorlari shirkati raisi|председатель товарищества собственников жилья|chair of the homeowners' association
Uch haftadan beri issiq suv yo'q. Boshqaruv kompaniyasi pul yig'adi-yu, qozonxona ta'mirlanmaydi.|Три недели нет горячей воды. Управляющая компания деньги собирает, а котельную не чинит.|There's been no hot water for three weeks. The management company collects the money but doesn't repair the boiler house.
Boshqaruv kompaniyasini tekshirish, shartnomani bekor qilish huquqini tushuntirish|Проверить компанию и объяснить жильцам право расторгнуть договор|Inspect the company and explain residents' right to end the contract
Qozonxona ta'miriga yordam (0,07 mlrd)|Помочь с ремонтом котельной (0,07 млрд)|Help pay for the boiler repair (0.07 bn)
Shirkat o'zi hal qilsin|Пусть товарищество решает само|Let the association sort it out
Yolg'iz keksa ayolning uyi sovuq|Холодный дом одинокой пожилой женщины|An elderly woman alone in a cold house
Oysha buvi|Ойша-буви|Oysha buvi
yolg'iz keksa|одинокая пожилая женщина|elderly woman living alone
Bolam, pechkaga ko'mir yo'q, nafaqam dorilarga ketadi. Kechasi yorg'onni ikki qavat yopinib yotaman.|Сынок, угля для печки нет, пенсия уходит на лекарства. Ночью сплю под двумя одеялами.|My dear, there's no coal for the stove, and my pension goes on medicine. At night I sleep under two quilts.
Mahalla yettiligi orqali ko'mir va oziq-ovqat, ijtimoiy xodim biriktirilsin|Уголь и продукты через «семёрку» махалли, закрепить соцработника|Coal and food through the mahalla team, and assign a social worker
O'zim cho'ntagimdan yordam beraman (1 mln)|Помогу из своего кармана (1 млн)|Help from my own pocket (1M)
Ariza yozsin, ko'rib chiqamiz|Пусть напишет заявление, рассмотрим|Ask for a written request, then we'll consider it
Ko'prikda muz: avtobus sirpandi|Лёд на мосту: занесло автобус|Ice on the bridge: a bus skidded
Ilyos aka|Ильёс-ака|Ilyos aka
avtobus haydovchisi|водитель автобуса|bus driver
Ertalab ko'prikda avtobus yonboshga ketdi, xudoga shukur, odam o'lmadi. Har qish shu ahvol.|Утром на мосту автобус пошёл боком. Слава богу, никто не погиб. И так каждую зиму.|This morning the bus slid sideways on the bridge. Thank God nobody was killed. It's like this every winter.
Ko'prikka tuz sepish grafigi va ogohlantiruvchi belgi (0,02 mlrd)|График посыпки моста солью и предупреждающий знак (0,02 млрд)|A salting rota for the bridge and a warning sign (0.02 bn)
Ko'prik qoplamasini bahorda to'liq ta'mirlash rejasiga|Включить полный ремонт покрытия моста в план на весну|Plan a full resurfacing of the bridge for spring
Ko'mir omborida navbat|Очередь на угольном складе|A queue at the coal depot
Rahmon aka|Рахмон-ака|Rahmon aka
fermer|фермер|farmer
Aholiga sotiladigan ko'mir navbati ikki kunlik. Ombordor tanishlariga navbatsiz beryapti, bizga «tugadi» deydi.|За углём для населения очередь на два дня. Кладовщик отпускает знакомым без очереди, а нам говорит: «кончился».|People wait two days for household coal. The storekeeper serves his friends first and tells us “there's none left”.
Elektron navbat va narx ro'yxati osilsin, ombordor tekshirilsin|Электронная очередь, цены на видном месте, кладовщика проверить|An electronic queue, prices on display, and a check on the storekeeper
Qo'shimcha mashina ajratamiz|Выделим дополнительную машину|Provide an extra truck
Daryo qirg'og'i yuvilyapti|Река размывает берег|The river is eating away its bank
Nurali aka|Нурали-ака|Nurali aka
Har bahor qirg'oq bir metr yemiriladi. Endi uyimdan o'n qadam qoldi. Gabion qo'ysa bo'ladi, lekin hech kim qo'ymaydi.|Каждую весну берег отступает на метр. До моего дома осталось десять шагов. Можно поставить габионы, но никто не ставит.|Every spring we lose a metre of the bank. It's ten steps from my house now. Gabions would hold it, but nobody puts them in.
Gabion devori va tosh to'kish (0,35 mlrd)|Стена из габионов и каменная отсыпка (0,35 млрд)|A gabion wall and rock fill (0.35 bn)
Favqulodda vaziyatlar bo'limi bilan xavf xaritasini tuzamiz|Составим с МЧС карту рисков|Draw up a risk map with the emergency service
Bahorgi hashar: ko'chat ekish|Весенний хашар: сажаем деревья|Spring hashar: planting trees
Lola|Лола|Lola
ekolog ko'ngilli|эковолонтёр|environmental volunteer
Hokim, yoshlar 500 ta ko'chat olib kelishdi. Siz ham bitta eksangiz, ertaga butun tuman gapiradi.|Хоким, молодёжь привезла 500 саженцев. Посадите и вы один — завтра об этом будет говорить весь район.|Governor, the young people have brought 500 saplings. Plant one yourself and tomorrow the whole district will be talking about it.
Belkurak olaman, yoshlar bilan ekaman|Возьму лопату и буду сажать вместе с молодёжью|Take a spade and plant trees with them
Suv quvuri ham tortilsin, aks holda yozda quriydi (0,03 mlrd)|Провести и воду, иначе летом засохнут (0,03 млрд)|Lay a water pipe too, or they'll dry out in summer (0.03 bn)
Yomg'irdan keyin loy ko'cha|После дождя улица в грязи|The street turns to mud after rain
Sanobar opa|Санобар-опа|Sanobar opa
Bolalar maktabga etigini qo'lida ko'tarib boradi. Shag'al to'kilsa ham bo'lardi.|Дети идут в школу с сапогами в руках. Хотя бы щебня насыпали.|The children carry their boots to school. If only someone would put down some gravel.
Shag'al to'kish va ariq ochish (0,05 mlrd)|Насыпать щебень и прокопать арык (0,05 млрд)|Lay gravel and dig a drainage ditch (0.05 bn)
Kelasi yil asfalt rejasiga|В план асфальтирования на следующий год|Add it to next year's paving plan
Bog'chaga ro'yxat: tunda navbat|Запись в детсад: очередь с ночи|Kindergarten sign-up: queuing all night
Dildora|Дилдора|Dildora
yosh ona|молодая мама|young mother
Onlayn ro'yxat ochilishi bilan joylar 10 daqiqada tugadi. Kimdir oldindan bilgan. Men ishga chiqolmayapman.|Онлайн-запись открылась, и места кончились за 10 минут. Кто-то знал заранее. А я не могу выйти на работу.|Online registration opened and every place went in 10 minutes. Somebody knew in advance. And I can't go back to work.
Ro'yxat jarayonini tekshirish va natijalarni ochiq e'lon qilish|Проверить, как шла запись, и открыто объявить результаты|Check how registration was run and publish the results
Uyda bog'cha guruhlari tashkil qilishga ko'maklashamiz|Поможем открыть домашние группы детсада|Help set up home-based kindergarten groups
Kanalda bolalar cho'milyapti|Дети купаются в канале|Children swimming in the canal
Botir aka|Ботир-ака|Botir aka
suv xo'jaligi qorovuli|сторож водного хозяйства|water service watchman
Har kuni o'nlab bola kanalga sakraydi. Oqim kuchli, o'tgan yili qo'shni tumanda ikki bola cho'kib ketgan.|Каждый день в канал прыгают десятки детей. Течение сильное, в прошлом году в соседнем районе утонули двое.|Dozens of children jump into the canal every day. The current is strong. Two children drowned in the next district last year.
Ogohlantirish belgilari, to'siq va navbatchi; maktablarda suhbat (0,02 mlrd)|Предупреждающие знаки, ограждение и дежурный; беседы в школах (0,02 млрд)|Warning signs, a fence and a watchman; talks in schools (0.02 bn)
Mahallada xavfsiz suv havzasi ochish rejasi (0,4 mlrd)|План безопасного места для купания в махалле (0,4 млрд)|Plan a safe swimming place in the mahalla (0.4 bn)
Ota-onalar qarashi kerak|Пусть следят родители|Parents should watch their children
Qurilish changi butun mahallada|Вся махалля в пыли от стройки|Construction dust all over the mahalla
Mavluda opa|Мавлюда-опа|Mavluda opa
nafaqaxo'r|пенсионерка|pensioner
Qurilishchilar tuproqni yopmasdan tashiydi, yo'lga suv sepmaydi. Nevaram astma bo'lib qoldi.|Строители возят землю неукрытой, дорогу не поливают. У внучки началась астма.|The builders carry soil uncovered and never water the road. My granddaughter has developed asthma.
Pudratchiga suv sepish va brezent majburiyati, buzsa jarima|Обязать подрядчика поливать и укрывать грузы, нарушит — штраф|Order the contractor to water the road and cover loads, or be fined
Ogohlantirish bilan cheklanamiz|Ограничимся предупреждением|Just a warning
Jaziramada elektr uziladi|В жару отключают электричество|Power cuts in the heat
Akmal|Акмаль|Akmal
do'kon egasi|владелец магазина|shop owner
Kuniga uch marta svet o'chadi, muzlatgichdagi mol buzilyapti. Konditsioner ko'payib, tarmoq ko'tarmayapti.|Свет гаснет трижды в день, товар в холодильнике портится. Кондиционеров стало больше, сеть не тянет.|The power goes off three times a day and the goods in my fridge spoil. There are more air conditioners now and the grid can't cope.
Tarmoqni kuchaytirish loyihasini viloyatga kiritamiz|Внесём в область проект усиления сети|Submit a grid upgrade project to the region
Tadbirkorlarga quyosh paneli uchun imtiyozli kredit tanishtiruvi|Рассказать предпринимателям о льготных кредитах на солнечные панели|Tell businesses about subsidised loans for solar panels
Bozorda go'sht issiqda turibdi|Мясо на базаре лежит в жаре|Meat left in the heat at the bazaar
Feruza Sattorova|Феруза Сатторова|Feruza Sattorova
sanitariya nazoratchisi|санитарный инспектор|sanitary inspector
Qassoblar rastasida muzlatgich ishlamaydi, go'sht ochiqda. Zaharlanish holatlari ko'paysa, javobgarlik bizda.|В мясных рядах не работают холодильники, мясо лежит открытым. Если люди начнут травиться, отвечать нам.|The fridges at the butchers' stalls don't work and the meat is out in the open. If people get food poisoning, we'll be responsible.
Bozor ma'muriyatiga muzlatgichli rasta va bir haftalik muddat|Администрации базара: холодильные прилавки за неделю|Give the bazaar management a week to install chilled counters
Hozirning o'zida savdoni to'xtatish|Остановить торговлю прямо сейчас|Stop the sales right now
Fermerlar suv navbatida janjallashdi|Фермеры поссорились из-за очереди на полив|Farmers quarrel over whose turn it is for water
Qahramon aka|Кахрамон-ака|Qahramon aka
Yuqoridagi fermerlar suvni to'sib olishyapti, pastdagilar paxtani sug'orolmayapti. Kecha mushtlashuvgacha bordi.|Фермеры выше по каналу перекрывают воду, а нижние не могут полить хлопок. Вчера дошло до драки.|The farmers upstream block the water, and those downstream can't irrigate their cotton. Yesterday it came to blows.
Suv iste'molchilari uyushmasi bilan grafik va nazoratchi|График и контролёр вместе с ассоциацией водопользователей|A schedule and an inspector, agreed with the water users' association
Tomchilatib sug'orishga o'tganlarga subsidiya targ'iboti|Рассказать о субсидиях тем, кто перейдёт на капельный полив|Promote subsidies for farmers who switch to drip irrigation
Maktabda partalar yetishmaydi|В школе не хватает парт|The school is short of desks
Dilshod|Дилшод|Dilshod
6-sinf o'quvchisi|ученик 6-го класса|year 6 pupil
Bizning sinfda 38 kishimiz. Uch kishi bitta partada o'tiramiz, yozish noqulay.|В нашем классе 38 человек. Сидим втроём за одной партой, писать неудобно.|There are 38 of us in the class. Three of us share a desk and there's no room to write.
120 ta parta xaridi (0,06 mlrd)|Купить 120 парт (0,06 млрд)|Buy 120 desks (0.06 bn)
Homiy tadbirkorlarni jalb qilamiz|Привлечём предпринимателей-спонсоров|Bring in business sponsors
Uzum bog'i: sovutgich yo'q|Виноградник: нет холодильника|The vineyard: no cold storage
Shuhrat aka|Шухрат-ака|Shuhrat aka
bog'bon|садовод|fruit grower
Uzum pishdi, lekin sotolmayapmiz: ulgurjichi arzon oladi, sovutgich esa yaqin oradagi tumanda.|Виноград поспел, а продать не можем: оптовик берёт дёшево, а холодильник — только в соседнем районе.|The grapes are ripe but we can't sell them: the wholesaler pays little, and the nearest cold store is in the next district.
Kooperativ sovutgich uchun yer ajratish (E-auksion) va kredit yo'li|Земля под кооперативный холодильник (E-auksion) и путь к кредиту|Land for a cooperative cold store (E-auksion) and help with a loan
Eksportchilar bilan uchrashuv tashkil qilaman|Устрою встречу с экспортёрами|Arrange a meeting with exporters
Barglarni yoqishyapti|Жгут листья|People are burning leaves
Kamola|Камола|Kamola
tibbiyot xodimi|медработница|health worker
Har kech mahallada barg yoqishadi, tutundan nafas olib bo'lmaydi. Kompost qilsa bo'lardi.|Каждый вечер в махалле жгут листья, от дыма нечем дышать. Можно же делать компост.|Every evening they burn leaves in the mahalla and you can't breathe for the smoke. They could compost them instead.
Kompost maydoni va barg yig'ish grafigi|Площадка для компоста и график сбора листьев|A composting site and a leaf collection schedule
Tushuntirish ishlari bilan cheklanamiz|Ограничимся разъяснениями|Just explain it to people
9 qavatli uyda lift ishlamaydi|В 9-этажном доме не работает лифт|The lift is broken in a 9-storey block
Ma'mura opa|Маъмура-опа|Ma'mura opa
8-qavatda yashaydi|живёт на 8-м этаже|lives on the 8th floor
Ikki yildan beri lift yo'q. Men sakkizinchi qavatdan oyda bir marta tushaman, nogiron qo'shnim umuman chiqolmaydi.|Лифта нет два года. Я спускаюсь с восьмого этажа раз в месяц, а сосед с инвалидностью вообще не выходит.|There's been no lift for two years. I come down from the eighth floor once a month, and my disabled neighbour never gets out at all.
Lift almashtirish dasturiga kiritamiz, aholi ulushi bilan (0,08 mlrd)|Включим в программу замены лифтов, с долевым участием жильцов (0,08 млрд)|Add it to the lift replacement programme, with residents paying a share (0.08 bn)
Boshqaruv kompaniyasiga bir oy muddat|Управляющей компании месяц срока|Give the management company a month
Kanalizatsiya toshib yotibdi|Канализация вышла на улицу|Sewage in the street
Jahongir|Жахонгир|Jahongir
kafe egasi|владелец кафе|café owner
Quvur bir haftadan beri tiqilgan, oqova ko'chaga chiqyapti. Mijozlar kelmay qo'ydi, bolalar shu yerdan o'tadi.|Труба забита уже неделю, стоки текут на улицу. Клиенты перестали ходить, а дети здесь проходят.|The pipe has been blocked for a week and sewage runs into the street. Customers have stopped coming, and children walk through here.
Avariya brigadasi bugun, quvur almashtirish rejasi (0,09 mlrd)|Аварийная бригада сегодня, замену трубы — в план (0,09 млрд)|An emergency crew today, and plan to replace the pipe (0.09 bn)
Suv ta'minoti korxonasiga topshiriq|Поручить водоканалу|Pass it to the water utility
Avtobus bekatida soyabon yo'q|На остановке нет навеса|No shelter at the bus stop
Malohat opa|Малохат-опа|Malohat opa
hamshira|медсестра|nurse
Avtobus yarim soatda bir keladi. Yozda quyoshda, qishda qorda kutamiz. Soyabon va jadval qo'yilsa bo'ldi.|Автобус ходит раз в полчаса. Летом ждём на солнце, зимой под снегом. Нужны только навес и расписание.|The bus comes every half hour. We wait in the sun in summer and in the snow in winter. All we need is a shelter and a timetable.
Bekatga soyabon va elektron jadval (0,015 mlrd)|Навес и электронное расписание на остановке (0,015 млрд)|A shelter and an electronic timetable (0.015 bn)
Tashuvchiga qatnov sonini oshirish talabi|Потребовать от перевозчика больше рейсов|Require the operator to run more buses
Bolalar maydonchasi buzuq|Сломана детская площадка|A broken playground
Mohira|Мохира|Mohira
Arg'imchoqning zanjiri uzilgan, temirlari zanglagan. Bolalar shu yerda o'ynaydi, yaqinda biri boshini yordi.|На качелях порвана цепь, железо ржавое. Дети играют здесь, недавно один разбил голову.|The swing's chain has snapped and the metal is rusty. Children play here, and one of them cut his head open recently.
Xavfli jihozlarni olib tashlab, yangisini o'rnatamiz (0,04 mlrd)|Убрать опасное и поставить новое (0,04 млрд)|Remove the dangerous equipment and put in new (0.04 bn)
Mahalla tashabbusli budjetiga taklif qilib ko'rsin|Пусть махалля подаст заявку в «Инициативный бюджет»|Let the mahalla propose it for the participatory budget
Daydi itlar to'dasi|Стая бродячих собак|A pack of stray dogs
Sardorbek|Сардорбек|Sardorbek
8-sinf o'quvchisi|ученик 8-го класса|year 8 pupil
Maktabdan qaytayotganda o'nta it quvdi. Singlim endi yolg'iz chiqmaydi.|По дороге из школы за мной погнались десять собак. Сестрёнка теперь одна не выходит.|Ten dogs chased me on the way home from school. My little sister won't go out alone any more.
Tutish, emlash va boshpana: insonparvar usul (0,03 mlrd)|Отлов, прививки и приют: гуманный способ (0,03 млрд)|Catch, vaccinate and shelter them: the humane way (0.03 bn)
Veterinariya xizmatiga topshiriq|Поручить ветеринарной службе|Pass it to the veterinary service
Chekka mahallada internet yo'q|В дальней махалле нет интернета|No internet in an outlying mahalla
Aziza|Азиза|Aziza
talaba|студентка|student
Onlayn darslarga tomga chiqib ulanaman. Optik tola qo'shni mahallagacha kelgan, bizga «rentabel emas» deyishadi.|На онлайн-занятия подключаюсь с крыши. Оптика дошла до соседней махалли, а нам говорят: «нерентабельно».|I climb onto the roof to join my online classes. The fibre cable reaches the next mahalla, but they say we're “not profitable”.
Operatorlar bilan uchrashuv: mahallani dasturga kiritish|Встреча с операторами: включить махаллю в программу|Meet the operators and get the mahalla into the programme
Mahalla guzarida bepul Wi-Fi nuqtasi (0,01 mlrd)|Бесплатный Wi-Fi в центре махалли (0,01 млрд)|Free Wi-Fi in the mahalla centre (0.01 bn)
Hovlilarni yer osti suvi bosdi|Дворы заливает грунтовая вода|Groundwater is flooding the yards
Ergash aka|Эргаш-ака|Ergash aka
Zovur tozalanmagani uchun yerto'lalarda suv. Devorlar namlanib, yorilyapti.|Дренаж не чистили, в подвалах вода. Стены отсырели и трескаются.|The drainage canal hasn't been cleaned, so there's water in our cellars. The walls are damp and cracking.
Zovurni tozalash va nasos (0,1 mlrd)|Очистить дренаж и поставить насос (0,1 млрд)|Clean the drain and install a pump (0.1 bn)
Melioratsiya ekspeditsiyasiga xat|Письмо в мелиоративную экспедицию|Write to the land drainage service
Ijtimoiy reyestrdan chiqarib yuborishdi|Исключили из социального реестра|Struck off the social register
Zebo opa|Зебо-опа|Zebo opa
uch farzandli ona|мама троих детей|mother of three
Eri migratsiyada degani uchun nafaqadan chiqarishdi. U yerda ishsiz, bir yildan beri pul yubormaydi.|Пособие сняли, потому что муж на заработках. А он там без работы и год не присылает денег.|They stopped my benefit because my husband works abroad. But he has no job there and hasn't sent any money for a year.
Holatni qayta o'rganish: mahalla yettiligi uyga borsin|Пересмотреть дело: пусть «семёрка» махалли придёт к ней домой|Review the case: send the mahalla team to her home
Kasb-hunarga va ishga joylashtirishga yo'llanma|Направление на обучение и трудоустройство|Refer her to training and a job
Nafaqa kartasi bloklandi|Заблокирована пенсионная карта|A pension card has been blocked
Tursun bobo|Турсун-бобо|Tursun bobo
Bank kartam bloklandi, nafaqani ololmayapman. Filialga borsam, «Toshkentga yozing» deyishadi.|Карту банка заблокировали, не могу получить пенсию. Иду в филиал, а мне говорят: «пишите в Ташкент».|The bank blocked my card and I can't get my pension. At the branch they tell me “write to Tashkent”.
Bank filiali boshqaruvchisini chaqirib, bugun hal qilinsin|Вызвать управляющего филиалом: решить сегодня|Call in the branch manager and settle it today
Keksalar uchun bankda alohida oyna tashkil qilish taklifi|Предложить банку отдельное окно для пожилых|Suggest a separate counter for older customers
Tekshiruvchi «hal qilamiz» deyapti|Проверяющий предлагает «договориться»|An inspector offers to “sort it out”
Nodirbek|Нодирбек|Nodirbek
kichik do'kon egasi|владелец маленького магазина|small shop owner
Tekshiruvchi kelib, kamchilik topdi va «besh million bersang, yozmayman» dedi. Bermasam, do'konimni yopishadi.|Проверяющий нашёл нарушение и сказал: «дашь пять миллионов — не напишу». Не дам — закроют магазин.|The inspector found a fault and said “give me five million and I won't write it up”. If I don't pay, they'll close my shop.
Korrupsiyaga qarshi agentlikka murojaat qilishga yordam beraman|Помогу обратиться в антикоррупционное агентство|Help him report it to the Anti-Corruption Agency
Tekshiruvchining rahbari bilan gaplashaman|Поговорю с начальником проверяющего|Talk to the inspector's boss
Bu mening vakolatimda emas|Это не в моих полномочиях|That's outside my powers
Yangi asfalt bir oyda yorildi|Новый асфальт треснул за месяц|New asphalt cracked within a month
Bahrom aka|Бахром-ака|Bahrom aka
haydovchi|водитель|driver
O'tgan oy yotqizilgan asfalt allaqachon yorilib, chuqurlar paydo bo'ldi. Qalinligi qo'lning bir enlik qatlami xolos.|Асфальт положили в прошлом месяце, а он уже в трещинах и ямах. Толщина слоя — в палец.|The asphalt was laid last month and it's already full of cracks and holes. It's no thicker than a finger.
Ekspertiza: kafolat bo'yicha pudratchi o'z hisobidan qayta yotqizadi|Экспертиза: по гарантии подрядчик переложит за свой счёт|An expert check: under the guarantee the contractor relays it at its own cost
Kichik ta'mir bilan yopamiz|Прикроем мелким ремонтом|Cover it up with small repairs
To'yxona yarim tungacha karnay chaladi|Тойхона гремит до полуночи|The wedding hall plays music until midnight
Hamza aka|Хамза-ака|Hamza aka
o'qituvchi|учитель|teacher
Har kuni kechasi 23:00 gacha baland ovoz. Ertalab bolalar uyqusiz maktabga boradi.|Каждый день громкая музыка до 23:00. Утром дети идут в школу невыспавшиеся.|Loud music every day until 11 p.m. In the morning the children go to school without having slept.
To'yxona bilan tovush rejimi bo'yicha kelishuv, buzsa jarima|Соглашение с тойхоной о тишине, нарушит — штраф|A noise agreement with the hall, and a fine if it breaks it
To'ylar bo'yicha tushuntirish ishlari|Разъяснительная работа о свадьбах|Talk to people about how weddings are held
Maktab oldida svetofor yo'q|У школы нет светофора|No traffic light by the school
Nargiza opa|Наргиза-опа|Nargiza opa
ota-onalar qo'mitasi|родительский комитет|parents' committee
Katta yo'ldan bolalar yugurib o'tadi. Shu yil ikki marta urib ketishdi. Svetofor va «zebra» kerak.|Дети перебегают большую дорогу. В этом году двоих уже сбили. Нужны светофор и «зебра».|Children run across the main road. Two have been hit already this year. We need a traffic light and a zebra crossing.
Svetofor, piyodalar o'tish joyi va tezlikni pasaytiruvchi to'siq (0,05 mlrd)|Светофор, переход и лежачий полицейский (0,05 млрд)|A traffic light, a crossing and a speed bump (0.05 bn)
YHXX navbatchisini ertalab qo'yish|По утрам ставить инспектора ДПС|Post a traffic officer there in the mornings
Kutubxona yopilib qoldi|Библиотека закрылась|The library has closed
kutubxonachi|библиотекарь|librarian
Binoda tom oqadi, kitoblar namlanib ketyapti. Yoshlar kelgisi bor, lekin sharoit yo'q.|Крыша течёт, книги мокнут. Молодёжь хочет приходить, но условий нет.|The roof leaks and the books are getting wet. Young people want to come, but not in these conditions.
Tomni ta'mirlab, yoshlar markaziga aylantiramiz (0,07 mlrd)|Починим крышу и сделаем молодёжный центр (0,07 млрд)|Repair the roof and turn it into a youth centre (0.07 bn)
Kitoblarni maktablarga tarqatamiz|Раздадим книги школам|Give the books to schools
Uy hovlisida noqonuniy qassobxona|Незаконная бойня во дворе|An illegal slaughterhouse in a back yard
Ozoda opa|Озода-опа|Ozoda opa
qo'shni|соседка|neighbour
Qo'shnimiz hovlida mol so'yib sotadi, qoni ariqqa oqadi. Pashsha, hid... Gapirsam, janjal qiladi.|Сосед режет скот во дворе и продаёт, кровь течёт в арык. Мухи, запах... Скажу слово — скандал.|Our neighbour slaughters animals in his yard and sells the meat, and the blood runs into the ditch. The flies, the smell... If I say anything, he makes a scene.
Veterinariya va sanitariya bilan tekshiruv, rasmiylashtirishga yo'naltirish|Проверка с ветеринарами и санслужбой, помочь оформиться законно|Send vets and sanitary inspectors, and help him register legally
Qo'shnilar o'zaro kelishsin|Пусть соседи договорятся сами|Let the neighbours work it out
Qo'shnilar devor uchun janjallashdi|Соседи поссорились из-за стены|Neighbours quarrel over a wall
Ulmas aka|Улмас-ака|Ulmas aka
Qo'shnim devorni yarim metr bizning tomonga surdi. Kadastr hujjati menda, lekin hech kim o'lchab bermaydi.|Сосед сдвинул стену на полметра в нашу сторону. Кадастр у меня есть, но никто не приходит измерить.|My neighbour moved the wall half a metre onto our side. I have the land register papers, but nobody will come and measure it.
Kadastr xodimi o'lchab, dalolatnoma tuzsin|Пусть сотрудник кадастра измерит и составит акт|Have the land registry measure it and write a report
Mahalla raisi yarashtirsin|Пусть их помирит председатель махалли|Let the mahalla chairman make peace between them
Migrant oilasi qiynalyapti|Семье мигранта тяжело|A migrant's family is struggling
Gavhar|Гавхар|Gavhar
migrantning turmush o'rtog'i|жена мигранта|a migrant's wife
Erim Rossiyada jarohat oldi, uyga qaytolmayapti. Ikki bola bilan yolg'izman, ish ham yo'q.|Муж получил травму в России и не может вернуться. Я одна с двумя детьми, и работы нет.|My husband was injured in Russia and can't get home. I'm alone with two children and I have no job.
Migratsiya agentligi orqali qaytarishga yordam va ijtimoiy ko'mak|Помочь вернуться через Агентство миграции и дать соцподдержку|Help him home through the Migration Agency, and give the family support
Uyda tikuvchilik uchun mikrokredit yo'llanmasi|Направление на микрокредит для шитья на дому|Refer her for a microloan to sew at home
Zavodda maosh kechikmoqda|На заводе задерживают зарплату|The factory isn't paying wages on time
Shavkat aka|Шавкат-ака|Shavkat aka
zavod ishchisi|рабочий завода|factory worker
Uch oydan beri maosh yo'q. Rahbariyat «buyurtma yo'q» deydi, lekin yangi mashinalar olishgan.|Зарплаты нет три месяца. Начальство говорит: «нет заказов», а сами купили новые машины.|We haven't been paid for three months. The bosses say “there are no orders”, but they've bought new cars.
Mehnat inspeksiyasi bilan tekshiruv va maoshni to'lash grafigi|Проверка с инспекцией труда и график выплаты зарплаты|An inspection with the Labour Inspectorate and a schedule for paying the wages
Zavod rahbari bilan yopiq uchrashuv|Закрытая встреча с руководителем завода|A private meeting with the factory's director
Yoshlar IT kursi uchun xona so'raydi|Молодёжь просит помещение под IT-курсы|Young people ask for a room for IT courses
Javohir|Жавохир|Javohir
dasturchi|программист|programmer
Bepul dasturlash kursini o'zimiz o'tamiz. 30 kishilik xona va internet bo'lsa, yetarli.|Бесплатные курсы программирования мы проведём сами. Нужны только комната на 30 человек и интернет.|We'll teach free coding courses ourselves. All we need is a room for 30 people and the internet.
Hokimlik binosidagi bo'sh zalni beramiz|Дадим свободный зал в здании хокимията|Give them the empty hall in the district office
Kursni Yoshlar ishlari agentligi grantiga yo'naltiramiz|Направим на грант Агентства по делам молодёжи|Refer them to a Youth Agency grant
«Obodonlashtirish»: yangi bordyurni yana almashtirishyapti|«Благоустройство»: новый бордюр меняют снова|“Improvements”: new kerbs being replaced again
Anvar aka|Анвар-ака|Anvar aka
nafaqadagi muhandis|инженер на пенсии|retired engineer
Ikki yil oldin qo'yilgan bordyurni buzib, yangisini qo'yishyapti. Pul shunaqa yeriladimi? Mahallamizda esa suv yo'q.|Бордюр двухлетней давности ломают и ставят новый. Разве так тратят деньги? А в нашей махалле нет воды.|They're breaking up kerbs laid two years ago and putting in new ones. Is that how to spend money? Our mahalla has no water.
Ishni to'xtatib, smetani tekshiraman; mablag' suv quvuriga|Остановлю работы и проверю смету; деньги — на водопровод|Stop the work and check the costs; spend the money on water pipes
Reja tasdiqlangan, davom etsin|План утверждён, пусть продолжают|The plan is approved, let them carry on
Bozorda rasta ijarasi oshib ketdi|Аренда прилавков на базаре резко выросла|Stall rents at the bazaar have shot up
Muhabbat opa|Мухаббат-опа|Muhabbat opa
sabzavot sotuvchisi|продавщица овощей|vegetable seller
Rasta ijarasi bir yilda ikki baravar oshdi. Narxni ko'tarmasak, ijarani to'lolmaymiz.|За год аренда прилавка выросла вдвое. Не поднимем цены — не сможем платить.|Stall rent has doubled in a year. If we don't raise our prices, we can't pay it.
Bozor ma'muriyati tariflarini ochiq e'lon qilsin, asossizini qaytarsin|Пусть администрация базара откроет тарифы и вернёт необоснованное|Make the management publish its charges and refund the unjustified ones
Bozor xususiy, aralashmayman|Базар частный, не вмешиваюсь|The bazaar is private: I won't interfere
Qarindoshingiz ruxsatni tezlashtirmoqchi|Родственник хочет ускорить разрешение|A relative wants his permit speeded up
Qudrat|Кудрат|Qudrat
turmush o'rtog'ingizning ukasi|младший брат вашего супруга|your spouse's younger brother
Pochcha, do'kon ochmoqchiman. Ruxsat bir oy kutiladi. Bir qo'ng'iroq qilsangiz, ertaga tayyor bo'ladi.|Хочу открыть магазин. Разрешение ждать месяц. Один ваш звонок — и завтра всё готово.|I want to open a shop. The permit takes a month. One call from you and it'll be ready tomorrow.
Hamma qatori: davlat xizmatlari markazi orqali|Как все: через центр государственных услуг|Like everyone else: through the public services centre
Bir qo'ng'iroq qilaman|Сделаю один звонок|Make one call
Faxriylar bilan choy|Чай с ветеранами труда|Tea with the veterans
Abdusattor bobo|Абдусаттор-бобо|Abdusattor bobo
mehnat faxriysi|ветеран труда|labour veteran
Hokimjon, kelganingiz uchun rahmat. Bizni eslash, choy ustida gaplashish: shuning o'zi biz uchun katta hurmat.|Спасибо, что пришли, хоким. Что о нас помнят и садятся с нами за чай — уже большая честь.|Thank you for coming, governor. To be remembered, to talk over tea: that alone is a great honour for us.
Bir soat o'tirib, ularning xotiralarini tinglayman|Посижу час и послушаю их воспоминания|Sit with them for an hour and listen to their memories
Qisqa tabrik va sovg'alar (0,005 mlrd)|Короткое поздравление и подарки (0,005 млрд)|A short greeting and gifts (0.005 bn)
Bitiruvchilar bilan uchrashuv|Встреча с выпускниками|Meeting school leavers
Sitora|Ситора|Sitora
bitiruvchi|выпускница|school leaver
Hokim, biz tumanda qolishni xohlaymiz, lekin ish yo'q deyishadi. Yoshlar qolishi uchun nima qilasiz?|Хоким, мы хотим остаться в районе, но нам говорят, что работы нет. Что вы сделаете, чтобы молодёжь оставалась?|Governor, we want to stay in the district, but everyone says there are no jobs. What will you do so that young people stay?
Tumandagi korxonalarda amaliyot va birinchi ish o'rni dasturini va'da qilaman|Пообещаю программу стажировок и первых рабочих мест на предприятиях района|Promise a programme of placements and first jobs at local companies
Universitetga kirishga omad tilayman|Пожелаю удачи с поступлением в университет|Wish them luck getting into university
Kurash chempioni qishlog'iga qaytdi|Чемпион по курашу вернулся в родное село|A kurash champion is back in his village
Shohjahon|Шохжахон|Shohjahon
kurash bo'yicha Osiyo chempioni|чемпион Азии по курашу|Asian kurash champion
Hokim aka, mahallamizdagi sport zali qishda sovuq. Bolalar shu yerdan chiqsin desangiz, zalni isitaylik.|Хоким, спортзал в нашей махалле зимой холодный. Хотите, чтобы отсюда выходили чемпионы, — давайте его отопим.|Governor, the gym in our mahalla is cold in winter. If you want champions to come from here, let's get it heated.
Zalni ta'mirlab, isitish tizimi (0,06 mlrd)|Отремонтировать зал и провести отопление (0,06 млрд)|Renovate the gym and put in heating (0.06 bn)
Tabriklab, sovg'a topshiraman|Поздравлю и вручу подарок|Congratulate him and hand over a gift
Nogironligi bor yigit ish so'raydi|Парень с инвалидностью просит работу|A disabled young man asks for a job
Islom|Ислом|Islom
dasturchi, aravachada|программист, на коляске|programmer, wheelchair user
Men masofadan ishlay olaman, lekin korxonalar ko'rishi bilan rad etadi. Kvota bor, lekin hech kim bajarmaydi.|Я могу работать удалённо, но компании отказывают, едва увидев меня. Квота есть, но её никто не выполняет.|I can work from home, but companies turn me down the moment they see me. There's a quota, but nobody meets it.
Korxonalarda kvota bajarilishini tekshirish va bitta ish o'rni shu bugun|Проверить выполнение квоты и найти одно рабочее место уже сегодня|Check that companies meet the quota, and find one job today
Hokimlikda masofaviy ish taklif qilaman|Предложу удалённую работу в хокимияте|Offer him remote work at the district office
Ayol himoya so'rab keldi|Женщина пришла просить защиты|A woman has come asking for protection
Mehriniso|Мехринисо|Mehriniso
Erim urishadi. Mahalla «oilani buzma» deydi. Bolalarim bilan boradigan joyim yo'q.|Муж бьёт меня. В махалле говорят: «не разрушай семью». Мне с детьми некуда идти.|My husband beats me. The mahalla says “don't break up the family”. I have nowhere to go with my children.
Himoya orderi, reabilitatsiya markazi va huquqiy yordam bugunoq|Охранный ордер, центр реабилитации и юридическая помощь сегодня же|A protection order, a place at the support centre and legal help, all today
Mahalla yarashtirsin|Пусть махалля их помирит|Let the mahalla reconcile them
Dorixonada insulin yo'q|В аптеке нет инсулина|The pharmacy has no insulin
Rano Haydarova|Рано Хайдарова|Rano Haydarova
qandli diabet bilan og'rigan|больна сахарным диабетом|has diabetes
Bepul insulin ikki haftadan beri kelmayapti. Xususiy dorixonada uch baravar qimmat.|Бесплатный инсулин не привозят уже две недели. В частной аптеке он втрое дороже.|The free insulin hasn't come for two weeks. At the private pharmacy it costs three times as much.
Tibbiyot birlashmasi bilan yetkazib berish zanjirini bugun tekshiraman|Сегодня же проверю с медобъединением всю цепочку поставки|Check the whole supply chain with the medical association today
Zaxira fonddan vaqtincha xarid (0,02 mlrd)|Временно закупить из резервного фонда (0,02 млрд)|Buy some from the reserve fund for now (0.02 bn)
Maktabda «majburiy» pul yig'ishyapti|В школе собирают «обязательные» деньги|The school is collecting “compulsory” money
Sevinch onasi|Мама Севинч|Sevinch's mother
ota-ona|родительница|parent
Sinf rahbari «ta'mir uchun» har oy 200 ming so'm yig'adi, bermasa bolaga baho pasayadi.|Классный руководитель каждый месяц собирает 200 тысяч «на ремонт», а кто не сдаст — ребёнку снизят оценки.|Every month the class teacher collects 200,000 soums “for repairs”. If you don't pay, your child's marks go down.
Maktabda noqonuniy yig'imlarni tekshirish, pulni qaytarish|Проверить незаконные сборы и вернуть деньги|Investigate the illegal collections and return the money
Ota-onalar qo'mitasi o'zi hal qilsin|Пусть решает родительский комитет|Let the parents' committee deal with it
Bloger tumandan video tayyorlayapti|Блогер снимает видео о районе|A blogger is filming in the district
Timur|Тимур|Timur
bloger, 300 ming obunachi|блогер, 300 тысяч подписчиков|blogger, 300,000 followers
Hokim, kamera yoniq. Tumanda eng katta muammo nima deb o'ylaysiz va nega hali hal qilinmagan?|Хоким, камера включена. Какая проблема в районе самая большая и почему её до сих пор не решили?|Governor, the camera is on. What is the district's biggest problem, and why hasn't it been solved yet?
Ochiq gapiraman: muammoni tan olaman, muddat va reja aytaman|Скажу открыто: признаю проблему, назову сроки и план|Speak openly: admit the problem, give a deadline and a plan
«Hammasi joyida» deb ketaman|Скажу «всё в порядке» и уйду|Say “everything's fine” and walk away
Kamerani o'chirishni so'rayman|Попрошу выключить камеру|Ask him to turn the camera off
Tungi do'konda voyaga yetmaganlarga sigaret|Ночной магазин продаёт сигареты подросткам|A late-night shop sells cigarettes to minors
Mahmud aka|Махмуд-ака|Mahmud aka
mahalla posboni|дружинник махалли|mahalla patrolman
Bu do'kon 14 yoshli bolalarga sigaret va energetik ichimlik sotadi. Bir necha marta aytdik.|Этот магазин продаёт 14-летним сигареты и энергетики. Мы говорили им уже несколько раз.|This shop sells cigarettes and energy drinks to 14-year-olds. We've told them several times.
Reyd va litsenziyani to'xtatish choralari|Рейд и меры по приостановке лицензии|A raid, and steps to suspend its licence
Ogohlantirish|Предупреждение|A warning
Suv hisoblagichi «noto'g'ri» ishlaydi|Счётчик воды «врёт»|The water meter is “wrong”
Zarif aka|Зариф-ака|Zarif aka
Yolg'iz yashayman, oyiga 30 kub suv yozilyapti. Hisoblagichni tekshirib berishmayapti.|Я живу один, а мне пишут 30 кубов воды в месяц. Счётчик проверить не хотят.|I live alone, and they bill me for 30 cubic metres of water a month. Nobody will check the meter.
Mustaqil tekshiruv va qayta hisob-kitob|Независимая проверка и перерасчёт|An independent check and a corrected bill
Suv ta'minoti korxonasiga murojaat qilsin|Пусть обратится в водоканал|Tell him to apply to the water utility
Ko'chada kamera yo'q: o'g'irliklar ko'paydi|На улице нет камер: краж стало больше|No cameras on the street: more thefts
Rustamjon|Рустамжон|Rustamjon
Bir oyda uchta do'kon o'marildi. Kamera bo'lsa, o'g'rilar qo'rqardi.|За месяц обокрали три магазина. Были бы камеры, воры бы боялись.|Three shops have been robbed in a month. Cameras would scare the thieves off.
«Xavfsiz mahalla» dasturi: kamera va yoritish, tadbirkorlar bilan teng ulushda (0,04 mlrd)|Программа «Безопасная махалля»: камеры и свет пополам с предпринимателями (0,04 млрд)|The Safe Mahalla programme: cameras and lighting, half paid by businesses (0.04 bn)
Posbonlar sonini oshiramiz|Увеличим число дружинников|Increase the number of patrolmen
«Uyim buziladi, kompensatsiya kam»|«Мой дом сносят, а компенсация мала»|“They're demolishing my home and the compensation is too low”
Dilbar opa|Дилбар-опа|Dilbar opa
uy egasi|хозяйка дома|homeowner
Investor uchun uyimizni buzishmoqchi. Bozor narxining yarmini taklif qilishyapti, rozi bo'lmasam, «sudlashamiz» deyishadi.|Наш дом хотят снести ради инвестора. Предлагают половину рыночной цены, а не соглашусь — «увидимся в суде».|They want to demolish our home for an investor. They offer half the market price, and if I refuse, “see you in court”.
Mustaqil baholash va qonun bo'yicha teng uy yoki bozor narxi, rozilik bo'lmasa buzish yo'q|Независимая оценка и по закону равноценное жильё или рыночная цена; без согласия не сносить|An independent valuation and, by law, an equal home or the market price; no demolition without consent
Investor bilan muzokara qilinsin, men aralashmayman|Пусть договаривается с инвестором, я не вмешиваюсь|Let her negotiate with the investor: I won't interfere
Gaz bosimi past: pechka yonmaydi|Слабый газ: печка не горит|Low gas pressure: the stove won't light
Mahbuba opa|Махбуба-опа|Mahbuba opa
uy bekasi|домохозяйка|housewife
Kechqurun gaz «pishillab» qoladi, ovqat pishmaydi, xona isimaydi. Ko'chamizning oxirida kimdir nasos qo'yib, hammaning gazini tortib olyapti.|По вечерам газ еле шипит: еду не сваришь, комната не греется. В конце улицы кто-то поставил насос и тянет газ у всех.|In the evenings the gas barely hisses. I can't cook and the room won't warm up. Someone at the end of the street has put in a pump and is sucking everyone's gas.
Gaz ta'minoti bilan reyd: noqonuniy nasoslar olib tashlansin, egasiga jarima|Рейд с газовиками: убрать незаконные насосы, хозяина оштрафовать|A raid with the gas company: remove illegal pumps and fine the owner
Nasos egasi|Владелец насоса|The pump's owner
Bosimni oshirish uchun quvurni almashtirish dasturiga (0,12 mlrd)|В программу замены трубы, чтобы поднять давление (0,12 млрд)|Add it to the pipe replacement programme to raise the pressure (0.12 bn)
Qish o'tguncha sabr qilinsin|Потерпите до конца зимы|Be patient until winter is over
Svet grafik bilan: kechqurun 4 soat yo'q|Свет по графику: вечером нет 4 часа|Scheduled power cuts: 4 hours every evening
o'quvchi, 9-sinf|ученик 9-го класса|year 9 pupil
Har kuni soat 18 dan 22 gacha svet o'chadi. Dars tayyorlolmayman, onam sham yoqib ovqat qiladi. Qo'shni mahallada esa svet bor.|Каждый день с 18 до 22 часов нет света. Я не могу делать уроки, мама готовит при свече. А в соседней махалле свет есть.|The power is off every day from 6 to 10 p.m. I can't do my homework and Mum cooks by candlelight. But the next mahalla has light.
Elektr tarmoqlari bilan ochiq grafik: hamma mahallaga teng, ijtimoiy obyektlar uzilmaydi|Открытый график с электросетями: всем махаллям поровну, соцобъекты не отключать|A public schedule with the power company: equal for every mahalla, no cuts to public services
Mahallaga quyosh paneli va akkumulyator: maktab va shifokor punktiga (0,1 mlrd)|Солнечные панели и аккумуляторы для школы и врачебного пункта (0,1 млрд)|Solar panels and batteries for the school and the doctor's surgery (0.1 bn)
Butun respublikada shunday|Так по всей республике|It's the same all over the country
Maktab hojatxonasi hovlida|Школьный туалет во дворе|The school toilet is outdoors
Hojatxona hovlining oxirida, eshigi yo'q, qishda bolalar sovqotib, kasal bo'lyapti. Qizlar maktabda kun bo'yi suv ichmaydi.|Туалет в конце двора, без двери, зимой дети мёрзнут и болеют. Девочки в школе весь день не пьют воду.|The toilet is at the far end of the yard and has no door. In winter the children freeze and fall ill. The girls don't drink all day at school.
Bino ichida zamonaviy sanitariya xonasi: ta'mir dasturiga birinchi navbatda (0,15 mlrd)|Современный санузел в здании: первым в программу ремонта (0,15 млрд)|Modern toilets inside the building: first in the repair programme (0.15 bn)
Hozircha isitiladigan modulli hojatxona (0,04 mlrd)|Пока тёплый модульный туалет (0,04 млрд)|A heated modular toilet for now (0.04 bn)
Ota-onalar hashar qilsin|Пусть родители устроят хашар|Let the parents hold a hashar
Poliklinikada UZI apparati 4 oydan beri buzuq|Аппарат УЗИ в поликлинике сломан 4 месяца|The clinic's ultrasound has been broken for 4 months
homilador ayol|беременная женщина|pregnant woman
UZIga viloyatga borishimiz kerak, yo'l kira 150 ming. Shu yerdagi xususiy klinikada 200 ming. Poliklinikada apparat bor, faqat «ehtiyot qism kutilyapti».|На УЗИ надо ехать в областной центр, дорога 150 тысяч. В частной клинике здесь — 200 тысяч. В поликлинике аппарат есть, только «ждут запчасть».|For a scan I have to go to the regional capital: 150,000 soums for the trip. The private clinic here charges 200,000. The clinic has a machine, but they're “waiting for a part”.
Ta'mir uchun mablag' bugun, ikkinchi apparat tibbiy sug'urta jamg'armasi bilan (0,09 mlrd)|Деньги на ремонт сегодня, второй аппарат через фонд медстрахования (0,09 млрд)|Money for the repair today, and a second machine through the insurance fund (0.09 bn)
Bosh shifokorga 10 kun muddat|Главврачу 10 дней срока|Give the chief doctor 10 days
Xususiy klinikaga boringlar|Идите в частную клинику|Go to the private clinic
Moddiy yordam to'xtatildi: «mashinangiz bor» deyishdi|Пособие прекратили: «у вас есть машина»|Benefit stopped: “you own a car”
uch bolali ona|мама троих детей|mother of three
Bolalar nafaqasi to'xtadi. Bazada nomimga mashina yozilgan ekan. Men umrimda mashina minmaganman! 10 yil oldin sotilgan eski «Tiko» hali ham men nomimda turibdi.|Детское пособие прекратили. Оказывается, в базе на мне числится машина. А я в жизни за руль не садилась! Старый «Тико», проданный 10 лет назад, всё ещё на моё имя.|They stopped my child benefit. The database says I own a car. I've never driven in my life! An old Tico sold 10 years ago is still in my name.
Ma'lumotlar xatosini tuzatish bo'yicha so'rov bugun, nafaqa orqasidan to'lansin|Сегодня же запрос на исправление данных, пособие выплатить задним числом|Request a data correction today and pay the missed benefit
Mahallada shunga o'xshash xato bo'lganlarni ham ro'yxatga olish|Выявить в махалле всех с такой же ошибкой|Find everyone in the mahalla with the same error
Avval hujjatni o'zingiz to'g'rilang|Сначала сами исправьте документы|Sort out your papers yourself first
Mahalla raisi «ro'yxat uchun» pul so'radi|Председатель махалли просил деньги «за список»|The mahalla chairman wanted money “for the list”
Hamidulla aka|Хамидулла-ака|Hamidulla aka
qurilishchi, ishsiz|строитель, без работы|builder, unemployed
Meni «temir daftar»ga kiritish uchun rais 500 ming so'radi. Bermaganlar ro'yxatga tushmaydi, berganlar esa uyida mashinasi bo'lsa ham kiradi.|Чтобы внести меня в «железную тетрадь», председатель попросил 500 тысяч. Кто не дал — в список не попал, а кто дал — в нём, даже с машиной во дворе.|The chairman asked for 500,000 soums to put me in the “iron notebook”. Those who don't pay aren't listed; those who do are, even with a car in the yard.
Ro'yxatni ochiq qayta tekshiruv, raisga nisbatan prokuraturaga material|Открыто перепроверить список, материал на председателя — в прокуратуру|Recheck the list in public and send the case to the prosecutor
Raisni chaqirib ogohlantiraman|Вызову председателя и предупрежу|Call in the chairman and warn him
Isbot qani? Gap bilan ish bo'lmaydi|А доказательства? На словах дела не решают|Where's the proof? Talk isn't enough
Suvoqova yo'lni kovlab tashlab ketdi|Водоканал раскопал дорогу и уехал|The water utility dug up the road and left
Rustam aka|Рустам-ака|Rustam aka
taksi haydovchisi|таксист|taxi driver
Uch oy oldin quvur almashtirishdi, yangi asfaltni kovlab, chuqurni ko'mmasdan ketishdi. Ikki mashinaning g'ildiragi sindi.|Три месяца назад меняли трубу, раскопали новый асфальт и уехали, не засыпав яму. У двух машин сломались колёса.|Three months ago they replaced a pipe, dug up the new asphalt and left the hole open. Two cars have broken a wheel in it.
Suvoqovaga 10 kunlik muddat, asfaltni o'z hisobidan tiklasin; kelishmasdan kovlash taqiqlansin|Водоканалу 10 дней: восстановить асфальт за свой счёт; без согласования не копать|Give the utility 10 days to restore the asphalt at its own cost; no digging without approval
O'zimiz tiklaymiz, keyin undiramiz (0,05 mlrd)|Восстановим сами, потом взыщем (0,05 млрд)|Repair it ourselves and recover the cost (0.05 bn)
Pensiya kuni bankomatlar ishlamaydi|В день пенсии не работают банкоматы|Cash machines are down on pension day
Karim ota|Карим-ата|Karim ota
Uch bankomatdan ikkitasi ishlamaydi, bittasida pul yo'q. Ertalabdan navbatda turibman. Kassada «limit tugadi» deyishdi.|Из трёх банкоматов два не работают, в третьем нет денег. Стою с утра. В кассе говорят: «лимит кончился».|Two of the three cash machines are broken and the third is empty. I've been standing here since morning. The cashier says “the limit has run out”.
Bank filiali bilan: pensiya kunlari mobil kassa va qo'shimcha naqd pul limiti|С филиалом банка: в дни пенсии мобильная касса и больше наличных|Agree with the bank: a mobile cash desk and more cash on pension days
Keksalarga pensiyani uyiga yetkazish xizmati haqida tushuntirish|Рассказать пожилым о доставке пенсии на дом|Tell older people about home delivery of pensions
Bank garovdagi uyni olib qo'ymoqchi|Банк хочет забрать заложенный дом|The bank wants to take a mortgaged home
kichik tadbirkor|мелкий предприниматель|small business owner
Biznes uchun kredit olgandim, pandemiyadan keyin savdo tushdi. Bank endi uyimni auksionga qo'ymoqchi. Bolalarim qayerda yashaydi?|Я брал кредит на бизнес, после пандемии торговля упала. Теперь банк хочет продать мой дом с аукциона. Где будут жить мои дети?|I took a loan for my business, and sales fell after the pandemic. Now the bank wants to auction my home. Where will my children live?
Bank bilan to'lov jadvalini qayta tuzish bo'yicha uchrashuv, tadbirkorlik sub'ektlarini qo'llab-quvvatlash jamg'armasiga ariza|Встреча с банком о новом графике платежей, заявка в фонд поддержки предпринимательства|Meet the bank about a new payment schedule and apply to the business support fund
Bankka qo'ng'iroq qilib, «tegmanglar» deyman|Позвоню в банк и скажу: «не трогайте»|Ring the bank and say “leave them alone”
Kredit — shaxsiy masala|Кредит — личное дело|A loan is a private matter
Kechqurun avtobus yo'q: ishchilar piyoda|Вечером нет автобуса: рабочие идут пешком|No evening bus: workers walk home
Shavkat|Шавкат|Shavkat
tikuvchilik fabrikasi ishchisi|работник швейной фабрики|garment factory worker
Smena soat 20:00 da tugaydi, oxirgi avtobus 19:00 da ketadi. Qizlar qorong'ida 4 kilometr piyoda yuradi.|Смена кончается в 20:00, а последний автобус уходит в 19:00. Девушки идут в темноте 4 километра пешком.|The shift ends at 8 p.m., but the last bus leaves at 7. The girls walk 4 kilometres in the dark.
Kechki qatnov: fabrika bilan teng ulushda xizmat avtobusi (0,03 mlrd)|Вечерний рейс: служебный автобус пополам с фабрикой (0,03 млрд)|An evening service: a works bus, half paid by the factory (0.03 bn)
Avtobus yo'nalishiga kechki reys qo'shilsin|Добавить на маршрут вечерний рейс|Add a late bus to the route
Qorni faqat markazda tozalashadi|Снег убирают только в центре|Snow is cleared only in the centre
Markazga traktor chiqadi, bizning ko'chaga hech kim kelmaydi. Tez yordam mashinasi kecha ko'chamizga kirolmadi.|В центр трактор выезжает, а на нашу улицу никто не едет. Вчера скорая не смогла к нам проехать.|The tractor clears the centre but nobody comes to our street. Yesterday the ambulance couldn't get through.
Har mahallaga qor tozalash navbatchiligi va kichik texnika (0,06 mlrd)|Дежурство по уборке снега и малая техника для каждой махалли (0,06 млрд)|A snow rota and small machines for every mahalla (0.06 bn)
Hashar: har xonadon o'z ko'chasi oldini tozalasin|Хашар: каждый двор чистит перед своим домом|A hashar: every household clears its own stretch
Qo'shni tomorqa yerini egallab oldi|Сосед занял чужой огород|A neighbour has taken someone's land
Lobar opa|Лобар-опа|Lobar opa
beva ayol|вдова|widow
Erim vafot etgach, qo'shni devorni ikki metr bizning tomonga surdi. Kadastr «sudga boring» deydi, sudga pulim yo'q.|После смерти мужа сосед сдвинул стену на два метра в нашу сторону. Кадастр говорит: «идите в суд», а на суд у меня нет денег.|After my husband died, the neighbour moved the wall two metres onto our side. The land registry says “go to court”, but I have no money for that.
Kadastr va yer tuzish xizmati joyida o'lchasin, bepul yuridik yordam|Кадастр измерит на месте, бесплатная юридическая помощь|Have the land registry measure it on site, and give free legal help
Tibbiy ma'lumotnoma uchun «tezlashtirish» puli|Деньги за «ускорение» медсправки|Money to “speed up” a medical certificate
Sanjar|Санжар|Sanjar
ishga kirmoqchi|устраивается на работу|starting a new job
Ishga kirish uchun ma'lumotnoma kerak. Navbat uch hafta, «tezroq kerak bo'lsa, 300 ming» deyishdi. Ish joyim kutib turmaydi.|Для работы нужна справка. Очередь три недели, а мне сказали: «надо быстрее — 300 тысяч». Место ждать не будет.|I need a certificate for my new job. The wait is three weeks, but they said “300,000 if you want it faster”. The job won't wait.
Elektron navbat va ma'lumotnomani my.gov.uz orqali olish tartibi, pul so'raganlarga tekshiruv|Электронная очередь, справки через my.gov.uz, проверка тех, кто просил деньги|An electronic queue, certificates through my.gov.uz, and an investigation of those who asked for money
Bosh shifokorga og'zaki tanbeh|Устное замечание главврачу|A verbal warning to the chief doctor
Yozda suv faqat tunda keladi|Летом вода идёт только ночью|In summer the water comes only at night
Gavhar opa|Гавхар-опа|Gavhar opa
4-qavat, ko'p qavatli uy|4-й этаж многоэтажного дома|4th floor of a block of flats
Suv kechasi soat 2 da keladi, 4-qavatga chiqmaydi. Chelak bilan pastdan tashiymiz. Bu issiqda keksalar nima qiladi?|Вода приходит в 2 часа ночи и до 4-го этажа не поднимается. Носим вёдрами снизу. Что делать пожилым в такую жару?|The water comes at 2 a.m. and never reaches the 4th floor. We carry it up in buckets. How are old people supposed to manage in this heat?
Uy uchun nasos stansiyasi va suv grafigi e'loni (0,05 mlrd)|Насосная станция для дома и открытый график воды (0,05 млрд)|A pump for the building and a published water schedule (0.05 bn)
Suv tashuvchi mashina navbatchiligi|Дежурство водовоза|A water truck on duty
Yangi bozor: mashinalar yo'lni to'sdi|Новый рынок: машины перегородили дорогу|The new market: cars block the road
Doniyor|Дониёр|Doniyor
tez yordam haydovchisi|водитель скорой|ambulance driver
Bozor oldida mashinalar ikki qator turadi. Kecha bemorni olib ketayotib 15 daqiqa qolib ketdim.|У рынка машины стоят в два ряда. Вчера я вёз больного и застрял на 15 минут.|Cars are parked two deep outside the market. Yesterday I was stuck for 15 minutes with a patient on board.
Bozor oldida to'xtash taqiqi, evakuator va bozor avtoturargohini kengaytirish (0,2 mlrd)|Запрет стоянки у рынка, эвакуатор и расширение парковки (0,2 млрд)|No parking outside, a tow truck and a bigger car park (0.2 bn)
YHXB xodimlari navbatchiligi|Дежурство инспекторов ДПС|Traffic officers on duty
Yangi bozorda rasta ijarasi ikki baravar oshdi|На новом рынке аренда прилавков выросла вдвое|Stall rents have doubled at the new market
Qobil aka|Кобил-ака|Qobil aka
fermer, sotuvchi|фермер, торгует на рынке|farmer and trader
Rasta ijarasi 400 mingdan 800 mingga chiqdi. Bozor egasi «shartnomada yo'q» deydi. Fermer endi yana yo'l chetida sotadi.|Аренда прилавка поднялась с 400 до 800 тысяч. Владелец рынка говорит: «в договоре этого нет». Фермеры опять торгуют у дороги.|Stall rent has gone from 400,000 to 800,000 soums. The owner says “it's not in the contract”. Farmers are selling by the roadside again.
Shartnomani tekshirish: ijara narxi kelishuvdan oshmasin, fermerlarga imtiyozli rastalar|Проверить договор: аренда не выше согласованной, льготные прилавки для фермеров|Check the contract: rents no higher than agreed, and cheaper stalls for farmers
Bozor xususiy, narx bozorniki|Рынок частный, цену решает он|It's a private market: it sets its own price
Shifoxonada «pullik navbat»|«Платная очередь» в больнице|A “paid queue” at the hospital
Feruza opa|Феруза-опа|Feruza opa
bemorning qizi|дочь пациентки|a patient's daughter
Onamni operatsiyaga ikki oyga yozishdi. Hamshira «tezroq kerak bo'lsa, shifokor bilan gaplashing» dedi. Bepul paket qayerda?|Маме назначили операцию через два месяца. Медсестра сказала: «надо быстрее — поговорите с врачом». А где же бесплатный пакет?|They put my mother down for surgery in two months. The nurse said “if you want it sooner, talk to the doctor”. What happened to the free package?
Navbatni elektron va ochiq qilish, pul so'ragan holat bo'yicha tekshiruv|Сделать очередь электронной и открытой, проверить случай с деньгами|Make the queue electronic and public, and investigate the request for money
Bosh vrachga tanbeh|Замечание главврачу|A warning to the chief doctor
Bemorlarning qarindoshlari koridorda tunayapti|Родственники больных ночуют в коридоре|Patients' relatives sleep in the corridor
Abror|Аброр|Abror
qo'shni tumandan|из соседнего района|from the next district
Otam reanimatsiyada. Mehmonxona yo'q, uyim 50 kilometr. Uch kundan beri koridorda stulda uxlayapman.|Отец в реанимации. Гостиницы нет, до дома 50 километров. Третьи сутки сплю в коридоре на стуле.|My father is in intensive care. There's no hotel, and home is 50 kilometres away. I've slept on a chair in the corridor for three nights.
Shifoxona yonida arzon «qarindoshlar uyi»: tadbirkor bilan DXSH asosida|Недорогой «дом для родственников» рядом с больницей: ГЧП с предпринимателем|A low-cost guest house for relatives next to the hospital: a partnership with a business
Xayriya tashkilotlari bilan vaqtinchalik joy|Временные места вместе с благотворителями|Temporary beds with the help of charities

// nazorat 2
Transformator: 48 soat o'tdi|Трансформатор: 48 часов прошли|The transformer: 48 hours are up
Yangi transformator qo'yildi, svet barqaror. Rahmat, hokim.|Поставили новый трансформатор, свет стабильный. Спасибо, хоким.|A new transformer is in and the power is steady. Thank you, governor.
Boshqa eskirgan transformatorlar ro'yxatini so'rayman|Запросить список других изношенных трансформаторов|Ask for a list of other worn-out transformers
Hech kim kelmadi. Odamlar uchinchi kun chiroqsiz.|Никто не приехал. Люди третий день без света.|Nobody came. People have been without power for three days.
Elektr tarmoqlari rahbari ustidan viloyatga taqdimnoma, zaxira transformator bizdan (0,15 mlrd)|Представление в область на руководителя электросетей, запасной трансформатор от нас (0,15 млрд)|Report the head of the power company to the region; we supply the spare transformer (0.15 bn)
Yana kutamiz|Подождём ещё|Wait a little longer
Qurilish changi: tekshiruv|Пыль от стройки: проверка|Construction dust: a check
Endi har kuni suv sepishadi, mashinalar yopiq. Nafas olsa bo'ladi.|Теперь каждый день поливают, машины укрыты. Можно дышать.|Now they water the road every day and cover the trucks. We can breathe.
Yaxshi. Nazoratni davom ettirish|Хорошо. Продолжать контроль|Good. Keep checking
O'zgarish yo'q, chang o'sha-o'sha.|Ничего не изменилось, пыль всё та же.|Nothing has changed. The dust is just the same.
Pudratchiga jarima va ishni to'xtatish|Штраф подрядчику и остановка работ|Fine the contractor and stop the work
Kechiraman: bir hafta ichida suv sepish va yopiq mashinalar|Прощу: за неделю наладить полив и укрыть машины|Let it go: a week to water the road and cover the trucks
Bozor: muzlatgichli rasta|Базар: холодильные прилавки|The bazaar: chilled counters
Muzlatgichli rastalar o'rnatildi, go'sht endi talabga javob beradi.|Холодильные прилавки поставили, теперь мясо хранят как положено.|The chilled counters are in, and the meat is now kept properly.
Boshqa bozorlarda ham tekshiruv|Проверить и другие базары|Check the other bazaars too
Bozor ma'muriyati hech narsa qilmadi.|Администрация базара ничего не сделала.|The bazaar management has done nothing.
Bozor ma'muriyatiga jarima, rastalar uning hisobidan|Штраф администрации базара, прилавки за её счёт|Fine the management and install the counters at its expense
Bozor ma'muriyati|Администрация базара|The bazaar management
Kechiraman: bir oy, keyin rastalar yopiladi|Прощу: ещё месяц, потом ряды закроют|Let it go: one more month, then the stalls close
Lift: muddat tugadi|Лифт: срок истёк|The lift: time's up
Lift ishga tushdi! Ikki yildan keyin birinchi marta pastga tushib, bozorga bordim.|Лифт заработал! Впервые за два года я спустилась и сходила на базар.|The lift works! For the first time in two years I went down and walked to the bazaar.
Xursandman. Boshqa uylarni ham tekshiramiz|Это радует. Проверим и другие дома|Glad to hear it. We'll check other buildings too
Boshqaruv kompaniyasi «ehtiyot qism yo'q» deb qutuldi.|Управляющая компания отговорилась: «нет запчастей».|The management company made an excuse: “no spare parts”.
Shartnomani bekor qilish va yangi kompaniya tanlovi, lift dasturga|Расторгнуть договор, выбрать новую компанию, лифт — в программу|End the contract, choose a new company and add the lift to the programme
Yana bir oy|Ещё месяц|Another month
Gaz quvuri: muddat tugadi|Газовая труба: срок истёк|The gas pipe: time's up
Quvur almashtirildi, endi kechqurun ham gaz bor. Uy issiq.|Трубу заменили, теперь газ есть и вечером. В доме тепло.|They replaced the pipe, and now there's gas in the evenings too. The house is warm.
Boshqa ko'chalarni ham tekshiramiz|Проверим и другие улицы|We'll check the other streets too
Quvur hali ham o'sha. Pudratchi «material kelmadi» deydi.|Труба всё та же. Подрядчик говорит: «материал не пришёл».|It's still the old pipe. The contractor says “the materials haven't come”.
Pudratchiga jarima, boshqa pudratchi bilan ish|Штраф подрядчику, работу отдать другому|Fine the contractor and give the job to another
Kutamiz|Подождём|Wait
UZI apparati: tekshiruv|Аппарат УЗИ: проверка|The ultrasound: a check
Apparat ishlayapti, navbat ham qisqardi. Viloyatga borish shart emas.|Аппарат работает, и очередь стала меньше. В областной центр ездить не надо.|The machine works and the queue is shorter. There's no need to go to the regional capital.
Yaxshi. Boshqa jihozlar ro'yxatini ham so'rayman|Хорошо. Запросить и список другого оборудования|Good. Ask for a list of the other equipment too
Apparat hali ham buzuq. Bosh shifokor «vazirlikdan javob yo'q» deydi.|Аппарат всё ещё сломан. Главврач говорит: «из министерства нет ответа».|The machine is still broken. The chief doctor says “no reply from the ministry”.
Tuman hisobidan zudlik bilan ta'mir (0,05 mlrd), bosh shifokorga hayfsan|Срочный ремонт за счёт района (0,05 млрд), главврачу выговор|An urgent repair at the district's expense (0.05 bn), and a reprimand for the chief doctor
Kovlangan yo'l: muddat tugadi|Раскопанная дорога: срок истёк|The dug-up road: time's up
Suvoqova asfaltni qayta yotqizdi. Endi teng.|Водоканал заново положил асфальт. Теперь ровно.|The water utility has relaid the asphalt. It's level now.
Boshqa kovlangan joylar ro'yxatini tuzing|Составить список других раскопанных мест|List the other places that were dug up
Chuqur o'sha-o'sha, bugun yana bir mashina tushib ketdi.|Яма всё та же, сегодня в неё попала ещё одна машина.|The hole is still there, and another car dropped into it today.
Suvoqovaga jarima, asfalt bizdan, xarajat undiriladi (0,05 mlrd)|Штраф водоканалу, асфальт кладём мы, расходы взыщем (0,05 млрд)|Fine the utility; we lay the asphalt and recover the cost (0.05 bn)
Suvoqova|Водоканал|The water utility
Asfalt: kafolat bo'yicha ta'mir|Асфальт: ремонт по гарантии|The asphalt: repair under guarantee
Pudratchi yo'lni qayta yotqizdi, bu safar qalin. Ekspertiza ham ko'rdi.|Подрядчик переложил дорогу, на этот раз толстым слоем. Эксперты тоже проверили.|The contractor relaid the road, thicker this time. The experts have checked it too.
Boshqa obyektlarda ham kafolat talab qilinsin|Требовать гарантию и на других объектах|Insist on the guarantee at other sites too
Pudratchi «kafolat muddati tugadi» deb, kelmadi.|Подрядчик сказал, что «срок гарантии вышел», и не приехал.|The contractor said “the guarantee has expired” and didn't come.
Sudga da'vo va pudratchini qora ro'yxatga kiritish|Иск в суд и подрядчика в чёрный список|Take the contractor to court and blacklist it
O'zimiz yamab qo'yamiz|Залатаем сами|Patch it ourselves

// majburiy 2
6 yoshli bola yo'qoldi|Пропал ребёнок 6 лет|A 6-year-old child is missing
Gulnoza|Гульноза|Gulnoza
bolaning onasi|мама ребёнка|the child's mother
O'g'lim tushdan beri yo'q! Kanal tomonga ketgan bo'lishi mumkin. Iltimos, yordam bering!|Сына нет с обеда! Он мог пойти к каналу. Пожалуйста, помогите!|My son has been gone since lunch! He may have gone towards the canal. Please help!
Hamma xizmatlarni jalb qilib, qidiruvni shaxsan boshqaraman|Подниму все службы и сам{f#а;} возглавлю поиски|Call out every service and lead the search in person
Ichki ishlar bo'limiga topshiraman, natijani telefonda kutaman|Поручу отделу внутренних дел и буду ждать звонка|Leave it to the police and wait for a call
Uyda gaz portladi|В доме взорвался газ|A gas explosion in a house
Jasurbek|Жасурбек|Jasurbek
favqulodda vaziyatlar xodimi|сотрудник МЧС|emergency service officer
Ballon portladi, bir xonadon vayron, ikki kishi kasalxonada. Atrofdagi uylarda ham ballonlarni tekshirish kerak.|Взорвался баллон: один дом разрушен, двое в больнице. Нужно проверить баллоны и в соседних домах.|A gas cylinder exploded: one home is destroyed and two people are in hospital. The cylinders in the houses around need checking too.
Oilaga vaqtinchalik uy va yordam, butun ko'chada ballon tekshiruvi (0,1 mlrd)|Семье временное жильё и помощь, проверить баллоны на всей улице (0,1 млрд)|Temporary housing and help for the family, and check every cylinder in the street (0.1 bn)
Faqat jabrlanganlarga yordam (0,03 mlrd)|Только помощь пострадавшим (0,03 млрд)|Help for the victims only (0.03 bn)
Tog'dan sel kelyapti|С гор идёт сель|A mudflow is coming down the mountain
Gidromet ogohlantirdi: ikki soatda sel keladi. Qirg'oqdagi uylarda keksalar va bolalar bor.|Гидромет предупредил: сель придёт через два часа. В домах на берегу старики и дети.|The weather service has warned us: the mudflow will be here in two hours. There are old people and children in the houses on the bank.
Evakuatsiya, maktabda vaqtinchalik joy, texnika qirg'oqda|Эвакуация, временное размещение в школе, техника на берегу|Evacuate, open the school as a shelter, send machines to the bank
Xabar beramiz, odamlar o'zi qaror qilsin|Сообщим, а люди пусть решают сами|Tell people and let them decide for themselves
Jazirama: qariyalar uyi konditsionersiz|Жара: в доме престарелых нет кондиционеров|Heatwave: no air conditioning at the care home
Hulkar opa|Хулкар-опа|Hulkar opa
qariyalar uyi direktori|директор дома престарелых|care home director
Xonalarda 41 daraja, ikki qariyani tez yordam olib ketdi. Konditsionerlar buzuq, generator yo'q.|В комнатах 41 градус, двоих увезла скорая. Кондиционеры сломаны, генератора нет.|It's 41 degrees in the rooms, and an ambulance has taken two residents away. The air conditioners are broken and there's no generator.
Bugunoq konditsioner va generator, shifokor navbatchiligi (0,05 mlrd)|Сегодня же кондиционеры, генератор и дежурный врач (0,05 млрд)|Air conditioners, a generator and a doctor on duty, all today (0.05 bn)
Ertaga ta'mirchi keladi|Мастер придёт завтра|A repairman will come tomorrow

// mahallalar
{0} mahallasida ko'cha chiroqlari yonmaydi|{0}: не горят уличные фонари|{0}: the street lights are out
Baxtiyor aka|Бахтиёр-ака|Baxtiyor aka
Kechasi {0} ko'chalari qop-qorong'i. {1} ta ustundan bittasi yonadi, qizlar kechqurun uyga yolg'iz qaytolmaydi.|Ночью в махалле {0} темно хоть глаз выколи. Из {1} столбов горит один, девушки боятся вечером идти домой одни.|At night the streets of {0} are pitch dark. One lamp in {1} works, and girls can't walk home alone in the evening.
Quyosh panelli chiroqlar (0,04 mlrd)|Фонари на солнечных батареях (0,04 млрд)|Solar street lights (0.04 bn)
Elektr tarmoqlariga ta'mir topshirig'i|Поручить ремонт электросетям|Tell the power company to repair them
Xurshida opa|Хуршида-опа|Xurshida opa
Ravshan|Равшан|Ravshan
Gulbahor opa|Гульбахор-опа|Gulbahor opa
Abdulla aka|Абдулла-ака|Abdulla aka
Nodira opa|Нодира-опа|Nodira opa
Sherzod|Шерзод|Sherzod
Muattar opa|Муаттар-опа|Muattar opa
Odil aka|Одил-ака|Odil aka
Iroda|Ирода|Iroda
Komil aka|Комил-ака|Komil aka
Sabohat opa|Сабохат-опа|Sabohat opa
{0}: eski suv quvurlari|{0}: старые водопроводные трубы|{0}: old water pipes
{0}dagi quvurlar 1970-yillardan qolgan, haftada {1} marta yoriladi. Suvdan zang hidi keladi.|Трубы в махалле {0} стоят с 1970-х годов, их прорывает {1} раз{1#;а;} в неделю. Вода пахнет ржавчиной.|The pipes in {0} date from the 1970s and burst {1} times a week. The water smells of rust.
Quvurlarni bosqichma-bosqich almashtirish (0,12 mlrd)|Менять трубы поэтапно (0,12 млрд)|Replace the pipes step by step (0.12 bn)
Avariya ta'miri bilan cheklanamiz|Ограничимся аварийным ремонтом|Emergency repairs only
{0}da chiqindi olib ketilmayapti|{0}: не вывозят мусор|{0}: rubbish isn't being collected
Chiqindi mashinasi {0} haftadan beri kelmadi. Konteynerlar to'lib, it-mushuk titib yuribdi.|Мусоровоз не приезжает уже {0} недели. Контейнеры переполнены, их растаскивают собаки и кошки.|The rubbish truck hasn't come for {0} weeks. The containers are overflowing and dogs and cats tear at the bags.
Tashuvchi kompaniyaga jarima, grafik ochiq e'lon qilinsin|Штраф перевозчику, график вывоза опубликовать|Fine the collection company and publish the schedule
Qo'shimcha konteynerlar (0,01 mlrd)|Дополнительные контейнеры (0,01 млрд)|Extra containers (0.01 bn)
{0}: tuproq yo'l|{0}: грунтовая дорога|{0}: a dirt road
{0}ning ichki yo'li hali ham tuproq. Yomg'irda loy, yozda chang. {1} xonadon yashaydi.|Дорога внутри махалли {0} всё ещё грунтовая. В дождь грязь, летом пыль. Здесь {1} {1#дом;дома;домов}.|The road inside {0} is still bare earth: mud in the rain, dust in summer. {1} households live here.
Shag'al va keyingi yil asfalt rejasi (0,06 mlrd)|Щебень и асфальт в план на следующий год (0,06 млрд)|Gravel now, asphalt in next year's plan (0.06 bn)
Tashabbusli budjetga taklif qilinsin|Предложить для «Инициативного бюджета»|Propose it for the participatory budget
{0} gazga ulanmagan|{0}: нет газа|{0}: no gas supply
{0}ning yangi ko'chasida {1} xonadon gazsiz. Qishda ko'mir va o'tin bilan isinamiz.|На новой улице махалли {0} без газа {1} {1#дом;дома;домов}. Зимой греемся углём и дровами.|{1} homes in the new street in {0} have no gas. In winter we heat with coal and firewood.
Gaz tarmog'i loyihasini Investitsiya dasturiga kiritaman|Внесу проект газовой сети в Инвестиционную программу|Put the gas network project into the Investment Programme
Ijtimoiy ko'mir ajratamiz (0,02 mlrd)|Выделим социальный уголь (0,02 млрд)|Provide subsidised coal (0.02 bn)
{0} maktabida tom oqadi|{0}: в школе течёт крыша|{0}: the school roof leaks
Yomg'ir yog'sa, {0} ta sinfga chelak qo'yamiz. Bolalar paltoda o'tiradi.|Как дождь — ставим вёдра в {0} {0#классе;классах;классах}. Дети сидят в пальто.|When it rains we put buckets in {0} classrooms. The children sit in their coats.
Tomni ta'mirlash (0,05 mlrd)|Отремонтировать крышу (0,05 млрд)|Repair the roof (0.05 bn)
Kelasi yilgi ta'mir dasturiga|В программу ремонта на следующий год|Next year's repair programme
{0}da oilaviy shifokor punkti yopiq|{0}: закрыт пункт семейного врача|{0}: the family doctor's surgery is closed
Punktdagi shifokor nafaqaga chiqqan, o'rniga hech kim yo'q. Bemorlar {0} km yuradi.|Врач ушёл на пенсию, а на его место никого нет. Больные ходят пешком за {0} {0#километр;километра;километров}.|The doctor retired and nobody has replaced him. Patients walk {0} km.
Yosh shifokorga uy-joy imtiyozi bilan vakansiya (0,02 mlrd)|Вакансия для молодого врача с жильём (0,02 млрд)|Offer a young doctor the post with housing (0.02 bn)
Haftada ikki kun ko'chma shifokor|Выездной врач два дня в неделю|A visiting doctor two days a week
{0}da yoshlar ishsiz|{0}: молодёжь без работы|{0}: young people have no jobs
Mahallamizdan {0} yigit shu yil Rossiyaga ketdi. Bu yerda ish yo'q, bo'lsa ham oyligi kam.|Из нашей махалли в этом году уехали в Россию {0} {0#парень;парня;парней}. Работы здесь нет, а если есть, платят мало.|{0} young men from our mahalla left for Russia this year. There's no work here, and what there is pays little.
Mahallada tikuv sexi uchun bino va kredit yo'li|Здание и кредит под швейный цех в махалле|A building and a loan for a sewing workshop in the mahalla
Kasb-hunar kurslariga yo'llanma|Направления на курсы профессий|Refer them to vocational courses
{0}ga avtobus qatnamaydi|{0}: не ходит автобус|{0}: no bus service
Markazga {0} km piyoda yuramiz yoki taksiga 15 ming beramiz. Talabalar kuniga 30 ming yo'lkira to'laydi.|До центра {0} {0#километр;километра;километров} пешком или 15 тысяч за такси. Студенты тратят на дорогу 30 тысяч в день.|It's {0} km to the centre on foot, or 15,000 soums by taxi. Students spend 30,000 a day on fares.
Yangi yo'nalish uchun tashuvchi tanlovi|Конкурс перевозчиков на новый маршрут|A tender for a new bus route
Ertalab va kechqurun maktab avtobusi (0,02 mlrd)|Школьный автобус утром и вечером (0,02 млрд)|A school bus morning and evening (0.02 bn)
{0}ga ichimlik suvi mashinada keladi|{0}: питьевую воду привозят машиной|{0}: drinking water comes by truck
Bir bochka suv {0} ming so'm. Haftada bir keladi, kelmasa ariq suvini qaynatib ichamiz.|Бочка воды стоит {0} тысяч сумов. Привозят раз в неделю, а не приедут — кипятим воду из арыка.|A barrel of water costs {0},000 soums. It comes once a week. If it doesn't, we boil water from the ditch.
Quduq va suv tozalash qurilmasi (0,15 mlrd)|Скважина и очистная установка (0,15 млрд)|A well and a water treatment unit (0.15 bn)
Suv mashinasi grafigini kafolatlaymiz (0,01 mlrd)|Гарантируем график водовоза (0,01 млрд)|Guarantee the water truck's schedule (0.01 bn)
{0} maktabida oshxona ishlamaydi|{0}: в школе не работает столовая|{0}: the school canteen is closed
Bolalar {0} soat och o'tiradi. Bufetda faqat chips va gazli suv sotiladi.|Дети сидят голодными по {0} часов. В буфете только чипсы и газировка.|The children go hungry for {0} hours. The snack bar sells only crisps and fizzy drinks.
Oshxonani ta'mirlab, issiq ovqat tashkil qilamiz (0,04 mlrd)|Отремонтировать столовую и наладить горячее питание (0,04 млрд)|Repair the canteen and serve hot meals (0.04 bn)
Bufet assortimentini sog'lom ovqatga almashtirish talabi|Потребовать здоровый ассортимент в буфете|Require the snack bar to sell healthy food
{0}da sport maydoni yo'q|{0}: нет спортплощадки|{0}: no sports ground
Bolalar yo'lda to'p tepadi, mashinalar orasida. Bo'sh yer bor, faqat {0} gektar atrofida.|Дети гоняют мяч на дороге, между машинами. Свободное место есть, всего-то {0} {0#гектар;гектара;гектаров}.|The children play football in the road, among the cars. There's a free plot, about {0} hectare{0#;s}.
Mini-futbol maydoni va turniklar (0,05 mlrd)|Мини-футбольное поле и турники (0,05 млрд)|A small football pitch and exercise bars (0.05 bn)
Maktab maydonini kechqurun ochiq qilamiz|Откроем по вечерам школьный двор|Open the school grounds in the evenings
{0}: ariqlar tiqilib qolgan|{0}: арыки забиты|{0}: the ditches are blocked
Ariqlarga axlat tashlashadi, suv tomorqalargacha yetib bormayapti. {0} xonadonning ekini quriyapti.|В арыки бросают мусор, вода не доходит до огородов. Сохнут посевы у {0} {0#двора;дворов;дворов}.|People throw rubbish into the ditches and the water doesn't reach the gardens. The crops of {0} households are drying out.
Hashar va texnika bilan tozalash, jarima tartibini e'lon qilish|Очистить хашаром и техникой, объявить о штрафах|Clear them with a hashar and machines, and announce fines
{0}: yosh oilalar uy kutyapti|{0}: молодые семьи ждут жильё|{0}: young families waiting for homes
Biz {0} yildan beri ijarada. Ipoteka uchun boshlang'ich to'lovni yig'olmayapmiz, ijaraning o'zi oylikning yarmi.|Мы снимаем жильё уже {0} {0#год;года;лет}. На первый взнос по ипотеке накопить не можем: аренда — половина зарплаты.|We've been renting for {0} years. We can't save for a mortgage deposit: the rent takes half our pay.
Yosh oilalar uchun subsidiyali ipoteka dasturi bo'yicha ro'yxat va tushuntirish|Составить список и разъяснить ипотеку с субсидией для молодых семей|Draw up a list and explain the subsidised mortgage for young families
Arzon uy-joy qurilishi uchun yer maydonini auksionga chiqaramiz|Выставим на аукцион участок под недорогое жильё|Auction a plot for affordable housing

// mahallalar: shoshilinch
{0}: transformator yonib ketdi|{0}: сгорел трансформатор|{0}: a transformer has burnt out
Transformator kechasi yonib ketdi, {0} xonadon chiroqsiz. Muzlatgichlar eriyapti, nasoslar ham to'xtagan.|Трансформатор сгорел ночью, без света {0} {0#дом;дома;домов}. Холодильники текут, насосы тоже стоят.|The transformer burnt out in the night and {0} homes have no power. The fridges are defrosting and the pumps have stopped.
Zaxira transformator bugunoq, ishni o'zim kutib turaman (0,04 mlrd)|Запасной трансформатор сегодня же, дождусь на месте (0,04 млрд)|A spare transformer today: I'll wait here until it's done (0.04 bn)
Elektr tarmoqlariga 24 soatlik topshiriq, keyin o'zim tekshiraman|Электросетям 24 часа, потом проверю лично|Give the power company 24 hours, then check in person
{0}: kanalizatsiya toshib ketdi|{0}: вышла из берегов канализация|{0}: the sewers have overflowed
Kanalizatsiya quduqlari toshib, ko'chaga oqyapti. Bolalar maktabga shu suv ustidan o'tyapti. Hid uylarga kirdi.|Канализационные колодцы переполнены, течёт по улице. Дети идут в школу через эту воду. Запах уже в домах.|The sewer manholes have overflowed into the street. Children walk to school through it. The smell has got into the houses.
Assenizatsiya mashinalari va ta'mir brigadasi hozir (0,02 mlrd)|Ассенизаторы и ремонтная бригада прямо сейчас (0,02 млрд)|Tankers and a repair crew right now (0.02 bn)
Suvoqovaga ikki kunlik topshiriq, natijani o'zim nazorat qilaman|Водоканалу два дня, результат проверю лично|Give the water utility two days and check the result in person
{0}: daraxt yiqilib, sim uzildi|{0}: упало дерево, оборван провод|{0}: a fallen tree has brought down a cable
Kuchli shamolda katta terak yiqilib, elektr simini uzdi. Sim yerda yotibdi, atrofda bolalar o'ynaydi.|От сильного ветра упал большой тополь и оборвал электропровод. Провод лежит на земле, а рядом играют дети.|A big poplar came down in the wind and broke a power line. The cable is lying on the ground and children are playing nearby.
Hududni o'rab, elektrchilar va kran shu zahoti (0,01 mlrd)|Оцепить место, электриков и кран немедленно (0,01 млрд)|Seal off the area and get electricians and a crane at once (0.01 bn)
Obodonlashtirish xizmatiga topshiriq, ertaga nazorat|Поручить службе благоустройства, завтра проверить|Tell the public works service and check tomorrow
{0} bog'chasida isitish ishlamayapti|{0}: в детсаду нет отопления|{0}: no heating at the kindergarten
Bog'chada xonalar 12 daraja. {0} bola paltoda o'tiribdi, ikkitasi isitmalab uyga ketdi. Qozonxona pompasi buzilgan.|В группах 12 градусов. {0} {0#ребёнок сидит;ребёнка сидят;детей сидят} в пальто, двое ушли домой с температурой. Сломался насос в котельной.|It's 12 degrees in the rooms. {0} children are sitting in their coats and two have gone home with a fever. The boiler house pump has broken down.
Yangi pompa va vaqtincha elektr isitgichlar, bugun (0,03 mlrd)|Новый насос и временные обогреватели сегодня (0,03 млрд)|A new pump and temporary heaters today (0.03 bn)
Qozonxona xizmatiga topshiriq, ikki kundan keyin o'zim kelaman|Поручить службе котельных, через два дня приеду сам{f#а;}|Tell the boiler service, and come back in two days myself
{0}ga uch kundan beri suv kelmayapti|{0}: третий день нет воды|{0}: no water for three days
Uch kundirki kranlardan suv kelmayapti. Odamlar ariqdan suv tashiyapti, qariyalar chelak ko'tara olmayapti.|Третий день из кранов не идёт вода. Люди носят её из арыка, а старикам вёдра не поднять.|Nothing has come out of the taps for three days. People carry water from the ditch, but the old can't lift the buckets.
Suv tashuvchi mashinalar va nasos ta'miri, kechgacha (0,02 mlrd)|Водовозы и ремонт насоса до вечера (0,02 млрд)|Water trucks and a repaired pump by evening (0.02 bn)
Suvoqovaga topshiriq: 48 soatda tiklansin, nazoratni o'zim qilaman|Водоканалу 48 часов на восстановление, контроль за мной|Give the utility 48 hours to restore it, and check in person
{0}: liftda odamlar qolib ketdi|{0}: люди застряли в лифте|{0}: people are stuck in a lift
To'qqiz qavatli uyda lift o'rtada to'xtab qoldi, ichida ona va ikki bola. Boshqaruv kompaniyasi telefonni ko'tarmayapti.|В девятиэтажке лифт встал между этажами, внутри мама и двое детей. Управляющая компания не берёт трубку.|The lift in a nine-storey block has stopped between floors with a mother and two children inside. The management company isn't answering the phone.
Favqulodda xizmat va boshqaruv kompaniyasi rahbari shu yerga|Аварийную службу и главу управляющей компании сюда|Get the rescue service and the head of the company here
Odamlarni chiqargach, kompaniyaga liftlarni tekshirish topshirig'i|Вызволить людей, потом обязать компанию проверить лифты|Free the people, then make the company check its lifts
{0} maktabida ovqatdan zaharlanish|{0}: отравление в школе|{0}: food poisoning at the school
Tushlikdan keyin {0} o'quvchida qorin og'rig'i, uchtasini tez yordam olib ketdi. Ota-onalar maktab oldiga yig'ilgan.|После обеда у {0} учеников болит живот, троих увезла скорая. Родители собрались у школы.|After lunch {0} pupils have stomach pains, and an ambulance has taken three away. Parents have gathered outside the school.
Sanitariya xizmati, ovqat yetkazuvchi bilan shartnoma to'xtatiladi|Вызвать санслужбу, договор с поставщиком питания приостановить|Call the sanitary service and suspend the food supplier's contract
Yetkazuvchiga tekshiruv topshirig'i, natijani o'zim ko'raman|Назначить проверку поставщика, результат посмотрю лично|Order an inspection of the supplier and look at the result in person
{0}: yo'l o'pirilib ketdi|{0}: провалилась дорога|{0}: the road has caved in
Yo'l o'rtasida ikki metrlik o'pirilish. Ostida eski quvur yorilgan bo'lsa kerak. Bir mashina g'ildiragi bilan tushib ketdi.|Посреди дороги двухметровый провал. Внизу, видно, лопнула старая труба. Одна машина уже влетела туда колесом.|There's a two-metre hole in the middle of the road. An old pipe must have burst underneath. One car has already put a wheel in it.
To'siq, belgilar va tungi ta'mir (0,03 mlrd)|Ограждение, знаки и ночной ремонт (0,03 млрд)|Barriers, signs and a night repair (0.03 bn)
Yo'l xizmatiga uch kunlik topshiriq, keyin nazorat|Дорожной службе три дня, потом проверка|Give the road service three days, then check
{0}da gaz hidi|{0}: запах газа|{0}: a smell of gas
Ko'cha bo'ylab gaz hidi. Avariya xizmati bir soatdan beri kelmadi, odamlar uylaridan chiqib turibdi.|По всей улице пахнет газом. Аварийная служба не едет уже час, люди вышли из домов.|The whole street smells of gas. The emergency crew hasn't come for an hour and people are standing outside.
Gaz ta'minoti rahbarini chaqiraman, uchastka berkitiladi va tekshiriladi|Вызвать руководителя газовой службы, участок перекрыть и проверить|Call in the head of the gas company; shut off the section and test it
Avariya xizmatiga topshiriq va butun ko'chada quvurlar tekshiruvi, nazorat menda|Поручить аварийной службе проверить трубы по всей улице, контроль за мной|Tell the emergency crew to test every pipe in the street, and check in person
{0}: qopqog'i yo'q quduq|{0}: колодец без крышки|{0}: a manhole with no cover
Maktab yo'lida kanalizatsiya qudug'ining qopqog'ini o'g'irlab ketishgan. Kechqurun bola tushib ketishiga oz qoldi.|По дороге в школу украли крышку канализационного колодца. Вечером туда чуть не упал ребёнок.|Someone has stolen a manhole cover on the way to school. A child nearly fell in last night.
Hoziroq qopqoq va to'siq qo'yilsin (0,005 mlrd)|Крышку и ограждение поставить немедленно (0,005 млрд)|Put on a cover and a barrier at once (0.005 bn)
Barcha quduqlarni tekshirish topshirig'i, bir oydan keyin nazorat|Поручить проверить все колодцы, через месяц контроль|Have every manhole checked, and come back in a month

// mahalla nomlari
Navbahor|Навбахор|Navbahor
Sho'rko'l|Шуркуль|Shorkol
Oqsoy|Аксай|Oqsoy
Bog'ishamol|Багишамал|Bogishamol
Yangiobod|Янгиабад|Yangiobod
Do'stlik|Дустлик|Dostlik
Guliston|Гулистан|Guliston
Mustaqillik|Мустакиллик|Mustaqillik
Ko'kterak|Куктерак|Kokterak
Bunyodkor|Бунёдкор|Bunyodkor
Tinchlik|Тинчлик|Tinchlik
Paxtakor|Пахтакор|Paxtakor
Yangihayot|Янгихаёт|Yangihayot
Chinor|Чинор|Chinor
Olmazor|Алмазар|Olmazor
Qorasuv|Карасу|Qorasuv
`;
