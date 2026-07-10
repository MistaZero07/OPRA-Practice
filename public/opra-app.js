const CONTENT_AREAS = [
  "Biomedical Sciences",
  "Medicinal Chemistry and Biopharmaceutics",
  "Pharmacokinetics and Pharmacodynamics",
  "Pharmacology and Toxicology",
  "Therapeutics and Patient Care",
];

const AREA_DISTRIBUTION = {
  "Biomedical Sciences": 24,
  "Medicinal Chemistry and Biopharmaceutics": 12,
  "Pharmacokinetics and Pharmacodynamics": 12,
  "Pharmacology and Toxicology": 18,
  "Therapeutics and Patient Care": 54,
};

const SETS = [
  { id: 1, title: "Foundation Review", tone: "fundamental knowledge with balanced difficulty" },
  { id: 2, title: "Clinical Integration", tone: "patient cases, interactions, monitoring, and treatment selection" },
  { id: 3, title: "Calculations and Pharmacokinetics", tone: "calculations and pharmacokinetic reasoning" },
  { id: 4, title: "Advanced Therapeutics", tone: "comorbidities, renal or hepatic dysfunction, pregnancy, paediatrics, and older adults" },
  { id: 5, title: "Final Mock Examination", tone: "realistic mixed OPRA-style challenge" },
];

const SUBTOPICS = {
  "Biomedical Sciences": [
    "Cardiovascular system", "Respiratory system", "Nervous system", "Digestive system",
    "Renal system", "Endocrine system", "Reproductive system", "Blood and body fluids",
    "Physiology", "Pathophysiology", "Microbiology", "Immunology", "Vaccines",
    "Electrolytes", "Acid-base disorders", "Laboratory values", "Diagnostic tests",
    "Disease signs and symptoms",
  ],
  "Medicinal Chemistry and Biopharmaceutics": [
    "Drug physicochemical properties", "Solubility", "Dissolution", "Partition coefficient",
    "Ionisation", "pH and pKa", "Dosage forms", "Suspensions", "Emulsions", "Solutions",
    "Drug stability", "Hydrolysis", "Oxidation", "Zero-order degradation",
    "First-order degradation", "Sterilisation", "Preservatives", "Drug delivery routes",
    "Modified-release formulations",
  ],
  "Pharmacokinetics and Pharmacodynamics": [
    "Absorption", "Distribution", "Metabolism", "Excretion", "Bioavailability",
    "Bioequivalence", "Volume of distribution", "Clearance", "Half-life", "Steady state",
    "Protein binding", "First-pass metabolism", "Loading dose", "Maintenance dose",
    "Renal adjustment", "Hepatic adjustment", "Concentration-time curves",
    "Therapeutic drug monitoring", "Narrow therapeutic index", "Drug metabolism enzymes",
    "Receptor theory", "Signal transduction",
  ],
  "Pharmacology and Toxicology": [
    "Mechanisms of action", "Receptor agonists", "Partial agonists", "Antagonists",
    "Dose-response relationships", "Enzyme inhibition", "Enzyme induction", "Drug interactions",
    "Adverse drug reactions", "Toxicity", "Overdose", "Antidotes", "Cardiovascular drugs",
    "Central nervous system drugs", "Anticoagulants", "Antiplatelets", "Chemotherapy",
    "Antibiotics", "Opioids", "Sedatives", "Toxic alcohols", "Paracetamol toxicity",
    "Organophosphate toxicity",
  ],
  "Therapeutics and Patient Care": [
    "Treatment selection", "Primary care management", "Patient counselling", "Adherence",
    "Monitoring", "Disease prevention", "Health promotion", "Paediatrics", "Pregnancy",
    "Breastfeeding", "Older adults", "Renal impairment", "Hepatic impairment",
    "Dose calculations", "Weight-based doses", "Body-surface-area doses", "Dilution",
    "Concentration", "Infusion rates", "Milliequivalents", "Milliosmoles", "Reconstitution",
    "BMI", "Creatinine clearance", "Diabetes", "Hypertension", "Heart failure", "Asthma",
    "COPD", "Infection", "Pain", "Migraine", "Gout", "Anticoagulation",
    "Gastrointestinal disorders", "Endocrine disorders", "Mental health conditions",
    "Neurological disorders", "Dermatology", "Confidentiality",
    "Professional communication", "Harm minimisation",
  ],
};

const KNOWLEDGE = {
  "Cardiovascular system": ["the sinoatrial node normally initiates cardiac depolarisation", "Atrio-ventricular node", "Purkinje fibre", "Aortic valve"],
  "Respiratory system": ["surfactant lowers alveolar surface tension", "Haemoglobin", "Pleura", "Bronchial cartilage"],
  "Nervous system": ["acetylcholine is the main neurotransmitter at the neuromuscular junction", "Dopamine", "Noradrenaline", "GABA"],
  "Digestive system": ["bile salts aid emulsification and absorption of dietary lipids", "Pepsinogen", "Intrinsic factor", "Gastrin"],
  "Renal system": ["the glomerulus performs the first filtration step in urine formation", "Loop of Henle", "Collecting duct", "Renal pelvis"],
  "Endocrine system": ["insulin promotes cellular glucose uptake and glycogen synthesis", "Glucagon", "Cortisol", "Thyroxine"],
  "Reproductive system": ["follicle-stimulating hormone supports ovarian follicle development", "Prolactin", "Oxytocin", "Adrenaline"],
  "Blood and body fluids": ["albumin is the major contributor to plasma oncotic pressure", "Fibrinogen", "Haemoglobin", "Platelets"],
  "Physiology": ["negative feedback helps maintain homeostasis", "Positive feedback", "Osmotic lysis", "Passive collapse"],
  "Pathophysiology": ["oedema can result from reduced plasma oncotic pressure", "Raised albumin", "Reduced capillary pressure", "Low sodium intake"],
  "Microbiology": ["Gram-positive bacteria have a thick peptidoglycan cell wall", "Outer lipid membrane only", "No cell wall", "Sterol membrane"],
  "Immunology": ["IgE is strongly associated with immediate hypersensitivity reactions", "IgA", "IgM", "IgG"],
  "Vaccines": ["live attenuated vaccines are generally avoided in severe immunosuppression", "Inactivated vaccines", "Toxoid vaccines", "Subunit vaccines"],
  "Electrolytes": ["hypokalaemia can increase the risk of ventricular arrhythmias", "Hypermagnesaemia", "Hypercalcaemia", "Hyponatraemia only"],
  "Acid-base disorders": ["metabolic acidosis is commonly associated with a reduced bicarbonate concentration", "Raised bicarbonate", "Reduced chloride", "Raised pH only"],
  "Laboratory values": ["INR is used to monitor warfarin anticoagulation intensity", "HbA1c", "Serum ferritin", "C-reactive protein"],
  "Diagnostic tests": ["spirometry can help confirm obstructive lung disease", "Electroencephalogram", "Bone densitometry", "Audiometry"],
  "Disease signs and symptoms": ["unilateral facial droop and arm weakness are warning signs of stroke", "Pruritic rash", "Polyuria only", "Nocturnal cough only"],
};

