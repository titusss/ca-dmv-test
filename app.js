import { HANDBOOK_META, QUESTION_BANK } from "./questions.js";

const STORAGE_KEY = "ca-dmv-practice-state-v1";
const MAX_ATTEMPTS = 12;

const EXAM_MODES = {
  original: {
    id: "original",
    label: "Original License Style",
    shortLabel: "46-question mixed exam",
    description:
      "A fuller Class C-style practice exam with a DMV-like spread of rules, safe driving, road positioning, alcohol, and collision questions.",
    questionCount: 46,
    passCount: 38,
    cta: "Start 46-question exam"
  },
  renewal: {
    id: "renewal",
    label: "Renewal Drill",
    shortLabel: "18-question shorter set",
    description:
      "A tighter review set for brushing up on high-frequency California rules before a shorter knowledge check.",
    questionCount: 18,
    passCount: 15,
    cta: "Start 18-question drill"
  },
  missed: {
    id: "missed",
    label: "Missed Questions Only",
    shortLabel: "Up to 25 saved misses",
    description:
      "Build a review exam only from questions you have missed on this device. Great for focused cleanup before the next full run.",
    questionCount: 25,
    passCount: null,
    cta: "Start missed-question review"
  }
};

const BLUEPRINTS = {
  original: {
    testing: 8,
    roadPosition: 9,
    rules: 10,
    safeDriving: 10,
    alcohol: 3,
    collisions: 3,
    registration: 1,
    driverSafety: 2
  },
  renewal: {
    testing: 3,
    roadPosition: 4,
    rules: 4,
    safeDriving: 3,
    alcohol: 1,
    collisions: 1,
    registration: 1,
    driverSafety: 1
  }
};

const DEFAULT_STATE = {
  preferences: {
    shuffleChoices: true,
    showTimer: true
  },
  attempts: [],
  questionStats: {},
  missedBank: [],
  activeExam: null
};

function createDefaultState() {
  return {
    preferences: { ...DEFAULT_STATE.preferences },
    attempts: [],
    questionStats: {},
    missedBank: [],
    activeExam: null
  };
}

const appRoot = document.querySelector("#app");
const persistentState = loadState();
const uiState = {
  screen: persistentState.activeExam ? "exam" : "home",
  result: null
};

let timerHandle = null;

document.addEventListener("click", onClick);
document.addEventListener("change", onChange);
document.addEventListener("keydown", onKeydown);

render();

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createDefaultState();
    }

    const parsed = JSON.parse(raw);
    return {
      preferences: {
        ...DEFAULT_STATE.preferences,
        ...(parsed.preferences || {})
      },
      attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
      questionStats: parsed.questionStats || {},
      missedBank: Array.isArray(parsed.missedBank) ? parsed.missedBank : [],
      activeExam: parsed.activeExam || null
    };
  } catch (error) {
    return createDefaultState();
  }
}

function saveState() {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(persistentState));
}

function render() {
  if (!appRoot) {
    return;
  }

  if (uiState.screen === "exam" && persistentState.activeExam) {
    appRoot.innerHTML = renderExam();
  } else if (uiState.screen === "results" && uiState.result) {
    appRoot.innerHTML = renderResults();
  } else {
    uiState.screen = "home";
    appRoot.innerHTML = renderHome();
  }

  syncTimer();
}

