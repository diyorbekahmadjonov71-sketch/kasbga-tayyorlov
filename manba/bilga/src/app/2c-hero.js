// ---------- home page hero: plain, like the sections below it ----------
const heroPlain = () => `<section class="band hs"><div class="wrap">
 <h1>Sinovdan — tanlovga</h1>
 <div class="acts">${ME ? `<a class="btn pri" href="${homeOf(ME)}">Kabinetga o'tish</a>` : `<a class="btn pri" href="#/royxat">Bepul boshlash</a>`}</div>
 <ul class="ticks">${["100% onlayn va uydan turib", "Real ish vazifalari", "Mentor bahosi va sertifikat"].map(t => `<li>${IC.check}${t}</li>`).join("")}</ul>
</div></section>`;
