/* となりずむ 噂信憑性ヒートマップ（/rumorslist）
 * 原本：widgets/rumors-heatmap/heatmap.js（はてなの固定ページには説明文と読み込みタグだけを置く）
 * 公開：bash widgets/rumors-heatmap/publish.sh <版>  → https://po-3.github.io/tonarism/rumors-heatmap.<版>.js
 * 運用メモ：widgets/rumors-heatmap/README.md
 * 2026-12-16 作り直し：Shadow DOM の中に描く（自動広告がカードの中へ割り込まないように）／噂文の続きを補う／
 *   期間の切り替えをヒートマップの見出しへ（噂文の全文化はデータ側＝~/hatena/update_rumors.py で行う）／一覧は新着順を既定にして月ごとに区切る／カードは本文の幅を広く取る
 */
(function(){
"use strict";
const HOST = document.querySelector(".tm2-host") || document.getElementById("tm2");
if(!HOST || HOST.shadowRoot) return;
// build.py が埋め込む：見た目（heatmap.css）
const CSS = ":host{display:block}\n.tm2{--card:#fff;--card2:#f5f5f7;--text:#1d1d1f;--sub:#6e6e73;--border:#e3e3e8;--accent:#0066cc;--hover:#f5f8fd;--shadow:0 1px 3px rgba(0,0,0,.04),0 4px 16px rgba(0,0,0,.05);\n  --l5:#1f8f45;--l4:#34c759;--l3:#ff9f0a;--l2:#ff6b3d;--l1:#aeaeb2;--h0:#edf3fd;--h1:#0b57d0;\n  font-family:-apple-system,BlinkMacSystemFont,\"Hiragino Sans\",\"Hiragino Kaku Gothic ProN\",\"Yu Gothic Medium\",\"游ゴシック Medium\",YuGothic,meiryo,sans-serif;\n  font-size:16px;line-height:1.7;color:var(--text);text-align:left;-webkit-font-smoothing:antialiased;padding-bottom:32px;\n  word-break:auto-phrase;line-break:strict}\n@media (prefers-color-scheme:dark){.tm2{--card:#1c1c1e;--card2:#2c2c2e;--text:#f5f5f7;--sub:#98989d;--border:#38383a;--accent:#2997ff;--hover:#232326;--shadow:none;\n  --l5:#30d158;--l4:#7ee39a;--l3:#ffb340;--l2:#ff7a52;--l1:#8e8e93;--h0:#1e2633;--h1:#3b82f6}}\n*,*::before,*::after{box-sizing:border-box}\nbutton{font:inherit;color:inherit;-webkit-tap-highlight-color:transparent}\n.h{margin:0;font-size:20px;font-weight:800;line-height:1.4;letter-spacing:-.01em}\n.desc{margin:4px 0 12px;font-size:13px;color:var(--sub);line-height:1.7}\n.sec{margin-top:36px}\n\n/* ヒートマップ */\n.map{background:var(--card);border:1px solid var(--border);border-radius:18px;box-shadow:var(--shadow);padding:20px}\n.map-head{display:flex;align-items:flex-end;justify-content:space-between;gap:12px 16px;flex-wrap:wrap;margin-bottom:16px}\n.map-sub{margin:2px 0 0;font-size:12px;color:var(--sub);font-variant-numeric:tabular-nums}\n.seg{display:inline-flex;background:var(--card2);border-radius:10px;padding:2px;gap:2px;flex:none}\n.seg button{border:0;background:transparent;font-size:13px;min-height:30px;padding:0 12px;border-radius:8px;cursor:pointer;white-space:nowrap;color:var(--sub)}\n.seg button.on{background:var(--card);color:var(--text);font-weight:700;box-shadow:0 1px 3px rgba(0,0,0,.14)}\n@media (prefers-color-scheme:dark){.seg button.on{background:#48484a}}\n.hm{display:grid;grid-template-columns:minmax(92px,1.1fr) repeat(5,minmax(0,1fr));gap:4px;font-variant-numeric:tabular-nums;min-height:440px;align-content:start}\n.hm .corner{display:block}\n.hm .col{border:0;background:none;padding:0 0 6px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:5px;font-size:11px;font-weight:600;color:var(--sub);line-height:1.2;cursor:pointer;white-space:nowrap}\n.hm .col i{display:block;width:8px;height:8px;border-radius:50%}\n.hm .col.on{color:var(--text);font-weight:800}\n.hm .row{border:0;background:none;padding:0 6px 0 0;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;min-height:38px;cursor:pointer;text-align:left;line-height:1.25}\n.hm .row span{font-size:13px;font-weight:700;white-space:nowrap}\n.hm .row small{font-size:11px;color:var(--sub);font-weight:400}\n.hm .row.on span{color:var(--accent)}\n.hm .c{border:0;border-radius:7px;min-height:38px;font-size:14px;font-weight:600;cursor:pointer;padding:0;transition:box-shadow .12s,opacity .12s}\n.hm .c:hover{box-shadow:inset 0 0 0 2px rgba(0,0,0,.2)}\n.hm .c.z{background:var(--card2);color:var(--sub);opacity:.55;cursor:default;font-weight:400}\n.hm .c.z:hover{box-shadow:none}\n.hm .c.sel{box-shadow:0 0 0 2px var(--card),0 0 0 4px var(--text)}\n.hm .dim{opacity:.3}\n.hm .line{grid-column:1/-1;height:1px;background:var(--border);margin:4px 0}\n.hm .scale{grid-column:2/-1;display:flex;justify-content:space-between;font-size:11px;color:var(--sub);padding:2px 2px 0}\n.note{margin:12px 0 0;font-size:12px;color:var(--sub);line-height:1.7}\n\n/* 一覧 */\n.list{background:var(--card);border:1px solid var(--border);border-radius:18px;box-shadow:var(--shadow);overflow:hidden}\n.featured{min-height:300px}\n.rumors{min-height:400px}\n.card{display:block;padding:16px 20px;color:inherit;text-decoration:none;position:relative}\n.card+.card::before{content:\"\";position:absolute;top:0;left:20px;right:20px;height:1px;background:var(--border)}\na.card{transition:background .12s}\na.card:hover{background:var(--hover)}\na.card:hover .t{color:var(--accent)}\n.meta{display:flex;align-items:center;flex-wrap:wrap;gap:4px 12px;font-size:12px;line-height:1.4;margin-bottom:6px}\n.lv{display:inline-flex;align-items:center;gap:7px;font-weight:700}\n.segs{display:inline-flex;gap:2px}\n.segs i{width:7px;height:10px;border-radius:2px;background:var(--lv)}\n.segs i.o{background:var(--border)}\n.cat{color:var(--sub);font-weight:600}\n.new{color:var(--accent);font-weight:800;letter-spacing:.04em}\n.off{color:var(--l5);font-weight:800}\n.t{font-size:16px;font-weight:700;line-height:1.6;overflow-wrap:anywhere;transition:color .12s}\n.sub{display:flex;flex-wrap:wrap;gap:0 12px;margin-top:6px;font-size:12px;color:var(--sub);line-height:1.5}\n.src.hi{color:var(--text);font-weight:600}\n.grp{display:flex;align-items:baseline;gap:8px;padding:12px 20px 8px;background:var(--card2);font-size:13px;font-weight:800;position:relative}\n.grp small{font-size:12px;font-weight:400;color:var(--sub)}\n.grp+.card::before{display:none}\n.empty{text-align:center;padding:48px 16px;color:var(--sub);font-size:14px;line-height:1.8}\n.more{display:block;width:100%;margin:12px 0 0;min-height:48px;border-radius:14px;border:1px solid var(--border);background:var(--card);color:var(--accent);font-size:15px;font-weight:700;cursor:pointer}\n.more[hidden],.reset[hidden],.qclear[hidden]{display:none}\n\n/* 検索・並び順・製品（「すべての噂」の中だけ追従） */\n.bar{position:sticky;top:var(--tm-top,0px);z-index:20;margin:12px 0 0;padding:10px 0;background:color-mix(in srgb,var(--card) 88%,transparent);-webkit-backdrop-filter:saturate(180%) blur(16px);backdrop-filter:saturate(180%) blur(16px);border-bottom:1px solid var(--border);transition:top .2s}\n.bar-in{display:flex;flex-direction:column;gap:8px}\n.search{display:flex;align-items:center;gap:8px;color:var(--sub);background:var(--card2);border-radius:10px;padding:0 12px;min-height:38px;min-width:0}\n.search input{flex:1;border:0;background:transparent;font:inherit;font-size:16px;color:var(--text);outline:none;min-width:0;padding:6px 0}\n.search input::-webkit-search-cancel-button{-webkit-appearance:none}\n.qclear{flex:none;width:20px;height:20px;border-radius:50%;border:0;background:var(--sub);color:var(--card);font-size:13px;line-height:20px;padding:0;cursor:pointer;opacity:.7}\n.cats{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;scroll-padding-inline:8px}\n.cats::-webkit-scrollbar{display:none}\n.chip{flex:none;padding:4px 12px;min-height:32px;border-radius:16px;border:1px solid var(--border);background:var(--card);font-size:13px;cursor:pointer;white-space:nowrap}\n.chip small{font-size:11px;color:var(--sub);margin-left:5px;font-variant-numeric:tabular-nums}\n.chip.on{background:var(--text);border-color:var(--text);color:var(--card)}\n.chip.on small{color:inherit;opacity:.7}\n.result{display:flex;align-items:center;justify-content:space-between;gap:8px 12px;flex-wrap:wrap;margin:12px 0 10px}\n.result .desc{margin:0}\n.result b{color:var(--text);font-size:15px;font-variant-numeric:tabular-nums}\n.reset{border:0;background:none;padding:0;margin-left:10px;font-size:13px;color:var(--accent);cursor:pointer}\n.foot{text-align:center;margin:24px 0 0;font-size:12px;color:var(--sub);line-height:1.8}\n:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n\n@media (max-width:560px){\n  .map{padding:16px 14px;border-radius:16px}\n  .map-head{align-items:flex-start}\n  .h{font-size:18px}\n  .hm{grid-template-columns:60px repeat(5,minmax(0,1fr));gap:3px;min-height:420px}\n  .hm .col{font-size:10px;letter-spacing:-.04em}\n  .hm .row span{font-size:12px}\n  .hm .c{font-size:13px;min-height:36px}\n  .hm .row{min-height:36px}\n  .card{padding:14px 16px}\n  .card+.card::before{left:16px;right:16px}\n  .grp{padding:10px 16px 6px}\n  .t{font-size:15.5px}\n}\n@media (prefers-reduced-motion:reduce){*{transition:none!important}}";

/* ===== 設定（ここだけ触れば表示が変わる） ===== */
// データ：毎日自動更新されるGist（生成元は未特定。README参照）
const DATA_URL = "https://gist.githubusercontent.com/Po-3/73b7329df525884309ade695a7657ee5/raw/rumors.json";
// 信憑レベルの表示名。5でも「確定」を連想させない（Appleが発表したものは confirmed=true で「公式発表済み」表示）
const LV = {5:"有力報道",4:"確度高い",3:"信憑性あり",2:"噂段階",1:"憶測"};
// 製品カテゴリの表示名と並び順
const CATS = {iphone:"iPhone",ipad:"iPad",mac:"Mac",ios:"OS",watch:"Watch",vision:"Vision",audio:"オーディオ",home:"Home",services:"サービス"};
// 分類の補正：データのcategoryは記事タイトルから付いていて外れが多い（例：LGのスマートホーム製品がiPhone）。
// 製品名と噂の文言を合わせた文で、最初に出てくる製品名のカテゴリにする。同じ位置なら長い一致を優先。
// 1件は1カテゴリ（複数製品の記事は先に出る製品になる）。直したら README の手順で全件の変化を確かめる
const CAT_RULES = [
  ["services", /Apple TV\+|Apple Music|Apple Pay|Apple One|Apple Card|Apple Arcade|iCloud|App Store/],
  ["home",     /HomePod|HomePad|HomeView|ホームハブ|Apple TV|tvOS|homeOS|スマートホーム|ドアベル|スマートロック|サーモスタット|ホームアプリ/],
  ["vision",   /visionOS|Vision Pro|Vision Air|Apple Vision/],
  ["watch",    /watchOS|Apple Watch|Watch (?:Series|Ultra|SE)/],
  ["audio",    /AirPods|Beats/],
  ["ipad",     /iPadOS|iPad/],
  ["mac",      /macOS|Mac(?!Rumors)/],
  ["ios",      /iOS/],
  ["iphone",   /iPhone/]
];
const PERIODS = [["30","30日"],["90","90日"],["365","1年"],["all","すべて"]];
const PERIOD_DESC = {"30":"直近30日","90":"直近90日","365":"直近1年","all":"全期間"};
const SORTS = [["date","新着順"],["score","信憑性順"]];
const HI_SRC = {bloomberg:1,kuo:1,code:1};   // 出典名を強調表示する種類
const PAGE = 30;                               // 一覧の1回の表示件数
const FEATURED = 5;                            // 注目の件数（直近30日・レベル4以上）
/* ===== 設定ここまで ===== */

const ROOT = HOST.attachShadow({mode:"open"});
ROOT.innerHTML = `<style>${CSS}</style><div class="tm2">
<section class="map">
  <div class="map-head">
    <div><h2 class="h">製品ごとの噂の集まり方</h2><p class="map-sub"><span class="map-period"></span>・全<span class="s-total">—</span>件を追跡・<span class="s-updated">—</span>更新</p></div>
    <div class="seg periods" role="group" aria-label="期間"></div>
  </div>
  <div class="hm" role="group" aria-label="製品×信憑レベルの件数"></div>
  <p class="note">数字は噂の件数で、色が濃いほど多い組み合わせです。マスや製品名を押すと、下の一覧をその条件に絞り込みます。</p>
</section>
<section>
  <h2 class="h sec">直近30日の注目の噂</h2>
  <p class="desc">信憑レベルが「確度高い」以上の噂を、レベルの高い順に${FEATURED}件。</p>
  <div class="list featured"><div class="empty">読み込んでいます…</div></div>
</section>
<section class="all">
  <h2 class="h sec all-title">すべての噂</h2>
  <div class="bar"><div class="bar-in">
    <label class="search"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="5.25" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M11 11l3.5 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg><input class="q" type="search" placeholder="キーワードで検索" aria-label="噂を検索"><button class="qclear" hidden type="button" aria-label="検索語を消す">×</button></label>
    <div class="cats" role="group" aria-label="製品"></div>
  </div></div>
  <div class="result"><p class="desc"><b class="rcount">—</b>件<span class="active-desc"></span><button class="reset" hidden type="button">条件をクリア</button></p><div class="seg sorts" role="group" aria-label="並び順"></div></div>
  <div class="list rumors" aria-live="polite"><div class="empty">データを読み込んでいます…</div></div>
  <button class="more" hidden type="button">もっと見る</button>
</section>
<p class="foot">噂の一覧は毎日自動で更新されます。絞り込んだ状態のURLは、そのまま共有できます。</p>
</div>`;

const D = {cat:"all", score:"all", period:"90", sort:"date", q:""};
let st = {...D}, all = [], NOW = new Date(), shown = PAGE;
const $ = s => ROOT.querySelector(s);
const esc = s => String(s??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const age = d => (NOW-new Date(d))/864e5;
function daysAgo(d){ const n=Math.round(age(d)); return n<=0?"今日":n===1?"昨日":n+"日前"; }
function fdate(s){ const d=new Date(s); return isNaN(d)?s:(d.getFullYear()===NOW.getFullYear()?"":d.getFullYear()+"年")+`${d.getMonth()+1}月${d.getDate()}日`; }
function month(s){ const d=new Date(s); return isNaN(d)?"":`${d.getFullYear()}年${d.getMonth()+1}月`; }


function fixCat(r){ const t=(r.product||"")+" "+(r.rumor||""); let b=null; for(const [c,re] of CAT_RULES){ const m=t.match(re); if(m&&(!b||m.index<b.i||(m.index===b.i&&m[0].length>b.l))) b={c,i:m.index,l:m[0].length}; } return b&&b.c!==r.category?{...r,category:b.c}:r; }

function card(r){
  const link=!!r.blog_url, tag=link?"a":"article", lv=Math.min(5,Math.max(1,r.score|0));
  const flag=r.confirmed?`<span class="off">公式発表済み</span>`:age(r.date)<=7?`<span class="new">NEW</span>`:"";
  return `<${tag} class="card" style="--lv:var(--l${lv})"${link?` href="${esc(r.blog_url)}"`:""}>
    <div class="meta"><span class="lv" aria-label="信憑レベル${lv}/5 ${LV[lv]}"><span class="segs" aria-hidden="true">${[1,2,3,4,5].map(i=>`<i${i<=lv?"":` class="o"`}></i>`).join("")}</span>${LV[lv]}</span><span class="cat">${esc(CATS[r.category]||r.category||"")}</span>${flag}</div>
    <div class="t">${esc(r.text)}</div>
    <div class="sub"><span class="src${HI_SRC[r.source_type]?" hi":""}">${esc(r.source||"")}</span><span>${fdate(r.date)}（${daysAgo(r.date)}）</span></div>
  </${tag}>`;
}

const inPeriod = r => st.period==="all" || age(r.date) <= +st.period;
function base(){ // 期間・検索だけを当てた集合（ヒートマップの母数）
  let a=all.filter(inPeriod);
  if(st.q){ const t=st.q.toLowerCase(); a=a.filter(r=>((r.product||"")+" "+r.text+" "+(r.source||"")).toLowerCase().includes(t)); }
  return a;
}
function filtered(){
  let a=base();
  if(st.cat!=="all") a=a.filter(r=>r.category===st.cat);
  if(st.score!=="all") a=a.filter(r=>r.score===+st.score);
  if(st.sort==="score") a.sort((x,y)=>y.score-x.score||new Date(y.date)-new Date(x.date));
  else a.sort((x,y)=>new Date(y.date)-new Date(x.date)||y.score-x.score);
  return a;
}
const catsIn = () => Object.keys(CATS).filter(c=>all.some(r=>r.category===c));

function renderMap(){
  const b=base(), cats=catsIn(), hm=$(".hm"), cs=getComputedStyle(hm);
  const hex=x=>{ const n=parseInt(x.trim().replace("#",""),16); return [n>>16,n>>8&255,n&255]; }, A=hex(cs.getPropertyValue("--h0")), B=hex(cs.getPropertyValue("--h1"));
  const shade=t=>`rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(",")})`;
  const cnt=(c,s)=>b.filter(r=>(c==="all"||r.category===c)&&r.score===s).length;
  const lvls=[5,4,3,2,1];
  let max=1; cats.forEach(c=>lvls.forEach(s=>{ max=Math.max(max,cnt(c,s)); }));
  const cell=(c,s,k,m)=>{
    const lab=`${c==="all"?"合計":CATS[c]}・${LV[s]}：${k}件`;
    if(!k) return `<button class="c z" type="button" disabled aria-label="${lab}">·</button>`;
    const tt=.1+.9*Math.sqrt(k/m), sel=st.cat===c&&st.score==s;
    const dim=(c!=="all"&&st.cat!=="all"&&st.cat!==c)||(st.score!=="all"&&st.score!=s);
    return `<button class="c${sel?" sel":""}${dim?" dim":""}" type="button" data-c="${c}" data-s="${s}" style="background:${shade(tt)};color:${tt>.55?"#fff":"var(--text)"}" aria-label="${lab}" aria-pressed="${sel}">${k}</button>`;
  };
  let h=`<span class="corner"></span>`+lvls.map(s=>`<button type="button" class="col${st.score==s?" on":""}" data-s="${s}" aria-pressed="${st.score==s}"><i style="background:var(--l${s})"></i><span>${LV[s]}</span></button>`).join("");
  cats.forEach(c=>{
    h+=`<button type="button" class="row${st.cat===c?" on":""}${st.cat!=="all"&&st.cat!==c?" dim":""}" data-c="${c}" aria-pressed="${st.cat===c}"><span>${CATS[c]}</span><small>${b.filter(r=>r.category===c).length}件</small></button>`+lvls.map(s=>cell(c,s,cnt(c,s),max)).join("");
  });
  const tmax=Math.max(1,...lvls.map(s=>cnt("all",s)));
  h+=`<span class="line"></span><button type="button" class="row total" data-c="all"><span>合計</span><small>${b.length}件</small></button>`+lvls.map(s=>cell("all",s,cnt("all",s),tmax)).join("");
  h+=`<span></span><span class="scale" aria-hidden="true"><span>← 出典が強い</span><span>出典が弱い →</span></span>`;
  hm.innerHTML=h;
}

function renderControls(){
  const b=base();
  $(".periods").innerHTML=PERIODS.map(([v,l])=>`<button class="${st.period===v?"on":""}" type="button" data-p="${v}" aria-pressed="${st.period===v}">${l}</button>`).join("");
  $(".sorts").innerHTML=SORTS.map(([v,l])=>`<button class="${st.sort===v?"on":""}" type="button" data-o="${v}" aria-pressed="${st.sort===v}">${l}</button>`).join("");
  $(".cats").innerHTML=`<button class="chip${st.cat==="all"?" on":""}" type="button" data-c="all" aria-pressed="${st.cat==="all"}">すべて<small>${b.length}</small></button>`
    +catsIn().map(c=>`<button class="chip${st.cat===c?" on":""}" type="button" data-c="${c}" aria-pressed="${st.cat===c}">${CATS[c]}<small>${b.filter(r=>r.category===c).length}</small></button>`).join("");
  const on=$(".cats .on"), cs=$(".cats");
  if(on&&(on.offsetLeft<cs.scrollLeft||on.offsetLeft+on.offsetWidth>cs.scrollLeft+cs.clientWidth)) cs.scrollLeft=on.offsetLeft-cs.clientWidth/2+on.offsetWidth/2;
}

function renderList(){
  const a=filtered(), page=a.slice(0,shown);
  let h="", last="";
  page.forEach(r=>{
    const g=st.sort==="date"?month(r.date):LV[Math.min(5,Math.max(1,r.score|0))];
    if(g!==last){ const n=a.filter(x=>(st.sort==="date"?month(x.date):LV[Math.min(5,Math.max(1,x.score|0))])===g).length; h+=`<div class="grp"><span>${g}</span><small>${n}件</small></div>`; last=g; }
    h+=card(r);
  });
  $(".rumors").innerHTML=a.length?h:`<div class="empty">この条件に当てはまる噂はありません。<br><small>期間を「すべて」にするか、絞り込みを外してみてください。</small></div>`;
  const more=$(".more"); more.hidden=a.length<=shown; more.textContent=`もっと見る（残り${a.length-shown}件）`;
  $(".rcount").textContent=a.length;
  const parts=[PERIOD_DESC[st.period]];
  if(st.cat!=="all") parts.push(CATS[st.cat]||st.cat);
  if(st.score!=="all") parts.push(LV[st.score]);
  if(st.q) parts.push(`「${st.q}」`);
  $(".active-desc").textContent=`（${parts.join(" × ")}）`;
  $(".reset").hidden=JSON.stringify(st)===JSON.stringify(D);
  $(".qclear").hidden=!st.q;
}

function render(keep){
  if(!keep) shown=PAGE;
  $(".map-period").textContent=PERIOD_DESC[st.period]+"の内訳";
  renderMap(); renderControls(); renderList(); syncHash();
}

function syncHash(){
  const p=new URLSearchParams();
  Object.keys(D).forEach(k=>{ if(st[k]!==D[k]) p.set(k,st[k]); });
  const h=p.toString();
  history.replaceState(null,"",h?"#"+h:location.pathname+location.search);
}
function readHash(){
  const p=new URLSearchParams(location.hash.slice(1));
  Object.keys(D).forEach(k=>{ if(p.has(k)) st[k]=p.get(k); });
  if(st.sort==="product") st.sort="date"; // 旧版の「製品名順」で共有されたURL
}

function toList(){ // 絞り込んだら、一覧の見出しまで送る（サイトの固定ヘッダーと検索バーの下に止める）
  const y=$(".all-title").getBoundingClientRect().top+scrollY-(parseFloat($(".bar").style.getPropertyValue("--tm-top"))||0)-8;
  scrollTo({top:y,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});
}

function onMap(e){
  const t=e.target.closest("[data-c],[data-s]"); if(!t||t.disabled) return;
  const c=t.dataset.c, s=t.dataset.s;
  if(c!==undefined&&s!==undefined){ const same=st.cat===c&&st.score===s; st.cat=same?"all":c; st.score=same?"all":s; }
  else if(c!==undefined) st.cat=st.cat===c&&c!=="all"?"all":c;
  else st.score=st.score===s?"all":s;
  render(); toList();
}

function stickTop(){ // サイトの固定ヘッダーの下に検索バーを止める
  let hs=[], tk=0, to, ls=0;
  const scan=()=>{ hs=[...document.querySelectorAll("body *")].filter(e=>e!==HOST&&e.offsetWidth>innerWidth/2&&e.offsetHeight<160&&getComputedStyle(e).position==="fixed"); };
  const f=()=>{ tk=0; let top=0; if((!hs.length||!hs.every(e=>e.isConnected))&&Date.now()-ls>1000){ ls=Date.now(); scan(); }
    hs.forEach(e=>{ const r=e.getBoundingClientRect(); if(r.top<=1&&r.bottom>0&&getComputedStyle(e).visibility!=="hidden") top=Math.max(top,r.bottom); });
    $(".bar").style.setProperty("--tm-top",Math.round(top)+"px"); };
  addEventListener("scroll",()=>{ if(!tk) tk=requestAnimationFrame(f); clearTimeout(to); to=setTimeout(f,400); },{passive:true});
  addEventListener("resize",()=>{ scan(); f(); }); scan(); f(); setTimeout(()=>{ scan(); f(); },1500);
}

async function init(){
  readHash(); stickTop();
  $(".q").value=st.q;
  $(".hm").addEventListener("click",onMap);
  $(".periods").addEventListener("click",e=>{ const b=e.target.closest("[data-p]"); if(!b) return; st.period=b.dataset.p; render(); });
  $(".sorts").addEventListener("click",e=>{ const b=e.target.closest("[data-o]"); if(!b) return; st.sort=b.dataset.o; render(); });
  $(".cats").addEventListener("click",e=>{ const b=e.target.closest("[data-c]"); if(!b) return; st.cat=b.dataset.c; render(); });
  // 値はその場で読む：Shadow DOM の中のイベントは、配り終わると e.target が空になる（遅らせて読むと検索が効かなかった）
  let tm; $(".q").addEventListener("input",e=>{ const v=e.target.value.trim(); clearTimeout(tm); tm=setTimeout(()=>{ st.q=v; render(); },150); });
  $(".reset").addEventListener("click",()=>{ st={...D}; $(".q").value=""; render(); });
  $(".qclear").addEventListener("click",e=>{ e.preventDefault(); $(".q").value=""; st.q=""; render(); $(".q").focus(); });
  $(".more").addEventListener("click",()=>{ shown+=PAGE; render(true); });
  try{
    const r=await fetch(DATA_URL+"?t="+Date.now());
    if(!r.ok) throw new Error("データの取得に失敗しました（"+r.status+"）");
    const data=await r.json();
    all=(data.rumors||[]).filter(x=>(x.score||0)>=1).map(fixCat).map(x=>({...x,text:x.rumor||""}));
    NOW=new Date(data.updated||Date.now());
    $(".s-total").textContent=all.length.toLocaleString("ja-JP");
    $(".s-updated").textContent=data.updated?fdate(data.updated):"—";
    const hi=all.filter(x=>x.score>=4).sort((x,y)=>y.score-x.score||new Date(y.date)-new Date(x.date));
    const recent=hi.filter(x=>age(x.date)<=30), feat=(recent.length?recent:hi).slice(0,FEATURED);
    if(!recent.length) $(".sec").textContent="注目の噂";
    $(".featured").innerHTML=feat.length?feat.map(card).join(""):`<div class="empty">今は、注目として出せる噂がありません。</div>`;
    render();
  }catch(e){
    $(".featured").innerHTML=$(".rumors").innerHTML=`<div class="empty">データを読み込めませんでした。時間をおいて開き直してください。<br><small>${esc(e.message)}</small></div>`;
  }
  HOST.classList.add("ready");
}
init();
})();
