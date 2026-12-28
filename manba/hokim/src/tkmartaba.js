// Taksi haydovchisining martabasi: tajriba ballari, darajalar va maqsadlar.
// Hafta tugasa yoki yangi o'yin boshlansa ham saqlanib qoladi (localStorage, haftaning o'z saqlanishidan alohida).
// Ballar va darajalar o'yin qoidasi, ular haqiqiy taksi xizmatidagi daraja emas.

const KEY = "mnj-taksi-martaba";
const T = {
  career: ["Martaba", "Карьера", "Career"], xp: ["tajriba bali", "очков опыта", "XP"], next: ["Keyingisi", "Следующий", "Next"], top: ["Eng yuqori daraja", "Высший уровень", "Top level"],
  goals: ["Maqsadlar", "Цели", "Goals"], done: ["bajarildi", "выполнено", "done"], up: ["Yangi daraja", "Новый уровень", "New level"], goal: ["Maqsad bajarildi", "Цель выполнена", "Goal done"],
  how: ["Tajriba bali: buyurtma +10, besh yulduzli safar +5, bajarilgan istak +5, jarimasiz kun +20, kunlik reja +30, maqsadlar uchun alohida. Bu o'yin qoidasi.", "Очки опыта: заказ +10, поездка на пять звёзд +5, выполненное пожелание +5, день без штрафов +20, дневной план +30, за цели отдельно. Это правило игры.", "XP: a ride +10, a five-star ride +5, a wish met +5, a day without fines +20, the daily goal +30, and more for goals. This is a game rule."],
  close: ["Yopish", "Закрыть", "Close"], dayXp: ["Tajriba bali", "Очки опыта", "XP"],
};
const LEVELS = [0, 60, 160, 320, 560, 900, 1350, 1900];
const TITLES = [
  ["Yangi haydovchi", "Новичок", "New driver"], ["Shahar haydovchisi", "Городской водитель", "City driver"], ["Tajribali haydovchi", "Опытный водитель", "Seasoned driver"], ["Ishonchli haydovchi", "Надёжный водитель", "Trusted driver"],
  ["Hurmatli haydovchi", "Уважаемый водитель", "Respected driver"], ["Ko'p yo'l ko'rgan", "Бывалый водитель", "Road veteran"], ["Ustoz haydovchi", "Наставник", "Mentor driver"], ["Shahar ustasi", "Мастер города", "Master of the city"],
];
/** one-time goals: what is counted, how many, the bonus */
const GOALS = [
  { id: "first", c: "rides", n: 1, xp: 20, t: ["Birinchi buyurtma", "Первый заказ", "The first ride"] },
  { id: "rides10", c: "rides", n: 10, xp: 40, t: ["10 ta buyurtma", "10 заказов", "10 rides"] },
  { id: "five5", c: "five", n: 5, xp: 40, t: ["5 ta besh yulduzli safar", "5 поездок на пять звёзд", "5 five-star rides"] },
  { id: "wish5", c: "wish", n: 5, xp: 50, t: ["Yo'lovchining 5 ta istagini bajarish", "Выполнить 5 пожеланий пассажиров", "Meet 5 passengers' wishes"] },
  { id: "deliv3", c: "deliv", n: 3, xp: 30, t: ["3 ta ovqat yetkazish", "3 доставки еды", "3 food deliveries"] },
  { id: "metan", c: "metan", n: 1, xp: 15, t: ["Metan quyish", "Заправиться метаном", "Fill up with methane"] },
  { id: "far", c: "far", n: 1, xp: 30, t: ["Uzoq «Komfort» buyurtmasi", "Дальний заказ «Комфорт»", "A long «Comfort» ride"] },
  { id: "plan", c: "plan", n: 1, xp: 30, t: ["Kunlik rejani bajarish", "Выполнить дневной план", "Reach the daily goal"] },
  { id: "clean3", c: "clean", n: 3, xp: 60, t: ["3 ta jarimasiz kun", "3 дня без штрафов", "3 days without fines"] },
  { id: "week", c: "week", n: 1, xp: 80, t: ["Butun haftani tugatish", "Закончить всю неделю", "Finish the whole week"] },
  { id: "rides50", c: "rides", n: 50, xp: 100, t: ["50 ta buyurtma", "50 заказов", "50 rides"] },
];

