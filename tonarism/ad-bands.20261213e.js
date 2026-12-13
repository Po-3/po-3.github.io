/* となりずむ TOP：モジュールの間の横長アフィリエイト帯（バリューコマース・A8.net）。
   広告コードは各ASPが発行したまま（改変しない）。PCは728×90（750×96）＋468×60か320×50、タブレットは728×90と468+234を交互、スマホは320×50（Ankerだけ234×60）。
   帯は先に高さを確保し（CLSなし）、画面に近づいてから広告を入れる（見られない表示回数を作らない）。 */
(function () {
  if (!document.body.classList.contains('page-index') || document.querySelector('.tnr-aff')) return;
  var ADS = {
 "kitamura": {
  "w": "<a href=\"//ck.jp.ap.valuecommerce.com/servlet/referral?sid=3759124&pid=892774334\" rel=\"nofollow\"><img src=\"//ad.jp.ap.valuecommerce.com/servlet/gifbanner?sid=3759124&pid=892774334\" border=\"0\"></a>",
  "s": "<a href=\"//ck.jp.ap.valuecommerce.com/servlet/referral?sid=3759124&pid=892774339\" rel=\"nofollow\"><img src=\"//ad.jp.ap.valuecommerce.com/servlet/gifbanner?sid=3759124&pid=892774339\" border=\"0\"></a>",
  "p": "<a href=\"//ck.jp.ap.valuecommerce.com/servlet/referral?sid=3759124&pid=892774337\" rel=\"nofollow\"><img src=\"//ad.jp.ap.valuecommerce.com/servlet/gifbanner?sid=3759124&pid=892774337\" border=\"0\"></a>"
 },
 "yahoo": {
  "w": "<a href=\"//ck.jp.ap.valuecommerce.com/servlet/referral?sid=3759124&pid=892774333\" rel=\"nofollow\"><img src=\"//ad.jp.ap.valuecommerce.com/servlet/gifbanner?sid=3759124&pid=892774333\" border=\"0\"></a>",
  "s": "<a href=\"//ck.jp.ap.valuecommerce.com/servlet/referral?sid=3759124&pid=892774338\" rel=\"nofollow\"><img src=\"//ad.jp.ap.valuecommerce.com/servlet/gifbanner?sid=3759124&pid=892774338\" border=\"0\"></a>",
  "p": "<a href=\"//ck.jp.ap.valuecommerce.com/servlet/referral?sid=3759124&pid=892774336\" rel=\"nofollow\"><img src=\"//ad.jp.ap.valuecommerce.com/servlet/gifbanner?sid=3759124&pid=892774336\" border=\"0\"></a>"
 },
 "anker": {
  "w": "<a href=\"//ck.jp.ap.valuecommerce.com/servlet/referral?sid=3759124&pid=892774335\" rel=\"nofollow\"><img src=\"//ad.jp.ap.valuecommerce.com/servlet/gifbanner?sid=3759124&pid=892774335\" border=\"0\"></a>",
  "s": "<a href=\"//ck.jp.ap.valuecommerce.com/servlet/referral?sid=3759124&pid=892774340\" rel=\"nofollow\"><img src=\"//ad.jp.ap.valuecommerce.com/servlet/gifbanner?sid=3759124&pid=892774340\" border=\"0\"></a>"
 },
 "hoken": {
  "w": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4B3K2K+FQSPGA+45VK+6EMGX\" rel=\"nofollow\">\n<img border=\"0\" width=\"468\" height=\"60\" alt=\"\" src=\"https://www25.a8.net/svt/bgt?aid=260506460952&wid=002&eno=01&mid=s00000019424001076000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www16.a8.net/0.gif?a8mat=4B3K2K+FQSPGA+45VK+6EMGX\" alt=\"\">",
  "s": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4B3K2K+FQSPGA+45VK+66WOX\" rel=\"nofollow\">\n<img border=\"0\" width=\"234\" height=\"60\" alt=\"\" src=\"https://www29.a8.net/svt/bgt?aid=260506460952&wid=002&eno=01&mid=s00000019424001040000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www19.a8.net/0.gif?a8mat=4B3K2K+FQSPGA+45VK+66WOX\" alt=\"\">",
  "p": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4B3K2K+FQSPGA+45VK+6BEQ9\" rel=\"nofollow\">\n<img border=\"0\" width=\"320\" height=\"50\" alt=\"\" src=\"https://www25.a8.net/svt/bgt?aid=260506460952&wid=002&eno=01&mid=s00000019424001061000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www19.a8.net/0.gif?a8mat=4B3K2K+FQSPGA+45VK+6BEQ9\" alt=\"\">",
  "b": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4B3K2K+FQSPGA+45VK+6HES1\" rel=\"nofollow\">\n<img border=\"0\" width=\"750\" height=\"96\" alt=\"\" src=\"https://www21.a8.net/svt/bgt?aid=260506460952&wid=002&eno=01&mid=s00000019424001089000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www13.a8.net/0.gif?a8mat=4B3K2K+FQSPGA+45VK+6HES1\" alt=\"\">",
  "bw": 750
 },
 "mobazou": {
  "w": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIO5F+5HNYE2+5NTS+601S1\" rel=\"nofollow\">\n<img border=\"0\" width=\"468\" height=\"60\" alt=\"\" src=\"https://www27.a8.net/svt/bgt?aid=261211587332&wid=002&eno=01&mid=s00000026416001008000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www11.a8.net/0.gif?a8mat=4BIO5F+5HNYE2+5NTS+601S1\" alt=\"\">",
  "s": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIO5F+5HNYE2+5NTS+5ZEMP\" rel=\"nofollow\">\n<img border=\"0\" width=\"234\" height=\"60\" alt=\"\" src=\"https://www20.a8.net/svt/bgt?aid=261211587332&wid=002&eno=01&mid=s00000026416001005000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www15.a8.net/0.gif?a8mat=4BIO5F+5HNYE2+5NTS+5ZEMP\" alt=\"\">",
  "p": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIO5F+5HNYE2+5NTS+5ZU29\" rel=\"nofollow\">\n<img border=\"0\" width=\"320\" height=\"50\" alt=\"\" src=\"https://www24.a8.net/svt/bgt?aid=261211587332&wid=002&eno=01&mid=s00000026416001007000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www10.a8.net/0.gif?a8mat=4BIO5F+5HNYE2+5NTS+5ZU29\" alt=\"\">"
 },
 "cleanmymac": {
  "w": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIPPW+1SCD6+58P2+5ZU29\" rel=\"nofollow\">\n<img border=\"0\" width=\"468\" height=\"60\" alt=\"\" src=\"https://www26.a8.net/svt/bgt?aid=261213620003&wid=002&eno=01&mid=s00000024455001007000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www14.a8.net/0.gif?a8mat=4BIPPW+1SCD6+58P2+5ZU29\" alt=\"\">",
  "s": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIPPW+1SCD6+58P2+639IP\" rel=\"nofollow\">\n<img border=\"0\" width=\"234\" height=\"60\" alt=\"\" src=\"https://www22.a8.net/svt/bgt?aid=261213620003&wid=002&eno=01&mid=s00000024455001023000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www18.a8.net/0.gif?a8mat=4BIPPW+1SCD6+58P2+639IP\" alt=\"\">",
  "p": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIPPW+1SCD6+58P2+60WN5\" rel=\"nofollow\">\n<img border=\"0\" width=\"320\" height=\"50\" alt=\"\" src=\"https://www25.a8.net/svt/bgt?aid=261213620003&wid=002&eno=01&mid=s00000024455001012000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www10.a8.net/0.gif?a8mat=4BIPPW+1SCD6+58P2+60WN5\" alt=\"\">",
  "b": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIPPW+1SCD6+58P2+5ZEMP\" rel=\"nofollow\">\n<img border=\"0\" width=\"728\" height=\"90\" alt=\"\" src=\"https://www29.a8.net/svt/bgt?aid=261213620003&wid=002&eno=01&mid=s00000024455001005000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www16.a8.net/0.gif?a8mat=4BIPPW+1SCD6+58P2+5ZEMP\" alt=\"\">",
  "bw": 728
 },
 "parallels": {
  "w": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIPPW+2DRYY+49UM+614CX\" rel=\"nofollow\">\n<img border=\"0\" width=\"468\" height=\"60\" alt=\"\" src=\"https://www21.a8.net/svt/bgt?aid=261213620004&wid=002&eno=01&mid=s00000019939001013000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www17.a8.net/0.gif?a8mat=4BIPPW+2DRYY+49UM+614CX\" alt=\"\">",
  "s": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIPPW+2DRYY+49UM+609HT\" rel=\"nofollow\">\n<img border=\"0\" width=\"234\" height=\"60\" alt=\"\" src=\"https://www25.a8.net/svt/bgt?aid=261213620004&wid=002&eno=01&mid=s00000019939001009000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www10.a8.net/0.gif?a8mat=4BIPPW+2DRYY+49UM+609HT\" alt=\"\">",
  "p": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIPPW+2DRYY+49UM+5ZEMP\" rel=\"nofollow\">\n<img border=\"0\" width=\"320\" height=\"50\" alt=\"\" src=\"https://www26.a8.net/svt/bgt?aid=261213620004&wid=002&eno=01&mid=s00000019939001005000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www18.a8.net/0.gif?a8mat=4BIPPW+2DRYY+49UM+5ZEMP\" alt=\"\">",
  "b": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIPPW+2DRYY+49UM+674EP\" rel=\"nofollow\">\n<img border=\"0\" width=\"728\" height=\"90\" alt=\"\" src=\"https://www28.a8.net/svt/bgt?aid=261213620004&wid=002&eno=01&mid=s00000019939001041000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www14.a8.net/0.gif?a8mat=4BIPPW+2DRYY+49UM+674EP\" alt=\"\">",
  "bw": 728
 },
 "plaud": {
  "w": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIPPV+GF7H96+5J4W+5ZU29\" rel=\"nofollow\">\n<img border=\"0\" width=\"468\" height=\"60\" alt=\"\" src=\"https://www28.a8.net/svt/bgt?aid=261213619993&wid=002&eno=01&mid=s00000025808001007000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www15.a8.net/0.gif?a8mat=4BIPPV+GF7H96+5J4W+5ZU29\" alt=\"\">",
  "s": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIPPV+GF7H96+5J4W+5ZMCH\" rel=\"nofollow\">\n<img border=\"0\" width=\"234\" height=\"60\" alt=\"\" src=\"https://www22.a8.net/svt/bgt?aid=261213619993&wid=002&eno=01&mid=s00000025808001006000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www16.a8.net/0.gif?a8mat=4BIPPV+GF7H96+5J4W+5ZMCH\" alt=\"\">",
  "p": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIPPV+GF7H96+5J4W+60H7L\" rel=\"nofollow\">\n<img border=\"0\" width=\"320\" height=\"50\" alt=\"\" src=\"https://www28.a8.net/svt/bgt?aid=261213619993&wid=002&eno=01&mid=s00000025808001010000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www10.a8.net/0.gif?a8mat=4BIPPV+GF7H96+5J4W+60H7L\" alt=\"\">",
  "b": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIPPV+GF7H96+5J4W+614CX\" rel=\"nofollow\">\n<img border=\"0\" width=\"728\" height=\"90\" alt=\"\" src=\"https://www25.a8.net/svt/bgt?aid=261213619993&wid=002&eno=01&mid=s00000025808001013000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www12.a8.net/0.gif?a8mat=4BIPPV+GF7H96+5J4W+614CX\" alt=\"\">",
  "bw": 728
 },
 "tamas": {
  "w": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIPPV+GFSWUY+54VA+5Z6WX\" rel=\"nofollow\">\n<img border=\"0\" width=\"468\" height=\"60\" alt=\"\" src=\"https://www28.a8.net/svt/bgt?aid=261213619994&wid=002&eno=01&mid=s00000023959001004000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www11.a8.net/0.gif?a8mat=4BIPPV+GFSWUY+54VA+5Z6WX\" alt=\"\">",
  "s": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIPPV+GFSWUY+54VA+5ZU29\" rel=\"nofollow\">\n<img border=\"0\" width=\"234\" height=\"60\" alt=\"\" src=\"https://www24.a8.net/svt/bgt?aid=261213619994&wid=002&eno=01&mid=s00000023959001007000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www14.a8.net/0.gif?a8mat=4BIPPV+GFSWUY+54VA+5ZU29\" alt=\"\">",
  "p": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIPPV+GFSWUY+54VA+5ZEMP\" rel=\"nofollow\">\n<img border=\"0\" width=\"320\" height=\"50\" alt=\"\" src=\"https://www24.a8.net/svt/bgt?aid=261213619994&wid=002&eno=01&mid=s00000023959001005000&mc=1\"></a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www16.a8.net/0.gif?a8mat=4BIPPV+GFSWUY+54VA+5ZEMP\" alt=\"\">"
 }
};
    var css = '.tnr-aff{box-sizing:border-box;margin:40px 0 0;padding:2px 6px 6px;background:#f5f5f7;border-radius:12px;text-align:center;line-height:0}'
    + '.tnr-aff-pr{display:block;font:600 11px/12px -apple-system,sans-serif;color:#6e6e73;text-align:right;padding:0 2px 2px}'
    + '.tnr-aff-row{display:flex;justify-content:space-evenly;align-items:center;min-height:90px}'
    + '.tnr-aff-i{display:block}.tnr-aff-i img{border:0;vertical-align:top}.tnr-aff-i img[width="1"]{position:absolute;width:1px;height:1px}'
    + '@media (max-width:768px){.tnr-aff{margin:32px 16px 0;padding:2px 6px 6px}.tnr-aff-row{min-height:50px}}'
    /* some shelves leave extra space under themselves; trim those slots so the gap above a band matches the 44px below it */
    + '.tnr-aff[data-n="1"]{margin-top:29px}.tnr-aff[data-n="4"]{margin-top:0}'
    + '@media (max-width:768px){.tnr-aff[data-n="1"]{margin-top:17px}.tnr-aff[data-n="2"],.tnr-aff[data-n="5"]{margin-top:44px}.tnr-aff[data-n="4"]{margin-top:0}}'
    + '@media (prefers-color-scheme:dark){.tnr-aff{background:#1c1c1e}.tnr-aff-pr{color:#a1a1a6}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* one row per band (owner 2026-12-13, plan A), and every advertiser gets a fair share of the eight bands.
     The starting point rotates on each page load, so nobody always sits in the most viewed top slot.
     Banners keep their issued size: A8 does not allow resizing. */
  var BIG = ['cleanmymac', 'parallels', 'plaud', 'hoken'];                      /* have a 728x90 (hoken: 750x96) */
  var SIDE = ['mobazou', 'tamas', 'yahoo', 'kitamura', 'anker'];                /* beside the big one on PC */
  var TAB_PAIR = ['hoken', 'mobazou', 'tamas', 'yahoo', 'kitamura', 'anker'];   /* 468+234 on tablets */
  var ALL = ['kitamura', 'cleanmymac', 'mobazou', 'parallels', 'yahoo', 'plaud', 'hoken', 'anker', 'tamas'];
  var NAMES = { kitamura: 'カメラのキタムラ', yahoo: 'Yahoo!ショッピング', anker: 'Anker', hoken: 'モバイル保険', mobazou: 'モバゾウ', cleanmymac: 'CleanMyMac', parallels: 'Parallels', plaud: 'Plaud', tamas: "tama's" };
  var k = Math.floor(Math.random() * 360);
  function at(list, i) { return list[(k + i) % list.length]; }
  function plan(w, n) {
    var big = ADS[at(BIG, n)], side = ADS[at(SIDE, n)];
    if (w >= big.bw + 476) return [big.b, side.w];
    if (w >= big.bw + 328) return [big.b, side.p || side.s];
    if (w >= 710) {
      if (n % 2 === 0) return [ADS[at(BIG.slice(0, 3), n / 2)].b];
      return [ADS[at(TAB_PAIR, n - 1)].w, ADS[at(TAB_PAIR, n)].s];
    }
    var a = ADS[at(ALL, n)];
    return [a.p || a.s];
  }
  function fill(band) {
    var row = band.querySelector('.tnr-aff-row');
    row.innerHTML = plan(row.clientWidth, +band.getAttribute('data-n')).map(function (x) { return '<span class="tnr-aff-i">' + x + '</span>'; }).join('');
    /* issued banners have alt="" or none, so the link gets no accessible name; name it here and leave the ad code itself as issued */
    [].forEach.call(row.querySelectorAll('a'), function (a) {
      var id = ALL.filter(function (key) { var d = ADS[key]; return [d.w, d.s, d.p, d.b].some(function (c) { return c && c.indexOf(a.getAttribute('href')) > -1; }); })[0];
      a.setAttribute('aria-label', 'PR：' + (NAMES[id] || '広告'));
      /* some banners are issued with no alt at all; add one (src, size and link stay as issued) */
      [].forEach.call(a.querySelectorAll('img:not([alt])'), function (img) { img.setAttribute('alt', 'PR：' + (NAMES[id] || '広告')); });
    });
  }
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); fill(e.target); } });
  }, { rootMargin: '300px 0px' }) : null;

  function place() {
    var q = function (s) { return document.querySelector(s); };
    var p = document.querySelectorAll('.tnr-pband');
    /* each band goes right before the module listed here = between it and the one above */
    var before = [q('#content'), p[0], p[1], q('.tnr-nband'), q('.tnr-fband'), q('#box2'), q('.tnr-evc-band'), q('.tnr-prof-band')];
    before.forEach(function (el, n) {
      if (!el || !el.parentNode || q('.tnr-aff[data-n="' + n + '"]')) return;
      var b = document.createElement('div');
      b.className = 'tnr-aff'; b.setAttribute('data-n', n);
      b.innerHTML = '<span class="tnr-aff-pr">PR</span><div class="tnr-aff-row"></div>';
      el.parentNode.insertBefore(b, el);
      if (io) io.observe(b); else fill(b);
    });
  }
  /* place each band as early as its module exists (CLS: a band added after load pushed the first view down); retry for modules built later */
  place();
  document.addEventListener('DOMContentLoaded', place);
  window.addEventListener('load', place);
})();
