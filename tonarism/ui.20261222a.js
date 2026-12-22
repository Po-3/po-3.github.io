/* となりずむ 2026-12-16 デザイン修正のJS（運営者OK済みの項目だけ）。CSSは site-css/tonarism.css 末尾の同じ日付の節。
   読み込み：はてな 詳細設定「headに要素を追加」に <script defer src=".../tonarism/ui.<版>.js">。
   同じ欄の1行 <script> が、トップ1ページ目に html.tnr-top、2ページ目以降に html.tnr-p2 を先に付ける（帯の置き場とページ送りの場所をCSSで最初から決め、画面をずらさないため）。 */
(function(){
  var D=document,H=D.documentElement;
  var isAbout=/^\/about\/?$/.test(location.pathname);
  var pageNo=+((location.search.match(/[?&]page=(\d+)/)||[])[1]||1);
  function body(){return D.body}
  function isEntry(){return body().classList.contains('page-entry')&&!isAbout}

  /* [3] 完全保存版：トップ1ページ目と記事下以外は本文の後ろへ。点の列は「n / 15」 */
  function evs(){
    D.querySelectorAll('section.tnr-evs').forEach(function(ev){
      if(!H.classList.contains('tnr-top')&&!body().classList.contains('page-entry')&&!isAbout&&!ev.classList.contains('tnr-moved')){
        var ct=D.getElementById('content');if(ct){ct.after(ev);ev.classList.add('tnr-moved')}
      }
      var pz=ev.querySelector('.tnr-evs-pz');
      if(pz&&!ev.dataset.tnrPaused){ev.dataset.tnrPaused='1';if(pz.getAttribute('aria-pressed')!=='true'){try{pz.click()}catch(e){}}}
      if(ev.querySelector('.tnr-evs-count'))return;
      var dl=ev.querySelector('.tnr-evs-dl'),bt=dl?dl.querySelectorAll('button'):[],total=bt.length;
      if(!total)return;
      var c=D.createElement('div');c.className='tnr-evs-count';c.setAttribute('aria-live','polite');
      var d=ev.querySelector('.tnr-evs-d');(d||ev).appendChild(c);
      var ul=ev.querySelector('.tnr-evs-l');
      function upd(){
        var i=-1;for(var k=0;k<bt.length;k++){if(bt[k].getAttribute('aria-current')==='true'){i=k;break}}
        if(i<0&&ul){var li=ul.querySelector('li');if(li&&li.offsetWidth)i=Math.round(ul.scrollLeft/li.offsetWidth)}
        c.textContent=(Math.max(0,Math.min(total-1,i))+1)+' / '+total;
      }
      upd();
      new MutationObserver(upd).observe(dl,{subtree:true,attributes:true,attributeFilter:['aria-current']});
      if(ul){var t=0;ul.addEventListener('scroll',function(){if(t)return;t=requestAnimationFrame(function(){t=0;upd()})},{passive:true})}
    });
  }

  /* [6] 一覧カードのカテゴリ「＋」→「ほか◯件」 */
  function more(){
    D.querySelectorAll('.archive-entries .categories').forEach(function(c){
      if(c.querySelector('.tnr-more'))return;var a=c.querySelectorAll('a');if(a.length<2)return;
      var m=D.createElement('span');m.className='tnr-more';m.textContent='ほか'+(a.length-1)+'件';a[0].appendChild(m);
    });
  }

  /* [7] 404：タブの題名を日本語に、検索窓と「よく読まれている記事」3件 */
  function notFound(){
    if(!/Entry is not found/.test(D.title))return;
    D.title='ページが見つかりません - となりずむ';
    var p=D.querySelector('.no-entry .entry-content p');
    if(!p||D.querySelector('.tnr-404-more'))return;
    var box=D.createElement('div');box.className='tnr-404-more';
    box.innerHTML='<form action="/search" method="get" role="search"><input name="q" type="search" placeholder="キーワードで記事を検索" aria-label="記事を検索"><button type="submit">検索</button></form><h2>よく読まれている記事。<span>まずは、ここから。</span></h2><div class="tnr-404-list"></div>';
    p.after(box);
    fetch('/entries_access_ranking_module?count=3&source=access&enable_customize_format=0&display_entry_image=1&display_entry_image_size_width=640&display_entry_image_size_height=360&display_entry_date=0&display_entry_category=0').then(function(r){return r.text()}).then(function(h){
      var doc=new DOMParser().parseFromString(h,'text/html'),L=box.querySelector('.tnr-404-list');
      doc.querySelectorAll('li').forEach(function(li,i){
        if(i>2)return;var a=li.querySelector('a[href*="/entry/"]'),img=li.querySelector('img');if(!a)return;
        var x=D.createElement('a');x.href=a.href;
        if(img){var im=D.createElement('img');im.alt='';im.loading='lazy';im.src=img.getAttribute('src');x.appendChild(im)}
        var s=D.createElement('span');s.textContent=(li.querySelector('.urllist-title-link')||a).textContent.trim();x.appendChild(s);L.appendChild(x);
      });
    }).catch(function(){});
  }

  /* OS早見表：ベータが無い行の「-」→「現在ベータなし」 */
  function osw(){
    D.querySelectorAll('.tnr-osw-row').forEach(function(r){
      var l=r.querySelector('.tnr-osw-label');if(!l||!/ベータ/.test(l.textContent))return;
      r.querySelectorAll('span').forEach(function(s){if(s.childElementCount===0&&s.textContent.trim()==='-'){s.textContent='現在ベータなし';s.classList.add('tnr-osw-none')}});
    });
  }

  /* 2026-12-22 日付の書き方を一覧・記事と同じ 2026-12-22 の形へ（OS早見表・整備済製品は「/」で届く） */
  function dates(root){
    if(!root)return;var w=D.createTreeWalker(root,4),n,re=/(\d{4})\/(\d{2})\/(\d{2})/g;
    while(n=w.nextNode())if(re.test(n.nodeValue)){re.lastIndex=0;n.nodeValue=n.nodeValue.replace(re,'$1-$2-$3')}
    /* 早見表のベータは年（.tnr-osw-y）と月日が別の要素。年が見えている幅だけ直す（隠れる幅は「12/16」のまま） */
    root.querySelectorAll('.tnr-osw-y').forEach(function(y){
      var t=y.nextSibling;if(!y.offsetWidth||!/^\d{4}\/$/.test(y.textContent)||!t||t.nodeType!==3)return;
      y.textContent=y.textContent.replace('/','-');t.nodeValue=t.nodeValue.replace(/(\d{2})\/(\d{2})/,'$1-$2');
    });
  }
  /* 2026-12-22 「カテゴリー」と「カテゴリ」の混在をなくす */
  function catName(){
    D.querySelectorAll('.hatena-module-category .hatena-module-title').forEach(function(t){
      var w=D.createTreeWalker(t,4),n;while(n=w.nextNode())if(n.nodeValue.trim()==='カテゴリー')n.nodeValue=n.nodeValue.replace('カテゴリー','カテゴリ');
    });
  }
  /* 2026-12-22 広告のスクリプトごと遮断されている人には、白い空のカードを残さない。
     adsbygoogle.js は async なので、読めても失敗しても window の load より前に結果が出る。読めたときだけ loaded が true になる（遅いだけの人の枠は消さない）。
     最新記事は隠れていた記事と入れ替え、ほかの棚は枠ごと隠す */
  function noAds(){
    if(window.adsbygoogle&&window.adsbygoogle.loaded)return;
    H.classList.add('tnr-noads');
    function sweep(){
      D.querySelectorAll('.tnr-ad-card').forEach(function(s){
        var l=s.parentNode;
        if(l&&l.id==='tnr-latest'){
          var h=[].slice.call(l.children).filter(function(c){return c.classList.contains('archive-entry')&&getComputedStyle(c).display==='none'})[0];
          if(h)l.replaceChild(h,s);else l.removeChild(s);
        }else if(s.style.display!=='none')s.style.setProperty('display','none','important');
      });
    }
    sweep();dispatchEvent(new Event('resize'));
    ['rw-list','tnr-rank'].forEach(function(id){var l=D.getElementById(id);if(l)new MutationObserver(sweep).observe(l,{childList:true})});
  }

  /* 2026-12-22 スマホの3列の表：行見出しの下の2列の幅を、実際の高さが一番低くなる形（1:1・2:3・3:2）に。
     文字量の見積もりでは外れる表があったので測る。空き時間に1回、全部まとめて測る（書く→読むを3回）。
     今の画面とその1画面下までの表は、読んでいる所が動かないよう触らない */
  function tableCols(){
    if(!isEntry()||innerWidth>480)return;
    var ts=[].slice.call(D.querySelectorAll('.entry-content .tnr-table')).filter(function(t){var r=t.querySelector('tr');return r&&r.children.length===3&&t.getBoundingClientRect().top>innerHeight*2});
    if(!ts.length)return;
    var C=['1fr 1fr','minmax(0,2fr) minmax(0,3fr)','minmax(0,3fr) minmax(0,2fr)'],h=C.map(function(c){
      ts.forEach(function(t){t.style.setProperty('--tnr-cols',c)});return ts.map(function(t){return t.offsetHeight})});
    ts.forEach(function(t,i){var b=0;if(h[1][i]<h[b][i]-8)b=1;if(h[2][i]<h[b][i]-8)b=2;t.style.setProperty('--tnr-cols',C[b])});
  }

  /* 日別アーカイブ：「2026-12-15から1日間の記事一覧」→「12月15日の記事。」 */
  function dayHead(){
    var ah=D.querySelector('h2.archive-heading');if(!ah)return;
    var m=ah.textContent.match(/(\d{4})-(\d{2})-(\d{2})から1日間の記事一覧/);
    if(m)ah.textContent=(+m[2])+'月'+(+m[3])+'日の記事。';
  }

  /* トップの2ページ目以降：「‹ 前へ／Nページ目／次へ ›」 */
  function pager(){
    if(pageNo<2||!body().classList.contains('page-index'))return;
    if(D.querySelector('.tnr-pager'))return;
    var pg=D.querySelector('.pager');if(!pg)return;
    var nx=D.querySelector('.pager-next a'),prev=pageNo-1;
    var bar=D.createElement('nav');bar.className='tnr-pager';bar.setAttribute('aria-label','ページ送り');
    var a1=D.createElement('a');a1.href='/'+(prev>1?'?page='+prev:'');a1.textContent='‹ 前へ';bar.appendChild(a1);
    var sp=D.createElement('span');sp.textContent=pageNo+'ページ目';bar.appendChild(sp);
    if(nx){var a2=D.createElement('a');a2.href=nx.getAttribute('href');a2.textContent='次へ ›';bar.appendChild(a2)}
    pg.after(bar);H.classList.add('tnr-p2-ready');
  }

  /* [4] 記事：カテゴリが3つ以上なら、スマホは2つ＋「ほか◯件」（隠すのはCSS） */
  function cats(){
    if(!isEntry()||D.querySelector('.tnr-cat-more'))return;
    var cs=D.querySelectorAll('.entry-header .entry-categories a.entry-category-link');
    if(cs.length<3)return;
    var m=D.createElement('span');m.className='tnr-cat-more';m.textContent='ほか'+(cs.length-2)+'件';cs[cs.length-1].after(m);
    /* 2026-12-17：押すと残りを開く／閉じる（見た目はCSSが aria-expanded で切り替える） */
    var lb=m.textContent;m.setAttribute('role','button');m.setAttribute('tabindex','0');m.setAttribute('aria-expanded','false');
    function tg(){var o=m.getAttribute('aria-expanded')!=='true';m.setAttribute('aria-expanded',o?'true':'false');m.textContent=o?'閉じる':lb}
    m.addEventListener('click',tg);m.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();tg()}});
  }

  /* [5] スマホのTOP横長リスト：サムネの画像をカードの変数へ写し、ぼかした地を1枚敷く */
  function tint(){
    D.querySelectorAll('#tnr-latest>.archive-entry:nth-child(n+2)').forEach(function(e){
      var t=e.querySelector('.entry-thumb');if(!t)return;
      var bg=t.style.backgroundImage;if(!bg||bg==='none')return; /* getComputedStyle はページ全体のスタイル計算を走らせ、スマホで100ms超の待ちになったので使わない */
      if(e.style.getPropertyValue('--tnr-thumb')!==bg)e.style.setProperty('--tnr-thumb',bg);
      if(!e.querySelector('.tnr-tint')){var d=D.createElement('span');d.className='tnr-tint';d.setAttribute('aria-hidden','true');e.insertBefore(d,e.firstChild)}
    });
  }

  /* 目次の追従と読書バー（記事ページだけ。スクロール1回につき1フレームで計算） */
  var hs=null,toc=null,links=null,head=null,isl=null,ent=null,lastId='';
  function setupReading(){
    hs=[].slice.call(D.querySelectorAll('.entry-content h2[id]'));if(!hs.length)return false;
    ent=D.querySelector('.entry-content');
    toc=D.querySelector('.tnr-stoc');
    if(toc){
      toc.classList.add('tnr-trk');links=[].slice.call(toc.querySelectorAll('a'));
      head=[].slice.call(toc.querySelectorAll('*')).filter(function(e){return e.childElementCount===0&&/この記事の目次/.test(e.textContent)})[0]||null;
    }
    return true;
  }
  function idOf(a){try{return decodeURIComponent((a.getAttribute('href')||'').split('#')[1]||'')}catch(e){return ''}}
  function island(){
    isl=D.createElement('button');isl.type='button';isl.className='tnr-island';isl.setAttribute('aria-label','目次へ移動');
    isl.innerHTML='<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="9" fill="none" stroke="#3a3a3c" stroke-width="2.5"/><circle class="r" cx="11" cy="11" r="9" fill="none" stroke="#2997ff" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="56.5" transform="rotate(-90 11 11)"/></svg><b></b><i></i>';
    isl.addEventListener('click',function(){var t=toc||D.querySelector('.table-of-contents');if(t)t.scrollIntoView({behavior:'smooth',block:'start'})});
    D.body.appendChild(isl);
  }
  function reading(){
    var y=scrollY+120,cur=hs[0];
    for(var k=0;k<hs.length;k++){if(hs[k].getBoundingClientRect().top+scrollY<=y)cur=hs[k];else break}
    if(toc&&cur.id!==lastId){
      lastId=cur.id;var idx=0;
      links.forEach(function(a,i){var on=idOf(a)===cur.id;a.classList.toggle('tnr-here',on);if(on)idx=i+1});
      if(head&&idx){var pos=head.querySelector('.tnr-stoc-pos');if(!pos){pos=D.createElement('span');pos.className='tnr-stoc-pos';head.appendChild(pos)}pos.textContent=idx+' / '+links.length}
    }
    if(!ent)return;
    if(scrollY<500){if(isl)isl.style.display='none';H.classList.remove('tnr-island-on');return}
    if(!isl)island();
    var top=ent.getBoundingClientRect().top+scrollY,pr=Math.max(0,Math.min(1,(scrollY+innerHeight*0.3-top)/ent.offsetHeight));
    H.classList.add('tnr-island-on');
    /* 2026-12-22：スマホは本文が終わったら消す（PCは見出しの範囲の外でCSSが消す） */
    if(innerWidth<769&&ent.getBoundingClientRect().bottom<60){isl.style.display='none';return}
    isl.style.display='';
    var b=isl.querySelector('b'),tx=cur.textContent.trim();if(b.textContent!==tx)b.textContent=tx;
    isl.querySelector('.r').setAttribute('stroke-dashoffset',String(56.5*(1-pr)));
    isl.querySelector('i').textContent=Math.round(pr*100)+'%';
  }


  /* [改3] 記事の終わり：関連記事を共有ボタンの直前へ（読み終えた直後に次の記事） */
  function relUp(){
    if(!isEntry())return;
    var rel=D.querySelector('.entry-footer .hatena-module-related-entries'),sh=D.querySelector('.tnr-share'); /* 本文の下の関連記事だけ。サイドバーの「関連記事」（日付なし）は動かさない */
    if(!rel||!sh||rel.classList.contains('tnr-rel-up'))return;
    if(!sh.parentNode)return;
    sh.parentNode.insertBefore(rel,sh);rel.classList.add('tnr-rel-up'); /* 「編集方針」の一文の下、シェアの上（比較画像と同じ位置） */
  }
  /* [改5] 検索結果の見出し：「iPhone, 18 の検索結果:」→「「iPhone 18」の検索結果」 */
  function searchHead(){
    if(!/^\/search\/?$/.test(location.pathname))return;
    var h=D.querySelector('.archive-heading');if(!h||h.dataset.tnrQ)return;
    var q='';try{q=(new URLSearchParams(location.search).get('q')||'').trim()}catch(e){}
    if(!q||!/の検索結果/.test(h.textContent))return;
    h.textContent='「'+q+'」の検索結果';h.dataset.tnrQ='1';
  }
  /* [改4] スマホのカテゴリ・検索・日付の一覧にも代表色の地（追加読み込みで増えた行にも） */
  var catObs=false;
  function catTint(){
    if(H.classList.contains('tnr-top')||H.classList.contains('tnr-p2')||!body().classList.contains('page-archive')||body().classList.contains('page-index'))return;
    if(!matchMedia('(max-width:767px)').matches)return;
    D.querySelectorAll('.archive-entries>section.archive-entry').forEach(function(e){
      var t=e.querySelector('.entry-thumb');if(!t)return;
      var bg=t.style.backgroundImage;if(!bg||bg==='none')return;
      if(e.style.getPropertyValue('--tnr-thumb')!==bg)e.style.setProperty('--tnr-thumb',bg);
      if(!e.querySelector('.tnr-tint')){var d=D.createElement('span');d.className='tnr-tint';d.setAttribute('aria-hidden','true');e.insertBefore(d,e.firstChild)}
    });
    var l=D.querySelector('.archive-entries');
    if(l&&!catObs){catObs=true;new MutationObserver(function(){idle(catTint,{timeout:1000})}).observe(l,{childList:true})}
  }

  var idle=window.requestIdleCallback||function(f){return setTimeout(f,200)};
  function run(){evs();more();notFound();osw();dates(D.querySelector('.tnr-osw'));dates(D.getElementById('rw-list'));catName();dayHead();pager();cats();relUp();searchHead();idle(tint,{timeout:2000});idle(catTint,{timeout:2000})}
  function boot(){
    run();idle(tableCols,{timeout:1500});setTimeout(run,1500);setTimeout(run,4000);
    if(isEntry()&&setupReading()){
      var q=0;addEventListener('scroll',function(){if(q)return;q=requestAnimationFrame(function(){q=0;reading()})},{passive:true});reading();
    }
    var w=D.getElementById('tnr-osw')||D.querySelector('.tnr-osw');
    if(w)new MutationObserver(function(){osw();dates(w)}).observe(w,{childList:true,subtree:true});
    var rl=D.getElementById('rw-list');if(rl)new MutationObserver(function(){dates(rl)}).observe(rl,{childList:true,subtree:true});
    if(D.readyState==='complete')noAds();else addEventListener('load',noAds);
  }
  if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',boot);else boot();
})();
