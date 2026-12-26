/*
  THIS CODE WAS MADE AND IS OWNED BY xRayvex and falls under ARR license.
  ARR = All Rights Reserved.
  File: script-v07.js (the moving bits)
*/

// Sprinkle blocks and pearls in the background. Confetti, but with discipline
for (let i = 0; i < 14; i++) {
  const d = document.createElement("i");
  const size = 18 + Math.random() * 40;
  d.className = i % 3 ? "deco" : "deco pearl";
  d.style.cssText = `width:${size}px;height:${size}px;left:${Math.random() * 95}%;top:${Math.random() * 90}%;animation-delay:-${i}s`;
  document.body.append(d);
}

// Count the big numbers up from zero, like a slot machine that always wins
document.querySelectorAll(".stats b").forEach(el => {
  const end = parseInt(el.textContent), extra = el.textContent.replace(/\d/g, "");
  let n = 0;
  const timer = setInterval(() => {
    el.textContent = ++n + extra;
    if (n >= end) clearInterval(timer);
  }, 900 / end);
});

// Click the Discord name to copy it. Your Ctrl key can take the day off
document.querySelectorAll(".copy").forEach(btn => btn.onclick = () =>
  navigator.clipboard.writeText(btn.dataset.copy).then(() => btn.querySelector("small").textContent = "Copied!"));

// Sparkles and red glows. Glitter, minus the cleanup
for (let i = 0; i < 17; i++) {
  const s = document.createElement("i");
  s.className = i < 14 ? "spark" : "glow";
  s.style.cssText = `left:${Math.random() * 90}%;top:${Math.random() * 90}%;animation-delay:-${Math.random() * 5}s`;
  document.body.append(s);
}

// Shows LIVE NOW when live.json has a video ID (works once the site is online)
const badge = document.getElementById("live");
if (badge) fetch("live.json").then(r => r.json()).then(d => {
  const id = d["@RayvexMC"];
  if (!id) return; // not streaming, or the robot couldn't tell
  badge.hidden = false;
  document.getElementById("channel-link").href = "https://www.youtube.com/watch?v=" + id;
}).catch(() => {}); // opened from your PC: stay quiet
