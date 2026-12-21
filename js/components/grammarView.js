import { GRAMMAR_STAGES, GRAMMAR_LESSONS } from '../data/grammar.js';
import { speakJapanese } from '../utils/speech.js';
import { toggleCompletedGrammar, recordActivity } from '../utils/storage.js';

let activeStageFilter = 'all'; // 'all' | 1 | 2 | 3 | 4
let activeLessonId = null;     // null = list view, string = lesson detail view
let checkState = {};           // { [lessonId]: chosenIndex }

export function openGrammarLesson(lessonId) {
  activeLessonId = lessonId;
}

function formatBold(text) {
  return text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

export function renderGrammarView(container, app) {
  if (activeLessonId) {
    const lesson = GRAMMAR_LESSONS.find((l) => l.id === activeLessonId);
    if (lesson) {
      renderLessonDetail(container, app, lesson);
      return;
    }
    activeLessonId = null;
  }

  const completed = app.state.completedGrammar || [];
  const total = GRAMMAR_LESSONS.length;
  const pct = Math.round((completed.length / total) * 100);
  const nextLesson =
    GRAMMAR_LESSONS.find((l) => !completed.includes(l.id)) || GRAMMAR_LESSONS[0];

  const stagesToShow =
    activeStageFilter === 'all'
      ? GRAMMAR_STAGES
      : GRAMMAR_STAGES.filter((s) => s.id === Number(activeStageFilter));

  container.innerHTML = `
    <div class="page-header">
      <h2>日文文法課堂（由淺入深）</h2>
      <p>每日花 3 分鐘吸收 1 課，由零基礎骨架一路學到日本旅行實用句型！</p>
    </div>

    <div class="card" style="margin-bottom:16px">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
        <div style="flex:1;min-width:200px">
          <div style="font-size:13px;color:var(--text-muted);font-weight:600">文法總進度</div>
          <div style="font-size:22px;font-weight:800;color:var(--primary);margin-top:2px">
            已吸收 ${completed.length} / ${total} 課（${pct}%）
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
        </div>
        <button class="btn btn-primary" id="continueNextLessonBtn">
          📖 ${completed.length === total ? '重溫第 1 課' : `開始第 ${nextLesson.day} 課 →`}
        </button>
      </div>
    </div>

    <div class="pill-list" style="margin-bottom:16px">
      <button class="pill-btn ${activeStageFilter === 'all' ? 'active' : ''}" data-gstage="all">全部階段</button>
      ${GRAMMAR_STAGES.map(
        (s) => `
        <button class="pill-btn ${String(activeStageFilter) === String(s.id) ? 'active' : ''}" data-gstage="${s.id}">
          階段 ${s.id} · ${s.badge}
        </button>
      `
      ).join('')}
    </div>

    ${stagesToShow
      .map((stage) => {
        const lessons = GRAMMAR_LESSONS.filter((l) => l.stage === stage.id);
        const stageDone = lessons.filter((l) => completed.includes(l.id)).length;
        return `
          <section class="card">
            <div class="grammar-stage-header">
              <div>
                <h3 style="margin:0;font-size:18px">${stage.title}</h3>
                <div style="font-size:13px;color:var(--text-muted);margin-top:2px">${stage.subtitle}</div>
              </div>
              <span class="stage-pill">${stageDone} / ${lessons.length} 課</span>
            </div>

            <div class="grammar-lesson-list">
              ${lessons
                .map((l) => {
                  const isDone = completed.includes(l.id);
                  const isNext = l.id === nextLesson.id && !isDone;
                  return `
                    <button class="grammar-lesson-row ${isDone ? 'done' : ''} ${isNext ? 'next-up' : ''}" data-lesson-id="${l.id}">
                      <div class="lesson-day-badge ${isDone ? 'done' : ''}">
                        ${isDone ? '✓' : `第${l.day}課`}
                      </div>
                      <div style="flex:1;min-width:0;text-align:left">
                        <div class="lesson-row-title">
                          <span class="jp">${l.title}</span>
                          ${isNext ? '<span class="next-tag">今日推薦</span>' : ''}
                        </div>
                        <div class="lesson-row-sub">${l.summary}</div>
                      </div>
                      <span style="color:var(--text-muted);font-size:18px">›</span>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </section>
        `;
      })
      .join('')}
  `;

  container.querySelector('#continueNextLessonBtn').addEventListener('click', () => {
    activeLessonId = nextLesson.id;
    renderGrammarView(container, app);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  container.querySelectorAll('[data-gstage]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeStageFilter = btn.dataset.gstage;
      renderGrammarView(container, app);
    });
  });

  container.querySelectorAll('[data-lesson-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeLessonId = btn.dataset.lessonId;
      renderGrammarView(container, app);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

function renderLessonDetail(container, app, lesson) {
  const completed = app.state.completedGrammar || [];
  const isDone = completed.includes(lesson.id);
  const stage = GRAMMAR_STAGES.find((s) => s.id === lesson.stage);
  const currentIdx = GRAMMAR_LESSONS.findIndex((l) => l.id === lesson.id);
  const prevLesson = currentIdx > 0 ? GRAMMAR_LESSONS[currentIdx - 1] : null;
  const nextLesson = currentIdx < GRAMMAR_LESSONS.length - 1 ? GRAMMAR_LESSONS[currentIdx + 1] : null;
  const chosenOpt = checkState[lesson.id];

  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;gap:8px;flex-wrap:wrap">
      <button class="btn btn-secondary btn-sm" id="backGrammarListBtn">← 返回課程目錄</button>
      <span class="stage-pill">${stage ? stage.title : ''} · 第 ${lesson.day} 課</span>
    </div>

    <div class="card">
      <h2 class="jp" style="margin:0 0 8px;font-size:24px">${lesson.title}</h2>
      <p style="margin:0 0 16px;color:var(--text-muted);font-size:15px">${lesson.summary}</p>

      <div class="grammar-formula-box">
        <div class="info-box-title" style="color:var(--primary)">📐 句型公式</div>
        <div class="jp grammar-formula-text">${lesson.formula}</div>
      </div>

      <div style="margin-top:16px">
        <div class="info-box-title">📝 重點講解</div>
        <ul class="grammar-points">
          ${lesson.points.map((pt) => `<li>${formatBold(pt)}</li>`).join('')}
        </ul>
      </div>

      ${
        lesson.tip
          ? `<div class="grammar-tip-box">💡 <strong>新手小貼士：</strong>${formatBold(lesson.tip)}</div>`
          : ''
      }
    </div>

    <div class="card">
      <h3 style="margin:0 0 12px;font-size:17px">🗣️ 實用旅行例句（點擊聽發音）</h3>
      <div class="phrase-list">
        ${lesson.examples
          .map(
            (ex, idx) => `
          <div class="grammar-example-item">
            <div style="flex:1">
              <div class="jp" style="font-size:20px;font-weight:700;color:var(--primary)">${ex.jp}</div>
              <div class="jp" style="font-size:13px;color:var(--text-muted);margin-top:2px">${ex.kana}</div>
              <div style="font-size:12px;color:var(--accent);font-weight:600;margin-top:2px">${ex.romaji}</div>
              <div style="font-size:14px;font-weight:600;margin-top:4px">${ex.yue}</div>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;align-items:center">
              <button class="btn btn-primary btn-sm" data-ex-play="${idx}">🔊</button>
              <button class="btn btn-secondary btn-sm" data-ex-slow="${idx}" title="慢速朗讀">🐢</button>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    </div>

    <div class="card">
      <h3 style="margin:0 0 8px;font-size:17px">🎯 即學即測（檢查有冇吸收到）</h3>
      <p style="margin:0 0 14px;font-size:15px;font-weight:600">${lesson.check.question}</p>
      <div class="quiz-options" style="margin-top:0">
        ${lesson.check.options
          .map((opt, idx) => {
            let cls = '';
            if (chosenOpt !== undefined) {
              if (idx === lesson.check.answer) cls = 'correct';
              else if (idx === chosenOpt) cls = 'wrong';
            }
            return `
              <button class="quiz-opt-btn jp ${cls}" style="font-size:16px;padding:14px 12px" data-check-opt="${idx}" ${
                chosenOpt !== undefined ? 'disabled' : ''
              }>
                ${opt}
              </button>
            `;
          })
          .join('')}
      </div>
      ${
        chosenOpt !== undefined
          ? `
        <div class="info-box" style="margin-top:14px;margin-bottom:0;border-left:4px solid ${
          chosenOpt === lesson.check.answer ? 'var(--success)' : 'var(--danger)'
        }">
          <div style="font-weight:700;color:${
            chosenOpt === lesson.check.answer ? 'var(--success)' : 'var(--danger)'
          };margin-bottom:4px">
            ${chosenOpt === lesson.check.answer ? '✓ 答啱咗！吸收得好快！' : '✗ 差少少，再睇睇重點：'}
          </div>
          <div>${lesson.check.explain}</div>
        </div>
      `
          : ''
      }
    </div>

    <div class="card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
      <button class="btn ${isDone ? 'btn-success' : 'btn-primary'}" id="toggleGrammarDoneBtn" style="flex:1;min-width:180px">
        ${isDone ? '✓ 已標記今日吸收完成' : '✅ 標記呢課已吸收'}
      </button>
      <div style="display:flex;gap:8px">
        ${prevLesson ? `<button class="btn btn-secondary" id="prevGrammarBtn">← 第 ${prevLesson.day} 課</button>` : ''}
        ${nextLesson ? `<button class="btn btn-outline" id="nextGrammarBtn">第 ${nextLesson.day} 課 →</button>` : ''}
      </div>
    </div>
  `;

  container.querySelector('#backGrammarListBtn').addEventListener('click', () => {
    activeLessonId = null;
    renderGrammarView(container, app);
  });

  container.querySelectorAll('[data-ex-play]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ex = lesson.examples[Number(btn.dataset.exPlay)];
      if (ex) {
        speakJapanese(ex.jp, { slow: false });
        recordActivity(app.state, 1);
      }
    });
  });

  container.querySelectorAll('[data-ex-slow]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ex = lesson.examples[Number(btn.dataset.exSlow)];
      if (ex) {
        speakJapanese(ex.jp, { slow: true });
        recordActivity(app.state, 1);
      }
    });
  });

  container.querySelectorAll('[data-check-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.checkOpt);
      checkState[lesson.id] = idx;
      recordActivity(app.state, 1);
      renderLessonDetail(container, app, lesson);
    });
  });

  container.querySelector('#toggleGrammarDoneBtn').addEventListener('click', () => {
    const added = toggleCompletedGrammar(app.state, lesson.id);
    app.showToast(added ? `太好喇！第 ${lesson.day} 課已標記為吸收完成 🎉` : '已取消完成標記');
    renderLessonDetail(container, app, lesson);
  });

  container.querySelector('#prevGrammarBtn')?.addEventListener('click', () => {
    activeLessonId = prevLesson.id;
    renderGrammarView(container, app);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  container.querySelector('#nextGrammarBtn')?.addEventListener('click', () => {
    activeLessonId = nextLesson.id;
    renderGrammarView(container, app);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