export function createCareer({ t_, li }) {
  let st = { xp: 0, n: {}, done: {} };
  try { const v = JSON.parse(localStorage.getItem(KEY) || "null"); if (v && typeof v.xp === "number") st = { xp: v.xp, n: v.n || {}, done: v.done || {} }; } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const levelOf = (xp) => { let k = 0; while (k + 1 < LEVELS.length && xp >= LEVELS[k + 1]) k++; return k; };
  const lvName = (k) => [`${k + 1}-daraja`, `${k + 1}-й уровень`, `Level ${k + 1}`][li()];
  /** XP and counters; gives what to tell the driver: [title, text] */
  const add = (xp, counts) => {
    const k0 = levelOf(st.xp), out = []; st.xp += xp;
    for (const c in counts) st.n[c] = (st.n[c] || 0) + counts[c];
    for (const g of GOALS) if (!st.done[g.id] && (st.n[g.c] || 0) >= g.n) { st.done[g.id] = true; st.xp += g.xp; out.push([t_(T.goal), `${t_(g.t)} · +${g.xp} ${t_(T.xp)}`]); }
    const k1 = levelOf(st.xp); if (k1 > k0) out.push([`${t_(T.up)}: ${lvName(k1)}`, t_(TITLES[k1])]);
    save(); return out;
  };
  const C = {
    get xp() { return st.xp; }, get level() { return levelOf(st.xp); }, get state() { return st; },
    /** a ride or a delivery is done */
    ride({ r, wishOk, far }) { return add(10 + (r >= 5 ? 5 : 0) + (wishOk ? 5 : 0), { rides: 1, five: r >= 5 ? 1 : 0, wish: wishOk ? 1 : 0, far: far ? 1 : 0 }); },
    deliv() { return add(10, { deliv: 1 }); },
    metan() { return add(0, { metan: 1 }); },
    /** the day is over: no fines, the daily goal, the last day of the week; xp of the day for the summary */
    day({ clean, plan, last }) { const xp = (clean ? 20 : 0) + (plan ? 30 : 0); return add(xp, { clean: clean ? 1 : 0, plan: plan ? 1 : 0, week: last ? 1 : 0 }); },
    /** the chip by the driver's name: level and how far to the next one */
    chip() { const k = levelOf(st.xp), a = LEVELS[k], b = LEVELS[k + 1]; return { k, text: lvName(k), pct: b ? (st.xp - a) / (b - a) * 100 : 100 }; },
    /** the window: level, the bar to the next, the goals */
    html() {
      const k = levelOf(st.xp), a = LEVELS[k], b = LEVELS[k + 1], pct = b ? (st.xp - a) / (b - a) * 100 : 100;
      return `<div class="yr">${t_(T.career).toUpperCase()}</div><h2>${lvName(k)} · ${t_(TITLES[k])}</h2>
        <div class="lvbar"><u style="width:${Math.round(pct)}%"></u></div><p class="sub">${b ? `${st.xp} / ${b} ${t_(T.xp)} · ${t_(T.next)}: ${t_(TITLES[k + 1])}` : `${st.xp} ${t_(T.xp)} · ${t_(T.top)}`}</p>
        <table>${GOALS.map((g) => { const d = !!st.done[g.id], n = Math.min(g.n, st.n[g.c] || 0); return `<tr class="${d ? "ok" : ""}"><td style="text-align:left">${d ? "✓ " : ""}${t_(g.t)}</td><td>${d ? t_(T.done) : `${n} / ${g.n}`}</td><td>+${g.xp}</td></tr>`; }).join("")}</table>
        <p class="sub">${t_(T.how)}</p><div class="acts"><button class="mbtn pri" data-v="ok">${t_(T.close)}</button></div>`;
    },
    T,
  };
  return C;
}