function renderHome() {
  const metrics = getDashboardMetrics();
  const recentAttempts = persistentState.attempts.slice(0, 6);
  const hasMissedBank = persistentState.missedBank.length > 0;

  return `
    <section class="panel-grid">
      <div class="card">
        <p class="section-label">Exam Modes</p>
        <h2 class="card__title">Choose a realistic California practice session.</h2>
        <p class="card__lede">
          Questions are grounded in the ${escapeHtml(HANDBOOK_META.year)} handbook revision from ${escapeHtml(
            HANDBOOK_META.revised
          )}. Mixed exams use a category blueprint so each run feels balanced instead of random noise.
        </p>

        <div class="mode-grid">
          ${renderModeCard(EXAM_MODES.original, true)}
          ${renderModeCard(EXAM_MODES.renewal, true)}
          ${renderModeCard(EXAM_MODES.missed, hasMissedBank)}
        </div>

        <div class="button-row">
          ${
            persistentState.activeExam
              ? `<button class="button button--accent" data-action="resume-exam">Resume in-progress exam</button>`
              : ""
          }
          ${
            hasMissedBank
              ? `<button class="button button--secondary" data-action="clear-missed">Clear missed-question bank</button>`
              : ""
          }
        </div>
      </div>

      <aside class="card">
        <p class="section-label">At A Glance</p>
        <h2 class="card__title">${QUESTION_BANK.length} handbook-based questions</h2>
        <p class="card__lede">
          This simulator stores progress locally in your browser, remembers what you missed, and keeps the practice tool unofficial on purpose.
        </p>
        <div class="metric-grid">
          <article class="metric-card">
            <p class="metric-label">Attempts</p>
            <div class="metric-value">${metrics.attemptCount}</div>
            <p class="metric-caption">Saved recent attempts</p>
          </article>
          <article class="metric-card">
            <p class="metric-label">Average Score</p>
            <div class="metric-value">${metrics.averageScore}</div>
            <p class="metric-caption">Across saved attempts</p>
          </article>
          <article class="metric-card">
            <p class="metric-label">Missed Bank</p>
            <div class="metric-value">${metrics.missedCount}</div>
            <p class="metric-caption">Questions saved for focused review</p>
          </article>
          <article class="metric-card">
            <p class="metric-label">Best Score</p>
            <div class="metric-value">${metrics.bestScore}</div>
            <p class="metric-caption">Top recent result</p>
          </article>
        </div>
      </aside>
    </section>

    <section class="dashboard-grid" style="margin-top: 18px;">
      <div class="card">
        <p class="section-label">Preferences</p>
        <h2 class="card__title">Tune the experience.</h2>
        <div class="preferences-grid">
          <label class="toggle">
            <input
              type="checkbox"
              data-pref="shuffleChoices"
              ${persistentState.preferences.shuffleChoices ? "checked" : ""}
            >
            <div>
              <p class="toggle__title">Shuffle answer order</p>
              <p class="toggle__copy">Applies to new exams only and helps prevent memorizing position instead of content.</p>
            </div>
          </label>
          <label class="toggle">
            <input
              type="checkbox"
              data-pref="showTimer"
              ${persistentState.preferences.showTimer ? "checked" : ""}
            >
            <div>
              <p class="toggle__title">Show session timer</p>
              <p class="toggle__copy">Keeps a quiet clock on exam sessions so you can practice steady pacing.</p>
            </div>
          </label>
        </div>
        <div class="legend">
          <div class="legend__item">
            <span class="legend__swatch"></span>
            <span>Unanswered</span>
          </div>
          <div class="legend__item">
            <span class="legend__swatch legend__swatch--answered"></span>
            <span>Answered</span>
          </div>
          <div class="legend__item">
            <span class="legend__swatch legend__swatch--flagged"></span>
            <span>Flagged for review</span>
          </div>
        </div>
      </div>

      <div class="card">
        <p class="section-label">Weak Areas</p>
        <h2 class="card__title">What to study next.</h2>
        ${
          metrics.weakSections.length
            ? `<div class="review-list">${metrics.weakSections
                .map(
                  (section) => `
                    <article class="review-card">
                      <p class="review-title">${escapeHtml(section.section)}</p>
                      <p class="review-copy">${section.correct}/${section.seen} correct • ${section.accuracy}% accuracy</p>
                    </article>
                  `
                )
                .join("")}</div>`
            : `<div class="empty-state">No weak-area data yet. Finish one exam and this section will start surfacing patterns.</div>`
        }
      </div>
    </section>

    <section class="card" style="margin-top: 18px;">
      <p class="section-label">Recent Attempts</p>
      <h2 class="card__title">Study history on this device.</h2>
      ${
        recentAttempts.length
          ? `<div class="history-list">${recentAttempts
              .map(
                (attempt) => `
                  <article class="history-card">
                    <div class="history-item">
                      <p class="history-item__title">${escapeHtml(attempt.modeLabel)}</p>
                      <p class="history-copy">${escapeHtml(formatDateTime(attempt.completedAt))}</p>
                      <div class="status-line">
                        <span class="badge ${attempt.passed === false ? "badge--danger" : "badge--success"}">
                          ${escapeHtml(
                            attempt.passed === null
                              ? `${attempt.correctCount}/${attempt.totalQuestions} correct`
                              : attempt.passed
                                ? `Passed ${attempt.correctCount}/${attempt.totalQuestions}`
                                : `Scored ${attempt.correctCount}/${attempt.totalQuestions}`
                          )}
                        </span>
                        <span class="badge">${escapeHtml(formatDuration(attempt.durationMs))}</span>
                      </div>
                    </div>
                  </article>
                `
              )
              .join("")}</div>`
          : `<div class="empty-state">No attempts saved yet. Start with the mixed 46-question exam if you want the closest DMV-style session.</div>`
      }

      <div class="button-row">
        <button class="button button--danger" data-action="clear-progress">Reset all saved progress</button>
      </div>
    </section>
  `;
}

