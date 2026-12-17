(function () {
  'use strict';

  const CARDS = window.CARDS;
  const BASE = window.ASSET_BASE;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  const figURL = (id) => BASE + 'fig/' + id + '.webp';
  const guideURL = (id) => BASE + 'guide/' + id + '.webp';

  /* 闪电装饰：公共元素，用内联 SVG 生成，零额外请求 */
  const BOLT = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 84">' +
    '<path d="M40 3 L9 46 L29 46 L17 81 L52 34 L31 34 Z" fill="none" stroke="#3b3586" stroke-width="4.5" stroke-linejoin="round"/></svg>'
  );

  /* ---------- 视图切换 ---------- */
  const views = { portal: $('#view-portal'), home: $('#view-home'), play: $('#view-play'), random: $('#view-random') };
  const TITLES = { portal: '小应用合集', home: '扭扭乐 · 16 种造型挑战' };
  function showView(name) {
    Object.keys(views).forEach((k) => views[k].classList.toggle('is-hidden', k !== name));
    document.title = TITLES[name] || TITLES.home;
    if (name !== 'play' && name !== 'random') closeHelp();
  }

  /* ---------- 卡片渲染：公共卡框 + 图形 + 文本组合 ---------- */
  function renderCard(box, card) {
    const stars = '★'.repeat(card.stars || 1);
    box.innerHTML =
      '<div class="card-board">' +
        '<div class="card-label"><span class="deco">✦</span><span class="txt">' + card.name + '</span></div>' +
        '<div class="card-bolt bolt-tr" style="background-image:url(\'' + BOLT + '\')"></div>' +
        '<div class="card-bolt bolt-bl" style="background-image:url(\'' + BOLT + '\')"></div>' +
        '<img class="card-figure" alt="' + card.id + ' ' + card.name + '" src="' + figURL(card.id) + '">' +
        '<div class="card-code"><span class="code">' + card.id + '</span><span class="lv">难度</span><span class="stars">' + stars + '</span></div>' +
      '</div>';
    // 重新触发入场动画
    box.style.animation = 'none';
    void box.offsetWidth;
    box.style.animation = '';
  }

  /* ---------- 首页资源预加载 ---------- */
  function preload(done) {
    const urls = [];
    CARDS.forEach((c) => urls.push(figURL(c.id)));
    CARDS.forEach((c) => urls.push(guideURL(c.id)));
    const total = urls.length;
    let loaded = 0;
    const bar = $('#progress-bar');
    const text = $('#load-text');
    const step = () => {
      loaded++;
      const pct = Math.round((loaded / total) * 100);
      bar.style.width = pct + '%';
      text.textContent = '正在加载资源… ' + pct + '%';
      if (loaded >= total) {
        text.textContent = '加载完毕';
        setTimeout(() => {
          $('#load-area').classList.add('is-hidden');
          $('#home-actions').classList.remove('is-hidden');
        }, 220);
        done && done();
      }
    };
    urls.forEach((u) => {
      const im = new Image();
      im.onload = step;
      im.onerror = step; // 缺图也继续，避免卡死加载流程
      im.src = u;
    });
  }

  /* ---------- 开始玩 ---------- */
  let playIndex = 0;
  function renderPlay() {
    const card = CARDS[playIndex];
    renderCard($('#card-play'), card);
    $('#page-indicator').textContent =
      String(playIndex + 1).padStart(2, '0') + ' / ' + String(CARDS.length).padStart(2, '0');
    $('#btn-prev').disabled = playIndex === 0;              // 首不连续
    $('#btn-next').disabled = playIndex === CARDS.length - 1; // 尾不连续
    currentHelpCard = card;
  }
  $('#btn-play').addEventListener('click', () => { playIndex = 0; renderPlay(); showView('play'); });
  $('#btn-prev').addEventListener('click', () => { if (playIndex > 0) { playIndex--; renderPlay(); } });
  $('#btn-next').addEventListener('click', () => { if (playIndex < CARDS.length - 1) { playIndex++; renderPlay(); } });

  /* ---------- 随机模式 ----------
   * 规则：记录抽中的最近 3 个号码，这 3 个不参与下一场随机；
   *      缺省（初始）时 3 个号码是 14、15、16。
   */
  let recent = [14, 15, 16];
  let randomCard = null;
  $('#btn-random').addEventListener('click', () => {
    recent = [14, 15, 16];
    randomCard = null;
    $('#card-random').classList.add('is-hidden');
    $('#card-random').innerHTML = '';
    $('[data-help="random"]').hidden = true;
    $('#recent-hint').classList.add('is-hidden');
    $('#btn-draw').textContent = '随机卡片';
    showView('random');
  });

  function drawRandomNo() {
    const pool = [];
    for (let i = 1; i <= CARDS.length; i++) if (recent.indexOf(i) === -1) pool.push(i);
    const no = pool[Math.floor(Math.random() * pool.length)];
    recent = [no].concat(recent).slice(0, 3);
    return no;
  }
  $('#btn-draw').addEventListener('click', () => {
    const excluded = recent.slice();               // 本场被排除的 3 个号码
    const no = drawRandomNo();
    randomCard = CARDS[no - 1];
    renderCard($('#card-random'), randomCard);
    $('#card-random').classList.remove('is-hidden');
    $('[data-help="random"]').hidden = false;
    currentHelpCard = randomCard;
    $('#btn-draw').textContent = '再抽一张';
    const hint = $('#recent-hint');
    hint.textContent = '本场排除 ' + excluded.join(' / ') + '　·　最近抽中 ' + recent.join(' / ') + '（不参与下一场）';
    hint.classList.remove('is-hidden');
  });

  /* ---------- 帮助弹窗 ---------- */
  let currentHelpCard = null;
  function openHelp(card) {
    if (!card) return;
    $('#help-title').textContent = card.id + ' ' + card.name + ' · 玩法说明';
    const img = $('#help-img');
    img.alt = card.id + ' ' + card.name + ' 玩法说明';
    img.src = guideURL(card.id);
    $('#help-modal').classList.remove('is-hidden');
  }
  function closeHelp() { $('#help-modal').classList.add('is-hidden'); }
  $$('[data-help]').forEach((b) => b.addEventListener('click', () => openHelp(currentHelpCard)));
  $$('[data-close-help]').forEach((b) => b.addEventListener('click', closeHelp));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeHelp();
    if ($('#view-play').classList.contains('is-hidden') === false) {
      if (e.key === 'ArrowLeft') $('#btn-prev').click();
      if (e.key === 'ArrowRight') $('#btn-next').click();
    }
  });

  /* ---------- 返回：扭扭乐主页回聚合主页，其余回扭扭乐主页 ---------- */
  $$('[data-back]').forEach((b) => b.addEventListener('click', () => showView(b.dataset.back || 'home')));

  /* ---------- 聚合主页 → 扭扭乐主页（首次进入时开始预加载资源） ---------- */
  let preloadStarted = false;
  $('#btn-enter-niuniule').addEventListener('click', () => {
    showView('home');
    if (!preloadStarted) { preloadStarted = true; preload(); }
  });

  /* ---------- 启动：先停在聚合主页 ---------- */
  showView('portal');
})();
