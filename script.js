const playButton = document.getElementById("play-button");
const audioElement = document.getElementById("demo-audio");

if (playButton && audioElement) {
  playButton.addEventListener("click", async () => {
    playButton.disabled = true;
    playButton.classList.add("is-playing");
    try {
      if (audioElement.paused) {
        await audioElement.play();
      } else {
        audioElement.currentTime = 0;
      }
    } catch (error) {
      console.error("Playback failed", error);
    } finally {
      playButton.disabled = false;
    }
  });

  audioElement.addEventListener("ended", () => {
    playButton.classList.remove("is-playing");
  });
}
