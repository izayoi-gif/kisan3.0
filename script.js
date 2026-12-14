const startButton = document.getElementById("startButton");
const submitButton = document.getElementById("submitButton");
const timeResult = document.getElementById("timeResult");
const scoreResult = document.getElementById("scoreResult");
const questionRows = [...document.querySelectorAll(".question-row")];
const answerFields = [...document.querySelectorAll(".answer")];
const feedbackFields = [...document.querySelectorAll(".feedback")];

// 問題や正解を変えるときは、この配列を編集してください。
const questions = [
  { text: "2+5=?", answer: 7 },
  { text: "8-3=?", answer: 5 },
  { text: "4+3=?", answer: 7 },
  { text: "9-4=?", answer: 5 },
  { text: "6+2=?", answer: 8 }
];

let startedAt = null;
let clockInterval = null;

function formatTime(milliseconds) {
  const tenths = Math.floor(milliseconds / 100);
  const minutes = Math.floor(tenths / 600);
  const seconds = Math.floor((tenths % 600) / 10);
  const decimal = tenths % 10;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${decimal}`;
}

function updateClock() {
  if (startedAt !== null) {
    timeResult.textContent = formatTime(performance.now() - startedAt);
  }
}

questionRows.forEach((row, index) => {
  row.querySelector(".equation").textContent = questions[index].text;
});

startButton.addEventListener("click", () => {
  startedAt = performance.now();

  answerFields.forEach((field, index) => {
    field.value = "";
    field.disabled = false;
    field.classList.remove("correct", "incorrect");
    feedbackFields[index].textContent = "";
    feedbackFields[index].classList.remove("correct-text");
  });

  timeResult.textContent = "00:00.0";
  scoreResult.textContent = "計算して答えを入力してください。";
  startButton.disabled = true;
  submitButton.disabled = false;

  clearInterval(clockInterval);
  clockInterval = setInterval(updateClock, 100);
  answerFields[0].focus();
});

submitButton.addEventListener("click", () => {
  if (startedAt === null) return;

  timeResult.textContent = formatTime(performance.now() - startedAt);
  clearInterval(clockInterval);
  clockInterval = null;

  let correctCount = 0;

  answerFields.forEach((field, index) => {
    const entered = field.value.trim();
    const isCorrect = entered !== "" && Number(entered) === questions[index].answer;

    field.classList.toggle("correct", isCorrect);
    field.classList.toggle("incorrect", !isCorrect);
    field.disabled = true;

    if (isCorrect) {
      correctCount++;
      feedbackFields[index].textContent = "正解です！";
      feedbackFields[index].classList.add("correct-text");
    } else {
      feedbackFields[index].textContent = `不正解です。正解：${questions[index].answer}`;
      feedbackFields[index].classList.remove("correct-text");
    }
  });

  scoreResult.textContent = `正解数：${correctCount} / ${questions.length}問`;
  startedAt = null;
  startButton.disabled = false;
  submitButton.disabled = true;
});
