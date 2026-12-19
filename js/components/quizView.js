import { SEION_ROWS, DAKUON_ROWS, ALL_KANA } from '../data/kana.js';
import { speakJapanese } from '../utils/speech.js';
import { recordQuizResult } from '../utils/storage.js';

let selectedRowIds = ['a', 'ka'];
let quizMode = 'kana-to-romaji'; // 'kana-to-romaji' | 'audio-to-kana' | 'hira-to-kata'
let quizScript = 'h';            // 'h' | 'k' | 'mix'
let activeSession = null;

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getPoolFromRows(rowIds) {
  const allRows = [...SEION_ROWS, ...DAKUON_ROWS];
  return allRows
    .filter((r) => rowIds.includes(r.id))
    .flatMap((r) => r.items.filter(Boolean));
}

export function renderQuizView(container, app) {
  if (activeSession) {
    renderActiveQuiz(container, app);
    return;
  }

  const mistakeIds = Object.keys(app.state.mistakes || {});
  const allRows = [...SEION_ROWS, ...DAKUON_ROWS];

  container.innerHTML = `
    <div class="page-header">
      <h2>分段小測驗</h2>
      <p>逐行慢慢練，唔使一次過背晒 46 個！系統會自動記低錯題幫你重點溫習。</p>
    </div>

    <div class="card">
      <h3 style="margin:0 0 10px;font-size:16px">1. 揀測驗模式</h3>
      <div class="pill-list" style="margin-bottom:18px">
        <button class="pill-btn ${quizMode === 'kana-to-romaji' ? 'active' : ''}" data-mode="kana-to-romaji">🔤 睇假名揀讀音</button>
        <button class="pill-btn ${quizMode === 'audio-to-kana' ? 'active' : ''}" data-mode="audio-to-kana">🔊 聽發音揀假名</button>
        <button class="pill-btn ${quizMode === 'hira-to-kata' ? 'active' : ''}" data-mode="hira-to-kata">🔄 平・片假名配對</button>
      </div>

      ${
        quizMode !== 'hira-to-kata'
          ? `
        <h3 style="margin:0 0 10px;font-size:16px">2. 揀字體</h3>
        <div class="pill-list" style="margin-bottom:18px">
          <button class="pill-btn ${quizScript === 'h' ? 'active' : ''}" data-qscript="h">平假名 (あいう)</button>
          <button class="pill-btn ${quizScript === 'k' ? 'active' : ''}" data-qscript="k">片假名 (アイウ)</button>
          <button class="pill-btn ${quizScript === 'mix' ? 'active' : ''}" data-qscript="mix">混合挑戰</button>
        </div>
      `
          : ''
      }

      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
        <h3 style="margin:0;font-size:16px">${quizMode !== 'hira-to-kata' ? '3.' : '2.'} 揀練習行數</h3>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button class="btn btn-secondary btn-sm" id="selectBasicRows">入門（あ・か行）</button>
          <button class="btn btn-secondary btn-sm" id="selectAllSeion">全選清音</button>
          <button class="btn btn-secondary btn-sm" id="clearRows">清空</button>
        </div>
      </div>

      <div class="pill-list" style="margin-bottom:20px">
        ${allRows
          .map(
            (r) => `
          <button class="pill-btn ${selectedRowIds.includes(r.id) ? 'active' : ''}" data-row-id="${r.id}">
            ${r.label}
          </button>
        `
          )
          .join('')}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">
        <button class="btn btn-primary" id="startQuizBtn" style="min-width:160px">🎯 開始 10 題測驗</button>
        ${
          mistakeIds.length > 0
            ? `<button class="btn btn-accent" id="startMistakeQuizBtn">🔥 重溫錯題（${mistakeIds.length} 個）</button>`
            : ''
        }
      </div>
    </div>
  `;

  container.querySelectorAll('[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      quizMode = btn.dataset.mode;
      renderQuizView(container, app);
    });
  });

  container.querySelectorAll('[data-qscript]').forEach((btn) => {
    btn.addEventListener('click', () => {
      quizScript = btn.dataset.qscript;
      renderQuizView(container, app);
    });
  });

  container.querySelectorAll('[data-row-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.rowId;
      if (selectedRowIds.includes(id)) {
        selectedRowIds = selectedRowIds.filter((x) => x !== id);
      } else {
        selectedRowIds = [...selectedRowIds, id];
      }
      renderQuizView(container, app);
    });
  });

  container.querySelector('#selectBasicRows').addEventListener('click', () => {
    selectedRowIds = ['a', 'ka'];
    renderQuizView(container, app);
  });

  container.querySelector('#selectAllSeion').addEventListener('click', () => {
    selectedRowIds = SEION_ROWS.map((r) => r.id);
    renderQuizView(container, app);
  });

  container.querySelector('#clearRows').addEventListener('click', () => {
    selectedRowIds = [];
    renderQuizView(container, app);
  });

  container.querySelector('#startQuizBtn').addEventListener('click', () => {
    const pool = getPoolFromRows(selectedRowIds);
    if (pool.length < 4) {
      app.showToast('請至少揀夠 4 個假名（例如揀 1–2 行）先開始！');
      return;
    }
    startSession(pool, app, container);
  });

  const mistakeBtn = container.querySelector('#startMistakeQuizBtn');
  if (mistakeBtn) {
    mistakeBtn.addEventListener('click', () => {
      const mistakePool = ALL_KANA.filter((k) => mistakeIds.includes(k.id));
      const fullDistractors = getPoolFromRows(SEION_ROWS.map((r) => r.id));
      startSession(mistakePool, app, container, fullDistractors);
    });
  }
}

