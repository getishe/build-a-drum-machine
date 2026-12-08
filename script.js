const pad = document.querySelector("#drum-pad");
const audio = document.querySelector("audio");

pad.addEventListener("click", () => {
  audio.play();
});
