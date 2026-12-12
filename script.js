const pad = document.getElementById("pad-bank");
const audios = document.querySelectorAll("audio");
const drums = document.querySelectorAll(".drum-pad");
const clips = document.querySelectorAll(".clip");
const display = document.getElementById("display");
const volumeSlider = document.getElementById("volume-slider");
const volumeInput = document.getElementById("range");
const toggleChecked = document.querySelector(".toggle input[type='checkbox']");
const bankSwitch = document.getElementById("bank-switch");
const displayTextOutput = document.getElementById("display");
const displayText = document.querySelector("span");
const displayBankLabel = document.querySelector("#display-bank");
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
    let activeBank, dataKey;
    audios.forEach((audio) => {
      activeBank = audio.getAttribute("data-bank");
      dataKey = audio.getAttribute("data-key");
      if (bankSwitch.checked) {
        if (activeBank === "smooth" && dataKey === element.textContent.trim()) {
          audio.play();
        }
      } else if (!bankSwitch.checked) {
        if (activeBank === "heater" && dataKey === element.textContent.trim()) {
          audio.play();
        }
      }

      if (bankSwitch.checked) {
        if (activeBank === "smooth" && dataKey === element.textContent.trim()) {
          // displayTextOutput.textContent = audio
          //   .getAttribute("src")
          //   .split("/")
          //   .pop()
          //   .split(".")[0];

          displayTextOutput.textContent = audio.getAttribute("data-name");
        }
      }
      if (!bankSwitch.checked) {
        if (activeBank === "heater" && dataKey === element.textContent.trim()) {
          displayTextOutput.textContent = audio.getAttribute("data-name");
        }
      }

      if (!toggleChecked.checked) {
        displayTextOutput.textContent = "";
      }
      // });
    });
  });
});

document.addEventListener("keydown", (event) => {
  // audios.forEach((audio) => {
  // if (event.key.toUpperCase() === audio.getAttribute("id")) {
  //   audio.play();
  //   if (toggleChecked.checked) {
  //     // displayTextOutput.textContent = audio
  //     //   .getAttribute("src")
  //     //   .split("/")
  //     //   .pop()
  //     //   .split(".")[0];
  //     displayTextOutput.textContent = audio.getAttribute("data-name");
  //   } else {
  //     displayTextOutput.textContent = "";
  //   }
  // }
  let activeBank, dataKey;
  audios.forEach((audio) => {
    activeBank = audio.getAttribute("data-bank");
    dataKey = audio.getAttribute("data-key");
    if (bankSwitch.checked) {
      if (activeBank === "smooth" && dataKey === event.key.toUpperCase()) {
        audio.play();
      }
    } else if (!bankSwitch.checked) {
      if (activeBank === "heater" && dataKey === event.key.toUpperCase()) {
        audio.play();
      }
    }

    if (bankSwitch.checked) {
      if (activeBank === "smooth" && dataKey === event.key.toUpperCase()) {
        // displayTextOutput.textContent = audio
        //   .getAttribute("src")
        //   .split("/")
        //   .pop()
        //   .split(".")[0];

        displayTextOutput.textContent = audio.getAttribute("data-name");
      }
    }
    if (!bankSwitch.checked) {
      if (activeBank === "heater" && dataKey === event.key.toUpperCase()) {
        displayTextOutput.textContent = audio.getAttribute("data-name");
      }
    }

    if (!toggleChecked.checked) {
      displayTextOutput.textContent = "";
    }
    // });
  });
});
// });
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
      displayText.textContent = "on";
      displayTextOutput.textContent = "";
    });
  } else {
    audios.forEach((audio) => {
      audio.muted = true;
      displayTextOutput.textContent = "";
      displayText.textContent = "off";
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  let defaultToggle = toggleChecked.checked;
  if (defaultToggle === true) {
    audios.forEach((audio) => {
      audio.muted = false;
      displayText.textContent = " On";
      displayTextOutput.textContent = "";
    });
  } else {
    audios.forEach((audio) => {
      audio.muted = true;
      displayTextOutput.textContent = "";
      displayText.textContent = " Off";
    });
  }

  if (!bankSwitch.checked) {
    displayBankLabel.textContent = "Bank: heater";
  }
  displayBankLabel.textContent = "Bank: heater";
});

// volume
let defaultVolume = 0.5;
audios.forEach((audio) => {
  audio.volume = defaultVolume;
});

volumeInput.addEventListener("input", () => {
  audios.forEach((audio) => {
    let volumeInputValue = Number(volumeInput.value);
    audio.volume = Number(volumeInputValue) / 100;
    // displayTextOutput.textContent = `${Math.round(volumeInputValue / 100)}%`;
    displayTextOutput.textContent = `${Math.round(volumeInputValue)}%`;
  });
});
bankSwitch.addEventListener("change", () => {
  if (bankSwitch.checked === true) {
    audios.forEach((audio) => {
      let activeBank = audio.getAttribute("data-bank");
      if (activeBank === "smooth") {
        displayBankLabel.textContent = "Bank: Smooth";
      }
    });
  } else if (bankSwitch.checked === false) {
    audios.forEach((audio) => {
      let activeBank = audio.getAttribute("data-bank");
      if (activeBank === "heater") {
        displayBankLabel.textContent = "Bank: heater";
      }
    });
  }
});
