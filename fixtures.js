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

// Competition metadata: label, short badge, colour class and default ticket portal.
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
const DAYS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

// Parse a "YYYY-MM-DD" string into a local Date (avoids timezone drift).
function parseDate(s) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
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

// Human date range, e.g. "Fri 10 July" or "Wed 2 – Sat 5 September".
function formatDateRange(fx) {
  const start = parseDate(fx.start);
  const end = parseDate(fx.end);
  const startStr = `${DAYS[start.getDay()]} ${ordinal(start.getDate())}`;
  if (fx.start === fx.end) {
    return `${startStr} ${MONTHS[start.getMonth()]}`;
  }
  const endStr = `${DAYS[end.getDay()]} ${ordinal(end.getDate())} ${MONTHS[end.getMonth()]}`;
  // If same month, only name the month once.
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

// Build one fixture card element.
function buildCard(fx) {
  const comp = COMPETITIONS[fx.comp] || {};
  const card = document.createElement("article");
  card.className = "fixture" + (isPast(fx) ? " is-past" : "");

  const gLabel = genderLabel(fx.gender);
  const teams = fx.away ? `${fx.home} v ${fx.away}` : fx.home;
  const ticketUrl = fx.ticket || comp.portal || "https://tickets.trentbridge.co.uk/";

  card.innerHTML = `
    <div class="fixture__date">
      <span class="fixture__daterange">${formatDateRange(fx)}</span>
      ${fx.time ? `<span class="fixture__time">${fx.time}</span>` : ""}
    </div>
    <div class="fixture__body">
      <div class="fixture__badges">
        <span class="badge badge--${fx.comp}">${comp.badge || comp.label || ""}</span>
        ${gLabel ? `<span class="badge badge--gender">${gLabel}</span>` : ""}
        ${fx.format ? `<span class="badge badge--format">${fx.format}</span>` : ""}
      </div>
      <h3 class="fixture__teams">${teams}</h3>
      ${fx.note ? `<p class="fixture__note">${fx.note}</p>` : ""}
    </div>
    <div class="fixture__action">
      <a class="ticket-btn" href="${ticketUrl}" target="_blank" rel="noopener noreferrer">
        Buy tickets <span aria-hidden="true">→</span>
      </a>
    </div>
  `;
  return card;
}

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
    list.appendChild(buildCard(fx));
  });
}

let currentFilter = "all";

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
  render();
}

document.addEventListener("DOMContentLoaded", init);
