const card = document.querySelector(".card");

card.addEventListener("pointermove", (event) => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const rect = card.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;

  card.style.transform = `perspective(1000px) rotateX(${y * -2}deg) rotateY(${x * 2}deg)`;
});

card.addEventListener("pointerleave", () => {
  card.style.transform = "";
});