function renderModeCard(mode, enabled) {
  const meta = [
    mode.shortLabel,
    mode.passCount === null ? "Focus review" : `${mode.passCount}/${mode.questionCount} target`
  ];

  return `
    <article class="mode-card ${enabled ? "" : "mode-card--disabled"}">
      <div class="mode-meta">
        ${meta
          .map((item, index) => `<span class="badge ${index === 1 ? "badge--accent" : ""}">${escapeHtml(item)}</span>`)
          .join("")}
      </div>
      <h3 class="mode-title">${escapeHtml(mode.label)}</h3>
      <p class="mode-copy">${escapeHtml(
        enabled
          ? mode.description
          : "This mode unlocks after you miss at least one question in another exam."
      )}</p>
      <button
        class="button ${mode.id === "missed" ? "button--secondary" : ""}"
        data-action="start-exam"
        data-mode="${escapeHtml(mode.id)}"
        ${enabled ? "" : "disabled"}
      >
        ${escapeHtml(enabled ? mode.cta : "No saved misses yet")}
      </button>
    </article>
  `;
}

function renderExam() {
  const exam = persistentState.activeExam;
  if (!exam) {
    return "";
  }

  const progress = getExamProgress(exam);
  const currentQuestion = exam.questions[exam.currentIndex];
  const currentAnswer = exam.answers[currentQuestion.id];
  const answeredPercent = Math.round((progress.answeredCount / exam.questions.length) * 100);

  return `
    <section class="exam-layout">
      <aside class="glass-card exam-sidebar">
        <p class="section-label">In Progress</p>
        <h2 class="card__title">${escapeHtml(exam.modeLabel)}</h2>
        <p class="card__lede">
          ${escapeHtml(EXAM_MODES[exam.modeId].description)}
        </p>

        <div class="status-line" style="margin: 14px 0 16px;">
          <span class="badge">${progress.answeredCount}/${exam.questions.length} answered</span>
          <span class="badge badge--accent">${progress.flaggedCount} flagged</span>
          ${
            exam.passCount === null
              ? `<span class="badge">Focus review</span>`
              : `<span class="badge badge--success">Target ${exam.passCount}/${exam.questions.length}</span>`
          }
        </div>

        <div class="progress" aria-hidden="true">
          <div class="progress__fill" style="width: ${answeredPercent}%;"></div>
        </div>

        <p class="shortcut-note">
          Keyboard: <strong>1-3</strong> answer, <strong>← →</strong> move, <strong>F</strong> flag.
        </p>

        <div class="question-nav-grid" style="margin-top: 18px;">
          ${exam.questions
            .map((question, index) => {
              const answered = exam.answers[question.id] !== undefined;
              const flagged = exam.flaggedIds.includes(question.id);
              const classes = [
                "icon-button",
                "question-nav-button",
                answered ? "question-nav-button--answered" : "",
                flagged ? "question-nav-button--flagged" : "",
                index === exam.currentIndex ? "question-nav-button--current" : ""
              ]
                .filter(Boolean)
                .join(" ");

              return `
                <button
                  class="${classes}"
                  data-action="jump-question"
                  data-index="${index}"
                  aria-label="Go to question ${index + 1}"
                >
                  ${index + 1}
                </button>
              `;
            })
            .join("")}
        </div>

        <div class="button-row">
          <button class="button button--ghost" data-action="go-home">Save and return home</button>
          <button class="button button--danger" data-action="submit-exam">Submit exam</button>
        </div>
      </aside>

      <div class="question-card">
        <div class="exam-toolbar">
          <div>
            <p class="section-label">Question ${exam.currentIndex + 1} of ${exam.questions.length}</p>
            <div class="status-line">
              <span class="badge">${escapeHtml(currentQuestion.section)}</span>
              ${
                currentAnswer !== undefined
                  ? `<span class="badge badge--success">Answered</span>`
                  : `<span class="badge">Open</span>`
              }
            </div>
          </div>
          <div class="status-line">
            ${
              persistentState.preferences.showTimer
                ? `<span class="badge" data-role="timer">${escapeHtml(formatDuration(Date.now() - exam.startedAt))}</span>`
                : ""
            }
            <button class="button button--secondary" data-action="toggle-flag">
              ${exam.flaggedIds.includes(currentQuestion.id) ? "Unflag question" : "Flag question"}
            </button>
          </div>
        </div>

        <div class="question-toolbar">
          <div>
            <h2 class="question-title">${escapeHtml(currentQuestion.prompt)}</h2>
            <p class="question-copy">Pick the best answer. Skip if needed and come back before you submit.</p>
          </div>
        </div>

        <div class="option-list">
          ${currentQuestion.choices
            .map((choice, index) => {
              const selected = currentAnswer === index;
              return `
                <label class="option ${selected ? "option--selected" : ""}">
                  <input
                    type="radio"
                    name="current-answer"
                    value="${index}"
                    data-action="choose-answer"
                    ${selected ? "checked" : ""}
                  >
                  <span>${escapeHtml(choice.text)}</span>
                </label>
              `;
            })
            .join("")}
        </div>

        <div class="question-footer" style="margin-top: 24px;">
          <button
            class="button button--secondary"
            data-action="prev-question"
            ${exam.currentIndex === 0 ? "disabled" : ""}
          >
            Previous
          </button>
          <div class="status-line">
            <span class="badge">${progress.unansweredCount} unanswered</span>
            <span class="badge">${progress.flaggedCount} flagged</span>
          </div>
          <button class="button" data-action="${exam.currentIndex === exam.questions.length - 1 ? "submit-exam" : "next-question"}">
            ${exam.currentIndex === exam.questions.length - 1 ? "Finish and score" : "Next question"}
          </button>
        </div>
      </div>
    </section>
  `;
}

