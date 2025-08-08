
function cutCake() {
  document.getElementById("cake-area").innerHTML = "🎂 🎉 Happy Birthday Motus ♥ 🎉 🎂";
}

function startCountdown() {
  const timer = document.getElementById("timer");
  const target = new Date("September 15, 2025 00:00:00").getTime();
  const start = new Date("September 14, 2025 00:00:00").getTime();

  setInterval(() => {
    const now = new Date().getTime();
    if (now < start) {
      timer.innerHTML = "Countdown starts Sept 14, 12:00 AM";
      return;
    }

    const dist = target - now;
    if (dist < 0) {
      timer.innerHTML = "🎉 It's your day, Motus ♥! 🎉";
      return;
    }

    const d = Math.floor(dist / (1000 * 60 * 60 * 24));
    const h = Math.floor((dist % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((dist % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((dist % (1000 * 60)) / 1000);

    timer.innerHTML = `${d}d ${h}h ${m}m ${s}s`;
  }, 1000);
}

startCountdown();
