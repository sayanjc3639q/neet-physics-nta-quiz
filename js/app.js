const loginScreen = document.getElementById("loginScreen");
const examScreen = document.getElementById("examScreen");
const resultScreen = document.getElementById("resultScreen");
const teacherScreen = document.getElementById("teacherScreen");
const userBadge = document.getElementById("userBadge");
const logoutBtn = document.getElementById("logoutBtn");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");

function showLoggedInView(user) {
  loginScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  logoutBtn.classList.remove("hidden");
  userBadge.innerText = user.name + " (" + user.role.toUpperCase() + ")";

  if (user.role === "teacher") {
    examScreen.classList.add("hidden");
    teacherScreen.classList.remove("hidden");
    loadTeacherDashboard();
  } else {
    teacherScreen.classList.add("hidden");
    examScreen.classList.remove("hidden");
    startNtaExam(user);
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
