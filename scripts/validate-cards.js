// cards.js의 카드 형식을 검사하는 스크립트입니다.
// 사용법: node scripts/validate-cards.js
// 문제가 하나라도 있으면 실패(exit code 1)로 끝나고, GitHub Actions에 빨간 X가 표시됩니다.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

// 허용된 과목명. 새 과목을 만들 때는 여기에 추가합니다.
const ALLOWED_SUBJECTS = [
  "Pharmacology", "Cardiology", "Microbiology", "Biochemistry", "Renal",
  "Endocrine", "Neurology", "Hematology", "Immunology", "Pathology",
  "Physiology", "Anatomy", "Pulmonology", "Gastroenterology", "Reproductive",
  "Musculoskeletal", "Psychiatry", "Dermatology", "Genetics", "Behavioral Science"
];
const REQUIRED = ["subject", "front", "back"];

const file = path.join(__dirname, "..", "cards.js");
const errors = [];
let cards;

try {
  const sandbox = {};
  vm.runInNewContext(fs.readFileSync(file, "utf8") + "\nthis.CARDS = CARDS;", sandbox, { filename: "cards.js" });
  cards = sandbox.CARDS;
} catch (e) {
  console.error("cards.js를 읽을 수 없습니다 (문법 오류일 가능성): " + e.message);
  process.exit(1);
}

if (!Array.isArray(cards) || cards.length === 0) {
  console.error("CARDS가 비어 있거나 배열이 아닙니다.");
  process.exit(1);
}

const seen = new Map();
cards.forEach((card, i) => {
  const label = `카드 ${i + 1}번`;
  if (typeof card !== "object" || card === null) {
    errors.push(`${label}: 객체 형식이 아닙니다.`);
    return;
  }
  for (const key of REQUIRED) {
    if (!(key in card)) errors.push(`${label}: 필수 항목 "${key}"가 없습니다.`);
    else if (typeof card[key] !== "string" || card[key].trim() === "")
      errors.push(`${label}: "${key}"가 비어 있습니다.`);
  }
  for (const key of Object.keys(card)) {
    if (!REQUIRED.includes(key)) errors.push(`${label}: 알 수 없는 항목 "${key}"가 있습니다 (오타 확인).`);
  }
  if (typeof card.subject === "string" && card.subject.trim() && !ALLOWED_SUBJECTS.includes(card.subject))
    errors.push(`${label}: 과목명 "${card.subject}"는 허용 목록에 없습니다 (scripts/validate-cards.js의 ALLOWED_SUBJECTS 참고).`);
  if (typeof card.front === "string" && card.front.trim()) {
    const key = card.front.trim();
    if (seen.has(key)) errors.push(`${label}: 질문이 카드 ${seen.get(key)}번과 중복됩니다: "${key}"`);
    else seen.set(key, i + 1);
  }
});

if (errors.length) {
  console.error(`카드 형식 검사 실패: 문제 ${errors.length}개`);
  errors.forEach((e) => console.error("- " + e));
  process.exit(1);
}

const bySubject = {};
cards.forEach((c) => (bySubject[c.subject] = (bySubject[c.subject] || 0) + 1));
console.log(`카드 형식 검사 통과: 총 ${cards.length}장`);
Object.entries(bySubject).forEach(([s, n]) => console.log(`  ${s}: ${n}장`));
