import { SEION_ROWS, DAKUON_ROWS, YOON_ROWS } from '../data/kana.js';
import { speakJapanese } from '../utils/speech.js';
import { toggleLearnedKana, recordActivity } from '../utils/storage.js';

let currentTab = 'seion';     // 'seion' | 'dakuon' | 'yoon'
let currentScript = 'h';      // 'h' | 'k' | 'both'

export function renderKanaView(container, app) {
  const rows =
    currentTab === 'seion'
      ? SEION_ROWS
      : currentTab === 'dakuon'
      ? DAKUON_ROWS
      : YOON_ROWS;

  const isYoon = currentTab === 'yoon';

  container.innerHTML = `
    <div class="page-header">
      <h2>五十音互動學習</h2>
      <p>點擊任何假名即可聽發音、睇聯想口訣、練手寫同記旅行單字</p>
    </div>

    <div class="toolbar">
      <div class="segmented" role="tablist">
        <button class="seg-btn ${currentTab === 'seion' ? 'active' : ''}" data-tab="seion">清音 (46)</button>
        <button class="seg-btn ${currentTab === 'dakuon' ? 'active' : ''}" data-tab="dakuon">濁音・半濁音</button>
        <button class="seg-btn ${currentTab === 'yoon' ? 'active' : ''}" data-tab="yoon">拗音</button>
      </div>

      <div class="segmented" role="tablist">
        <button class="seg-btn ${currentScript === 'h' ? 'active' : ''}" data-script="h">平假名</button>
        <button class="seg-btn ${currentScript === 'k' ? 'active' : ''}" data-script="k">片假名</button>
        <button class="seg-btn ${currentScript === 'both' ? 'active' : ''}" data-script="both">對照</button>
      </div>
    </div>

    <div class="card">
      <div id="kanaGrid">
        ${rows
          .map(
            (row) => `
          <div class="kana-section-row ${isYoon ? 'yoon' : ''}">
            <div class="row-label">${row.label}</div>
            ${row.items
              .map((item) => {
                if (!item) {
                  return `<div class="kana-cell empty" aria-hidden="true"></div>`;
                }
                const learned = app.state.learnedKana.includes(item.id);
                const mainChar = currentScript === 'k' ? item.k : item.h;
                const altChar = currentScript === 'both' ? (currentScript === 'k' ? item.h : item.k) : '';
                return `
                  <button class="kana-cell ${learned ? 'learned' : ''}" data-kana-id="${item.id}" aria-label="${item.h} ${item.r}">
                    ${learned ? '<span class="learned-badge" title="已掌握">✓</span>' : ''}
                    <span class="kana-main">${mainChar}</span>
                    ${altChar ? `<span class="kana-alt">${altChar}</span>` : ''}
                    <span class="kana-romaji">${item.r}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  `;

  container.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentTab = btn.dataset.tab;
      renderKanaView(container, app);
    });
  });

  container.querySelectorAll('[data-script]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentScript = btn.dataset.script;
      renderKanaView(container, app);
    });
  });

  const flatItems = rows.flatMap((r) => r.items.filter(Boolean));
  container.querySelectorAll('[data-kana-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = flatItems.find((k) => k.id === btn.dataset.kanaId);
      if (item) {
        speakJapanese(item.h, { slow: app.state.slowSpeech });
        openKanaModal(item, app, () => renderKanaView(container, app));
      }
    });
  });
}

