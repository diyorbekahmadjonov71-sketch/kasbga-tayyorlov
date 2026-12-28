// Toshkentning hozirgi vaqti va ob-havosi (taksi va YPX): boshlash oynasidagi «Toshkent ob-havosi va vaqti» tugmasi yoqiq bo'lsa,
// o'yindagi yorug'lik Toshkent soatiga (UTC+5), yomg'ir, qor, bulut va tuman Open-Meteo ma'lumotiga qarab bo'ladi.
// Ma'lumot olinmasa (internet yo'q, artefakt yoki sahifa ruxsat bermaydi), kunlik rejadagi ob-havo va soat qoladi.
// Kesh har o'yinning o'z nusxasida (createTashkent), modul darajasida hech narsa saqlanmaydi.

const URL_ = "https://api.open-meteo.com/v1/forecast?latitude=41.3111&longitude=69.2797&current=temperature_2m,weather_code&timezone=Asia%2FTashkent";
const KEY = "mnj-toshkent-obhavo";

export const TW = {
  opt: ["Toshkent ob-havosi va vaqti", "Погода и время Ташкента", "Tashkent weather and time"],
  now: ["Toshkentda hozir", "Сейчас в Ташкенте", "Now in Tashkent"],
  fail: ["Toshkent ob-havosini olib bo'lmadi: kunlik rejadagi ob-havo", "Не удалось узнать погоду в Ташкенте: погода по плану дня", "Could not get the Tashkent weather: the day plan's weather"],
  kind: { "": ["ochiq havo", "ясно", "clear"], cloud: ["bulutli", "облачно", "cloudy"], fog: ["tuman", "туман", "fog"], rain: ["yomg'ir", "дождь", "rain"], snow: ["qor", "снег", "snow"] },
};

/** WMO weather code (Open-Meteo) to the game's weather: "" clear, cloud, fog, rain, snow */
export const kindOf = (c) => (c >= 71 && c <= 77) || c === 85 || c === 86 ? "snow" : (c >= 51 && c <= 67) || (c >= 80 && c <= 82) || c >= 95 ? "rain" : c === 45 || c === 48 ? "fog" : c >= 2 ? "cloud" : "";
/** minutes since midnight in Tashkent (UTC+5, no summer time) */
export const tashkentMin = (now = Date.now()) => (((now / 60000 + 300) % 1440) + 1440) % 1440;

/** test: off unless the address asks for it (?toshkent=1); a player: on unless switched off */
export function createTashkent({ test = false, fetch_ = (u, o) => fetch(u, o) } = {}) {
  let on = !test; try { const v = localStorage.getItem(KEY); if (v !== null && !test) on = v === "1"; if (test && /[?&]toshkent=1/.test(location.search)) on = true; } catch (e) {}
  const R = { data: null, at: 0, busy: null, gone: false,
    get on() { return on; }, set on(v) { on = !!v; try { localStorage.setItem(KEY, on ? "1" : "0"); } catch (e) {} },
    /** the weather now: { kind, temp, code, time }, or null; asks again after 20 minutes */
    async now(ms = 4500) {
      if (!on) return null; if (R.data && Date.now() - R.at < 20 * 60000) return R.data; if (R.busy) return R.busy;
      R.busy = (async () => { try { const c = new AbortController(), k = setTimeout(() => c.abort(), ms); const r = await fetch_(URL_, { signal: c.signal, cache: "no-store" }); clearTimeout(k); if (!r.ok) throw 0; const j = await r.json(), cur = j && j.current;
        if (!cur || typeof cur.weather_code !== "number") throw 0; R.data = { kind: kindOf(cur.weather_code), temp: cur.temperature_2m, code: cur.weather_code, time: String(cur.time || "").slice(11, 16) }; R.at = Date.now(); } catch (e) {} R.busy = null; return R.gone ? null : R.data; })();
      return R.busy;
    },
    /** what the day window says: «Now in Tashkent (Open-Meteo, 22:40): −1 °C, snow.» */
    line(t_) { const d = R.data; if (!d) return t_(TW.fail); const tp = `${d.temp < 0 ? "−" : ""}${Math.abs(Math.round(d.temp))} °C`; return `${t_(TW.now)} (Open-Meteo${d.time ? ", " + d.time : ""}): ${tp}, ${t_(TW.kind[d.kind])}.`; },
    /** the hour for the light, real minutes in Tashkent */
    hour() { return tashkentMin() / 60; },
    dispose() { R.gone = true; },
  };
  return R;
}