function startSession(pool, app, container, distractorPool = null) {
  const distractors = distractorPool && distractorPool.length >= 4 ? distractorPool : pool;
  const total = Math.min(10, Math.max(pool.length, 5));
  const questions = [];

  for (let i = 0; i < total; i++) {
    const target = pool[i % pool.length];
    const others = shuffle(distractors.filter((x) => x.id !== target.id)).slice(0, 3);
    const options = shuffle([target, ...others]);
    const useKata = quizScript === 'k' || (quizScript === 'mix' && Math.random() > 0.5);
    questions.push({ target, options, useKata });
  }

  activeSession = {
    questions: shuffle(questions),
    index: 0,
    score: 0,
    answered: false,
    wrongItems: []
  };

  renderActiveQuiz(container, app);
}

function renderActiveQuiz(container, app) {
  const session = activeSession;
  if (session.index >= session.questions.length) {
    renderQuizSummary(container, app);
    return;
  }

  const q = session.questions[session.index];
  const progressPct = Math.round((session.index / session.questions.length) * 100);

  let promptHtml = '';
  if (quizMode === 'audio-to-kana') {
    promptHtml = `
      <div style="color:var(--text-muted);font-size:14px">細心聽發音，揀出正確假名</div>
      <div style="margin:22px 0">
        <button class="btn btn-primary" id="quizReplayBtn" style="font-size:20px;padding:16px 28px;border-radius:999px">
          🔊 播放發音
        </button>
      </div>
    `;
  } else if (quizMode === 'hira-to-kata') {
    promptHtml = `
      <div style="color:var(--text-muted);font-size:14px">揀出對應嘅片假名</div>
      <div class="quiz-char">${q.target.h}</div>
    `;
  } else {
    const displayChar = q.useKata ? q.target.k : q.target.h;
    promptHtml = `
      <div style="color:var(--text-muted);font-size:14px">呢個假名點讀？</div>
      <div class="quiz-char">${displayChar}</div>
    `;
  }

  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
      <button class="btn btn-secondary btn-sm" id="quitQuizBtn">← 返回設定</button>
      <div style="font-size:14px;font-weight:700;color:var(--text-muted)">
        第 ${session.index + 1} / ${session.questions.length} 題 · 答對 ${session.score} 題
      </div>
    </div>

    <div class="progress-bar" style="margin-bottom:18px">
      <div class="progress-fill" style="width:${progressPct}%"></div>
    </div>

    <div class="card">
      <div class="quiz-prompt">
        ${promptHtml}
        <div class="quiz-options">
          ${q.options
            .map((opt) => {
              let label = opt.r;
              if (quizMode === 'audio-to-kana') {
                label = q.useKata ? opt.k : opt.h;
              } else if (quizMode === 'hira-to-kata') {
                label = opt.k;
              }
              return `
                <button class="quiz-opt-btn ${quizMode !== 'kana-to-romaji' ? 'jp' : ''}" data-opt-id="${opt.id}">
                  ${label}
                </button>
              `;
            })
            .join('')}
        </div>
        <div id="quizFeedback" style="margin-top:18px;min-height:48px"></div>
      </div>
    </div>
  `;

  if (quizMode === 'audio-to-kana') {
    speakJapanese(q.target.h, { slow: app.state.slowSpeech });
    container.querySelector('#quizReplayBtn').addEventListener('click', () => {
      speakJapanese(q.target.h, { slow: app.state.slowSpeech });
    });
  }

  container.querySelector('#quitQuizBtn').addEventListener('click', () => {
    activeSession = null;
    renderQuizView(container, app);
  });

  container.querySelectorAll('[data-opt-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (session.answered) return;
      session.answered = true;
      const chosenId = btn.dataset.optId;
      const isCorrect = chosenId === q.target.id;

      recordQuizResult(app.state, q.target.id, isCorrect);
      speakJapanese(q.target.h, { slow: app.state.slowSpeech });

      container.querySelectorAll('[data-opt-id]').forEach((b) => {
        b.disabled = true;
        if (b.dataset.optId === q.target.id) b.classList.add('correct');
        else if (b.dataset.optId === chosenId && !isCorrect) b.classList.add('wrong');
      });

      if (isCorrect) {
        session.score += 1;
      } else {
        session.wrongItems.push(q.target);
      }

      const fb = container.querySelector('#quizFeedback');
      fb.innerHTML = `
        <div style="font-size:15px;font-weight:700;color:${isCorrect ? 'var(--success)' : 'var(--danger)'};margin-bottom:10px">
          ${isCorrect ? '✓ 答啱咗！' : `✗ 正確答案係 ${q.target.h} / ${q.target.k} (${q.target.r})`}
          <span style="font-weight:400;color:var(--text-muted);display:block;font-size:13px;margin-top:4px">
            旅行單字：${q.target.word.jp}（${q.target.word.meaning}）
          </span>
        </div>
        <button class="btn btn-primary" id="nextQuestionBtn">
          ${session.index + 1 >= session.questions.length ? '睇成績總結 →' : '下一題 →'}
        </button>
      `;

      fb.querySelector('#nextQuestionBtn').addEventListener('click', () => {
        session.index += 1;
        session.answered = false;
        renderActiveQuiz(container, app);
      });
    });
  });
}

function renderQuizSummary(container, app) {
  const session = activeSession;
  const pct = Math.round((session.score / session.questions.length) * 100);
  const uniqueWrong = [...new Map(session.wrongItems.map((i) => [i.id, i])).values()];

  container.innerHTML = `
    <div class="card" style="text-align:center;padding:30px 20px">
      <div style="font-size:48px;margin-bottom:8px">${pct >= 80 ? '🎉' : pct >= 50 ? '👏' : '💪'}</div>
      <h2 style="margin:0 0 6px">測驗完成！</h2>
      <div style="font-size:34px;font-weight:800;color:var(--primary);margin:10px 0">
        ${session.score} / ${session.questions.length}（${pct}%）
      </div>
      <p style="color:var(--text-muted);margin:0 0 20px">
        ${pct === 100 ? '全中！呢幾行已經好穩陣，可以挑戰下一行喇！' : '已經自動記低常錯假名，隨時可以重溫。'}
      </p>

      ${
        uniqueWrong.length > 0
          ? `
        <div class="info-box" style="text-align:left;max-width:420px;margin:0 auto 20px">
          <div class="info-box-title">今次答錯嘅假名（點擊可聽發音）</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">
            ${uniqueWrong
              .map(
                (w) => `
              <button class="btn btn-outline btn-sm jp" data-speak="${w.h}">
                ${w.h} / ${w.k} (${w.r}) 🔊
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      `
          : ''
      }

      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
        <button class="btn btn-primary" id="retryQuizBtn">🔄 再測一次</button>
        <button class="btn btn-secondary" id="backQuizSetupBtn">返回設定</button>
      </div>
    </div>
  `;

  container.querySelectorAll('[data-speak]').forEach((btn) => {
    btn.addEventListener('click', () => {
      speakJapanese(btn.dataset.speak, { slow: app.state.slowSpeech });
    });
  });

  container.querySelector('#retryQuizBtn').addEventListener('click', () => {
    const pool = getPoolFromRows(selectedRowIds);
    startSession(pool.length >= 4 ? pool : session.questions.map((q) => q.target), app, container);
  });

  container.querySelector('#backQuizSetupBtn').addEventListener('click', () => {
    activeSession = null;
    renderQuizView(container, app);
  });
}
