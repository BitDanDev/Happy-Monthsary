function createFloatingDecorations() {
  const existing = document.querySelector(".floating-bg");
  if (existing) {
    return existing;
  }

  const layer = document.createElement("div");
  layer.className = "floating-bg";

  const symbols = [
    { char: "\u2665", className: "heart" },
    { char: "\u2661", className: "heart" },
    { char: "\u273F", className: "flower" },
    { char: "\u2740", className: "flower" },
    { char: "\uD83C\uDF38", className: "flower" },
  ];

  const count = 22;

  for (let i = 0; i < count; i += 1) {
    const symbol = symbols[Math.floor(Math.random() * symbols.length)];
    const item = document.createElement("span");
    item.className = `floating-item ${symbol.className}`;
    item.textContent = symbol.char;
    item.style.setProperty("--x", `${Math.random() * 100}vw`);
    item.style.setProperty("--size", `${0.9 + Math.random() * 1.9}rem`);
    item.style.setProperty("--duration", `${10 + Math.random() * 10}s`);
    item.style.setProperty("--delay", `${Math.random() * 8}s`);
    item.style.setProperty("--rotate", `${Math.random() * 60 - 30}deg`);
    item.style.setProperty("--drift", `${Math.random() * 22 - 11}vw`);
    item.style.setProperty("--color", Math.random() > 0.5 ? "#ff6fa3" : "#ff9ec2");
    layer.appendChild(item);
  }

  document.body.appendChild(layer);
  return layer;
}

window.addEventListener("DOMContentLoaded", createFloatingDecorations);
