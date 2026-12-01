// 알고/모름 기록은 브라우저 localStorage에 저장되어 새로고침해도 유지됩니다.
const STORAGE_KEY = "usmle-flashcards-status";
const status = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); // { 카드번호: "known" | "unknown" }

let deck = [];      // 현재 보고 있는 카드 번호 목록
let pos = 0;

const $ = (id) => document.getElementById(id);
const card = $("card");

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(status));
}

function buildDeck(onlyUnknown = false) {
  const subject = $("subject").value;
  deck = CARDS.map((_, i) => i).filter((i) =>
    (subject === "all" || CARDS[i].subject === subject) &&
    (!onlyUnknown || status[i] === "unknown")
  );
  pos = 0;
  render();
}

function render() {
  card.classList.remove("flipped", "known", "unknown");
  if (deck.length === 0) {
    $("front").textContent = "해당하는 카드가 없습니다.";
    $("back").textContent = "";
    $("tagFront").textContent = $("tagBack").textContent = "";
    $("progress").textContent = "0 / 0";
  } else {
    const i = deck[pos];
    const c = CARDS[i];
    $("front").textContent = c.front;
    $("back").textContent = c.back;
    $("tagFront").textContent = $("tagBack").textContent = c.subject;
    $("progress").textContent = `${pos + 1} / ${deck.length}`;
    if (status[i]) card.classList.add(status[i]);
  }
  const values = Object.values(status);
  $("knownCount").textContent = values.filter((v) => v === "known").length;
  $("unknownCount").textContent = values.filter((v) => v === "unknown").length;
}

function flip() { if (deck.length) card.classList.toggle("flipped"); }
function move(step) {
  if (!deck.length) return;
  pos = (pos + step + deck.length) % deck.length;
  render();
}
function mark(value) {
  if (!deck.length) return;
  status[deck[pos]] = value;
  save();
  move(1);
}

// 과목 선택 목록 채우기
const subjects = [...new Set(CARDS.map((c) => c.subject))];
$("subject").innerHTML =
  `<option value="all">전체 (${CARDS.length})</option>` +
  subjects.map((s) => `<option value="${s}">${s}</option>`).join("");

$("subject").addEventListener("change", () => buildDeck());
$("cardWrap").addEventListener("click", flip);
$("prev").addEventListener("click", () => move(-1));
$("next").addEventListener("click", () => move(1));
$("known").addEventListener("click", () => mark("known"));
$("unknown").addEventListener("click", () => mark("unknown"));
$("reviewUnknown").addEventListener("click", () => buildDeck(true));
$("shuffle").addEventListener("click", () => {
  for (let k = deck.length - 1; k > 0; k--) {
    const j = Math.floor(Math.random() * (k + 1));
    [deck[k], deck[j]] = [deck[j], deck[k]];
  }
  pos = 0;
  render();
});
$("reset").addEventListener("click", () => {
  Object.keys(status).forEach((k) => delete status[k]);
  save();
  buildDeck();
});

document.addEventListener("keydown", (e) => {
  if (e.target.tagName === "SELECT") return;
  if (e.code === "Space") { e.preventDefault(); flip(); }
  else if (e.key === "ArrowRight") move(1);
  else if (e.key === "ArrowLeft") move(-1);
  else if (e.key === "1") mark("unknown");
  else if (e.key === "2") mark("known");
});

buildDeck();
