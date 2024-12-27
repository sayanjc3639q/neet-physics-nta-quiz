let examQuestions = [];
let examState = [];
let currentQIdx = 0;
let examTimerId = null;
let examSecondsLeft = 20 * 60;
let currentStudent = null;
let currentSetObj = null;

const qNumberLabel = document.getElementById("qNumberLabel");
const qTopicLabel = document.getElementById("qTopicLabel");
const qText = document.getElementById("qText");
const qOptions = document.getElementById("qOptions");
const paletteGrid = document.getElementById("paletteGrid");
const examTimerEl = document.getElementById("examTimer");
const activeSetName = document.getElementById("activeSetName");

async function startNtaExam(user, setObj) {
  currentStudent = user;
  currentSetObj = setObj || { id: "set1", title: "Practice Set", durationMins: 20 };
  activeSetName.innerText = currentSetObj.title;

  examQuestions = await fetchQuestionsBySet(currentSetObj.id);
  examState = examQuestions.map(function () {
    return { selected: null, status: "not-visited" };
  });
  currentQIdx = 0;
  examSecondsLeft = (currentSetObj.durationMins || 20) * 60;

  document.getElementById("setsScreen").classList.add("hidden");
  document.getElementById("resultScreen").classList.add("hidden");
  document.getElementById("examScreen").classList.remove("hidden");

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
  examTimerEl.style.color = examSecondsLeft <= 300 ? "#dc2626" : "#1e293b";
}

function loadQuestion(idx) {
  currentQIdx = idx;
  if (examState[idx].status === "not-visited") {
    examState[idx].status = "not-answered";
  }

  const q = examQuestions[idx];
  qNumberLabel.innerText = "Question No. " + (idx + 1);
  qTopicLabel.innerText = q.topic || "Physics";
  qText.innerText = q.question;
  qOptions.innerHTML = "";

  const letters = ["A", "B", "C", "D"];
  q.options.forEach(function (optText, i) {
    const label = document.createElement("label");
    label.className = "q-opt";
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "ntaOption";
    radio.value = String(i);
    if (examState[idx].selected === i) {
      radio.checked = true;
    }
    label.appendChild(radio);
    label.appendChild(document.createTextNode("(" + letters[i] + ") " + optText));
    qOptions.appendChild(label);
  });

  renderPalette();
}

function renderPalette() {
  paletteGrid.innerHTML = "";
  examState.forEach(function (st, idx) {
    const btn = document.createElement("button");
    btn.className = "pal-btn";
    btn.innerText = idx + 1;
    if (idx === currentQIdx) btn.classList.add("current");
    if (st.status === "answered") btn.classList.add("answered");
    else if (st.status === "not-answered") btn.classList.add("not-answered");
    else if (st.status === "review") btn.classList.add("review");
    else if (st.status === "ans-review") btn.classList.add("ans-review");

    btn.addEventListener("click", function () {
      loadQuestion(idx);
    });
    paletteGrid.appendChild(btn);
  });
  updatePaletteCounts();
}

function updatePaletteCounts() {
  const el = document.getElementById("paletteCounts");
  if (!el) return;
  let ans = 0, rev = 0;
  examState.forEach(function (s) {
    if (s.status === "answered" || s.status === "ans-review") ans++;
    if (s.status === "review" || s.status === "ans-review") rev++;
  });
  el.innerText = "Answered: " + ans + " | Review: " + rev + " | Left: " + (examState.length - ans);
}

function getSelectedOption() {
  const checked = qOptions.querySelector('input[name="ntaOption"]:checked');
  return checked ? parseInt(checked.value, 10) : null;
}

function goNextQuestion() {
  const next = (currentQIdx + 1) % examQuestions.length;
  loadQuestion(next);
}

document.getElementById("prevQBtn").addEventListener("click", function () {
  const prev = (currentQIdx - 1 + examQuestions.length) % examQuestions.length;
  loadQuestion(prev);
});

document.getElementById("saveNextBtn").addEventListener("click", function () {
  const sel = getSelectedOption();
  examState[currentQIdx].selected = sel;
  examState[currentQIdx].status = sel !== null ? "answered" : "not-answered";
  goNextQuestion();
});