const THERAPY_FACTS = [
  ["Hypertension", "an angiotensin-converting enzyme inhibitor or angiotensin receptor blocker is often appropriate when albuminuric chronic kidney disease is present", "monitor serum creatinine and potassium after initiation"],
  ["Diabetes", "metformin is commonly used first line when renal function is suitable", "review eGFR and gastrointestinal tolerability"],
  ["Heart failure", "a beta blocker with heart-failure evidence is titrated slowly when the patient is euvolaemic", "monitor heart rate, blood pressure, symptoms, and weight"],
  ["Asthma", "inhaled corticosteroid-containing therapy reduces exacerbation risk", "check inhaler technique and symptom control"],
  ["COPD", "long-acting bronchodilators improve persistent breathlessness", "monitor exacerbation frequency and inhaler technique"],
  ["Infection", "antibiotic choice should reflect likely pathogen, severity, allergies, and renal function", "review cultures and clinical response"],
  ["Pain", "paracetamol can be used for mild pain when total daily dose limits are respected", "check duplicate combination products"],
  ["Migraine", "triptans are used for acute migraine but are avoided in significant uncontrolled cardiovascular disease", "assess attack frequency and medicine overuse"],
  ["Gout", "allopurinol is started low and titrated to serum urate target", "continue flare prophylaxis during initiation when indicated"],
  ["Anticoagulation", "direct oral anticoagulant dosing depends on indication, renal function, age, and interacting medicines", "monitor renal function and bleeding signs"],
  ["Gastrointestinal disorders", "proton pump inhibitors reduce gastric acid secretion", "review duration and alarm symptoms"],
  ["Endocrine disorders", "levothyroxine is adjusted using thyroid function tests and symptoms", "separate administration from iron or calcium"],
  ["Mental health conditions", "selective serotonin reuptake inhibitors are common first-line medicines for depression", "review response, adverse effects, and suicidality risk"],
  ["Neurological disorders", "levodopa can improve motor symptoms in Parkinson disease", "watch for wearing-off and dyskinesia"],
  ["Dermatology", "topical corticosteroid potency should match site, severity, and duration", "avoid prolonged high-potency use on the face"],
];

const state = {
  questions: [],
  route: "",
  sessions: {},
  attempts: [],
  activeSession: null,
  timerId: null,
  supabase: null,
  user: null,
};

const storage = {
  load() {
    const raw = localStorage.getItem("opra-practice-hub");
    if (!raw) return { sessions: {}, attempts: [] };
    try {
      return JSON.parse(raw);
    } catch {
      return { sessions: {}, attempts: [] };
    }
  },
  save() {
    localStorage.setItem("opra-practice-hub", JSON.stringify({
      sessions: state.sessions,
      attempts: state.attempts,
    }));
  },
};

function initSupabase() {
  const url = localStorage.getItem("opra_supabase_url") || window.OPRA_SUPABASE_URL;
  const key = localStorage.getItem("opra_supabase_key") || window.OPRA_SUPABASE_KEY;
  if (!url || !key || !window.supabase?.createClient) return;
  state.supabase = window.supabase.createClient(url, key);
}

