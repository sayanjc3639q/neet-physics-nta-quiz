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
