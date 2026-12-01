// USMLE Step 1 high-yield 샘플 카드
// 카드를 추가하려면 아래 배열에 { subject, front, back } 객체를 하나 더 넣으면 됩니다.
const CARDS = [
  { subject: "Pharmacology", front: "Warfarin 효과를 reverse하는 약물은?", back: "Vitamin K (느림), 급할 때는 FFP 또는 PCC (prothrombin complex concentrate)" },
  { subject: "Pharmacology", front: "Heparin overdose의 antidote는?", back: "Protamine sulfate" },
  { subject: "Pharmacology", front: "Acetaminophen overdose의 antidote는?", back: "N-acetylcysteine (glutathione 보충)" },
  { subject: "Pharmacology", front: "Malignant hyperthermia의 치료제는?", back: "Dantrolene (ryanodine receptor 차단)" },
  { subject: "Cardiology", front: "Fixed splitting of S2가 들리는 질환은?", back: "Atrial septal defect (ASD)" },
  { subject: "Cardiology", front: "Rheumatic fever에서 가장 흔히 침범되는 판막은?", back: "Mitral valve (mitral regurgitation 초기, mitral stenosis 후기)" },
  { subject: "Cardiology", front: "Beck's triad의 세 가지 소견은?", back: "Hypotension, distended neck veins (JVD), muffled heart sounds: cardiac tamponade" },
  { subject: "Microbiology", front: "Currant jelly sputum을 일으키는 균은?", back: "Klebsiella pneumoniae (알코올 중독자, aspiration)" },
  { subject: "Microbiology", front: "Rice-water diarrhea를 일으키는 균은?", back: "Vibrio cholerae (cholera toxin, cAMP 증가)" },
  { subject: "Microbiology", front: "Owl's eye inclusion이 보이는 바이러스는?", back: "Cytomegalovirus (CMV)" },
  { subject: "Biochemistry", front: "Lesch-Nyhan syndrome에서 결핍된 효소는?", back: "HGPRT (hypoxanthine-guanine phosphoribosyltransferase): hyperuricemia, self-mutilation" },
  { subject: "Biochemistry", front: "Wernicke encephalopathy와 관련된 vitamin 결핍은?", back: "Thiamine (Vitamin B1) 결핍" },
  { subject: "Biochemistry", front: "Glucose-6-phosphatase 결핍 질환은?", back: "Von Gierke disease (Type I glycogen storage disease): severe fasting hypoglycemia, hepatomegaly" },
  { subject: "Renal", front: "Muddy brown granular cast가 보이는 질환은?", back: "Acute tubular necrosis (ATN)" },
  { subject: "Renal", front: "RBC cast가 시사하는 것은?", back: "Glomerulonephritis (nephritic syndrome)" },
  { subject: "Endocrine", front: "Primary hyperaldosteronism (Conn syndrome)의 전형적 소견은?", back: "Hypertension, hypokalemia, metabolic alkalosis, low renin" },
  { subject: "Endocrine", front: "MEN 2A의 구성 질환은?", back: "Medullary thyroid carcinoma, pheochromocytoma, parathyroid hyperplasia (RET mutation)" },
  { subject: "Neurology", front: "Broca aphasia의 병변 위치는?", back: "Inferior frontal gyrus (dominant hemisphere): non-fluent, comprehension 보존" },
  { subject: "Hematology", front: "Bite cell과 Heinz body가 보이는 질환은?", back: "G6PD deficiency (oxidative stress 후 hemolysis)" },
  { subject: "Immunology", front: "Type IV hypersensitivity의 예시는?", back: "PPD (TB skin test), contact dermatitis (poison ivy): T cell 매개, delayed" }
];