function seeded(seed) {
  let value = seed % 2147483647;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function pick(list, index) {
  return list[index % list.length];
}

function difficultyFor(n) {
  const cycle = n % 20;
  if (cycle < 11) return "Recall";
  if (cycle < 17) return "Understanding";
  return "Application";
}

function buildOptionSet(correct, wrongs, seedIndex) {
  const letters = ["A", "B", "C", "D"];
  const correctIndex = seedIndex % 4;
  const source = wrongs.filter((item) => item !== correct).slice(0, 3);
  while (source.length < 3) source.push(`Alternative ${source.length + 1}`);
  const texts = [];
  let wrongIndex = 0;
  for (let i = 0; i < 4; i += 1) {
    texts.push(i === correctIndex ? correct : source[wrongIndex++]);
  }
  return {
    options: letters.map((id, i) => ({ id, text: texts[i] })),
    correctAnswer: letters[correctIndex],
  };
}

function makeRecallQuestion(ctx) {
  const { area, subtopic, examSet, questionNumber, localIndex } = ctx;
  if (area === "Biomedical Sciences") {
    const fact = KNOWLEDGE[subtopic] || KNOWLEDGE.Physiology;
    const answerText = fact[0].replace(/^the /, "The ");
    const optionSet = buildOptionSet(answerText, fact.slice(1).map((x) => `${x} is the MOST specific answer`), localIndex);
    return {
      question: `Which statement is MOST accurate regarding ${subtopic.toLowerCase()}?`,
      ...optionSet,
      explanation: `${answerText}. This principle is a core biomedical science concept used when interpreting disease states and medicine effects.`,
      referenceNote: `OPRA ${area}: ${subtopic}`,
    };
  }
  if (area === "Medicinal Chemistry and Biopharmaceutics") {
    const pairs = {
      Solubility: ["salt formation can increase aqueous solubility for some ionisable medicines", "It always lowers dissolution", "It prevents ionisation", "It removes pH effects"],
      Dissolution: ["smaller particle size usually increases dissolution rate by increasing surface area", "larger particles always dissolve faster", "coating always prevents dissolution", "viscosity has no effect"],
      "pH and pKa": ["weak acids are more unionised when pH is below pKa", "weak acids are fully ionised below pKa", "pKa equals partition coefficient", "pH does not affect ionisation"],
      "Drug stability": ["hydrolysis and oxidation are common chemical degradation pathways", "sedimentation is chemical degradation", "flocculation is oxidative loss", "osmotic pressure is degradation"],
      "Modified-release formulations": ["modified-release products should generally not be crushed unless product information confirms it is safe", "all can be crushed", "all require refrigeration", "they release only in the stomach"],
    };
    const fact = pairs[subtopic] || ["ionisation, solubility, and permeability influence medicine absorption", "colour determines absorption", "tablet size alone predicts bioavailability", "packaging removes degradation risk"];
    const optionSet = buildOptionSet(fact[0], fact.slice(1), localIndex);
    return {
      question: `Which statement is CORRECT for ${subtopic.toLowerCase()}?`,
      ...optionSet,
      explanation: `${fact[0][0].toUpperCase()}${fact[0].slice(1)}. Formulation decisions are based on physicochemical properties and intended delivery site.`,
      referenceNote: `OPRA ${area}: ${subtopic}`,
    };
  }
  if (area === "Pharmacology and Toxicology") {
    const fact = pick([
      ["naloxone reverses opioid toxicity by competitively antagonising opioid receptors", "flumazenil reverses opioids", "atropine reverses opioids", "vitamin K reverses opioids"],
      ["enzyme induction can reduce exposure to medicines metabolised by the induced pathway", "enzyme induction always increases toxicity", "enzyme induction has immediate maximal effect", "enzyme induction only affects renal clearance"],
      ["partial agonists can produce a lower maximal effect than full agonists", "partial agonists always have no intrinsic activity", "partial agonists are irreversible antagonists", "partial agonists bind only enzymes"],
      ["N-acetylcysteine replenishes glutathione in paracetamol toxicity", "calcium folinate replenishes glutathione", "phytomenadione neutralises paracetamol", "protamine treats paracetamol toxicity"],
    ], localIndex);
    const optionSet = buildOptionSet(fact[0], fact.slice(1), localIndex);
    return {
      question: `Which statement is MOST appropriate for ${subtopic.toLowerCase()}?`,
      ...optionSet,
      explanation: `${fact[0][0].toUpperCase()}${fact[0].slice(1)}. Recognising mechanism, timing, and toxicity pattern helps guide urgent management.`,
      referenceNote: `OPRA ${area}: ${subtopic}`,
    };
  }
  const therapy = pick(THERAPY_FACTS, localIndex + examSet);
  const optionSet = buildOptionSet(therapy[1], [
    "choose treatment without assessing renal function, interactions, or monitoring needs",
    "withhold all counselling until the next appointment",
    "use the highest available dose first to shorten titration",
  ], localIndex);
  return {
    question: `For a patient requiring care in ${subtopic.toLowerCase()}, which approach is MOST appropriate?`,
    ...optionSet,
    explanation: `${therapy[1][0].toUpperCase()}${therapy[1].slice(1)}; ${therapy[2]}.`,
    referenceNote: `OPRA ${area}: ${subtopic}`,
  };
}

function makeUnderstandingQuestion(ctx) {
  const { area, subtopic, examSet, localIndex } = ctx;
  if (area === "Pharmacokinetics and Pharmacodynamics") {
    const concepts = [
      ["Half-life", "about four to five half-lives are usually needed to approach steady state", "one half-life always gives complete steady state", "steady state is unrelated to half-life", "steady state occurs only after a loading dose"],
      ["Volume of distribution", "a high apparent volume of distribution suggests extensive tissue distribution", "it proves renal failure", "it equals oral bioavailability", "it measures receptor affinity"],
      ["Protein binding", "reduced albumin can increase the unbound fraction of highly albumin-bound medicines", "it reduces unbound medicine for all drugs", "it prevents metabolism", "it guarantees toxicity"],
      ["First-pass metabolism", "high first-pass metabolism can reduce oral bioavailability", "it increases all oral bioavailability", "it occurs only in the kidney", "it eliminates intravenous medicines before circulation"],
      ["Bioequivalence", "bioequivalent products have comparable rate and extent of absorption within accepted limits", "they must contain different active ingredients", "they require identical colour and shape", "they cannot differ in excipients"],
    ];
    const fact = pick(concepts, localIndex);
    const optionSet = buildOptionSet(fact[1], fact.slice(2), localIndex);
    return {
      question: `A medicine review focuses on ${subtopic.toLowerCase()}. Which interpretation is MOST accurate?`,
      ...optionSet,
      explanation: `${fact[1][0].toUpperCase()}${fact[1].slice(1)}. This interpretation supports dose selection and monitoring decisions.`,
    };
  }
  if (area === "Biomedical Sciences") {
    const optionSet = buildOptionSet("the finding should be interpreted with symptoms, medicines, and other laboratory results", [
      "one isolated value always confirms the diagnosis",
      "medicine history is irrelevant to laboratory interpretation",
      "diagnostic tests replace clinical assessment in every case",
    ], localIndex);
    return {
      question: `A patient has an abnormal result related to ${subtopic.toLowerCase()}. What is the MOST appropriate interpretation principle?`,
      ...optionSet,
      explanation: "Laboratory and diagnostic findings are most useful when interpreted with the clinical picture, medicine exposure, and trend over time.",
    };
  }
  if (area === "Medicinal Chemistry and Biopharmaceutics") {
    const optionSet = buildOptionSet("changes in pH, excipients, and dosage form can alter dissolution, stability, or absorption", [
      "excipients never influence medicine performance",
      "all dosage forms produce identical absorption profiles",
      "chemical stability is unrelated to storage conditions",
    ], localIndex);
    return {
      question: `Why can formulation factors matter for ${subtopic.toLowerCase()}?`,
      ...optionSet,
      explanation: "Formulation can change how the active ingredient dissolves, remains stable, and reaches the absorption site.",
    };
  }
  if (area === "Pharmacology and Toxicology") {
    const optionSet = buildOptionSet("the onset and offset of an interaction may depend on enzyme turnover and medicine half-life", [
      "all interactions begin and end immediately",
      "only injectable medicines interact",
      "adverse reactions prove an allergy in every case",
    ], localIndex);
    return {
      question: `A prescriber asks about a clinically important interaction involving ${subtopic.toLowerCase()}. Which explanation is MOST accurate?`,
      ...optionSet,
      explanation: "Interaction management depends on mechanism, timing, patient risk, and the pharmacokinetic profile of the affected medicine.",
    };
  }
  const optionSet = buildOptionSet("the plan should include indication, patient factors, contraindications, counselling, and monitoring", [
    "the lowest acquisition cost is the only relevant factor",
    "monitoring is unnecessary after symptom improvement",
    "patient preference should always be ignored",
  ], localIndex);
  return {
    question: `When selecting therapy for ${subtopic.toLowerCase()}, which principle is MOST appropriate?`,
    ...optionSet,
    explanation: "Therapeutic decisions should balance evidence, patient-specific risks, medicine safety, adherence, and measurable follow-up.",
  };
}

function makeApplicationQuestion(ctx) {
  const { area, subtopic, examSet, localIndex } = ctx;
  if (area === "Pharmacokinetics and Pharmacodynamics" || subtopic.includes("dose") || subtopic.includes("Dose") || subtopic === "Infusion rates" || examSet === 3) {
    const weight = 50 + ((localIndex * 7 + examSet) % 45);
    const dosePerKg = [2, 5, 7.5, 10][localIndex % 4];
    const daily = weight * dosePerKg;
    const correct = `${daily} mg per day`;
    const optionSet = buildOptionSet(correct, [`${daily / 2} mg per day`, `${daily + dosePerKg * 10} mg per day`, `${daily * 2} mg per day`], localIndex);
    return {
      question: `A patient weighs ${weight} kg. A medicine dose is ${dosePerKg} mg/kg/day. What total daily dose is CORRECT?`,
      ...optionSet,
      explanation: `The total daily dose is ${weight} kg multiplied by ${dosePerKg} mg/kg/day, which equals ${daily} mg/day.`,
      calculationSteps: [`Weight = ${weight} kg`, `Dose factor = ${dosePerKg} mg/kg/day`, `${weight} x ${dosePerKg} = ${daily} mg/day`],
    };
  }
  if (area === "Therapeutics and Patient Care") {
    const scenario = pick([
      ["older adult with falls and new confusion after a sedating medicine", "review the sedating medicine burden and assess for medicine-related delirium"],
      ["pregnant patient asking about medicine safety", "check pregnancy-specific safety, disease risk, dose, and non-medicine measures before recommending therapy"],
      ["child requiring a liquid antibiotic", "confirm weight-based dose, concentration, volume per dose, allergy history, and caregiver understanding"],
      ["patient with declining renal function", "review renally cleared medicines and adjust dose or interval where indicated"],
      ["patient taking warfarin with a new antibiotic", "assess INR impact, bleeding risk, and arrange closer monitoring"],
    ], localIndex + examSet);
    const optionSet = buildOptionSet(scenario[1], [
      "continue all medicines unchanged and review in one year",
      "stop every long-term medicine immediately",
      "recommend treatment based only on the medicine brand name",
    ], localIndex);
    return {
      question: `A ${scenario[0]} attends for counselling. Which action is MOST appropriate?`,
      ...optionSet,
      explanation: `${scenario[1][0].toUpperCase()}${scenario[1].slice(1)}. Clinical application questions require prioritising immediate safety and patient-specific monitoring.`,
    };
  }
  const optionSet = buildOptionSet("identify the likely medicine-related problem, assess severity, and recommend appropriate monitoring or referral", [
    "provide reassurance without assessing red flags",
    "ignore timing because adverse effects are always unrelated to dose",
    "recommend doubling the dose to test causality",
  ], localIndex);
  return {
    question: `A patient presents with symptoms potentially related to ${subtopic.toLowerCase()}. What is the MOST appropriate first response?`,
    ...optionSet,
    explanation: "Clinical application requires structured assessment of timing, severity, red flags, medicines, and patient-specific risk before recommending action.",
  };
}

function generateQuestions() {
  const questions = [];
  for (const set of SETS) {
    let questionNumber = 1;
    for (const area of CONTENT_AREAS) {
      const count = AREA_DISTRIBUTION[area];
      for (let i = 0; i < count; i += 1) {
        const subtopic = pick(SUBTOPICS[area], i + set.id * 3);
        const difficulty = difficultyFor(i + set.id);
        const ctx = { area, subtopic, examSet: set.id, questionNumber, localIndex: i + questionNumber + set.id };
        const base = difficulty === "Recall"
          ? makeRecallQuestion(ctx)
          : difficulty === "Understanding"
            ? makeUnderstandingQuestion(ctx)
            : makeApplicationQuestion(ctx);
        questions.push({
          id: `set-${set.id}-q-${String(questionNumber).padStart(3, "0")}`,
          examSet: set.id,
          questionNumber,
          contentArea: area,
          subtopic,
          difficulty,
          question: base.question,
          options: base.options,
          correctAnswer: base.correctAnswer,
          explanation: base.explanation,
          incorrectOptionExplanations: Object.fromEntries(base.options.map((option) => [
            option.id,
            option.id === base.correctAnswer
              ? "This is the correct answer."
              : "This option does not best match the patient-specific or scientific principle tested here.",
          ])),
          referenceNote: base.referenceNote || `OPRA blueprint: ${area}`,
          calculationSteps: base.calculationSteps,
        });
        questionNumber += 1;
      }
    }
  }
  return questions;
}

function validateQuestionBank(questions) {
  const errors = [];
  if (questions.length !== 600) errors.push(`Expected 600 questions, found ${questions.length}.`);
  for (const set of SETS) {
    const setQuestions = questions.filter((q) => q.examSet === set.id);
    if (setQuestions.length !== 120) errors.push(`Set ${set.id} has ${setQuestions.length} questions.`);
    for (const [area, expected] of Object.entries(AREA_DISTRIBUTION)) {
      const actual = setQuestions.filter((q) => q.contentArea === area).length;
      if (actual !== expected) errors.push(`Set ${set.id} ${area} expected ${expected}, found ${actual}.`);
    }
  }
  questions.forEach((q) => {
    if (q.options.length !== 4) errors.push(`${q.id} does not have four options.`);
    if (!q.options.some((o) => o.id === q.correctAnswer)) errors.push(`${q.id} correct answer is missing.`);
    if (!q.question || !q.explanation) errors.push(`${q.id} is missing content or explanation.`);
  });
  if (errors.length) throw new Error(errors.join("\n"));
}

function app() {
  return document.querySelector("#app");
}

function pct(value, total) {
  return total ? Math.round((value / total) * 100) : 0;
}

function setRoute(hash = location.hash) {
  state.route = hash.replace(/^#\/?/, "") || "dashboard";
  document.querySelectorAll("nav a").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#/${state.route.split("/")[0]}`);
  });
  render();
}

