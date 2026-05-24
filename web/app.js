import { realVeganQuestions, satiricalQuestions } from './questions.js';

// ----------------------------------------------------
// STATE CONFIGURATION
// ----------------------------------------------------
const state = {
  language: 'de', // default language
  playerName: '',
  score: 0,
  currentQuestionIndex: 0,
  remainingQuestions: [],
  totalQuestionsCount: 0,
  leaderboard: [],
  isSavingAllowed: true
};

// ----------------------------------------------------
// UI TRANSLATIONS DICTIONARY
// ----------------------------------------------------
const UI_TRANSLATIONS = {
  de: {
    startTitle: "Bin ich vegan?",
    startSubtitle: "Der unbarmherzige Reinheitstest für deinen Lebensstil.",
    labelPlayerName: "Dein Name",
    btnStartGame: "Test starten!",
    progressText: (current, total) => `Frage ${current} von ${total}`,
    scoreLabel: "Reinheit:",
    btnAnswerPure: "MEINE SEELE IST REIN",
    failTitle: "Du hast versagt!",
    failFeedback: (percentage) => `Du bist heute zu ${percentage}% vegan. Streng dich an.`,
    failScoreDetail: (name, score) => `${name}, du hast ${score} Fragen beantwortet, bevor deine Reinheit gebrochen wurde.`,
    successTitle: "Unglaublich!",
    successFeedback: (percentage) => `Du bist zu 100% vegan! Du bist ein Heiliger. 🎉`,
    leaderboardTitle: "Bestenliste",
    leaderboardTitleSuccess: "Bestenliste",
    btnSaveScore: "Score speichern",
    btnSaveScoreSuccess: "Score speichern",
    btnShareScore: "Ergebnis teilen",
    btnShareScoreSuccess: "Ergebnis teilen",
    btnShowReflections: "Gedanken",
    btnShowReflectionsSuccess: "Gedanken",
    reflectionTitle: "Was ist vegan?",
    reflectionP1: "Sprache ist sowohl eine Befreiung als auch ein Käfig. Der unmögliche Standard, „perfekt vegan“ zu sein, ist unrealistisch und unerreichbar, weil die Schwelle unerreichbar hoch angesetzt ist.",
    reflectionP2: "Dieser Test sollte die Absurdität des binären Denkens aufzeigen – Veganismus entweder als „rein“ oder als „gescheitert“ darzustellen. Doch die Realität ist komplexer:",
    reflectionB1: "Wenn Veganismus als ethische Identität gesehen wird, würden manche argumentieren, dass selbst 99% nicht ausreichen.",
    reflectionB2: "Wenn Veganismus als richtungsweisende Verpflichtung gesehen wird, dann sind selbst 90% ein bedeutender Fortschritt.",
    reflectionB3: "Wenn Veganismus ein Werkzeug zur Veränderung ist, dann zählt Inklusivität mehr als Perfektion.",
    reflectionP3: "Reinheit ist selten das Ziel – Absicht und Handeln zählen mehr als die makellose Einhaltung einer Regel.",
    reflectionP4: "Veganismus, künstlerisch betrachtet, ist keine unberührte weiße Leinwand – es ist ein fortlaufender Prozess, durchzogen von Versuchen, Fehlern, Anpassungen und Weiterentwicklung. Eine wahre Philosophie der Ethik sollte einladend sein, nicht ausgrenzend.",
    reflectionP5: "Wir müssen uns fragen: Ist es wichtiger, das Etikett aufrechtzuerhalten, oder die Zahl der Menschen zu erhöhen, die sich in Richtung eines ethischen Konsums bewegen?",
    reflectionP6: "Niemand trifft bei jeder Entscheidung eine „perfekt ethische“ Wahl. Was zählt, ist das Bemühen, Schaden zu verringern, es besser zu machen und andere zu ermutigen – nicht durch Verurteilung, sondern durch Inspiration.",
    btnRestart: "Neustart.",
    toastCopy: "Ergebnis in die Zwischenablage kopiert! 📋",
    toastSave: "Ergebnis auf der Bestenliste gespeichert!",
    shareText: (percentage) => `Ich bin zu ${percentage}% vegan! 🌱 Kannst du meine Reinheit überbieten? #AmIVeganTest`
  },
  en: {
    startTitle: "Am I Vegan?",
    startSubtitle: "The judgmental purity test for your lifestyle choices.",
    labelPlayerName: "Your Name",
    btnStartGame: "Start the Test!",
    progressText: (current, total) => `Question ${current} of ${total}`,
    scoreLabel: "Purity Score:",
    btnAnswerPure: "MY SOUL IS PURE",
    failTitle: "You Failed!",
    failFeedback: (percentage) => `You're ${percentage}% vegan today. Try harder.`,
    failScoreDetail: (name, score) => `${name}, you answered ${score} questions before your purity was broken.`,
    successTitle: "Unbelievable!",
    successFeedback: (percentage) => `You are 100% vegan! You are a saint. 🎉`,
    leaderboardTitle: "Leaderboard",
    leaderboardTitleSuccess: "Leaderboard",
    btnSaveScore: "Save My Score",
    btnSaveScoreSuccess: "Save My Score",
    btnShareScore: "Share My Score",
    btnShareScoreSuccess: "Share My Score",
    btnShowReflections: "Reflections",
    btnShowReflectionsSuccess: "Reflections",
    reflectionTitle: "What is Vegan?",
    reflectionP1: "Language is both a liberation and a cage. The impossible standard of being \"perfectly vegan\" is unrealistic and unreachable because the threshold is set impossibly high.",
    reflectionP2: "This test was meant to expose the absurdity of binary thinking—framing veganism as either \"pure\" or \"failed.\" But reality is more complex:",
    reflectionB1: "If veganism is seen as an ethical identity, some would argue that even 99% is not enough.",
    reflectionB2: "If veganism is seen as a directional commitment, then even 90% is meaningful progress.",
    reflectionB3: "If veganism is a tool for change, then inclusivity matters more than perfection.",
    reflectionP3: "Purity is rarely the goal—intention and execution matter more than flawless adherence to a rule.",
    reflectionP4: "Veganism, viewed artistically, is not an untouched white canvas—it is a work-in-progress, layered with attempts, errors, adjustments, and evolution. A true philosophy of ethics should be invitational, not exclusionary.",
    reflectionP5: "We must ask: Is it more important to uphold the label or to increase the number of people moving toward ethical consumption?",
    reflectionP6: "No one is \"perfectly ethical\" in every choice. What matters is the effort to reduce harm, to do better, and to encourage others—not through judgment, but through inspiration.",
    btnRestart: "Start Over.",
    toastCopy: "Result copied to clipboard! 📋",
    toastSave: "Score successfully saved to leaderboard!",
    shareText: (percentage) => `I am ${percentage}% vegan! 🌱 Can you beat my score? #AmIVeganTest`
  }
};

