/* 9:14 — The First Hour
   Two games, bilingual (EN/FR), phone-first. No form, no backend, nothing stored.
   Game #1: malicious attachment, first-hour triage (branching, 5 decisions, meters).
   Game #2: compromised treasurer email, hands-on desk (facts only, writing on paper). */

const $ = (sel, root = document) => root.querySelector(sel);

const esc = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[char]));

let lang = localStorage.getItem("ngogame.lang");
if (!lang || !CONTENT[lang]) {
  lang = navigator.language && navigator.language.toLowerCase().startsWith("fr") ? "fr" : "en";
}

const c = () => CONTENT[lang];
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

const state = {
  mode: "player",
  game: null,
  g1: { phase: "intro", i: 0, answers: [] },
  g2: { started: false, modal: null, task: "a", picked: [], checked: false, revealed: {}, seen: {} },
};

let routeKey = null;
let ticker = null;

/* ---------- Routing ---------- */

const GAME_ALIASES = {
  game1: "game1",
  game2: "game2",
  phishing: "game1",
  laptop: "game2",
  log: "game2",
};

function readRoute() {
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  if (!parts.length) return { name: "home" };
  if (parts[0] === "demo") return { name: "demo" };
  if (parts[0] === "presenter" && parts[1] && GAME_ALIASES[parts[1]]) {
    return { name: "game", id: GAME_ALIASES[parts[1]], mode: "presenter" };
  }
  if (GAME_ALIASES[parts[0]] && parts.length === 1) {
    return { name: "game", id: GAME_ALIASES[parts[0]], mode: "player" };
  }
  return { name: "home" };
}

function navigate(path = "") {
  const target = path ? `#/${path}` : "#/";
  if (location.hash === target) {
    render();
    return;
  }
  location.hash = target;
}

function resetGame(id, mode) {
  state.game = id;
  state.mode = mode;
  state.g1 = { phase: "intro", i: 0, answers: [] };
  state.g2 = { started: false, modal: null, task: "a", picked: [], checked: false, revealed: {}, seen: {} };
}

/* ---------- Chrome ---------- */

