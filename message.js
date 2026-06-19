const bouquetButton = document.getElementById("bouquetButton");
const bouquetStage = document.getElementById("bouquetStage");
const loveNote = document.getElementById("loveNote");
const backgroundMusic = new Audio(
  "Bruno Mars - Just The Way You Are (Lyrics).mp3",
);

backgroundMusic.loop = true;
backgroundMusic.volume = 0.35;
backgroundMusic.preload = "auto";

function playMusic() {
  if (!backgroundMusic.paused) {
    return;
  }

  backgroundMusic.play().catch(() => {
    // error handlng
  });
}

bouquetButton.addEventListener("click", () => {
  const isOpen = bouquetStage.classList.toggle("is-open");

  if (isOpen) {
    loveNote.hidden = false;
    playMusic();
    requestAnimationFrame(() => {
      loveNote.classList.add("is-visible");
    });
    return;
  }

  loveNote.classList.remove("is-visible");
  window.setTimeout(() => {
    if (!bouquetStage.classList.contains("is-open")) {
      loveNote.hidden = true;
    }
  }, 260);
});