// ----------------------------------------------------
// DOM ELEMENTS REFERENCE
// ----------------------------------------------------
const elements = {
  langToggle: document.getElementById('lang-toggle'),
  card: document.getElementById('quiz-card'),
  
  // Views
  viewStart: document.getElementById('view-start'),
  viewQuiz: document.getElementById('view-quiz'),
  viewFail: document.getElementById('view-fail'),
  viewSuccess: document.getElementById('view-success'),
  viewReflections: document.getElementById('view-reflections'),
  
  // Start Screen Elements
  startTitle: document.getElementById('start-title'),
  startSubtitle: document.getElementById('start-subtitle'),
  playerNameInput: document.getElementById('player-name'),
  labelPlayerName: document.getElementById('label-player-name'),
  btnStartGame: document.getElementById('btn-start-game'),
  startForm: document.getElementById('start-form'),
  
  // Quiz Elements
  quizProgressText: document.getElementById('quiz-progress-text'),
  quizProgressBar: document.getElementById('quiz-progress-bar'),
  scoreLabel: document.getElementById('score-label'),
  scoreValue: document.getElementById('score-value'),
  questionText: document.getElementById('question-text'),
  btnAnswerPure: document.getElementById('btn-answer-pure'),
  btnAnswerFail: document.getElementById('btn-answer-fail'),
  
  // Fail Screen Elements
  failTitle: document.getElementById('fail-title'),
  failFeedback: document.getElementById('fail-feedback'),
  failScoreDetail: document.getElementById('fail-score-detail'),
  leaderboardTitle: document.getElementById('leaderboard-title'),
  leaderboardList: document.getElementById('leaderboard-list'),
  btnSaveScore: document.getElementById('btn-save-score'),
  btnShareScore: document.getElementById('btn-share-score'),
  btnShowReflections: document.getElementById('btn-show-reflections'),
  
  // Success Screen Elements
  successTitle: document.getElementById('success-title'),
  successFeedback: document.getElementById('success-feedback'),
  leaderboardTitleSuccess: document.getElementById('leaderboard-title-success'),
  leaderboardListSuccess: document.getElementById('leaderboard-list-success'),
  btnSaveScoreSuccess: document.getElementById('btn-save-score-success'),
  btnShareScoreSuccess: document.getElementById('btn-share-score-success'),
  btnShowReflectionsSuccess: document.getElementById('btn-show-reflections-success'),
  
  // Reflection Screen Elements
  reflectionTitle: document.getElementById('reflection-title'),
  reflectionP1: document.getElementById('reflection-p1'),
  reflectionP2: document.getElementById('reflection-p2'),
  reflectionB1: document.getElementById('reflection-b1'),
  reflectionB2: document.getElementById('reflection-b2'),
  reflectionB3: document.getElementById('reflection-b3'),
  reflectionP3: document.getElementById('reflection-p3'),
  reflectionP4: document.getElementById('reflection-p4'),
  reflectionP5: document.getElementById('reflection-p5'),
  reflectionP6: document.getElementById('reflection-p6'),
  btnRestart: document.getElementById('btn-restart'),
  
  // Toast
  toast: document.getElementById('toast')
};