function syncChrome() {
  const ui = c().ui;
  document.documentElement.lang = lang;
  const map = {
    "#brand-sub": ui.brandSubtitle,
    "#nav-home": ui.navHome,
    "#nav-game1": ui.navGame1,
    "#nav-game2": ui.navGame2,
    "#footer-text": ui.footer,
  };
  Object.entries(map).forEach(([selector, text]) => {
    const el = $(selector);
    if (el) el.textContent = text;
  });
  document.querySelectorAll(".lang button").forEach((button) => {
    const active = button.dataset.lang === lang;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

/* ---------- Shared UI ---------- */

function cueBlock(text) {
  if (state.mode !== "presenter" || !text) return "";
  return `<div class="cue"><strong>${esc(c().common.cueLabel)}</strong> ${esc(text)}</div>`;
}

function modeBadge() {
  const common = c().common;
  return `<span class="badge ${state.mode === "presenter" ? "presenter" : ""}">${
    state.mode === "presenter" ? common.presenterBadge : common.playerBadge
  }</span>`;
}

function gameLabel() {
  return state.game === "game2" ? c().g2 : c().g1;
}

function gameButtons(id) {
  return `
    <div class="btn-row">
      <button class="primary" data-action="go" data-path="presenter/${id}">${c().common.presenter}</button>
      <button class="secondary" data-action="go" data-path="${id}">${c().common.player}</button>
    </div>
  `;
}

/* ---------- Home and demo ---------- */

function homeView() {
  const ui = c().ui;
  const { g1, g2 } = c();

  return `
    <section class="hero">
      <p class="eyebrow">${ui.homeEyebrow}</p>
      <h1>${ui.homeTitle}</h1>
      <p class="lede">${ui.homeLede}</p>
      <p class="core">${ui.homeCore}</p>
    </section>

    <div class="grid">
      <article class="card">
        <span class="tag">${esc(g1.label)}</span>
        <h2>${esc(g1.title)}</h2>
        <p>${esc(g1.subtitle)}</p>
        <p class="card-note">${esc(g1.cardNote)}</p>
        ${gameButtons("game1")}
      </article>

      <article class="card">
        <span class="tag good">${esc(g2.label)}</span>
        <h2>${esc(g2.title)}</h2>
        <p>${esc(g2.subtitle)}</p>
        <p class="card-note">${esc(g2.cardNote)}</p>
        ${gameButtons("game2")}
      </article>
    </div>

    <p class="hint">${ui.homeNoAccount}</p>

    <div class="btn-row">
      <button class="ghost" data-action="go" data-path="demo">${ui.demoLink}</button>
    </div>
  `;
}

function demoView() {
  const common = c().common;
  const { g1, g2 } = c();
  const base = location.origin + location.pathname;
  const rows = [
    ["game1", `${g1.label} — ${common.player}`],
    ["presenter/game1", `${g1.label} — ${common.presenter}`],
    ["game2", `${g2.label} — ${common.player}`],
    ["presenter/game2", `${g2.label} — ${common.presenter}`],
  ];

  return `
    <p class="eyebrow">${common.demoTitle}</p>
    <h1>${common.demoTitle}</h1>
    <p class="lede">${common.demoText}</p>

    <div class="demo-list">
      ${rows
        .map(([path, label]) => {
          const url = `${base}#/${path}`;
          return `
            <div class="demo-row">
              <div class="demo-meta">
                <strong>${esc(label)}</strong>
                <code class="demo-url">${esc(url)}</code>
              </div>
              <button class="secondary copy-btn" data-action="copy" data-copy="${esc(url)}">${common.copy}</button>
            </div>
          `;
        })
        .join("")}
    </div>

    <div class="btn-row">
      <button class="ghost" data-action="go" data-path="">${common.backHome}</button>
    </div>
  `;
}

/* ---------- Game #1: first-hour triage ---------- */

function g1Meters() {
  const meters = { privacy: 80, grant: 80, systems: 80 };
  state.g1.answers.forEach((optionId, index) => {
    const stage = c().g1.stages[index];
    const option = stage && stage.options.find((item) => item.id === optionId);
    if (!option) return;
    Object.keys(meters).forEach((key) => {
      meters[key] += (option.impact && option.impact[key]) || 0;
    });
  });
  Object.keys(meters).forEach((key) => {
    meters[key] = clamp(meters[key], 0, 100);
  });
  return meters;
}

function g1Score() {
  return state.g1.answers.reduce((total, optionId, index) => {
    const stage = c().g1.stages[index];
    const option = stage && stage.options.find((item) => item.id === optionId);
    return total + (option ? option.points : 0);
  }, 0);
}

function bestOption(stage) {
  return stage.options.reduce((best, option) => (option.points > best.points ? option : best), stage.options[0]);
}

function verdictClass(verdict) {
  return verdict === "good" ? "good" : verdict === "partial" ? "partial" : "bad";
}

function metersView() {
  const g1 = c().g1;
  const meters = g1Meters();
  return `
    <div class="meters" aria-label="${esc(g1.introHowTitle)}">
      ${g1.meters
        .map((meter) => {
          const value = meters[meter.id];
          const level = value < 40 ? "low" : value < 70 ? "mid" : "high";
          return `
            <div class="meter ${level}">
              <span>${esc(meter.label)}</span>
              <strong>${value}<small>/100</small></strong>
              <div class="meter-bar"><i data-meter-fill="${value}"></i></div>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function g1IntroView() {
  const g1 = c().g1;
  return `
    <div class="meta">
      ${modeBadge()}
      <span>${esc(g1.label)} · ${esc(g1.subtitle)}</span>
    </div>

    <p class="eyebrow">${esc(g1.label)}</p>
    <h1>${esc(g1.title)}</h1>

    <div class="scenario-context">
      <p class="eyebrow">${esc(g1.introTitle)}</p>
      <p>${g1.introBody}</p>
    </div>

    <h2>${esc(g1.introHowTitle)}</h2>
    <ul class="summary-list">
      ${g1.introHow.map((item) => `<li><span>${esc(item)}</span></li>`).join("")}
    </ul>

    <p class="hint">${g1.introNote}</p>

    <div class="btn-row">
      <button class="primary" data-action="g1-start">${esc(g1.start)}</button>
      <button class="ghost" data-action="go" data-path="">${c().common.backHome}</button>
    </div>
  `;
}

function g1SceneHead(stage) {
  return `
    <div class="scene-head">
      <strong>${esc(stage.frame.title)}</strong>
      <span>${esc(stage.frame.sub)}</span>
    </div>
  `;
}

function hot(stage, id, x, y, cls = "") {
  const option = stage.options.find((item) => item.id === id);
  if (!option) return "";
  const chosenId = state.g1.answers[state.g1.i];
  const best = bestOption(stage);
  const chosen = Boolean(chosenId);
  let stateCls = "";
  let mark = "";
  if (chosen) {
    if (option.id === best.id) {
      stateCls = "correct";
      mark = "✓";
    } else if (option.id === chosenId) {
      stateCls = "wrong";
      mark = "✗";
    }
  }
  return `
    <button class="hot ${cls} ${stateCls}" style="--x:${x}%; --y:${y}%"
      data-action="g1-choose" data-id="${option.id}" ${chosen ? "disabled" : ""}>
      <span class="hot-icon" aria-hidden="true">${option.icon}</span>
      <span class="hot-label">${esc(option.short)}<small>${esc(option.where)}</small></span>
      ${option.preview ? `<span class="hot-preview">${esc(option.preview)}</span>` : ""}
      ${mark ? `<span class="hot-mark" aria-hidden="true">${mark}</span>` : ""}
    </button>
  `;
}

function miniMail(stage) {
  return `
    <div class="mini mini-mail">
      <div class="mini-deco" aria-hidden="true">
        <div class="mini-wall">
          <span class="mini-clock">${esc(stage.clock)}</span>
          <span class="mini-poster"><b>🛡️</b><em>9:14</em></span>
        </div>
        <div class="mini-surface"></div>
        <div class="mini-laptop">
          <div class="mini-screen">
            <div class="mock-window">
              <div class="mock-bar"><i></i><i></i><i></i><span>${esc(stage.frame.title)}</span></div>
              <div class="mock-mail">
                <span class="mock-from">${esc(stage.frame.title)}</span>
                <span class="mock-line"></span>
                <span class="mock-line short"></span>
                <span class="mock-line"></span>
                <span class="mock-line short"></span>
                <span class="mock-line"></span>
              </div>
              <div class="mock-toolbar"><b></b><b></b><b></b></div>
            </div>
            <div class="mock-files">
              <b class="mock-drive">S:\</b>
              <span>Rapport_2025.pdf<em>.locked</em></span>
              <span>Budget_2026.xlsx<em>.locked</em></span>
              <span>Bénéficiaires.csv<em>.locked</em></span>
              <span>Photos_2026.zip<em>.locked</em></span>
              <span class="done">Compte_rendu.docx</span>
              <span class="done">Statuts_ASBL.pdf</span>
              <span class="done">Photos_AG_2025</span>
            </div>
          </div>
          <div class="mini-base"></div>
        </div>
        <div class="mini-keyboard"></div>
        <span class="mini-mug">☕</span>
      </div>
      <div class="mini-objects">
        ${hot(stage, "a", 86, 68)}
        ${hot(stage, "b", 20, 46)}
        ${hot(stage, "c", 40, 18)}
        ${hot(stage, "d", 34, 64)}
      </div>
    </div>
  `;
}

function miniRansom(stage) {
  return `
    <div class="mini mini-ransom">
      <div class="mini-deco" aria-hidden="true">
        <div class="mini-wall dark"><span class="mini-clock">${esc(stage.clock)}</span></div>
        <div class="mini-surface"></div>
        <div class="mini-laptop">
          <div class="mini-screen ransom-screen">
            <strong>${esc(stage.frame.title)}</strong>
            <span class="ransom-timer">48:00:00</span>
            <em>${esc(stage.frame.sub)}</em>
          </div>
          <div class="mini-base"></div>
        </div>
        <div class="mini-router"><i></i><i></i><b></b></div>
        <span class="mini-mug">☕</span>
      </div>
      <div class="mini-objects">
        ${hot(stage, "a", 85, 50)}
        ${hot(stage, "b", 50, 81)}
        ${hot(stage, "c", 15, 78)}
        ${hot(stage, "d", 50, 64)}
      </div>
    </div>
  `;
}

function miniOffice(stage) {
  return `
    <div class="mini mini-office">
      <div class="mini-deco" aria-hidden="true">
        <div class="mini-wall">
          <span class="mini-clock">${esc(stage.clock)}</span>
          <div class="mini-calendar"><span>16</span><i></i></div>
        </div>
        <div class="mini-surface"></div>
        <div class="mini-laptop">
          <div class="mini-screen">
            <div class="mock-window mock-compose">
              <div class="mock-bar"><i></i><i></i><i></i><span>…</span></div>
              <div class="mock-mail">
                <span class="mock-line short"></span>
                <span class="mock-line"></span>
                <span class="mock-line"></span>
                <span class="mock-line short"></span>
              </div>
            </div>
            <div class="mock-chat">
              <b></b>
              <span></span>
              <span class="in"></span>
              <span></span>
              <span class="in"></span>
            </div>
          </div>
          <div class="mini-base"></div>
        </div>
        <div class="mini-keyboard"></div>
        <span class="mini-mug">☕</span>
      </div>
      <div class="mini-objects">
        ${hot(stage, "a", 82, 68)}
        ${hot(stage, "b", 30, 62)}
        ${hot(stage, "c", 86, 18)}
        ${hot(stage, "d", 60, 34)}
      </div>
    </div>
  `;
}

function miniLog(stage) {
  return `
    <div class="mini mini-log">
      <div class="mini-deco" aria-hidden="true">
        <div class="mini-wall">
          <span class="mini-clock">${esc(stage.clock)}</span>
          <span class="mini-note">${esc(stage.frame.title)}</span>
        </div>
        <div class="mini-surface"></div>
        <span class="mini-pen"></span>
      </div>
      <div class="mini-objects">
        ${hot(stage, "a", 26, 45, "hot-paper")}
        ${hot(stage, "b", 74, 42, "hot-paper")}
        ${hot(stage, "c", 26, 77, "hot-paper")}
        ${hot(stage, "d", 74, 74, "hot-paper")}
      </div>
    </div>
  `;
}

function miniBoard(stage) {
  return `
    <div class="mini mini-board">
      <div class="mini-deco" aria-hidden="true">
        <div class="mini-cork"><span class="mini-clock">${esc(stage.clock)}</span></div>
      </div>
      <div class="mini-objects">
        ${hot(stage, "a", 25, 34, "hot-card")}
        ${hot(stage, "b", 75, 31, "hot-card")}
        ${hot(stage, "c", 25, 74, "hot-card")}
        ${hot(stage, "d", 75, 71, "hot-card")}
      </div>
    </div>
  `;
}

function g1Scene(stage) {
  const scenes = {
    mail: miniMail,
    ransom: miniRansom,
    phone: miniOffice,
    log: miniLog,
    board: miniBoard,
  };
  return (scenes[stage.frame.kind] || miniMail)(stage);
}

function g1StageView() {
  const g1 = c().g1;
  const stage = g1.stages[state.g1.i];
  const answerId = state.g1.answers[state.g1.i];
  const chosen = stage.options.find((option) => option.id === answerId);

  return `
    <div class="meta">
      ${modeBadge()}
      <span>${esc(g1.label)} · ${esc(stage.step)} · ${esc(stage.ref)}</span>
    </div>

    <div class="g1-head">
      <div>
        <p class="eyebrow">${esc(g1.stageOf.replace("{n}", String(state.g1.i + 1)))}</p>
        <h1>${esc(stage.minute)} · ${esc(stage.step)}</h1>
      </div>
      ${
        chosen
          ? ""
          : `<div class="timer" data-timer-wrap>
               <span class="timer-label">${esc(g1.clockTitle)}</span>
               <strong class="timer-value" data-timer>00:30</strong>
               <span class="timer-hint" data-timer-label>${esc(g1.voteHint)}</span>
             </div>`
      }
    </div>

    ${metersView()}

    <div class="scenario-context">
      <p class="eyebrow">${esc(stage.clock)} · ${esc(stage.step)}</p>
      <p>${esc(stage.scene)}</p>
    </div>

    <h2 class="prompt">${esc(stage.question)}</h2>

    ${cueBlock(stage.cue)}

    ${g1SceneHead(stage)}
    ${g1Scene(stage)}
    <p class="stage-ui-hint">${esc(g1.pickHint)}</p>

    ${
      chosen
        ? `
          <div class="feedback ${verdictClass(chosen.verdict)}">
            <strong>${esc(c().common[chosen.verdict])} · ${chosen.points} ${esc(c().common.points)}</strong>
            <p>${esc(chosen.feedback)}</p>
            <p class="feedback-detail"><em>${esc(g1.youPicked)}</em> ${esc(chosen.label)}</p>
          </div>
          <div class="btn-row">
            <button class="primary" data-action="g1-next">
              ${state.g1.i + 1 < g1.stages.length ? esc(c().common.next) : esc(g1.debrief.title)}
            </button>
          </div>
        `
        : ""
    }

    <div class="btn-row">
      <button class="ghost" data-action="go" data-path="">${c().common.backHome}</button>
    </div>
  `;
}

function g1DebriefView() {
  const g1 = c().g1;
  const common = c().common;
  const score = g1Score();

  return `
    <div class="meta">
      ${modeBadge()}
      <span>${esc(g1.label)} · ${esc(g1.subtitle)}</span>
    </div>

    <p class="eyebrow">${esc(g1.label)} · ${esc(g1.debrief.scoreLabel)}</p>
    <h1>${esc(g1.debrief.title)}</h1>
    <p class="lede">${esc(g1.debrief.lede)}</p>
    <p class="score-big">${score}<small> / 100</small></p>

    ${metersView()}

    <h2>${esc(g1.debrief.pathTitle)}</h2>
    <ul class="summary-list">
      ${g1.stages
        .map((stage, index) => {
          const optionId = state.g1.answers[index];
          const option = stage.options.find((item) => item.id === optionId);
          if (!option) return "";
          return `
            <li class="stacked">
              <span><strong>${esc(stage.minute)} · ${esc(stage.step)}</strong><br />${option.icon}
                ${esc(option.short)} <small>· ${esc(option.where)}</small></span>
              <span class="pts ${verdictClass(option.verdict)}">${option.points} ${esc(common.points)}</span>
            </li>
          `;
        })
        .join("")}
    </ul>

    <h2>${esc(g1.debrief.keyTitle)}</h2>
    <ol class="model-list">
      ${g1.stages
        .map(
          (stage) => `
            <li>
              <strong>${esc(stage.minute)} · ${esc(stage.step)}</strong>
              <span>${esc(bestOption(stage).label)}</span>
            </li>
          `
        )
        .join("")}
    </ol>
    <p class="hint">${esc(g1.debrief.keyNote)}</p>

    <h2>${esc(common.fiveTitle)}</h2>
    <ul class="summary-list">
      ${common.five.map((item) => `<li><span>${esc(item)}</span></li>`).join("")}
    </ul>

    <div class="notice">
      <strong>${esc(common.legalTitle)}</strong>
      <p>${esc(common.legalNotice)}</p>
    </div>

    <div class="btn-row">
      <button class="primary" data-action="g1-replay">${esc(g1.debrief.replay)}</button>
      <button class="secondary" data-action="go" data-path="">${esc(common.backHome)}</button>
    </div>
  `;
}

/* ---------- Game #2: hands-on desk ---------- */

function g2TaskDone(task) {
  if (task === "a" || task === "c") return Boolean(state.g2.revealed[task]);
  return state.g2.checked;
}

function g2DeskIcon(target, icon, label) {
  const badge = c().g2.badges[target];
  return `
    <button class="os-icon ${state.g2.seen[target] ? "seen" : ""}" data-action="g2-open" data-target="${target}">
      ${badge ? `<span class="obj-badge">${esc(badge)}</span>` : ""}
      ${state.g2.seen[target] ? `<span class="obj-seen" aria-hidden="true">✓</span>` : ""}
      <span class="os-glyph" aria-hidden="true">${icon}</span>
      <span>${esc(label)}</span>
    </button>
  `;
}

function g2SeenTick(id) {
  return state.g2.seen[id] ? `<span class="obj-seen" aria-hidden="true">✓</span>` : "";
}

function g2IntroView() {
  const g2 = c().g2;
  return `
    <div class="meta">
      ${modeBadge()}
      <span>${esc(g2.label)} · ${esc(g2.subtitle)}</span>
    </div>

    <p class="eyebrow">${esc(g2.label)}</p>
    <h1>${esc(g2.title)}</h1>
    <p class="lede">${esc(g2.lede)}</p>

    <div class="notice">
      <strong>${esc(g2.briefTitle)}</strong>
      <p>${esc(g2.brief)}</p>
    </div>

    <h2>${esc(g2.howTitle)}</h2>
    <ul class="summary-list">
      ${g2.how.map((item) => `<li><span>${esc(item)}</span></li>`).join("")}
    </ul>

    ${cueBlock(g2.cues.intro)}

    <p class="hint">${g2.introNote}</p>

    <div class="btn-row">
      <button class="primary" data-action="g2-start">${esc(g2.start)}</button>
      <button class="ghost" data-action="go" data-path="">${c().common.backHome}</button>
    </div>
  `;
}

function g2DeskView() {
  const g2 = c().g2;
  return `
    <div class="meta">
      ${modeBadge()}
      <span>${esc(g2.label)} · ${esc(g2.subtitle)}</span>
    </div>

    <p class="hint">${esc(g2.deskHint)}</p>

    <div class="desk">
      <div class="desk-wall">
        <span class="desk-clock">09:20</span>
        <div class="desk-whiteboard">
          <strong>${esc(g2.wall.title)}</strong>
          ${g2.wall.lines.map((line) => `<span>${esc(line)}</span>`).join("")}
          <span class="wall-alert">${esc(g2.wall.alert)}</span>
        </div>
        <span class="desk-poster">${esc(g2.poster)}</span>
      </div>

      <div class="desk-surface">
        <div class="laptop">
          <div class="laptop-screen">
            <div class="laptop-bar">
              <span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="laptop-bar-text">${esc(g2.laptopBar)}</span>
            </div>
            <div class="os-grid">
              ${g2DeskIcon("mail", "✉️", g2.objects.mail)}
              ${g2DeskIcon("signin", "🛡️", g2.objects.signin)}
              ${g2DeskIcon("bank", "🏦", g2.objects.bank)}
            </div>
            <div class="laptop-dock" aria-hidden="true">
              <i></i><i></i><i></i><i></i>
            </div>
          </div>
          <div class="laptop-base"></div>
          <span class="desk-label">${esc(g2.laptopLabel)}</span>
        </div>

        <div class="desk-front" aria-hidden="true">
          <div class="desk-keyboard"></div>
          <div class="desk-mouse"></div>
          <div class="desk-mug">☕</div>
        </div>

        <button class="desk-paper ${state.g2.seen.worksheet ? "seen" : ""}" data-action="g2-open" data-target="worksheet">
          ${g2SeenTick("worksheet")}
          <span class="paper-icon" aria-hidden="true">📄</span>
          <span>${esc(g2.objects.worksheet)}</span>
          <small>${esc(g2.subs.worksheet)}</small>
        </button>

        <button class="desk-phone ${state.g2.seen.phone ? "seen" : ""}" data-action="g2-open" data-target="phone">
          ${g2SeenTick("phone")}
          <span class="phone-glyph" aria-hidden="true">📱</span>
          <span>${esc(g2.objects.phone)}</span>
          <small>${esc(g2.subs.phone)}</small>
        </button>

        <button class="desk-sticky ${state.g2.seen.note ? "seen" : ""}" data-action="g2-open" data-target="note">
          ${g2SeenTick("note")}
          <span aria-hidden="true">09:20<br />€4,200</span>
        </button>
      </div>
    </div>

    <div class="desk-hud">
      <div class="desk-steps">
        ${["a", "b", "c"]
          .map(
            (task) =>
              `<button class="desk-step ${g2TaskDone(task) ? "done" : ""}" data-action="g2-open"
                 data-target="worksheet" data-task="${task}">
                 ${g2TaskDone(task) ? "✓" : "○"} ${esc(g2.hud[`task${task.toUpperCase()}`])}
               </button>`
          )
          .join("")}
      </div>
      <div class="desk-hud-actions">
        <button class="secondary" data-action="g2-open" data-target="brief">${esc(g2.hud.brief)}</button>
        <button class="secondary" data-action="g2-open" data-target="debrief">${esc(g2.hud.debrief)}</button>
      </div>
    </div>
    ${state.g2.modal ? g2ModalView() : ""}
  `;
}

function g2ModalView() {
  const views = {
    mail: g2MailModal,
    mailDetail: g2MailDetailModal,
    attachment: g2AttachmentModal,
    signin: g2SigninModal,
    bank: g2BankModal,
    phone: g2PhoneModal,
    worksheet: g2WorksheetModal,
    note: g2NoteModal,
    brief: g2BriefModal,
    debrief: g2DebriefModal,
  };
  const view = views[state.g2.modal];
  if (!view) return "";
  return `
    <div class="desk-modal-backdrop" data-action="g2-close">
      <div class="desk-modal" role="dialog" aria-modal="true">
        <button class="desk-modal-close" data-action="g2-close" aria-label="${esc(c().common.close)}">×</button>
        ${view()}
      </div>
    </div>
  `;
}

function g2MailModal() {
  const mail = c().g2.mail;
  return `
    <div class="phone-app">
      <div class="app-bar">
        <span class="app-title">${esc(mail.appTitle)}</span>
        <span class="app-sub">${esc(mail.appSub)}</span>
      </div>
      <div class="search-bar">${esc(mail.search)}</div>
      <div class="mail-list">
        ${mail.rows
          .map((row) => {
            const inner = `
              <span class="avatar ${row.unread ? "" : "soft"}">${esc(row.initials)}</span>
              <span class="mail-row-text">
                <strong>${esc(row.from)}</strong>
                <span>${esc(row.subject)}</span>
                <span class="preview">${esc(row.preview)}</span>
              </span>
              <span class="mail-time">${esc(row.time)}</span>
            `;
            return row.id === "fraud"
              ? `<button class="mail-row unread" data-action="g2-open" data-target="mailDetail">${inner}</button>`
              : `<div class="mail-row">${inner}</div>`;
          })
          .join("")}
      </div>
    </div>
  `;
}

function g2MailDetailModal() {
  const detail = c().g2.mail.detail;
  return `
    <div class="phone-app">
      <div class="app-bar">
        <span class="app-title">${esc(detail.subject)}</span>
        <span class="app-sub">${esc(detail.time)}</span>
      </div>
      <div class="mail-head-box">
        <div><strong>${esc(detail.fromName)}</strong> &lt;${esc(detail.fromAddr)}&gt;</div>
        <div class="mono">Reply-To: ${esc(detail.replyTo)}</div>
        <div>To: ${esc(detail.to)}</div>
        <div class="mono">${esc(detail.auth)}</div>
      </div>
      <div class="mail-body-box">
        ${detail.body.map((line) => `<p>${esc(line)}</p>`).join("")}
      </div>
      <button class="attachment-btn" data-action="g2-open" data-target="attachment">
        📎 ${esc(detail.attachment)} <span>${esc(detail.attachmentMeta)}</span>
      </button>
      <p class="notice">${esc(detail.replyNote)}</p>
    </div>
  `;
}

function g2AttachmentModal() {
  const sheet = c().g2.mail.attachment;
  return `
    <p class="eyebrow">${esc(sheet.meta)}</p>
    <h2>${esc(sheet.title)}</h2>
    <div class="sheet-table">
      <div class="sheet-row head">
        ${sheet.headers.map((header) => `<span>${esc(header)}</span>`).join("")}
      </div>
      ${sheet.rows
        .map(
          (row) =>
            `<div class="sheet-row">${row.map((cell) => `<span>${esc(cell)}</span>`).join("")}</div>`
        )
        .join("")}
    </div>
    <div class="feedback bad"><p>${esc(sheet.note)}</p></div>
  `;
}

function g2SigninModal() {
  const signin = c().g2.signin;
  return `
    <p class="eyebrow">${esc(signin.sub)}</p>
    <h2>${esc(signin.title)}</h2>
    <ul class="event-list">
      ${signin.rows
        .map(
          (row) => `
            <li class="event ${esc(row.tone)}">
              <span class="event-when">${esc(row.when)}</span>
              <span class="event-what">${esc(row.what)}</span>
              <strong>${esc(row.status)}</strong>
            </li>
          `
        )
        .join("")}
    </ul>
    <div class="feedback partial"><p>${esc(signin.note)}</p></div>
  `;
}

function g2BankModal() {
  const bank = c().g2.bank;
  return `
    <div class="phone-app bank-app">
      <div class="app-bar">
        <span class="app-title">${esc(bank.appTitle)}</span>
        <span class="app-sub">${esc(bank.appSub)}</span>
      </div>
      <div class="balance">
        <span>${esc(bank.balanceLabel)}</span>
        <strong>${esc(bank.balance)}</strong>
      </div>
      <div class="tx-row danger">
        <span>${esc(bank.pendingLabel)}</span>
        <span>${esc(bank.iban)}</span>
        <strong>${esc(bank.amount)}</strong>
      </div>
      <p class="pad"><strong>${esc(bank.statusLabel)} :</strong> ${esc(bank.status)}</p>
      <p class="warning">${esc(bank.warning)}</p>
    </div>
    <div class="notice">
      <strong>${esc(bank.fraudLabel)}</strong>
      <p>${esc(bank.fraud)}</p>
    </div>
  `;
}

function g2PhoneModal() {
  const phone = c().g2.phone;
  return `
    <p class="eyebrow">${esc(phone.sub)}</p>
    <h2>${esc(phone.title)}</h2>
    <ul class="call-list">
      ${phone.calls
        .map(
          (call) => `
            <li class="call">
              <div class="call-head"><strong>${esc(call.who)}</strong><span>${esc(call.when)}</span></div>
              <p>${esc(call.text)}</p>
            </li>
          `
        )
        .join("")}
    </ul>
    <p class="hint">${esc(phone.hint)}</p>
  `;
}

function g2NoteModal() {
  const sticky = c().g2.sticky;
  return `
    <h2>${esc(sticky.title)}</h2>
    <ul class="timeline">
      ${sticky.timeline
        .map(([time, text]) => `<li><strong>${esc(time)}</strong><span>${esc(text)}</span></li>`)
        .join("")}
    </ul>
    <div class="desk-sticky large">${esc(sticky.remark)}</div>
  `;
}

function g2BriefModal() {
  const g2 = c().g2;
  return `
    <p class="eyebrow">${esc(g2.label)}</p>
    <h2>${esc(g2.briefTitle)}</h2>
    <p>${esc(g2.brief)}</p>
  `;
}

function g2WorksheetModal() {
  const g2 = c().g2;
  const task = g2.tasks[state.g2.task];
  const body =
    state.g2.task === "a" ? g2TaskAView() : state.g2.task === "b" ? g2TaskBView() : g2TaskCView();
  return `
    <div class="tabs" role="tablist">
      ${["a", "b", "c"]
        .map(
          (key) => `
            <button class="tab ${state.g2.task === key ? "active" : ""}" role="tab"
              aria-selected="${state.g2.task === key ? "true" : "false"}"
              data-action="g2-task" data-task="${key}">
              ${esc(g2.tasks[key].tab)} ${g2TaskDone(key) ? "✓" : ""}
            </button>
          `
        )
        .join("")}
    </div>
    <h2>${esc(task.title)}</h2>
    <p>${esc(task.intro)}</p>
    ${cueBlock(g2.cues[state.g2.task])}
    ${body}
  `;
}

function g2TaskAView() {
  const task = c().g2.tasks.a;
  return `
    <div class="sheet">
      ${task.columns
        .map(
          (column) => `
            <div class="sheet-line">
              <strong>${esc(column.label)}</strong>
              <span class="sheet-rule"></span>
              <span class="sheet-hint">${esc(column.hint)}</span>
            </div>
          `
        )
        .join("")}
    </div>
    ${
      state.g2.revealed.a
        ? `
          <h3>${esc(task.modelTitle)}</h3>
          <ol class="model-list">
            ${task.model
              .map(
                (text, index) =>
                  `<li><strong>${esc(task.columns[index].label)}</strong><span>${esc(text)}</span></li>`
              )
              .join("")}
          </ol>
        `
        : ""
    }
    <div class="btn-row">
      <button class="secondary" data-action="g2-reveal" data-task="a">
        ${esc(state.g2.revealed.a ? task.hide : task.reveal)}
      </button>
    </div>
  `;
}

function g2TaskBView() {
  const task = c().g2.tasks.b;
  const contacts = c().g2.contacts;
  const picked = state.g2.picked;
  const required = contacts.filter((item) => item.need === "yes");
  const missing = required.filter((item) => !picked.includes(item.id)).length;
  const extras = picked.filter((id) => {
    const contact = contacts.find((item) => item.id === id);
    return contact && contact.need !== "yes";
  }).length;

  return `
    <p class="hint">${esc(task.picked.replace("{n}", String(picked.length)))}</p>
    <div class="check-list">
      ${contacts
        .map((contact) => {
          const on = picked.includes(contact.id);
          const verdict = !state.g2.checked
            ? ""
            : contact.need === "yes"
            ? on
              ? `<span class="tag good">${esc(task.required)}</span>`
              : `<span class="tag warn">${esc(task.required)}</span>`
            : on
            ? `<span class="tag warn">${esc(contact.need === "later" ? task.later : task.notNow)}</span>`
            : "";
          const why =
            state.g2.checked || on
              ? `<p class="check-why"><em>${esc(task.whyLabel)} :</em> ${esc(contact.why)}</p>`
              : "";
          return `
            <div class="check-row ${on ? "on" : ""}">
              <button class="check" aria-pressed="${on ? "true" : "false"}"
                data-action="g2-pick" data-id="${contact.id}">
                <span class="check-box">${on ? "✓" : ""}</span>
                <span><strong>${esc(contact.name)}</strong><small>${esc(contact.role)}</small></span>
              </button>
              ${verdict}
              ${why}
            </div>
          `;
        })
        .join("")}
    </div>

    ${
      state.g2.checked
        ? `<div class="feedback ${missing === 0 && extras === 0 ? "good" : "partial"}">
             <p>${
               missing === 0
                 ? task.summaryAll
                 : task.summaryMissed.replace("{n}", String(missing))
             }</p>
             ${
               extras > 0
                 ? `<p>${task.summaryExtra.replace("{n}", String(extras))}</p>`
                 : ""
             }
           </div>`
        : ""
    }

    <div class="btn-row">
      <button class="primary" data-action="g2-check">${esc(task.check)}</button>
      <button class="ghost" data-action="g2-reset">${esc(task.reset)}</button>
    </div>
  `;
}

function g2TaskCView() {
  const task = c().g2.tasks.c;
  return `
    <div class="sheet">
      ${task.blanks
        .map(
          (blank) => `
            <div class="sheet-line">
              <strong>${esc(blank.label)}</strong>
              <span class="sheet-rule"></span>
            </div>
          `
        )
        .join("")}
    </div>
    ${
      state.g2.revealed.c
        ? `
          <h3>${esc(c().g2.debrief.statementTitle)}</h3>
          <ol class="model-list">
            ${task.blanks
              .map(
                (blank) =>
                  `<li><strong>${esc(blank.label)}</strong><span>${esc(blank.model)}</span></li>`
              )
              .join("")}
          </ol>
        `
        : ""
    }
    <p class="hint">${esc(task.note)}</p>
    <div class="btn-row">
      <button class="secondary" data-action="g2-reveal" data-task="c">
        ${esc(state.g2.revealed.c ? task.hide : task.reveal)}
      </button>
    </div>
  `;
}

function g2DebriefModal() {
  const g2 = c().g2;
  const debrief = g2.debrief;
  const common = c().common;
  const rows = [
    ["a", g2.hud.taskA],
    ["b", g2.hud.taskB],
    ["c", g2.hud.taskC],
  ];

  return `
    <p class="eyebrow">${esc(g2.label)}</p>
    <h2>${esc(debrief.title)}</h2>
    <p>${esc(debrief.lede)}</p>

    <h3>${esc(debrief.tasksTitle)}</h3>
    <ul class="summary-list">
      ${rows
        .map(
          ([task, label]) =>
            `<li><span>${esc(label)}</span><span class="pts">${
              g2TaskDone(task) ? esc(debrief.done) : esc(debrief.todo)
            }</span></li>`
        )
        .join("")}
    </ul>

    <h3>${esc(debrief.contactsTitle)}</h3>
    <ol class="model-list">
      ${g2.contacts
        .filter((contact) => contact.need === "yes")
        .map((contact) => `<li><strong>${esc(contact.name)}</strong><span>${esc(contact.why)}</span></li>`)
        .join("")}
    </ol>

    <h3>${esc(debrief.statementTitle)}</h3>
    <ol class="model-list">
      ${g2.tasks.c.blanks
        .map((blank) => `<li><strong>${esc(blank.label)}</strong><span>${esc(blank.model)}</span></li>`)
        .join("")}
    </ol>

    <h3>${esc(debrief.orderTitle)}</h3>
    <ul class="timeline">
      ${debrief.order.map((item) => `<li><span>${esc(item)}</span></li>`).join("")}
    </ul>

    <h3>${esc(debrief.takeawaysTitle)}</h3>
    <ul class="summary-list">
      ${debrief.takeaways.map((item) => `<li><span>${esc(item)}</span></li>`).join("")}
    </ul>

    <div class="notice">
      <strong>${esc(common.legalTitle)}</strong>
      <p>${esc(common.legalNotice)}</p>
    </div>

    <div class="btn-row">
      <button class="secondary" data-action="g2-close">${esc(debrief.close)}</button>
      <button class="ghost" data-action="g2-restart">${esc(debrief.restart)}</button>
    </div>
  `;
}

/* ---------- Rendering ---------- */

function stopTicker() {
  if (ticker) {
    clearInterval(ticker);
    ticker = null;
  }
}

function startTicker() {
  const el = $("[data-timer]");
  if (!el) return;
  let left = 30;
  el.textContent = "00:30";
  ticker = setInterval(() => {
    left -= 1;
    el.textContent = `00:${String(Math.max(left, 0)).padStart(2, "0")}`;
    if (left <= 0) {
      stopTicker();
      const wrap = el.closest(".timer");
      if (wrap) wrap.classList.add("up");
      const label = wrap && wrap.querySelector("[data-timer-label]");
      if (label) label.textContent = c().g1.timeUp;
    }
  }, 1000);
}

function animateMeters() {
  const fills = document.querySelectorAll("[data-meter-fill]");
  if (!fills.length) return;
  requestAnimationFrame(() => {
    fills.forEach((fill) => {
      fill.style.width = `${fill.dataset.meterFill}%`;
    });
  });
}

function render() {
  stopTicker();
  const route = readRoute();
  const app = $("#app");

  if (route.name === "game") {
    const key = `${route.mode}:${route.id}`;
    if (key !== routeKey) {
      resetGame(route.id, route.mode);
      routeKey = key;
    }
  } else {
    routeKey = route.name;
  }

  syncChrome();

  if (route.name === "home") {
    app.innerHTML = homeView();
  } else if (route.name === "demo") {
    app.innerHTML = demoView();
  } else if (state.game === "game1") {
    app.innerHTML =
      state.g1.phase === "intro"
        ? g1IntroView()
        : state.g1.phase === "debrief"
        ? g1DebriefView()
        : g1StageView();
    if (state.g1.phase === "play" && !state.g1.answers[state.g1.i]) startTicker();
  } else if (state.game === "game2") {
    app.innerHTML = state.g2.started ? g2DeskView() : g2IntroView();
  } else {
    app.innerHTML = homeView();
  }

  document.body.classList.toggle("presenter", route.name === "game" && state.mode === "presenter");
  animateMeters();
  app.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------- Events ---------- */

document.addEventListener("click", (event) => {
  const nav = event.target.closest("[data-nav]");
  if (nav) {
    event.preventDefault();
    navigate(nav.dataset.nav);
    return;
  }

  const button = event.target.closest("[data-action]");
  if (!button) return;

  const action = button.dataset.action;

  if (action === "go") {
    navigate(button.dataset.path || "");
  } else if (action === "lang") {
    const next = button.dataset.lang;
    if (CONTENT[next]) {
      lang = next;
      localStorage.setItem("ngogame.lang", lang);
      render();
    }
  } else if (action === "copy") {
    const text = button.dataset.copy || "";
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        button.textContent = c().common.copied;
        setTimeout(() => {
          button.textContent = c().common.copy;
        }, 1200);
      });
    }
  } else if (action === "g1-start") {
    state.g1.phase = "play";
    render();
  } else if (action === "g1-choose") {
    if (state.g1.answers[state.g1.i]) return;
    state.g1.answers[state.g1.i] = button.dataset.id;
    stopTicker();
    render();
  } else if (action === "g1-next") {
    if (state.g1.i + 1 < c().g1.stages.length) {
      state.g1.i += 1;
    } else {
      state.g1.phase = "debrief";
    }
    render();
  } else if (action === "g1-replay") {
    state.g1 = { phase: "intro", i: 0, answers: [] };
    render();
  } else if (action === "g2-start") {
    state.g2.started = true;
    render();
  } else if (action === "g2-open") {
    if (button.dataset.task) state.g2.task = button.dataset.task;
    const target = button.dataset.target;
    if (["mail", "signin", "bank", "phone", "worksheet", "note"].includes(target)) {
      state.g2.seen[target] = true;
    }
    state.g2.modal = target;
    render();
  } else if (action === "g2-close") {
    const closing =
      event.target.classList.contains("desk-modal-backdrop") ||
      event.target.closest(".desk-modal-close");
    if (closing) {
      state.g2.modal = null;
      render();
    }
  } else if (action === "g2-task") {
    state.g2.task = button.dataset.task;
    render();
  } else if (action === "g2-pick") {
    const id = button.dataset.id;
    state.g2.picked = state.g2.picked.includes(id)
      ? state.g2.picked.filter((item) => item !== id)
      : [...state.g2.picked, id];
    state.g2.checked = false;
    render();
  } else if (action === "g2-check") {
    state.g2.checked = true;
    render();
  } else if (action === "g2-reset") {
    state.g2.picked = [];
    state.g2.checked = false;
    render();
  } else if (action === "g2-reveal") {
    const task = button.dataset.task;
    state.g2.revealed[task] = !state.g2.revealed[task];
    render();
  } else if (action === "g2-restart") {
    state.g2 = { started: true, modal: null, task: "a", picked: [], checked: false, revealed: {}, seen: {} };
    render();
  }
});

window.addEventListener("hashchange", render);

render();
