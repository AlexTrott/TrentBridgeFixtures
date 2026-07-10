/*
 * Trent Bridge fixtures — data + rendering.
 *
 * ── HOW TO UPDATE ──────────────────────────────────────────────────────────
 * Every match lives in the FIXTURES array below. To add, remove or correct a
 * match, edit that one array — nothing else. Each entry looks like:
 *
 *   {
 *     start: "2026-08-05",          // first day, YYYY-MM-DD (required)
 *     end:   "2026-08-05",          // last day (same as start for one-day games)
 *     time:  "15:00",               // optional start time, 24h "HH:MM" (omit if unknown)
 *     comp:  "hundred",             // one of the keys in COMPETITIONS below
 *     format:"100-ball",            // free text shown as a tag: Test, 50-over, T20, 100-ball…
 *     gender:"double",              // "men" | "women" | "double" | "mixed"
 *     home:  "Trent Rockets",       // home / first team
 *     away:  "Birmingham Phoenix",  // opponent (or "" for finals with TBC teams)
 *     note:  "Men's & women's double-header",  // optional line under the teams
 *     ticket:"https://…"            // optional; falls back to the competition's portal
 *   }
 *
 * Data compiled from public sources (July 2026). Fixtures and ticket links can
 * change — always confirm on the official site before travelling or buying.
 */

// When the fixtures were last checked/edited. Update this when you edit the list.
const LAST_UPDATED = "2026-07-10";

// Competition metadata: label, short badge and default ticket portal.
const COMPETITIONS = {
  international: {
    label: "England International",
    badge: "Int'l",
    portal: "https://tickets.trentbridge.co.uk/",
  },
  hundred: {
    label: "The Hundred",
    badge: "The Hundred",
    portal: "https://www.thehundred.com/tickets",
  },
  blast: {
    label: "Vitality Blast",
    badge: "Blast",
    portal: "https://tickets.trentbridge.co.uk/",
  },
  odc: {
    label: "Metro Bank One-Day Cup",
    badge: "One-Day Cup",
    portal: "https://tickets.trentbridge.co.uk/",
  },
  championship: {
    label: "County Championship",
    badge: "Championship",
    portal: "https://tickets.trentbridge.co.uk/",
  },
};

/*
 * Every fixture AT TRENT BRIDGE from 10 July 2026 to the end of the season,
 * earliest first. Trent Bridge only — no away games or other grounds.
 */
const FIXTURES = [
  {
    start: "2026-07-10", end: "2026-07-10", time: "14:30",
    comp: "blast", format: "T20", gender: "women",
    home: "The Blaze", away: "Somerset",
    note: "Women's Vitality Blast — part of the double-header",
  },
  {
    start: "2026-07-10", end: "2026-07-10", time: "18:30",
    comp: "blast", format: "T20", gender: "men",
    home: "Notts Outlaws", away: "Somerset",
    note: "Final Blast group night — double-header with The Blaze",
  },
  {
    start: "2026-07-26", end: "2026-07-26",
    comp: "hundred", format: "100-ball", gender: "double",
    home: "Trent Rockets", away: "London Spirit",
    note: "Men's & women's double-header",
  },
  {
    start: "2026-07-28", end: "2026-07-28", time: "11:00",
    comp: "odc", format: "50-over", gender: "men",
    home: "Notts Outlaws", away: "Leicestershire Foxes",
  },
  {
    start: "2026-08-02", end: "2026-08-02",
    comp: "hundred", format: "100-ball", gender: "double",
    home: "Trent Rockets", away: "Sunrisers (Leeds)",
    note: "Men's & women's double-header",
  },
  {
    start: "2026-08-05", end: "2026-08-05",
    comp: "hundred", format: "100-ball", gender: "double",
    home: "Trent Rockets", away: "Birmingham Phoenix",
    note: "Men's & women's double-header",
  },
  {
    start: "2026-08-09", end: "2026-08-09", time: "11:00",
    comp: "odc", format: "50-over", gender: "men",
    home: "Notts Outlaws", away: "Gloucestershire",
    note: "Date to be confirmed — check before travelling",
  },
  {
    start: "2026-08-10", end: "2026-08-10",
    comp: "hundred", format: "100-ball", gender: "double",
    home: "Trent Rockets", away: "Southern Brave",
    note: "Men's & women's double-header",
  },
  {
    start: "2026-09-02", end: "2026-09-05", time: "11:00",
    comp: "championship", format: "First-class (4 days)", gender: "men",
    home: "Nottinghamshire", away: "Leicestershire",
  },
  {
    start: "2026-09-08", end: "2026-09-11", time: "11:00",
    comp: "championship", format: "First-class (4 days)", gender: "men",
    home: "Nottinghamshire", away: "Hampshire",
  },
  {
    start: "2026-09-20", end: "2026-09-20", time: "11:00",
    comp: "odc", format: "50-over final", gender: "men",
    home: "Final", away: "",
    note: "Metro Bank One-Day Cup Final — hosted at Trent Bridge (teams TBC)",
  },
  {
    start: "2026-09-24", end: "2026-09-27", time: "11:00",
    comp: "championship", format: "First-class (4 days)", gender: "men",
    home: "Nottinghamshire", away: "Yorkshire",
  },
];