// Helper for View Transitions API with focus-management fallback
function switchView(targetViewPanel, focusTarget = null) {
  const updateDOM = () => {
    // Hide all view panels
    const panels = [elements.viewStart, elements.viewQuiz, elements.viewFail, elements.viewSuccess, elements.viewReflections];
    panels.forEach(p => p.classList.remove('active'));
    
    // Show active panel
    targetViewPanel.classList.add('active');
  };

  if (document.startViewTransition) {
    const transition = document.startViewTransition(updateDOM);
    transition.finished.finally(() => {
      if (focusTarget) focusTarget.focus();
    });
  } else {
    updateDOM();
    if (focusTarget) focusTarget.focus();
  }
}

// Show toast alert
function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add('show');
  setTimeout(() => {
    elements.toast.classList.remove('show');
  }, 3000);
}

// ----------------------------------------------------
// LOCALIZATION MANAGER
// ----------------------------------------------------
function updateLanguageUI() {
  const lang = state.language;
  const trans = UI_TRANSLATIONS[lang];
  
  elements.langToggle.textContent = lang.toUpperCase();
  
  // Start Screen
  elements.startTitle.textContent = trans.startTitle;
  elements.startSubtitle.textContent = trans.startSubtitle;
  elements.labelPlayerName.textContent = trans.labelPlayerName;
  elements.btnStartGame.textContent = trans.btnStartGame;
  
  // Quiz
  elements.scoreLabel.textContent = trans.scoreLabel;
  elements.btnAnswerPure.textContent = trans.btnAnswerPure;
  
  // Fail Screen
  elements.failTitle.textContent = trans.failTitle;
  elements.leaderboardTitle.textContent = trans.leaderboardTitle;
  elements.btnSaveScore.textContent = trans.btnSaveScore;
  elements.btnShareScore.textContent = trans.btnShareScore;
  elements.btnShowReflections.textContent = trans.btnShowReflections;
  
  // Success Screen
  elements.successTitle.textContent = trans.successTitle;
  elements.leaderboardTitleSuccess.textContent = trans.leaderboardTitleSuccess;
  elements.btnSaveScoreSuccess.textContent = trans.btnSaveScoreSuccess;
  elements.btnShareScoreSuccess.textContent = trans.btnShareScoreSuccess;
  elements.btnShowReflectionsSuccess.textContent = trans.btnShowReflectionsSuccess;
  
  // Reflections Screen
  elements.reflectionTitle.textContent = trans.reflectionTitle;
  elements.reflectionP1.textContent = trans.reflectionP1;
  elements.reflectionP2.textContent = trans.reflectionP2;
  elements.reflectionB1.textContent = trans.reflectionB1;
  elements.reflectionB2.textContent = trans.reflectionB2;
  elements.reflectionB3.textContent = trans.reflectionB3;
  elements.reflectionP3.textContent = trans.reflectionP3;
  elements.reflectionP4.textContent = trans.reflectionP4;
  elements.reflectionP5.textContent = trans.reflectionP5;
  elements.reflectionP6.textContent = trans.reflectionP6;
  elements.btnRestart.textContent = trans.btnRestart;
  
  // Dynamic labels update depending on current game state
  if (elements.viewQuiz.classList.contains('active')) {
    updateQuestionUI();
  } else if (elements.viewFail.classList.contains('active')) {
    updateFailResultUI();
  } else if (elements.viewSuccess.classList.contains('active')) {
    updateSuccessResultUI();
  }
}

