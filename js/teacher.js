const addQuestionForm = document.getElementById("addQuestionForm");
const createSetForm = document.getElementById("createSetForm");
const teacherMsg = document.getElementById("teacherMsg");
const teacherSetsList = document.getElementById("teacherSetsList");
const newSetSelect = document.getElementById("newSetSelect");
const teacherBankList = document.getElementById("teacherBankList");
const submissionsList = document.getElementById("submissionsList");
const bankCount = document.getElementById("bankCount");

async function loadTeacherDashboard() {
  const sets = await fetchPracticeSets();
  const liveId = await getLiveSetId();

  teacherSetsList.innerHTML = "";
  newSetSelect.innerHTML = "";

  sets.forEach(function (s) {
    const opt = document.createElement("option");
    opt.value = s.id;
    opt.innerText = s.title;
    newSetSelect.appendChild(opt);

    const isLive = s.id === liveId;
    const row = document.createElement("div");
    row.className = "bank-row";

    const info = document.createElement("span");
    info.innerHTML = "<strong>" + s.title + "</strong> (" + s.durationMins + "m)";

    const liveBtn = document.createElement("button");
    liveBtn.className = isLive ? "btn red" : "btn green";
    liveBtn.innerText = isLive ? "Stop Live" : "Make Live";
    liveBtn.onclick = async function () {
      await setLiveSetId(isLive ? "" : s.id);
      teacherMsg.innerText = isLive ? "Live exam stopped." : "Practice Set is now LIVE for students!";
      loadTeacherDashboard();
    };

    row.appendChild(info);
    row.appendChild(liveBtn);
    teacherSetsList.appendChild(row);
  });

  const questions = await fetchQuestions();
  bankCount.innerText = questions.length;
  teacherBankList.innerHTML = "";

  questions.forEach(function (q, idx) {
    const row = document.createElement("div");
    row.className = "bank-row";

    const info = document.createElement("span");
    info.innerText = (idx + 1) + ". [" + q.topic + "] " + q.question.slice(0, 52) + "...";

    const delBtn = document.createElement("button");
    delBtn.className = "btn outline";
    delBtn.innerText = "Delete";
    delBtn.onclick = async function () {
      await deleteQuestionFromDb(q.id);
      loadTeacherDashboard();
    };

    row.appendChild(info);
    row.appendChild(delBtn);
    teacherBankList.appendChild(row);
  });

  const subs = await fetchSubmissions();
  submissionsList.innerHTML = "";
  if (subs.length === 0) {
    submissionsList.innerHTML = '<p class="muted">No student submissions yet.</p>';
  } else {
    subs.forEach(function (s) {
      const row = document.createElement("div");
      row.className = "bank-row";
      row.innerText = s.studentName + " — " + (s.setTitle || "Test") + " — " + s.score + "/" + s.maxScore + " (" + s.date + ")";
      submissionsList.appendChild(row);
    });
  }
}

createSetForm.addEventListener("submit", async function (e) {
  e.preventDefault();
  const setObj = {
    title: document.getElementById("newSetTitle").value.trim(),
    topic: document.getElementById("newSetTopic").value.trim(),
    durationMins: parseInt(document.getElementById("newSetDuration").value, 10) || 20
  };
  await createPracticeSet(setObj);
  createSetForm.reset();
  teacherMsg.innerText = "Practice Set created: " + setObj.title;
  loadTeacherDashboard();
});

addQuestionForm.addEventListener("submit", async function (e) {
  e.preventDefault();
  const qObj = {
    setId: newSetSelect.value || "set1",
    topic: document.getElementById("newTopic").value.trim(),
    question: document.getElementById("newQText").value.trim(),
    options: [
      document.getElementById("optA").value.trim(),
      document.getElementById("optB").value.trim(),
      document.getElementById("optC").value.trim(),
      document.getElementById("optD").value.trim()
    ],
    answer: parseInt(document.getElementById("correctOpt").value, 10),
    explanation: document.getElementById("newExplanation").value.trim()
  };

  await addQuestionToDb(qObj);
  addQuestionForm.reset();
  teacherMsg.innerText = "Question added to " + qObj.setId + "!";
  loadTeacherDashboard();
});

document.getElementById("resetBankBtn").addEventListener("click", function () {
  if (confirm("Restore default physics question bank?")) {
    localStorage.setItem(LOCAL_QS_KEY, JSON.stringify(assignDefaultSets(DEFAULT_PHYSICS_QUESTIONS)));
    teacherMsg.innerText = "Default questions restored.";
    loadTeacherDashboard();
  }
});

document.getElementById("addStudentForm").addEventListener("submit", async function (e) {
  e.preventDefault();
  const sObj = {
    id: document.getElementById("stuId").value.trim(),
    name: document.getElementById("stuName").value.trim(),
    pass: document.getElementById("stuPass").value,
    role: "student"
  };
  await addStudentToDb(sObj);
  document.getElementById("addStudentForm").reset();
  teacherMsg.innerText = "Student login created: " + sObj.id;
});