/* ── Rendering ─────────────────────────────────────────────────────────────
 * Everything below turns the data above into the page. You normally won't need
 * to touch it just to update fixtures.
 */

const MONTHS = ["January","February","March","April","May","June",
  "July","August","September","October","November","December"];
const MONTHS_SHORT = ["Jan","Feb","Mar","Apr","May","Jun",
  "Jul","Aug","Sep","Oct","Nov","Dec"];
const DAYS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const DAYS_LONG = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

// Parse a "YYYY-MM-DD" string into a local Date (avoids timezone drift).
function parseDate(s) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}

// Local Date for a fixture's first ball: start date + time (11:00 if unknown).
function startDateTime(fx) {
  const d = parseDate(fx.start);
  const [h, min] = (fx.time || "11:00").split(":").map(Number);
  d.setHours(h, min, 0, 0);
  return d;
}

function todayMidnight() {
  const t = new Date();
  return new Date(t.getFullYear(), t.getMonth(), t.getDate());
}

// Ordinal suffix: 1 -> "1st", 2 -> "2nd", etc.
function ordinal(n) {
  const s = ["th", "st", "nd", "rd"], v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

// "14:30" -> "2.30pm", "11:00" -> "11am"
function formatTime(t) {
  if (!t) return "";
  let [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  h = h % 12 || 12;
  return m ? `${h}.${String(m).padStart(2, "0")}${suffix}` : `${h}${suffix}`;
}

// Human date range for prose, e.g. "Friday 10th July" or "Wed 2nd – Sat 5th September".
function formatDateRange(fx) {
  const start = parseDate(fx.start);
  const end = parseDate(fx.end);
  if (fx.start === fx.end) {
    return `${DAYS_LONG[start.getDay()]} ${ordinal(start.getDate())} ${MONTHS[start.getMonth()]}`;
  }
  const startStr = `${DAYS[start.getDay()]} ${ordinal(start.getDate())}`;
  const endStr = `${DAYS[end.getDay()]} ${ordinal(end.getDate())} ${MONTHS[end.getMonth()]}`;
  if (start.getMonth() === end.getMonth()) {
    return `${startStr} – ${endStr}`;
  }
  return `${startStr} ${MONTHS[start.getMonth()]} – ${endStr}`;
}

function genderLabel(g) {
  return { men: "Men's", women: "Women's", double: "Men's & Women's", mixed: "" }[g] || "";
}

// A fixture is "past" once its final day has finished.
function isPast(fx) {
  return parseDate(fx.end) < todayMidnight();
}

// Which filter categories a fixture belongs to.
function matchesFilter(fx, filter) {
  if (filter === "all") return true;
  if (filter === "womens") return fx.gender === "women" || fx.gender === "double";
  return fx.comp === filter;
}

function ticketUrlFor(fx) {
  const comp = COMPETITIONS[fx.comp] || {};
  return fx.ticket || comp.portal || "https://tickets.trentbridge.co.uk/";
}

// "Team A v Team B" with a styled separator, or just the name for TBC finals.
function teamsMarkup(fx) {
  return fx.away
    ? `${fx.home} <span class="vs">v</span> ${fx.away}`
    : fx.home;
}

function badgesMarkup(fx) {
  const comp = COMPETITIONS[fx.comp] || {};
  const gLabel = genderLabel(fx.gender);
  return `
    <span class="badge">${comp.badge || comp.label || ""}</span>
    ${gLabel ? `<span class="badge badge--gender">${gLabel}</span>` : ""}
    ${fx.format ? `<span class="badge badge--format">${fx.format}</span>` : ""}
  `;
}

/* ── Hero stats ── */
function renderStats() {
  const upcoming = FIXTURES.filter((fx) => !isPast(fx));
  const dayCount = upcoming.reduce((sum, fx) => {
    const days = (parseDate(fx.end) - parseDate(fx.start)) / 86400000 + 1;
    return sum + days;
  }, 0);
  const comps = new Set(upcoming.map((fx) => fx.comp));
  document.getElementById("stat-matches").textContent = upcoming.length;
  document.getElementById("stat-days").textContent = dayCount;
  document.getElementById("stat-comps").textContent = comps.size;
}

/* ── "Next up" featured card with live countdown ── */
let countdownTimer = null;

function renderNextUp() {
  const host = document.getElementById("next-up-card");
  if (!host) return;
  const upcoming = FIXTURES
    .filter((fx) => !isPast(fx))
    .sort((a, b) => startDateTime(a) - startDateTime(b));
  if (upcoming.length === 0) {
    host.innerHTML = "";
    return;
  }

  // Prefer the next fixture that hasn't started; fall back to one in progress.
  const now = new Date();
  const next = upcoming.find((fx) => startDateTime(fx) > now) || upcoming[0];
  const inProgress = startDateTime(next) <= now;

  host.innerHTML = `
    <article class="next-card">
      <div class="next-card__main">
        <p class="next-card__label">${inProgress ? "Matchday — happening now" : "Next up at Trent Bridge"}</p>
        <h2 class="next-card__teams">${teamsMarkup(next)}</h2>
        <p class="next-card__meta">
          <strong>${formatDateRange(next)}</strong>${next.time ? `, first ball ${formatTime(next.time)}` : ""}${next.note ? ` — ${next.note}` : ""}
        </p>
        <div class="next-card__badges">${badgesMarkup(next)}</div>
      </div>
      <div class="next-card__side">
        <div id="countdown-slot"></div>
        <a class="ticket-btn ticket-btn--gold" href="${ticketUrlFor(next)}" target="_blank" rel="noopener noreferrer">
          Buy tickets <span class="arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  `;

  const slot = document.getElementById("countdown-slot");
  if (countdownTimer) clearInterval(countdownTimer);

  const target = startDateTime(next);
  function tick() {
    const diff = target - new Date();
    if (diff <= 0) {
      slot.innerHTML = `<p class="matchday-flash">It's matchday!</p>`;
      clearInterval(countdownTimer);
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor(diff / 3600000) % 24;
    const m = Math.floor(diff / 60000) % 60;
    const s = Math.floor(diff / 1000) % 60;
    const cell = (num, unit) => `
      <span class="countdown__cell">
        <span class="countdown__num">${String(num).padStart(2, "0")}</span>
        <span class="countdown__unit">${unit}</span>
      </span>`;
    slot.innerHTML = `
      <div class="countdown" role="timer" aria-label="Countdown to first ball">
        ${cell(d, "days")}<span class="countdown__sep">:</span>
        ${cell(h, "hrs")}<span class="countdown__sep">:</span>
        ${cell(m, "min")}<span class="countdown__sep">:</span>
        ${cell(s, "sec")}
      </div>`;
  }
  tick();
  countdownTimer = setInterval(tick, 1000);
}

/* ── Fixture cards ── */
function buildCard(fx) {
  const card = document.createElement("article");
  card.className = "fixture will-reveal" + (isPast(fx) ? " is-past" : "");

  const start = parseDate(fx.start);
  const end = parseDate(fx.end);
  const multiDay = fx.start !== fx.end;
  const dayNum = multiDay
    ? `${start.getDate()}<span class="range-sep">–</span>${end.getDate()}`
    : `${start.getDate()}`;
  const dow = multiDay
    ? `${DAYS[start.getDay()]} – ${DAYS[end.getDay()]}`
    : DAYS_LONG[start.getDay()];

  card.innerHTML = `
    <div class="fixture__date">
      <span class="fixture__dow">${dow}</span>
      <span class="fixture__daynum">${dayNum}</span>
      <span class="fixture__month">${MONTHS_SHORT[start.getMonth()]} ${start.getFullYear()}</span>
      ${fx.time ? `<span class="fixture__time">First ball ${formatTime(fx.time)}</span>` : ""}
    </div>
    <div class="fixture__body">
      <div class="fixture__badges">${badgesMarkup(fx)}</div>
      <h3 class="fixture__teams">${teamsMarkup(fx)}</h3>
      ${fx.note ? `<p class="fixture__note">${fx.note}</p>` : ""}
    </div>
    <div class="fixture__action">
      <a class="ticket-btn" href="${ticketUrlFor(fx)}" target="_blank" rel="noopener noreferrer">
        Buy tickets <span class="arrow" aria-hidden="true">→</span>
      </a>
    </div>
  `;
  return card;
}

// Fade cards in as they scroll into view.
const revealObserver = ("IntersectionObserver" in window)
  ? new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in-view");
          revealObserver.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -6% 0px" })
  : null;

// Render the fixtures list for the current filter + past toggle.
function render() {
  const list = document.getElementById("fixtures");
  const empty = document.getElementById("empty");
  const showPast = document.getElementById("show-past").checked;
  list.innerHTML = "";

  const visible = FIXTURES
    .filter((fx) => matchesFilter(fx, currentFilter))
    .filter((fx) => showPast || !isPast(fx))
    .sort((a, b) => parseDate(a.start) - parseDate(b.start));

  if (visible.length === 0) {
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  // Group by "Month Year".
  let currentGroup = null;
  visible.forEach((fx) => {
    const d = parseDate(fx.start);
    const group = `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
    if (group !== currentGroup) {
      currentGroup = group;
      const h = document.createElement("h2");
      h.className = "month-heading";
      h.textContent = group;
      list.appendChild(h);
    }
    const card = buildCard(fx);
    list.appendChild(card);
    if (revealObserver) revealObserver.observe(card);
    else card.classList.add("in-view");
  });
}

let currentFilter = "all";

/* ── Theme toggle ── */
function initTheme() {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const current = document.documentElement.dataset.theme || (prefersDark ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("tb-theme", next);
  });
}

// Wire up filters, the past-matches toggle and the "last updated" stamp.
function init() {
  const stamp = document.getElementById("last-updated");
  if (stamp) {
    const d = parseDate(LAST_UPDATED);
    stamp.textContent = `${DAYS[d.getDay()]} ${ordinal(d.getDate())} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
  }

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
      currentFilter = btn.dataset.filter;
      render();
    });
  });

  document.getElementById("show-past").addEventListener("change", render);

  initTheme();
  renderStats();
  renderNextUp();
  render();
}

document.addEventListener("DOMContentLoaded", init);
