const LOCAL_USERS_KEY = "neet_phy_users";
const LOCAL_SETS_KEY = "neet_phy_sets";
const LOCAL_LIVE_KEY = "neet_phy_live_set";
const LOCAL_QS_KEY = "neet_phy_questions";
const LOCAL_SUBS_KEY = "neet_phy_submissions";

const DEFAULT_USERS = {
  student1: { id: "student1", pass: "neet2024", role: "student", name: "Aarav Sharma" },
  student2: { id: "student2", pass: "neet2024", role: "student", name: "Diya Sen" },
  sir: { id: "sir", pass: "physics123", role: "teacher", name: "Physics Sir" }
};

function assignDefaultSets(qs) {
  return qs.map(function (q, idx) {
    if (q.setId) return q;
    const setId = idx < 9 ? "set1" : idx < 18 ? "set2" : "set3";
    return Object.assign({ setId: setId }, q);
  });
}

function ensureLocalSeed() {
  if (!localStorage.getItem(LOCAL_USERS_KEY)) {
    localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(DEFAULT_USERS));
  }
  if (!localStorage.getItem(LOCAL_SETS_KEY)) {
    localStorage.setItem(LOCAL_SETS_KEY, JSON.stringify(DEFAULT_PRACTICE_SETS));
  }
  if (!localStorage.getItem(LOCAL_QS_KEY)) {
    localStorage.setItem(LOCAL_QS_KEY, JSON.stringify(assignDefaultSets(DEFAULT_PHYSICS_QUESTIONS)));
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

async function fetchPracticeSets() {
  if (rtdb) {
    const snap = await rtdb.ref("practiceSets").once("value");
    const val = snap.val();
    if (val) {
      return Object.keys(val).map(function (k) {
        return Object.assign({ id: k }, val[k]);
      });
    }
    return DEFAULT_PRACTICE_SETS.slice();
  }
  return JSON.parse(localStorage.getItem(LOCAL_SETS_KEY) || "[]");
}

async function createPracticeSet(setObj) {
  if (rtdb) {
    const ref = rtdb.ref("practiceSets").push();
    await ref.set(setObj);
    return ref.key;
  }
  const list = JSON.parse(localStorage.getItem(LOCAL_SETS_KEY) || "[]");
  const id = "set_" + Date.now();
  list.push(Object.assign({ id: id }, setObj));
  localStorage.setItem(LOCAL_SETS_KEY, JSON.stringify(list));
  return id;
}

async function getLiveSetId() {
  if (rtdb) {
    const snap = await rtdb.ref("liveSetId").once("value");
    return snap.val() || "";
  }
  return localStorage.getItem(LOCAL_LIVE_KEY) || "";
}

async function setLiveSetId(setId) {
  if (rtdb) {
    await rtdb.ref("liveSetId").set(setId || "");
    return;
  }
  localStorage.setItem(LOCAL_LIVE_KEY, setId || "");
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
    return assignDefaultSets(DEFAULT_PHYSICS_QUESTIONS);
  }
  return assignDefaultSets(JSON.parse(localStorage.getItem(LOCAL_QS_KEY) || "[]"));
}

async function fetchQuestionsBySet(setId) {
  const all = await fetchQuestions();
  const filtered = all.filter(function (q) { return q.setId === setId; });
  return filtered.length > 0 ? filtered : all.slice(0, 10);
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
