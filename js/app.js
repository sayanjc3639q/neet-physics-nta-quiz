const loginScreen = document.getElementById("loginScreen");
const setsScreen = document.getElementById("setsScreen");
const examScreen = document.getElementById("examScreen");
const resultScreen = document.getElementById("resultScreen");
const teacherScreen = document.getElementById("teacherScreen");
const userBadge = document.getElementById("userBadge");
const dbModeBadge = document.getElementById("dbModeBadge");
const logoutBtn = document.getElementById("logoutBtn");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");

if (rtdb) {
  dbModeBadge.innerText = "Firebase Live";
}

async function loadStudentSets(user) {
  setsScreen.classList.remove("hidden");
  const sets = await fetchPracticeSets();
  const liveId = await getLiveSetId();

  const liveBanner = document.getElementById("liveBanner");
  const liveSet = sets.find(function (s) { return s.id === liveId; });

  if (liveSet) {
    liveBanner.classList.remove("hidden");
    document.getElementById("liveSetTitle").innerText = liveSet.title;
    document.getElementById("liveSetMeta").innerText = liveSet.topic + " | Duration: " + liveSet.durationMins + " mins";
    document.getElementById("joinLiveBtn").onclick = function () {
      startNtaExam(user, liveSet);
    };
  } else {
    liveBanner.classList.add("hidden");
  }

  const grid = document.getElementById("practiceSetsGrid");
  grid.innerHTML = "";
  sets.forEach(function (s) {
    const card = document.createElement("div");
    card.className = "set-card card-3d";
    card.innerHTML =
      "<div>" +
      '<span class="topic-chip">' + s.topic + "</span>" +
      '<h3 style="margin-top:8px;">' + s.title + "</h3>" +
      '<p class="muted" style="margin:6px 0 0;">Duration: ' + s.durationMins + " mins &bull; +4 / -1</p>" +
      "</div>";

    const btn = document.createElement("button");
    btn.className = "btn primary";
    btn.innerText = "Attempt Practice Set";
    btn.onclick = function () {
      startNtaExam(user, s);
    };

    card.appendChild(btn);
    grid.appendChild(card);
  });
}

function showLoggedInView(user) {
  loginScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  logoutBtn.classList.remove("hidden");
  userBadge.innerText = user.name + " (" + user.role.toUpperCase() + ")";

  if (user.role === "teacher") {
    setsScreen.classList.add("hidden");
    examScreen.classList.add("hidden");
    teacherScreen.classList.remove("hidden");
    loadTeacherDashboard();
  } else {
    teacherScreen.classList.add("hidden");
    examScreen.classList.add("hidden");
    loadStudentSets(user);
  }
}

loginForm.addEventListener("submit", async function (e) {
  e.preventDefault();
  loginError.innerText = "";
  const id = document.getElementById("loginId").value.trim();
  const pass = document.getElementById("loginPass").value;

  const user = await verifyUserLogin(id, pass);
  if (!user) {
    loginError.innerText = "Invalid ID or password!";
    return;
  }

  sessionStorage.setItem("neet_active_user", JSON.stringify(user));
  showLoggedInView(user);
});

logoutBtn.addEventListener("click", function () {
  clearInterval(examTimerId);
  sessionStorage.removeItem("neet_active_user");
  loginScreen.classList.remove("hidden");
  setsScreen.classList.add("hidden");
  examScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  teacherScreen.classList.add("hidden");
  logoutBtn.classList.add("hidden");
  userBadge.innerText = "Not Logged In";
  loginForm.reset();
});

const savedUser = sessionStorage.getItem("neet_active_user");
if (savedUser) {
  showLoggedInView(JSON.parse(savedUser));
}
