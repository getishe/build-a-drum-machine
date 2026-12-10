const pad = document.getElementById("pad-bank");
const audios = document.querySelectorAll("audio");
const drums = document.querySelectorAll(".drum-pad");
const clips = document.querySelectorAll(".clip");
const display = document.getElementById("display");
const volumeSlider = document.getElementById("volume-slider");
const toggleChecked = document.querySelector(".toggle input[type='checkbox']");
const bankSwitch = document.getElementById("bank-switch");
const displayTextOutput = document.getElementById("display");
const displayText = document.getElementById("display-out-put");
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

      if (toggleChecked.checked) {
        // displayTextOutput.textContent = audio
        //   .getAttribute("src")
        //   .split("/")
        //   .pop()
        //   .split(".")[0];

        displayTextOutput.textContent = audio.getAttribute("data-name");
      } else {
        displayTextOutput.textContent = "";
      }
    });
  });
});

document.addEventListener("keydown", (event) => {
  audios.forEach((audio) => {
    if (event.key.toUpperCase() === audio.getAttribute("id")) {
      audio.play();

      if (toggleChecked.checked) {
        // displayTextOutput.textContent = audio
        //   .getAttribute("src")
        //   .split("/")
        //   .pop()
        //   .split(".")[0];
        displayTextOutput.textContent = audio.getAttribute("data-name");
      } else {
        displayTextOutput.textContent = "";
      }
    }
  });
});
// DOMContentLoaded = () => {
//   audios.forEach((audio) => {
//     audio.muted = false;
//     toggleChecked.checked = ;
//   });
// };

toggleChecked.addEventListener("change", () => {
  if (toggleChecked.checked === true) {
    audios.forEach((audio) => {
      audio.muted = false;
      displayText.textContent = "Power: on";
      displayTextOutput.textContent = "";
    });
  } else {
    audios.forEach((audio) => {
      audio.muted = true;
      displayTextOutput.textContent = "";
      displayText.textContent = "Power: off";
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  let defaultToggle = toggleChecked.checked;
  if (defaultToggle === true) {
    audios.forEach((audio) => {
      audio.muted = false;
      displayText.textContent = "Power: On";
      displayTextOutput.textContent = "";
    });
  } else {
    audios.forEach((audio) => {
      audio.muted = true;
      displayTextOutput.textContent = "";
      displayText.textContent = "Power: Off";
    });
  }
});
