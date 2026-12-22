const names = [
  "Birthday.exe",
  "RSVP.exe",
  "Guest_List.txt",
  "Countdown.exe",
  "Party_Plan.txt",
  "Connect.exe",
  "Secret.zip",
  "Adult Responsibilities",
];
const find = (selector) => document.querySelector(selector);
const menu = find("aside"),
  desk = find("main");
let layer = 1;
function icon(i) {
  return '<img alt="" width="23" src="assets/icons/' + i + '.svg">';
}
function shortcut(i, parent) {
  const button = document.createElement("button");
  button.innerHTML = icon(i) + "<span>" + names[i] + "</span>";
  button.ariaLabel = names[i];
  button.onclick = () => openApp(i);
  find(parent).append(button);
  return button;
}
names.forEach((_, i) => {
  shortcut(i, "nav");
  shortcut(i, "aside");
});
find("#start").onclick = () => (menu.hidden = !menu.hidden);
document.addEventListener("pointerdown", (e) => {
  if (!e.target.closest("aside,#start")) menu.hidden = true;
});
function focusApp(win) {
  win.hidden = false;
  win.style.zIndex = ++layer;
  document
    .querySelectorAll("#tasks button")
    .forEach((b) => b.classList.toggle("selected", b === win.task));
}
function openApp(i) {
  menu.hidden = true;
  beep();
  let win = find("#app" + i);
  if (win) {
    focusApp(win);
    win.focus();
    return;
  }
  win = document.createElement("article");
  win.id = "app" + i;
  win.tabIndex = -1;
  win.setAttribute("aria-label", names[i]);
  win.innerHTML =
    "<header>" +
    icon(i) +
    names[i] +
    '<button aria-label="Minimize">_</button><button aria-label="Close">×</button></header><div></div>';
  find("#windows").append(win);
  win.task = shortcut(i, "#tasks");
  const [min, close] = win.querySelectorAll("button");
  min.onclick = () => {
    win.hidden = true;
    win.task.classList.remove("selected");
    win.task.focus();
  };
  close.onclick = () => {
    win.cleanup?.();
    win.task.remove();
    win.remove();
    find("nav").children[i].focus();
  };
  win.task.onclick = () =>
    win.task.classList.contains("selected") ? min.click() : openApp(i);
  win.onpointerdown = () => focusApp(win);
  win.onkeydown = (e) => {
    if (e.key === "Escape") close.click();
  };
  const bar = win.firstChild;
  bar.onpointerdown = (e) => {
    if (e.target.closest("button") || innerWidth < 700) return;
    const x = e.clientX - win.offsetLeft,
      y = e.clientY - win.offsetTop;
    bar.setPointerCapture(e.pointerId);
    bar.onpointermove = (p) => {
      const half = win.offsetWidth / 2;
      win.style.left =
        Math.max(half, Math.min(innerWidth - half, p.clientX - x)) + "px";
      win.style.top =
        Math.max(
          win.offsetHeight / 2,
          Math.min(desk.clientHeight - win.offsetHeight / 2, p.clientY - y),
        ) + "px";
    };
    bar.onlostpointercapture = () => (bar.onpointermove = null);
  };
  focusApp(win);
  render(i, win.lastChild, win);
  win.focus({ preventScroll: true });
}
window.onresize = () =>
  document.querySelectorAll("article").forEach((w) => {
    w.style.left = w.style.top = "50%";
  });
