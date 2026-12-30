const input = document.getElementById("typing-input");
const chalangeParag = document.querySelector(".chalangeParag");
const accuracySpan = document.querySelector("#accuracy");
const chars =  chalangeParag.querySelectorAll("span")

let chalangeParagText = "";
let NewText = [];

async function loadData() {
  const response = await fetch("./data.json");
  const data = await response.json();
  return data.easy[1].text;
}
async function getText() {
  chalangeParagText = await loadData();
  chalangeParagText.split("").forEach((char) => {
    const span = document.createElement("span");
    span.classList.add("pendding");
    span.textContent = char;
    chalangeParag.appendChild(span);
  });

  NewText = chalangeParag.querySelectorAll("span");
}
getText();
let position = 0;

let isStart = false;
function startGame() {
  console.log("clicked");
  StField.style.display = "none";
  let time = 60;
  const countdown = setInterval(() => {
    time -= 1;
    const StrTimer = time.toString();
    Counter.textContent = `0:${StrTimer}`;
    if (time <= 0) {
      clearInterval(countdown);
      StField.style.display = "flex";
      cha.forEach((span) => {
        span.classList.remove("correct", "incorrect");
      });
      position = 0;
      isStart = false;
    }
  }, 1000);
}


function CalculateAcuuracy() {
  const chars = chalangeParag.querySelectorAll("span");
  let AcurResult = 0;
  let corectionNum = 0;

  for (let charNum = 0; charNum < chars.length - 1; charNum++) {
    if (chars[charNum].classList.contains("correct")) {
      corectionNum++;
    }
  }
  AcurResult = (corectionNum * 100) / position;

  return Math.round(AcurResult);
}

document.addEventListener("keydown", (event) => {
  if (position < chalangeParag.querySelectorAll("span").length) {
    if (isStart === false) {
      isStart = true;
      startGame();
    }
    if (event.key.length == 1) {
      input.focus();

      if (event.key === chalangeParagText.charAt(position)) {
        console.log(
          event.key,
          "correct keep going",
          chalangeParagText.indexOf(position),
        );
        NewText[position].classList.add("correct");
      } else {

        NewText[position].classList.add("incorrect");
      }

      position++;
    }
    accuracySpan.textContent = `${CalculateAcuuracy()}%`;

    if (event.key === "Backspace") {
      if (position > 0) {
        position--;
        NewText[position].classList.remove("correct", "incorrect");
      }
      return;
    }
  }else{
    alert(`your accuracy is ${CalculateAcuuracy()}%`)
  }

});

const Counter = document.querySelector(".timer");
const StartBtn = document.querySelector(".Start-Btn");
const StField = document.querySelector(".StartField");

StartBtn.addEventListener("click", () => {
  isStart = true;
  if (isStart === true) startGame();
});

// buttons difficulty-btn

const difficultyBtn = document.querySelectorAll(".difficulty-btn");

difficultyBtn.forEach((btn) => {
  btn.classList.remove("active");

  btn.addEventListener("click", () => {
    difficultyBtn.forEach((btn) => btn.classList.remove("active"));
    btn.classList.add("active");
  });
});

// buttons difficulty-btn

const timerSecBtn = document.querySelectorAll(".timerSec-btn");

timerSecBtn.forEach((btn) => {
  btn.classList.remove("active");

  btn.addEventListener("click", () => {
    timerSecBtn.forEach((btn) => btn.classList.remove("active"));
    btn.classList.add("active");
  });
});

// calculate Acuuracy