function renderResults() {
  const result = uiState.result;
  if (!result) {
    return "";
  }

  const missedQuestions = result.reviewQuestions.filter((question) => !question.correct);
  const scoreAngle = `${Math.round((result.correctCount / result.totalQuestions) * 360)}deg`;

  return `
    <section class="results-grid">
      <aside class="glass-card results-sidebar" style="--score-angle: ${scoreAngle};">
        <p class="section-label">Results</p>
        <h2 class="results-title">${escapeHtml(result.modeLabel)}</h2>
        <div class="score-ring">
          <div class="score-ring__value">${result.scorePercent}%</div>
        </div>
        <div class="status-line">
          ${
            result.passed === null
              ? `<span class="badge badge--accent">Review complete</span>`
              : result.passed
                ? `<span class="badge badge--success">Passed</span>`
                : `<span class="badge badge--danger">Needs review</span>`
          }
          <span class="badge">${escapeHtml(formatDuration(result.durationMs))}</span>
        </div>
        <p class="card__lede" style="margin-top: 12px;">
          ${result.correctCount}/${result.totalQuestions} correct
          ${
            result.passCount === null
              ? "in this focused review set."
              : `with a practice target of ${result.passCount}/${result.totalQuestions}.`
          }
        </p>

        <div class="button-row">
          <button class="button" data-action="retake-mode" data-mode="${escapeHtml(result.modeId)}">Retake this mode</button>
          <button
            class="button button--secondary"
            data-action="start-exam"
            data-mode="missed"
            ${persistentState.missedBank.length ? "" : "disabled"}
          >
            Missed questions only
          </button>
          <button class="button button--ghost" data-action="go-home">Back to dashboard</button>
        </div>
      </aside>

      <div class="results-main glass-card">
        <div>
          <p class="section-label">Section Breakdown</p>
          <h2 class="results-title">Where the misses came from.</h2>
        </div>

        <div class="section-breakdown">
          ${result.sectionBreakdown
            .map(
              (section) => `
                <article class="section-card">
                  <h3 class="section-card__title">${escapeHtml(section.section)}</h3>
                  <p class="section-card__meta">${section.correct}/${section.total} correct • ${section.accuracy}% accuracy</p>
                </article>
              `
            )
            .join("")}
        </div>

        <div>
          <p class="section-label">Review</p>
          <h2 class="results-title">${missedQuestions.length ? "Questions to revisit." : "Clean run."}</h2>
        </div>

        ${
          missedQuestions.length
            ? `<div class="review-list">${missedQuestions
                .map(
                  (item) => `
                    <article class="review-item">
                      <p class="review-item__prompt">${escapeHtml(item.prompt)}</p>
                      <div class="review-item__body">
                        <p class="review-item__answer"><strong>Your answer:</strong> ${escapeHtml(item.selectedText || "Unanswered")}</p>
                        <p class="review-item__answer"><strong>Correct answer:</strong> ${escapeHtml(item.correctText)}</p>
                        <p class="review-item__explanation"><strong>Why:</strong> ${escapeHtml(item.explanation)}</p>
                        <p class="review-copy">${escapeHtml(item.citation)}</p>
                      </div>
                    </article>
                  `
                )
                .join("")}</div>`
            : `<div class="empty-state">No missed questions this time. If you want another pass, try the 46-question mode again for a fresh mixed draw.</div>`
        }
      </div>
    </section>
  `;
}

