// ===== PARTICLES =====
const particleContainer = document.getElementById("particles");

for (let i = 0; i < 25; i++) {
  const particle = document.createElement("div");
  particle.classList.add("particle");

  particle.style.left = Math.random() * 100 + "%";
  particle.style.animationDuration = 10 + Math.random() * 10 + "s";
  particle.style.animationDelay = Math.random() * 5 + "s";

  particleContainer.appendChild(particle);
}

// ===== MODAL =====
const modal = document.getElementById("modal");
const openBtn = document.getElementById("openModalBtn");
const closeBtn = document.getElementById("closeModalBtn");

openBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
