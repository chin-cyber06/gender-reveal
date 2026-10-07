const $ = (id) => document.getElementById(id);
const envelope = $("envelope"), invitation = $("invitation"), rsvpView = $("rsvpView");
const jump = (y = 0) => window.scrollTo({ top: y, behavior: "instant" });

function show(which) {
  envelope.hidden = which !== "envelope";
  invitation.hidden = which !== "invitation";
  rsvpView.hidden = which !== "rsvp";
}
show("envelope");
let savedY = 0;
$("openBtn").onclick      = () => { show("invitation"); jump(); };
$("backEnvelope").onclick = () => { show("envelope"); jump(); };
$("rsvpOpen").onclick     = () => { savedY = window.scrollY; showBet(); show("rsvp"); jump(); };
$("backInvite").onclick   = () => { show("invitation"); jump(savedY); };

/* countdown to 3:00 p.m., Oct. 17, 2026 (Philippine time, so it is right on any device) */
const target = new Date("2026-10-17T15:00:00+08:00");
function tick() {
  const left = target - Date.now();
  if (left <= 0) { $("count").hidden = true; $("cd-msg").hidden = false; clearInterval(timer); return; }
  const s = Math.floor(left / 1000);
  $("cd-d").textContent = Math.floor(s / 86400);
  $("cd-h").textContent = Math.floor(s % 86400 / 3600);
  $("cd-m").textContent = Math.floor(s % 3600 / 60);
  $("cd-s").textContent = s % 60;
}
const timer = setInterval(tick, 1000); tick();

/* the bet picked on the invitation is sent with the RSVP */
const form = $("rsvpForm");
const betText = { boy: "Team Boy \u{1F499}", girl: "Team Girl \u{1F497}" };
const guess = () => document.querySelector('input[name="guess"]:checked')?.value || "";
function showBet() { $("readout").textContent = "Your bet: " + (betText[guess()] || "not chosen yet"); }

const msg = $("msg"), btn = $("submitBtn");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  if (!data.name?.trim() || !data.attending) { msg.textContent = "Please enter your name and choose yes or no."; return; }
  data.guess = guess();
  btn.disabled = true; msg.textContent = "Sending...";
  try {
    const res = await fetch("/api/rsvp", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    if (!res.ok) throw new Error();
    const yes = data.attending === "yes", who = data.name.trim();
    $("thanksTitle").textContent = yes ? "See you there!" : "You'll be missed";
    $("thanksText").textContent = yes
      ? `Thank you, ${who}. Your RSVP is in. We can't wait to celebrate with you.`
      : `Thank you for letting us know, ${who}. We'll share the news with you soon.`;
    form.reset(); msg.textContent = "";
    form.hidden = true; $("thanks").hidden = false; jump();
  } catch { msg.textContent = "Your RSVP didn't send. Check your connection and try again."; }
  finally { btn.disabled = false; }
});
$("again").onclick = () => { $("thanks").hidden = true; form.hidden = false; showBet(); };