function getSetQuestions(setId) {
  return state.questions.filter((q) => q.examSet === Number(setId)).sort((a, b) => a.questionNumber - b.questionNumber);
}

function makeSessionKey(mode, setId, extra = "") {
  return `${mode}:${setId || "all"}:${extra}`;
}

function createSession({ mode, setId, questionIds, title, settings = {} }) {
  const key = settings.key || makeSessionKey(mode, setId, settings.extra || "");
  const existing = state.sessions[key];
  if (existing && !existing.completedAt && !settings.restart) {
    state.activeSession = existing;
    return existing;
  }
  const session = {
    key,
    mode,
    setId: setId ? Number(setId) : null,
    title,
    questionIds,
    currentIndex: 0,
    answers: {},
    flags: [],
    bookmarks: [],
    notes: {},
    startedAt: Date.now(),
    updatedAt: Date.now(),
    completedAt: null,
    timeRemaining: mode === "exam" ? 150 * 60 : null,
    instantFeedback: settings.instantFeedback ?? true,
  };
  state.sessions[key] = session;
  state.activeSession = session;
  saveSession();
  return session;
}

function saveSession() {
  if (state.activeSession) state.activeSession.updatedAt = Date.now();
  storage.save();
}

function answerQuestion(questionId, answerId) {
  const session = state.activeSession;
  if (!session) return;
  const existing = session.answers[questionId];
  if (existing?.locked && session.mode === "practice") return;
  session.answers[questionId] = {
    selected: answerId,
    locked: session.mode === "practice" && session.instantFeedback,
    at: Date.now(),
  };
  saveSession();
  renderQuestion();
}

