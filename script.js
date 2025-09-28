// ============================
// Plant Study Hub - Quiz/Exam Engine
// ============================

// ---------- Question Banks ----------
// Practice (~20) + Final (~70). Final pulls from a larger pool.
// Sources: Unit 1 (Propagation):contentReference[oaicite:0]{index=0}, Unit 2 (Stems):contentReference[oaicite:1]{index=1}, Unit 3 (Root physiology):contentReference[oaicite:2]{index=2}

// Base practice bank (20)
const practiceQuestions = [
  // Unit 1
  { q: "Sexual propagation in plants results in:", o: ["Genetic variation","Clones","No seeds","Only tubers"], a: 0 },
  { q: "Which method belongs to asexual propagation?", o: ["Fertilization","Air layering","Pollination","Seed germination"], a: 1 },
  { q: "Ovary develops into:", o: ["Seed","Root","Fruit","Leaf"], a: 2 },
  { q: "Which is an advantage of vegetative propagation?", o: ["Slow maturity","Produces clones","More variation","Unreliable"], a: 1 },
  // Unit 2
  { q: "The main function of xylem is:", o: ["Conduct sugars","Transport water/minerals","Photosynthesis","Store starch"], a: 1 },
  { q: "Potato is classified as:", o: ["Bulb","Corm","Tuber","Rhizome"], a: 2 },
  { q: "Which stem modification is found in ginger?", o: ["Bulb","Rhizome","Corm","Stolon"], a: 1 },
  { q: "The vascular cambium is responsible for:", o: ["Seed formation","Secondary growth","Photosynthesis","Storage"], a: 1 },
  // Unit 3
  { q: "Roots that develop from stems or leaves are called:", o: ["Tap roots","Fibrous roots","Adventitious roots","Nodulated roots"], a: 2 },
  { q: "Auxins mainly:", o: ["Promote root initiation","Inhibit root initiation","Promote elongation","Kill meristems"], a: 0 },
  { q: "Which hormone inhibits root initiation?", o: ["Auxin","Cytokinin","Ethylene","Gibberellin"], a: 1 },
  { q: "IBA (Indole-3-butyric acid) is commonly used as:", o: ["Seed coat","Fertilizer","Rooting hormone","Fungicide"], a: 2 },
  // Mixed
  { q: "Onion is a:", o: ["Tuber","Bulb","Corm","Rhizome"], a: 1 },
  { q: "Strawberry spreads through:", o: ["Tubers","Stolons","Corms","Seeds only"], a: 1 },
  { q: "Cortex in stem mainly functions in:", o: ["Reproduction","Food storage/photosynthesis","Water conduction","Flowering"], a: 1 },
  { q: "Meristematic tissues are characterized by:", o: ["Dead thick-walled cells","Continuous cell division","Water storage only","Hard support"], a: 1 },
  { q: "Which of the following is a scaly bulb?", o: ["Onion","Lily","Tulip","Garlic"], a: 1 },
  { q: "Dormancy in seeds refers to:", o: ["Rapid germination","Inactive growth state","Death of embryo","Quick flowering"], a: 1 },
  { q: "Polar nuclei are found in:", o: ["Pollen grains","Embryo sac","Root cap","Stem apex"], a: 1 },
  { q: "Which structure is formed from ovule?", o: ["Fruit","Leaf","Seed","Stem"], a: 2 }
];