document.getElementById("saveReviewBtn").addEventListener("click", function () {
  const sel = getSelectedOption();
  examState[currentQIdx].selected = sel;
  examState[currentQIdx].status = sel !== null ? "ans-review" : "review";
  renderPalette();
});

document.getElementById("clearRespBtn").addEventListener("click", function () {
  examState[currentQIdx].selected = null;
  examState[currentQIdx].status = "not-answered";
  const radios = qOptions.querySelectorAll('input[name="ntaOption"]');
  radios.forEach(function (r) { r.checked = false; });
  renderPalette();
});

document.getElementById("reviewNextBtn").addEventListener("click", function () {
  const sel = getSelectedOption();
  examState[currentQIdx].selected = sel;
  examState[currentQIdx].status = sel !== null ? "ans-review" : "review";
  goNextQuestion();
});

async function submitExam() {
  clearInterval(examTimerId);
  let correct = 0;
  let wrong = 0;
  let unattempted = 0;

  examQuestions.forEach(function (q, i) {
    const sel = examState[i].selected;
    if (sel === null) unattempted++;
    else if (sel === q.answer) correct++;
    else wrong++;
  });

  const totalScore = correct * 4 - wrong;
  const maxScore = examQuestions.length * 4;

  await saveSubmission({
    studentId: currentStudent ? currentStudent.id : "guest",
    studentName: currentStudent ? currentStudent.name : "Guest",
    setTitle: currentSetObj ? currentSetObj.title : "Physics Set",
    score: totalScore,
    maxScore: maxScore,
    correct: correct,
    wrong: wrong,
    date: new Date().toLocaleString()
  });

  renderResultsScreen(totalScore, maxScore, correct, wrong, unattempted);
}

document.getElementById("submitExamBtn").addEventListener("click", function () {
  if (confirm("Submit the Physics test now?")) {
    submitExam();
  }
});

function renderResultsScreen(score, maxScore, correct, wrong, unattempted) {
  document.getElementById("examScreen").classList.add("hidden");
  document.getElementById("resultScreen").classList.remove("hidden");

  document.getElementById("scoreSummary").innerHTML =
    '<div class="score-box"><div class="muted">Total Score</div><strong>' + score + " / " + maxScore + "</strong></div>" +
    '<div class="score-box"><div class="muted">Correct (+4)</div><strong style="color:#16a34a;">' + correct + "</strong></div>" +
    '<div class="score-box"><div class="muted">Wrong (-1)</div><strong style="color:#dc2626;">' + wrong + "</strong></div>" +
    '<div class="score-box"><div class="muted">Unattempted</div><strong>' + unattempted + "</strong></div>";

  const reviewList = document.getElementById("reviewList");
  reviewList.innerHTML = "";
  const letters = ["A", "B", "C", "D"];

  examQuestions.forEach(function (q, i) {
    const sel = examState[i].selected;
    const div = document.createElement("div");
    div.className = "review-item";
    div.innerHTML =
      "<strong>Q" + (i + 1) + ". " + q.question + "</strong>" +
      "<p>Your Answer: " + (sel === null ? "Not Attempted" : letters[sel] + ". " + q.options[sel]) + "</p>" +
      "<p>Correct Answer: <strong>" + letters[q.answer] + ". " + q.options[q.answer] + "</strong></p>" +
      '<p class="muted" style="margin:4px 0 0;">Logic: ' + (q.explanation || "") + "</p>";
    reviewList.appendChild(div);
  });
}

document.getElementById("retryExamBtn").addEventListener("click", function () {
  startNtaExam(currentStudent, currentSetObj);
});

document.getElementById("backToSetsBtn").addEventListener("click", function () {
  clearInterval(examTimerId);
  document.getElementById("examScreen").classList.add("hidden");
  loadStudentSets(currentStudent);
});

document.getElementById("resultSetsBtn").addEventListener("click", function () {
  document.getElementById("resultScreen").classList.add("hidden");
  loadStudentSets(currentStudent);
});

document.addEventListener("keydown", function (e) {
  if (document.getElementById("examScreen").classList.contains("hidden")) return;
  if (e.key === "ArrowRight") goNextQuestion();
  if (e.key === "ArrowLeft") {
    const prev = (currentQIdx - 1 + examQuestions.length) % examQuestions.length;
    loadQuestion(prev);
  }
});