function tryAgain(questionId) {
  delete state.activeSession.answers[questionId];
  saveSession();
  renderQuestion();
}

function getCurrentQuestion() {
  const session = state.activeSession;
  return state.questions.find((q) => q.id === session.questionIds[session.currentIndex]);
}

function move(delta) {
  const session = state.activeSession;
  session.currentIndex = Math.max(0, Math.min(session.questionIds.length - 1, session.currentIndex + delta));
  saveSession();
  renderQuestion();
}

function jumpTo(index) {
  state.activeSession.currentIndex = index;
  saveSession();
  renderQuestion();
}

function toggleList(name, id) {
  const list = state.activeSession[name];
  const index = list.indexOf(id);
  if (index >= 0) list.splice(index, 1);
  else list.push(id);
  saveSession();
  renderQuestion();
}

function questionById(id) {
  return state.questions.find((q) => q.id === id);
}

function scoreSession(session) {
  const rows = session.questionIds.map((id) => {
    const question = questionById(id);
    const answer = session.answers[id]?.selected;
    return { question, answer, correct: answer === question.correctAnswer };
  });
  const correct = rows.filter((r) => r.correct).length;
  const answered = rows.filter((r) => r.answer).length;
  return { rows, correct, answered, unanswered: rows.length - answered, total: rows.length, percent: pct(correct, rows.length) };
}

function finishSession() {
  const session = state.activeSession;
  session.completedAt = Date.now();
  const summary = scoreSession(session);
  const attempt = {
    id: `${session.key}:${Date.now()}`,
    sessionKey: session.key,
    setId: session.setId,
    mode: session.mode,
    title: session.title,
    score: summary.correct,
    total: summary.total,
    unanswered: summary.unanswered,
    timeUsed: session.mode === "exam" ? 150 * 60 - (session.timeRemaining || 0) : Math.round((Date.now() - session.startedAt) / 1000),
    answers: session.answers,
    flags: session.flags,
    createdAt: Date.now(),
    breakdown: buildBreakdown(summary.rows),
  };
  state.attempts.unshift(attempt);
  saveSession();
  location.hash = `#/results/${encodeURIComponent(attempt.id)}`;
}

function buildBreakdown(rows) {
  const by = (getter) => {
    const result = {};
    rows.forEach((row) => {
      const key = getter(row.question);
      result[key] ||= { correct: 0, total: 0 };
      result[key].total += 1;
      if (row.correct) result[key].correct += 1;
    });
    return result;
  };
  return {
    contentArea: by((q) => q.contentArea),
    subtopic: by((q) => q.subtopic),
    difficulty: by((q) => q.difficulty),
  };
}

function dashboardStats() {
  const sessions = Object.values(state.sessions);
  const attempts = state.attempts;
  const answered = sessions.reduce((sum, s) => sum + Object.keys(s.answers).length, 0);
  const totalCorrect = attempts.reduce((sum, a) => sum + a.score, 0);
  const totalAttempted = attempts.reduce((sum, a) => sum + a.total - a.unanswered, 0);
  const completedSets = new Set(attempts.filter((a) => a.setId).map((a) => a.setId)).size;
  const areaScores = {};
  attempts.forEach((attempt) => {
    Object.entries(attempt.breakdown.contentArea).forEach(([area, score]) => {
      areaScores[area] ||= { correct: 0, total: 0 };
      areaScores[area].correct += score.correct;
      areaScores[area].total += score.total;
    });
  });
  const ranked = Object.entries(areaScores).sort((a, b) => pct(b[1].correct, b[1].total) - pct(a[1].correct, a[1].total));
  return {
    answered,
    accuracy: pct(totalCorrect, totalAttempted),
    completedSets,
    average: pct(attempts.reduce((sum, a) => sum + a.score, 0), attempts.reduce((sum, a) => sum + a.total, 0)),
    strongest: ranked[0]?.[0] || "Not enough data",
    weakest: ranked.at(-1)?.[0] || "Not enough data",
    last: sessions.sort((a, b) => b.updatedAt - a.updatedAt)[0],
  };
}

function setProgress(setId) {
  const sessions = Object.values(state.sessions).filter((s) => s.setId === setId);
  const answers = new Set();
  let correct = 0;
  let answered = 0;
  sessions.forEach((session) => {
    Object.entries(session.answers).forEach(([id, answer]) => {
      if (!answers.has(id)) {
        answers.add(id);
        answered += 1;
        if (questionById(id)?.correctAnswer === answer.selected) correct += 1;
      }
    });
  });
  return { answered, correct, accuracy: pct(correct, answered) };
}

function renderDashboard() {
  const stats = dashboardStats();
  app().innerHTML = `
    <section class="page-head">
      <div>
        <h1>OPRA Practice Hub</h1>
        <p>Five full 120-question practice sets, instant practice feedback, timed mock exams, subject drills, and mistake review.</p>
      </div>
      <div class="toolbar">
        ${stats.last ? `<button data-action="continue-last">▶ Continue last session</button>` : ""}
        <a class="button secondary" href="#/subjects">◎ Subject practice</a>
      </div>
    </section>
    <section class="dashboard-grid">
      <div class="metric-grid">
        ${metric("Questions answered", stats.answered)}
        ${metric("Accuracy", `${stats.accuracy}%`)}
        ${metric("Completed sets", `${stats.completedSets}/5`)}
        ${metric("Average score", `${stats.average}%`)}
        ${metric("Strongest area", stats.strongest)}
        ${metric("Weakest area", stats.weakest)}
      </div>
      <div class="set-grid">
        ${SETS.map(renderSetCard).join("")}
      </div>
      <aside class="side-stack">
        <section class="panel">
          <h2>Recent activity</h2>
          <div class="activity-list">
            ${state.attempts.slice(0, 5).map((a) => `
              <div class="activity-item">
                <strong>${a.title}</strong>
                <span>${a.score}/${a.total} (${pct(a.score, a.total)}%) · ${new Date(a.createdAt).toLocaleString()}</span>
              </div>
            `).join("") || `<p>No completed attempts yet.</p>`}
          </div>
        </section>
        <section class="panel">
          <h2>Question bank status</h2>
          <p>600 valid questions loaded across five OPRA-style sets.</p>
          <div class="pill-row">
            ${CONTENT_AREAS.map((area) => `<span class="pill">${AREA_DISTRIBUTION[area]} per set · ${area}</span>`).join("")}
          </div>
        </section>
      </aside>
    </section>
  `;
}

function metric(label, value) {
  return `<div class="metric"><span>${label}</span><strong>${value}</strong></div>`;
}