// Change these three settings to customize the party.
const party = new Date("2026-12-23T20:00:00+05:30");
const discord = "https://discord.gg/v6hnzEJA?event=1584963751860506776";
const activities = [
  "Cake cutting",
  "Fun online games",
  "Chit-chat and catch-up",
  "Roast Nahal (with love)",
  "Give Nahal a genuine compliment",
  "Birthday wishes",
  "A little surprise",
];
function render(i, box, win) {
  if (i === 0) {
    box.innerHTML = `<b>✦ INCOMING PARTY REQUEST! ✦</b>
 <h1>NAHAL'S BIRTHDAY.EXE</h1>
 <em>A new level has been unlocked!</em>
 <div class="invite"><img width="194" src="assets/images/cake.svg" alt="Pink pixel birthday cake with three candles">
 <div><h2>Besties, assemble!</h2>Distance is temporary, but bestie chaos is forever.
 <dl><dt>Date:</dt><dd>23 December 2026</dd><dt>Time:</dt><dd>8:00 PM IST</dd><dt>Location:</dt><dd>Discord</dd></dl></div></div>
 <details><summary>System requirements</summary>Stable Wi-Fi • Favourite snacks • Comfy clothes • Chaotic energy</details>
 <button class="primary">♥ Count me in!</button><small>Attendance is emotionally mandatory.</small>`;
    box.querySelector("button").onclick = () => openApp(1);
  } else if (i === 3) {
    box.innerHTML =
      "<h2>Time until the party</h2><output></output><p>23 December 2026 · 8 PM IST</p>";
    function tick() {
      const t = Math.ceil((party - Date.now()) / 1000);
      box.querySelector("output").textContent =
        t <= 0
          ? "IT'S PARTY TIME!"
          : [t / 86400, (t / 3600) % 24, (t / 60) % 60, t % 60]
              .map((n, i) => String(Math.floor(n)).padStart(2, "0") + "dhms"[i])
              .join(" ");
    }
    tick();
    const timer = setInterval(tick, 1000);
    win.cleanup = () => clearInterval(timer);
  } else if (i === 4) {
    box.innerHTML =
      '<textarea aria-label="Party activities" rows="9"></textarea><small>Edits saved on this device</small>';
    const pad = box.firstChild;
    pad.value = localStorage.nahalPlanV2 ?? activities.map((a) => "• " + a).join("\n");
    pad.oninput = () => (localStorage.nahalPlanV2 = pad.value);
    // Keep earlier notes accessible without masking the new activities.
    if (localStorage.plan) {
      const previous = document.createElement("details");
      previous.innerHTML = "<summary>Previous saved plan</summary><p></p>";
      previous.lastChild.style.whiteSpace = "pre-wrap";
      previous.lastChild.textContent = localStorage.plan;
      box.append(previous);
    }
  } else if (i === 5) {
    box.innerHTML =
      '<h2>Discord</h2><p>23 December · 8 PM IST</p><button class="primary">Join the Party ↗</button><p role="status"></p>';
    box.querySelector("button").onclick = () =>
      discord
        ? window.open(discord, "_blank", "noopener")
        : (box.lastChild.textContent = "Invite link coming soon!");
  } else extras(i, box, win);
}
import { join, listen, preview } from "./firebase.js";
function extras(i, box, win) {
  if (i === 1) {
    box.innerHTML = `<h2>RSVP</h2><form><label>Your name<input required maxlength="40" autocomplete="name"></label>
 <label>Birthday message (optional)<textarea maxlength="500" rows="3"></textarea></label>
 <small>${preview ? "Preview • Names stay on this device. Messages are discarded." : "Your name is public. Only the host can read your message."}</small>
 <button class="primary">I'm joining!</button><div role="status"></div></form>`;
    const form = box.querySelector("form");
    form.onsubmit = async (e) => {
      e.preventDefault();
      const [input, note, button] = form.elements;
      if (button.disabled) return;
      const name = input.value.normalize("NFKC").trim().replace(/ +/g, " ");
      if (!/^[\p{L}\p{N}][\p{L}\p{M}\p{N} .’'-]{0,39}$/u.test(name)) {
        form.lastChild.textContent =
          "Start with a letter or number. Use letters, numbers, spaces, dots, apostrophes or hyphens.";
        return;
      }
      button.disabled = true;
      form.lastChild.textContent = "Saving…";
      try {
        await join(name, note.value.trim());
        form.textContent =
          "Access granted, " +
          name +
          "! You're officially part of the birthday chaos." +
          (preview ? " (Local preview only)" : "");
        celebrate();
      } catch (err) {
        form.lastChild.textContent =
          preview || err.code === "duplicate"
            ? "Name taken or storage unavailable. Check the list or add an initial."
            : "Could not confirm. Check the list first. Only one RSVP per browser is allowed.";
        button.disabled = false;
      }
    };
  } else if (i === 2) {
    box.innerHTML =
      '<h2>Besties coming online</h2><p aria-live="polite">Loading…</p><ol></ol>' +
      (preview ? "<small>Local preview</small>" : "");
    const status = box.querySelector("p"),
      list = box.querySelector("ol");
    win.cleanup = listen(
      (names) => {
        status.textContent = names.length + " confirmed";
        list.replaceChildren(
          ...names.sort().map((name) => {
            const li = document.createElement("li");
            li.textContent = name;
            return li;
          }),
        );
      },
      () => (status.textContent = "Guest list unavailable."),
    );
  } else surprise(i, box);
}
function surprise(i, box) {
  if (i === 7) {
    box.innerHTML =
      "<h2>Error 404</h2><p>Error 404: Excuses not found</p><button>Back to the party</button>";
    box.lastChild.onclick = () =>
      box.parentNode.querySelector("[aria-label=Close]").click();
  } else {
    box.innerHTML = "<h2>Secret.zip</h2><button>Extract surprise</button>";
    box.lastChild.onclick = () => {
      box.innerHTML =
        "<h2>♥ Bestie pass unlocked ♥</h2>Redeem for one late-night call, unlimited inside jokes and the last slice of cake.<p>Valid forever.</p>";
      celebrate();
    };
  }
}
// Web Audio makes short retro tones without external files.
let audio,
  enabled = false;
function beep() {
  if (!enabled) return;
  const tone = audio.createOscillator(),
    volume = audio.createGain();
  tone.type = "square";
  tone.frequency.value = 660;
  volume.gain.value = 0.025;
  tone.connect(volume).connect(audio.destination);
  tone.start();
  tone.stop(audio.currentTime + 0.08);
}
find("#sound").onclick = (e) => {
  audio ??= new AudioContext();
  enabled = !enabled;
  e.target.textContent = enabled ? "♫ ✓" : "♫ ×";
  e.target.ariaLabel = enabled ? "Mute sounds" : "Enable sounds";
  beep();
};
function celebrate() {
  beep();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < 80; i++) {
    const bit = document.createElement("i");
    bit.style.left = Math.random() * 100 + "%";
    bit.style.background = ["#DBA2BB", "#65518F", "#ffc44e", "#8ddad2"][i % 4];
    document.body.append(bit);
    bit.animate(
      [
        { transform: "translateY(0)" },
        { transform: "translateY(110vh) rotate(540deg)" },
      ],
      { duration: 1300 + Math.random() * 1400, delay: Math.random() * 350 },
    ).onfinish = () => bit.remove();
  }
}
function clock() {
  find("time").textContent = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}
clock();
setInterval(clock, 1000);
const boot = find("#boot");
const messages = [
  "Starting Birthday OS...",
  "Loading bestie memories...",
  "Installing birthday chaos...",
  "Connecting to Discord...",
  "System ready!",
];
let step = 0,
  timer;
function finish() {
  clearTimeout(timer);
  boot.remove();
  desk.inert = find("footer").inert = false;
  openApp(0);
}
function load() {
  if (step === messages.length) return finish();
  find("#boot span").textContent = messages[step++];
  find("progress").value = step;
  timer = setTimeout(load, 420);
}
find("#boot button").onclick = finish;
desk.inert = find("footer").inert = true;
if (matchMedia("(prefers-reduced-motion: reduce)").matches) finish();
else load();
