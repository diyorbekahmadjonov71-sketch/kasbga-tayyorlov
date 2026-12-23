// Vazir o'yini interfeysi uch tilda: har qatorda «o'zbekcha|ruscha|inglizcha». O'zbekchasi koddagi matn bilan aynan bir xil bo'lishi kerak.
// {0}, {1} — qiymat o'rni; {0#месяц;месяца;месяцев} — songa mos shakl. Hikoya matnlari bu yerda emas, vstory/til/*.txt da.
export default `
{0}, {1}|{0} {1}|{0} {1}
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

Vazir: 5 yil|Министр: 5 лет|Minister: 5 years
Vazirlik yuklanmoqda…|Министерство загружается…|The ministry is loading…
3D bino va besh yillik budjet tayyorlanmoqda.|Готовим 3D-здание и бюджет на пять лет.|Preparing the 3D building and a five-year budget.
Iqtisodiyot va moliya vazirligi binosining 3D ko'rinishi|3D-вид здания Министерства экономики и финансов|3D view of the Ministry of Economy and Finance
Iqtisodiyot ko'rsatkichlari|Показатели экономики|Economic indicators
Iqtisodiyot va moliya vaziri|Министр экономики и финансов|Minister of Economy and Finance
Davom etish|Продолжить|Continue
Keyingisi|Дальше|Next
Oy yakuni|Итоги месяца|End of the month
O'tkazib yuborish|Пропустить|Skip
Tarix|История|History
Iqtisodiyot|Экономика|Economy
Daftar|Блокнот|Notebook
Chiqish|Выход|Exit
Yopish|Закрыть|Close
KARYERA REJIMI · 5 YIL · 60 OY|КАРЬЕРА · 5 ЛЕТ · 60 МЕСЯЦЕВ|CAREER MODE · 5 YEARS · 60 MONTHS
Siz O'zbekistonning Iqtisodiyot va moliya vazirisiz. Ish joyingiz — vazirlik binosi: departamentlar, g'aznachilik, kollegiya zali. Har oy budjet tushadi va chiqadi: maosh, pensiya, dori, qarz foizi. Eng katta muammo — budjetni yil oxirigacha yetkazish.|Вы министр экономики и финансов Узбекистана. Место работы — здание министерства: департаменты, Казначейство, зал коллегии. Каждый месяц деньги бюджета приходят и уходят: зарплаты, пенсии, лекарства, проценты по долгу. Самое трудное — дотянуть бюджет до конца года.|You are Uzbekistan's Minister of Economy and Finance. You work in the ministry building: the departments, the Treasury, the board room. Every month the budget's money comes in and goes out: salaries, pensions, medicines, debt interest. The hardest part is making it last until the end of the year.
Real raqamlar|Реальные цифры|Real figures
2027-yil budjeti loyihasi: daromad 416, xarajat 464,7 trln so'm, qarz limiti 85 trln|Проект бюджета 2027 года: доходы 416, расходы 464,7 трлн сумов, лимит долга 85 трлн|The draft 2027 budget: revenue 416, spending 464.7 trillion soums, debt limit 85 trillion
Budjet tsikli|Бюджетный цикл|The budget cycle
Fiskal strategiya, vazirliklar so'rovlari, 15-oktyabr, Oliy Majlis, yil oxiri ko'chkisi|Фискальная стратегия, заявки министерств, 15 октября, Олий Мажлис, лавина конца года|Fiscal strategy, ministries' requests, 15 October, the Oliy Majlis, the year-end avalanche
Qarz va bozor|Долг и рынок|Debt and the market
Evrobond, ichki auksion, reyting agentligi, XVF|Евробонды, внутренние аукционы, рейтинговое агентство, МВФ|Eurobonds, domestic auctions, the rating agency, the IMF
Vijdon sinovi|Испытание совести|A test of conscience
Pudratchining konverti, xususiylashtirishdagi «minnatdorchilik»|Конверт подрядчика, «благодарность» за приватизацию|The contractor's envelope, a “thank-you” for a privatisation
G'azna|Казна|Treasury
Pul tugasa — kassa uzilishi, maosh kechikadi|Кончатся деньги — будет кассовый разрыв и задержка зарплат|If the money runs out, payments stop and salaries are late
Oila|Семья|Family
Siz ketmaguningizcha xodimlar ham ketmaydi; uyda esa kutishadi|Пока вы не уйдёте, не уйдут и сотрудники, а дома вас ждут|Your staff don't leave until you do, and at home they are waiting
Vazirni tanlang:|Выберите министра:|Choose your minister:
Erkak|Мужчина|Man
Ayol|Женщина|Woman
Davom ettirish ({0})|Продолжить ({0})|Continue ({0})
Yangi o'yin|Новая игра|New game

Rahbariyat ishonchi|Доверие руководства|Leadership's trust
Rahbar.|Руков.|Leaders
Aholi ishonchi|Доверие населения|Public trust
Aholi|Люди|People
Halollik|Честность|Integrity
Halol|Честн.|Integr.
Bosim|Стресс|Stress
trln|трлн|trn
{0} trln|{0} трлн|{0} trn
{0} mln|{0} млн|{0} m
{0} · {1}-yil · Taqchillik {2}% · {3}|{0} · {1}-й год · Дефицит {2}% · {3}|{0} · Year {1} · Deficit {2}% · {3}

G'AZNA QOLDIG'I, TRLN SO'M|ОСТАТОК КАЗНЫ, ТРЛН СУМОВ|TREASURY BALANCE, TRN SOUMS
Qarz / YaIM|Долг / ВВП|Debt / GDP
Iqtisodiyot va moliya: g'azna|Экономика и финансы: казна|Economy and finance: treasury
G'azna qoldig'i|Остаток казны|Treasury balance
Taqchillik, yil prognozi|Дефицит, прогноз на год|Deficit, full-year forecast
{0}% YaIM|{0}% ВВП|{0}% of GDP
Davlat qarzi|Государственный долг|Public debt
Qarz, jami|Долг, всего|Debt, total
Reyting|Рейтинг|Rating
Inflyatsiya|Инфляция|Inflation
Iqtisodiy o'sish|Рост экономики|Economic growth
Qarz limiti, {0}|Лимит долга, {0}|Debt limit, {0}
Ishlatildi / limit|Использовано / лимит|Used / limit
Oylik tushum va xarajat, trln|Доходы и расходы по месяцам, трлн|Monthly revenue and spending, trn
Tushum|Поступления|Revenue
Xarajat|Расходы|Spending
Daromad|Доходы|Revenue
YaIM|ВВП|GDP
Qarz limiti|Лимит долга|Debt limit
Ko'k — tushum, sariq — xarajat (foizlar bilan). Dekabrda xarajat sakraydi.|Синий — поступления, жёлтый — расходы (с процентами). В декабре расходы подскакивают.|Blue is revenue, yellow is spending (with interest). Spending jumps in December.
Yil boshidan|С начала года|Year to date
Daromad: reja / amalda|Доходы: план / факт|Revenue: plan / actual
Xarajat (foizsiz): reja / amalda|Расходы (без процентов): план / факт|Spending (without interest): plan / actual
Qarz foizlari|Проценты по долгу|Debt interest
Yangi qarz|Новые займы|New borrowing
Doimiy majburiyatlar (oyiga)|Постоянные обязательства (в месяц)|Standing commitments (per month)
Guruhlar ishonchi|Доверие групп|Trust by group
2027-yil budjeti (rasmiy loyiha)|Бюджет 2027 года (официальный проект)|2027 budget (official draft)
Boshlang'ich raqamlar Iqtisodiyot va moliya vazirligining 2027-yil budjeti loyihasi va budjetnomasiga tayanadi. Keyingi oylar o'yindagi qarorlarga qarab hisoblanadi.|Начальные цифры взяты из проекта бюджета 2027 года и бюджетного послания Министерства экономики и финансов. Следующие месяцы рассчитываются по вашим решениям в игре.|The opening figures come from the Ministry of Economy and Finance's draft 2027 budget and budget statement. The following months are calculated from your decisions in the game.
Budjet xodimlari|Бюджетники|Public-sector staff
Tadbirkorlar|Предприниматели|Business
Hududlar|Регионы|Regions
Xalqaro hamkorlar|Международные партнёры|International partners
Oilalar, pensionerlar|Семьи, пенсионеры|Families, pensioners
O'qituvchi, shifokor, tarbiyachi|Учителя, врачи, воспитатели|Teachers, doctors, kindergarten staff
Soliq to'lovchilar, eksportchilar|Налогоплательщики, экспортёры|Taxpayers, exporters
Viloyat va tuman hokimlari|Областные и районные хокимы|Regional and district heads
XVF, Jahon banki, investorlar|МВФ, Всемирный банк, инвесторы|The IMF, the World Bank, investors

trln/oy|трлн/мес.|trn/month
{0} trln qarz|{0} трлн в долг|{0} trn borrowed
pp|п. п.|pp
{0} oy|{0} {0#месяц;месяца;месяцев}|{0} {0#month;months}
inflyatsiya +{0} pp|инфляция +{0} п. п.|inflation +{0} pp
joriy etildi|введена|introduced
uyga qaytdi|вернулся домой|is back home
{0} mln/oy|{0} млн/мес.|{0} m/month
{0} mln/semestr|{0} млн/семестр|{0} m/semester
yo'q|нет|no
{0} mln, 3 yil|{0} млн, 3 года|{0} m, 3 years
Xususiylashtirish|Приватизация|Privatisation
Reyting bahosi|Оценка рейтинга|Rating score
O'sish|Рост|Growth
Tejash rejimi|Режим экономии|Saving mode
Tarif|Тариф|Tariff
Islohot|Реформа|Reform
Budjet loyihasi|Проект бюджета|Draft budget
Ijro intizomi|Исполнение поручений|Getting things done
Hamyon|Кошелёк|Wallet
Sog'liq|Здоровье|Health
Bekzod|Бекзод|Bekzod
Semestr to'lovi|Плата за семестр|Semester fee
Bekzodga oylik|Бекзоду в месяц|Bekzod's allowance
Sevara chet elda|Севара за границей|Sevara abroad
Sevara maktabi|Школа Севары|Sevara's school
Jasur maktabi|Школа Жасура|Jasur's school
Mohinur maktabi|Школа Мохинур|Mohinur's school
Ijara daromadi|Доход от аренды|Rent income
Uy xarajati|Расходы на дом|Cost of the house
Bank krediti|Кредит в банке|Bank loan
Kelasi yil budjeti|Бюджет следующего года|Next year's budget
xarajat|расходы|spending
daromad|доходы|revenue
Manba: {0}|Источник: {0}|Source: {0}
Vaqt cheklangan|Время ограничено|Time is limited
{0} s|{0} с|{0} s
Qaroringiz?|Ваше решение?|Your decision?
Siz|Вы|You
Vaqt tugadi · qaror sizsiz qabul qilindi|Время вышло · решение приняли без вас|Time is up · the decision was made without you
Video qo'ng'iroq|Видеозвонок|Video call
Videoselektor|Видеоселектор|Video conference
Boston, AQSh|Бостон, США|Boston, USA
London|Лондон|London
AQSh, talaba|студент в США|student in the USA
London, talaba|студентка в Лондоне|student in London
JONLI|ЭФИР|LIVE
IJRO UCHUN|К ИСПОЛНЕНИЮ|FOR ACTION
Mahalliy rahbarlar va aholi vakillari vazirni kutib oldi.|Министра встретили местные руководители и представители жителей.|Local leaders and residents have come to meet the minister.
Vazirni kutib olishdi.|Министра встретили.|The minister is met.
Toshkent — {0}. Vazir yordamchilari bilan samolyotda: {1}ga ish safari.|Ташкент — {0}. Министр с помощниками в самолёте. Рабочая поездка: {1}.|Tashkent to {0}. The minister and aides are on the plane. Working trip: {1}.
{0} aeroporti. Samolyot qo'nmoqda.|{0}, аэропорт. Самолёт идёт на посадку.|{0} airport. The plane is landing.
{0} xalqaro aeroporti. Samolyot perronga keldi, trap eshikka yaqinlashmoqda.|{0}, международный аэропорт. Самолёт на перроне, к двери подъезжает трап.|{0} international airport. The plane has parked and the stairs are coming up to the door.
Vazir yordamchilari bilan trapdan tushmoqda. Pastda kortej kutib turibdi.|Министр с помощниками спускается по трапу. Внизу ждёт кортеж.|The minister and aides come down the stairs. The motorcade is waiting below.
{0}. Vazir yordamchilari bilan muammo joyiga keldi.|{0}. Министр с помощниками приехал на место.|{0}. The minister and aides have reached the site.
Ish tugadi. Vazir {0}dan Toshkentga qaytmoqda.|Работа закончена. {0} — Ташкент: министр возвращается.|The work is done. {0} to Tashkent: the minister is flying back.
Yordamchingiz yo'lak bo'ylab vazir kabinetiga boshlab bormoqda.|Помощница ведёт вас по коридору в кабинет министра.|Your assistant leads you along the corridor to the minister's office.

«Iqtisodiy sharh»|«Экономическое обозрение»|“Economic Review”
Suhbat tarixi|История разговора|Conversation history
Joriy masala|Текущий вопрос|Current matter
Hozircha bo'sh.|Пока пусто.|Nothing here yet.
Vazir daftari|Блокнот министра|The minister's notebook
Bilasizmi?|Знаете ли вы?|Did you know?
Hali kartalar yo'q.|Карточек пока нет.|No cards yet.
Qarorlar|Решения|Decisions
Hali qaror yo'q.|Решений пока нет.|No decisions yet.
{0}-YIL|{0}-Й ГОД|YEAR {0}
Birinchi ish kuni. Bugun hech qanday muammo yo'q: vazirlikka kelasiz, kabinetingizga joylashasiz, jamoa va departamentlar bilan tanishasiz. Raqamlar va birinchi ish brifingi — fevral boshida.|Первый рабочий день. Сегодня никаких проблем: вы приедете в министерство, обустроитесь в кабинете, познакомитесь с командой и департаментами. Цифры и первый рабочий брифинг — в начале февраля.|Your first day at work. No problems today: you'll arrive at the ministry, settle into your office and meet the team and the departments. The figures and the first working briefing come in early February.
Birinchi kunni boshlash|Начать первый день|Start the first day
Yangi yil budjeti: daromad {0} trln, xarajat {1} trln. Yangi qarz limiti {2} trln.|Бюджет нового года: доходы {0} трлн, расходы {1} трлн. Лимит новых займов {2} трлн.|The new year's budget: revenue {0} trillion, spending {1} trillion. New borrowing limit {2} trillion.
Taqchillik prognozi|Прогноз дефицита|Deficit forecast
{0}% tayyor|готов на {0}%|{0}% ready
Oyni boshlash|Начать месяц|Start the month
{0} ta tashrif|{0} {0#визит;визита;визитов}|{0} {0#visit;visits}
muhim|важно|important
Kabinetga qaytish|Вернуться в кабинет|Back to the office
Masala|Вопрос|Matter
Departamentlar bilan tanishuv|Знакомство с департаментами|Meeting the departments
Vazirlik bo'ylab|По министерству|Around the ministry
Birinchi kun: muammo yo'q, faqat tanishuv. Uchta departamentga kirib, ish qanday yurishini ko'ring. Qolganlari bilan keyin tanishasiz.|Первый день: проблем нет, только знакомство. Зайдите в три департамента и посмотрите, как идёт работа. С остальными познакомитесь позже.|Day one: no problems, only introductions. Visit three departments and see how the work goes. You'll meet the others later.
Sariq «!» belgili departamentlarda hal qilinmagan masala bor. Bugun ikkitasiga ulgurasiz: qolgani keyingi oyga qoladi.|В департаментах с жёлтым «!» есть нерешённые вопросы. Сегодня успеете в два: остальное останется на следующий месяц.|Departments with a yellow “!” have unsolved matters. You have time for two today: the rest is left for next month.
Yangi budjet kuchga kirdi. Yil boshida tushum kam.|Новый бюджет вступил в силу. В начале года поступлений мало.|The new budget is in force. Little comes in at the start of the year.
«Tashabbusli budjet»: loyihalar qabul qilinmoqda.|«Инициативный бюджет»: идёт приём проектов.|The “Initiative Budget”: projects are being accepted.
«Tashabbusli budjet»: ovoz berish.|«Инициативный бюджет»: голосование.|The “Initiative Budget”: voting.
Xalqaro bozorda qarz olish oynasi.|Окно для займов на международном рынке.|A window for borrowing on the international market.
Xalqaro hamkorlar mavsumi.|Сезон международных партнёров.|The season of international partners.
Kelasi uch yillik fiskal strategiya.|Фискальная стратегия на следующие три года.|The fiscal strategy for the next three years.
Vazirliklardan budjet so'rovlari keldi.|От министерств пришли бюджетные заявки.|The ministries' budget requests have arrived.
Rahbariyat bilan budjet parametrlari.|Параметры бюджета с руководством.|Budget parameters with the leadership.
Vazirliklar bilan muzokaralar. Kechki ish mavsumi.|Переговоры с министерствами. Сезон поздней работы.|Talks with the ministries. The season of late nights.
15-oktyabr: budjet loyihasi Oliy Majlisga.|15 октября: проект бюджета уходит в Олий Мажлис.|15 October: the draft budget goes to the Oliy Majlis.
Budjet parlamentda. Hisob palatasi xulosasi.|Бюджет в парламенте. Заключение Счётной палаты.|The budget is in parliament. The Accounts Chamber's report.
Yil oxiri: hamma birdan to'lov so'raydi.|Конец года: все разом просят платежи.|The end of the year: everyone wants payment at once.
Soat 18:30|18:30|18:30
Budjet mavsumi. Kelasi yil loyihasi {0}% tayyor, muddat — 15-oktyabr.|Бюджетный сезон. Проект следующего года готов на {0}%, срок — 15 октября.|Budget season. Next year's draft is {0}% ready; the deadline is 15 October.
Ish kuni tugadi. Stolda hali hujjatlar bor.|Рабочий день закончился. На столе ещё лежат документы.|The working day is over. There are still papers on your desk.
Xodimlar 18:30 da ketishi mumkin.|Сотрудники могут уйти в 18:30.|The staff may leave at 18:30.
Siz ketmaguningizcha xodimlar ham ketmaydi.|Пока вы не уйдёте, не уйдут и сотрудники.|The staff won't leave until you do.
Uyga ketaman|Еду домой|Go home
Soat 21 gacha ishlayman|Работаю до 21:00|Work until 21:00
Tun yarmigacha|До полуночи|Until midnight
Ko'pchilik xodim uyga ketdi, navbatchilar qoldi|Большинство ушли домой, остались дежурные|Most staff have gone home, only the duty team stayed
Xodimlar ham siz bilan qoldi|Сотрудники остались вместе с вами|The staff stayed with you
Safardan kech qaytdingiz. Oila kutib o'tirgan ekan: bolalar samolyot haqida so'radi.|Вы поздно вернулись из поездки. Семья ждала: дети расспрашивают про самолёт.|You're back late from the trip. The family waited up: the children ask about the plane.
Va'da buzildi|Обещание нарушено|Promise broken
Tinch kechki ovqat. Bolalar kun haqida gapirib berdi.|Спокойный ужин. Дети рассказали, как прошёл день.|A quiet dinner. The children told you about their day.
{0} yakuni|{0}: итоги|{0}: the results
Oy davomida g'aznadan o'tgan pul, trillion so'm.|Деньги, прошедшие через казну за месяц, трлн сумов.|Money that passed through the treasury this month, trillion soums.
Xarajatlar|Расходы|Spending
Qarzning o'zini qaytarish|Возврат самого долга|Debt repaid
Yangi qarz (auksion)|Новые займы (аукцион)|New borrowing (auctions)
shundan: {0}|в том числе: {0}|of which: {0}
Oxirgi oylar: ko'k — tushum, sariq — xarajat.|Последние месяцы: синий — поступления, жёлтый — расходы.|The last few months: blue is revenue, yellow is spending.
G'azna qoldig'i xavfli chiziqqa yaqin. Keyingi oy to'lovlar uchun pul yetmasligi mumkin.|Остаток казны близок к опасной черте. В следующем месяце денег на платежи может не хватить.|The treasury balance is close to the danger line. Next month there may not be enough money for payments.
Oila hamyoni, mln so'm|Семейный кошелёк, млн сумов|Family wallet, million soums
Maosh|Зарплата|Salary
Maosh va yillik mukofot|Зарплата и годовая премия|Salary and yearly bonus
, ijara|, аренда|, rent
Uy (hovli, xizmat, kommunal)|Дом (двор, помощники, коммунальные)|House (yard, staff, utilities)
Maktablar|Школы|Schools
Chet eldagi farzand: yashash|Ребёнок за границей: на жизнь|Child abroad: living costs
Universitet, semestr to'lovi|Университет, плата за семестр|University, semester fee
Hisobda qoldi|Осталось на счету|Left in the account
{0}-YIL YAKUNI|ИТОГИ {0} ГОДА|{0} RESULTS
Budjet ijrosi|Исполнение бюджета|How the budget went
Fiskal taqchillik|Фискальный дефицит|Fiscal deficit
O'sish / inflyatsiya|Рост / инфляция|Growth / inflation
Kassa uzilishlari|Кассовые разрывы|Cash gaps
Taqchillik qonundagi 3 foizlik chegaradan oshdi: Hisob palatasi va parlament buni so'raydi.|Дефицит превысил предел в 3 процента по закону: Счётная палата и парламент об этом спросят.|The deficit broke the legal limit of 3 per cent: the Accounts Chamber and parliament will ask about it.
Taqchillik chegarada qoldi.|Дефицит остался в пределах.|The deficit stayed within the limit.
Yangi yil budjeti siz kuzda tayyorlagan loyiha va qabul qilgan majburiyatlar asosida.|Бюджет нового года основан на проекте, который вы подготовили осенью, и на взятых обязательствах.|The new year's budget is based on the draft you prepared in autumn and the commitments you took on.
Yangi yil|Новый год|New year
YAKUN|ФИНАЛ|THE END
Ball: {0}|Баллы: {0}|Score: {0}
Qaytadan|Заново|Play again

Yangi vazir|Новый министр|New minister
Tajribali vazir|Опытный министр|Experienced minister
Ishonchli vazir|Надёжный министр|Trusted minister
Hukumat tayanchi|Опора правительства|Pillar of the government
Yakuniy yil|Последний год|Final year
Viloyatga safar|Поездка в регион|Regional trip
Kabinetda|В кабинете|In the office
Kollegiya|Коллегия|Board meeting
Departamentda|В департаменте|In a department
Hukumat yig'ilishi|Заседание правительства|Government meeting
Oliy Majlis|Олий Мажлис|Oliy Majlis
Xalqaro uchrashuv|Международная встреча|International meeting
Inqiroz|Кризис|Crisis
Uyda|Дома|At home
Kechki soat|Поздний час|Late hours
Boshlanish|Начало|The beginning
Tanishuv|Знакомство|Introductions
Yangilik|Новость|News
Yakun|Финал|The end
Bosh vazir o'rinbosari|Заместитель премьер-министра|Deputy Prime Minister
Siz Bosh vazir o'rinbosari etib tayinlandingiz. Besh yil budjetni yetkazdingiz: qarz nazoratda, maoshlar vaqtida, raqamlar halol.|Вас назначили заместителем премьер-министра. Пять лет вы доводили бюджет до конца года: долг под контролем, зарплаты вовремя, цифры честные.|You have been appointed Deputy Prime Minister. For five years you made the budget last: debt under control, salaries on time, honest figures.
Siz lavozimda qoldingiz. Budjet ba'zan qiynaldi, lekin davlat to'lovlari to'xtamadi va xalqaro bozor sizga ishondi.|Вы остались в должности. Бюджету бывало трудно, но государственные платежи не останавливались, и международный рынок вам верил.|You kept your post. The budget had hard times, but the state never stopped paying and the international market trusted you.
Xalq vaziri|Народный министр|The people's minister
Odamlar sizni maoshlar va nafaqalar uchun eslaydi. Lekin qarz va taqchillik vorisingizga og'ir meros bo'lib qoldi.|Люди вспоминают вас за зарплаты и пособия. Но долг и дефицит стали тяжёлым наследством для преемника.|People remember you for salaries and benefits. But the debt and the deficit are a heavy legacy for your successor.
Fiskal inqiroz|Фискальный кризис|Fiscal crisis
G'aznada pul qayta-qayta tugadi, reyting tushdi, qarz qimmatlashdi. Hukumat moliya vazirini almashtirdi.|Деньги в казне кончались снова и снова, рейтинг упал, долг подорожал. Правительство сменило министра финансов.|The treasury ran out of money again and again, the rating fell and debt became expensive. The government replaced the finance minister.
Iste'fo|Отставка|Resignation
Rahbariyat ishonchi tiklanmadi. Moliya vazirligi ishonchsiz yurmaydi.|Доверие руководства не вернулось. Министерство финансов без доверия не работает.|The leadership's trust never came back. A finance ministry can't work without trust.
Jinoyat ishi|Уголовное дело|A criminal case
Olingan «sovg'alar» tekshiruvda ochildi. Vazirlik kabinetidan tergovchi xonasiga yo'l qisqa ekan.|Полученные «подарки» вскрылись при проверке. Дорога из кабинета министра в комнату следователя оказалась короткой.|The “gifts” came to light in an investigation. It turned out to be a short way from the minister's office to the investigator's room.

Vazir qabulxonasi|Приёмная министра|Minister's reception
Kollegiya zali|Зал коллегии|Board room
Budjet departamenti|Бюджетный департамент|Budget department
Davlat qarzi departamenti|Департамент госдолга|Public debt department
Lift holli|Лифтовой холл|Lift lobby
G'aznachilik|Казначейство|Treasury
Soliq siyosati departamenti|Департамент налоговой политики|Tax policy department
Davlat xaridlari|Госзакупки|Public procurement
«Ochiq budjet» markazi|Центр «Открытый бюджет»|Open Budget centre
TO'LOVLAR NAVBATI|ОЧЕРЕДЬ ПЛАТЕЖЕЙ|PAYMENT QUEUE
G'azna qoldig'i: {0} trln|Остаток казны: {0} трлн|Treasury balance: {0} trn
Maktabgacha va maktab ta'limi vazirligi — ish haqi|Школы и детские сады — зарплата|Ministry of Preschool and School Education: salaries
Sog'liqni saqlash vazirligi — dori-darmon|Министерство здравоохранения — лекарства|Ministry of Health: medicines
Ijtimoiy himoya agentligi — nafaqalar|Агентство социальной защиты — пособия|Social Protection Agency: benefits
Qashqadaryo viloyati — transfert|Кашкадарьинская область — трансферт|Qashqadaryo region: transfer
Pensiya jamg'armasiga transfert|Трансферт Пенсионному фонду|Transfer to the Pension Fund
Suv xo'jaligi vazirligi — nasoslar|Министерство водного хозяйства — насосы|Ministry of Water Resources: pumps
Transport vazirligi — yo'l ta'miri|Министерство транспорта — ремонт дорог|Ministry of Transport: road repairs
Hududlarga dotatsiya|Дотация регионам|Grants to the regions
Tashqi qarz — foiz to'lovi|Внешний долг — проценты|Foreign debt: interest
Oliy ta'lim — stipendiya|Высшее образование — стипендии|Higher education: scholarships
kutilmoqda|ожидает|waiting
to'xtatildi|остановлен|stopped
o'tkazildi|проведён|paid
DAVLAT QARZI · BOZOR|ГОСДОЛГ · РЫНОК|PUBLIC DEBT · MARKET
Evrobond, $ (10 yil)|Евробонды, $ (10 лет)|Eurobonds, $ (10 years)
Evrobond, so'm (3 yil)|Евробонды, сум (3 года)|Eurobonds, soum (3 years)
USD / UZS|USD / UZS|USD / UZS
Reyting (S&P / Fitch)|Рейтинг (S&P / Fitch)|Rating (S&P / Fitch)
TASHABBUSLI BUDJET|ИНИЦИАТИВНЫЙ БЮДЖЕТ|INITIATIVE BUDGET
Toshkent sh.|г. Ташкент|Tashkent city
Toshkent v.|Ташкентская обл.|Tashkent reg.
Qashqadaryo|Кашкадарья|Qashqadaryo
Surxondaryo|Сурхандарья|Surxondaryo
Xorazm|Хорезм|Xorazm
Sirdaryo|Сырдарья|Sirdaryo
Qoraqalpog'iston|Каракалпакстан|Karakalpakstan
KOLLEGIYA YIG'ILISHI|ЗАСЕДАНИЕ КОЛЛЕГИИ|BOARD MEETING
Daromad (reja)|Доходы (план)|Revenue (plan)
Daromad (amalda)|Доходы (факт)|Revenue (actual)
Xarajat (reja)|Расходы (план)|Spending (plan)
Xarajat (amalda)|Расходы (факт)|Spending (actual)
{0}-YIL BUDJETI LOYIHASI|ПРОЕКТ БЮДЖЕТА {0} ГОДА|DRAFT BUDGET FOR {0}
Oliy Majlisga: 15-oktyabrgacha|В Олий Мажлис: до 15 октября|To the Oliy Majlis: by 15 October
Tayyorlik: {0}%|Готовность: {0}%|Ready: {0}%
Vazirliklar so'rovlari|Заявки министерств|Ministries' requests
Daromadlar prognozi|Прогноз доходов|Revenue forecast
Budjetnoma matni|Текст бюджетного послания|Budget statement text
Daromadlar tarkibi|Структура доходов|Where revenue comes from
QQS|НДС|VAT
Foyda solig'i|Налог на прибыль|Corporate income tax
Jismoniy shaxslar|Физические лица|Personal income tax
Yer qa'ri|Недра|Natural resources
Aksiz|Акциз|Excise
Boshqa|Другое|Other

O'ZBEKISTON|УЗБЕКИСТАН|UZBEKISTAN
Toshkent|Ташкент|Tashkent
Nukus|Нукус|Nukus
Urganch|Ургенч|Urgench
Buxoro|Бухара|Bukhara
Navoiy|Навои|Navoiy
Samarqand|Самарканд|Samarkand
Qarshi|Карши|Qarshi
Termiz|Термез|Termez
Jizzax|Джизак|Jizzax
Guliston|Гулистан|Guliston
Nurafshon|Нурафшан|Nurafshon
Namangan|Наманган|Namangan
Andijon|Андижан|Andijan
Farg'ona|Фергана|Fergana
Qoraqalpog'iston Respublikasi|Республика Каракалпакстан|Republic of Karakalpakstan
Xorazm viloyati|Хорезмская область|Xorazm region
Buxoro viloyati|Бухарская область|Bukhara region
Navoiy viloyati|Навоийская область|Navoiy region
Samarqand viloyati|Самаркандская область|Samarkand region
Qashqadaryo viloyati|Кашкадарьинская область|Qashqadaryo region
Surxondaryo viloyati|Сурхандарьинская область|Surxondaryo region
Jizzax viloyati|Джизакская область|Jizzax region
Sirdaryo viloyati|Сырдарьинская область|Sirdaryo region
Toshkent viloyati|Ташкентская область|Tashkent region
Namangan viloyati|Наманганская область|Namangan region
Andijon viloyati|Андижанская область|Andijan region
Farg'ona viloyati|Ферганская область|Fergana region

Dilfuza Karimova|Дилфуза Каримова|Dilfuza Karimova
Vazir yordamchisi|Помощница министра|Minister's assistant
Sanjar Nazarov|Санжар Назаров|Sanjar Nazarov
Birinchi o'rinbosar, davlat budjeti|Первый заместитель, государственный бюджет|First deputy, state budget
Aziza Yo'ldosheva|Азиза Юлдашева|Aziza Yoldosheva
O'rinbosar, davlat qarzi va xalqaro moliya|Заместитель, госдолг и международные финансы|Deputy minister, public debt and international finance
Farhod Ergashev|Фарход Эргашев|Farhod Ergashev
G'aznachilik boshlig'i|Начальник Казначейства|Head of the Treasury
Shohruh Qodirov|Шохрух Кадыров|Shohruh Qodirov
Soliq-budjet siyosati departamenti direktori|Директор департамента налогово-бюджетной политики|Director, fiscal policy department
Bobur Mirzayev|Бобур Мирзаев|Bobur Mirzayev
Davlat xaridlari va ichki audit boshlig'i|Начальник госзакупок и внутреннего аудита|Head of procurement and internal audit
Nigora Usmonova|Нигора Усмонова|Nigora Usmonova
Makroprognoz bo'limi boshlig'i|Начальник отдела макропрогноза|Head of macro forecasting
Lola Hasanova|Лола Хасанова|Lola Hasanova
«Ochiq budjet» markazi rahbari|Руководитель центра «Открытый бюджет»|Head of the Open Budget centre
Rashid aka|Рашид-ака|Rashid aka
Xizmat haydovchisi|Служебный водитель|Official driver
Jasurbek Olimov|Жасурбек Олимов|Jasurbek Olimov
Bosh mutaxassis, budjet departamenti|Главный специалист, бюджетный департамент|Chief specialist, budget department
Otabek Rasulov|Отабек Расулов|Otabek Rasulov
Vazir maslahatchisi|Советник министра|Adviser to the minister
Gulnoza Aminova|Гулноза Аминова|Gulnoza Aminova
Matbuot kotibi|Пресс-секретарь|Press secretary
Sardorbek Ismoilov|Сардорбек Исмоилов|Sardorbek Ismoilov
Protokol xizmati|Служба протокола|Protocol office
Bosh vazir|Премьер-министр|Prime Minister
Vazirlar Mahkamasi|Кабинет Министров|Cabinet of Ministers
Jamshid Alimov|Жамшид Алимов|Jamshid Alimov
Prezident Administratsiyasi, iqtisodiyot bo'limi|Администрация Президента, отдел экономики|Presidential Administration, economy department
Muazzam Hakimova|Муаззам Хакимова|Muazzam Hakimova
Maktabgacha va maktab ta'limi vaziri|Министр дошкольного и школьного образования|Minister of Preschool and School Education
Botirjon Xolmatov|Ботиржон Холматов|Botirjon Xolmatov
Sog'liqni saqlash vaziri|Министр здравоохранения|Minister of Health
Javlon Tursunov|Жавлон Турсунов|Javlon Tursunov
Energetika vaziri o'rinbosari|Заместитель министра энергетики|Deputy Minister of Energy
Elyor Mahmudov|Элёр Махмудов|Elyor Mahmudov
Soliq qo'mitasi raisi o'rinbosari|Заместитель председателя Налогового комитета|Deputy chairman of the Tax Committee
Elena Marchetti|Елена Маркетти|Elena Marchetti
XVF missiyasi rahbari|Глава миссии МВФ|Head of the IMF mission
Tomasz Nowak|Томаш Новак|Tomasz Nowak
Jahon banki, mintaqaviy direktor|Всемирный банк, региональный директор|World Bank, regional director
James Whitfield|Джеймс Уитфилд|James Whitfield
Xalqaro reyting agentligi analitigi|Аналитик международного рейтингового агентства|Analyst, international rating agency
Priya Raman|Прия Раман|Priya Raman
London investitsiya fondi menejeri|Менеджер лондонского инвестфонда|Manager, London investment fund
Anvar Toshpo'latov|Анвар Ташпулатов|Anvar Toshpolatov
Hisob palatasi auditori|Аудитор Счётной палаты|Auditor, Accounts Chamber
Dilshod Yusupov|Дилшод Юсупов|Dilshod Yusupov
Qonunchilik palatasi, Budjet va iqtisodiy masalalar qo'mitasi|Законодательная палата, Комитет по бюджету и экономическим вопросам|Legislative Chamber, Committee on Budget and Economic Affairs
Mavluda Ergasheva|Мавлуда Эргашева|Mavluda Ergasheva
Senator|Сенатор|Senator
Bahodir Sultonov|Баходир Султонов|Bahodir Sultonov
Tadbirkorlar assotsiatsiyasi raisi|Председатель ассоциации предпринимателей|Chairman of the entrepreneurs' association
Nodir Fayziyev|Нодир Файзиев|Nodir Fayziyev
«Milliy energiya» AJ boshqaruv raisi|Председатель правления АО «Миллий энергия»|Chairman of Milliy Energiya JSC
Kamron Ahmedov|Камрон Ахмедов|Kamron Ahmedov
Markaziy bank raisining o'rinbosari|Заместитель председателя Центрального банка|Deputy chairman of the Central Bank
Ravshan Qosimov|Равшан Касымов|Ravshan Qosimov
Qurilish kompaniyasi egasi|Владелец строительной компании|Owner of a construction company
Akbar tog'a|Акбар-тога|Uncle Akbar
Qarindoshingiz|Ваш родственник|Your relative
Bog'iston tumani hokimi|Хоким Багистанского района|Hokim of Bogiston district
Tuman hokimi|Хоким района|District hokim
Agentlik tergovchisi|Следователь агентства|Agency investigator
Korrupsiyaga qarshi kurashish agentligi|Агентство по противодействию коррупции|Anti-Corruption Agency
Zarifa opa|Зарифа-опа|Zarifa opa
Qashqadaryodagi maktab o'qituvchisi|Учительница школы в Кашкадарье|Schoolteacher from Qashqadaryo
Botir Salimov|Ботир Салимов|Botir Salimov
Viloyat hokimi|Хоким области|Regional governor
Madina Tursunova|Мадина Турсунова|Madina Tursunova
«Bog'iston 24» blogeri|Блогер «Багистан 24»|Blogger, “Bogiston 24”
Feruza|Феруза|Feruza
Turmush o'rtog'ingiz, o'qituvchi|Ваша жена, учительница|Your wife, a teacher
Rustam|Рустам|Rustam
Turmush o'rtog'ingiz, muhandis|Ваш муж, инженер|Your husband, an engineer
Onangiz|Ваша мама|Your mother
To'ng'ich o'g'lingiz, AQShda talaba, 20 yosh|Ваш старший сын, студент в США, 20 лет|Your eldest son, a student in the USA, 20
Sevara|Севара|Sevara
Qizingiz, xalqaro maktab, 10-sinf|Ваша дочь, международная школа, 10 класс|Your daughter, international school, grade 10
Jasur|Жасур|Jasur
O'g'lingiz, xususiy maktab, 5-sinf|Ваш сын, частная школа, 5 класс|Your son, private school, grade 5
Mohinur|Мохинур|Mohinur
Kenja qizingiz, xususiy maktab, 1-sinf|Ваша младшая дочь, частная школа, 1 класс|Your youngest daughter, private school, grade 1
Vazirlar Kengashi raisi|Председатель Совета Министров|Chairman of the Council of Ministers
Qoraqalpog'iston Respublikasi Vazirlar Kengashi raisi|Председатель Совета Министров Республики Каракалпакстан|Chairman of the Council of Ministers of Karakalpakstan
Xorazm viloyati hokimi|Хоким Хорезмской области|Governor of Xorazm region
Buxoro viloyati hokimi|Хоким Бухарской области|Governor of Bukhara region
Navoiy viloyati hokimi|Хоким Навоийской области|Governor of Navoiy region
Samarqand viloyati hokimi|Хоким Самаркандской области|Governor of Samarkand region
Qashqadaryo viloyati hokimi|Хоким Кашкадарьинской области|Governor of Qashqadaryo region
Surxondaryo viloyati hokimi|Хоким Сурхандарьинской области|Governor of Surxondaryo region
Jizzax viloyati hokimi|Хоким Джизакской области|Governor of Jizzax region
Sirdaryo viloyati hokimi|Хоким Сырдарьинской области|Governor of Sirdaryo region
Toshkent viloyati hokimi|Хоким Ташкентской области|Governor of Tashkent region
Namangan viloyati hokimi|Хоким Наманганской области|Governor of Namangan region
Andijon viloyati hokimi|Хоким Андижанской области|Governor of Andijan region
Farg'ona viloyati hokimi|Хоким Ферганской области|Governor of Fergana region
Bosh shifokor|Главный врач|Chief doctor
Viloyat ko'p tarmoqli tibbiyot markazi|Областной многопрофильный медицинский центр|Regional multi-specialty medical centre
Maktab direktori|Директор школы|School head
Umumta'lim maktabi|Общеобразовательная школа|General secondary school
Abdurahmon aka|Абдурахмон-ака|Abdurahmon aka
Fermer|Фермер|Farmer
Kon direktori|Директор рудника|Mine director
Tog'-kon kombinati|Горно-металлургический комбинат|Mining combine
Jamshid Karimov|Жамшид Каримов|Jamshid Karimov
Mahalliy tadbirkor|Местный предприниматель|Local entrepreneur
Saodat opa|Саодат-опа|Saodat opa
Mahalla faoli|Активистка махалли|Mahalla activist
Zavod direktori|Директор завода|Factory director
Sanoat korxonasi|Промышленное предприятие|Industrial company
2027-yil budjeti|Бюджет 2027 года|The 2027 budget
Iqtisodiyot va moliya vazirligi loyihasiga ko'ra, 2027-yilda Davlat budjetidan 464,7 trln so'm sarflanadi. Umumiy fiskal taqchillik 83,4 trln so'm, ya'ni YaIMning 3 foizi atrofida rejalashtirilgan.|По проекту Министерства экономики и финансов, в 2027 году из государственного бюджета потратят 464,7 трлн сумов. Общий фискальный дефицит запланирован на уровне 83,4 трлн сумов, около 3 процентов ВВП.|Under the Ministry of Economy and Finance's draft, 464.7 trillion soums will be spent from the state budget in 2027. The overall fiscal deficit is planned at 83.4 trillion soums, about 3 per cent of GDP.
Yagona qarz limiti|Единый лимит долга|A single debt limit
2027-yildan budjetni qo'llab-quvvatlash uchun ichki va tashqi qarz uchun alohida emas, bitta umumiy limit taklif qilindi: yangi shartnomalar 85 trln so'mdan oshmasligi kerak. Investitsiya loyihalari uchun alohida 4 mlrd dollar, DXSH uchun 6 mlrd dollar chegara qo'yiladi.|С 2027 года для поддержки бюджета предложен не отдельный лимит на внутренний и внешний долг, а один общий: новые договоры не должны превышать 85 трлн сумов. Для инвестиционных проектов отдельный предел 4 млрд долларов, для ГЧП — 6 млрд долларов.|From 2027 one overall limit is proposed for budget support instead of separate ones for domestic and foreign debt: new agreements must not exceed 85 trillion soums. Investment projects get a separate ceiling of 4 billion dollars, and PPPs 6 billion dollars.
Qarzning 50 foizlik chegarasi|Предел долга в 50 процентов|The 50 per cent debt line
Davlat qarzi YaIMning 50 foiziga yetsa, hukumat qarzni chegaradan oshirmaslik choralarini parlamentga kiritishi shart.|Если государственный долг достигнет 50 процентов ВВП, правительство обязано внести в парламент меры, чтобы долг не превысил предел.|If public debt reaches 50 per cent of GDP, the government must bring parliament measures to keep it from going over the limit.
2027-yilgi budjetnomaga ko'ra, davlat qarzi bo'yicha foizlarga 28,5 trln so'm ajratiladi. Bu summa qarzning o'zini qaytarishga ketadigan pulga kirmaydi.|По бюджетному посланию на 2027 год, на проценты по государственному долгу выделяется 28,5 трлн сумов. Деньги на возврат самого долга в эту сумму не входят.|According to the 2027 budget statement, 28.5 trillion soums are set aside for interest on public debt. That does not include repaying the debt itself.
Hisob palatasining ogohlantirishi|Предупреждение Счётной палаты|A warning from the Accounts Chamber
Hisob palatasi 2027-yilgi budjet loyihasiga xulosasida qarzni qaytarish va unga xizmat ko'rsatish 2029-yilda budjet daromadlarining 23,6 foizini olishi mumkinligini aytdi. Ichki va tashqi qarzga alohida limit yo'qligini ham xavf sifatida ko'rsatdi.|В заключении на проект бюджета 2027 года Счётная палата сообщила, что возврат и обслуживание долга в 2029 году могут забрать 23,6 процента доходов бюджета. Риском она назвала и отсутствие отдельных лимитов на внутренний и внешний долг.|In its report on the draft 2027 budget, the Accounts Chamber said that repaying and servicing debt could take 23.6 per cent of budget revenue in 2029. It also named the lack of separate limits for domestic and foreign debt as a risk.
So'mdagi rekord obligatsiya|Рекордные облигации в сумах|A record bond in soums
2026-yil aprelda O'zbekiston xalqaro bozorda 12,2 trln so'mlik uch yillik obligatsiyani 12,25 foizda joylashtirdi. Talab rejadagidan qariyb to'rt baravar ko'p, 23,4 trln so'm bo'ldi.|В апреле 2026 года Узбекистан разместил на международном рынке трёхлетние облигации на 12,2 трлн сумов под 12,25 процента. Спрос был почти вчетверо выше плана — 23,4 трлн сумов.|In April 2026 Uzbekistan placed three-year bonds worth 12.2 trillion soums on the international market at 12.25 per cent. Demand was 23.4 trillion soums, almost four times what was planned.
Suveren reyting|Суверенный рейтинг|The sovereign rating
2026-yil aprelgi obligatsiya hujjatlarida O'zbekistonning reytingi Moody's, S&P va Fitch shkalasida Ba3/BB/BB deb ko'rsatilgan. Investitsion daraja BBB- dan boshlanadi.|В документах к облигациям апреля 2026 года рейтинг Узбекистана по шкалам Moody's, S&P и Fitch указан как Ba3/BB/BB. Инвестиционный уровень начинается с BBB-.|The April 2026 bond documents give Uzbekistan's rating as Ba3/BB/BB on the Moody's, S&P and Fitch scales. Investment grade starts at BBB-.
Tashabbusli budjet|Инициативный бюджет|The Initiative Budget
2027-yil uchun tashabbusli budjetga 6 trln so'm rejalashtirilgan, 2026-yildagi bilan bir xil. 2026-yilning 1-mavsumida fuqarolar 21 049 ta loyiha kiritgan, 17 390 tasi ovoz berishga o'tgan.|На инициативный бюджет в 2027 году запланировано 6 трлн сумов, столько же, сколько в 2026-м. В первом сезоне 2026 года граждане подали 21 049 проектов, до голосования дошли 17 390.|6 trillion soums are planned for the Initiative Budget in 2027, the same as in 2026. In the first season of 2026 citizens submitted 21,049 projects, and 17,390 went through to the vote.
Ovoz uchun pul va'dasi|Обещание денег за голос|Money promised for votes
Norasmiy Telegram botlar ovoz evaziga pul va'da qilishi ko'paygan, va'da qilingan pul berilmayotgani haqida yuzlab shikoyat kelgan. Vazirlik ovoz faqat rasmiy portal, ilova va botda, bepul berilishini eslatdi.|Неофициальные телеграм-боты всё чаще обещают деньги за голос; сотни людей пожаловались, что обещанных денег не получили. Министерство напомнило: голосовать можно только на официальном портале, в приложении и боте, и это бесплатно.|More and more unofficial Telegram bots promise money for votes, and hundreds of people complained that the money never came. The ministry reminded everyone that votes are cast only on the official portal, app and bot, free of charge.
15-oktyabr muddati|Срок 15 октября|The 15 October deadline
Budjet kodeksining 97-moddasiga ko'ra, Davlat budjeti to'g'risidagi qonun loyihasi va budjetnoma Oliy Majlisga, qoida tariqasida, 15-oktyabrdan kechiktirmay kiritiladi.|По статье 97 Бюджетного кодекса проект закона о Государственном бюджете и бюджетное послание вносятся в Олий Мажлис, как правило, не позднее 15 октября.|Under Article 97 of the Budget Code, the draft law on the state budget and the budget statement go to the Oliy Majlis, as a rule, no later than 15 October.
To'g'ridan-to'g'ri xaridlar|Прямые закупки|Direct purchases
2026-yilning sakkiz oyida g'aznachilikda 95 trln so'mlik davlat xaridi shartnomasi ro'yxatdan o'tgan: 41 foizi raqobatli usulda, 59 foizi to'g'ridan-to'g'ri tuzilgan.|За восемь месяцев 2026 года в Казначействе зарегистрировали договоры госзакупок на 95 трлн сумов: 41 процент заключён на конкурсной основе, 59 процентов напрямую.|In the first eight months of 2026 the Treasury registered public purchase contracts worth 95 trillion soums: 41 per cent were competitive and 59 per cent were signed directly.
Xaridlardagi qoidabuzarliklar|Нарушения в закупках|Violations in procurement
Hisob palatasi 2026-yilning to'qqiz oyida davlat xaridlarida 18 788 ta qoidabuzarlik topgan, ularning umumiy summasi 10,2 trln so'm.|За девять месяцев 2026 года Счётная палата нашла в госзакупках 18 788 нарушений на общую сумму 10,2 трлн сумов.|In nine months of 2026 the Accounts Chamber found 18,788 violations in public procurement, worth 10.2 trillion soums in all.
Subsidiyalar|Субсидии|Subsidies
2027-yilda yirik subsidiyalarga 29,2 trln so'm rejalashtirilgan. Aholiga gaz uchun subsidiya 2025-yildagi 7 trln dan 2027-yilda 5 trln so'mgacha kamayadi: sabab 2024-yildagi tarif islohoti.|На крупные субсидии в 2027 году запланировано 29,2 трлн сумов. Субсидия населению на газ снизится с 7 трлн в 2025 году до 5 трлн сумов в 2027-м: причина — тарифная реформа 2024 года.|29.2 trillion soums are planned for major subsidies in 2027. The household gas subsidy falls from 7 trillion in 2025 to 5 trillion soums in 2027, because of the 2024 tariff reform.
Tarif indeksatsiyasi|Индексация тарифов|Tariff indexation
2026-yil boshidan aholi uchun elektr va gaz tariflarini har yili inflyatsiyaga qarab, lekin 10 foizdan oshirmay indeksatsiya qilish tartibi ishlaydi.|С начала 2026 года тарифы на электричество и газ для населения индексируют каждый год по инфляции, но не больше чем на 10 процентов.|Since the start of 2026, household electricity and gas tariffs are adjusted every year in line with inflation, but by no more than 10 per cent.
XVF va tariflar|МВФ и тарифы|The IMF and tariffs
XVF tariflarni xarajatni qoplaydigan darajagacha oshirishni qo'llab-quvvatlaydi: past tarif energiyani isrof qilishga undaydi va budjetga katta subsidiya yuki tushadi.|МВФ поддерживает повышение тарифов до уровня, покрывающего затраты: низкий тариф поощряет расточительство, а бюджет несёт большую нагрузку субсидий.|The IMF supports raising tariffs until they cover costs: low tariffs encourage waste, and the budget carries a heavy load of subsidies.
Muhtojlarga energiya kompensatsiyasi|Компенсация за энергию нуждающимся|Energy compensation for those in need
2026-yilning birinchi yarmida 562 918 ta muhtoj oilaga elektr va gaz uchun jami 92,1 mlrd so'm kompensatsiya to'langan.|В первом полугодии 2026 года 562 918 нуждающихся семей получили компенсацию за электричество и газ, всего 92,1 млрд сумов.|In the first half of 2026, 562,918 families in need received compensation for electricity and gas, 92.1 billion soums in all.
Davlat korxonalari|Государственные компании|State companies
XVF hisobotiga ko'ra, 2024-yilda davlat korxonalarining atigi 46 foizi foyda ko'rgan. Davlatga tushgan dividendlarning taxminan 80 foizi tog'-kon sohasidan kelgan.|По отчёту МВФ, в 2024 году прибыль получили только 46 процентов госкомпаний. Около 80 процентов дивидендов государства пришло из горной отрасли.|According to an IMF report, only 46 per cent of state companies made a profit in 2024. About 80 per cent of the dividends paid to the state came from mining.
Davlat kafolati ostidagi qarz|Долг под государственную гарантию|Debt under state guarantee
Budjetnomaga ko'ra, davlat kafolati bilan olingan qarz 9,5 foizga kamayib, 3,8 mlrd dollarga tushgan: kompaniyalar kafolatsiz, bozordan qarz olishga o'tmoqda.|По бюджетному посланию, долг под госгарантию сократился на 9,5 процента, до 3,8 млрд долларов: компании переходят к займам на рынке без гарантии.|According to the budget statement, state-guaranteed debt fell by 9.5 per cent to 3.8 billion dollars: companies are moving to market borrowing without guarantees.
QQS 12 foiz|НДС 12 процентов|VAT at 12 per cent
QQS stavkasi 12 foiz. Tadbirkorlar QQSni qaytarish oson bo'lmasa, aylanmadan 6 foizlik soliqni muqobil sifatida taklif qilgan.|Ставка НДС 12 процентов. Предприниматели предложили альтернативу, если возврат НДС не станет проще: налог 6 процентов с оборота.|The VAT rate is 12 per cent. Business people have suggested a 6 per cent turnover tax as an alternative if VAT refunds don't become easier.
QQSni avtomatik qaytarish|Автоматический возврат НДС|Automatic VAT refunds
Soliq kodeksidagi o'zgarishlarga ko'ra, ayrim tadbirkorlarga QQS tekshiruvsiz ikki kun ichida qaytariladi, 10 mln so'mgacha bo'lgan summalar ham tekshiruvsiz qaytariladi. Xavfli belgilari bor korxonalarga cheklov qo'yiladi.|По изменениям в Налоговом кодексе некоторым предпринимателям НДС возвращают без проверки за два дня, суммы до 10 млн сумов тоже без проверки. Для компаний с признаками риска вводят ограничения.|Under changes to the Tax Code, some businesses get their VAT back within two days without an audit, and so do sums up to 10 million soums. Companies with risk signs face restrictions.
Fiskal shaffoflik|Фискальная прозрачность|Fiscal transparency
AQSh Davlat departamenti hisobotida O'zbekiston fiskal shaffoflik talablariga to'liq javob bermagan: yirik davlat korxonalarining qarzlari to'liq oshkor qilinmagan.|По докладу Госдепартамента США, Узбекистан не полностью отвечает требованиям фискальной прозрачности: долги крупных госкомпаний раскрыты не полностью.|In the US State Department's report, Uzbekistan did not fully meet the fiscal transparency requirements: the debts of large state companies were not fully disclosed.
Soliq stavkalari|Налоговые ставки|Tax rates
Soliq kodeksi yangi tahrirda qabul qilinganidan beri yetti yil davomida asosiy soliq stavkalarining birortasi oshirilmagan. 2027-yilda ham ular o'zgarmaydi.|За семь лет с принятия новой редакции Налогового кодекса ни одна основная ставка не повышалась. В 2027 году они тоже не изменятся.|In the seven years since the new Tax Code was adopted, none of the main tax rates has gone up. They won't change in 2027 either.
Dori va vaksinalar|Лекарства и вакцины|Medicines and vaccines
2027-yilgi budjet loyihasida dori vositalari va vaksinalarga ajratiladigan mablag' 2,3 trln so'mdan 4,8 trln so'mga oshadi.|В проекте бюджета 2027 года средства на лекарства и вакцины растут с 2,3 трлн до 4,8 трлн сумов.|In the draft 2027 budget the money for medicines and vaccines rises from 2.3 trillion to 4.8 trillion soums.
Hududlarga transfertlar|Трансферты регионам|Transfers to the regions
2027-yilda Iqtisodiyot va moliya vazirligiga ajratilgan 115,6 trln so'mning katta qismi tranzit: masalan, hududlar budjetiga 28,17 trln so'm transfert shu vazirlik orqali o'tadi.|Большая часть из 115,6 трлн сумов, выделенных Министерству экономики и финансов на 2027 год, — транзит: например, через министерство идут трансферты в бюджеты регионов, 28,17 трлн сумов.|Most of the 115.6 trillion soums given to the Ministry of Economy and Finance for 2027 only passes through it: for example, 28.17 trillion soums of transfers to regional budgets.
Nega daromad kamaymoqda?|Почему доходы падают?|Why is revenue falling?
Vazirlik 2027-yilda budjet daromadini 416 trln so'm deb kutmoqda, bu 2026-yildagidan 5,9 foiz kam. Sabablardan biri: oltin narxi ehtiyotkorlik bilan past olingan.|Министерство ждёт в 2027 году доходов бюджета на 416 трлн сумов, на 5,9 процента меньше, чем в 2026-м. Одна из причин: цену золота осторожно взяли низкой.|The ministry expects budget revenue of 416 trillion soums in 2027, 5.9 per cent less than in 2026. One reason: it assumed a cautiously low gold price.
Farg'onada ovoz berish to'xtatilgan edi|В Фергане голосование приостанавливали|Voting was suspended in Fergana
2026-yil 2-mavsumda Farg'ona shahrida ishchi komissiyalar loyihalarni asossiz rad etgani uchun ovoz berish vaqtincha cheklangan. Vazirlik talabi bilan loyihalar qayta ko'rib chiqilgach, ovoz berish tiklangan.|Во втором сезоне 2026 года в городе Фергане голосование временно ограничили: рабочие комиссии необоснованно отклоняли проекты. По требованию министерства проекты пересмотрели, и голосование возобновили.|In the second season of 2026 voting was restricted for a while in the city of Fergana because working commissions had rejected projects without grounds. After the ministry had the projects reviewed, voting was reopened.
Davlat tibbiy sug'urtasi|Государственное медицинское страхование|State health insurance
Davlat tibbiy sug'urtasi jamg'armasi 2020-yil 1-dekabrdan tashkil etilgan. Tizim 2021-yil 1-iyuldan Sirdaryo viloyatida tajriba-sinov tariqasida joriy etildi: shifoxonalar kafolatlangan paket bo'yicha ko'rsatilgan xizmat uchun jamg'arma bilan shartnoma asosida pul oladi.|Фонд государственного медицинского страхования создан с 1 декабря 2020 года. С 1 июля 2021 года систему в порядке эксперимента ввели в Сырдарьинской области: больницы по договору с фондом получают деньги за услуги гарантированного пакета.|The State Health Insurance Fund was set up on 1 December 2020. The system was introduced as a pilot in Sirdaryo region from 1 July 2021: hospitals have a contract with the fund and are paid for the services in the guaranteed package.
QQS va barqarorlik reytingi|НДС и рейтинг устойчивости|VAT and the stability rating
2026-yil 27-avgustdagi Prezident farmoni bilan to'langan QQSning bir qismini qaytarish tadbirkorning barqarorlik reytingidan qat'i nazar amalga oshiriladigan bo'ldi.|Указом Президента от 27 августа 2026 года часть уплаченного НДС возвращают независимо от рейтинга устойчивости предпринимателя.|Under a presidential decree of 27 August 2026, part of the VAT paid is refunded whatever the business's stability rating.
Iqtisodiyot va moliya vazirligi|Министерство экономики и финансов|Ministry of Economy and Finance
Soliq qo'mitasi|Налоговый комитет|Tax Committee
O'zA|УзА|UzA
Daryo|Daryo|Daryo
Kun.uz|Kun.uz|Kun.uz
Kursiv|Kursiv|Kursiv
UzDaily|UzDaily|UzDaily
CreditFlow|CreditFlow|CreditFlow
Anhor|Anhor|Anhor
Spot|Spot|Spot
Lex.uz: PQ-4890, 12.11.2020|Lex.uz: ПП-4890, 12.11.2020|Lex.uz: PQ-4890, 12 Nov 2020

Aksiz oshirildi|Акциз повышен|Excise raised
Asossiz moddalar qisqartirildi|Необоснованные статьи сокращены|Unjustified items cut
Asossiz to'lovlar to'xtatildi|Необоснованные платежи остановлены|Unjustified payments stopped
Avariya ta'miri|Аварийный ремонт|Emergency repairs
Avtomobil xaridiga moratoriy|Мораторий на покупку машин|Car purchase moratorium
Bog'iston tumaniga transfert|Трансферт Багистанскому району|Transfer to Bogiston district
Chegara posti va elektron navbat|Пограничный пост и электронная очередь|Border post and electronic queue
DXSH maktablar ijarasi|Аренда школ по ГЧП|PPP school rent
DXSH shifoxona ijarasi|Аренда больницы по ГЧП|PPP hospital rent
DXSH shifoxona ijarasi (tanlov bilan)|Аренда больницы по ГЧП (по конкурсу)|PPP hospital rent (after tender)
Dasturlar birlashtirildi|Программы объединены|Programmes merged
Davlat korxonasiga yordam|Помощь госкомпании|Aid to a state company
Davlat korxonasini sanatsiya qilish|Санация госкомпании|State company rescue
Dekabr xaridlari kamaydi|Декабрьских закупок меньше|Fewer December purchases
Depozitlar qaytarildi|Депозиты возвращены|Deposits returned
Dividend (yarmi)|Дивиденды (половина)|Dividend (half)
Dori, markazlashgan xarid|Лекарства, централизованная закупка|Medicines, central purchasing
Dori-darmon, zaxira jamg'armasidan|Лекарства, из Резервного фонда|Medicines, from the reserve fund
Ekologik to'lov|Экологический платёж|Environmental charge
Eksport imtiyozlari|Льготы экспортёрам|Exporters' tax breaks
Elektr tejaldi|Экономия электричества|Electricity saved
Energiya subsidiyasi|Энергетическая субсидия|Energy subsidy
Energiya subsidiyasi o'sdi|Энергетическая субсидия выросла|Energy subsidy up
Energiya subsidiyasi qisqardi|Энергетическая субсидия сократилась|Energy subsidy down
Eng kam pensiyalar|Минимальные пенсии|Lowest pensions
Erkin zona infratuzilmasi|Инфраструктура свободной зоны|Free zone infrastructure
Evrobond, dollarda|Евробонды в долларах|Eurobonds in dollars
Favqulodda ta'mir|Срочный ремонт|Urgent repairs
Ichimlik suvi loyihasi|Проект питьевой воды|Drinking water project
Ichimlik suvi loyihasi, imtiyozli kredit|Проект питьевой воды, льготный кредит|Drinking water project, soft loan
Ichki obligatsiyalar|Внутренние облигации|Domestic bonds
Ichki obligatsiyalar (yarim hajm)|Внутренние облигации (половина объёма)|Domestic bonds (half the amount)
Ichki obligatsiyalar, oldindan|Внутренние облигации, заранее|Domestic bonds, issued early
Ijtimoiy obyektlar|Социальные объекты|Social facilities
Imtiyozlar bekor qilindi|Льготы отменены|Tax breaks ended
Imtiyozlar qaytarildi|Льготы возвращены|Tax breaks paid back
Individual imtiyozlar to'xtatildi|Индивидуальные льготы прекращены|Individual tax breaks stopped
Individual qozonlarga subsidiya|Субсидия на домашние котлы|Home boiler subsidy
Investitsiya loyihalarini oldindan moliyalashtirish|Раннее финансирование инвестпроектов|Early funding of investment projects
Ipoteka subsidiyasi|Ипотечная субсидия|Mortgage subsidy
Ipoteka subsidiyasi qisqardi|Ипотечная субсидия сократилась|Mortgage subsidy cut
Issiqlik tarmoqlari dasturi|Программа тепловых сетей|Heating network programme
Jamg'arma mablag'i budjetga|Средства фонда в бюджет|Fund money to the budget
Jamg'armadan infratuzilmaga|Из фонда на инфраструктуру|From the fund to infrastructure
Jamg'armaga o'tkazildi|Перечислено в фонд|Moved to the fund
Kadrlar dasturi|Кадровая программа|Staff training programme
Kafolat bo'yicha to'lov|Платёж по гарантии|Guarantee payment
Kechiktirilgan to'lovlar|Отложенные платежи|Delayed payments
Kengaygan soliq bazasi|Расширенная налоговая база|Wider tax base
Kombinat dividendi|Дивиденды комбината|The combine's dividend
Limitdan tashqari qarz|Долг сверх лимита|Borrowing over the limit
Maktab ovqati arzonladi|Школьное питание подешевело|Cheaper school meals
Maosh va nafaqalar +20/25%|Зарплаты и пособия +20/25%|Salaries and benefits +20/25%
Maoshlar +10%|Зарплаты +10%|Salaries +10%
Mashina xaridi to'xtatildi|Покупка машин остановлена|Car purchase stopped
Mehmonxonalarga imtiyoz|Льгота гостиницам|Tax break for hotels
Mehmonxonalarga to'liq imtiyoz|Полная льгота гостиницам|Full tax break for hotels
Muhtojlarga kompensatsiya|Компенсация нуждающимся|Compensation for those in need
Nasos stansiyalari|Насосные станции|Pumping stations
Nasoslar almashtirilmoqda|Замена насосов|Replacing the pumps
Nasoslar uchun imtiyozli kredit|Льготный кредит на насосы|Soft loan for pumps
O'qituvchilar maoshi +15%|Зарплата учителей +15%|Teachers' salaries +15%
OTB favqulodda krediti|Экстренный кредит АБР|ADB emergency loan
Olis hududlar o'qituvchilariga ustama|Надбавка учителям отдалённых районов|Supplement for teachers in remote areas
Oltindan qo'shimcha tushum|Дополнительный доход от золота|Extra gold revenue
Pensiya indeksatsiyasi|Индексация пенсий|Pension indexation
Pensiya oshirildi|Пенсии повышены|Pensions raised
Pudratchilar qarzi yopildi|Долг подрядчикам закрыт|Contractors paid off
QQS 10 foiz|НДС 10 процентов|VAT at 10 per cent
QQS 11 foiz|НДС 11 процентов|VAT at 11 per cent
Qarzni oldindan qaytarish|Досрочный возврат долга|Early debt repayment
Qaytarilgan mablag'|Возвращённые средства|Money recovered
Qaytgan migrantlar uchun jamoat ishlari|Общественные работы для вернувшихся мигрантов|Public works for returning migrants
Qishki isitish transferti, mezon bo'yicha|Трансферт на зимнее отопление по нормативу|Winter heating transfer, by standard
Qishloq o'qituvchilariga ustama|Надбавка сельским учителям|Supplement for village teachers
Qo'shimcha o'quv binolari|Дополнительные учебные корпуса|Extra school buildings
Raqamli nazorat|Цифровой контроль|Digital control
Samarasiz dasturlar yopildi|Неэффективные программы закрыты|Ineffective programmes closed
Savdo o'sdi: bojxona tushumi|Торговля выросла: таможенные поступления|Trade up: customs revenue
Shoshilinch ichki obligatsiyalar|Срочные внутренние облигации|Emergency domestic bonds
Smetalar tozalandi|Сметы очищены|Estimates cleaned up
Soliq amnistiyasi|Налоговая амнистия|Tax amnesty
Soliq imtiyozlari qisqardi|Налоговых льгот меньше|Fewer tax breaks
Soliq ma'muriyatchiligi|Налоговое администрирование|Tax administration
Suv hisoblagichlari|Счётчики воды|Water meters
Suv tozalash qurilmalari|Водоочистные установки|Water treatment units
Suvni tejash subsidiyasi|Субсидия на экономию воды|Water-saving subsidy
Takror IT xaridlari to'xtatildi|Повторные ИТ-закупки прекращены|Duplicate IT purchases stopped
Tibbiy sug'urta kengaydi|Медстрахование расширено|Health insurance extended
Tibbiy sug'urta tariflari|Тарифы медстрахования|Health insurance rates
Tizimni yangilash|Обновление системы|System upgrade
To'lovlar kechiktirildi|Платежи отложены|Payments postponed
Transfertlar qoldiqqa qarab|Трансферты с учётом остатка|Transfers net of balances
Undirilgan mablag'|Взысканные средства|Money collected
Vaqtincha suv tozalash|Временная очистка воды|Temporary water treatment
Viloyatga budjet ssudasi|Бюджетная ссуда области|Budget loan to a region
Viloyatga qo'shimcha ulush|Дополнительная доля области|Extra share for a region
Xalqaro obligatsiya, so'mda|Международные облигации в сумах|International bonds in soums
Xaridlarda tejash|Экономия на закупках|Savings on purchases
Xedjlash xarajati|Расходы на хеджирование|Hedging cost
Xizmat avtomobillari|Служебные автомобили|Official cars
Yashil obligatsiya|Зелёные облигации|Green bonds
Yil oxiri xarajatlari|Расходы конца года|Year-end spending
Yil oxiridagi tejash|Экономия в конце года|Year-end savings
Yo'l loyihasi (pudratchi)|Проект дороги (подрядчик)|Road project (contractor)
Zavodga subsidiya|Субсидия заводу|Factory subsidy
Zilzila oqibatlari|Последствия землетрясения|Earthquake damage
Zilzila oqibatlarini bartaraf etish|Ликвидация последствий землетрясения|Earthquake recovery
`;
