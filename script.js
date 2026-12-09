const pad = document.getElementById("pad-bank");
const audios = document.querySelectorAll("audio");
const drums = document.querySelectorAll(".drum-pad");
const clips = document.querySelectorAll(".clip");
const display = document.getElementById("display");
const volumeSlider = document.getElementById("volume-slider");
const powerSwitch = document.getElementById("power-switch");
const bankSwitch = document.getElementById("bank-switch");

// function play(sound) {
//   let result;
//   let attribute = sound.getAttribute("id");
//   let drum = (element) => element.textContent.trim().includes(attribute);
//   result = drums.some(drum);
//   return result;
// }

// drums.forEach((element) => {
//   element.addEventListener("click", () => {
//     audios.forEach((audio) => {
//       if (audio.getAttribute("id").includes(element.textContent.trim())) {
//         audio.play();
//       }
//     });
//   });
// });
drums.forEach((element) => {
  element.addEventListener("click", () => {
    audios.forEach((audio) => {
      audio = element.querySelector("audio");
      audio.play();
    });
  });
});

document.addEventListener("keydown", (event) => {
  audios.forEach((audio) => {
    if (event.key.toUpperCase() === audio.getAttribute("id")) {
      audio.play();
    }
  });
});
