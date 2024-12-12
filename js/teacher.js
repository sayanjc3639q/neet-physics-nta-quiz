const addQuestionForm = document.getElementById("addQuestionForm");
const teacherMsg = document.getElementById("teacherMsg");
const teacherBankList = document.getElementById("teacherBankList");
const submissionsList = document.getElementById("submissionsList");
const bankCount = document.getElementById("bankCount");

async function loadTeacherDashboard() {
  const questions = await fetchQuestions();
  bankCount.innerText = questions.length;
  teacherBankList.innerHTML = "";

  questions.forEach(function (q, idx) {
    const row = document.createElement("div");
    row.className = "bank-row";

    const info = document.createElement("span");
    info.innerText = (idx + 1) + ". [" + q.topic + "] " + q.question.slice(0, 60) + "...";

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
      row.innerText = s.studentName + " (" + s.studentId + ") — " + s.score + "/" + s.maxScore + " (" + s.date + ")";
      submissionsList.appendChild(row);
    });
  }
}

addQuestionForm.addEventListener("submit", async function (e) {
  e.preventDefault();
  const qObj = {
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
  teacherMsg.innerText = "Question added successfully!";
  loadTeacherDashboard();
});

document.getElementById("resetBankBtn").addEventListener("click", function () {
  if (confirm("Restore default physics question bank?")) {
    localStorage.setItem(LOCAL_QS_KEY, JSON.stringify(DEFAULT_PHYSICS_QUESTIONS));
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