function onClick(event) {
  const actionTarget = event.target.closest("[data-action]");
  if (!actionTarget) {
    return;
  }

  const action = actionTarget.dataset.action;
  const mode = actionTarget.dataset.mode;
  const index = actionTarget.dataset.index;

  if (action === "start-exam" && mode) {
    startExam(mode);
    return;
  }

  if (action === "resume-exam") {
    uiState.screen = "exam";
    render();
    return;
  }

  if (action === "go-home") {
    uiState.screen = "home";
    uiState.result = null;
    render();
    return;
  }

  if (action === "jump-question" && index !== undefined) {
    setCurrentQuestion(Number(index));
    return;
  }

  if (action === "prev-question") {
    moveQuestion(-1);
    return;
  }

  if (action === "next-question") {
    moveQuestion(1);
    return;
  }

  if (action === "toggle-flag") {
    toggleFlag();
    return;
  }

  if (action === "submit-exam") {
    submitExam();
    return;
  }

  if (action === "clear-progress") {
    resetAllProgress();
    return;
  }

  if (action === "clear-missed") {
    clearMissedBank();
    return;
  }

  if (action === "retake-mode" && mode) {
    startExam(mode);
  }
}

function onChange(event) {
  const target = event.target;

  if (!(target instanceof HTMLInputElement)) {
    return;
  }

  if (target.dataset.pref) {
    persistentState.preferences[target.dataset.pref] = target.checked;
    saveState();
    render();
    return;
  }

  if (target.dataset.action === "choose-answer" && persistentState.activeExam) {
    chooseAnswer(Number(target.value));
  }
}

