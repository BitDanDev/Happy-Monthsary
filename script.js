const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const buttonArea = document.querySelector(".buttons");

let scale = 1;

function moveNoButton() {
  const area = buttonArea.getBoundingClientRect();
  const button = noButton.getBoundingClientRect();
  const padding = 12;

  const maxX = Math.max(padding, area.width - button.width - padding);
  const maxY = Math.max(padding, area.height - button.height - padding);
  const x = padding + Math.random() * (maxX - padding);
  const y = padding + Math.random() * (maxY - padding);

  noButton.style.left = `${x}px`;
  noButton.style.top = `${y}px`;
  noButton.style.transform = "translate(0, 0)";
}

noButton.addEventListener("click", () => {
  scale += 0.18;
  yesButton.style.transform = `scale(${scale})`;
  yesButton.style.boxShadow = `0 ${16 + scale * 8}px ${36 + scale * 14}px rgba(255, 95, 150, 0.28)`;
  moveNoButton();
});

yesButton.addEventListener("click", () => {
  window.location.href = "message.html";
});

window.addEventListener("load", moveNoButton);
window.addEventListener("resize", moveNoButton);
