/* ===== Shared helpers for the LLM Midterm study site ===== */

/* ---------- Theme ----------
   หมายเหตุ: Chrome บล็อก localStorage เมื่อเปิดไฟล์ผ่าน file:// ในบางเครื่อง
   จึงต้องห่อด้วย try/catch ไม่งั้นสคริปต์ทั้งไฟล์จะหยุดทำงาน (แล็บและควิซจะพังทั้งหมด)
--------------------------------- */
function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* file:// — ข้ามไป */ } }
(function () {
  var saved = lsGet('llm-theme');
  if (saved) document.documentElement.setAttribute('data-theme', saved);
})();
function toggleTheme() {
  var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  var nxt = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', nxt);
  lsSet('llm-theme', nxt);
  var b = document.getElementById('themeBtn');
  if (b) b.textContent = nxt === 'dark' ? '☀' : '☾';
}

/* ---------- Scroll spy for the left sidebar ---------- */
function initScrollSpy() {
  var links = Array.prototype.slice.call(document.querySelectorAll('.sidebar a[href^="#"]'));
  if (!links.length) return;
  var targets = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function onScroll() {
    var best = 0;
    for (var i = 0; i < targets.length; i++) {
      if (targets[i] && targets[i].getBoundingClientRect().top <= 130) best = i;
    }
    links.forEach(function (a, i) { a.classList.toggle('active', i === best); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- Quiz engine ----------
   Usage: buildQuiz('containerId', [{q, opts:[...], a:index, ex:'explanation'}, ...])
------------------------------------ */
function buildQuiz(containerId, items, opts) {
  opts = opts || {};
  var host = document.getElementById(containerId);
  if (!host) return;
  var name = containerId + '_q';
  var html = '';
  items.forEach(function (it, i) {
    html += '<div class="q" id="' + name + i + '">';
    html += '<div class="qt"><span class="qn">' + (i + 1) + '</span>' + it.q + '</div>';
    it.opts.forEach(function (o, j) {
      html += '<label class="opt" data-i="' + i + '" data-j="' + j + '">' +
        '<input type="radio" name="' + name + i + '" value="' + j + '">' + o + '</label>';
    });
    html += '<div class="expl" id="' + name + i + '_ex"><b>เฉลย:</b> ' + it.opts[it.a] + '<br>' + it.ex + '</div>';
    html += '</div>';
  });
  html += '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">' +
    '<button class="btn" onclick="gradeQuiz(\'' + containerId + '\')">ตรวจคำตอบ</button>' +
    '<button class="btn ghost" onclick="resetQuiz(\'' + containerId + '\')">ทำใหม่</button>' +
    '<button class="btn ghost" onclick="revealQuiz(\'' + containerId + '\')">ดูเฉลยทั้งหมด</button></div>' +
    '<div class="score" id="' + containerId + '_score" style="display:none"></div>';
  host.innerHTML = html;
  host._items = items;
}
function gradeQuiz(containerId) {
  var host = document.getElementById(containerId);
  var items = host._items, name = containerId + '_q', score = 0;
  items.forEach(function (it, i) {
    var sel = host.querySelector('input[name="' + name + i + '"]:checked');
    host.querySelectorAll('.opt[data-i="' + i + '"]').forEach(function (l) { l.classList.remove('correct', 'wrong'); });
    if (sel) {
      var j = +sel.value;
      if (j === it.a) { score++; host.querySelector('.opt[data-i="' + i + '"][data-j="' + j + '"]').classList.add('correct'); }
      else {
        host.querySelector('.opt[data-i="' + i + '"][data-j="' + j + '"]').classList.add('wrong');
        host.querySelector('.opt[data-i="' + i + '"][data-j="' + it.a + '"]').classList.add('correct');
      }
    } else {
      host.querySelector('.opt[data-i="' + i + '"][data-j="' + it.a + '"]').classList.add('correct');
    }
    document.getElementById(name + i + '_ex').classList.add('show');
  });
  var pct = Math.round(score / items.length * 100);
  var msg = pct >= 80 ? '🎉 เยี่ยมมาก พร้อมสอบแล้ว!' : pct >= 60 ? '👍 ดีแล้ว ทบทวนข้อที่ผิดอีกนิด' : '📚 ควรกลับไปอ่านเนื้อหาส่วนนี้อีกรอบ';
  var el = document.getElementById(containerId + '_score');
  el.style.display = 'block';
  el.innerHTML = 'ได้ ' + score + ' / ' + items.length + ' ข้อ (' + pct + '%) — ' + msg;
}
function resetQuiz(containerId) {
  var host = document.getElementById(containerId);
  host.querySelectorAll('input[type=radio]').forEach(function (r) { r.checked = false; });
  host.querySelectorAll('.opt').forEach(function (l) { l.classList.remove('correct', 'wrong'); });
  host.querySelectorAll('.expl').forEach(function (e) { e.classList.remove('show'); });
  document.getElementById(containerId + '_score').style.display = 'none';
}
function revealQuiz(containerId) {
  var host = document.getElementById(containerId);
  host._items.forEach(function (it, i) {
    host.querySelector('.opt[data-i="' + i + '"][data-j="' + it.a + '"]').classList.add('correct');
    document.getElementById(containerId + '_q' + i + '_ex').classList.add('show');
  });
}

/* ---------- Simple demo tokenizer (subword-ish, Thai + English) ----------
   ไม่ใช่ BPE จริง แต่จำลองแนวคิดเดียวกับ tiktoken/SentencePiece เพื่อการเรียนรู้
------------------------------------------------------------------------- */
var THAI_WORDS = ['สวัสดี', 'ครับ', 'ค่ะ', 'วันนี้', 'อากาศ', 'ดี', 'มาก', 'ไป', 'กิน', 'ข้าว', 'กัน', 'ไหม',
  'ปัญญาประดิษฐ์', 'ประเทศ', 'ไทย', 'เมืองหลวง', 'ของ', 'คือ', 'อะไร', 'ระบบ', 'ข้อมูล', 'เอกสาร', 'บริษัท', 'จำกัด',
  'การ', 'ความ', 'ที่', 'และ', 'หรือ', 'ใน', 'จาก', 'ให้', 'ได้', 'เป็น', 'มี', 'ไม่', 'ผู้', 'ใช้', 'งาน', 'ค้นหา',
  'คำถาม', 'คำตอบ', 'โมเดล', 'ภาษา', 'ขนาด', 'ใหญ่', 'เรียน', 'รู้', 'ฉัน', 'ชอบ', 'สิ่ง', 'ใหม่', 'แมว', 'หมา', 'หนู',
  'น่ารัก', 'นโยบาย', 'พนักงาน', 'คู่มือ', 'รายงาน', 'ผล', 'ประเมิน', 'ความเสี่ยง', 'ปลอดภัย', 'องค์กร', 'พัฒนา'];
THAI_WORDS.sort(function (a, b) { return b.length - a.length; });

function tokenize(text) {
  var out = [], i = 0;
  var isThai = function (c) { return c >= 'ก' && c <= '๙'; };
  while (i < text.length) {
    var c = text[i];
    if (/\s/.test(c)) { i++; continue; }                       // ช่องว่างไม่นับเป็น token
    if (isThai(c)) {
      var matched = null;
      for (var w = 0; w < THAI_WORDS.length; w++) {
        if (text.startsWith(THAI_WORDS[w], i)) { matched = THAI_WORDS[w]; break; }
      }
      if (matched) { out.push(matched); i += matched.length; continue; }
      var j = i; while (j < text.length && isThai(text[j]) && j - i < 3) j++;   // ตัดเป็น subword ~3 ตัวอักษร
      out.push(text.slice(i, j)); i = j; continue;
    }
    if (/[A-Za-z]/.test(c)) {
      var k = i; while (k < text.length && /[A-Za-z]/.test(text[k])) k++;
      var word = text.slice(i, k);
      if (word.length > 6) { out.push(word.slice(0, 4)); out.push(word.slice(4)); }  // จำลอง subword
      else out.push(word);
      i = k; continue;
    }
    if (/[0-9]/.test(c)) {
      var m = i; while (m < text.length && /[0-9.,]/.test(text[m])) m++;
      out.push(text.slice(i, m)); i = m; continue;
    }
    out.push(c); i++;                                           // เครื่องหมายวรรคตอน = 1 token
  }
  return out;
}
function tokenId(tok) {                                          // hash แบบง่ายให้ได้ ID คงที่
  var h = 0;
  for (var i = 0; i < tok.length; i++) { h = (h * 31 + tok.charCodeAt(i)) >>> 0; }
  return h % 99000 + 1000;
}
function renderTokens(tokens, hostId) {
  var host = document.getElementById(hostId);
  host.innerHTML = tokens.map(function (t, i) {
    return '<span class="tok c' + (i % 6) + '" title="Token ID: ' + tokenId(t) + '">' + escapeHtml(t) + '</span>';
  }).join('');
}
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
  });
}

/* ---------- Vector maths (used by cosine-similarity labs) ---------- */
function dot(a, b) { var s = 0; for (var i = 0; i < a.length; i++) s += a[i] * b[i]; return s; }
function norm(a) { return Math.sqrt(dot(a, a)); }
function cosine(a, b) { var d = norm(a) * norm(b); return d === 0 ? 0 : dot(a, b) / d; }

document.addEventListener('DOMContentLoaded', function () {
  initScrollSpy();
  var b = document.getElementById('themeBtn');
  if (b) b.textContent = document.documentElement.getAttribute('data-theme') === 'dark' ? '☀' : '☾';
});