function onKeydown(event) {
  if (uiState.screen !== "exam" || !persistentState.activeExam) {
    return;
  }

  if (event.metaKey || event.ctrlKey || event.altKey) {
    return;
  }

  if (event.key >= "1" && event.key <= "3") {
    chooseAnswer(Number(event.key) - 1);
    return;
  }

  if (event.key === "ArrowRight" || event.key === "Enter") {
    event.preventDefault();
    moveQuestion(1);
    return;
  }

  if (event.key === "ArrowLeft") {
    event.preventDefault();
    moveQuestion(-1);
    return;
  }

  if (event.key.toLowerCase() === "f") {
    event.preventDefault();
    toggleFlag();
  }
}

function startExam(modeId) {
  if (!EXAM_MODES[modeId]) {
    return;
  }

  if (persistentState.activeExam) {
    const confirmed = window.confirm(
      "Start a new exam and replace the current in-progress session?"
    );
    if (!confirmed) {
      return;
    }
  }

  const exam = buildExam(modeId);
  if (!exam) {
    window.alert("There are no saved missed questions yet for that review mode.");
    return;
  }

  persistentState.activeExam = exam;
  saveState();

  uiState.screen = "exam";
  uiState.result = null;
  render();
}

function buildExam(modeId) {
  const mode = EXAM_MODES[modeId];
  const shuffleChoicesEnabled = persistentState.preferences.shuffleChoices;
  let selectedQuestions = [];

  if (modeId === "missed") {
    const missedPool = QUESTION_BANK.filter((question) =>
      persistentState.missedBank.includes(question.id)
    );
    if (!missedPool.length) {
      return null;
    }

    selectedQuestions = sample(missedPool, Math.min(missedPool.length, mode.questionCount));
  } else {
    selectedQuestions = pickByBlueprint(BLUEPRINTS[modeId], mode.questionCount);
  }

  return {
    id: `exam-${Date.now()}`,
    modeId,
    modeLabel: mode.label,
    passCount: mode.passCount,
    currentIndex: 0,
    startedAt: Date.now(),
    flaggedIds: [],
    answers: {},
    questions: shuffle(selectedQuestions).map((question) =>
      prepareQuestion(question, shuffleChoicesEnabled)
    )
  };
}

function pickByBlueprint(blueprint, total) {
  const chosen = [];
  const chosenIds = new Set();

  Object.entries(blueprint).forEach(([category, count]) => {
    const pool = shuffle(
      QUESTION_BANK.filter((question) => question.category === category && !chosenIds.has(question.id))
    );

    pool.slice(0, count).forEach((question) => {
      chosen.push(question);
      chosenIds.add(question.id);
    });
  });

  if (chosen.length < total) {
    const remaining = shuffle(QUESTION_BANK.filter((question) => !chosenIds.has(question.id)));
    remaining.slice(0, total - chosen.length).forEach((question) => chosen.push(question));
  }

  return chosen.slice(0, total);
}

function prepareQuestion(question, shuffleChoicesEnabled) {
  const order = [...question.choices.keys()];
  const arranged = shuffleChoicesEnabled ? shuffle(order) : order;
  const choices = arranged.map((originalIndex) => ({
    text: question.choices[originalIndex],
    originalIndex
  }));
  const answerIndex = choices.findIndex((choice) => choice.originalIndex === question.answer);

  return {
    ...question,
    choices,
    answerIndex
  };
}

