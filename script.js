const screens = [...document.querySelectorAll(".screen")];
const starField = document.getElementById("starField");

function makeStars() {
  const count = window.innerWidth < 600 ? 55 : 95;
  for (let i = 0; i < count; i++) {
    const star = document.createElement("span");
    star.className = "star";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 4}s`;
    star.style.animationDuration = `${2 + Math.random() * 4}s`;
    star.style.opacity = `${0.25 + Math.random() * 0.7}`;
    starField.appendChild(star);
  }
}
makeStars();

function showScreen(id) {
  screens.forEach(screen => {
    screen.classList.toggle("active", screen.id === id);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (id === "letter") revealLetter();
}

function burstHearts() {
  const symbols = ["♡", "✦", "♥", "✧"];
  for (let i = 0; i < 24; i++) {
    const item = document.createElement("span");
    item.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    item.style.cssText = `
      position:fixed;left:${Math.random() * 100}vw;top:${45 + Math.random() * 40}vh;
      z-index:15;color:${Math.random() > .5 ? "#ffc0d9" : "#ffe7bd"};
      font-size:${14 + Math.random() * 22}px;pointer-events:none;
      text-shadow:0 0 12px #ff9fc9;animation:heartRise ${2 + Math.random() * 2}s ease-out forwards`;
    document.body.appendChild(item);
    setTimeout(() => item.remove(), 4200);
  }
}
const style = document.createElement("style");
style.textContent = "@keyframes heartRise{to{transform:translateY(-45vh) rotate(35deg);opacity:0}}";
document.head.appendChild(style);

document.getElementById("openSurprise").addEventListener("click", () => {
  burstHearts();
  showScreen("cupid");
});
document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => showScreen(button.dataset.next));
});
document.getElementById("readLetter").addEventListener("click", () => {
  burstHearts();
  showScreen("letter");
});
document.getElementById("finalSurprise").addEventListener("click", () => {
  burstHearts();
  showScreen("gallery");
});
document.getElementById("backToStart").addEventListener("click", () => showScreen("welcome"));

let revealed = false;
function revealLetter() {
  if (revealed) return;
  revealed = true;
  const card = document.getElementById("letterCard");
  card.animate(
    [{ opacity: 0, transform: "translateY(24px) scale(.985)" }, { opacity: 1, transform: "translateY(0) scale(1)" }],
    { duration: 900, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both" }
  );
}