// Extra items to bring final pool to ~70
const extraFinalQuestions = [
  // Unit 1: Sexual & Asexual propagation, apomixis, seed stuff
  { q: "Asexual propagation produces offspring that are:", o: ["Genetically varied","Genetically identical","Sterile","Polyploid"], a: 1 },
  { q: "Which is NOT a vegetative propagation structure?", o: ["Bulb","Corm","Seed","Tuber"], a: 2 },
  { q: "Air layering is a technique of:", o: ["Sexual propagation","Layering","Budding","Apomixis"], a: 1 },
  { q: "Whip and tongue is a method of:", o: ["Grafting","Budding","Cutting","Trench layering"], a: 0 },
  { q: "Shield (T) budding involves inserting a:", o: ["Scion stick","Root cutting","Bud shield","Seedling rootstock"], a: 2 },
  { q: "Apomixis results in seed formation:", o: ["Without fertilization","After double fertilization","Only in hybrids","Only in gymnosperms"], a: 0 },
  { q: "Polyembryony refers to:", o: ["Multiple ovaries","Multiple embryos in a seed","Multiple cotyledons","Multiple endosperms"], a: 1 },
  { q: "A disadvantage of sexual propagation is:", o: ["Uniform progeny","Slower maturity","Disease carryover","True-to-type plants"], a: 1 },
  { q: "Seed coat (testa) develops from:", o: ["Ovary","Nucellus","Integuments","Funiculus"], a: 2 },
  { q: "Good seed storage generally favors:", o: ["High moisture, warm temp","Low moisture, low temp","High moisture, low temp","Low moisture, high temp"], a: 1 },
  { q: "Seed dormancy is broken by:", o: ["Always drying","Appropriate cues like stratification","Any fertilizer","Grafting"], a: 1 },
  { q: "Megasporogenesis occurs in the:", o: ["Anther","Embryo sac","Ovule/ovary","Pollen tube"], a: 2 },
  { q: "Microsporogenesis yields:", o: ["Ovules","Pollen grains","Endosperm","Embryo sac"], a: 1 },

  // Unit 2: Stem anatomy, meristems, modifications
  { q: "Cutin on the epidermis mainly reduces:", o: ["Photosynthesis","Respiration","Water loss","Secondary growth"], a: 2 },
  { q: "Collenchyma cells typically have:", o: ["Unevenly thickened walls","Lignified dead walls","No walls","Cork layers"], a: 0 },
  { q: "Sclerenchyma fibers function mainly in:", o: ["Conduction","Support","Photosynthesis","Storage"], a: 1 },
  { q: "In dicot stems, vascular cambium produces:", o: ["Primary xylem & phloem","Secondary xylem & phloem","Pith & cortex","Epidermis"], a: 1 },
  { q: "Annual rings are formed in:", o: ["Primary phloem","Secondary xylem","Pith","Epidermis"], a: 1 },
  { q: "Intercalary meristem is located at:", o: ["Root tip","Leaf base/nodes","Vascular cambium","Cork cambium"], a: 1 },
  { q: "A stolon is a(n):", o: ["Underground horizontal stem","Aboveground horizontal stem","Swollen vertical stem","Leafy scale"], a: 1 },
  { q: "A rhizome is:", o: ["Belowground horizontal stem","Aboveground horizontal stem","Modified root","Storage leaf"], a: 0 },
  { q: "A tunicate bulb has a:", o: ["Scaly surface, no tunic","Papery tunic covering","Woody tunic","No basal plate"], a: 1 },
  { q: "Corms are best described as:", o: ["Swollen roots","Swollen vertical stems with covering","Horizontal stems above ground","Storage leaves"], a: 1 },
  { q: "Node is the point on a stem where:", o: ["Roots originate","Leaves/buds attach","Secondary growth stops","Flowers never occur"], a: 1 },
  { q: "Internode is the region:", o: ["Between two nodes","Inside the node","Of pith only","Only in roots"], a: 0 },
  { q: "Axillary buds are found:", o: ["In the root cap","Between leaf and stem","In the pith","Inside xylem"], a: 1 },
  { q: "Vascular bundles in stems contain:", o: ["Xylem only","Phloem only","Xylem & phloem (and cambium in dicots)","Cambium only"], a: 2 },
  { q: "Secondary growth increases:", o: ["Length","Diameter (girth)","Leaf number","Root hairs"], a: 1 },

  // Unit 3: Root physiology/biochemistry (adventitious rooting)
  { q: "Stages of adventitious rooting are:", o: ["Initiation-Elongation-Dormancy","Induction-Initiation-Elongation","Elongation-Induction-Germination","Priming-Senescence-Elongation"], a: 1 },
  { q: "Auxin promotes root initiation but:", o: ["Promotes elongation strongly","Inhibits elongation","Has no effect on elongation","Kills elongating cells"], a: 1 },
  { q: "Cytokinin generally:", o: ["Promotes root initiation","Inhibits root initiation","No effect on rooting","Replaces auxin"], a: 1 },
  { q: "Wounding at the cutting base contributes to:", o: ["Less rooting","Root inhibitors","Root initiation signals","Abscission"], a: 2 },
  { q: "Excluding light at the cutting base can:", o: ["Photodecompose auxin","Reduce auxin levels","Increase auxin accumulation","Eliminate sugars"], a: 2 },
  { q: "IBA is commonly chosen because it:", o: ["Is a cytokinin","Is unstable","Is a reliable rooting auxin","Is a gibberellin"], a: 2 },
  { q: "Root initials commonly arise from:", o: ["Cortex only","Cambium or vascular tissues","Epidermis only","Pith only"], a: 1 },
  { q: "Sugars and amino acids in rooting:", o: ["Are irrelevant","Only provide structure","Act as signals and energy sources","Only form cutin"], a: 2 },
  { q: "Cuttings soaked overnight in water can help by:", o: ["Leaching inhibitors","Killing cambium","Removing all auxin","Sterilizing completely"], a: 0 },
  { q: "Ethylene and jasmonates are linked to:", o: ["Photomorphogenesis only","Wound responses aiding rooting","Leaf abscission only","Fruit ripening only"], a: 1 },
  { q: "Basipetal auxin drain removal causes:", o: ["Less auxin at base","Auxin accumulation in rooting zone","No change","Immediate senescence"], a: 1 },

  // More mixed/clarifying checks
  { q: "The embryo sac contains:", o: ["Antipodals, egg, synergids, polar nuclei","Only egg cell","Only antipodals","Only synergids"], a: 0 },
  { q: "After fertilization, ovule becomes:", o: ["Fruit","Seed","Endocarp","Pericarp"], a: 1 },
  { q: "Strawberry ‘runners’ are:", o: ["Stolons","Rhizomes","Corms","Bulbs"], a: 0 },
  { q: "Lily bulb type:", o: ["Tunicate","Scaly","Corm","Tuber"], a: 1 },
  { q: "Gladiolus storage organ:", o: ["Tuber","Bulb","Corm","Rhizome"], a: 2 },
  { q: "Onion cross-section shows:", o: ["Scales scattered","No rings","Distinct ‘onion rings’","No basal plate"], a: 2 },
  { q: "Quack grass spreads with:", o: ["Pachymorph rhizomes","Long thin rhizomes","Thick stolons","Cormels"], a: 1 },
  { q: "Ginger has:", o: ["Cormels","Pachymorph rhizomes","Stolons","Tunicate bulb"], a: 1 },
  { q: "Phloem primarily conducts:", o: ["Water & minerals","Sugars and organics","Air","Lignin"], a: 1 },
  { q: "Vascular cambium produces to the inside:", o: ["Secondary phloem","Secondary xylem","Periderm","Epidermis"], a: 1 },
  { q: "Periderm includes:", o: ["Cork cambium & cork","Only epidermis","Only xylem","Only pith"], a: 0 },
  { q: "Intercalary meristem helps:", o: ["Leaf base elongation","Root cap growth","Secondary xylem","Cortex lignification"], a: 0 },
  { q: "Adventitious roots can form from:", o: ["Leaves/stems","Only seed","Only root apex","Only seeds after germination"], a: 0 },
  { q: "Light can:", o: ["Photodecompose auxin","Always raise auxin","Convert auxin to cytokinin","Prevent any rooting"], a: 0 }
];