// Update question screen
function updateQuestionUI() {
  const trans = UI_TRANSLATIONS[state.language];
  const questionNumber = state.currentQuestionIndex + 1;
  
  elements.quizProgressText.textContent = trans.progressText(questionNumber, state.totalQuestionsCount);
  
  const percentage = (state.currentQuestionIndex / state.totalQuestionsCount) * 100;
  elements.quizProgressBar.style.width = `${percentage}%`;
  elements.scoreValue.textContent = state.score;
  
  const currentQ = state.remainingQuestions[state.currentQuestionIndex];
  if (currentQ) {
    // Fade question text out briefly for smooth text update
    elements.questionText.style.opacity = '0';
    setTimeout(() => {
      elements.questionText.textContent = currentQ[state.language];
      elements.questionText.style.opacity = '1';
    }, 150);
  }
}

// Update fail screen details
function updateFailResultUI() {
  const trans = UI_TRANSLATIONS[state.language];
  const totalQ = state.totalQuestionsCount;
  const percentage = Math.round((state.score * 100) / totalQ);
  
  elements.failFeedback.textContent = trans.failFeedback(percentage);
  elements.failScoreDetail.textContent = trans.failScoreDetail(state.playerName, state.score);
}

// Update success screen details
function updateSuccessResultUI() {
  const trans = UI_TRANSLATIONS[state.language];
  elements.successFeedback.textContent = trans.successFeedback(100);
}

// Toggle language event handler
elements.langToggle.addEventListener('click', () => {
  state.language = state.language === 'de' ? 'en' : 'de';
  updateLanguageUI();
});

// ----------------------------------------------------
// GAME LIFECYCLE
// ----------------------------------------------------
function initGame() {
  state.score = 0;
  state.currentQuestionIndex = 0;
  state.isSavingAllowed = true;
  
  // Activate save buttons again
  elements.btnSaveScore.disabled = false;
  elements.btnSaveScoreSuccess.disabled = false;
  
  // Combined questions list, shuffled
  const combined = [...satiricalQuestions, ...realVeganQuestions];
  state.remainingQuestions = combined.sort(() => Math.random() - 0.5);
  state.totalQuestionsCount = state.remainingQuestions.length;
  
  loadLeaderboard();
}

function startGame(name) {
  state.playerName = name.trim() || 'Anonymous';
  initGame();
  switchView(elements.viewQuiz);
  updateQuestionUI();
}

function handleAnswerPure() {
  state.score += 1;
  state.currentQuestionIndex += 1;
  
  if (state.currentQuestionIndex < state.totalQuestionsCount) {
    updateQuestionUI();
  } else {
    // 100% PURE SUCCESS!
    switchView(elements.viewSuccess);
    updateSuccessResultUI();
    renderLeaderboards();
  }
}

function handleAnswerFail() {
  // Shake the card dynamically
  elements.card.classList.add('shake');
  
  // Visual/tactile shake simulation: block actions during shake
  elements.btnAnswerPure.disabled = true;
  elements.btnAnswerFail.disabled = true;
  
  // Vibration (Haptic feedback if supported)
  if (navigator.vibrate) {
    navigator.vibrate([100, 50, 100]);
  }
  
  setTimeout(() => {
    elements.card.classList.remove('shake');
    elements.btnAnswerPure.disabled = false;
    elements.btnAnswerFail.disabled = false;
    
    // Switch to fail screen
    switchView(elements.viewFail);
    updateFailResultUI();
    renderLeaderboards();
  }, 500);
}

