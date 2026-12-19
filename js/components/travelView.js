import { TRAVEL_CATEGORIES, TRAVEL_PHRASES, KATAKANA_SIGNS } from '../data/travel.js';
import { speakJapanese } from '../utils/speech.js';
import { toggleFavoritePhrase, recordActivity } from '../utils/storage.js';

let activeTab = 'phrases'; // 'phrases' | 'signs'
let activeCategory = 'all';
let searchQuery = '';
let revealedSigns = new Set();

export function setTravelTab(tab) {
  activeTab = tab;
}

export function renderTravelView(container, app) {
  container.innerHTML = `
    <div class="page-header">
      <h2>日本旅行實戰手冊</h2>
      <p>邊學假名邊熟習日本旅行必用句子同街頭招牌，仲可以一鍵放大俾店員睇！</p>
    </div>

    <div class="toolbar">
      <div class="segmented" role="tablist">
        <button class="seg-btn ${activeTab === 'phrases' ? 'active' : ''}" data-trtab="phrases">🗣️ 旅行情景句</button>
        <button class="seg-btn ${activeTab === 'signs' ? 'active' : ''}" data-trtab="signs">🪧 招牌・餐牌片假名特訓</button>
      </div>
    </div>

    <div id="travelSubView"></div>
  `;

  container.querySelectorAll('[data-trtab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.trtab;
      renderTravelView(container, app);
    });
  });

  const sub = container.querySelector('#travelSubView');
  if (activeTab === 'phrases') {
    renderPhrasesSubView(sub, app);
  } else {
    renderSignsSubView(sub, app);
  }
}

function renderPhrasesSubView(container, app) {
  const filtered = TRAVEL_PHRASES.filter((p) => {
    if (activeCategory === 'favorites' && !app.state.favorites.includes(p.id)) {
      return false;
    }
    if (activeCategory !== 'all' && activeCategory !== 'favorites' && p.cat !== activeCategory) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      return (
        p.yue.toLowerCase().includes(q) ||
        p.jp.toLowerCase().includes(q) ||
        p.kana.toLowerCase().includes(q) ||
        p.romaji.toLowerCase().includes(q)
      );
    }
    return true;
  });

  container.innerHTML = `
    <input
      type="search"
      id="travelSearchInput"
      class="search-input"
      placeholder="搜尋關鍵字，例如：退稅、廁所、拉麵、車站、信用卡..."
      value="${searchQuery.replace(/"/g, '&quot;')}"
    />

    <div class="pill-list" style="margin-bottom:16px">
      ${TRAVEL_CATEGORIES.map(
        (c) => `
        <button class="pill-btn ${activeCategory === c.id ? 'active' : ''}" data-cat="${c.id}">
          ${c.icon} ${c.label}
        </button>
      `
      ).join('')}
    </div>

    <div class="phrase-list">
      ${
        filtered.length === 0
          ? `<div class="card" style="text-align:center;color:var(--text-muted);padding:32px">
               搵唔到相關句子${activeCategory === 'favorites' ? '（未有收藏任何句子）' : ''}。
             </div>`
          : filtered
              .map((p) => {
                const isFav = app.state.favorites.includes(p.id);
                return `
                  <article class="phrase-card">
                    <div class="phrase-top">
                      <div>
                        <div class="phrase-yue">${p.yue}</div>
                        <div class="phrase-jp">${p.jp}</div>
                        <div class="phrase-kana">${p.kana}</div>
                        <div class="phrase-romaji">${p.romaji}</div>
                      </div>
                      <button class="icon-pill" data-fav="${p.id}" title="收藏句子" aria-label="收藏">
                        ${isFav ? '⭐' : '☆'}
                      </button>
                    </div>
                    ${p.tip ? `<div class="phrase-tip">💡 ${p.tip}</div>` : ''}
                    <div class="phrase-actions">
                      <button class="btn btn-primary btn-sm" data-play="${p.id}">🔊 正常朗讀</button>
                      <button class="btn btn-secondary btn-sm" data-play-slow="${p.id}">🐢 慢速跟讀</button>
                      <button class="btn btn-outline btn-sm" data-show-staff="${p.id}">📱 展示俾店員睇</button>
                    </div>
                  </article>
                `;
              })
              .join('')
      }
    </div>
  `;

  const searchInput = container.querySelector('#travelSearchInput');
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderPhrasesSubView(container, app);
    const nextInput = container.querySelector('#travelSearchInput');
    nextInput.focus();
    nextInput.setSelectionRange(searchQuery.length, searchQuery.length);
  });

  container.querySelectorAll('[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.cat;
      renderPhrasesSubView(container, app);
    });
  });

  container.querySelectorAll('[data-play]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = TRAVEL_PHRASES.find((x) => x.id === btn.dataset.play);
      if (p) {
        speakJapanese(p.jp, { slow: false });
        recordActivity(app.state, 1);
      }
    });
  });

  container.querySelectorAll('[data-play-slow]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = TRAVEL_PHRASES.find((x) => x.id === btn.dataset.playSlow);
      if (p) {
        speakJapanese(p.jp, { slow: true });
        recordActivity(app.state, 1);
      }
    });
  });

  container.querySelectorAll('[data-fav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const added = toggleFavoritePhrase(app.state, btn.dataset.fav);
      app.showToast(added ? '已加入旅行收藏 ⭐' : '已取消收藏');
      renderPhrasesSubView(container, app);
    });
  });

  container.querySelectorAll('[data-show-staff]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = TRAVEL_PHRASES.find((x) => x.id === btn.dataset.showStaff);
      if (p) openShowStaffModal(p, app);
    });
  });
}

