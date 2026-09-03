/* ==========================================================================
   TCP/IP Exam Prep Application Scripts
   - Modern Minimal Tech Studio Frame (Sidebar Collapse, Live Progress)
   - Chapter Navigation & Chapter Database
   - Reading Progress Persistence (localStorage)
   - Quick Search Modal (Ctrl+K)
   - Quiz Engine & IPv4 Helper Lab Math
   ========================================================================== */

(function () {
  'use strict';

  /* ---------------- Chapter Database ---------------- */
  var CHAPTERS = [
    { n: 4,  id: 'ch04', th: 'บทนำสู่ Network Layer',          en: 'Introduction to Network Layer', tags: ['แนวคิด', 'Switching', 'Delay'], d: 'Packet vs Circuit switching, Connectionless vs Virtual Circuit, Delay 4 แบบ' },
    { n: 5,  id: 'ch05', th: 'IPv4 Addresses',                  en: 'IPv4 Addresses & Subnetting',   tags: ['คำนวณ', 'Classless', 'Subnet'], d: 'Prefix, Subnet mask, การหา First/Last address, ลำดับการแบ่ง Block' },
    { n: 6,  id: 'ch06', th: 'การส่งและ Forwarding แพ็กเก็ต',    en: 'Forwarding of IP Packets',      tags: ['คำนวณ', 'Routing Table', 'CIDR'], d: 'Longest mask matching, ตารางเราต์แบบ Classless, Address aggregation' },
    { n: 7,  id: 'ch07', th: 'โพรโทคอล IPv4',                   en: 'IPv4 Datagram & Options',       tags: ['คำนวณ', 'Header', 'Fragmentation'], d: 'โครงสร้าง Datagram 20–60 ไบต์, การแตกชิ้นส่วน Fragmentation, HLEN & Offset' },
    { n: 8,  id: 'ch08', th: 'ARP',                             en: 'Address Resolution Protocol',   tags: ['แนวคิด', 'IP to MAC', 'Proxy ARP'], d: 'แปลง IP เป็น MAC address, ARP Request/Reply, Cache timeout, Proxy ARP' },
    { n: 9,  id: 'ch09', th: 'ICMPv4',                          en: 'Internet Control Message Proto', tags: ['แนวคิด', 'Error Report', 'Query'], d: 'Error reporting (5 แบบ), Query messages (Echo, Timestamp, Router Solicitation)' },
    { n: 10, id: 'ch10', th: 'Mobile IP',                       en: 'Mobile IP Architecture',        tags: ['แนวคิด', 'Home/Foreign Agent', 'COA'], d: 'Home Agent, Foreign Agent, Care-of Address, Two-crossing & Triangle routing' },
    { n: 11, id: 'ch11', th: 'Unicast Routing Protocols',       en: 'RIP, OSPF, and BGP',            tags: ['อัลกอริทึม', 'Dijkstra', 'Bellman-Ford'], d: 'Distance Vector (RIP), Link State (OSPF/Dijkstra), Path Vector (BGP)' },
    { n: 12, id: 'ch12', th: 'Multicasting',                    en: 'Multicast Routing & IGMP',      tags: ['คำนวณ', 'RPF/RPB/RPM', 'IGMP'], d: 'Source-based tree vs Group-shared tree, แปลง IP เป็น MAC, DVMRP, MOSPF, PIM' },
    { n: 13, id: 'ch13', th: 'บทนำสู่ Transport Layer',        en: 'Introduction to Transport Layer', tags: ['คำนวณ', 'Sliding Window', 'GBN/SR'], d: 'Port numbers & Socket, Go-Back-N, Selective Repeat, Stop-and-Wait' },
    { n: 14, id: 'ch14', th: 'UDP',                             en: 'User Datagram Protocol',        tags: ['แนวคิด', '8-byte Header', 'Checksum'], d: 'Connectionless & Unreliable, Header 8 ไบต์, Pseudo-header checksum' },
    { n: 15, id: 'ch15', th: 'TCP',                             en: 'Transmission Control Protocol', tags: ['คำนวณ', 'Flow Control', 'Congestion'], d: '3-Way Handshake, Sequence/ACK numbers, Sliding window, Slow Start & Fast Recovery' },
    { n: 16, id: 'ch16', th: 'SCTP',                            en: 'Stream Control Transmission',   tags: ['แนวคิด', 'Multi-streaming', 'Multi-homing'], d: 'Message-oriented, Multi-homing, Multi-streaming, 4-Way Handshake with Cookie' }
  ];

  window.TCPIP_CHAPTERS = CHAPTERS;

  function here() {
    var p = location.pathname.split('/').pop() || 'index.html';
    return p.replace('.html', '');
  }

  /* ---------------- Storage Helpers ---------------- */
  function get(k, d) {
    try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; }
  }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* ---------------- Theme Engine ---------------- */
  var savedTheme = get('tcpip.theme', '');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }

  function cycleTheme() {
    var cur = document.documentElement.getAttribute('data-theme');
    var next = cur === 'dark' ? 'light' : cur === 'light' ? '' : 'dark';
    if (next) {
      document.documentElement.setAttribute('data-theme', next);
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    set('tcpip.theme', next);
    paintThemeBtn();
    window.dispatchEvent(new CustomEvent('tcpip:themechange', { detail: { theme: next } }));
  }

  function paintThemeBtn() {
    var b = document.getElementById('themeBtn');
    if (!b) return;
    var cur = document.documentElement.getAttribute('data-theme');
    b.innerHTML = cur === 'dark' ? '🌙 มืด' : cur === 'light' ? '☀️ สว่าง' : '🌓 ธีม';
  }

  /* ---------------- Sidebar Collapse / Expand ---------------- */
  function initSidebar() {
    var isCollapsed = get('tcpip.sidebar_collapsed', 'false') === 'true';
    var app = document.querySelector('.app');
    if (!app) return;

    if (isCollapsed) {
      app.classList.add('sidebar-collapsed');
    }

    paintSidebarToggleBtn();
  }

  function toggleSidebar() {
    var app = document.querySelector('.app');
    if (!app) return;
    var isCollapsed = app.classList.toggle('sidebar-collapsed');
    set('tcpip.sidebar_collapsed', isCollapsed ? 'true' : 'false');
    paintSidebarToggleBtn();
  }

  function paintSidebarToggleBtn() {
    var btn = document.getElementById('sidebarToggleBtn');
    if (!btn) return;
    var app = document.querySelector('.app');
    var isCollapsed = app && app.classList.contains('sidebar-collapsed');
    btn.innerHTML = isCollapsed ? '⇥ แสดงเมนู' : '⇤ ย่อเมนู';
    btn.setAttribute('title', isCollapsed ? 'ขยายแถบเมนูด้านซ้าย' : 'ย่อแถบเมนูด้านซ้าย');
  }

  /* ---------------- Quick Search Modal ---------------- */
  function buildSearchModal() {
    var modal = document.createElement('div');
    modal.className = 'search-modal';
    modal.id = 'searchModal';
    modal.innerHTML =
      '<div class="search-modal__box">' +
        '<input class="search-modal__input" id="searchInput" type="text" placeholder="พิมพ์ชื่อบท เช่น IPv4, TCP, OSPF, หรือเลขบท..." autocomplete="off">' +
        '<div class="search-modal__list" id="searchList"></div>' +
      '</div>';
    document.body.appendChild(modal);

    var input = document.getElementById('searchInput');
    var list = document.getElementById('searchList');

    function renderList(q) {
      var query = (q || '').trim().toLowerCase();
      var items = [
        { id: '../index', n: '⌂', th: 'หน้าหลัก Study Hub · ศูนย์รวมทุกวิชา', en: 'All Subjects Study Portal & Hub' },
        { id: 'index', n: '—', th: 'หน้าแรก · แผนอ่านและภาพรวม TCP/IP', en: 'Home & Protocol Architecture' },
        { id: 'mindmap', n: '◈', th: 'แผนที่ความคิด · สรุป 13 บทในหน้าเดียว', en: 'Two Mindmaps · Network & Transport' },
        { id: 'quiz', n: '✍', th: 'คลังแบบทดสอบ 13 บท · ข้อสอบท้ายบทครบทุกบท', en: 'Chapter Quizzes & Practice Exams' },
        { id: '../เฉลยข้อสอบ-TCPIP-อ่านง่าย', n: '📝', th: 'เฉลยข้อสอบ TCP/IP · สรุปวิธีคิดแบบย่อ', en: 'Quick Exam Solutions & Formulas' }
      ].concat(CHAPTERS);

      var matched = items.filter(function (it) {
        if (!query) return true;
        var text = (it.n + ' ' + it.th + ' ' + it.en + ' ' + (it.d || '')).toLowerCase();
        return text.indexOf(query) >= 0;
      });

      if (!matched.length) {
        list.innerHTML = '<div style="padding:20px;text-align:center;color:var(--ink-faint)">ไม่พบบทเรียนที่ค้นหา</div>';
        return;
      }

      list.innerHTML = matched.map(function (it) {
        var prog = +get('tcpip.prog.' + it.id, 0);
        var progBadge = prog >= 90 ? ' <span class="prog-pill done">✓ เสร็จ</span>' : (prog > 0 ? ' <span class="prog-pill">' + prog + '%</span>' : '');

        return '<a class="search-item" href="' + (it.id.indexOf('.html') >= 0 ? it.id : it.id + '.html') + '">' +
          '<span class="num">' + (typeof it.n === 'number' ? 'บท ' + it.n : it.n) + '</span>' +
          '<div style="flex:1;min-width:0">' +
            '<div style="font-weight:700;font-size:.92rem">' + it.th + progBadge + '</div>' +
            '<div style="font-size:.76rem;color:var(--ink-faint);font-family:var(--font-mono)">' + it.en + '</div>' +
          '</div>' +
          '<span style="color:var(--ink-faint);font-size:.8rem">→</span>' +
        '</a>';
      }).join('');
    }

    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeSearch();
    });

    input.addEventListener('input', function () {
      renderList(input.value);
    });

    window.openSearch = function () {
      modal.classList.add('is-open');
      input.value = '';
      renderList('');
      setTimeout(function () { input.focus(); }, 50);
    };

    window.closeSearch = function () {
      modal.classList.remove('is-open');
    };

    window.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (modal.classList.contains('is-open')) closeSearch();
        else openSearch();
      } else if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeSearch();
      } else if (e.key === '[' && !e.ctrlKey && !e.metaKey && document.activeElement.tagName !== 'INPUT') {
        toggleSidebar();
      }
    });
  }

  /* ---------------- Reading Progress Tracking ---------------- */
  function initReadingProgress() {
    var progBar = document.querySelector('.topbar__progress');
    var badge = document.getElementById('topProgBadge');
    var cur = here();

    function onScroll() {
      var h = document.documentElement;
      var st = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
      var sh = h.scrollHeight - window.innerHeight;
      var pct = sh > 10 ? Math.min(100, Math.max(0, Math.round((st / sh) * 100))) : (st > 50 ? 100 : 0);

      if (progBar) {
        progBar.style.width = pct + '%';
      }

      if (badge && cur !== 'index') {
        if (pct >= 90) {
          badge.className = 'prog-badge is-done';
          badge.innerHTML = '✓ อ่านจบแล้ว (100%)';
        } else {
          badge.className = 'prog-badge';
          badge.innerHTML = '📖 ' + pct + '%';
        }
      }

      // Persist max progress reached in this chapter
      if (cur && cur.indexOf('ch') === 0) {
        var prevMax = +get('tcpip.prog.' + cur, 0);
        if (pct > prevMax) {
          set('tcpip.prog.' + cur, pct);
          updateRailPills();
        }
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    // Initial run
    onScroll();
  }

  function updateRailPills() {
    CHAPTERS.forEach(function (c) {
      var pill = document.getElementById('rail-prog-' + c.id);
      if (!pill) return;
      var p = +get('tcpip.prog.' + c.id, 0);
      if (p >= 90) {
        pill.className = 'prog-pill done';
        pill.innerHTML = '✓ เสร็จ';
      } else if (p > 0) {
        pill.className = 'prog-pill reading';
        pill.innerHTML = p + '%';
      } else {
        pill.className = 'prog-pill';
        pill.innerHTML = '';
      }
    });
  }

  /* ---------------- Frame: Rail + Topbar ---------------- */
  function buildFrame() {
    var cur = here();
    var rail = document.querySelector('.rail');
    if (!rail) return;

    var nav = '<div class="rail__group">ภาพรวมการเรียน</div>' +
      '<a class="rail__link" href="../index.html" style="font-weight:600"><span class="n">⌂</span><span>หน้าหลัก Study Hub</span></a>' +
      '<a class="rail__link" href="index.html"' + (cur === 'index' ? ' aria-current="page"' : '') +
      '><span class="n">✦</span><span>หน้าแรก · แผนเตรียมสอบ</span></a>' +
      '<a class="rail__link" href="mindmap.html"' + (cur === 'mindmap' ? ' aria-current="page"' : '') +
      '><span class="n">◈</span><span>แผนที่ความคิด 13 บท</span></a>' +
      '<a class="rail__link" href="quiz.html"' + (cur === 'quiz' ? ' aria-current="page"' : '') +
      '><span class="n">✍</span><span>คลังแบบทดสอบ 13 บท</span></a>' +
      '<a class="rail__link" href="../เฉลยข้อสอบ-TCPIP-อ่านง่าย.html"><span class="n">📝</span><span>เฉลยข้อสอบ TCP/IP (เดิม)</span></a>';

    var lastGroup = '';
    CHAPTERS.forEach(function (c) {
      var g = c.n <= 12 ? 'ส่วนที่ 1 — Network Layer' : 'ส่วนที่ 2 — Transport Layer';
      if (g !== lastGroup) {
        nav += '<div class="rail__group">' + g + '</div>';
        lastGroup = g;
      }
      var p = +get('tcpip.prog.' + c.id, 0);
      var pillHtml = p >= 90
        ? '<span class="prog-pill done" id="rail-prog-' + c.id + '">✓ เสร็จ</span>'
        : p > 0
          ? '<span class="prog-pill reading" id="rail-prog-' + c.id + '">' + p + '%</span>'
          : '<span class="prog-pill" id="rail-prog-' + c.id + '"></span>';

      nav += '<a class="rail__link" href="' + c.id + '.html"' +
        (cur === c.id ? ' aria-current="page"' : '') +
        '><span class="n">' + c.n + '</span><span>' + c.th + '</span>' + pillHtml + '</a>';
    });

    rail.innerHTML =
      '<div class="rail__brand"><a href="index.html">' +
        '<div class="rail__badge"><span class="diamond" style="color:var(--accent);font-size:.85rem">✦</span> FLUXLAB PROTOCOLS</div>' +
        '<div class="rail__title">คู่มือเตรียมสอบ TCP/IP</div>' +
        '<div class="rail__sub">Chapter 4 – 16 · Architectural Field Manual</div>' +
      '</a></div>' +
      '<nav class="rail__nav">' + nav + '</nav>' +
      '<div class="rail__foot">' +
        '<button class="btn" id="themeBtn" type="button">🌓 ธีม</button>' +
        '<button class="btn" id="topBtn" type="button">↑ บนสุด</button>' +
      '</div>';

    var scrim = document.createElement('div');
    scrim.className = 'scrim';
    document.body.appendChild(scrim);

    var bar = document.querySelector('.topbar');
    if (bar) {
      var idx = CHAPTERS.findIndex(function (c) { return c.id === cur; });
      var label = idx >= 0
        ? '<span>บทที่ ' + CHAPTERS[idx].n + '</span> · <b>' + CHAPTERS[idx].th + '</b>'
        : cur === 'mindmap'
          ? '<span>แผนที่ความคิด</span> · <b>ภาพรวมทั้ง 13 บทในหน้าเดียว</b>'
          : '<span>TCP/IP Protocol Suite</span> · <b>คู่มือเตรียมสอบกลางภาค</b>';

      var curProg = cur.indexOf('ch') === 0 ? +get('tcpip.prog.' + cur, 0) : 0;
      var badgeHtml = cur.indexOf('ch') === 0
        ? '<span class="prog-badge' + (curProg >= 90 ? ' is-done' : '') + '" id="topProgBadge">' + (curProg >= 90 ? '✓ อ่านจบแล้ว (100%)' : '📖 ' + curProg + '%') + '</span>'
        : '';

      bar.innerHTML =
        '<div class="topbar__progress"></div>' +
        '<button class="btn rail__toggle" id="menuBtn" type="button" aria-label="เปิดเมนู">☰ เมนู</button>' +
        '<button class="btn" id="sidebarToggleBtn" type="button" title="ย่อ/ขยายเมนูด้านซ้าย">⇤ ย่อเมนู</button>' +
        '<div class="topbar__crumb">' + label + '</div>' +
        '<div class="topbar__actions">' +
          badgeHtml +
          '<button class="btn" id="searchBtn" type="button" title="ค้นหา (Ctrl+K)">🔍 ค้นหา <kbd style="font-size:.7rem;opacity:.7">⌘K</kbd></button>' +
        '</div>';
    }

    document.getElementById('themeBtn').addEventListener('click', cycleTheme);
    document.getElementById('topBtn').addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    var stb = document.getElementById('sidebarToggleBtn');
    if (stb) stb.addEventListener('click', toggleSidebar);

    var sb = document.getElementById('searchBtn');
    if (sb) sb.addEventListener('click', window.openSearch);

    var mb = document.getElementById('menuBtn');
    if (mb) {
      mb.addEventListener('click', function () {
        rail.classList.toggle('is-open');
        scrim.classList.toggle('is-open');
      });
      scrim.addEventListener('click', function () {
        rail.classList.remove('is-open');
        scrim.classList.remove('is-open');
      });
    }

    paintThemeBtn();
    initSidebar();
    initReadingProgress();
  }

  /* ---------------- Chapter Pager ---------------- */
  function buildPager() {
    var host = document.querySelector('[data-pager]');
    if (!host) return;
    var cur = here();
    var i = CHAPTERS.findIndex(function (c) { return c.id === cur; });
    if (i < 0) return;
    var prev = i > 0 ? CHAPTERS[i - 1] : null;
    var next = i < CHAPTERS.length - 1 ? CHAPTERS[i + 1] : null;
    host.innerHTML =
      (prev ? '<a href="' + prev.id + '.html"><span class="d">← ย้อนกลับ บทที่ ' + prev.n + '</span><span class="t">' + prev.th + '</span></a>'
            : '<a class="empty" href="#">&nbsp;</a>') +
      (next ? '<a href="' + next.id + '.html"><span class="d">ถัดไป บทที่ ' + next.n + ' →</span><span class="t">' + next.th + '</span></a>'
            : '<a class="empty" href="#">&nbsp;</a>');
  }

  /* ---------------- Quiz Engine ---------------- */
  window.QUIZ_DATA = window.QUIZ_DATA || [];

  window.initQuiz = function (data) {
    if (Array.isArray(data)) {
      window.QUIZ_DATA = data;
      buildQuiz();
    }
  };

  function buildQuiz() {
    var host = document.querySelector('[data-quiz]');
    if (!host) return;
    var rawData = window.QUIZ_DATA || [];
    if (!rawData.length) return;

    // Normalize data format (supports q, a/opts, c/ans, why/explanation)
    var qData = rawData.map(function (item) {
      return {
        q: item.q || item.question || '',
        opts: item.a || item.opts || item.choices || [],
        ans: (item.c !== undefined ? item.c : (item.ans !== undefined ? item.ans : 0)),
        why: item.why || item.explanation || item.exp || ''
      };
    });

    var cur = here();
    var storageKey = 'tcpip.quiz.' + cur;
    var state = { answers: {} };
    try {
      var saved = localStorage.getItem(storageKey);
      if (saved) {
        var parsed = JSON.parse(saved);
        state = parsed.answers ? parsed : { answers: parsed };
      }
    } catch (e) {
      state = { answers: {} };
    }
    if (!state.answers) state.answers = {};

    function render() {
      var total = qData.length;
      var answered = 0;
      var correct = 0;

      qData.forEach(function (q, idx) {
        var userAns = state.answers[idx];
        if (userAns !== undefined) {
          answered++;
          if (userAns === q.ans) correct++;
        }
      });

      var pct = total > 0 ? Math.round((correct / total) * 100) : 0;
      var isAllDone = answered === total;

      var qHtml = qData.map(function (q, qIdx) {
        var userAns = state.answers[qIdx];
        var isAnswered = userAns !== undefined;
        var isUserCorrect = isAnswered && userAns === q.ans;

        var statusBadge = '';
        if (isAnswered) {
          statusBadge = isUserCorrect
            ? '<span class="q__badge is-correct">✓ ถูกต้อง</span>'
            : '<span class="q__badge is-incorrect">✗ ยังไม่ถูกต้อง</span>';
        }

        var optHtml = q.opts.map(function (optText, optIdx) {
          var cls = 'opt';
          var letter = String.fromCharCode(65 + optIdx);
          var icon = '';

          if (isAnswered) {
            if (optIdx === q.ans) {
              cls += ' is-right';
              icon = '<span class="opt__icon">✓</span>';
            } else if (optIdx === userAns) {
              cls += ' is-wrong';
              icon = '<span class="opt__icon">✗</span>';
            }
          }

          return '<button type="button" class="' + cls + '" data-q="' + qIdx + '" data-opt="' + optIdx + '" ' + (isAnswered ? 'disabled' : '') + '>' +
            '<span class="opt__letter">' + letter + '</span>' +
            '<span class="opt__text">' + optText + '</span>' +
            icon +
          '</button>';
        }).join('');

        var expHtml = isAnswered
          ? '<div class="q__why">' +
              '<div class="q__why-head">💡 คำอธิบายเฉลยและวิธีคิด</div>' +
              '<div class="q__why-body">' + q.why + '</div>' +
            '</div>'
          : '';

        return '<div class="q ' + (isAnswered ? (isUserCorrect ? 'q--correct' : 'q--wrong') : '') + '" id="quiz-q-' + qIdx + '">' +
          '<div class="q__header">' +
            '<span class="q__num"><span class="mono">ข้อ ' + (qIdx + 1) + '</span> / ' + total + '</span>' +
            statusBadge +
          '</div>' +
          '<div class="q__t">' + q.q + '</div>' +
          '<div class="q__opts">' + optHtml + '</div>' +
          expHtml +
        '</div>';
      }).join('');

      var scoreBarWidth = (answered / total) * 100;
      var summaryBanner = '';
      if (isAllDone) {
        var bannerCls = pct >= 80 ? 'quiz__summary-banner is-great' : (pct >= 50 ? 'quiz__summary-banner is-pass' : 'quiz__summary-banner is-retry');
        var bannerMsg = pct >= 80
          ? '🎉 ยอดเยี่ยมมาก! คุณทำคะแนนได้ ' + correct + ' / ' + total + ' ข้อ (' + pct + '%) — พร้อมลุยข้อสอบจริงแล้ว!'
          : (pct >= 50
              ? '👍 ผ่านเกณฑ์! คุณทำได้ ' + correct + ' / ' + total + ' ข้อ (' + pct + '%) — ลองทบทวนจุดที่ผิดเพื่อความแม่นยำยิ่งขึ้น'
              : '📚 ยังไม่ผ่านเกณฑ์ ได้ ' + correct + ' / ' + total + ' ข้อ (' + pct + '%) — แนะนำให้อ่านทบทวนเนื้อหาด้านบนแล้วลองกดทำใหม่อีกครั้ง');
        summaryBanner = '<div class="' + bannerCls + '">' + bannerMsg + '</div>';
      }

      host.innerHTML =
        '<div class="quiz__head">' +
          '<div class="quiz__head-main">' +
            '<div class="quiz__eyebrow">Interactive Knowledge Check</div>' +
            '<h2>✍ แบบทดสอบประจำบท</h2>' +
          '</div>' +
          '<div class="quiz__head-stats">' +
            '<div class="quiz__score">' +
              '<span class="quiz__score-val">' + correct + ' / ' + total + '</span>' +
              '<span class="quiz__score-lbl">คะแนน (' + (answered > 0 ? pct + '%' : '0%') + ')</span>' +
            '</div>' +
            '<button type="button" class="quiz__reset-btn" id="quizResetBtn" title="ล้างคำตอบเพื่อทำใหม่อีกครั้ง">🔄 ทำใหม่</button>' +
          '</div>' +
        '</div>' +
        '<div class="quiz__progress-track"><div class="quiz__progress-bar" style="width:' + scoreBarWidth + '%"></div></div>' +
        summaryBanner +
        '<div class="quiz__body">' + qHtml + '</div>' +
        '<div class="quiz__foot">' +
          '<div class="quiz__foot-info">ตอบแล้ว <strong>' + answered + '</strong> / <strong>' + total + '</strong> ข้อ (ถูก ' + correct + ' ข้อ)</div>' +
          '<button type="button" class="btn btn--secondary btn--sm" id="quizResetBtn2">🔄 ล้างคำตอบเพื่อทำใหม่</button>' +
        '</div>';

      // Attach click listeners to options
      host.querySelectorAll('.opt:not(:disabled)').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var q = +btn.getAttribute('data-q');
          var opt = +btn.getAttribute('data-opt');
          state.answers[q] = opt;
          try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch (e) {}
          render();
        });
      });

      function handleReset() {
        if (confirm('ต้องการล้างคำตอบของแบบทดสอบบทนี้เพื่อเริ่มทำใหม่อีกครั้งหรือไม่?')) {
          state.answers = {};
          try { localStorage.removeItem(storageKey); } catch (e) {}
          render();
        }
      }

      var r1 = document.getElementById('quizResetBtn');
      var r2 = document.getElementById('quizResetBtn2');
      if (r1) r1.addEventListener('click', handleReset);
      if (r2) r2.addEventListener('click', handleReset);
    }

    render();
  }

  /* ---------------- Math & IP Helper Utilities ---------------- */
  window.TCPIP_MATH = {
    ipToNum: function (ip) {
      return ip.split('.').reduce(function (acc, oct) { return (acc << 8) + parseInt(oct, 10); }, 0) >>> 0;
    },
    numToIp: function (n) {
      return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
    },
    maskFromPrefix: function (p) {
      return p === 0 ? 0 : (~0 << (32 - p)) >>> 0;
    },
    numToBits: function (n) {
      var s = (n >>> 0).toString(2);
      while (s.length < 32) s = '0' + s;
      return [s.slice(0, 8), s.slice(8, 16), s.slice(16, 24), s.slice(24, 32)].join('.');
    }
  };

  /* ---------------- DOM Ready Boot ---------------- */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  function boot() {
    buildSearchModal();
    buildFrame();
    buildPager();
    buildQuiz();
  }

})();