function renderSetCard(set) {
  const progress = setProgress(set.id);
  const session = Object.values(state.sessions).find((s) => s.setId === set.id && !s.completedAt);
  return `
    <article class="exam-card">
      <div>
        <span class="pill">Set ${set.id}</span>
        <h2>${set.title}</h2>
        <p>${set.tone}</p>
      </div>
      <div class="meta">
        <span class="pill">120 questions</span>
        <span class="pill">${progress.answered} completed</span>
        <span class="pill">${progress.accuracy}% accuracy</span>
      </div>
      <div class="progress" aria-label="Progress"><span style="width:${pct(progress.answered, 120)}%"></span></div>
      <div class="card-actions">
        <button data-action="start-practice" data-set="${set.id}">${session ? "▶ Continue" : "▶ Practice Mode"}</button>
        <button class="secondary" data-action="start-exam" data-set="${set.id}">◷ Exam Mode</button>
        <button class="secondary" data-action="retry-set" data-set="${set.id}">↻ Retry</button>
      </div>
    </article>
  `;
}

function renderQuestionPage() {
  const session = state.activeSession;
  if (!session) {
    location.hash = "#/dashboard";
    return;
  }
  app().innerHTML = `
    <section class="question-layout">
      <article class="question-shell" id="question-shell"></article>
      <aside class="panel navigator" id="navigator"></aside>
    </section>
  `;
  renderQuestion();
  if (session.mode === "exam") startTimer();
}

function renderQuestion() {
  const session = state.activeSession;
  const question = getCurrentQuestion();
  const answer = session.answers[question.id];
  const summary = scoreSession(session);
  const reveal = session.mode === "practice" && answer?.locked;
  document.querySelector("#question-shell").innerHTML = `
    <div class="question-top">
      <div>
        <h1>${session.title}</h1>
        <div class="question-meta">
          <span class="pill">Question ${session.currentIndex + 1} of ${session.questionIds.length}</span>
          <span class="pill">${question.contentArea}</span>
          <span class="pill">${question.subtopic}</span>
          <span class="pill">${question.difficulty}</span>
        </div>
      </div>
      ${session.mode === "exam" ? `<div class="timer" id="timer">${formatTime(session.timeRemaining)}</div>` : `<div class="timer">${summary.correct}/${summary.answered || 0}</div>`}
    </div>
    <div class="progress"><span style="width:${pct(session.currentIndex + 1, session.questionIds.length)}%"></span></div>
    <p class="question-text">${question.question}</p>
    <div class="options">
      ${question.options.map((option) => renderOption(question, option, answer, reveal)).join("")}
    </div>
    ${reveal ? renderExplanation(question, answer) : ""}
    <div class="question-actions">
      <button class="secondary" data-action="prev" ${session.currentIndex === 0 ? "disabled" : ""}>‹ Previous</button>
      <button class="secondary" data-action="flag">${session.flags.includes(question.id) ? "⚑ Flagged" : "⚐ Flag"}</button>
      <button class="secondary" data-action="bookmark">${session.bookmarks.includes(question.id) ? "★ Bookmarked" : "☆ Bookmark"}</button>
      <button class="secondary" data-action="notes">✎ Notes</button>
      ${reveal ? `<button class="secondary" data-action="try-again">↻ Try again</button>` : ""}
      <button data-action="next" ${session.currentIndex === session.questionIds.length - 1 ? "disabled" : ""}>Next ›</button>
      <button class="danger" data-action="finish">${session.mode === "exam" ? "Submit exam" : "Finish set"}</button>
    </div>
    <div id="notes-panel"></div>
  `;
  renderNavigator();
}

function renderOption(question, option, answer, reveal) {
  const selected = answer?.selected === option.id;
  const correct = reveal && option.id === question.correctAnswer;
  const incorrect = reveal && selected && option.id !== question.correctAnswer;
  return `
    <button class="option ${selected ? "selected" : ""} ${correct ? "correct" : ""} ${incorrect ? "incorrect" : ""}"
      data-action="answer" data-answer="${option.id}" ${reveal ? "disabled" : ""}>
      <span class="option-letter">${option.id}</span>
      <span>${option.text}</span>
    </button>
  `;
}

function renderExplanation(question, answer) {
  const correct = answer.selected === question.correctAnswer;
  const selectedText = question.options.find((o) => o.id === answer.selected)?.text;
  return `
    <section class="explanation ${correct ? "good" : "bad"}">
      <h2>${correct ? "✓ Correct" : `✕ Incorrect. The correct answer is: ${question.correctAnswer}`}</h2>
      <p>${question.explanation}</p>
      ${!correct ? `<p><strong>Your answer:</strong> ${answer.selected}. ${selectedText}</p>` : ""}
      ${question.calculationSteps?.length ? `<ol>${question.calculationSteps.map((step) => `<li>${step}</li>`).join("")}</ol>` : ""}
    </section>
  `;
}

function renderNavigator() {
  const session = state.activeSession;
  document.querySelector("#navigator").innerHTML = `
    <h2>Question navigator</h2>
    <div class="pill-row">
      <span class="pill">${Object.keys(session.answers).length} answered</span>
      <span class="pill">${session.questionIds.length - Object.keys(session.answers).length} unanswered</span>
      <span class="pill">${session.flags.length} flagged</span>
    </div>
    <div class="navigator-grid">
      ${session.questionIds.map((id, index) => `
        <button class="nav-dot ${session.answers[id] ? "answered" : ""} ${session.flags.includes(id) ? "flagged" : ""} ${index === session.currentIndex ? "current" : ""}"
          data-action="jump" data-index="${index}" aria-label="Question ${index + 1}">
          ${index + 1}
        </button>
      `).join("")}
    </div>
  `;
}

function renderNotes() {
  const question = getCurrentQuestion();
  const notes = state.activeSession.notes[question.id] || "";
  document.querySelector("#notes-panel").innerHTML = `
    <section class="explanation">
      <h2>Personal note</h2>
      <textarea data-role="note" placeholder="Add a private note for this question">${notes}</textarea>
    </section>
  `;
}

function startTimer() {
  clearInterval(state.timerId);
  state.timerId = setInterval(() => {
    const session = state.activeSession;
    if (!session || session.mode !== "exam") return clearInterval(state.timerId);
    session.timeRemaining -= 1;
    const timer = document.querySelector("#timer");
    if (timer) timer.textContent = formatTime(session.timeRemaining);
    if (session.timeRemaining <= 0) {
      clearInterval(state.timerId);
      finishSession();
    }
    storage.save();
  }, 1000);
}

