const LOCAL_USERS_KEY = "neet_phy_users";
const LOCAL_QS_KEY = "neet_phy_questions";
const LOCAL_SUBS_KEY = "neet_phy_submissions";

const DEFAULT_USERS = {
  student1: { id: "student1", pass: "neet2024", role: "student", name: "Aarav Sharma" },
  student2: { id: "student2", pass: "neet2024", role: "student", name: "Diya Sen" },
  sir: { id: "sir", pass: "physics123", role: "teacher", name: "Physics Sir" }
};

function ensureLocalSeed() {
  if (!localStorage.getItem(LOCAL_USERS_KEY)) {
    localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(DEFAULT_USERS));
  }
  if (!localStorage.getItem(LOCAL_QS_KEY)) {
    localStorage.setItem(LOCAL_QS_KEY, JSON.stringify(DEFAULT_PHYSICS_QUESTIONS));
  }
  if (!localStorage.getItem(LOCAL_SUBS_KEY)) {
    localStorage.setItem(LOCAL_SUBS_KEY, "[]");
  }
}

ensureLocalSeed();

async function verifyUserLogin(userId, password) {
  if (rtdb) {
    const snap = await rtdb.ref("users/" + userId).once("value");
    const user = snap.val();
    if (user && user.pass === password) {
      return user;
    }
    return null;
  }

  const users = JSON.parse(localStorage.getItem(LOCAL_USERS_KEY) || "{}");
  const found = users[userId];
  if (found && found.pass === password) {
    return found;
  }
  return null;
}

async function fetchQuestions() {
  if (rtdb) {
    const snap = await rtdb.ref("questions").once("value");
    const val = snap.val();
    if (val) {
      return Object.keys(val).map(function (k) {
        return Object.assign({ id: k }, val[k]);
      });
    }
    return DEFAULT_PHYSICS_QUESTIONS.slice();
  }
  return JSON.parse(localStorage.getItem(LOCAL_QS_KEY) || "[]");
}

async function addQuestionToDb(qObj) {
  if (rtdb) {
    const ref = rtdb.ref("questions").push();
    await ref.set(qObj);
    return ref.key;
  }
  const list = JSON.parse(localStorage.getItem(LOCAL_QS_KEY) || "[]");
  const id = "q_" + Date.now();
  list.push(Object.assign({ id: id }, qObj));
  localStorage.setItem(LOCAL_QS_KEY, JSON.stringify(list));
  return id;
}

async function deleteQuestionFromDb(qId) {
  if (rtdb) {
    await rtdb.ref("questions/" + qId).remove();
    return;
  }
  const list = JSON.parse(localStorage.getItem(LOCAL_QS_KEY) || "[]");
  const filtered = list.filter(function (q) { return q.id !== qId; });
  localStorage.setItem(LOCAL_QS_KEY, JSON.stringify(filtered));
}

async function saveSubmission(sub) {
  if (rtdb) {
    await rtdb.ref("submissions").push(sub);
    return;
  }
  const list = JSON.parse(localStorage.getItem(LOCAL_SUBS_KEY) || "[]");
  list.unshift(sub);
  localStorage.setItem(LOCAL_SUBS_KEY, JSON.stringify(list));
}

async function fetchSubmissions() {
  if (rtdb) {
    const snap = await rtdb.ref("submissions").once("value");
    const val = snap.val();
    if (!val) return [];
    return Object.values(val).reverse();
  }
  return JSON.parse(localStorage.getItem(LOCAL_SUBS_KEY) || "[]");
}

async function addStudentToDb(studentObj) {
  if (rtdb) {
    await rtdb.ref("users/" + studentObj.id).set(studentObj);
    return;
  }
  const users = JSON.parse(localStorage.getItem(LOCAL_USERS_KEY) || "{}");
  users[studentObj.id] = studentObj;
  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
}