// ----------------------------------------------------
// LEADERBOARD MANAGER
// ----------------------------------------------------
function loadLeaderboard() {
  try {
    const rawData = localStorage.getItem('am_i_vegan_leaderboard');
    state.leaderboard = rawData ? JSON.parse(rawData) : [];
  } catch (e) {
    console.error("Could not load leaderboard from localStorage", e);
    state.leaderboard = [];
  }
}

function saveScore() {
  if (!state.isSavingAllowed) return;
  
  const newEntry = {
    name: state.playerName,
    score: state.score,
    timestamp: Date.now()
  };
  
  state.leaderboard.push(newEntry);
  // Sort descending by score
  state.leaderboard.sort((a, b) => b.score - a.score);
  // Limit to top 10
  state.leaderboard = state.leaderboard.slice(0, 10);
  
  try {
    localStorage.setItem('am_i_vegan_leaderboard', JSON.stringify(state.leaderboard));
    showToast(UI_TRANSLATIONS[state.language].toastSave);
    
    // Disable saving score again for this run
    state.isSavingAllowed = false;
    elements.btnSaveScore.disabled = true;
    elements.btnSaveScoreSuccess.disabled = true;
    
    renderLeaderboards();
  } catch (e) {
    console.error("Could not save leaderboard to localStorage", e);
  }
}

function renderLeaderboards() {
  const buildListHTML = (listElement) => {
    listElement.innerHTML = '';
    
    if (state.leaderboard.length === 0) {
      const emptyLi = document.createElement('li');
      emptyLi.textContent = state.language === 'de' ? 'Keine Einträge vorhanden' : 'No entries yet';
      emptyLi.style.opacity = '0.5';
      emptyLi.style.justifyContent = 'center';
      listElement.appendChild(emptyLi);
      return;
    }
    
    state.leaderboard.forEach((entry, idx) => {
      const li = document.createElement('li');
      
      // Highlight current player's recent score
      const isCurrentPlayer = (entry.name === state.playerName && entry.score === state.score);
      if (isCurrentPlayer) {
        li.classList.add('highlight');
      }
      
      const rank = idx + 1;
      let medal = `${rank}.`;
      if (rank === 1) medal = '🥇';
      else if (rank === 2) medal = '🥈';
      else if (rank === 3) medal = '🥉';
      
      li.innerHTML = `
        <div class="player-name">
          <span class="player-rank">${medal}</span>
          <span>${escapeHTML(entry.name)}</span>
        </div>
        <span class="player-score">${entry.score} pts</span>
      `;
      listElement.appendChild(li);
    });
  };

  buildListHTML(elements.leaderboardList);
  buildListHTML(elements.leaderboardListSuccess);
}

function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}

// ----------------------------------------------------
// SHARING UTILITY
// ----------------------------------------------------
async function shareScore() {
  const trans = UI_TRANSLATIONS[state.language];
  const totalQ = state.totalQuestionsCount;
  const percentage = Math.round((state.score * 100) / totalQ);
  const shareMsg = trans.shareText(percentage);
  
  if (navigator.share) {
    try {
      await navigator.share({
        title: 'Am I Vegan?',
        text: shareMsg,
        url: window.location.href
      });
    } catch (e) {
      // User cancelled share or error occurred
      console.log('Native share failed or cancelled', e);
    }
  } else {
    // Fallback: Copy to clipboard
    try {
      await navigator.clipboard.writeText(`${shareMsg}\n${window.location.href}`);
      showToast(trans.toastCopy);
    } catch (err) {
      console.error('Could not copy score to clipboard', err);
    }
  }
}

// ----------------------------------------------------
// EVENT LISTENERS
// ----------------------------------------------------
elements.startForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = elements.playerNameInput.value;
  if (name.trim()) {
    startGame(name);
  } else {
    elements.playerNameInput.focus();
  }
});

elements.btnAnswerPure.addEventListener('click', handleAnswerPure);
elements.btnAnswerFail.addEventListener('click', handleAnswerFail);

elements.btnSaveScore.addEventListener('click', saveScore);
elements.btnSaveScoreSuccess.addEventListener('click', saveScore);