function chooseAnswer(choiceIndex) {
  const exam = persistentState.activeExam;
  if (!exam) {
    return;
  }

  const question = exam.questions[exam.currentIndex];
  exam.answers[question.id] = choiceIndex;
  saveState();
  render();
}

function moveQuestion(delta) {
  const exam = persistentState.activeExam;
  if (!exam) {
    return;
  }

  exam.currentIndex = clamp(exam.currentIndex + delta, 0, exam.questions.length - 1);
  saveState();
  render();
}

function setCurrentQuestion(index) {
  const exam = persistentState.activeExam;
  if (!exam) {
    return;
  }

  exam.currentIndex = clamp(index, 0, exam.questions.length - 1);
  saveState();
  render();
}

function toggleFlag() {
  const exam = persistentState.activeExam;
  if (!exam) {
    return;
  }

  const questionId = exam.questions[exam.currentIndex].id;
  if (exam.flaggedIds.includes(questionId)) {
    exam.flaggedIds = exam.flaggedIds.filter((id) => id !== questionId);
  } else {
    exam.flaggedIds = [...exam.flaggedIds, questionId];
  }

  saveState();
  render();
}

function submitExam() {
  const exam = persistentState.activeExam;
  if (!exam) {
    return;
  }

  const progress = getExamProgress(exam);
  if (progress.unansweredCount > 0) {
    const confirmed = window.confirm(
      `Submit with ${progress.unansweredCount} unanswered question(s)? They will count as missed.`
    );
    if (!confirmed) {
      return;
    }
  }

  const completedAt = Date.now();
  const reviewQuestions = exam.questions.map((question) => {
    const selectedIndex = exam.answers[question.id];
    const correct = selectedIndex === question.answerIndex;
    const selectedText =
      selectedIndex !== undefined ? question.choices[selectedIndex]?.text || null : null;
    const correctText = question.choices[question.answerIndex].text;

    return {
      id: question.id,
      prompt: question.prompt,
      section: question.section,
      correct,
      selectedText,
      correctText,
      explanation: question.explanation,
      citation: question.citation
    };
  });

  let correctCount = 0;
  const sectionMap = new Map();

  reviewQuestions.forEach((reviewQuestion) => {
    if (reviewQuestion.correct) {
      correctCount += 1;
    }

    const questionMeta = exam.questions.find((item) => item.id === reviewQuestion.id);
    const existingStats = persistentState.questionStats[reviewQuestion.id] || {
      seen: 0,
      correct: 0,
      wrong: 0,
      section: questionMeta.section
    };

    existingStats.seen += 1;
    if (reviewQuestion.correct) {
      existingStats.correct += 1;
    } else {
      existingStats.wrong += 1;
      if (!persistentState.missedBank.includes(reviewQuestion.id)) {
        persistentState.missedBank.push(reviewQuestion.id);
      }
    }

    persistentState.questionStats[reviewQuestion.id] = existingStats;

    const sectionStats = sectionMap.get(reviewQuestion.section) || {
      section: reviewQuestion.section,
      total: 0,
      correct: 0
    };
    sectionStats.total += 1;
    sectionStats.correct += reviewQuestion.correct ? 1 : 0;
    sectionMap.set(reviewQuestion.section, sectionStats);
  });

  const totalQuestions = exam.questions.length;
  const incorrectCount = totalQuestions - correctCount;
  const scorePercent = Math.round((correctCount / totalQuestions) * 100);
  const durationMs = completedAt - exam.startedAt;
  const passed = exam.passCount === null ? null : correctCount >= exam.passCount;
  const sectionBreakdown = [...sectionMap.values()]
    .map((section) => ({
      ...section,
      accuracy: Math.round((section.correct / section.total) * 100)
    }))
    .sort((left, right) => left.accuracy - right.accuracy);

  persistentState.attempts = [
    {
      id: exam.id,
      modeId: exam.modeId,
      modeLabel: exam.modeLabel,
      totalQuestions,
      correctCount,
      incorrectCount,
      passCount: exam.passCount,
      passed,
      scorePercent,
      durationMs,
      completedAt
    },
    ...persistentState.attempts
  ].slice(0, MAX_ATTEMPTS);

  persistentState.activeExam = null;
  saveState();

  uiState.result = {
    id: exam.id,
    modeId: exam.modeId,
    modeLabel: exam.modeLabel,
    totalQuestions,
    correctCount,
    incorrectCount,
    passCount: exam.passCount,
    passed,
    scorePercent,
    durationMs,
    completedAt,
    sectionBreakdown,
    reviewQuestions
  };
  uiState.screen = "results";

  render();
}

