// ===== Mga mensahe pag pinindot ang sagot (palitan kung gusto mo) =====
const YES_MESSAGE = "Salamat sa pag-oo 💜 Aalagaan ko yung tiwala mo. Sabihin mo rin sa'kin ha, gusto kong marinig galing sa'yo.";
const NO_MESSAGE = "Okay lang, salamat sa pagiging totoo. Nirerespeto ko ang sagot mo. 💜";

// ===== Pagbukas ng sobre =====
const cover = document.getElementById("cover");
document.body.classList.add("locked");

document.getElementById("openLetter").addEventListener("click", () => {
  cover.classList.add("opened");
  document.body.classList.remove("locked");
});

// ===== YES / NO =====
const answer = document.getElementById("answer");

document.getElementById("yesBtn").addEventListener("click", () => {
  answer.textContent = YES_MESSAGE;
  for (let i = 0; i < 40; i++) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = "♥";
    heart.style.left = Math.random() * 95 + "vw";
    heart.style.fontSize = 1 + Math.random() * 2 + "rem";
    heart.style.animationDelay = Math.random() * 1.2 + "s";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 4500);
  }
});

document.getElementById("noBtn").addEventListener("click", () => {
  answer.textContent = NO_MESSAGE;
});
