/* =========================================================
   ROADMASTER ROMÂNIA — script.js
   Versiune stabilă: chestionare, examen, cronometru, XP,
   statistici și salvare locală.
   ========================================================= */

(() => {
  "use strict";

  const STORAGE_KEY = "roadMasterRomaniaStateV2";
  const XP_PER_LEVEL = 500;

  const CATEGORY_NAMES = {
    signs: "Indicatoare și marcaje",
    priority: "Prioritatea de trecere",
    speed: "Viteza de deplasare",
    maneuvers: "Manevre în trafic",
    signals: "Semnale și semafoare",
    penalties: "Sancțiuni și obligații",
    mechanics: "Mecanică auto",
    firstAid: "Primul ajutor"
  };

  const QUESTIONS = [
    { id:"q01", category:"signs", difficulty:"Ușor", question:"Ce trebuie să faci la indicatorul OPRIRE (STOP)?", answers:["Reduci viteza și continui", "Oprești și acorzi prioritate", "Claxonezi și treci"], correct:[1], explanation:"Indicatorul STOP impune oprirea și acordarea priorității." },
    { id:"q02", category:"signs", difficulty:"Ușor", question:"Ce obligație impune indicatorul «Cedează trecerea»?", answers:["Acordarea priorității", "Oprirea obligatorie în orice situație", "Viraj obligatoriu la dreapta"], correct:[0], explanation:"Trebuie să acorzi prioritate; oprești numai dacă situația o cere." },
    { id:"q03", category:"signs", difficulty:"Ușor", question:"Indicatoarele de avertizare au, de regulă, ce formă?", answers:["Triunghiulară", "Circulară", "Pătrată"], correct:[0], explanation:"Majoritatea indicatoarelor de avertizare sunt triunghiulare, cu margine roșie." },
    { id:"q04", category:"signs", difficulty:"Ușor", question:"Indicatoarele circulare cu margine roșie exprimă, de regulă:", answers:["O interzicere sau restricție", "O obligație", "O informare turistică"], correct:[0], explanation:"Cercul cu margine roșie este folosit în principal pentru interdicții și restricții." },
    { id:"q05", category:"signs", difficulty:"Ușor", question:"Indicatoarele circulare cu fond albastru exprimă, de regulă:", answers:["O obligație", "O interdicție", "Un pericol"], correct:[0], explanation:"Indicatoarele de obligare sunt în general circulare și albastre." },
    { id:"q06", category:"signs", difficulty:"Mediu", question:"Poți trece peste marcajul longitudinal continuu pentru a depăși?", answers:["Da, dacă drumul este liber", "Nu", "Doar noaptea"], correct:[1], explanation:"Marcajul longitudinal continuu nu trebuie încălcat." },

    { id:"q07", category:"priority", difficulty:"Mediu", question:"Într-o intersecție nedirijată, cui acorzi prioritate?", answers:["Vehiculului din dreapta", "Vehiculului din stânga", "Vehiculului mai mare"], correct:[0], explanation:"Într-o intersecție nedirijată se aplică prioritatea de dreapta." },
    { id:"q08", category:"priority", difficulty:"Mediu", question:"La virajul spre stânga, cui trebuie să acorzi prioritate?", answers:["Vehiculelor relevante din sens opus", "Nimănui dacă semnalizezi", "Numai bicicletelor"], correct:[0], explanation:"Semnalizarea nu îți acordă prioritate." },
    { id:"q09", category:"priority", difficulty:"Ușor", question:"La ieșirea dintr-o curte sau parcare trebuie să:", answers:["Acorzi prioritate participanților de pe drumul public", "Ai prioritate dacă semnalizezi", "Acorzi prioritate numai autobuzelor"], correct:[0], explanation:"La pătrunderea pe drumul public se acordă prioritate celor care circulă deja pe acesta." },
    { id:"q10", category:"priority", difficulty:"Ușor", question:"La intrarea într-un sens giratoriu acorzi prioritate:", answers:["Vehiculelor aflate deja în sens", "Vehiculelor din spatele tău", "Nimănui"], correct:[0], explanation:"Cei care intră acordă prioritate celor aflați deja în intersecția cu sens giratoriu." },
    { id:"q11", category:"priority", difficulty:"Mediu", question:"Când se apropie un vehicul prioritar cu semnale luminoase și sonore trebuie să:", answers:["Îi eliberezi traseul în siguranță", "Accelerezi", "Îți continui deplasarea fără schimbări"], correct:[0], explanation:"Vehiculul prioritar trebuie lăsat să treacă în condiții de siguranță." },
    { id:"q12", category:"priority", difficulty:"Mediu", question:"Un obstacol îți blochează banda și trebuie să intri pe sensul opus. Cine are prioritate?", answers:["Tu", "Vehiculele care vin regulamentar din sens opus", "Vehiculul mai rapid"], correct:[1], explanation:"Cel care are obstacol pe partea sa trebuie să permită trecerea traficului din sens opus." },

    { id:"q13", category:"speed", difficulty:"Ușor", question:"Care este limita maximă generală în localitate, dacă nu există altă semnalizare?", answers:["30 km/h", "50 km/h", "70 km/h"], correct:[1], explanation:"Limita generală în localitate este 50 km/h." },
    { id:"q14", category:"speed", difficulty:"Mediu", question:"Care este viteza maximă pentru categoria B pe autostradă?", answers:["100 km/h", "120 km/h", "130 km/h"], correct:[2], explanation:"Pentru categoria B, limita generală pe autostradă este 130 km/h." },
    { id:"q15", category:"speed", difficulty:"Mediu", question:"Care este viteza maximă pentru categoria B pe drum expres?", answers:["90 km/h", "100 km/h", "120 km/h"], correct:[2], explanation:"Pentru categoria B, limita generală pe drum expres este 120 km/h." },
    { id:"q16", category:"speed", difficulty:"Mediu", question:"Care este viteza maximă pentru categoria B pe drum național european (E), în afara localității?", answers:["90 km/h", "100 km/h", "110 km/h"], correct:[1], explanation:"Pe drumurile naționale europene, limita generală pentru categoria B este 100 km/h." },
    { id:"q17", category:"speed", difficulty:"Mediu", question:"Pe celelalte drumuri din afara localității, limita generală pentru categoria B este:", answers:["80 km/h", "90 km/h", "100 km/h"], correct:[1], explanation:"Limita generală este 90 km/h." },
    { id:"q18", category:"speed", difficulty:"Greu", question:"Pentru un conducător cu mai puțin de un an de practică, limita din afara localității este:", answers:["Cu 10 km/h mai mică", "Cu 20 km/h mai mică", "Neschimbată"], correct:[1], explanation:"Limita este cu 20 km/h mai mică decât limita categoriei vehiculului." },

    { id:"q19", category:"maneuvers", difficulty:"Ușor", question:"Înainte de schimbarea benzii trebuie să:", answers:["Semnalizezi și te asiguri", "Claxonezi și schimbi imediat", "Oprești vehiculul"], correct:[0], explanation:"Schimbarea benzii se face numai după semnalizare și asigurare." },
    { id:"q20", category:"maneuvers", difficulty:"Ușor", question:"Pe ce parte se efectuează, de regulă, depășirea?", answers:["Pe stânga", "Pe dreapta", "Pe acostament"], correct:[0], explanation:"Depășirea se efectuează de regulă pe partea stângă." },
    { id:"q21", category:"maneuvers", difficulty:"Ușor", question:"Este permisă întoarcerea pe autostradă?", answers:["Da, dacă traficul este redus", "Doar ziua", "Nu"], correct:[2], explanation:"Întoarcerea este interzisă pe autostradă." },
    { id:"q22", category:"maneuvers", difficulty:"Ușor", question:"Este permis mersul înapoi pe autostradă?", answers:["Da, maximum 20 m", "Nu", "Doar pe banda de urgență"], correct:[1], explanation:"Mersul înapoi este interzis pe autostradă." },
    { id:"q23", category:"maneuvers", difficulty:"Mediu", question:"Poți opri voluntar pe trecerea pentru pietoni?", answers:["Da, cu avariile pornite", "Nu", "Da, sub un minut"], correct:[1], explanation:"Oprirea voluntară pe trecerea pentru pietoni este interzisă." },
    { id:"q24", category:"maneuvers", difficulty:"Mediu", question:"Este permisă depășirea pe trecerea pentru pietoni semnalizată?", answers:["Da, dacă nu sunt pietoni", "Nu", "Da, dacă vehiculul este lent"], correct:[1], explanation:"Depășirea vehiculelor este interzisă pe trecerile pentru pietoni semnalizate." },

    { id:"q25", category:"signals", difficulty:"Ușor", question:"Ce semnificație are lumina roșie a semaforului?", answers:["Oprire", "Atenție", "Trecere obligatorie"], correct:[0], explanation:"Lumina roșie interzice trecerea." },
    { id:"q26", category:"signals", difficulty:"Mediu", question:"Ce faci când se aprinde lumina galbenă după verde?", answers:["Accelerezi", "Oprești, dacă poți face asta în siguranță", "Treci întotdeauna"], correct:[1], explanation:"Galbenul interzice trecerea, exceptând situația în care oprirea nu mai poate fi făcută în siguranță." },
    { id:"q27", category:"signals", difficulty:"Ușor", question:"Roșu și galben aprinse simultan înseamnă:", answers:["Poți porni", "Trecerea rămâne interzisă, urmează verde", "Semafor defect"], correct:[1], explanation:"Trecerea este încă interzisă până la apariția verdelui." },
    { id:"q28", category:"signals", difficulty:"Ușor", question:"Lumina galbenă intermitentă permite:", answers:["Trecerea cu prudență", "Prioritate absolută", "Trecerea fără asigurare"], correct:[0], explanation:"Se poate trece cu atenție, respectând regulile de prioritate." },
    { id:"q29", category:"signals", difficulty:"Ușor", question:"Când polițistul dirijează circulația, ce semnale au prioritate?", answers:["Semnalele polițistului", "Semaforul", "Marcajele"], correct:[0], explanation:"Semnalele polițistului rutier au prioritate." },

    { id:"q30", category:"penalties", difficulty:"Ușor", question:"Centura de siguranță trebuie purtată?", answers:["Da, cu excepțiile legale", "Numai în afara localității", "Numai de șofer"], correct:[0], explanation:"Centura trebuie folosită de ocupanții locurilor prevăzute cu centuri, cu excepțiile legale." },
    { id:"q31", category:"penalties", difficulty:"Ușor", question:"Poți ține telefonul mobil în mână în timpul conducerii?", answers:["Da, pentru apeluri scurte", "Nu", "Numai în localitate"], correct:[1], explanation:"Folosirea telefonului ținut în mână în timpul conducerii este interzisă." },
    { id:"q32", category:"penalties", difficulty:"Ușor", question:"Este permisă conducerea după consumul de alcool?", answers:["Da, dacă te simți bine", "Nu", "Da, pe distanțe scurte"], correct:[1], explanation:"Conducerea după consumul de alcool este interzisă." },
    { id:"q33", category:"penalties", difficulty:"Mediu", question:"Ce documente poți fi obligat să prezinți polițistului rutier?", answers:["Actul de identitate", "Permisul și documentele vehiculului", "Documentele cerute de lege pentru transport"], correct:[0,1,2], explanation:"Trebuie prezentate documentele personale, ale vehiculului și, după caz, cele specifice transportului." },
    { id:"q34", category:"penalties", difficulty:"Mediu", question:"Poți refuza semnalul regulamentar de oprire al polițistului rutier?", answers:["Da, dacă te grăbești", "Nu", "Da, dacă nu ai greșit"], correct:[1], explanation:"Semnalul regulamentar de oprire trebuie respectat." },

    { id:"q35", category:"mechanics", difficulty:"Ușor", question:"Când este recomandat să verifici presiunea anvelopelor?", answers:["Când anvelopele sunt reci", "După un drum lung", "Numai când apare un martor"], correct:[0], explanation:"Presiunea se verifică de regulă la rece." },
    { id:"q36", category:"mechanics", difficulty:"Mediu", question:"Care este rolul principal al ABS?", answers:["Împiedică blocarea roților la frânare", "Mărește puterea motorului", "Elimină orice derapaj"], correct:[0], explanation:"ABS ajută la evitarea blocării roților și la păstrarea controlului direcției." },
    { id:"q37", category:"mechanics", difficulty:"Mediu", question:"Ce poate indica martorul roșu pentru presiunea uleiului?", answers:["O problemă gravă de ungere", "Rezervor plin", "Luminile aprinse"], correct:[0], explanation:"Martorul poate indica lipsa presiunii uleiului și risc de avarie a motorului." },
    { id:"q38", category:"mechanics", difficulty:"Mediu", question:"Anvelopele foarte uzate pe carosabil umed pot:", answers:["Reduce aderența și crește riscul de acvaplanare", "Scurta mereu frânarea", "Să nu influențeze vehiculul"], correct:[0], explanation:"Profilul uzat evacuează mai greu apa și reduce aderența." },

    { id:"q39", category:"firstAid", difficulty:"Ușor", question:"Care este primul obiectiv la locul unui accident?", answers:["Asigurarea propriei siguranțe și a zonei", "Mutarea imediată a tuturor victimelor", "Părăsirea locului"], correct:[0], explanation:"Înainte de ajutor trebuie evaluat și securizat locul accidentului." },
    { id:"q40", category:"firstAid", difficulty:"Ușor", question:"Care este numărul unic de urgență în România?", answers:["112", "911", "999"], correct:[0], explanation:"Numărul unic de urgență este 112." },
    { id:"q41", category:"firstAid", difficulty:"Mediu", question:"Cum poți limita temporar o hemoragie externă importantă?", answers:["Prin presiune directă asupra plăgii", "Prin oferirea de apă", "Prin masarea puternică"], correct:[0], explanation:"Presiunea directă poate ajuta la controlul temporar al sângerării." },
    { id:"q42", category:"firstAid", difficulty:"Mediu", question:"Este recomandat să oferi alimente sau băuturi unei victime grav rănite?", answers:["Da", "Nu", "Numai băuturi energizante"], correct:[1], explanation:"Nu se oferă alimente sau lichide unei victime grav rănite fără indicație medicală." },
    { id:"q43", category:"firstAid", difficulty:"Mediu", question:"Ce informații sunt utile operatorului 112?", answers:["Locul exact", "Numărul și starea victimelor", "Pericolele existente"], correct:[0,1,2], explanation:"Operatorul are nevoie de localizare, victime și pericole pentru a trimite resursele potrivite." },

    { id:"q44", category:"maneuvers", difficulty:"Mediu", question:"Când poți începe o depășire?", answers:["După ce te-ai asigurat că este legală și sigură", "Când cel din față încetinește", "Când cel din spate claxonează"], correct:[0], explanation:"Depășirea se face numai după asigurare și dacă nu există interdicții." },
    { id:"q45", category:"mechanics", difficulty:"Mediu", question:"Un nivel prea scăzut al lichidului de frână poate indica:", answers:["Uzură sau o problemă a sistemului de frânare", "O problemă audio", "Presiune mare în anvelope"], correct:[0], explanation:"Nivelul scăzut trebuie verificat deoarece poate indica uzură sau pierderi." },
    { id:"q46", category:"signals", difficulty:"Mediu", question:"Polițistul stă cu brațele întinse orizontal. Cine trebuie să oprească?", answers:["Cei care vin din fața și din spatele lui", "Cei care vin din lateral", "Toți participanții"], correct:[0], explanation:"Brațele întinse orizontal impun oprirea celor care se apropie din fața și din spatele polițistului." }
  ];

  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

  const setText = (selector, value) => {
    const element = $(selector);
    if (element) element.textContent = String(value);
  };

  const setWidth = (selector, value) => {
    const element = $(selector);
    if (element) element.style.width = value;
  };

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  function shuffle(array) {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function sameAnswers(a, b) {
    if (a.length !== b.length) return false;
    const x = [...a].sort((m, n) => m - n);
    const y = [...b].sort((m, n) => m - n);
    return x.every((value, index) => value === y[index]);
  }

  function todayString() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function defaultState() {
    return {
      username: "Ovidiu",
      xp: 0,
      totalQuestions: 0,
      correctAnswers: 0,
      wrongAnswers: 0,
      examsTaken: 0,
      passedExams: 0,
      bestStreak: 0,
      mistakes: [],
      categoryStats: Object.fromEntries(
        Object.keys(CATEGORY_NAMES).map(key => [key, { answered: 0, correct: 0 }])
      ),
      today: { date: todayString(), questions: 0, xp: 0 },
      settings: { lightTheme: false, sound: true, shuffleAnswers: true }
    };
  }

  function loadState() {
    const base = defaultState();
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!saved || typeof saved !== "object") return base;
      return {
        ...base,
        ...saved,
        today: { ...base.today, ...(saved.today || {}) },
        settings: { ...base.settings, ...(saved.settings || {}) },
        categoryStats: { ...base.categoryStats, ...(saved.categoryStats || {}) },
        mistakes: Array.isArray(saved.mistakes) ? saved.mistakes : []
      };
    } catch {
      return base;
    }
  }

  let state = loadState();
  let session = null;
  let timerId = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.warn("Nu s-au putut salva datele:", error);
    }
  }

  function ensureToday() {
    const today = todayString();
    if (state.today.date !== today) {
      state.today = { date: today, questions: 0, xp: 0 };
      saveState();
    }
  }

  function showToast(title, message, type = "info") {
    const template = $("#toastTemplate");
    const container = $("#toastContainer");

    if (template?.content && container) {
      const toast = template.content.firstElementChild.cloneNode(true);
      toast.classList.add(type);
      const titleElement = $(".toast-title", toast);
      const messageElement = $(".toast-message", toast);
      const icon = $(".toast-icon", toast);
      if (titleElement) titleElement.textContent = title;
      if (messageElement) messageElement.textContent = message;
      if (icon) icon.textContent = type === "success" ? "✓" : type === "error" ? "×" : "i";
      $(".toast-close", toast)?.addEventListener("click", () => toast.remove());
      container.append(toast);
      setTimeout(() => toast.remove(), 3500);
      return;
    }

    console.log(`${title}: ${message}`);
  }

  function playTone(kind) {
    if (!state.settings.sound) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      const context = new AudioContextClass();
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.frequency.value = kind === "correct" ? 650 : kind === "wrong" ? 180 : 350;
      gain.gain.value = 0.035;
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start();
      gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.12);
      oscillator.stop(context.currentTime + 0.13);
    } catch {
      // Sunetul poate fi blocat de browser.
    }
  }

  function showPage(pageId) {
    const target = document.getElementById(pageId);
    if (!target) return;

    $$(".page").forEach(page => page.classList.remove("active-page"));
    target.classList.add("active-page");

    $$('[data-page]').forEach(button => {
      button.classList.toggle("active", button.dataset.page === pageId);
    });

    setText("#pageTitle", target.dataset.title || "RoadMaster");
    setText("#pageEyebrow", target.dataset.eyebrow || "RoadMaster România");

    $("#sidebar")?.classList.remove("open");
    $("#sidebarOverlay")?.classList.remove("visible");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function calculateAccuracy() {
    return state.totalQuestions
      ? Math.round((state.correctAnswers / state.totalQuestions) * 100)
      : 0;
  }

  function updateUI() {
    ensureToday();
    const level = Math.floor(state.xp / XP_PER_LEVEL) + 1;
    const levelXp = state.xp % XP_PER_LEVEL;
    const accuracy = calculateAccuracy();

    setText("#userName", state.username);
    setText("#profileName", state.username);
    setText("#headerXp", state.xp);
    setText("#totalXp", state.xp);
    setText("#profileXp", state.xp);
    setText("#currentLevel", level);
    setText("#profileLevel", level);
    setText("#accuracyValue", `${accuracy}%`);
    setText("#statisticsAccuracy", `${accuracy}%`);
    setText("#statisticsQuestions", state.totalQuestions);
    setText("#statisticsPassedExams", state.passedExams);
    setText("#statisticsXp", state.xp);
    setText("#correctAnswersTotal", state.correctAnswers);
    setText("#wrongAnswersTotal", state.wrongAnswers);
    setText("#todayQuestions", state.today.questions);
    setText("#todayXp", state.today.xp);
    setText("#mistakesCount", state.mistakes.length);

    setWidth("#levelProgressBar", `${(levelXp / XP_PER_LEVEL) * 100}%`);
    setWidth("#dailyGoalBar", `${clamp((state.today.questions / 10) * 100, 0, 100)}%`);

    Object.keys(CATEGORY_NAMES).forEach(category => {
      const stats = state.categoryStats[category] || { answered: 0, correct: 0 };
      const value = stats.answered ? Math.round((stats.correct / stats.answered) * 100) : 0;
      const row = $(`[data-stat-category="${category}"]`);
      if (!row) return;
      const bar = $(".progress-bar span", row);
      const small = $("small", row);
      const bold = $("b", row);
      if (bar) bar.style.width = `${value}%`;
      if (small) small.textContent = `${stats.correct} / ${stats.answered}`;
      if (bold) bold.textContent = `${value}%`;
    });
  }

  function prepareQuestion(question) {
    const items = question.answers.map((text, originalIndex) => ({
      text,
      correct: question.correct.includes(originalIndex)
    }));
    const arranged = state.settings.shuffleAnswers ? shuffle(items) : items;
    return {
      ...question,
      answers: arranged.map(item => item.text),
      correct: arranged
        .map((item, index) => (item.correct ? index : -1))
        .filter(index => index >= 0)
    };
  }

  function buildQuestions(mode, category) {
    let source = QUESTIONS;
    let count = 10;

    if (mode === "exam") count = 26;
    if (mode === "timeAttack") count = 15;

    if (mode === "category" && category) {
      source = QUESTIONS.filter(question => question.category === category);
      count = Math.min(10, source.length);
    }

    if (mode === "mistakes") {
      const mistakeSet = new Set(state.mistakes);
      const mistakes = QUESTIONS.filter(question => mistakeSet.has(question.id));
      source = mistakes.length ? mistakes : QUESTIONS;
      count = Math.min(10, source.length);
    }

    return shuffle(source).slice(0, Math.min(count, source.length)).map(prepareQuestion);
  }

  function startQuiz(mode = "quick", category = null) {
    stopTimer();
    const questions = buildQuestions(mode, category);
    if (!questions.length) {
      showToast("Nu există întrebări", "Nu au fost găsite întrebări pentru acest mod.", "error");
      return;
    }

    session = {
      mode,
      category,
      questions,
      index: 0,
      selected: new Set(),
      answered: false,
      correct: 0,
      wrong: 0,
      streak: 0,
      bestStreak: 0,
      xp: 0,
      wrongIds: [],
      secondsLeft: mode === "exam" ? 30 * 60 : mode === "timeAttack" ? 15 : 0
    };

    showPage("quizPage");
    renderQuestion();
    if (mode === "exam" || mode === "timeAttack") startTimer();
  }

  function quizTitle() {
    if (!session) return "Chestionar";
    if (session.mode === "exam") return "Simulare examen categoria B";
    if (session.mode === "timeAttack") return "Contra cronometru";
    if (session.mode === "mistakes") return "Greșelile mele";
    if (session.mode === "category") return CATEGORY_NAMES[session.category] || "Capitol";
    return "Antrenament rapid";
  }

  function renderQuestion() {
    if (!session) return;
    const question = session.questions[session.index];
    if (!question) return finishQuiz();

    session.selected = new Set();
    session.answered = false;

    setText("#currentQuestionNumber", session.index + 1);
    setText("#totalQuestionNumber", session.questions.length);
    setText("#quizCategoryName", quizTitle());
    setText("#questionDifficulty", question.difficulty);
    setText("#questionText", question.question);
    setText("#quizCorrectCount", session.correct);
    setText("#quizWrongCount", session.wrong);
    setText("#quizStreak", session.streak);
    setWidth("#quizProgressBar", `${((session.index + 1) / session.questions.length) * 100}%`);

    $("#multipleAnswersBadge")?.classList.toggle("hidden", question.correct.length <= 1);
    $("#questionImageWrapper")?.classList.add("hidden");

    const feedback = $("#answerFeedback");
    if (feedback) {
      feedback.classList.add("hidden");
      feedback.classList.remove("correct-feedback", "wrong-feedback");
    }

    const confirmButton = $("#confirmAnswerButton");
    if (confirmButton) {
      confirmButton.disabled = true;
      confirmButton.classList.remove("hidden");
    }
    $("#nextQuestionButton")?.classList.add("hidden");

    const container = $("#answersContainer");
    if (!container) {
      console.error("Lipsește elementul #answersContainer din index.html");
      return;
    }

    container.innerHTML = "";
    const template = $("#answerTemplate");

    question.answers.forEach((answer, index) => {
      let option;

      if (template?.content?.firstElementChild) {
        option = template.content.firstElementChild.cloneNode(true);
      } else {
        option = document.createElement("button");
        option.type = "button";
        option.className = "answer-option";
        option.innerHTML = '<span class="answer-letter"></span><span class="answer-text"></span>';
      }

      option.dataset.answerIndex = String(index);
      option.type = "button";
      const letter = $(".answer-letter", option);
      const text = $(".answer-text", option);
      if (letter) letter.textContent = String.fromCharCode(65 + index);
      if (text) text.textContent = answer;
      option.addEventListener("click", () => toggleAnswer(index, option));
      container.append(option);
    });

    updateTimerDisplay();
  }

  function toggleAnswer(index, option) {
    if (!session || session.answered) return;
    const question = session.questions[session.index];

    if (question.correct.length === 1) {
      session.selected.clear();
      $$(".answer-option").forEach(button => button.classList.remove("selected"));
    }

    if (session.selected.has(index)) {
      session.selected.delete(index);
      option.classList.remove("selected");
    } else {
      session.selected.add(index);
      option.classList.add("selected");
    }

    const confirmButton = $("#confirmAnswerButton");
    if (confirmButton) confirmButton.disabled = session.selected.size === 0;
  }

  function submitAnswer(timedOut = false) {
    if (!session || session.answered) return;
    if (!timedOut && session.selected.size === 0) return;

    session.answered = true;
    if (session.mode === "timeAttack") stopTimer();

    const question = session.questions[session.index];
    const selected = [...session.selected];
    const correct = sameAnswers(selected, question.correct);

    $$(".answer-option").forEach((option, index) => {
      option.disabled = true;
      if (question.correct.includes(index)) option.classList.add("correct");
      else if (selected.includes(index)) option.classList.add("wrong");
    });

    if (correct) {
      session.correct += 1;
      session.streak += 1;
      session.bestStreak = Math.max(session.bestStreak, session.streak);
      session.xp += 20;
      state.correctAnswers += 1;
      state.xp += 20;
      state.today.xp += 20;
      state.mistakes = state.mistakes.filter(id => id !== question.id);
      playTone("correct");
    } else {
      session.wrong += 1;
      session.streak = 0;
      state.wrongAnswers += 1;
      if (!state.mistakes.includes(question.id)) state.mistakes.push(question.id);
      if (!session.wrongIds.includes(question.id)) session.wrongIds.push(question.id);
      playTone("wrong");
    }

    state.totalQuestions += 1;
    state.today.questions += 1;
    state.bestStreak = Math.max(state.bestStreak, session.bestStreak);

    const category = question.category;
    if (!state.categoryStats[category]) state.categoryStats[category] = { answered: 0, correct: 0 };
    state.categoryStats[category].answered += 1;
    if (correct) state.categoryStats[category].correct += 1;

    saveState();
    updateUI();

    const feedback = $("#answerFeedback");
    if (feedback) {
      feedback.classList.remove("hidden", "correct-feedback", "wrong-feedback");
      feedback.classList.add(correct ? "correct-feedback" : "wrong-feedback");
      const icon = $(".feedback-icon", feedback);
      const title = $(".feedback-title", feedback);
      const text = $(".feedback-text", feedback);
      if (icon) icon.textContent = correct ? "✓" : "×";
      if (title) title.textContent = correct ? "Răspuns corect" : timedOut ? "Timp expirat" : "Răspuns greșit";
      if (text) text.textContent = question.explanation;
    }

    setText("#quizCorrectCount", session.correct);
    setText("#quizWrongCount", session.wrong);
    setText("#quizStreak", session.streak);

    $("#confirmAnswerButton")?.classList.add("hidden");
    $("#nextQuestionButton")?.classList.remove("hidden");

    if (session.mode === "exam" && session.wrong >= 5) {
      setTimeout(() => finishQuiz("tooManyWrong"), 700);
    }
  }

  function nextQuestion() {
    if (!session) return;
    session.index += 1;
    if (session.index >= session.questions.length) {
      finishQuiz();
      return;
    }

    if (session.mode === "timeAttack") session.secondsLeft = 15;
    renderQuestion();
    if (session.mode === "timeAttack") startTimer();
  }

  function finishQuiz(reason = "complete") {
    if (!session) return;
    stopTimer();

    const answered = session.correct + session.wrong;
    const percentage = answered ? Math.round((session.correct / answered) * 100) : 0;
    const isExam = session.mode === "exam";
    const passed = isExam ? session.correct >= 22 && session.wrong <= 4 : percentage >= 60;

    if (isExam) {
      state.examsTaken += 1;
      if (passed) state.passedExams += 1;
    }

    const bonus = isExam ? (passed ? 500 : 80) : 50;
    state.xp += bonus;
    state.today.xp += bonus;
    session.xp += bonus;
    saveState();

    const resultIcon = $("#resultIcon");
    if (resultIcon) {
      resultIcon.textContent = passed ? "✓" : "×";
      resultIcon.classList.toggle("failed", !passed);
    }

    setText("#resultLabel", isExam ? "Simulare examen finalizată" : "Antrenament finalizat");
    setText("#resultTitle", isExam ? (passed ? "Admis" : "Respins") : percentage >= 80 ? "Foarte bine!" : percentage >= 60 ? "Ești pe drumul bun" : "Mai exersează");

    const resultMessage = reason === "time"
      ? "Timpul a expirat. Încearcă din nou."
      : isExam
        ? passed
          ? "Ai obținut cel puțin 22 de răspunsuri corecte."
          : "Pentru promovare sunt necesare minimum 22 de răspunsuri corecte și maximum 4 greșeli."
        : `Ai răspuns corect la ${session.correct} din ${answered} întrebări.`;

    setText("#resultMessage", resultMessage);
    setText("#resultPercentage", `${percentage}%`);
    setText("#resultCorrect", session.correct);
    setText("#resultWrong", session.wrong);
    setText("#resultXp", `+${session.xp}`);
    setText("#resultBestStreak", session.bestStreak);

    const circle = $("#resultCircleProgress");
    if (circle) circle.style.strokeDashoffset = String(427 - (427 * clamp(percentage, 0, 100)) / 100);
    $("#reviewAnswersButton")?.classList.toggle("hidden", session.wrongIds.length === 0);

    updateUI();
    showPage("resultPage");
  }

  function startTimer() {
    stopTimer();
    updateTimerDisplay();

    timerId = window.setInterval(() => {
      if (!session) return stopTimer();
      session.secondsLeft -= 1;
      updateTimerDisplay();

      if (session.secondsLeft <= 0) {
        stopTimer();
        if (session.mode === "exam") finishQuiz("time");
        else submitAnswer(true);
      }
    }, 1000);
  }

  function stopTimer() {
    if (timerId) window.clearInterval(timerId);
    timerId = null;
  }

  function updateTimerDisplay() {
    const timer = $("#quizTimer");
    if (!timer || !session) return;

    if (session.mode !== "exam" && session.mode !== "timeAttack") {
      timer.classList.add("hidden");
      return;
    }

    timer.classList.remove("hidden");
    const minutes = Math.floor(Math.max(session.secondsLeft, 0) / 60);
    const seconds = Math.max(session.secondsLeft, 0) % 60;
    const value = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    const valueElement = $("#quizTimerValue") || timer;
    valueElement.textContent = value;
    timer.classList.toggle("danger", session.secondsLeft <= 10);
  }

  function reviewWrong() {
    if (!session?.wrongIds?.length) return;
    state.mistakes = [...new Set([...state.mistakes, ...session.wrongIds])];
    saveState();
    startQuiz("mistakes");
  }

  function resetProgress() {
    if (!window.confirm("Sigur vrei să ștergi tot progresul jocului?")) return;
    state = defaultState();
    saveState();
    updateUI();
    showPage("homePage");
    showToast("Progres resetat", "Datele locale au fost șterse.", "success");
  }

  function detectMode(element) {
    return element.dataset.quizMode || element.dataset.startQuiz || element.dataset.mode || "quick";
  }

  function bindEvents() {
    document.addEventListener("click", event => {
      const navigation = event.target.closest("[data-page]");
      if (navigation) {
        event.preventDefault();
        showPage(navigation.dataset.page);
        return;
      }

      const quizButton = event.target.closest("[data-quiz-mode], [data-start-quiz], [data-mode]");
      if (quizButton) {
        event.preventDefault();
        const mode = detectMode(quizButton);
        const category = quizButton.dataset.category || null;
        startQuiz(mode, category);
        return;
      }

      const categoryButton = event.target.closest("[data-start-category]");
      if (categoryButton) {
        event.preventDefault();
        startQuiz("category", categoryButton.dataset.startCategory);
        return;
      }

      const claim = event.target.closest("[data-category-quiz]");
      if (claim) {
        event.preventDefault();
        startQuiz("category", claim.dataset.categoryQuiz);
      }
    });

    const idActions = {
      startQuickQuizButton: () => startQuiz("quick"),
      quickQuizButton: () => startQuiz("quick"),
      heroStartButton: () => startQuiz("quick"),
      startExamButton: () => startQuiz("exam"),
      examStartButton: () => startQuiz("exam"),
      timeAttackButton: () => startQuiz("timeAttack"),
      mistakesButton: () => startQuiz("mistakes"),
      confirmAnswerButton: () => submitAnswer(false),
      nextQuestionButton: nextQuestion,
      retryQuizButton: () => session ? startQuiz(session.mode, session.category) : startQuiz("quick"),
      reviewAnswersButton: reviewWrong,
      resultHomeButton: () => showPage("homePage"),
      quitQuizButton: () => {
        if (window.confirm("Ieși din chestionarul curent?")) {
          stopTimer();
          session = null;
          showPage("homePage");
        }
      },
      resetProgressButton: resetProgress,
      menuButton: () => {
        $("#sidebar")?.classList.add("open");
        $("#sidebarOverlay")?.classList.add("visible");
      },
      closeSidebarButton: () => {
        $("#sidebar")?.classList.remove("open");
        $("#sidebarOverlay")?.classList.remove("visible");
      },
      sidebarOverlay: () => {
        $("#sidebar")?.classList.remove("open");
        $("#sidebarOverlay")?.classList.remove("visible");
      }
    };

    Object.entries(idActions).forEach(([id, action]) => {
      document.getElementById(id)?.addEventListener("click", action);
    });

    $("#themeToggle")?.addEventListener("change", event => {
      state.settings.lightTheme = Boolean(event.target.checked);
      document.body.classList.toggle("light-theme", state.settings.lightTheme);
      saveState();
    });

    $("#soundToggle")?.addEventListener("change", event => {
      state.settings.sound = Boolean(event.target.checked);
      saveState();
    });

    $("#shuffleAnswersToggle")?.addEventListener("change", event => {
      state.settings.shuffleAnswers = Boolean(event.target.checked);
      saveState();
    });

    $("#usernameInput")?.addEventListener("change", event => {
      const value = event.target.value.trim();
      if (value) {
        state.username = value.slice(0, 30);
        saveState();
        updateUI();
      }
    });

    document.addEventListener("keydown", event => {
      if (!session || !$("#quizPage")?.classList.contains("active-page")) return;

      const answerIndex = Number(event.key) - 1;
      if (answerIndex >= 0 && answerIndex <= 2 && !session.answered) {
        $(`[data-answer-index="${answerIndex}"]`)?.click();
      }

      if (event.key === "Enter") {
        if (!session.answered && session.selected.size) submitAnswer(false);
        else if (session.answered) nextQuestion();
      }
    });

    window.addEventListener("beforeunload", saveState);
  }

  function runLoadingAnimation() {
    const screen = $("#loadingScreen");
    const progress = $("#loadingProgress");
    if (!screen) return;

    if (!progress) {
      setTimeout(() => screen.classList.add("loaded"), 250);
      return;
    }

    let value = 0;
    const interval = setInterval(() => {
      value = Math.min(100, value + Math.floor(Math.random() * 18) + 10);
      progress.style.width = `${value}%`;
      if (value >= 100) {
        clearInterval(interval);
        setTimeout(() => screen.classList.add("loaded"), 180);
      }
    }, 70);
  }

  function initialize() {
    ensureToday();
    document.body.classList.toggle("light-theme", state.settings.lightTheme);

    const themeToggle = $("#themeToggle");
    const soundToggle = $("#soundToggle");
    const shuffleToggle = $("#shuffleAnswersToggle");
    if (themeToggle) themeToggle.checked = state.settings.lightTheme;
    if (soundToggle) soundToggle.checked = state.settings.sound;
    if (shuffleToggle) shuffleToggle.checked = state.settings.shuffleAnswers;

    bindEvents();
    updateUI();

    if ($("#homePage")) showPage("homePage");
    runLoadingAnimation();

    console.log(`RoadMaster pornit: ${QUESTIONS.length} întrebări încărcate.`);
  }

  document.addEventListener("DOMContentLoaded", initialize);
})();