function formatTime(seconds) {
  const safe = Math.max(0, seconds || 0);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function renderResults(attemptId) {
  const attempt = state.attempts.find((a) => a.id === decodeURIComponent(attemptId));
  if (!attempt) {
    app().innerHTML = `<section class="empty-state"><h1>Results not found</h1><p>Return to the dashboard to start a new set.</p></section>`;
    return;
  }
  const rows = Object.entries(attempt.answers).map(([id, answer]) => {
    const question = questionById(id);
    return { question, answer: answer.selected, correct: answer.selected === question.correctAnswer };
  });
  const incorrect = rows.filter((r) => !r.correct);
  app().innerHTML = `
    <section class="page-head">
      <div>
        <h1>${attempt.title}</h1>
        <p>Score ${attempt.score}/${attempt.total} · ${pct(attempt.score, attempt.total)}% · time used ${formatTime(attempt.timeUsed)}</p>
      </div>
      <div class="toolbar">
        <button data-action="review-incorrect" data-attempt="${attempt.id}">Review incorrect answers</button>
        <button class="secondary" data-action="retry-active" data-set="${attempt.setId || ""}">↻ Retry set</button>
        <a class="button secondary" href="#/dashboard">Dashboard</a>
      </div>
    </section>
    <section class="results-grid">
      ${metricCard("Correct answers", attempt.score)}
      ${metricCard("Incorrect answers", attempt.total - attempt.unanswered - attempt.score)}
      ${metricCard("Unanswered", attempt.unanswered)}
      ${metricCard("Percentage score", `${pct(attempt.score, attempt.total)}%`)}
      ${metricCard("Average time/question", `${Math.round(attempt.timeUsed / attempt.total)} sec`)}
      ${metricCard("Flagged questions", attempt.flags.length)}
      <article class="result-card wide">
        <h2>Accuracy by content area</h2>
        ${renderBreakdown(attempt.breakdown.contentArea)}
      </article>
      <article class="result-card">
        <h2>Accuracy by difficulty</h2>
        ${renderBreakdown(attempt.breakdown.difficulty)}
      </article>
      <article class="result-card wide">
        <h2>Incorrect questions</h2>
        <div class="incorrect-list">${incorrect.slice(0, 20).map((row) => renderMistake(row.question, row.answer)).join("") || "<p>No incorrect answered questions.</p>"}</div>
      </article>
      <article class="result-card">
        <h2>Flagged questions</h2>
        <div class="pill-row">${attempt.flags.map((id) => `<span class="pill">${id}</span>`).join("") || "<p>No flagged questions.</p>"}</div>
      </article>
    </section>
  `;
}

function metricCard(label, value) {
  return `<article class="result-card"><h2>${label}</h2><p class="question-text">${value}</p></article>`;
}

function renderBreakdown(breakdown) {
  return Object.entries(breakdown).map(([label, value]) => `
    <div class="breakdown-row">
      <span>${label}</span>
      <div class="progress"><span style="width:${pct(value.correct, value.total)}%"></span></div>
      <strong>${value.correct}/${value.total}</strong>
    </div>
  `).join("");
}

function renderMistake(question, selected) {
  const selectedText = question.options.find((o) => o.id === selected)?.text || "Unanswered";
  const correctText = question.options.find((o) => o.id === question.correctAnswer)?.text;
  return `
    <article class="mistake-card">
      <div class="pill-row">
        <span class="pill">Set ${question.examSet}</span>
        <span class="pill">${question.contentArea}</span>
        <span class="pill">${question.subtopic}</span>
        <span class="pill">${question.difficulty}</span>
      </div>
      <p><strong>${question.question}</strong></p>
      <p><strong>Your answer:</strong> ${selected || "Unanswered"} · ${selectedText}</p>
      <p><strong>Correct answer:</strong> ${question.correctAnswer} · ${correctText}</p>
      <p>${question.explanation}</p>
      <button class="secondary" data-action="retry-question" data-question="${question.id}">Retry question</button>
    </article>
  `;
}

function renderMistakes() {
  const incorrect = collectIncorrectRows();
  app().innerHTML = `
    <section class="page-head">
      <div>
        <h1>Review Mistakes</h1>
        <p>Filter incorrect answers, revisit explanations, and launch a focused mistake-practice session.</p>
      </div>
      <button data-action="practice-mistakes" ${incorrect.length ? "" : "disabled"}>Practice only incorrect questions</button>
    </section>
    <section class="panel">
      <div class="filters">
        <label>Exam set<select data-filter="set"><option value="">All sets</option>${SETS.map((s) => `<option value="${s.id}">Set ${s.id}</option>`).join("")}</select></label>
        <label>Content area<select data-filter="area"><option value="">All areas</option>${CONTENT_AREAS.map((a) => `<option>${a}</option>`).join("")}</select></label>
        <label>Subtopic<select data-filter="subtopic"><option value="">All subtopics</option>${[...new Set(incorrect.map((row) => row.question.subtopic))].sort().map((s) => `<option>${s}</option>`).join("")}</select></label>
        <label>Difficulty<select data-filter="difficulty"><option value="">All difficulties</option><option>Recall</option><option>Understanding</option><option>Application</option></select></label>
        <label>Bookmarked<select data-filter="bookmarked"><option value="">All</option><option value="yes">Bookmarked</option></select></label>
      </div>
    </section>
    <section class="incorrect-list" id="mistake-list">
      ${incorrect.map((row) => renderMistake(row.question, row.selected)).join("") || `<div class="empty-state"><h1>No mistakes yet</h1><p>Complete a set to populate this review page.</p></div>`}
    </section>
  `;
}

function collectIncorrectRows() {
  const rows = [];
  state.attempts.forEach((attempt) => {
    Object.entries(attempt.answers).forEach(([id, answer]) => {
      const question = questionById(id);
      if (question && answer.selected !== question.correctAnswer) rows.push({ question, selected: answer.selected });
    });
  });
  return rows;
}

function bookmarkedQuestionIds() {
  return new Set(Object.values(state.sessions).flatMap((session) => session.bookmarks || []));
}

function applyMistakeFilters() {
  const list = document.querySelector("#mistake-list");
  if (!list) return;
  const filters = Object.fromEntries([...document.querySelectorAll("[data-filter]")].map((input) => [input.dataset.filter, input.value]));
  const bookmarks = bookmarkedQuestionIds();
  const rows = collectIncorrectRows().filter(({ question }) => {
    if (filters.set && String(question.examSet) !== filters.set) return false;
    if (filters.area && question.contentArea !== filters.area) return false;
    if (filters.subtopic && question.subtopic !== filters.subtopic) return false;
    if (filters.difficulty && question.difficulty !== filters.difficulty) return false;
    if (filters.bookmarked === "yes" && !bookmarks.has(question.id)) return false;
    return true;
  });
  list.innerHTML = rows.map((row) => renderMistake(row.question, row.selected)).join("")
    || `<div class="empty-state"><h1>No matching mistakes</h1><p>Adjust the filters or complete more practice.</p></div>`;
}

function renderSubjects() {
  app().innerHTML = `
    <section class="page-head">
      <div>
        <h1>Subject Practice</h1>
        <p>Build a custom session by content area, subtopic, difficulty, question count, order, and feedback style.</p>
      </div>
    </section>
    <section class="panel">
      <div class="form-grid">
        <label>Content area<select id="subject-area">${CONTENT_AREAS.map((a) => `<option>${a}</option>`).join("")}</select></label>
        <label>Subtopic<select id="subject-subtopic"><option value="">All subtopics</option></select></label>
        <label>Difficulty<select id="subject-difficulty"><option value="">All difficulties</option><option>Recall</option><option>Understanding</option><option>Application</option></select></label>
        <label>Questions<input id="subject-count" type="number" min="5" max="120" value="20" /></label>
        <label>Order<select id="subject-order"><option value="random">Random</option><option value="sequential">Sequential</option></select></label>
        <label>Instant feedback<select id="subject-feedback"><option value="true">On</option><option value="false">Off</option></select></label>
      </div>
      <div class="toolbar" style="margin-top:1rem"><button data-action="start-subject">Start subject practice</button></div>
    </section>
    <section class="set-grid" style="margin-top:1rem">
      ${CONTENT_AREAS.map((area) => `
        <article class="exam-card">
          <h2>${area}</h2>
          <p>${SUBTOPICS[area].slice(0, 8).join(", ")} and more.</p>
          <span class="pill">${state.questions.filter((q) => q.contentArea === area).length} questions across all sets</span>
        </article>
      `).join("")}
    </section>
  `;
  populateSubtopics();
}

function populateSubtopics() {
  const area = document.querySelector("#subject-area")?.value || CONTENT_AREAS[0];
  const select = document.querySelector("#subject-subtopic");
  if (!select) return;
  select.innerHTML = `<option value="">All subtopics</option>${SUBTOPICS[area].map((s) => `<option>${s}</option>`).join("")}`;
}

function startSet(mode, setId, restart = false) {
  const set = SETS.find((s) => s.id === Number(setId));
  const questions = getSetQuestions(setId).map((q) => q.id);
  const session = createSession({
    mode,
    setId,
    questionIds: questions,
    title: `Set ${set.id}: ${set.title}`,
    settings: { restart, key: makeSessionKey(mode, setId) },
  });
  location.hash = `#/session/${encodeURIComponent(session.key)}`;
}

function startSubject() {
  const area = document.querySelector("#subject-area").value;
  const subtopic = document.querySelector("#subject-subtopic").value;
  const difficulty = document.querySelector("#subject-difficulty").value;
  const count = Number(document.querySelector("#subject-count").value || 20);
  const order = document.querySelector("#subject-order").value;
  const instantFeedback = document.querySelector("#subject-feedback").value === "true";
  let pool = state.questions.filter((q) => q.contentArea === area);
  if (subtopic) pool = pool.filter((q) => q.subtopic === subtopic);
  if (difficulty) pool = pool.filter((q) => q.difficulty === difficulty);
  if (order === "random") {
    const rand = seeded(Date.now() % 100000);
    pool = pool.map((q) => ({ q, r: rand() })).sort((a, b) => a.r - b.r).map((x) => x.q);
  }
  const questionIds = pool.slice(0, Math.min(count, pool.length)).map((q) => q.id);
  const session = createSession({
    mode: "practice",
    setId: null,
    questionIds,
    title: `${area} practice`,
    settings: { restart: true, instantFeedback, key: makeSessionKey("subject", null, `${area}:${subtopic}:${difficulty}:${Date.now()}`) },
  });
  location.hash = `#/session/${encodeURIComponent(session.key)}`;
}

function render() {
  clearInterval(state.timerId);
  const [page, arg] = state.route.split("/");
  if (page === "dashboard") renderDashboard();
  else if (page === "subjects") renderSubjects();
  else if (page === "mistakes") renderMistakes();
  else if (page === "results") renderResults(arg);
  else if (page === "session") {
    state.activeSession = state.sessions[decodeURIComponent(arg)];
    renderQuestionPage();
  } else renderDashboard();
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;
  if (action === "start-practice") startSet("practice", target.dataset.set);
  if (action === "start-exam") startSet("exam", target.dataset.set);
  if (action === "retry-set") startSet("practice", target.dataset.set, true);
  if (action === "continue-last") {
    const last = dashboardStats().last;
    if (last) location.hash = `#/session/${encodeURIComponent(last.key)}`;
  }
  if (action === "answer") answerQuestion(getCurrentQuestion().id, target.dataset.answer);
  if (action === "prev") move(-1);
  if (action === "next") move(1);
  if (action === "jump") jumpTo(Number(target.dataset.index));
  if (action === "flag") toggleList("flags", getCurrentQuestion().id);
  if (action === "bookmark") toggleList("bookmarks", getCurrentQuestion().id);
  if (action === "try-again") tryAgain(getCurrentQuestion().id);
  if (action === "notes") renderNotes();
  if (action === "finish" && confirm("Submit this session and view results?")) finishSession();
  if (action === "start-subject") startSubject();
  if (action === "review-incorrect") location.hash = "#/mistakes";
  if (action === "retry-active") startSet("practice", target.dataset.set, true);
  if (action === "practice-mistakes") {
    const ids = [];
    state.attempts.forEach((attempt) => {
      Object.entries(attempt.answers).forEach(([id, answer]) => {
        if (answer.selected !== questionById(id).correctAnswer && !ids.includes(id)) ids.push(id);
      });
    });
    const session = createSession({
      mode: "practice",
      setId: null,
      questionIds: ids,
      title: "Incorrect questions practice",
      settings: { restart: true, key: makeSessionKey("mistakes", null, Date.now()) },
    });
    location.hash = `#/session/${encodeURIComponent(session.key)}`;
  }
  if (action === "retry-question") {
    const session = createSession({
      mode: "practice",
      setId: null,
      questionIds: [target.dataset.question],
      title: "Single-question retry",
      settings: { restart: true, key: makeSessionKey("retry", null, `${target.dataset.question}:${Date.now()}`) },
    });
    location.hash = `#/session/${encodeURIComponent(session.key)}`;
  }
});

document.addEventListener("change", (event) => {
  if (event.target.id === "subject-area") populateSubtopics();
  if (event.target.dataset.filter) applyMistakeFilters();
});

document.addEventListener("input", (event) => {
  if (event.target.dataset.role === "note") {
    const question = getCurrentQuestion();
    state.activeSession.notes[question.id] = event.target.value;
    saveSession();
  }
});

window.addEventListener("hashchange", () => setRoute());

document.addEventListener("DOMContentLoaded", () => {
  app().append(document.querySelector("#loading-template").content.cloneNode(true));
  state.questions = generateQuestions();
  validateQuestionBank(state.questions);
  const persisted = storage.load();
  state.sessions = persisted.sessions || {};
  state.attempts = persisted.attempts || [];
  initSupabase();
  setRoute();
});
