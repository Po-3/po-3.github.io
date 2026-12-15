/* となりずむ TOP：PR枠2つ（300×250）と、Amazon欄の「PR」表示。
   枠A＝最新記事の下（よく読まれている記事の上）、枠B＝最近ポチったものの下。本文の列幅いっぱいに、PCは3つ・タブレットは2つ・スマホは1つ（どれを出すかは表示のたびに入れ替え）。
   3つ並ぶPC幅では、枠ごとに半々で「300×250を3つ」か「728×90を1つ」になる（2026-12-15）。
   広告コード（バリューコマース・A8.net）は各社が発行したまま。改変しない。
   枠は先に高さを確保し（CLSなし）、画面に近づいてから広告を入れる（見られない表示回数を作らない）。画像が出ない枠は消す。 */
(function () {
  if (!document.body.classList.contains('page-index') || window.__tzAd) return;
  window.__tzAd = 1;
  var ADS = [
 [
  "カメラのキタムラ",
  "<a href=\"//ck.jp.ap.valuecommerce.com/servlet/referral?sid=3759124&pid=892774660\" rel=\"nofollow\"><img src=\"//ad.jp.ap.valuecommerce.com/servlet/gifbanner?sid=3759124&pid=892774660\" border=\"0\"></a>"
 ],
 [
  "Yahoo!ショッピング",
  "<a href=\"//ck.jp.ap.valuecommerce.com/servlet/referral?sid=3759124&pid=892774662\" rel=\"nofollow\"><img src=\"//ad.jp.ap.valuecommerce.com/servlet/gifbanner?sid=3759124&pid=892774662\" border=\"0\"></a>"
 ],
 [
  "エレコム",
  "<a href=\"//ck.jp.ap.valuecommerce.com/servlet/referral?sid=3759124&pid=892775878\" rel=\"nofollow\"><img src=\"//ad.jp.ap.valuecommerce.com/servlet/gifbanner?sid=3759124&pid=892775878\" border=\"0\"></a>"
 ],
 [
  "Anker",
  "<a href=\"//ck.jp.ap.valuecommerce.com/servlet/referral?sid=3759124&pid=892774663\" rel=\"nofollow\"><img src=\"//ad.jp.ap.valuecommerce.com/servlet/gifbanner?sid=3759124&pid=892774663\" border=\"0\"></a>"
 ],
 [
  "モバイル保険",
  "<a href=\"https://px.a8.net/svt/ejp?a8mat=4B3K2K+FQSPGA+45VK+6ARKX\" rel=\"nofollow\">\n<img border=\"0\" width=\"300\" height=\"250\" alt=\"\" src=\"https://www20.a8.net/svt/bgt?aid=260506460952&wid=002&eno=01&mid=s00000019424001058000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www10.a8.net/0.gif?a8mat=4B3K2K+FQSPGA+45VK+6ARKX\" alt=\"\">"
 ],
 [
  "CleanMyMac",
  "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIPPW+1SCD6+58P2+61Z81\" rel=\"nofollow\">\n<img border=\"0\" width=\"300\" height=\"250\" alt=\"\" src=\"https://www24.a8.net/svt/bgt?aid=261213620003&wid=002&eno=01&mid=s00000024455001017000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www16.a8.net/0.gif?a8mat=4BIPPW+1SCD6+58P2+61Z81\" alt=\"\">"
 ],
 [
  "Plaud",
  "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIPPV+GF7H96+5J4W+5ZEMP\" rel=\"nofollow\">\n<img border=\"0\" width=\"300\" height=\"250\" alt=\"\" src=\"https://www20.a8.net/svt/bgt?aid=261213619993&wid=002&eno=01&mid=s00000025808001005000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www19.a8.net/0.gif?a8mat=4BIPPV+GF7H96+5J4W+5ZEMP\" alt=\"\">"
 ],
 [
  "モバゾウ",
  "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIO5F+5HNYE2+5NTS+5ZMCH\" rel=\"nofollow\">\n<img border=\"0\" width=\"300\" height=\"250\" alt=\"\" src=\"https://www20.a8.net/svt/bgt?aid=261211587332&wid=002&eno=01&mid=s00000026416001006000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www14.a8.net/0.gif?a8mat=4BIO5F+5HNYE2+5NTS+5ZMCH\" alt=\"\">"
 ],
 [
  "tama's",
  "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIPPV+GFSWUY+54VA+5ZMCH\" rel=\"nofollow\">\n<img border=\"0\" width=\"300\" height=\"250\" alt=\"\" src=\"https://www23.a8.net/svt/bgt?aid=261213619994&wid=002&eno=01&mid=s00000023959001006000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www14.a8.net/0.gif?a8mat=4BIPPV+GFSWUY+54VA+5ZMCH\" alt=\"\">"
 ],
 [
  "Parallels",
  "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIPPW+2DRYY+49UM+63OY9\" rel=\"nofollow\">\n<img border=\"0\" width=\"300\" height=\"250\" alt=\"\" src=\"https://www25.a8.net/svt/bgt?aid=261213620004&wid=002&eno=01&mid=s00000019939001025000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www19.a8.net/0.gif?a8mat=4BIPPW+2DRYY+49UM+63OY9\" alt=\"\">"
 ],
 [
  "アイサポ",
  "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIQIC+N7Y56+36GA+63WO1\" rel=\"nofollow\">\n<img border=\"0\" width=\"300\" height=\"250\" alt=\"\" src=\"https://www27.a8.net/svt/bgt?aid=261214644039&wid=002&eno=01&mid=s00000014833001026000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www15.a8.net/0.gif?a8mat=4BIQIC+N7Y56+36GA+63WO1\" alt=\"\">"
 ]
];
  /* 728×90（3つ並ぶ幅だけで使う）。名前は300×250側とそろえる＝同じ広告主を1ページに重ねない */
  var WIDE = [
 [
  "アイサポ",
  "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIQIC+N7Y56+36GA+5ZEMP\" rel=\"nofollow\">\n<img border=\"0\" width=\"728\" height=\"90\" alt=\"\" src=\"https://www26.a8.net/svt/bgt?aid=261214644039&wid=002&eno=01&mid=s00000014833001005000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www12.a8.net/0.gif?a8mat=4BIQIC+N7Y56+36GA+5ZEMP\" alt=\"\">"
 ],
 [
  "Parallels",
  "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIPPW+2DRYY+49UM+674EP\" rel=\"nofollow\">\n<img border=\"0\" width=\"728\" height=\"90\" alt=\"\" src=\"https://www22.a8.net/svt/bgt?aid=261213620004&wid=002&eno=01&mid=s00000019939001041000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www15.a8.net/0.gif?a8mat=4BIPPW+2DRYY+49UM+674EP\" alt=\"\">"
 ],
 [
  "CleanMyMac",
  "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIPPW+1SCD6+58P2+5ZEMP\" rel=\"nofollow\">\n<img border=\"0\" width=\"728\" height=\"90\" alt=\"\" src=\"https://www28.a8.net/svt/bgt?aid=261213620003&wid=002&eno=01&mid=s00000024455001005000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www16.a8.net/0.gif?a8mat=4BIPPW+1SCD6+58P2+5ZEMP\" alt=\"\">"
 ],
 [
  "Plaud",
  "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIPPV+GF7H96+5J4W+66WOX\" rel=\"nofollow\">\n<img border=\"0\" width=\"728\" height=\"90\" alt=\"\" src=\"https://www23.a8.net/svt/bgt?aid=261213619993&wid=002&eno=01&mid=s00000025808001040000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www12.a8.net/0.gif?a8mat=4BIPPV+GF7H96+5J4W+66WOX\" alt=\"\">"
 ]
];
  /* one card per ad, filling the content column: 3 on PC, 2 on tablets, 1 on phones; the banner keeps its issued 300x250.
     Where three fit, a slot shows either the three cards or one 728x90 banner (chosen on each view) */
  var css = '.tz-ad-slot{box-sizing:border-box;width:100%;margin:40px 0 0;padding:0}'
    + '.tz-ad-label{display:block;margin:0 2px 6px;font-size:11px;line-height:14px;letter-spacing:.08em;color:#6b6b6b;text-align:right}'
    + '.tz-ad-slot:not(.tz-on) .tz-ad-label{visibility:hidden}'
    + '.tz-ad-slot:not(.tz-on) .tz-ad-unit{background:transparent}'
    + '.tz-ad-inner{display:grid;gap:20px;min-height:290px}'
    + '.tz-ad-unit{position:relative;display:flex;justify-content:center;align-items:center;height:290px;overflow:hidden;background:#f5f5f7;border-radius:12px}'
    + '.tz-ad-slot.tz-wide .tz-ad-inner{min-height:130px}.tz-ad-slot.tz-wide .tz-ad-unit{height:130px}'
    + '.tz-ad-unit a{display:block;line-height:0}.tz-ad-unit img{display:block;border:0}'
    + '.tz-ad-unit>img[width="1"]{position:absolute;left:0;bottom:0;width:1px;height:1px}'
    + '.page-index #main-inner>.tz-ad-slot{order:3;grid-column:1/-1}'
    + '.tnr-band-h .tz-pr{display:inline;margin-left:8px;font-size:11px;font-weight:400;letter-spacing:.08em;color:#6b6b6b;vertical-align:middle}'
    + 'html body .tnr-pband>.tz-amazon-note{margin:8px 0 0!important;font-size:11px!important;color:#6b6b6b;text-align:left}'
    + '@media (max-width:768px){.tnr-band-h .tz-pr{margin-left:4px;letter-spacing:0}.tz-ad-slot{padding:0 16px}html body .tnr-pband>.tz-amazon-note{margin:8px 16px 0!important}}'
    + '@media (prefers-color-scheme:dark){.tz-ad-unit{background:#1c1c1e}.tz-ad-label,.tnr-band-h .tz-pr,html body .tnr-pband>.tz-amazon-note{color:#999}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function shuffle(l) { for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; } }
  shuffle(ADS); shuffle(WIDE);
  var per = window.innerWidth >= 1072 ? 3 : window.innerWidth >= 700 ? 2 : 1;
  /* decided before the slots are built, so each one reserves its own height */
  var wide = {};
  if (per === 3) ['a', 'b'].forEach(function (name, n) { if (Math.random() < 0.5) wide[name] = WIDE[n]; });
  var taken = Object.keys(wide).map(function (k) { return wide[k][0]; });
  ADS = ADS.filter(function (ad) { return taken.indexOf(ad[0]) < 0; });

  var spare = 6; /* 0〜5は2つの枠の持ち分。配信が空（1×1）の広告はここから差し替える */

  function show(slot, unit, ad, onfail) {
    unit.innerHTML = ad[1];
    var a = unit.querySelector('a'), img = a.querySelector('img');
    a.setAttribute('aria-label', 'PR：' + ad[0]);
    if (!img.hasAttribute('alt')) img.setAttribute('alt', 'PR：' + ad[0]);
    function next() {
      if (onfail) return onfail();
      if (spare < ADS.length) return show(slot, unit, ADS[spare++]);
      var row = unit.parentNode; unit.remove(); if (!row.children.length) slot.remove();
    }
    img.addEventListener('error', next);
    img.addEventListener('load', function () { if (img.naturalWidth <= 1) next(); });
  }

  function units(row, list) {
    row.style.gridTemplateColumns = 'repeat(' + list.length + ',minmax(0,1fr))';
    row.innerHTML = list.map(function () { return '<div class="tz-ad-unit"></div>'; }).join('');
  }
  function fill(slot) {
    var from = +slot.getAttribute('data-from'), list = ADS.slice(from, from + per);
    var banner = wide[slot.getAttribute('data-slot')];
    var row = slot.querySelector('.tz-ad-inner');
    units(row, banner ? [banner] : list);
    function cards() { list.forEach(function (ad, n) { show(slot, row.children[n], ad); }); }
    /* 画像が実際に見えるまで「PR」を出さない。ブロッカー等で画像が隠された枠は、枠ごと畳む（2026-12-14） */
    function seen() { return [].some.call(row.querySelectorAll('img'), function (i) { return i.naturalWidth > 1 && i.offsetHeight > 1; }); }
    function check(last) { var ok = seen(); slot.classList.toggle('tz-on', ok); if (last && !ok) slot.style.display = 'none'; }
    setTimeout(function () { check(false); }, 1200);
    setTimeout(function () { check(true); }, 6000);
    row.addEventListener('load', function () { check(false); }, true);
    if (!banner) return cards();
    /* 横長が配信されないときは、300×250を3つ並べる形に戻す */
    var failed = false;
    show(slot, row.children[0], banner, function () {
      if (failed) return; failed = true;
      slot.classList.remove('tz-wide'); units(row, list); cards();
    });
  }
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); fill(e.target); } });
  }, { rootMargin: '300px 0px' }) : null;

  function slot(name, from) {
    var s = document.createElement('aside');
    s.className = 'tz-ad-slot' + (wide[name] ? ' tz-wide' : ''); s.setAttribute('aria-label', '広告'); s.setAttribute('data-slot', name); s.setAttribute('data-from', from);
    s.innerHTML = '<span class="tz-ad-label">PR</span><div class="tz-ad-inner" style="grid-template-columns:repeat(' + (wide[name] ? 1 : per) + ',minmax(0,1fr))"></div>';
    return s;
  }
  function watch(s) { if (io) io.observe(s); else fill(s); }
  var done = {};
  function place() {
    var q = function (s) { return document.querySelector(s); };
    var rank = q('#tnr-rank'), note = q('.tnr-nband');
    if (!done.a && rank) { done.a = slot('a', 0); rank.parentNode.appendChild(done.a); watch(done.a); }
    if (!done.b && note) { done.b = slot('b', 3); note.parentNode.insertBefore(done.b, note); watch(done.b); }
    var bands = document.querySelectorAll('.tnr-pband');
    [].forEach.call(bands, function (band) {
      var h = band.querySelector('.tnr-band-h');
      if (h && !h.querySelector('.tz-pr')) { var m = document.createElement('small'); m.className = 'tz-pr'; m.textContent = 'PR'; var sub = h.querySelector('span');
        /* phones: the subtitle drops to its own line, so the label sits after the title; wider screens: after the whole heading */
        if (window.matchMedia('(max-width:768px)').matches) h.insertBefore(m, sub); else (sub || h).appendChild(m); }
    });
    /* the associate sentence once, under the last Amazon shelf (it sat above the first one) */
    var p = q('.tnr-pband>.tnr-prnote');
    if (p && bands.length > 1) { p.className = 'tz-amazon-note'; p.textContent = p.textContent.replace(/^PR：/, ''); bands[bands.length - 1].appendChild(p); }
  }
  /* place as early as the modules exist; retry for the ones built later */
  place();
  document.addEventListener('DOMContentLoaded', place);
  window.addEventListener('load', place);
})();
