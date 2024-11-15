let examQuestions = [];
let examState = [];
let currentQIdx = 0;
let examTimerId = null;
let examSecondsLeft = 45 * 60;
let currentStudent = null;

const qNumberLabel = document.getElementById("qNumberLabel");
const qTopicLabel = document.getElementById("qTopicLabel");
const qText = document.getElementById("qText");
const qOptions = document.getElementById("qOptions");
const paletteGrid = document.getElementById("paletteGrid");
const examTimerEl = document.getElementById("examTimer");

async function startNtaExam(user) {
  currentStudent = user;
  examQuestions = await fetchQuestions();
  examState = examQuestions.map(function () {
    return { selected: null, status: "not-visited" };
  });
  currentQIdx = 0;
  examSecondsLeft = Math.max(examQuestions.length * 60, 600);
  startExamTimer();
  loadQuestion(0);
}

function startExamTimer() {
  clearInterval(examTimerId);
  updateTimerText();
  examTimerId = setInterval(function () {
    examSecondsLeft--;
    updateTimerText();
    if (examSecondsLeft <= 0) {
      clearInterval(examTimerId);
      submitExam();
    }
  }, 1000);
}

function updateTimerText() {
  const m = Math.floor(examSecondsLeft / 60);
  const s = examSecondsLeft % 60;
  examTimerEl.innerText = (m < 10 ? "0" + m : m) + ":" + (s < 10 ? "0" + s : s);
}