// Merge to make the final pool (~70)
const finalQuestionsPool = [...practiceQuestions, ...extraFinalQuestions];

// ---------- Helpers ----------
function shuffle(arr) {
  return arr
    .map(v => ({ v, r: Math.random() }))
    .sort((a, b) => a.r - b.r)
    .map(({ v }) => v);
}

// ---------- PRACTICE QUIZ (quiz.html) ----------
const quizContainer = document.getElementById("quiz-container");
const resultsContainer = document.getElementById("results");
const scoreDisplay = document.getElementById("score");
const submitBtn = document.getElementById("submit-btn");

if (quizContainer) {
  // Build a 20-question practice quiz each load
  const selected = shuffle(practiceQuestions).slice(0, 20);

  function buildQuiz() {
    let html = "";
    selected.forEach((item, i) => {
      html += `
        <div class="question-block">
          <h4>${i + 1}. ${item.q}</h4>
          ${item.o
            .map(
              (opt, oi) => `
            <label class="option">
              <input type="radio" name="q${i}" value="${oi}"> ${opt}
            </label>`
            )
            .join("")}
        </div>`;
    });
    quizContainer.innerHTML = html;
  }

  function showResults() {
    let score = 0;
    selected.forEach((item, i) => {
      const checked = document.querySelector(`input[name="q${i}"]:checked`);
      if (checked && Number(checked.value) === item.a) score++;
    });
    resultsContainer.classList.remove("hidden");
    scoreDisplay.textContent = `${score} / ${selected.length}`;
    if (submitBtn) submitBtn.disabled = true;
  }

  buildQuiz();
  if (submitBtn) submitBtn.addEventListener("click", showResults);
}