export function openKanaModal(item, app, onChange) {
  let activeScript = currentScript === 'k' ? 'k' : 'h';
  let showGuide = true;
  let strokes = [];
  let currentStroke = [];
  let isDrawing = false;

  const renderModal = () => {
    const isLearned = app.state.learnedKana.includes(item.id);
    const charNow = activeScript === 'h' ? item.h : item.k;
    const charOther = activeScript === 'h' ? item.k : item.h;
    const mnemonic = activeScript === 'h' ? item.mnemonicH : item.mnemonicK;
    const strokeTip = activeScript === 'h' ? item.strokesH : item.strokesK;

    app.openModal(`
      <div class="modal-header">
        <div class="segmented">
          <button class="seg-btn ${activeScript === 'h' ? 'active' : ''}" id="modalScriptH">平假名 ${item.h}</button>
          <button class="seg-btn ${activeScript === 'k' ? 'active' : ''}" id="modalScriptK">片假名 ${item.k}</button>
        </div>
        <button class="close-btn" id="closeModalBtn" aria-label="關閉">✕</button>
      </div>

      <div class="kana-hero">
        <div class="kana-hero-chars">
          <span class="kana-hero-big">${charNow}</span>
          <span class="kana-hero-pair">${charOther}</span>
        </div>
        <div style="text-align:right">
          <div class="kana-hero-romaji">${item.r}</div>
          <div style="display:flex;gap:6px;margin-top:8px;justify-content:flex-end">
            <button class="btn btn-primary btn-sm" id="playNormalBtn">🔊 發音</button>
            <button class="btn btn-secondary btn-sm" id="playSlowBtn">🐢 慢速</button>
          </div>
        </div>
      </div>

      <div class="info-box">
        <div class="info-box-title">💡 聯想記憶法</div>
        <div>${mnemonic}</div>
        <div style="margin-top:6px;font-size:13px;color:var(--text-muted)">✏️ 筆順提示：${strokeTip}</div>
      </div>

      <div class="travel-word-box">
        <div>
          <div class="info-box-title" style="color:var(--accent)">✈️ 旅行常見單字</div>
          <div class="jp" style="font-size:20px;font-weight:700">${item.word.jp}</div>
          <div style="font-size:13px;color:var(--text-muted)">${item.word.romaji} · ${item.word.meaning}</div>
        </div>
        <button class="btn btn-accent btn-sm" id="playWordBtn">🔊 聽單字</button>
      </div>

      <div class="info-box" style="text-align:center">
        <div class="info-box-title">✍️ 手寫臨摹練習板（支援滑鼠 / 手指）</div>
        <div class="canvas-wrapper canvas-crosshair">
          <div class="canvas-guide ${showGuide ? '' : 'hidden'}" id="canvasGuide">${charNow}</div>
          <canvas id="writingCanvas" width="240" height="240"></canvas>
        </div>
        <div class="canvas-controls">
          <button class="btn btn-secondary btn-sm" id="toggleGuideBtn">${showGuide ? '👁️ 隱藏底字' : '👁️ 顯示底字'}</button>
          <button class="btn btn-secondary btn-sm" id="undoStrokeBtn">↩️ 復原一筆</button>
          <button class="btn btn-secondary btn-sm" id="clearCanvasBtn">🗑️ 清除重寫</button>
        </div>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;gap:10px">
        <button class="btn ${isLearned ? 'btn-success' : 'btn-outline'}" id="toggleLearnedBtn" style="flex:1">
          ${isLearned ? '✓ 已掌握呢個假名' : '標記為已掌握'}
        </button>
        <button class="btn btn-secondary" id="doneModalBtn">完成</button>
      </div>
    `);

    const modalEl = document.getElementById('modalContent');
    modalEl.querySelector('#closeModalBtn').addEventListener('click', () => app.closeModal());
    modalEl.querySelector('#doneModalBtn').addEventListener('click', () => app.closeModal());

    modalEl.querySelector('#modalScriptH').addEventListener('click', () => {
      activeScript = 'h';
      strokes = [];
      renderModal();
    });
    modalEl.querySelector('#modalScriptK').addEventListener('click', () => {
      activeScript = 'k';
      strokes = [];
      renderModal();
    });

    modalEl.querySelector('#playNormalBtn').addEventListener('click', () => {
      speakJapanese(item.h, { slow: false });
    });
    modalEl.querySelector('#playSlowBtn').addEventListener('click', () => {
      speakJapanese(item.h, { slow: true });
    });
    modalEl.querySelector('#playWordBtn').addEventListener('click', () => {
      speakJapanese(item.word.jp, { slow: app.state.slowSpeech });
    });

    modalEl.querySelector('#toggleLearnedBtn').addEventListener('click', () => {
      const added = toggleLearnedKana(app.state, item.id);
      app.showToast(added ? `已標記「${item.h}」為已掌握！` : `已取消標記「${item.h}」`);
      if (onChange) onChange();
      renderModal();
    });

    // Setup handwriting canvas
    const canvas = modalEl.querySelector('#writingCanvas');
    const ctx = canvas.getContext('2d');
    const guideEl = modalEl.querySelector('#canvasGuide');

    const redraw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      ctx.strokeStyle = isDark ? '#F1F5F9' : '#1F2937';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (const stroke of strokes) {
        if (stroke.length < 2) continue;
        ctx.beginPath();
        ctx.moveTo(stroke[0].x, stroke[0].y);
        for (let i = 1; i < stroke.length; i++) {
          ctx.lineTo(stroke[i].x, stroke[i].y);
        }
        ctx.stroke();
      }
    };

    const getPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * canvas.width,
        y: ((e.clientY - rect.top) / rect.height) * canvas.height
      };
    };

    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      isDrawing = true;
      currentStroke = [getPos(e)];
      strokes.push(currentStroke);
      redraw();
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!isDrawing) return;
      e.preventDefault();
      currentStroke.push(getPos(e));
      redraw();
    });

    const endDraw = () => {
      if (isDrawing) {
        isDrawing = false;
        recordActivity(app.state, 1);
      }
    };
    canvas.addEventListener('pointerup', endDraw);
    canvas.addEventListener('pointercancel', endDraw);

    modalEl.querySelector('#toggleGuideBtn').addEventListener('click', () => {
      showGuide = !showGuide;
      guideEl.classList.toggle('hidden', !showGuide);
      modalEl.querySelector('#toggleGuideBtn').textContent = showGuide ? '👁️ 隱藏底字' : '👁️ 顯示底字';
    });

    modalEl.querySelector('#undoStrokeBtn').addEventListener('click', () => {
      strokes.pop();
      redraw();
    });

    modalEl.querySelector('#clearCanvasBtn').addEventListener('click', () => {
      strokes = [];
      redraw();
    });

    redraw();
  };

  renderModal();
}