function openShowStaffModal(phrase, app) {
  app.openModal(`
    <div class="modal-header">
      <span style="font-size:13px;font-weight:700;color:var(--text-muted)">📱 展示俾日本店員 / 司機睇</span>
      <button class="close-btn" id="closeStaffBtn" aria-label="關閉">✕</button>
    </div>
    <div class="staff-card">
      <div class="staff-jp">${phrase.jp}</div>
      <div class="staff-kana">${phrase.kana}</div>
      <div style="font-size:14px;color:var(--accent);font-weight:600;margin-top:6px">${phrase.romaji}</div>
      <div class="staff-yue">${phrase.yue}</div>
      <div style="display:flex;justify-content:center;gap:10px;margin-top:18px">
        <button class="btn btn-primary" id="staffSpeakBtn">🔊 播放日文語音</button>
        <button class="btn btn-secondary" id="staffCloseBtn2">返回</button>
      </div>
    </div>
  `);

  const modalEl = document.getElementById('modalContent');
  modalEl.querySelector('#closeStaffBtn').addEventListener('click', () => app.closeModal());
  modalEl.querySelector('#staffCloseBtn2').addEventListener('click', () => app.closeModal());
  modalEl.querySelector('#staffSpeakBtn').addEventListener('click', () => {
    speakJapanese(phrase.jp, { slow: false });
  });
}

function renderSignsSubView(container, app) {
  const allRevealed = revealedSigns.size === KATAKANA_SIGNS.length;

  container.innerHTML = `
    <div class="card" style="margin-bottom:16px">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
        <div>
          <strong style="font-size:15px">先試吓自己拼讀片假名，再點擊卡片揭曉意思同聽發音！</strong>
          <div style="font-size:13px;color:var(--text-muted);margin-top:2px">
            去日本街頭、餐廳、車站最常見嘅 24 個外來語片假名
          </div>
        </div>
        <button class="btn btn-secondary btn-sm" id="toggleAllSignsBtn">
          ${allRevealed ? '🙈 全部收起答案' : '👁️ 全部顯示答案'}
        </button>
      </div>
    </div>

    <div class="sign-grid">
      ${KATAKANA_SIGNS.map((s, idx) => {
        const revealed = revealedSigns.has(idx);
        return `
          <div class="sign-card" data-sign-idx="${idx}" role="button" tabindex="0">
            <div class="sign-icon">${s.icon}</div>
            <div class="sign-jp">${s.jp}</div>
            ${
              revealed
                ? `
              <div class="sign-reveal">
                <div style="font-weight:700;font-size:16px;color:var(--primary)">${s.yue}</div>
                <div style="font-size:13px;color:var(--accent);font-weight:600;margin-top:2px">${s.romaji}</div>
                <div style="font-size:12px;color:var(--text-muted);margin-top:2px">${s.origin}</div>
              </div>
            `
                : `<div class="sign-hidden-hint">👆 點擊揭曉意思 & 聽發音</div>`
            }
          </div>
        `;
      }).join('')}
    </div>
  `;

  container.querySelector('#toggleAllSignsBtn').addEventListener('click', () => {
    if (allRevealed) {
      revealedSigns.clear();
    } else {
      KATAKANA_SIGNS.forEach((_, idx) => revealedSigns.add(idx));
    }
    renderSignsSubView(container, app);
  });

  container.querySelectorAll('[data-sign-idx]').forEach((card) => {
    const activate = () => {
      const idx = Number(card.dataset.signIdx);
      const sign = KATAKANA_SIGNS[idx];
      if (!revealedSigns.has(idx)) {
        revealedSigns.add(idx);
      }
      speakJapanese(sign.jp, { slow: app.state.slowSpeech });
      recordActivity(app.state, 1);
      renderSignsSubView(container, app);
    };
    card.addEventListener('click', activate);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  });
}