// ---------- FINAL EXAM (final.html) ----------
const startExamBtn = document.getElementById("start-exam");
const submitExamBtn = document.getElementById("submit-exam");
const resetExamBtn = document.getElementById("reset-exam");
const examContainer = document.getElementById("exam-container");
const examActions = document.getElementById("exam-actions");
const examResults = document.getElementById("exam-results");
const examScore = document.getElementById("exam-score");
const examReview = document.getElementById("exam-review");
const timerEl = document.getElementById("timer");
const timeLeftEl = document.getElementById("time-left");
const examLenSel = document.getElementById("exam-length");
const timerSel = document.getElementById("timer-select");

let examSelected = [];
let timerInterval = null;
let remainingSeconds = 0;

function formatTime(s) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

function startTimer(totalMinutes) {
  if (totalMinutes === "off") return;
  remainingSeconds = Number(totalMinutes) * 60;
  timerEl.classList.remove("hidden");
  timeLeftEl.textContent = formatTime(remainingSeconds);
  timerInterval = setInterval(() => {
    remainingSeconds--;
    timeLeftEl.textContent = formatTime(remainingSeconds);
    if (remainingSeconds <= 0) {
      clearInterval(timerInterval);
      // Auto-submit when time is up
      if (submitExamBtn) submitExamBtn.click();
    }
  }, 1000);
}

function buildExam() {
  const count = Number(examLenSel.value || 25);
  examSelected = shuffle(finalQuestionsPool).slice(0, count);
  let html = "";
  examSelected.forEach((item, i) => {
    html += `
      <div class="question-block strict">
        <h4>${i + 1}. ${item.q}</h4>
        ${item.o
          .map(
            (opt, oi) => `
          <label class="option">
            <input type="radio" name="e${i}" value="${oi}"> ${opt}
          </label>`
          )
          .join("")}
      </div>`;
  });
  examContainer.innerHTML = html;
  examActions.classList.remove("hidden");
  examResults.classList.add("hidden");
}

function gradeExam() {
  let score = 0;
  let reviewHTML = "";
  examSelected.forEach((item, i) => {
    const picked = document.querySelector(`input[name="e${i}"]:checked`);
    const chosen = picked ? Number(picked.value) : null;
    const correct = item.a;

    if (chosen === correct) score++;

    const optionsList = item.o
      .map((txt, idx) => {
        const isCorrect = idx === correct;
        const isChosen = idx === chosen;
        const cls =
          isCorrect ? "correct" : isChosen ? "wrong" : "neutral";
        return `<li class="${cls}">${txt}${isCorrect ? " ✓" : isChosen ? " ✗" : ""}</li>`;
      })
      .join("");

    reviewHTML += `
      <div class="review-item">
        <p><strong>Q${i + 1}.</strong> ${item.q}</p>
        <ul class="review-options">${optionsList}</ul>
      </div>`;
  });

  examScore.textContent = `Score: ${score} / ${examSelected.length}`;
  examReview.innerHTML = reviewHTML;
  examResults.classList.remove("hidden");
}

if (startExamBtn) {
  startExamBtn.addEventListener("click", () => {
    // reset any older run
    clearInterval(timerInterval);
    timerEl.classList.add("hidden");
    buildExam();
    startTimer(timerSel.value);
  });
}

if (submitExamBtn) {
  submitExamBtn.addEventListener("click", () => {
    clearInterval(timerInterval);
    gradeExam();
    examActions.classList.add("hidden");
  });
}

if (resetExamBtn) {
  resetExamBtn.addEventListener("click", () => {
    clearInterval(timerInterval);
    examContainer.innerHTML = "";
    examResults.classList.add("hidden");
    examActions.classList.add("hidden");
    timerEl.classList.add("hidden");
  });
}