function clearMissedBank() {
  const confirmed = window.confirm("Clear the saved missed-question bank for this device?");
  if (!confirmed) {
    return;
  }

  persistentState.missedBank = [];
  saveState();
  render();
}

function resetAllProgress() {
  const confirmed = window.confirm(
    "Reset all saved progress, recent attempts, active exam data, and the missed-question bank?"
  );
  if (!confirmed) {
    return;
  }

  window.localStorage.removeItem(STORAGE_KEY);
  persistentState.preferences = { ...DEFAULT_STATE.preferences };
  persistentState.attempts = [];
  persistentState.questionStats = {};
  persistentState.missedBank = [];
  persistentState.activeExam = null;
  uiState.result = null;
  uiState.screen = "home";
  render();
}

function getExamProgress(exam) {
  const answeredCount = exam.questions.filter((question) => exam.answers[question.id] !== undefined).length;
  const flaggedCount = exam.flaggedIds.length;

  return {
    answeredCount,
    flaggedCount,
    unansweredCount: exam.questions.length - answeredCount
  };
}

function getDashboardMetrics() {
  const attempts = persistentState.attempts;
  const averageScore = attempts.length
    ? `${Math.round(
        attempts.reduce((total, attempt) => total + attempt.scorePercent, 0) / attempts.length
      )}%`
    : "--";
  const bestScore = attempts.length
    ? `${Math.max(...attempts.map((attempt) => attempt.scorePercent))}%`
    : "--";

  const sectionMap = new Map();
  Object.values(persistentState.questionStats).forEach((stats) => {
    const entry = sectionMap.get(stats.section) || {
      section: stats.section,
      seen: 0,
      correct: 0
    };
    entry.seen += stats.seen;
    entry.correct += stats.correct;
    sectionMap.set(stats.section, entry);
  });

  const weakSections = [...sectionMap.values()]
    .filter((section) => section.seen >= 2)
    .map((section) => ({
      ...section,
      accuracy: Math.round((section.correct / section.seen) * 100)
    }))
    .sort((left, right) => left.accuracy - right.accuracy)
    .slice(0, 4);

  return {
    attemptCount: attempts.length,
    averageScore,
    bestScore,
    missedCount: persistentState.missedBank.length,
    weakSections
  };
}

function syncTimer() {
  if (timerHandle) {
    window.clearInterval(timerHandle);
    timerHandle = null;
  }

  if (
    uiState.screen !== "exam" ||
    !persistentState.activeExam ||
    !persistentState.preferences.showTimer
  ) {
    return;
  }

  timerHandle = window.setInterval(() => {
    const timerElement = document.querySelector("[data-role='timer']");
    if (timerElement) {
      timerElement.textContent = formatDuration(Date.now() - persistentState.activeExam.startedAt);
    }
  }, 1000);
}

function formatDateTime(timestamp) {
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(timestamp);
}

function formatDuration(milliseconds) {
  const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours > 0) {
    return `${hours}:${String(remainingMinutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function shuffle(items) {
  const copy = [...items];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }

  return copy;
}

function sample(items, count) {
  return shuffle(items).slice(0, count);
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
