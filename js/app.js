import { ALL_SEION } from './data/kana.js';
import { GRAMMAR_LESSONS } from './data/grammar.js';
import { TRAVEL_PHRASES } from './data/travel.js';
import { loadState, saveState } from './utils/storage.js';
import { speakJapanese } from './utils/speech.js';
import { renderKanaView, openKanaModal } from './components/kanaView.js';
import { renderGrammarView, openGrammarLesson } from './components/grammarView.js';
import { renderQuizView } from './components/quizView.js';
import { renderTravelView, setTravelTab } from './components/travelView.js';

const app = {
  state: loadState(),
  currentView: 'home',
  deferredInstallPrompt: null,
  toastTimer: null,

  init() {
    this.applyTheme();
    this.updateSpeedButtons();
    this.bindGlobalEvents();
    this.registerServiceWorker();
    this.render();
  },

  applyTheme() {
    document.documentElement.setAttribute('data-theme', this.state.theme);
    const isDark = this.state.theme === 'dark';
    const themeIcon = document.getElementById('themeIcon');
    const themeLabel = document.getElementById('themeLabel');
    const mobileThemeBtn = document.getElementById('mobileThemeBtn');
    if (themeIcon) themeIcon.textContent = isDark ? '☀️' : '🌙';
    if (themeLabel) themeLabel.textContent = isDark ? '淺色模式' : '深色模式';
    if (mobileThemeBtn) mobileThemeBtn.textContent = isDark ? '☀️' : '🌙';
  },

  toggleTheme() {
    this.state.theme = this.state.theme === 'dark' ? 'light' : 'dark';
    saveState(this.state);
    this.applyTheme();
  },

  updateSpeedButtons() {
    const slow = this.state.slowSpeech;
    const speedLabel = document.getElementById('speedLabel');
    const mobileSpeedBtn = document.getElementById('mobileSpeedBtn');
    if (speedLabel) speedLabel.textContent = slow ? '慢速語音 (新手)' : '正常語速';
    if (mobileSpeedBtn) mobileSpeedBtn.textContent = slow ? '🐢 慢速' : '🔊 正常';
  },

  toggleSpeed() {
    this.state.slowSpeech = !this.state.slowSpeech;
    saveState(this.state);
    this.updateSpeedButtons();
    this.showToast(this.state.slowSpeech ? '已切換為慢速發音 🐢' : '已切換為正常語速 🔊');
  },

  bindGlobalEvents() {
    document.querySelectorAll('[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.navigate(btn.dataset.view);
      });
    });

    document.getElementById('themeToggleBtn')?.addEventListener('click', () => this.toggleTheme());
    document.getElementById('mobileThemeBtn')?.addEventListener('click', () => this.toggleTheme());
    document.getElementById('speedToggleBtn')?.addEventListener('click', () => this.toggleSpeed());
    document.getElementById('mobileSpeedBtn')?.addEventListener('click', () => this.toggleSpeed());

    // Close modal on overlay click or Escape
    const overlay = document.getElementById('modalOverlay');
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) this.closeModal();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !overlay.classList.contains('hidden')) {
        this.closeModal();
      }
    });

    // PWA install prompt (Android Chrome / Desktop Chrome)
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferredInstallPrompt = e;
      const installBtn = document.getElementById('installPwaBtn');
      if (installBtn) {
        installBtn.classList.remove('hidden');
        installBtn.onclick = async () => {
          if (!this.deferredInstallPrompt) return;
          this.deferredInstallPrompt.prompt();
          await this.deferredInstallPrompt.userChoice;
          this.deferredInstallPrompt = null;
          installBtn.classList.add('hidden');
        };
      }
    });
  },

  registerServiceWorker() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  },

  navigate(view) {
    this.currentView = view;
    document.querySelectorAll('[data-view]').forEach((btn) => {
      const isActive = btn.dataset.view === view;
      btn.classList.toggle('active', isActive);
      if (btn.getAttribute('role') === 'tab') {
        btn.setAttribute('aria-selected', String(isActive));
      }
    });
    this.render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  openModal(html) {
    const overlay = document.getElementById('modalOverlay');
    const content = document.getElementById('modalContent');
    content.innerHTML = html;
    overlay.classList.remove('hidden');
  },

  closeModal() {
    document.getElementById('modalOverlay').classList.add('hidden');
    if (this.currentView === 'home') {
      this.render();
    }
  },

  showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.remove('hidden');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      toast.classList.add('hidden');
    }, 2200);
  },

  render() {
    const main = document.getElementById('mainContent');
    if (this.currentView === 'home') {
      this.renderHome(main);
    } else if (this.currentView === 'kana') {
      renderKanaView(main, this);
    } else if (this.currentView === 'grammar') {
      renderGrammarView(main, this);
    } else if (this.currentView === 'quiz') {
      renderQuizView(main, this);
    } else if (this.currentView === 'travel') {
      renderTravelView(main, this);
    }
  },

  renderHome(container) {
    const learnedSeionCount = ALL_SEION.filter((k) => this.state.learnedKana.includes(k.id)).length;
    const totalSeion = ALL_SEION.length;
    const pct = Math.round((learnedSeionCount / totalSeion) * 100);

    // Recommend next 5 unlearned Seion kana
    const unlearned = ALL_SEION.filter((k) => !this.state.learnedKana.includes(k.id));
    const recommended = (unlearned.length >= 5 ? unlearned : ALL_SEION).slice(0, 5);

    // Pick a daily travel phrase based on day of month
    const dailyPhrase = TRAVEL_PHRASES[new Date().getDate() % TRAVEL_PHRASES.length];

    // Grammar progress & next recommended lesson
    const completedGrammar = this.state.completedGrammar || [];
    const nextGrammar =
      GRAMMAR_LESSONS.find((l) => !completedGrammar.includes(l.id)) || GRAMMAR_LESSONS[0];
    const grammarPct = Math.round((completedGrammar.length / GRAMMAR_LESSONS.length) * 100);

    container.innerHTML = `
      <div class="page-header">
        <h2>歡迎返嚟！今日學 5 個假名 🇯🇵</h2>
        <p>由零開始輕鬆掌握五十音，為下次日本旅行做好準備。</p>
      </div>

      <section class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">五十音清音進度</div>
          <div class="stat-value">${learnedSeionCount} / ${totalSeion}</div>
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
          <div class="stat-sub">已完成 ${pct}%</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">連續學習日數</div>
          <div class="stat-value">${this.state.streak} 日</div>
          <div class="stat-sub">每日 5 分鐘最易堅持</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">今日練習次數</div>
          <div class="stat-value">${this.state.todayCount}</div>
          <div class="stat-sub">發音、手寫、測驗都會計分</div>
        </div>
      </section>

      <section class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
          <div>
            <h3 style="margin:0;font-size:17px">✨ 今日推薦學習（5 個假名）</h3>
            <div style="font-size:13px;color:var(--text-muted);margin-top:2px">點擊任何假名聽發音、學聯想口訣同練手寫</div>
          </div>
          <button class="btn btn-secondary btn-sm" id="goKanaBtn">睇全部 →</button>
        </div>

        <div class="daily-kana-grid">
          ${recommended
            .map(
              (k) => `
            <button class="daily-kana-tile" data-rec-kana="${k.id}">
              <div class="daily-kana-char">${k.h}</div>
              <div class="daily-kana-sub">${k.k} · ${k.r}</div>
            </button>
          `
            )
            .join('')}
        </div>
      </section>

      <section class="card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
          <div style="flex:1;min-width:200px">
            <div style="font-size:12px;font-weight:700;color:var(--primary);margin-bottom:4px">
              📖 今日文法 1 課（第 ${nextGrammar.day} / ${GRAMMAR_LESSONS.length} 課 · 已完成 ${grammarPct}%）
            </div>
            <div class="jp" style="font-size:19px;font-weight:700">${nextGrammar.title}</div>
            <div style="font-size:13px;color:var(--text-muted);margin-top:3px">${nextGrammar.summary}</div>
          </div>
          <div style="display:flex;gap:8px;align-items:center">
            <button class="btn btn-primary btn-sm" id="startDailyGrammarBtn">開始呢課 →</button>
            <button class="btn btn-outline btn-sm" id="goGrammarBtn">全部課程</button>
          </div>
        </div>
      </section>

      <section class="card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
          <div>
            <div style="font-size:12px;font-weight:700;color:var(--accent);margin-bottom:4px">✈️ 今日旅行必學一句</div>
            <div style="font-size:16px;font-weight:700">${dailyPhrase.yue}</div>
            <div class="jp" style="font-size:22px;font-weight:700;color:var(--primary);margin-top:4px">${dailyPhrase.jp}</div>
            <div style="font-size:13px;color:var(--text-muted)">${dailyPhrase.kana} · ${dailyPhrase.romaji}</div>
          </div>
          <div style="display:flex;gap:8px;align-items:center">
            <button class="btn btn-primary btn-sm" id="playDailyPhraseBtn">🔊 聽發音</button>
            <button class="btn btn-outline btn-sm" id="goTravelBtn">更多旅行句 →</button>
          </div>
        </div>
      </section>

      <section class="quick-actions">
        <button class="action-card" id="quickQuizCard">
          <h3>🎯 分段五十音小測驗</h3>
          <p>逐行測試認字、聽音揀字同平片假名配對</p>
        </button>
        <button class="action-card" id="quickSignsCard">
          <h3>🪧 日本街頭招牌片假名</h3>
          <p>實戰認讀 ラーメン、トイレ、レジ、セール 等常用詞</p>
        </button>
      </section>
    `;

    container.querySelector('#goKanaBtn').addEventListener('click', () => this.navigate('kana'));
    container.querySelector('#goGrammarBtn').addEventListener('click', () => {
      openGrammarLesson(null);
      this.navigate('grammar');
    });
    container.querySelector('#startDailyGrammarBtn').addEventListener('click', () => {
      openGrammarLesson(nextGrammar.id);
      this.navigate('grammar');
    });
    container.querySelector('#goTravelBtn').addEventListener('click', () => this.navigate('travel'));
    container.querySelector('#quickQuizCard').addEventListener('click', () => this.navigate('quiz'));
    container.querySelector('#quickSignsCard').addEventListener('click', () => {
      setTravelTab('signs');
      this.navigate('travel');
    });

    container.querySelector('#playDailyPhraseBtn').addEventListener('click', () => {
      speakJapanese(dailyPhrase.jp, { slow: this.state.slowSpeech });
    });

    container.querySelectorAll('[data-rec-kana]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = ALL_SEION.find((k) => k.id === btn.dataset.recKana);
        if (item) {
          speakJapanese(item.h, { slow: this.state.slowSpeech });
          openKanaModal(item, this, () => this.render());
        }
      });
    });
  }
};

app.init();
