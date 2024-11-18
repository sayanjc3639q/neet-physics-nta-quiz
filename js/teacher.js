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