elements.btnShareScore.addEventListener('click', shareScore);
elements.btnShareScoreSuccess.addEventListener('click', shareScore);

elements.btnShowReflections.addEventListener('click', () => switchView(elements.viewReflections));
elements.btnShowReflectionsSuccess.addEventListener('click', () => switchView(elements.viewReflections));

elements.btnRestart.addEventListener('click', () => {
  elements.playerNameInput.value = '';
  switchView(elements.viewStart, elements.playerNameInput);
});

// Initialize form floating label state on load
elements.playerNameInput.addEventListener('blur', () => {
  if (elements.playerNameInput.value.trim() !== '') {
    elements.playerNameInput.setAttribute('placeholder', '');
  }
});

// ----------------------------------------------------
// AMBIENT BACKGROUND PARTICLES
// ----------------------------------------------------
function startAmbientParticles() {
  const canvas = elements.particlesCanvas || document.getElementById('ambient-particles');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  let animationFrameId;
  let particles = [];
  
  const leafSvgPath = "M10 0 C 20 5, 25 15, 20 25 C 15 30, 5 25, 0 15 C 0 5, 5 0, 10 0 Z";
  
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  class LeafParticle {
    constructor() {
      this.reset(true);
    }
    
    reset(initial = false) {
      this.x = Math.random() * canvas.width;
      this.y = initial ? Math.random() * canvas.height : canvas.height + 20;
      this.size = Math.random() * 8 + 6;
      this.speedY = -(Math.random() * 0.4 + 0.2); // move up slowly
      this.speedX = Math.random() * 0.3 - 0.15; // gentle sway
      this.opacity = Math.random() * 0.25 + 0.1;
      this.rotation = Math.random() * Math.PI * 2;
      this.rotationSpeed = (Math.random() * 0.01 - 0.005);
    }
    
    update() {
      this.y += this.speedY;
      this.x += this.speedX;
      this.rotation += this.rotationSpeed;
      
      // Wrap-around screen bounds
      if (this.y < -20 || this.x < -20 || this.x > canvas.width + 20) {
        this.reset();
      }
    }
    
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      ctx.scale(this.size / 10, this.size / 10);
      
      ctx.fillStyle = `rgba(116, 198, 157, ${this.opacity})`;
      
      // Draw stylized small organic leaf
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.quadraticCurveTo(8, -8, 5, 2);
      ctx.quadraticCurveTo(0, 10, -5, 2);
      ctx.quadraticCurveTo(-8, -8, 0, -10);
      ctx.closePath();
      ctx.fill();
      
      ctx.restore();
    }
  }
  
  function initParticles() {
    particles = [];
    const count = Math.min(50, Math.floor((canvas.width * canvas.height) / 30000));
    for (let i = 0; i < count; i++) {
      particles.push(new LeafParticle());
    }
  }
  
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw background soft organic blob overlays
    const time = Date.now() * 0.0005;
    const blob1X = canvas.width * 0.25 + Math.sin(time) * 50;
    const blob1Y = canvas.height * 0.25 + Math.cos(time * 0.8) * 50;
    const blob2X = canvas.width * 0.75 + Math.cos(time * 1.2) * 60;
    const blob2Y = canvas.height * 0.75 + Math.sin(time * 0.9) * 60;
    
    ctx.fillStyle = 'rgba(82, 183, 136, 0.025)';
    ctx.beginPath();
    ctx.arc(blob1X, blob1Y, Math.min(250, canvas.width * 0.2), 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = 'rgba(45, 106, 79, 0.025)';
    ctx.beginPath();
    ctx.arc(blob2X, blob2Y, Math.min(300, canvas.width * 0.25), 0, Math.PI * 2);
    ctx.fill();
    
    // Animate leaf particles
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    
    animationFrameId = requestAnimationFrame(animate);
  }
  
  window.addEventListener('resize', () => {
    resizeCanvas();
    initParticles();
  });
  
  resizeCanvas();
  initParticles();
  animate();
}

// Start particles and localize UI on load
window.addEventListener('DOMContentLoaded', () => {
  startAmbientParticles();
  updateLanguageUI();
  
  // Set autofocus on input
  elements.playerNameInput.focus();
});
