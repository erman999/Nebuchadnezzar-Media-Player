// Nebuchadnezzar 2.5 - DevTools snippet
(() => {
if (document.querySelector('.ext-panel')) return;

const sheet = new CSSStyleSheet();
sheet.replaceSync(`
/* Start from the browser's own styles, so the page cannot change the panel */
.ext-panel, .ext-panel * { all: revert; box-sizing: border-box; }
.ext-panel [hidden] { display: none !important; } /* The line above also cancels the hidden attribute */

.ext-panel {
  --ink: #b9f5c6; --soft: #6fb681; --line: #245c33; --track: #143a1f; --hover: #0f2f19;
  --field: #030a05; --accent: #3fe06a; --on: #031006; --status: var(--accent);
  color-scheme: dark;
  position: fixed;
  top: 10px;
  right: 10px;
  z-index: 99999;
  width: 272px;
  background: #06120a;
  color: var(--ink);
  border: 1px solid #2f7a44;
  box-shadow: 0 12px 32px #0008;
  font: 13px/1.4 Consolas, "Cascadia Mono", monospace;
  text-align: left;
}
.ext-panel[data-state="wait"] { --status: #ffd166; }
.ext-panel[data-state="error"] { --status: #ff7b72; }

.ext-panel button, .ext-panel textarea { font: inherit; color: inherit; border: 1px solid var(--line); border-radius: 0; }
.ext-panel button { margin: 0; background: none; cursor: pointer; }
.ext-panel button:hover { background: var(--hover); }
.ext-panel button:active { transform: translateY(1px); }
.ext-panel :focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

.ext-panel .ext-header { display: flex; align-items: center; gap: 8px; padding: 6px 6px 6px 12px; border-bottom: 1px solid var(--line); cursor: move; user-select: none; }
.ext-panel .ext-light { flex: none; width: 8px; height: 15px; background: var(--status); }
.ext-panel[data-state="run"] .ext-light { animation: ext-pulse 1.8s ease-in-out infinite; }
@keyframes ext-pulse { 50% { opacity: .35; } }
@media (prefers-reduced-motion: reduce) { .ext-panel[data-state="run"] .ext-light { animation: none; } }
.ext-panel .ext-heading { flex: 1; font-weight: bold; }
.ext-panel .ext-icon { width: 26px; height: 26px; padding: 0; border: 0; font-size: 16px; line-height: 1; color: var(--soft); }
.ext-panel .ext-icon:hover { color: var(--ink); }

.ext-panel .ext-content { display: grid; gap: 14px; max-height: calc(100vh - 130px); padding: 12px; overflow-y: auto; }
.ext-panel.ext-folded .ext-content, .ext-panel.ext-folded .ext-footer { display: none; }
.ext-panel #ext-status { min-height: 2.8em; color: var(--status); font-weight: bold; overflow-wrap: anywhere; }
.ext-panel #ext-status::before { content: "> "; }

.ext-panel .ext-row { display: flex; justify-content: space-between; gap: 8px; }
.ext-panel .ext-label { color: var(--soft); }
.ext-panel .ext-bar { height: 14px; padding: 2px; border: 1px solid var(--line); }
.ext-panel #ext-minimum-note { margin-top: 4px; }
.ext-panel #ext-minimum .ext-bar { --accent: #ffd166; }
.ext-panel #ext-minimum-manual { align-items: center; margin-top: 6px; }
.ext-panel #ext-input-minimum { width: 70px; padding: 3px 6px; font: inherit; color: inherit; background: var(--field); border: 1px solid var(--line); }
.ext-panel .ext-bar div { width: 0; height: 100%; background: repeating-linear-gradient(90deg, var(--accent) 0 5px, transparent 5px 7px); }

.ext-panel .ext-mode { display: flex; min-width: 0; margin: 0; padding: 0; border: 1px solid var(--line); }
.ext-panel .ext-mode label { position: relative; flex: 1; text-align: center; }
.ext-panel .ext-mode input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.ext-panel .ext-mode span { display: block; padding: 5px 8px; }
.ext-panel .ext-mode :checked + span { background: var(--accent); color: var(--on); font-weight: bold; }
.ext-panel .ext-mode :focus-visible + span { outline: 2px solid var(--accent); outline-offset: 2px; }

.ext-panel .ext-slider { display: block; }
.ext-panel .ext-slider input { -webkit-appearance: none; appearance: none; display: block; width: 100%; height: 18px; margin: 2px 0 0; background: none; cursor: pointer; }
.ext-panel .ext-slider input::-webkit-slider-runnable-track { height: 4px; background: linear-gradient(var(--accent) 0 0) 0 / var(--fill, 0%) 100% no-repeat var(--track); }
.ext-panel .ext-slider input::-webkit-slider-thumb { -webkit-appearance: none; width: 8px; height: 16px; margin-top: -6px; background: var(--accent); }

.ext-panel summary { cursor: pointer; }
.ext-panel textarea { display: block; width: 100%; height: 92px; margin: 6px 0 8px; padding: 8px; resize: vertical; background: var(--field); font-size: 12px; cursor: text; user-select: text !important; }

.ext-panel .ext-buttons { display: flex; gap: 8px; }
.ext-panel .ext-buttons button { flex: 1; min-height: 34px; padding: 0 8px; font-weight: bold; white-space: nowrap; }
.ext-panel .ext-footer { padding: 12px; border-top: 1px solid var(--line); }
.ext-panel .ext-footer .ext-btn-start { background: var(--accent); border-color: var(--accent); color: var(--on); }
.ext-panel .ext-footer .ext-btn-start:hover { filter: brightness(1.12); }

/* A new question is on the screen and has not been collected yet */
.ext-panel.ext-has-question { --status: #ffd166; }
.ext-panel.ext-has-question .ext-btn-question { border-color: #ffd166; color: #ffd166; animation: ext-question 1.4s ease-in-out infinite; }
@keyframes ext-question { 50% { background: #ffd166; color: #1f1600; box-shadow: 0 0 14px #ffd16699; } }
.ext-panel.ext-has-question.ext-folded .ext-light { animation: ext-pulse 1.4s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) {
  .ext-panel.ext-has-question .ext-btn-question { animation: none; background: #ffd166; color: #1f1600; }
  .ext-panel.ext-has-question.ext-folded .ext-light { animation: none; }
}

.ext-panel .ext-info { position: fixed; left: 10px; bottom: 10px; display: flex; flex-direction: column; width: min(760px, calc(100vw - 20px)); max-height: 75vh; background: #06120a; border: 1px solid #2f7a44; box-shadow: 0 12px 32px #0008; font-size: 12px; user-select: text; }
.ext-panel .ext-info-header { display: flex; align-items: center; gap: 8px; padding: 6px 6px 6px 12px; border-bottom: 1px solid var(--line); }
.ext-panel .ext-info-body { display: grid; gap: 12px; padding: 12px; overflow-y: auto; }
.ext-panel .ext-info table { width: 100%; border-collapse: collapse; table-layout: fixed; font: inherit; color: inherit; }
.ext-panel .ext-info :is(th, td) { padding: 3px 6px; border: 1px solid var(--line); text-align: left; vertical-align: top; overflow-wrap: anywhere; }
.ext-panel .ext-info th { color: var(--soft); font-weight: normal; }
.ext-panel #ext-info-state th { width: 170px; }
.ext-panel .ext-info-list { max-height: 220px; overflow-y: auto; }
.ext-panel .ext-info-list th:not(:last-child) { width: 84px; }
.ext-panel .ext-info-list button { width: 100%; padding: 0; border: 0; text-align: left; overflow-wrap: anywhere; }
.ext-panel .ext-info-list tr.ext-selected { background: var(--track); }
.ext-panel .ext-info pre { max-height: 180px; margin: 4px 0 0; padding: 8px; overflow: auto; background: var(--field); border: 1px solid var(--line); font: inherit; white-space: pre-wrap; overflow-wrap: anywhere; user-select: text !important; }
`);
document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];

const cleanText = text => (text ?? '').replace(/\s+/g, ' ').trim();

class extPanel {

  session = 0;
  isFinished = false; // Everything has been watched, only closing is left
  isStopped = false; // By the STOP button
  planRun = 0;

  constructor() {
    // Mode selected when the panel opens: 'normal', 'auto' or 'seekPlan'
    this.startMode = 'normal';

    // progress: percent of the video to jump to, sleep: seconds to wait there.
    // 0 is the wait before the first jump, 100 is the wait after the video ends.
    this.seekPlan = [
      { progress: 0, sleep: 1 },
      { progress: 24, sleep: 1 },
      { progress: 49, sleep: 1 },
      { progress: 74, sleep: 1 },
      { progress: 99.9, sleep: 1 },
    ];
    // Used in Auto mode: go to the end as soon as the video plays
    this.autoPlan = [
      { progress: 0, sleep: 0.5 },
      { progress: 99.9, sleep: 0 },
    ];
    // Used in Normal mode: no jumps, every video plays to its end
    this.normalPlan = [];
    // Videos of this many seconds or less play to the end without jumps
    this.noSeekDuration = 10;
    // Seconds to wait after the minimum time is over, before the course may be closed
    this.minimumExtraWait = 15;
    // Written below every collected question
    this.questionNote = 'Not: Sadece doğru şık ve cevap bilgisini ver.';

    this.video = null;
    this.contents = [];
    this.intervalId = null;

    this.detachedMedia = new Set();
    this.watchedPrototypes = new WeakSet();
    this.frameClocks = new Map(); // Window of the content -> its pending animation frames
    this.packets = []; // Network requests of the page, for the info window
    this.watchedNetworks = new WeakSet();
    this.timers = new Map();
    this.startTimerWorker();
    this.minimum = this.readMinimumTime();
    if (!this.minimum) this.reportMinimumTime();
    this.resetScorm();

    this.createPanel();
    this.selectElements();
    this.addListeners();
    document.addEventListener('visibilitychange', this.visibilityListener);
    this.keepRunning();
    this.init();
  }

  createPanel() {
    const html = `
      <div class="ext-panel" data-state="run">

        <div class="ext-header">
          <div class="ext-light"></div>
          <div class="ext-heading">Nebuchadnezzar</div>
          <button type="button" id="ext-info-toggle" class="ext-icon" title="Bilgi" aria-expanded="false">i</button>
          <button type="button" id="ext-fold" class="ext-icon" title="Küçült">&minus;</button>
          <button type="button" id="ext-close" class="ext-icon" title="Kapat">&times;</button>
        </div>

        <div class="ext-content">
          <div>
            <div id="ext-status">Initializing...</div>
            <div id="ext-minimum-note" hidden></div>
          </div>
          <div>
            <div class="ext-row"><span id="ext-time" class="ext-label">0:00 / 0:00</span><span id="ext-percent">0%</span></div>
            <div class="ext-bar"><div id="ext-progress"></div></div>
          </div>
          <div id="ext-minimum" hidden>
            <div class="ext-row"><span class="ext-label">Mecburi süre <span id="ext-minimum-time"></span></span><span id="ext-minimum-percent"></span></div>
            <div class="ext-bar"><div id="ext-minimum-progress"></div></div>
            <label id="ext-minimum-manual" class="ext-row"><span class="ext-label">Dakikayı girin</span><input id="ext-input-minimum" type="number" min="0" max="600"></label>
          </div>
          <fieldset class="ext-mode" aria-label="Mode">
            <label title="Atlama yapmadan"><input type="radio" name="ext-mode" value="normal"><span>Normal</span></label>
            <label title="En kısa süre"><input type="radio" name="ext-mode" value="auto"><span>Auto</span></label>
            <label title="Kendi planınız"><input type="radio" name="ext-mode" value="seekPlan"><span>SeekPlan</span></label>
          </fieldset>
          <div>
            <label class="ext-slider">
              <span class="ext-row"><span class="ext-label">Speed</span><output id="ext-value-playbackRate"></output></span>
              <input id="ext-input-playbackRate" type="range" min="0.1" max="2" step="0.05" value="1">
            </label>
            <label class="ext-slider">
              <span class="ext-row"><span class="ext-label">Volume</span><output id="ext-value-volume"></output></span>
              <input id="ext-input-volume" type="range" min="0" max="1" step="0.01" value="0">
            </label>
          </div>
          <details open>
            <summary>Data</summary>
            <textarea id="ext-input-textarea" spellcheck="false" aria-label="Data"></textarea>
            <div class="ext-buttons">
              <button type="button" class="ext-btn-question">Soruyu Al</button>
              <button type="button" class="ext-btn-copy">Kopyala</button>
            </div>
          </details>
        </div>

        <div class="ext-footer ext-buttons">
          <button type="button" class="ext-btn-stop">&#9632; STOP</button>
          <button type="button" class="ext-btn-start">&#9658; START</button>
        </div>

        <div class="ext-info" role="region" aria-label="Bilgi" hidden>
          <div class="ext-info-header">
            <div class="ext-heading">Bilgi</div>
            <button type="button" id="ext-info-clear">Paketleri temizle</button>
            <button type="button" id="ext-info-close" class="ext-icon" title="Kapat">&times;</button>
          </div>
          <div class="ext-info-body">
            <table id="ext-info-state"><tbody></tbody></table>
            <div class="ext-info-list">
              <table>
                <thead><tr><th>Saat</th><th>Yöntem</th><th>Sonuç</th><th>Süre</th><th>Adres</th></tr></thead>
                <tbody id="ext-info-packets"></tbody>
              </table>
            </div>
            <div id="ext-info-detail" hidden>
              <div class="ext-label">Giden</div><pre id="ext-info-sent"></pre>
              <div class="ext-label">Gelen</div><pre id="ext-info-received"></pre>
            </div>
          </div>
        </div>

      </div>
    `;
    document.body.insertAdjacentHTML('afterbegin', html);
  }

  selectElements() {
    this.panel = document.querySelector('.ext-panel');
    this.status = this.panel.querySelector('#ext-status');

    this.$mode = this.panel.querySelector('.ext-mode');
    this.$playbackRate = this.panel.querySelector('#ext-input-playbackRate');
    this.$volume = this.panel.querySelector('#ext-input-volume');
    this.$textarea = this.panel.querySelector('#ext-input-textarea');

    const modes = [...this.$mode.querySelectorAll('input')];
    const startMode = modes.find(input => input.value.toLowerCase() === String(this.startMode).toLowerCase());
    if (!startMode) console.warn(`Unknown startMode "${this.startMode}", using normal.`);
    (startMode ?? modes[0]).checked = true;
  }

  addListeners() {
    const onClick = (selector, listener) => this.panel.querySelector(selector).addEventListener('click', listener);
    // Keeps events away from the page's own selection, copy and shortcut handlers
    const keepFromPage = (element, ...types) => types.forEach(type => {
      element.addEventListener(type, e => e.stopPropagation());
    });

    this.panel.querySelector('.ext-header').addEventListener('mousedown', this.dragStart);

    this.$playbackRate.addEventListener('input', () => this.applySettings());
    this.$volume.addEventListener('input', () => this.applySettings());
    this.applySettings();

    this.$mode.addEventListener('change', () => this.applyMode());
    keepFromPage(this.$mode, 'mousedown', 'keydown');

    const minimumInput = this.panel.querySelector('#ext-input-minimum');
    minimumInput.addEventListener('change', () => {
      const time = Math.max(0, Number(minimumInput.value)) * 60000; // 0: there is no minimum time
      this.minimum = minimumInput.value === '' ? null : { total: time, left: time, isManual: true };
      this.updateMinimumTime();
    });
    keepFromPage(minimumInput, 'mousedown', 'keydown', 'keypress', 'keyup');
    keepFromPage(this.$textarea, 'selectstart', 'mousedown', 'contextmenu', 'copy', 'cut', 'keydown', 'keypress', 'keyup');

    onClick('.ext-btn-question', () => this.collectQuestion());
    onClick('.ext-btn-copy', () => this.copyData());
    onClick('.ext-btn-stop', () => this.stop());
    onClick('.ext-btn-start', () => {
      this.resetScorm();
      this.run();
    });
    onClick('#ext-close', () => {
      this.stop();
      this.panel.remove();
    });
    keepFromPage(this.panel.querySelector('.ext-info'), 'selectstart', 'mousedown', 'contextmenu', 'copy', 'keydown', 'keypress', 'keyup');
    onClick('#ext-info-toggle', () => this.toggleInfo());
    onClick('#ext-info-close', () => this.toggleInfo());
    onClick('#ext-info-clear', () => this.clearPackets());
    onClick('#ext-fold', ({ currentTarget }) => {
      const isFolded = this.panel.classList.toggle('ext-folded');
      currentTarget.textContent = isFolded ? '+' : '\u2212';
      currentTarget.title = isFolded ? 'Aç' : 'Küçült';
    });
  }

  getMode() {
    return this.$mode.querySelector(':checked').value;
  }

  isAuto() {
    return this.getMode() === 'auto';
  }

  getPlan() {
    return { auto: this.autoPlan, seekPlan: this.seekPlan, normal: this.normalPlan }[this.getMode()];
  }

  getSleepMs(progress) {
    return (this.getPlan().find(step => step.progress === progress)?.sleep ?? 0) * 1000;
  }

  // Applies a newly chosen mode to the video that is playing
  applyMode() {
    const { video, session } = this;
    if (!video) return; // Stopped, or between two videos
    const isActive = () => session === this.session && video === this.video;
    this.runSeekPlan(video, isActive).catch(err => this.handleError(err, isActive));
  }

  // Only the latest call for a video goes on, so changing the mode replaces the running plan
  async runSeekPlan(video, isSessionActive) {
    const planRun = ++this.planRun;
    const isActive = () => isSessionActive() && planRun === this.planRun;
    const startMs = this.getSleepMs(0);
    if (startMs > 0) {
      if (!(await this.waitForPlayback(video, startMs, isActive))) return false;
    }

    if (!(await this.waitFor(() => video.duration > 0, isActive))) return false;

    const jumps = this.getPlan().filter(step => step.progress > 0 && step.progress < 100);
    // Layers and slides follow their own clock: jumping in their narration only cuts it, it saves no time
    if (jumps.length === 0 || video.duration <= this.noSeekDuration || (this.isScormPage() && this.isSlideAudio(video))
      || this.scorm.replayed.has(this.scorm.playingSlide)) {
      this.setStatus('Playing without jumps');
      return isActive();
    }

    for (const { progress, sleep } of jumps) {
      if (!isActive() || !this.isAvailable(video) || video.ended) return false;
      this.setStatus(`Seeking to ${progress}%`);
      await this.seekToPercent(progress, video);
      if (!isActive() || !this.isAvailable(video) || video.ended) return false;
      if (sleep > 0) await this.delay(sleep * 1000);
    }
    return isActive();
  }

  dragStart = e => {
    if (e.target.closest('button')) return;
    e.preventDefault();
    const { left, top } = this.panel.getBoundingClientRect();
    this.dragOffset = { x: e.clientX - left, y: e.clientY - top };
    this.dragMove(e);
    document.addEventListener('mousemove', this.dragMove);
    document.addEventListener('mouseup', this.dragEnd);
  }

  dragMove = e => {
    e.preventDefault();
    Object.assign(this.panel.style, {
      left: e.clientX - this.dragOffset.x + 'px',
      top: e.clientY - this.dragOffset.y + 'px',
      right: 'auto',
    });
  }

  // Holds on to the right edge again, so the panel moves along when the window is resized
  dragEnd = () => {
    const { left } = this.panel.getBoundingClientRect();
    Object.assign(this.panel.style, { left: 'auto', right: window.innerWidth - this.panel.offsetWidth - left + 'px' });
    document.removeEventListener('mousemove', this.dragMove);
    document.removeEventListener('mouseup', this.dragEnd);
  }

  // There are three page types:
  // - activity: content list with .unit-info rows, the page opens the next video itself
  // - player: content tree and a "next" button that must be clicked after each video
  // - scorm: the content runs inside nested iframes and has its own "next" button
  isScormPage() {
    return document.querySelector('#IcerikFrame') !== null;
  }

  // This document and every accessible iframe document inside it
  getDocuments(doc = document) {
    const children = [...doc.querySelectorAll('iframe, frame')].map(frame => {
      try {
        return frame.contentDocument;
      } catch {
        return null;
      }
    });
    return [doc, ...children.filter(Boolean).flatMap(child => this.getDocuments(child))];
  }

  // Videos, and on scorm pages also the narration a slide plays as separate audio.
  // Ignores the tiny inline (data:) media the scorm player keeps as placeholders.
  getVideos() {
    const isScorm = this.isScormPage();
    const elements = this.getDocuments().flatMap(doc => [...doc.querySelectorAll(isScorm ? 'video, audio' : 'video')]);
    if (isScorm) elements.push(...[...this.detachedMedia].filter(v => !v.isConnected));
    return elements.filter(v => {
      if ((v.currentSrc || v.src).startsWith('data:')) return false;
      return v.localName === 'video' || this.isSlideAudio(v);
    });
  }

  // Storyline plays narration outside the slide's video objects
  isSlideAudio(media) {
    return media.ownerDocument.querySelector('.slide-object') !== null && !media.closest('.slide-object-video');
  }

  // Remembers media the page plays without adding it to the document, it cannot be found otherwise
  watchDetachedMedia() {
    const { detachedMedia } = this;
    for (const doc of this.getDocuments()) {
      const proto = doc.defaultView?.HTMLMediaElement.prototype;
      if (!proto || this.watchedPrototypes.has(proto)) continue;
      this.watchedPrototypes.add(proto);
      const { play } = proto;
      proto.play = function (...args) {
        if (!this.isConnected) detachedMedia.add(this);
        return play.apply(this, args);
      };
    }
  }

  // Records the requests of the page and its iframes for the info window. Only reads them:
  // every request goes out and every answer comes back unchanged.
  watchNetwork() {
    for (const doc of this.getDocuments()) {
      const win = doc.defaultView;
      const proto = win?.XMLHttpRequest?.prototype;
      if (!proto || this.watchedNetworks.has(proto)) continue; // An iframe gets a new one with every page
      this.watchedNetworks.add(proto);
      this.watchXhr(proto, doc);
      this.watchFetch(win, doc);
      this.watchBeacon(win, doc);
    }
  }

  watchXhr(proto, doc) {
    const self = this;
    const requests = new WeakMap();
    const { open, send } = proto;
    proto.open = function (...args) {
      requests.set(this, { method: args[0], url: args[1] });
      return open.apply(this, args);
    };
    proto.send = function (...args) {
      const { method, url } = requests.get(this) ?? {};
      const finish = self.addPacket(doc, method, url, self.describeBody(args[0]));
      this.addEventListener('loadend', () => {
        const isText = this.responseType === '' || this.responseType === 'text';
        const answer = isText ? this.responseText
          : this.responseType === 'json' ? JSON.stringify(this.response) : `[${this.responseType}]`;
        finish(this.status || 'Hata', answer);
      }, { once: true });
      try {
        return send.apply(this, args);
      } catch (err) { // Synchronous requests throw instead of firing an event
        finish('Hata', String(err));
        throw err;
      }
    };
  }

  watchFetch(win, doc) {
    const self = this;
    const { fetch } = win;
    if (!fetch) return;
    win.fetch = function (...args) {
      const [input, init] = args;
      const isRequest = typeof input?.url === 'string';
      const body = init?.body ?? (isRequest && input.body ? '[Request]' : null);
      const finish = self.addPacket(doc, init?.method ?? (isRequest ? input.method : 'GET'),
        isRequest ? input.url : input, self.describeBody(body));
      const result = fetch.apply(this ?? win, args);
      result.then(response => {
        const type = response.headers.get('content-type') ?? '';
        // Copying media or an endless stream would only cost memory
        if (!/json|xml|text|urlencoded/.test(type) || type.includes('event-stream')) {
          finish(response.status || response.type, type && `[${type}]`);
          return;
        }
        return response.clone().text().then(text => finish(response.status, text));
      }).catch(err => finish('Hata', String(err)));
      return result;
    };
  }

  watchBeacon(win, doc) {
    const self = this;
    const proto = win.Navigator.prototype;
    const { sendBeacon } = proto;
    if (!sendBeacon) return;
    proto.sendBeacon = function (...args) {
      const isQueued = sendBeacon.apply(this, args);
      self.addPacket(doc, 'BEACON', args[0], self.describeBody(args[1]))(isQueued ? 'Kuyrukta' : 'Hata', '');
      return isQueued;
    };
  }

  // Objects may come from an iframe, where instanceof does not work
  describeBody(body) {
    if (body === undefined || body === null) return '';
    if (typeof body === 'string') return body;
    const type = Object.prototype.toString.call(body).slice(8, -1);
    if (type === 'URLSearchParams') return body.toString();
    if (type === 'FormData') return [...body].map(([key, value]) => `${key}=${typeof value === 'string' ? value : '[File]'}`).join('\n');
    return `[${type}]`;
  }

  // Adds a request to the list and returns the function that records its answer
  addPacket(doc, method, url, sent) {
    if (!this.panel?.isConnected) return () => {}; // The panel was closed
    const limit = text => (text.length > 20000 ? text.slice(0, 20000) + '\n[...]' : text);
    let address = String(url);
    try {
      address = new URL(address, doc.baseURI).href;
    } catch { /* Shown as it is, the page gets the error */ }
    const startedAt = Date.now();
    const packet = { sent: limit(sent), received: '', row: document.createElement('tr') };
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = address;
    button.addEventListener('click', () => this.selectPacket(packet));
    const cells = [new Date().toLocaleTimeString('tr'), String(method ?? 'GET').toUpperCase(), '...', '', button].map(content => {
      const cell = document.createElement('td');
      cell.append(content);
      return cell;
    });
    packet.row.append(...cells);

    this.packets.push(packet);
    this.panel.querySelector('#ext-info-packets').prepend(packet.row);
    if (this.packets.length > 200) this.packets.shift().row.remove();

    return (result, received) => {
      packet.received = limit(received ?? '');
      cells[2].textContent = result;
      cells[3].textContent = `${Date.now() - startedAt} ms`;
      if (packet === this.selectedPacket) this.selectPacket(packet);
    };
  }

  selectPacket(packet) {
    this.selectedPacket?.row.classList.remove('ext-selected');
    this.selectedPacket = packet;
    packet?.row.classList.add('ext-selected');
    this.panel.querySelector('#ext-info-detail').hidden = !packet;
    this.panel.querySelector('#ext-info-sent').textContent = packet?.sent || '(boş)';
    this.panel.querySelector('#ext-info-received').textContent = packet?.received || '(boş)';
  }

  clearPackets() {
    this.packets.forEach(({ row }) => row.remove());
    this.packets = [];
    this.selectPacket(null);
  }

  toggleInfo() {
    const info = this.panel.querySelector('.ext-info');
    info.hidden = !info.hidden;
    this.panel.querySelector('#ext-info-toggle').setAttribute('aria-expanded', String(!info.hidden));
    this.updateInfo();
  }

  // Fills the table with the current state
  updateInfo() {
    if (this.panel.querySelector('.ext-info').hidden) return;
    const { video, minimum } = this;
    const isScorm = this.isScormPage();
    const isPlayer = this.isPlayerPage();
    const timeLeft = this.getTimeLeft();
    const rows = {
      'Sayfa türü': this.isExamPage() ? 'Sınav' : isScorm ? 'SCORM oynatıcı' : isPlayer ? 'AICC oynatıcı' : 'Eğitim sayfası',
      'Eğitim': this.getCourseName(),
      'Mod': this.$mode.querySelector(':checked + span').textContent,
      'Durum': this.status.textContent,
      'Video': video ? `${this.formatTime(video.currentTime)} / ${video.duration > 0 ? this.formatTime(video.duration) : '?'}, ${video.playbackRate}x, ${video.paused ? 'duraklatıldı' : 'oynuyor'}` : 'yok',
    };
    if (isScorm) {
      rows['Slayt'] = this.getSlideId() || '?';
      rows['İleri düğmesi'] = this.findNextButton() ? 'açık' : 'kilitli ya da yok';
    }
    if (isScorm || isPlayer) {
      rows['Mecburi süre'] = !minimum ? 'bulunamadı' : minimum.total ? this.formatTime(minimum.total / 1000) : 'yok';
      if (minimum?.total) rows['Kalan süre'] = `${this.formatTime(timeLeft)} (ek bekleme dahil)`;
    }

    const body = this.panel.querySelector('#ext-info-state tbody');
    const names = Object.keys(rows);
    if (names.join() !== [...body.rows].map(row => row.cells[0].textContent).join()) {
      body.replaceChildren(...names.map(name => {
        const row = document.createElement('tr');
        const heading = document.createElement('th');
        heading.textContent = name;
        row.append(heading, document.createElement('td'));
        return row;
      }));
    }
    Object.values(rows).forEach((value, i) => {
      const cell = body.rows[i].cells[1];
      if (cell.textContent !== value) cell.textContent = value; // Keeps a text selection alive
    });
  }

  // Chrome slows the timers of a background page down to one per minute, but not those of a worker
  startTimerWorker() {
    try {
      const code = 'onmessage = e => setTimeout(() => postMessage(e.data.id), e.data.ms)';
      const url = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
      this.timerWorker = new Worker(url);
      this.timerWorker.onerror = () => { this.timerWorker = null; }; // The page may not allow workers
      this.timerWorker.onmessage = ({ data }) => {
        this.timers.get(data)?.();
        this.timers.delete(data);
      };
    } catch {
      this.timerWorker = null;
    }
  }

  // Keeps the content going while the window is in the background, until the panel is closed
  async keepRunning() {
    let checkedAt = 0;
    while (this.panel.isConnected) {
      this.watchFrameClocks();
      this.watchNetwork();
      if (!document.hidden) this.updateInfo();
      if (document.hidden) this.runPendingFrames();
      this.updateMinimumTime();
      if (Date.now() - checkedAt >= 2000) {
        checkedAt = Date.now();
        this.minimum ??= this.readMinimumTime(); // The course page may not have been ready yet
        this.resumeHiddenSlide();
        this.continueSession();
        this.keepPlaying();
        this.checkStall();
        this.updateQuestionAlert();
      }
      await this.delay(document.hidden && this.isScormPage() ? 50 : 500);
    }
    document.removeEventListener('visibilitychange', this.visibilityListener);
    this.timerWorker?.terminate();
  }

  visibilityListener = async () => {
    await this.delay(100); // The slide pauses itself first
    this.resumeHiddenSlide();
  }

  // After a while without interaction the LMS asks whether to go on, and closes the course
  // window a minute later. Not answered after STOP: then nobody is watching.
  continueSession() {
    const dialog = document.querySelector('#EEPtimeoutBackGround');
    if (this.isStopped || !dialog || !this.isShown(dialog)) return;
    console.log('[SESSION] continued');
    dialog.querySelector('#EEPgotoLastLocationBtn')?.click();
  }

  // Storyline pauses the slide when the window goes to the background. Its own "shown" event
  // resumes only what was paused that way.
  resumeHiddenSlide() {
    if (!document.hidden || !this.isScormPage()) return;
    for (const doc of this.getDocuments()) {
      const { DS } = doc.defaultView ?? {};
      const event = DS?.events?.detection?.VISIBILITY_SHOWN;
      if (event) DS.pubSub?.trigger(event);
    }
  }

  // Slides follow a clock that asks for an animation frame at every step, and Chrome gives none
  // to a background page. Remember what was asked for, to run it from our own timer meanwhile.
  watchFrameClocks() {
    if (!this.isScormPage()) return;
    for (const doc of this.getDocuments()) {
      const win = doc.defaultView;
      if (!win || this.frameClocks.has(win)) continue;
      const pending = new Map();
      this.frameClocks.set(win, { pending, cancel: win.cancelAnimationFrame.bind(win) });
      const { requestAnimationFrame, cancelAnimationFrame } = win;
      win.requestAnimationFrame = callback => {
        const id = requestAnimationFrame.call(win, time => {
          pending.delete(id);
          callback(time);
        });
        pending.set(id, callback);
        return id;
      };
      win.cancelAnimationFrame = id => {
        pending.delete(id);
        cancelAnimationFrame.call(win, id);
      };
    }
  }

  runPendingFrames() {
    for (const [win, { pending, cancel }] of this.frameClocks) {
      if (win.closed) {
        this.frameClocks.delete(win);
        continue;
      }
      for (const [id, callback] of [...pending]) {
        if (!pending.delete(id)) continue; // Cancelled by an earlier callback
        cancel(id);
        try {
          callback(win.performance.now());
        } catch (err) {
          console.warn('Slide clock error:', err);
        }
      }
    }
  }

  isAvailable(video) {
    return video.isConnected || this.detachedMedia.has(video);
  }

  isPlayerPage() {
    return document.querySelector('#treeItemContainer') !== null;
  }

  isExamPage() {
    return document.querySelector('.exam-page-content, .exam-page-question-container') !== null;
  }

  getRowSelector() {
    return this.isPlayerPage() ? '.treeItemContainerListClass' : '.unit-info';
  }

  // Ignores the previous/next pages the player may keep loaded
  findVideo() {
    if (this.isScormPage()) return this.findPlayingMedia() ?? this.findWaitingVideo();
    return [...document.querySelectorAll('video')].find(v => !v.closest('#prevPage, #nextPage')) ?? null;
  }

  // state: run (green), wait (yellow, up to the user), error (red)
  setStatus(text, state = 'run') {
    this.status.textContent = text;
    this.panel.dataset.state = state;
  }

  // Starts a new session and returns a function telling whether it is still current.
  // Any later run/stop/close makes older sessions stop at their next check.
  newSession() {
    const session = ++this.session;
    return () => session === this.session;
  }

  // Polls until fn returns a truthy value. Returns null on timeout or cancellation.
  async waitFor(fn, isActive, timeout = 15000) {
    const start = Date.now();
    while (isActive()) {
      const result = fn();
      if (result) return result;
      if (Date.now() - start >= timeout) return null;
      await this.delay(250);
    }
    return null;
  }

  async openCollapsibles(isActive) {
    const countRows = () => document.querySelectorAll('.unit-info').length;
    for (const item of document.querySelectorAll('.collapse-panel-title')) {
      if (!isActive()) return;
      const before = countRows();
      item.click();
      await this.delay(400);
      // It was already open and we closed it: open it again
      if (countRows() < before) item.click();
    }
  }

  readRow(row) {
    const getText = selector => row.querySelector(selector)?.textContent.trim() ?? '';
    if (this.isPlayerPage()) {
      return {
        title: getText('.contentTreeListItemSingle, [class*="contentTreeListItem"]') || row.textContent.trim(),
        isVideo: true,
        isCompleted: row.querySelector('.vizited') !== null,
      };
    }
    return {
      title: getText('.unit-info-title'),
      isVideo: getText('.unit-info-type-name').toLocaleLowerCase().startsWith('video'),
      isCompleted: getText('.unit-info-right-block') === 'check_circle',
    };
  }

  getContentList() {
    this.contents = [];
    const isPlayer = this.isPlayerPage();
    const rows = document.querySelectorAll(isPlayer ? this.getRowSelector()
      : '.activity-content-menu .unit-info, .ScrollbarsCustom-Content .unit-info');
    rows.forEach(row => {
      const element = isPlayer ? row : row.querySelector('.unit-info-title');
      if (!element) return;
      this.contents.push({ ...this.readRow(row), element });
    });
  }

  // Returns the content selected on the page, or null if it is not available yet
  getSelectedContent() {
    const row = document.querySelector(this.getRowSelector() + '.selected');
    if (!row) return null;

    const data = this.readRow(row);
    const find = () => this.contents.find(f => row.contains(f.element))
      ?? this.contents.find(f => f.title === data.title);

    let content = find();
    if (!content) {
      this.getContentList();
      content = find();
    }
    if (!content) return null;

    content.isCompleted = data.isCompleted;
    return content;
  }

  // Clicks the first incomplete video and returns it, or null if there is none
  switchToIncompleteContent() {
    for (const content of this.contents) {
      const row = content.element.isConnected && content.element.closest('.unit-info');
      if (row) content.isCompleted = this.readRow(row).isCompleted;

      if (content.isVideo && !content.isCompleted) {
        content.element.click();
        return content;
      }
    }
    return null;
  }

  // Shows the slider values and applies them to the current video
  applySettings() {
    const rate = Number(this.$playbackRate.value);
    // The lowest position is almost silent instead of fully muted
    const volume = Math.max(0.0001, Number(this.$volume.value));

    this.panel.querySelector('#ext-value-playbackRate').textContent = rate.toFixed(2) + 'x';
    this.panel.querySelector('#ext-value-volume').textContent = Math.round(volume * 100) + '%';
    for (const slider of [this.$playbackRate, this.$volume]) {
      slider.style.setProperty('--fill', (slider.value - slider.min) / (slider.max - slider.min) * 100 + '%');
    }

    if (!this.video) return;
    this.video.defaultPlaybackRate = rate; // Kept when the player reloads the video
    this.video.playbackRate = rate;
    this.video.volume = volume;
  }

  playVideo(video) {
    this.detachVideo();
    this.video = video;
    this.scorm.playingSlide = this.getSlideId();
    this.scorm.playingSince = Date.now();
    this.scorm.hasJumped = false;
    this.isFinished = false;

    this.applySettings();

    video.addEventListener('timeupdate', this.timeupdateListener);
    video.addEventListener('pause', this.pauseListener);
    video.addEventListener('ended', this.endedListener);

    this.requestPlay();
  }

  async requestPlay() {
    const video = this.video;
    const session = this.session;
    const isCurrent = () => video === this.video && session === this.session;
    try {
      await video.play();
      if (isCurrent()) this.setStatus('Video playing');
    } catch (err) {
      if (err.name === 'AbortError') return; // The page paused or replaced the video meanwhile
      console.warn('Video playing error:', err);
      if (!isCurrent()) return;
      const blocked = err.name === 'NotAllowedError';
      this.setStatus(blocked ? 'Autoplay blocked, click START' : 'Video playing error', 'error');
    }
  }

  // Resolves to true once the video has really advanced for ms without a break.
  // Resolves to false if the session is cancelled or the video is removed.
  async waitForPlayback(video, ms, isActive) {
    let lastTime = video.currentTime;
    let since = Date.now();
    while (isActive() && this.isAvailable(video)) {
      await this.delay(250);
      if (video.paused || video.currentTime <= lastTime) since = Date.now();
      lastTime = video.currentTime;
      if (Date.now() - since >= ms) return isActive();
    }
    return false;
  }

  async seekToPercent(percent, video) {
    if (!Number.isFinite(video.duration)) {
      this.setStatus('Video not loaded yet', 'error');
      return;
    }

    // Use the browser's own currentTime, even if the page overrides it on the element
    const { get, set } = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, 'currentTime');
    const target = video.duration * percent / 100;
    if (get.call(video) >= target) return;
    const src = video.currentSrc;
    const session = this.session;
    set.call(video, target);
    this.scorm.hasJumped = true;

    // Check whether the page moved the video back
    await this.delay(1000);
    if (session === this.session && this.isAvailable(video) && video.currentSrc === src && !video.ended && get.call(video) < target - 1) {
      this.setStatus('Page moved the video back', 'error');
    }
  }

  detachVideo() {
    if (!this.video) return;
    this.video.removeEventListener('timeupdate', this.timeupdateListener);
    this.video.removeEventListener('pause', this.pauseListener);
    this.video.removeEventListener('ended', this.endedListener);
    this.video = null;
  }

  formatTime(seconds) {
    return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
  }

  timeupdateListener = () => {
    const { currentTime, duration } = this.video;
    if (!(duration > 0)) return;
    const percent = parseFloat(((currentTime / duration) * 100).toFixed(1)) + '%';
    this.panel.querySelector('#ext-percent').textContent = percent;
    this.panel.querySelector('#ext-progress').style.width = percent;
    this.panel.querySelector('#ext-time').textContent = `${this.formatTime(currentTime)} / ${this.formatTime(duration)}`;
  }

  pauseListener = () => {
    // Ignore the pause events of finished or removed videos
    if (this.video.ended || !this.isAvailable(this.video)) return;
    console.log('[VIDEO] paused');
    if (this.isScormPage()) {
      this.resumeScorm();
      return;
    }
    this.requestPlay();
  }

  // The page pauses the video when its window loses focus, and may do so without a pause event
  // we can answer: try again until it plays. STOP detaches the video, so it stays paused.
  keepPlaying() {
    const { video } = this;
    if (!video || !video.paused || !this.isAvailable(video)) return;
    if (video.ended) { // The "ended" event did not reach us
      this.endedListener();
      return;
    }
    if (this.isScormPage()) this.resumeScorm();
    else this.requestPlay();
  }

  // A video that is not paused may still stand still when its download hangs. Seeking makes the
  // browser ask for that part again. A slow download that still goes on is left alone.
  checkStall() {
    const { video, stall } = this;
    const isWaiting = video && !video.paused && !video.ended;
    const { length } = video?.buffered ?? [];
    const loaded = length ? video.buffered.end(length - 1) : 0;
    if (!isWaiting || video !== stall?.video || video.currentTime !== stall.time || loaded !== stall.loaded) {
      const tries = isWaiting && video === stall?.video && video.currentTime <= stall.start ? stall.tries : 0;
      this.stall = { video, time: video?.currentTime, loaded, since: Date.now(), tries, start: tries ? stall.start : video?.currentTime };
      return;
    }
    if (Date.now() - stall.since < 8000) return;
    stall.tries++;
    stall.since = Date.now();
    console.log(`[VIDEO] stalled at ${stall.time}, attempt ${stall.tries}, readyState ${video.readyState}, networkState ${video.networkState}`);
    this.setStatus('Video stalled, trying again', 'error');
    // Asking for the same place again may not be enough: go back a little further each time
    video.currentTime = Math.max(0, stall.start - Math.min(stall.tries - 1, 3) * 3);
    this.requestPlay();
  }

  // The slide may have paused the video to show a button or a question
  async resumeScorm() {
    const video = this.video;
    const session = this.session;
    await this.delay(500);
    if (session !== this.session || video !== this.video || !video.paused || video.ended) return;
    const { items, continueButton, isQuestion } = this.getScormControls();
    // Audio paused by the page belongs to a slide or layer that was closed
    const isClosed = this.isSlideAudio(video) || video.closest('.slide-object.hidden, .slide-layer.hidden') !== null;
    // Storyline rewinds the narration when a slide or layer is over, then "ended" never fires
    if (this.isSlideAudio(video)) this.scorm.finished = { video, src: video.currentSrc, slide: this.scorm.playingSlide };
    if (isClosed || isQuestion || items.length > 0 || continueButton) this.run();
    else this.requestPlay();
  }

  endedListener = async () => {
    console.log('[VIDEO] ended');
    this.setStatus('Preparing next video');

    const isActive = this.newSession();
    const oldVideo = this.video;
    const oldSrc = oldVideo.currentSrc;
    this.detachVideo();

    if (this.isPlayerPage() && !(await this.goToNextPage(isActive))) return;
    if (this.isScormPage()) {
      this.scorm.finished = {
        video: oldVideo, src: oldSrc, slide: this.getSlideId(), hasJumped: this.scorm.hasJumped,
        // When the video would have ended without jumps
        fullEnd: this.scorm.playingSince + oldVideo.duration * 1000 / (oldVideo.playbackRate || 1),
      };
      await this.delay(this.getSleepMs(100));
      if (isActive()) this.run();
      return;
    }

    // The page may insert a new video element or reuse the same one with a new source.
    // No timeout: a non-video content may come first.
    const next = await this.waitFor(() => {
      const video = this.findVideo();
      return video && (video !== oldVideo || video.currentSrc !== oldSrc);
    }, isActive, Infinity);
    if (!next) return;

    console.log('[VIDEO] new video detected');
    await this.delay(2000);
    if (isActive()) this.run();
  }

  resetScorm() {
    this.scorm = {
      finished: null,       // Last video that ended and the slide it was on
      visited: new Set(),   // Menu items already opened
      menuSlides: new Set(),
      attempts: new Map(),  // Clicks that changed nothing
      opened: null,         // Layers opened by the last click, with the media they played
      playingSlide: '',     // Slide the current video belongs to
      playingSince: 0,
      replayed: new Set(),  // Slides that did not accept a jump, their videos play in full
      ignoredTicks: new Set(), // Slides that stay locked although every entry has a tick
      usesLock: false,      // The course locks "next" until a slide is complete
      unlockedSince: new Map(),
      lockedSince: new Map(), // When each slide was first seen with its "next" button locked
    };
  }

  findPlayingMedia() {
    const playing = this.getVideos().filter(v => !v.paused);
    return playing.find(v => !this.isSlideAudio(v))
      // Skip click sounds and background music
      ?? playing.find(v => v.duration >= 3 && !v.loop) ?? null;
  }

  // A visible video that has not been watched yet
  findWaitingVideo() {
    const { finished } = this.scorm;
    return this.getVideos().find(v => {
      if (v.ended || (v === finished?.video && v.currentSrc === finished.src)) return false;
      // Storyline keeps its audio elements outside the slide objects: only use those while they play
      if (v.ownerDocument.querySelector('.slide-object')) return v.closest('.slide-object-video.shown') !== null;
      return true;
    }) ?? null;
  }

  getSlideId() {
    return this.getDocuments()
      .flatMap(doc => [...doc.querySelectorAll('.slide')])
      // Older Storyline versions only have the id in the class name
      .map(slide => slide.dataset.id ?? slide.className.match(/\bcs-(\w+)/)?.[1]).filter(Boolean).join();
  }

  // Changes whenever something appears or disappears on the slide
  getScormState() {
    const shown = this.getDocuments().flatMap(doc =>
      [...doc.querySelectorAll('.slide-object.shown')].map(e => e.dataset.modelId));
    const videos = this.getVideos().map(v => v.currentSrc + v.paused);
    return [this.getSlideId(), ...shown, ...videos].join('|');
  }

  isShown(element) {
    return element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden';
  }

  getShapeText(shape) {
    return cleanText(shape.dataset.accText) || cleanText(shape.querySelector('text')?.textContent);
  }

  // Shapes that show text on the screen, images and check marks have no <text>
  getTextShapes(root) {
    const selector = '.slide-object-vectorshape.shown';
    return [...(root.matches?.(selector) ? [root] : []), ...root.querySelectorAll(selector)]
      .filter(shape => shape.querySelector('text') && this.isShown(shape));
  }

  // Shown layers from top to bottom, without the ones blocked by a modal layer
  getActiveLayers(doc) {
    const layers = [...doc.querySelectorAll('.slide-layer.shown')]
      .map((layer, i) => ({ layer, i, z: Number(layer.style.zIndex) || 0 }))
      .sort((a, b) => b.z - a.z || b.i - a.i)
      .map(({ layer }) => layer);
    const modal = layers.findIndex(layer => layer.querySelector('.layer-modal-bg'));
    return modal < 0 ? layers : layers.slice(0, modal + 1);
  }

  // Finds what can be clicked on the slide:
  // - items: menu entries that open a video or an explanation
  // - continueButton: a single "start" or "continue" button
  // - finishButton: ends the course, clicked when nothing else is left
  // - examButton: starts an exam, only the user may click it
  // - isQuestion: the user has to answer, nothing may be clicked
  getScormControls() {
    const continueLabels = ['başla', 'devam', 'devam et', 'ileri', 'sonraki'];
    const ignoredLabels = ['geri', 'geri dön', 'önceki', 'menü', 'ana menü', 'tekrar', 'tekrar izle', 'tekrar dene', 'çıkış'];
    // "Yeniden İzle", "Eğitimi Baştan Başlat": would play the finished course again
    const isReplay = label => /(^|\s)(tekrar|yeniden|baştan)\s+(izle|başla|başlat|oynat|dene|al|gör|çöz)(\s|$)/.test(label)
      || /^(başa dön|replay|restart)$/.test(label);
    const answerLabels = ['gönder', 'onayla', 'cevapla', 'yanıtla', 'doğru', 'yanlış', 'evet', 'hayır'];
    const items = [];
    let finishButton = null;
    let examButton = null;
    let continueButton = null;
    let isQuestion = this.readScormQuestion() !== null;

    for (const doc of this.getDocuments()) {
      if ([...doc.querySelectorAll('.acc-shadow-dom :is(input[type="radio"], input[type="checkbox"], [role="radio"], [role="checkbox"])')]
        .some(e => this.isShown(e))) isQuestion = true;

      const layers = this.getActiveLayers(doc);
      const docItems = [];
      let isEnding = false;
      let closeButton = null;
      let exitButton = null;
      for (const element of layers.flatMap(layer => [...layer.querySelectorAll('.slide-object.shown.cursor-hover')])) {
        if (element.matches('.slide-object-video') || !this.isShown(element)) continue;
        if (element.parentElement.closest('.slide-object.cursor-hover')) continue;
        const shownText = this.getTextShapes(element).map(shape => this.getShapeText(shape)).find(Boolean);
        // Entries may also be plain images or icons
        const text = shownText ?? (this.getShapeText(element) || 'image');

        const label = text.toLocaleLowerCase('tr').replace(/[^\p{L}\s]/gu, '').trim();
        const control = { element, text, isImage: !shownText, key: `${this.getSlideId()}/${element.dataset.modelId}` };
        const isShort = label.split(' ').length <= 3;
        if (isShort && /(^|\s)(sınav[ıa]?|testi?|teste)(\s|$)/.test(label)) examButton ??= control;
        else if (isShort && (/(^|\s)(bitir|tamamla|sonlandır)$/.test(label)
          || /^(eğitim|kurs|ders)\S* (kapat|çık|çıkış)$/.test(label))) finishButton ??= control;
        else if (answerLabels.includes(label)) isQuestion = true;
        else if (/^((pencere|sayfa|ekran)\S* )?kapat$/.test(label)) closeButton ??= control;
        else if (/^(çık|çıkış)$/.test(label)) exitButton ??= control;
        else if (continueLabels.includes(label)) continueButton ??= control;
        else if (isShort && isReplay(label)) isEnding = true;
        else if (!ignoredLabels.includes(label)) docItems.push(control);
      }
      // Next to a replay button, or on the slide itself once everything is watched, it closes the
      // course. Otherwise it closes only an explanation.
      if ((closeButton ?? exitButton)?.element.closest('.base-layer') && this.isCourseWatched()) isEnding = true;
      if (isEnding) finishButton ??= closeButton ?? exitButton;
      else continueButton ??= closeButton;
      // Several choices next to a question sentence are answers, not a menu
      const texts = layers.flatMap(layer => this.getTextShapes(layer))
        .filter(shape => !shape.closest('.cursor-hover')).map(shape => this.getShapeText(shape));
      // ... unless the slide says to click them to learn more
      const isMenu = texts.some(text => /(öğrenmek|görmek|incelemek|izlemek).*tıkla/i.test(text)
        && !/cevap|yanıt|seçenek|şık|doğru/i.test(text));
      if (docItems.length > 1 && !isMenu && texts.some(text => text.endsWith('?'))) isQuestion = true;
      const docEntries = this.removeStackedItems(docItems);
      this.markTickedItems(docEntries, layers);
      items.push(...docEntries);
    }
    return { items, continueButton, isQuestion, finishButton, examButton };
  }

  // Marks the entries the slide itself shows a tick for: each tick belongs to the closest entry
  markTickedItems(items, layers) {
    const getCenter = element => {
      const box = element.getBoundingClientRect();
      return { x: box.left + box.width / 2, y: box.top + box.height / 2, size: Math.hypot(box.width, box.height) };
    };
    const ticks = layers.flatMap(layer => [...layer.querySelectorAll('.slide-object.shown')])
      .filter(e => /\b(correct|check ?mark|tick)\b/i.test(e.dataset.accText) && this.isShown(e)).map(getCenter);
    const entries = items.map(item => ({ item, ...getCenter(item.element) }));
    for (const tick of ticks) {
      const distance = entry => Math.hypot(entry.x - tick.x, entry.y - tick.y);
      const [closest] = [...entries].sort((a, b) => distance(a) - distance(b));
      if (closest && distance(closest) <= closest.size) closest.item.isTicked = true;
    }
  }

  isVisited({ element, key, isTicked }) {
    return this.scorm.visited.has(key)
      || (isTicked && !this.scorm.ignoredTicks.has(this.getSlideId()))
      || [...element.querySelectorAll('.slide-object.shown')].some(e => /checkmark/i.test(e.dataset.accText));
  }

  // The content's own "next" button, or null if it is not available
  findNextButton() {
    const icon = this.getDocuments().map(doc => doc.querySelector('.next-icon')).find(Boolean);
    const element = icon?.closest('button, [role="button"], .cs-button') ?? icon?.closest('.view-content');
    if (!element || element.getClientRects().length === 0) return null;
    const disabled = element.disabled || element.getAttribute('aria-disabled') === 'true'
      || element.classList.contains('cs-disabled');
    return disabled ? null : element;
  }

  // Layers opened by the last click that are still open. The slide only counts an entry as watched
  // when its layer closes by itself, so nothing else may be clicked until then.
  getOpenedLayers() {
    const { opened } = this.scorm;
    if (!opened) return [];
    const layers = opened.layers.filter(layer => layer.isConnected && layer.matches('.shown'));
    // Some layers stay open until something else is clicked: go on shortly after their narration,
    // or after a longer wait if they play nothing
    const played = [...opened.media.values()];
    const seconds = played.reduce((sum, duration) => sum + duration, 0) + (played.length > 0 ? 3 : 15);
    if (layers.length > 0 && Date.now() - opened.since < seconds * 1000) return layers;
    this.scorm.opened = null;
    return [];
  }

  // True if the course counts this slide as complete: "next" was locked here and is available now,
  // or the course is known to lock slides and this one is already open
  isSlideUnlocked(items) {
    const { scorm } = this;
    const slide = this.getSlideId();
    const now = Date.now();
    if (!this.findNextButton()) {
      if (!scorm.lockedSince.has(slide)) scorm.lockedSince.set(slide, now);
      scorm.unlockedSince.delete(slide);
      return false;
    }
    if (!scorm.unlockedSince.has(slide)) scorm.unlockedSince.set(slide, now);
    // The button may change shortly while a slide loads
    const wasLocked = now - (scorm.lockedSince.get(slide) ?? Infinity) >= 3000;
    if (wasLocked) scorm.usesLock = true;
    const isOpen = scorm.usesLock && now - scorm.unlockedSince.get(slide) >= 3000;
    const isPending = items.some(item => !this.isVisited(item));
    const hasTicks = items.some(item => item.isTicked);
    if (isPending && (hasTicks || !wasLocked)) return false;
    return (wasLocked || isOpen) && (scorm.attempts.get(slide) ?? 0) < 3;
  }

  canLeaveNow() {
    const { items, isQuestion } = this.getScormControls();
    return !isQuestion && this.isSlideUnlocked(items);
  }

  // True if the video ended early because of a jump and the slide is still locked
  // although the video's full time has passed
  needsReplay(slide) {
    const { finished, replayed } = this.scorm;
    return finished?.slide === slide && finished.hasJumped && !replayed.has(slide)
      && finished.video.isConnected && !this.isSlideAudio(finished.video)
      && finished.video.duration > this.noSeekDuration
      && !this.findNextButton() && Date.now() > finished.fullEnd + 5000;
  }

  // Slides in the content's own menu. The player's speed menu also has .cs-listitem rows,
  // but without .listitem.
  getMenuRows() {
    return this.getDocuments().flatMap(doc => [...doc.querySelectorAll('.cs-listitem.listitem')]);
  }

  // True if every slide in the menu has its tick, or if there is no menu
  isCourseWatched() {
    return this.getMenuRows().every(row => row.matches('.cs-viewed, .cs-complete, .cs-selected'));
  }

  // Storyline replaces the content with a goodbye page when the course ends
  isCourseClosed() {
    return this.getDocuments().some(doc => /\/goodbye\.html$/.test(doc.location?.pathname ?? ''));
  }

  // Closes the course window, unless the LMS shows a warning
  async closeCourse(isActive) {
    this.setStatus('Course finished, closing the window');
    // Give the LMS time to save the result
    const isRejected = await this.waitFor(() => this.isTimeRejected(), isActive, 5000);
    if (!isActive()) return;
    if (isRejected) this.setStatus('The LMS says too little time was spent, stay longer in the course', 'error');
    else window.close();
  }

  // The course page this player was opened from, or null
  getCoursePage() {
    try {
      return window.opener?.document ?? null;
    } catch {
      return null; // Opened from another site
    }
  }

  // Minimum time (ms) of this part, read from the course page behind the player.
  // total: the whole part, left: what was still needed when the player was opened.
  // Returns null if it is not known.
  readMinimumTime() {
    const page = this.getCoursePage();
    const row = [...(page?.querySelectorAll('.unit-info') ?? [])]
      .find(e => cleanText(e.querySelector('.unit-info-title')?.textContent) === cleanText(document.title));
    if (!row) return null;
    const parse = text => {
      const hours = Number(text.match(/(\d+) sa/i)?.[1] ?? 0);
      const minutes = Number(text.match(/(\d+) d/i)?.[1] ?? 0);
      return (hours * 60 + minutes) * 60000;
    };
    const total = parse(cleanText(row.querySelector('.min-time-text')?.textContent));
    if (this.readRow(row).isCompleted) return { total, left: 0 };

    // A part that was already started shows "... min. 17 dakika daha süre geçirmen gerekiyor",
    // and no longer shows it once the time is over
    const isSelected = row.matches('.selected');
    const match = isSelected && cleanText(page.body.textContent).match(/min\.? ((?:\d+ sa\S* ?)?(?:\d+ d\S+)?) ?daha süre/i);
    const isStarted = /clock_loader/.test(row.querySelector('.unit-info-right-block')?.textContent);
    const left = match ? parse(match[1]) : isSelected && isStarted ? 0 : total;
    return { total: Math.max(total, left), left };
  }

  // Logs why the minimum time could not be read
  reportMinimumTime() {
    if (!this.isScormPage() && !this.isPlayerPage()) return;
    const page = this.getCoursePage();
    console.warn('[MINIMUM] not found ' + JSON.stringify({
      hasOpener: window.opener !== null,
      isReadable: page !== null,
      title: cleanText(document.title),
      parts: [...(page?.querySelectorAll('.unit-info-title') ?? [])].map(e => cleanText(e.textContent)),
    }, null, 1));
  }

  // Shows how much of the minimum time has passed. The LMS counts it while the player is open.
  updateMinimumTime() {
    const { minimum } = this;
    const find = id => this.panel.querySelector('#ext-minimum' + id);
    find('').hidden = !(this.isScormPage() || this.isPlayerPage()) || minimum?.total === 0;
    find('-manual').hidden = minimum !== null && !minimum.isManual;

    const spent = minimum ? Math.min(minimum.total, minimum.total - minimum.left + Date.now() - performance.timeOrigin) : 0;
    const percent = minimum?.total ? (Math.floor(spent / minimum.total * 1000) / 10) + '%' : '';
    find('-time').textContent = minimum ? `${this.formatTime(spent / 1000)} / ${this.formatTime(minimum.total / 1000)}` : 'bulunamadı';
    find('-percent').textContent = percent;
    find('-progress').style.width = percent || '0%';

    const note = find('-note');
    note.hidden = !minimum?.total || this.getTimeLeft() > 0;
    note.textContent = this.isFinished ? 'Mecburi süre tamamlandı, eğitim kapatılabilir' : 'Mecburi süre tamamlandı, eğitim devam ediyor';
  }

  // Seconds until the minimum time is over, plus minimumExtraWait.
  // Infinity if the minimum time is not known: then only the user may close the course.
  getTimeLeft() {
    if (!this.minimum) return Infinity;
    if (!this.minimum.left) return 0;
    return Math.max(0, (performance.timeOrigin + this.minimum.left + this.minimumExtraWait * 1000 - Date.now()) / 1000);
  }

  // The LMS refuses completion if less time was spent than it expects
  isTimeRejected() {
    const message = document.querySelector('#EEPErrorScreenTooLessTime');
    return message !== null && this.isShown(message);
  }

  // Leaves out an icon lying on another entry, both open the same thing
  removeStackedItems(items) {
    const boxes = items.map(item => ({ item, box: item.element.getBoundingClientRect() }));
    const area = ({ box }) => box.width * box.height;
    const isOn = (a, b) => {
      const x = a.box.left + a.box.width / 2;
      const y = a.box.top + a.box.height / 2;
      return a !== b && area(b) > area(a) && x > b.box.left && x < b.box.right && y > b.box.top && y < b.box.bottom;
    };
    // An entry with many others on it is a background
    const covers = boxes.filter(b => boxes.filter(a => isOn(a, b)).length <= 2);
    return boxes.filter(a => !a.item.isImage || !covers.some(b => isOn(a, b))).map(({ item }) => item);
  }

  // Clicks a slide object. Returns true if it really opened something: media started, a layer
  // opened or closed, the slide changed or the button went away. Other changes do not count,
  // the slide's own animations cause them too.
  async clickSlideObject(element, isActive) {
    const getLayers = () => this.getDocuments().flatMap(doc => [...doc.querySelectorAll('.slide-layer.shown')]);
    const slide = this.getSlideId();
    const layers = getLayers();
    const isOpened = () => {
      const current = getLayers();
      return this.findPlayingMedia() !== null || this.getSlideId() !== slide
        || current.length !== layers.length || current.some((layer, i) => layer !== layers[i])
        || !element.isConnected || !this.isShown(element);
    };
    const rememberLayers = () => {
      if (this.getSlideId() !== slide) return;
      const opened = getLayers().filter(layer => !layers.includes(layer));
      this.scorm.opened = { layers: opened, since: Date.now(), media: new Map() };
    };
    const doc = element.ownerDocument;

    // Storyline keeps a real button for screen readers
    const button = doc.getElementById('acc-' + element.dataset.modelId);
    if (button) {
      button.click();
      if (await this.waitFor(isOpened, isActive, 2000)) {
        rememberLayers();
        return true;
      }
      if (!isActive()) return false;
    }

    const view = doc.defaultView;
    const target = element.querySelector('svg .eventable path') ?? element;
    const rect = element.getBoundingClientRect();
    const options = {
      bubbles: true, cancelable: true, view, button: 0,
      clientX: rect.left + rect.width / 2, clientY: rect.top + rect.height / 2,
    };
    for (const type of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']) {
      const Type = type.startsWith('pointer') ? view.PointerEvent : view.MouseEvent;
      target.dispatchEvent(new Type(type, options));
    }
    if (!(await this.waitFor(isOpened, isActive, 2000))) return false;
    rememberLayers();
    return true;
  }

  // Goes through buttons, menus and the "next" button until there is a video to play.
  // Returns null only if the session is cancelled.
  async findNextScormVideo(isActive) {
    const { scorm } = this;
    const canTry = key => (scorm.attempts.get(key) ?? 0) < 3;
    const addAttempt = key => scorm.attempts.set(key, (scorm.attempts.get(key) ?? 0) + 1);

    let waitingSince = Date.now();
    let isReported = false;
    let lastState = null;
    let stableSince = Date.now();
    while (isActive()) {
      this.watchDetachedMedia();
      let { items, continueButton, isQuestion, finishButton, examButton } = this.getScormControls();
      if (this.isAuto() && !isQuestion && this.isSlideUnlocked(items)) {
        await this.pressNext(isActive);
        continue;
      }

      const playing = this.findPlayingMedia();
      if (playing) {
        if (Number.isFinite(playing.duration)) scorm.opened?.media.set(playing.currentSrc, playing.duration);
        return playing;
      }

      const slide = this.getSlideId();
      if (items.length > 0) scorm.menuSlides.add(slide);

      // Menus may appear late or one entry at a time: only move on when the slide has settled
      const state = this.getScormState();
      if (state !== lastState) stableSince = Date.now();
      lastState = state;
      const isSettled = Date.now() - stableSince >= 3000;

      if (isQuestion) {
        this.setStatus('Question: waiting for your answer', 'wait');
        await this.delay(500);
        continue;
      }

      const openedLayers = this.getOpenedLayers();
      if (openedLayers.length > 0) {
        // Only the layer's own buttons may be used
        const isInside = control => openedLayers.some(layer => layer.contains(control.element));
        // An icon in a layer may be its close button: leave it until the layer has settled
        items = items.filter(control => isInside(control) && (!control.isImage || isSettled));
        if (continueButton && !isInside(continueButton)) continueButton = null;
        if (items.length === 0 && !continueButton && !this.findWaitingVideo()) {
          this.setStatus('Waiting for the explanation to finish');
          await this.delay(500);
          continue;
        }
      }

      const unvisited = items.filter(i => !this.isVisited(i));
      const item = unvisited.find(i => canTry(i.key));
      const canContinue = continueButton && canTry(continueButton.key) && (isSettled || !scorm.menuSlides.has(slide));
      const control = item ?? (canContinue ? continueButton : null);
      if (control) {
        this.setStatus(`Clicking: ${control.text}`);
        await this.delay(300);
        // Something may have started or changed in the meantime
        if (!isActive() || this.findPlayingMedia() || !control.element.isConnected || !this.isShown(control.element)) continue;
        if (this.getScormControls().isQuestion) continue;
        if (await this.clickSlideObject(control.element, isActive)) {
          if (item) scorm.visited.add(item.key);
        } else {
          addAttempt(control.key);
          console.log(`[SCORM] "${control.text}" did not open, attempt ${scorm.attempts.get(control.key)}`);
        }
        await this.delay(500); // Let the slide or the layer open
        waitingSince = Date.now();
        isReported = false;
        continue;
      }

      const waiting = this.findWaitingVideo();
      if (waiting) return waiting;

      // Leave a slide when its video has ended or its menu is done, and not while an entry is still open.
      // A slide with nothing to play or click gets a longer wait.
      const isMenuOpen = scorm.menuSlides.has(slide) && items.length === 0;
      const canLeave = isSettled && !isMenuOpen && unvisited.length === 0;
      const isDone = scorm.finished?.slide === slide || scorm.menuSlides.has(slide) || Date.now() - stableSince >= 10000;
      const next = isDone && canLeave && openedLayers.length === 0 && canTry(slide) ? this.findNextButton() : null;
      if (next) {
        await this.pressNext(isActive);
        continue;
      }

      if (items.some(item => item.isTicked) && !this.findNextButton() && !scorm.ignoredTicks.has(slide)
        && Date.now() - stableSince >= 10000) {
        scorm.ignoredTicks.add(slide);
        continue;
      }

      if (this.needsReplay(slide)) {
        const { video } = scorm.finished;
        scorm.replayed.add(slide);
        scorm.finished = null;
        console.log('[SCORM] the slide did not accept the jump, playing the video in full');
        // The content's own replay button also restarts the slide's clock
        const replay = this.getDocuments().map(doc => doc.querySelector('#reset')).find(e => e && this.isShown(e));
        if (replay) {
          replay.click();
          await this.delay(1000);
          continue;
        }
        video.currentTime = 0;
        return video;
      }

      // The course is never finished or closed before the minimum time is over, in any mode
      const timeLeft = this.getTimeLeft();
      const isClosed = this.isCourseClosed();
      const hasMenu = this.getMenuRows().length > 0;
      this.isFinished = isClosed || (this.isCourseWatched() && unvisited.length === 0 && openedLayers.length === 0
        && (finishButton !== null || (hasMenu && isSettled && !examButton && !this.findNextButton())));
      if (isClosed && timeLeft === 0) {
        await this.closeCourse(isActive);
        return null;
      }
      if (finishButton && this.isFinished && timeLeft === 0 && canTry(finishButton.key)) {
        this.setStatus(`Clicking: ${finishButton.text}`);
        const isClicked = await this.clickSlideObject(finishButton.element, isActive);
        if (!isClicked) addAttempt(finishButton.key);
        await this.delay(500);
        continue;
      }

      if (this.isTimeRejected()) this.setStatus('The LMS says too little time was spent, stay longer in the course', 'error');
      else if (finishButton && !this.isCourseWatched()) this.setStatus('Some slides in the menu are not completed yet', 'wait');
      else if (this.isFinished && timeLeft === Infinity) this.setStatus('Mecburi süre bulunamadı: dakikayı girin ya da eğitimi kendiniz kapatın', 'wait');
      else if (this.isFinished && timeLeft > 0) this.setStatus(`Tümü izlendi, mecburi süre bekleniyor: ${this.formatTime(timeLeft)} kaldı`, 'wait');
      else if (this.isFinished) this.setStatus('Tümü izlendi');
      else if (examButton) this.setStatus(`Click "${examButton.text}" yourself when you are ready`, 'wait');
      else if (unvisited.length > 0) this.setStatus(`Could not open "${unvisited[0].text}", click it manually`, 'error');
      else this.setStatus('Waiting for the slide, continue manually if it does not move');
      if (!isReported && Date.now() - waitingSince > 5000) {
        isReported = true;
        this.reportScorm();
      }
      await this.delay(500);
    }
    return null;
  }

  // Clicks the content's own "next" button and waits for the slide to change
  async pressNext(isActive) {
    const { attempts } = this.scorm;
    const slide = this.getSlideId();
    const before = this.getScormState();
    const isChanged = () => (slide ? this.getSlideId() !== slide : this.getScormState() !== before);
    this.findNextButton()?.click();
    this.setStatus('Preparing next video');
    if (await this.waitFor(isChanged, isActive, 10000)) await this.delay(700);
    else attempts.set(slide, (attempts.get(slide) ?? 0) + 1);
  }

  // Logs what is on the slide, to find out why it does not move
  reportScorm() {
    const docs = this.getDocuments();
    const media = [...docs.flatMap(doc => [...doc.querySelectorAll('video, audio')]), ...this.detachedMedia];
    console.log('[SCORM] waiting ' + JSON.stringify({
      slide: this.getSlideId(),
      media: media.map(v => ({
        tag: v.localName, src: (v.currentSrc || v.src).slice(-40), time: v.currentTime, duration: v.duration,
        paused: v.paused, ended: v.ended, connected: v.isConnected, object: v.closest('.slide-object')?.className.trim(),
      })),
      layers: docs.flatMap(doc => [...doc.querySelectorAll('.slide-layer.shown')]).map(layer => ({
        z: layer.style.zIndex,
        objects: [...layer.querySelectorAll('.slide-object.shown')]
          .map(e => `${cleanText(e.className)} [${e.dataset.modelId}] ${e.dataset.accText}`),
      })),
      blockedFrames: docs.flatMap(doc => [...doc.querySelectorAll('iframe, frame')])
        .filter(frame => { try { return !frame.contentDocument; } catch { return true; } }).map(frame => frame.src),
    }, null, 1));
  }

  async runScorm(isActive) {
    this.detachVideo(); // Nothing to keep playing until the next video is found
    const video = await this.findNextScormVideo(isActive);
    if (!video) return;
    this.playVideo(video);

    this.runSeekPlan(video, isActive).catch(err => this.handleError(err, isActive));

    // Start over if the slide is changed by hand before the video ends, or already counts as complete
    await this.waitFor(() => !this.getVideos().includes(video)
      || (this.isAuto() && this.canLeaveNow()), isActive, Infinity);
    if (isActive()) this.run();
  }

  // Player pages: clicks the "next" button after the plan's last wait.
  // Returns false if there is nothing left to wait for.
  async goToNextPage(isActive) {
    const getPage = () => document.querySelector('#pageCount2')?.textContent.trim() ?? '';
    const page = getPage();
    const [current, total] = page.split('/').map(Number);

    await this.delay(this.getSleepMs(100));
    if (!isActive()) return false;

    if (total > 0 && current >= total) {
      clearInterval(this.intervalId);
      this.isFinished = true;
      this.setStatus('All pages completed');
      return false;
    }

    const isVisible = element => {
      const style = element && getComputedStyle(element);
      return style && style.display !== 'none' && style.visibility !== 'hidden';
    };
    const button = await this.waitFor(() => {
      const next = document.querySelector('#nextShine');
      return getPage() !== page || isVisible(next) ? next : null;
    }, isActive);
    if (!isActive()) return false;

    // Do not skip a page if it has already changed
    if (getPage() !== page) return true;
    if (button) {
      button.click();
    } else {
      this.setStatus('Next button not available, continue manually', 'error');
    }
    return true;
  }

  delay(ms) {
    return new Promise(resolve => {
      setTimeout(resolve, ms); // Also counts if the worker is not available or starts late
      if (!this.timerWorker) return;
      const id = this.lastTimerId = (this.lastTimerId ?? 0) + 1;
      this.timers.set(id, resolve);
      this.timerWorker.postMessage({ id, ms });
    });
  }

  async init() {
    const isActive = this.newSession();
    try {
      await this.waitFor(() => document.readyState === 'complete', isActive, Infinity);
      await this.waitFor(
        () => document.querySelector('.collapse-panel-title, .activity-content-menu .unit-info, .ScrollbarsCustom-Content .unit-info, #treeItemContainer, .exam-page-content, #IcerikFrame'),
        isActive, 30000
      );
      if (!isActive()) return;
      if (this.isExamPage()) { // Do not navigate away from an exam
        this.setStatus('Question page');
        return;
      }
      if (this.isScormPage()) {
        this.run();
        return;
      }
      await this.delay(1000);
      await this.openCollapsibles(isActive);
      await this.delay(1000);

      const found = await this.waitFor(() => {
        this.getContentList();
        return this.contents.length > 0;
      }, isActive);
      if (!isActive()) return;
      if (!found) {
        this.setStatus('Content list not found', 'error');
        return;
      }

      // On player pages continue from the page that is already open
      if (!this.isPlayerPage()) this.switchToIncompleteContent();
      console.log('Nebuchadnezzar ready.', this.contents);
      this.setStatus('Ready');

      await this.delay(2000);
      if (isActive()) this.run();
    } catch (err) {
      this.handleError(err, isActive);
    }
  }

  async run() {
    const isActive = this.newSession();
    this.isStopped = false;
    if (this.isExamPage()) {
      this.setStatus('Question page');
      return;
    }
    try {
      if (this.isScormPage()) {
        await this.runScorm(isActive);
        return;
      }
      this.startModalCloser();

      let content = await this.waitFor(() => this.getSelectedContent(), isActive);
      if (!isActive()) return;
      if (!content) {
        this.setStatus('Selected content not found', 'error');
        return;
      }

      if (content.isCompleted && !this.isPlayerPage()) {
        const next = this.switchToIncompleteContent();
        if (!next) {
          clearInterval(this.intervalId);
          this.setStatus('All videos completed');
          return;
        }
        this.setStatus('Switching to next video');
        content = await this.waitFor(() => {
          const selected = this.getSelectedContent();
          return selected?.title === next.title ? selected : null;
        }, isActive);
        if (!isActive()) return;
        if (!content) {
          this.setStatus('Next video could not be opened', 'error');
          return;
        }
        // Let the page replace the previous video
        await this.delay(2000);
      }

      let video = await this.waitFor(() => this.findVideo(), isActive);
      if (!isActive()) return;
      if (!video) {
        // It may load late, above all while the window is in the background
        this.setStatus('Waiting for a video, continue manually if none appears', 'wait');
        await this.waitFor(() => this.findVideo() || this.isExamPage(), isActive, Infinity);
        if (!isActive()) return;
        video = this.findVideo();
      }
      if (!video) {
        this.setStatus('Question page');
        return;
      }

      this.playVideo(video);

      const completed = await this.runSeekPlan(video, isActive);
      if (!completed && isActive() && !video.isConnected) {
        this.run(); // The page replaced the video, start over with the new one
      }
    } catch (err) {
      this.handleError(err, isActive);
    }
  }

  handleError(err, isActive) {
    console.error('Nebuchadnezzar error:', err);
    if (isActive()) this.setStatus('Error: ' + err.message, 'error');
  }

  // Closes evaluation modals
  startModalCloser() {
    clearInterval(this.intervalId);
    this.intervalId = setInterval(() => {
      if (this.isExamPage()) return; // Never click buttons during an exam
      document.querySelector('button.ant-modal-close')?.click();
      document.querySelector('.task-process.unit-box-actions button')?.click();
      document.querySelector('.ant-modal .actions button')?.click();
    }, 2000);
  }

  // Reads the question on a scorm slide. Options are groups holding a letter shape and a text shape.
  readScormQuestion() {
    const getText = shape => this.getShapeText(shape);
    const getShapes = root => this.getTextShapes(root);
    const isLetter = text => /^\p{Lu}$/u.test(text);

    for (const doc of this.getDocuments()) {
      const options = [];
      for (const group of doc.querySelectorAll('.slide-object-stategroup.shown')) {
        const shapes = getShapes(group);
        const letter = shapes.map(getText).find(isLetter);
        const text = shapes.map(getText).find(t => t && !isLetter(t));
        if (letter && text) options.push({ group, letter, text });
      }
      if (options.length < 2) continue;
      options.sort((a, b) => a.letter.localeCompare(b.letter));

      // The question is the text above the options: prefer one with a question mark, then the longest
      const top = Math.min(...options.map(o => o.group.getBoundingClientRect().top));
      const [question] = getShapes(doc)
        .filter(shape => !shape.closest('.slide-object-stategroup, .cursor-hover')
          && shape.getBoundingClientRect().top < top)
        .map(getText)
        .sort((a, b) => b.includes('?') - a.includes('?') || b.length - a.length);
      if (question) return { question, answers: options.map(o => `${o.letter}: ${o.text}`) };
    }
    return null;
  }

  // Name of the course, and of its part that is open in a player. The course page shows the name as
  // heading. The players have the part as window title and were opened from the course page.
  getCourseName() {
    const readHeading = doc => cleanText(doc?.querySelector('.activity-detail h3')?.textContent);
    const course = readHeading(document) || readHeading(this.getCoursePage());
    const title = cleanText(document.title);
    if (!course) return title;
    const isPart = (this.isScormPage() || this.isPlayerPage()) && title && title !== course;
    return isPart ? `${course} / ${title}` : course;
  }

  showQuestion(question, answers) {
    this.$textarea.value = `Soru: ${question}\nCevaplar:\n${answers.join('\n')}\nEğitim: ${this.getCourseName()}\n${this.questionNote}\n`;
    this.setStatus('Question collected');
  }

  // Reads the question on an exam page. Options are either ant-design radio/checkbox labels
  // or .option-section rows with a separate letter.
  readExamQuestion() {
    const getText = element => cleanText(element?.textContent);
    for (const doc of this.getDocuments()) {
      const text = [...doc.querySelectorAll(':is(.exam-page-content, .exam-page-question-container) .question-text')]
        .find(element => this.isShown(element));
      const page = text?.closest('.exam-page-question-container') ?? text?.closest('.exam-page-content');
      if (!page) continue;

      const question = getText(text);
      let answers = [...page.querySelectorAll('.option-section')].map((row, i) => {
        const letter = getText(row.querySelector('[class*="option-letter"]')) || String.fromCharCode(65 + i);
        return `${letter}: ${getText(row.querySelector('label'))}`;
      });
      if (answers.length === 0) {
        answers = [...page.querySelectorAll('label.ant-radio-wrapper, label.ant-checkbox-wrapper')].map((label, i) => {
          const answer = getText(label);
          const match = answer.match(/^(\p{Lu})[.)]\s*(.*)$/u);
          return match ? `${match[1]}: ${match[2]}` : `${String.fromCharCode(65 + i)}: ${answer}`;
        });
      }
      if (question && answers.length > 0) return { question, answers };
    }
    return null;
  }

  readQuestion() {
    return this.readExamQuestion() ?? this.readScormQuestion();
  }

  // Writes the question on the screen to the Data field
  collectQuestion() {
    const found = this.readQuestion();
    if (found) this.showQuestion(found.question, found.answers);
    else this.setStatus('Question not found', 'error');
    this.collectedQuestion = JSON.stringify(found);
    this.updateQuestionAlert();
  }

  // Lets the "Soruyu Al" button blink until the question on the screen has been collected
  updateQuestionAlert() {
    const found = this.readQuestion();
    const isNew = found !== null && JSON.stringify(found) !== this.collectedQuestion;
    if (isNew && !this.panel.classList.contains('ext-has-question')) {
      this.setStatus('New question on the screen', 'wait');
      this.panel.querySelector('details').open = true;
      const content = this.panel.querySelector('.ext-content');
      content.scrollTop = content.scrollHeight; // The button may be out of sight in a small window
    }
    this.panel.classList.toggle('ext-has-question', isNew);
  }

  async copyData() {
    if (!this.$textarea.value) {
      this.setStatus('Nothing to copy', 'error');
      return;
    }
    let copied = true;
    try {
      await navigator.clipboard.writeText(this.$textarea.value);
    } catch (err) {
      console.warn('Clipboard error:', err);
      this.$textarea.select();
      copied = document.execCommand('copy');
    }
    this.setStatus(copied ? 'Copied' : 'Copy failed, use Ctrl+C', copied ? 'run' : 'error');
  }

  stop() {
    this.newSession(); // Cancels everything in progress
    this.isStopped = true;
    clearInterval(this.intervalId);

    const video = this.video ?? this.findVideo();
    this.detachVideo();
    video?.pause();
    this.setStatus(video ? 'Video paused' : 'Stopped', 'wait');
  }

}

console.log("Nebuchadnezzar started.");
const panel = new extPanel();
})();