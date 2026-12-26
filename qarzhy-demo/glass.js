/* =========================================================
   Qarzhy — Liquid Glass қабаты (демо)
   1.1.0 дизайнына тимейді: тек қозғалыс пен шыны әсер қосады.
   1) Док пилюлясы — шыны линза: сүйретуге болады, жылжығанда созылады
   2) .seg таңдағыштары — шыны линза, саусақпен сүйретіледі
   3) Ауыстырғыштар (.sw) — тұтқасы шыныдай созылады
   4) Өшіруді растау — «оңға сырғыт» батырмасы → ✓ Дайын
   5) Тақырып ауысқанда — экран бойымен түрлі-түсті толқын
   ========================================================= */
(function(){
var css = `
/* --- шыны линза жалпы --- */
.lg-lens{will-change:transform,left;transition:left .34s var(--spring),width .34s var(--spring),transform .26s var(--spring),background .25s,box-shadow .25s!important}
.lg-lens.lg-on{
  background:linear-gradient(180deg,rgba(255,255,255,.62),rgba(255,255,255,.22) 60%,rgba(255,255,255,.4))!important;
  box-shadow:inset 0 1px 1px rgba(255,255,255,.95),inset 0 -1px 1px rgba(0,0,0,.10),inset 0 0 0 1px rgba(255,255,255,.55),
             inset 6px 8px 14px -8px rgba(255,255,255,.9),inset -6px -8px 14px -8px rgba(120,140,160,.35),0 10px 24px -8px rgba(0,0,0,.35)!important}
html.dark .lg-lens.lg-on{background:rgba(255,255,255,.10)!important;box-shadow:inset 0 1px 1px rgba(255,255,255,.55),inset 0 0 0 1px rgba(255,255,255,.22),inset 6px 8px 14px -8px rgba(255,255,255,.35),0 10px 24px -8px rgba(0,0,0,.7)!important}
.lg-lens.lg-drag{transition:transform .25s var(--spring),background .25s,box-shadow .25s!important}

/* док */
.dock .pill.lg-lens{height:40px}
.dock .pill.lg-on{transform:scale(1.28,1.18);z-index:2;background:linear-gradient(180deg,rgba(236,255,160,.95),rgba(210,244,92,.5) 60%,rgba(210,244,92,.8))!important;box-shadow:inset 0 1px 1px rgba(255,255,255,.9),inset 0 0 0 1px rgba(255,255,255,.35),0 8px 20px -6px rgba(210,244,92,.55)!important}
.dock.lg-dragging button{transition:transform .25s var(--spring),opacity .15s}
.dock.lg-dragging button.lg-under{transform:scale(1.18);opacity:1}
.dock.lg-dragging button.lg-under svg.i{color:var(--lime)}

/* seg */
.seg .thumb.lg-on{transform:scale(1.14,1.22);z-index:2}
.seg.lg-dragging button.lg-under{color:var(--ink)}
.seg{touch-action:pan-y}

/* ауыстырғыш */
.sw::after{transition:left .42s var(--spring),width .3s var(--spring),background .2s,box-shadow .2s}
.sw.lg-press::after{width:30px;background:linear-gradient(180deg,#fff,rgba(255,255,255,.55));
  box-shadow:inset 0 1px 1px #fff,inset 0 0 0 1px rgba(255,255,255,.7),0 4px 10px -3px rgba(0,0,0,.35)}
.sw.on.lg-press::after{left:13px}

/* сырғытып растау */
.lg-slide{position:relative;height:56px;border-radius:99px;background:var(--sf2);overflow:hidden;margin-top:14px;touch-action:none;user-select:none;-webkit-user-select:none}
.lg-slide .fill{position:absolute;left:0;top:0;bottom:0;width:56px;border-radius:99px;background:var(--neg);transition:width .45s var(--spring)}
.lg-slide .lbl{position:absolute;inset:0;display:grid;place-items:center;font-size:14.5px;font-weight:600;color:var(--mute);padding-left:40px;
  background:linear-gradient(90deg,var(--mute) 0 40%,var(--ink) 50%,var(--mute) 60% 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:lgShine 2.4s linear infinite}
@keyframes lgShine{from{background-position:100% 0}to{background-position:-150% 0}}
.lg-slide .knob{will-change:left,transform;position:absolute;top:4px;left:4px;width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:#fff;color:#141412;
  box-shadow:0 2px 8px rgba(0,0,0,.18);transition:left .45s var(--spring),transform .3s var(--spring),background .2s,box-shadow .2s;cursor:grab;z-index:2}
.lg-slide .knob svg{width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.lg-slide.drag .knob{transition:transform .3s var(--spring),background .2s,box-shadow .2s;transform:scale(1.22,1.12);background:linear-gradient(180deg,rgba(255,255,255,.75),rgba(255,255,255,.3));
  box-shadow:inset 0 1px 1px #fff,inset 0 0 0 1px rgba(255,255,255,.7),inset 6px 8px 14px -8px #fff,0 10px 22px -6px rgba(0,0,0,.4)}
.lg-slide.drag .fill{transition:none}
.lg-slide.ok .lbl{opacity:0}
.lg-slide.ok .fill{width:100%!important}
.lg-slide.ok .knob{left:calc(100% - 52px)!important;transform:scale(1);background:#fff;color:var(--neg)}
.lg-slide.ok .knob .ar{display:none}.lg-slide .knob .ck{display:none}.lg-slide.ok .knob .ck{display:block;animation:lgPop .45s var(--spring)}
.lg-slide .done{position:absolute;inset:0;display:grid;place-items:center;padding-right:40px;color:#fff;font-weight:650;font-size:15px;opacity:0;transition:opacity .25s .15s}
.lg-slide.ok .done{opacity:1}
@keyframes lgPop{from{transform:scale(.2) rotate(-30deg)}to{transform:none}}
.dlg-box .lg-cancel{display:block;width:100%;margin-top:8px;padding:12px;font-size:14px;font-weight:550;color:var(--mute)}

/* тақырып толқыны */
::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}
#lg-ring{position:fixed;left:0;top:0;width:0;height:0;border-radius:50%;pointer-events:none;z-index:9999;transform:translate(-50%,-50%);
  background:conic-gradient(from 0deg,#D2F45C,#5CE1E6,#6366F1,#F472B6,#F59E0B,#D2F45C);
  -webkit-mask:radial-gradient(closest-side,transparent calc(100% - 26px),#000 calc(100% - 18px),transparent);mask:radial-gradient(closest-side,transparent calc(100% - 26px),#000 calc(100% - 18px),transparent);
  filter:blur(6px) saturate(1.3);opacity:0}
html{-webkit-tap-highlight-color:transparent}button,.seg,.dock{touch-action:manipulation}
@media (prefers-reduced-motion:reduce){.lg-lens,.lg-slide *{transition:none!important;animation:none!important}}
`;
var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

function buzzL(){ try{ navigator.vibrate && navigator.vibrate(8); }catch(e){} }

/* ========== 1) ДОК: шыны линза + сүйрету ========== */
var dk = { on:false, sx:0, px:0, moved:false };
function dockBtns(){ return Array.prototype.slice.call($('dock').querySelectorAll('button[data-tab]')); }
function nearest(x){
  var best = null, bd = 1e9;
  dockBtns().forEach(function(b){ var c = b.offsetLeft + b.offsetWidth / 2, d = Math.abs(c - x); if(d < bd){ bd = d; best = b; } });
  return best;
}
document.addEventListener('pointerdown', function(e){
  var dock = $('dock'); if(!dock || !dock.contains(e.target)) return;
  var b = e.target.closest('button[data-tab]'); if(!b || !b.classList.contains('on')) return;
  var pill = dock.querySelector('.pill'); if(!pill) return;
  dk = { on:true, sx:e.clientX, px:pill.offsetLeft, moved:false, pill:pill, dock:dock, id:e.pointerId };
  pill.classList.add('lg-lens', 'lg-on', 'lg-drag'); buzzL();
}, true);
document.addEventListener('pointermove', function(e){
  if(!dk.on || e.pointerId !== dk.id) return;
  var dx = e.clientX - dk.sx; if(Math.abs(dx) > 6) dk.moved = true;
  if(!dk.moved) return;
  e.preventDefault();
  var x = Math.max(4, Math.min(dk.dock.clientWidth - 56, dk.px + dx));
  dk.pill.style.left = x + 'px';
  var v = Math.min(.35, Math.abs(dx - (dk.lastDx || 0)) / 30); dk.lastDx = dx;
  dk.pill.style.transform = 'scale(' + (1.28 + v) + ',' + (1.18 - v / 2) + ')';
  dk.dock.classList.add('lg-dragging');
  var n = nearest(x + 26);
  dockBtns().forEach(function(b){ b.classList.toggle('lg-under', b === n); });
  if(n !== dk.under){ dk.under = n; buzzL(); }
}, { passive:false });
function dockEnd(e){
  if(!dk.on) return; dk.on = false;
  var pill = dk.pill, dock = dk.dock;
  pill.classList.remove('lg-drag'); pill.style.transform = '';
  dock.classList.remove('lg-dragging'); dockBtns().forEach(function(b){ b.classList.remove('lg-under'); });
  if(dk.moved){
    var n = nearest(pill.offsetLeft + 26);
    dock._lgSkip = true;
    if(n && n.dataset.tab !== lastTab){ pillX = pill.offsetLeft; go(n.dataset.tab); }
    else movePill(lastTab);
  }
  setTimeout(function(){ var p = $('dock').querySelector('.pill'); if(p) p.classList.remove('lg-on'); }, dk.moved ? 120 : 260);
}
document.addEventListener('pointerup', dockEnd, true);
document.addEventListener('pointercancel', dockEnd, true);
document.addEventListener('click', function(e){
  var dock = $('dock'); if(dock && dock._lgSkip && dock.contains(e.target)){ dock._lgSkip = false; e.stopPropagation(); e.preventDefault(); }
}, true);

/* басқан кезде (сүйретпей) — линза бір сәт «ұшады» */
var mp0 = movePill;
movePill = function(tab){
  var prev = pillX;
  mp0(tab);
  var pill = $('dock').querySelector('.pill'); if(!pill) return;
  pill.classList.add('lg-lens');
  if(prev !== null && pillX !== null && Math.abs(prev - pillX) > 4 && !dk.on){
    pill.classList.add('lg-on');
    clearTimeout(pill._t); pill._t = setTimeout(function(){ pill.classList.remove('lg-on'); }, 300);
  }
};

/* ========== 2) SEG: шыны линза + сүйрету ========== */
var es0 = enhanceSegs;
enhanceSegs = function(root, scope){
  es0(root, scope);
  (root || document).querySelectorAll('.seg').forEach(function(sg){
    var th = sg.querySelector('.thumb'); if(!th) return;
    th.classList.add('lg-lens');
    sg.querySelectorAll('button').forEach(function(b){
      if(b._lg) return; b._lg = 1;
      b.addEventListener('click', function(){ if(sg._lgDragged) return; th.classList.add('lg-on'); clearTimeout(th._t); th._t = setTimeout(function(){ th.classList.remove('lg-on'); }, 300); });
    });
    if(sg._lgBound) return; sg._lgBound = 1;
    var s = null;
    sg.addEventListener('pointerdown', function(e){
      var b = e.target.closest('button'); if(!b || !b.classList.contains('on')) return;
      s = { sx:e.clientX, l:th.offsetLeft, w:th.offsetWidth, moved:false, id:e.pointerId };
      sg._lgDragged = false; th.classList.add('lg-on', 'lg-drag');
    });
    sg.addEventListener('pointermove', function(e){
      if(!s || e.pointerId !== s.id) return;
      var dx = e.clientX - s.sx; if(Math.abs(dx) > 6) s.moved = true; if(!s.moved) return;
      try{ sg.setPointerCapture(e.pointerId); }catch(_){}
      var x = Math.max(4, Math.min(sg.clientWidth - s.w - 4, s.l + dx));
      th.style.left = x + 'px';
      var bs = sg.querySelectorAll('button'), c = x + s.w / 2, best = null, bd = 1e9;
      bs.forEach(function(b){ var d = Math.abs(b.offsetLeft + b.offsetWidth / 2 - c); if(d < bd){ bd = d; best = b; } b.classList.remove('lg-under'); });
      if(best){ best.classList.add('lg-under'); if(best !== s.under){ s.under = best; buzzL(); } }
      sg.classList.add('lg-dragging');
    });
    var end = function(){
      if(!s) return; var was = s; s = null;
      th.classList.remove('lg-drag'); sg.classList.remove('lg-dragging');
      sg.querySelectorAll('button').forEach(function(b){ b.classList.remove('lg-under'); });
      if(was.moved && was.under){
        sg._lgDragged = true;
        th.style.left = was.under.offsetLeft + 'px'; th.style.width = was.under.offsetWidth + 'px';
        th.classList.remove('lg-on'); var u = was.under; setTimeout(function(){ sg._lgDragged = false; if(!u.classList.contains('on')) u.click(); }, 0);
      } else setTimeout(function(){ th.classList.remove('lg-on'); }, 250);
    };
    sg.addEventListener('pointerup', end); sg.addEventListener('pointercancel', end);
    sg.addEventListener('click', function(e){ if(sg._lgDragged){ e.stopPropagation(); e.preventDefault(); } }, true);
  });
};

/* ========== 3) Ауыстырғыштар ========== */
document.addEventListener('pointerdown', function(e){
  var t = e.target.closest('.toggle'); if(!t) return;
  var sw = t.querySelector('.sw'); if(!sw) return;
  sw.classList.add('lg-press');
  var up = function(){ setTimeout(function(){ document.querySelectorAll('.sw.lg-press').forEach(function(x){ x.classList.remove('lg-press'); }); }, 180); document.removeEventListener('pointerup', up); };
  document.addEventListener('pointerup', up);
}, true);

/* ========== 4) Өшіруді растау: оңға сырғыт ========== */
var AR = '<svg viewBox="0 0 24 24" class="ar"><path d="M9 6l6 6-6 6"/></svg><svg viewBox="0 0 24 24" class="ck"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
ask = function(msg, fn, okLabel){
  var d = $('dlg');
  d.innerHTML = '<div class="dlg-box"><p>' + esc(t(msg)) + '</p>' +
    '<div class="lg-slide" id="lg-sl"><i class="fill"></i><span class="lbl">' + t('Оңға сырғыт') + ' — ' + t(okLabel || 'Өшіру').toLowerCase() + '</span><span class="done">' + t('Дайын') + '</span><b class="knob">' + AR + '</b></div>' +
    '<button class="lg-cancel" id="dlg-no">' + t('Болдырмау') + '</button></div>';
  d.classList.remove('out'); d.style.display = 'grid'; d.offsetWidth; d.classList.add('on');
  var close = function(cb){ d.classList.add('out'); setTimeout(function(){ d.classList.remove('on', 'out'); d.style.display = ''; if(cb) cb(); }, 190); };
  $('dlg-no').onclick = function(){ close(); };
  var sl = $('lg-sl'), kn = sl.querySelector('.knob'), fl = sl.querySelector('.fill'), s = null, max = function(){ return sl.clientWidth - 52; };
  var setX = function(x){ kn.style.left = x + 'px'; fl.style.width = (x + 52) + 'px'; };
  sl.addEventListener('pointerdown', function(e){
    if(sl.classList.contains('ok')) return;
    s = { sx:e.clientX, x0:kn.offsetLeft }; sl.classList.add('drag'); try{ sl.setPointerCapture(e.pointerId); }catch(_){} buzzL();
  });
  sl.addEventListener('pointermove', function(e){ if(!s) return; setX(Math.max(4, Math.min(max(), s.x0 + e.clientX - s.sx))); });
  var end = function(){
    if(!s) return; s = null; sl.classList.remove('drag');
    if(kn.offsetLeft > max() * .82){
      sl.classList.add('ok'); try{ navigator.vibrate && navigator.vibrate([10, 40, 18]); }catch(_){}
      setTimeout(function(){ close(fn); }, 420);
    } else { kn.style.left = ''; fl.style.width = ''; }
  };
  sl.addEventListener('pointerup', end); sl.addEventListener('pointercancel', end);
};

/* ========== 5) Тақырып толқыны ========== */
var lastTap = { x: innerWidth / 2, y: innerHeight / 2 };
document.addEventListener('pointerdown', function(e){ lastTap = { x:e.clientX, y:e.clientY }; }, true);
var ring = document.createElement('i'); ring.id = 'lg-ring'; document.body.appendChild(ring);
var stOrig = setTheme;
setTheme = function(m){
  var was = document.documentElement.classList.contains('dark');
  var willDark = m === 'dark' || (m === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  if(was === willDark || matchMedia('(prefers-reduced-motion:reduce)').matches || !document.startViewTransition){ return stOrig(m); }
  var x = lastTap.x, y = lastTap.y, R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  var vt = document.startViewTransition(function(){ stOrig(m); });
  vt.ready.then(function(){
    document.documentElement.animate({ clipPath:['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + R + 'px at ' + x + 'px ' + y + 'px)'] },
      { duration:620, easing:'cubic-bezier(.4,0,.2,1)', pseudoElement:'::view-transition-new(root)' });
    ring.style.left = x + 'px'; ring.style.top = y + 'px';
    ring.animate([{ width:'0px', height:'0px', opacity:1 }, { width:(R * 2) + 'px', height:(R * 2) + 'px', opacity:.9, offset:.85 }, { width:(R * 2.1) + 'px', height:(R * 2.1) + 'px', opacity:0 }],
      { duration:620, easing:'cubic-bezier(.4,0,.2,1)' });
  });
};


/* ========== 6) Нәтиже: «Шығын» панелі (қара + лайм + көкшіл) және лимит өлшегіші ========== */
var css2 = `
:root{--lilac:#B6ADF5;--lilac-ink:#3F35B8}
html.dark{--lilac:#A79DF2;--lilac-ink:#CFC9FF}
.lgx{background:#141412;color:#F1EEE6;border-radius:var(--r);padding:18px 18px 14px;margin-top:12px;position:relative;overflow:hidden}
html.dark .lgx{--pbg:#1C1C19;background:#1C1C19;box-shadow:inset 0 0 0 1px #2A2A26}
.lgx .hd{display:flex;align-items:center;justify-content:space-between;gap:10px}
.lgx .hd span{font-size:13px;color:#A9A69E}
.lgx .big{font-size:42px;font-weight:700;letter-spacing:-.035em;line-height:1.05;margin-top:6px;font-variant-numeric:tabular-nums}
.lgx .big small{font-size:16px;color:#A9A69E;font-weight:550;margin-left:4px;letter-spacing:0}
.lgx .dl{display:inline-flex;align-items:center;gap:5px;margin-top:10px;padding:5px 10px;border-radius:99px;font-size:12.5px;font-weight:600}
.lgx .dl.lo{background:rgba(210,244,92,.14);color:var(--lime)}
.lgx .dl.hi{background:rgba(182,173,245,.16);color:var(--lilac)}
.lgx .dl.no{background:rgba(255,255,255,.07);color:#A9A69E}
.lgx .dl svg{width:13px;height:13px;stroke:currentColor;fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.lgx .empty{font-size:13px;color:#A9A69E;margin-top:10px}
.lgx .empty button{color:var(--lime);font-weight:600}
.lgx .gch{position:relative;height:118px;margin:22px 0 0}
.lgx .gbars{position:absolute;left:0;right:0;top:0;bottom:20px;display:flex;align-items:flex-end;justify-content:space-between}
.lgx .gbars i{position:relative;flex:1;display:flex;justify-content:center;align-items:flex-end;height:100%}
.lgx .gbars i b{display:block;width:min(100%,var(--bw,14px));border-radius:99px;background:rgba(210,244,92,.55);height:var(--h,4px);min-height:4px;transition:height .55s var(--spring),background .25s}
.lgx .gbars i.z b{background:rgba(255,255,255,.09)}
.lgx .gbars i.mx b{background:var(--lime)}
.lgx .gax i.now{color:var(--lime);font-weight:700}
.lgx .gbars i em{position:absolute;bottom:calc(var(--h,4px) + 6px);font-style:normal;font-size:11px;font-weight:650;color:var(--lime);white-space:nowrap;transition:bottom .55s var(--spring)}
.lgx .gavg{position:absolute;left:0;right:0;border-top:1.5px dashed var(--lilac);opacity:.9;transition:bottom .55s var(--spring)}
.lgx .gavg span{position:absolute;left:0;top:-18px;padding:1px 6px 1px 0;background:var(--pbg,#141412);font-size:10.5px;font-weight:600;color:var(--lilac)}
.lgx .gax{position:absolute;left:0;right:0;bottom:0;height:14px;display:flex;justify-content:space-between}
.lgx .gax i{flex:1;text-align:center;font-style:normal;font-size:10.5px;color:#7E7B73;white-space:nowrap}
.lgx .seg{background:rgba(255,255,255,.07);margin-top:14px}
.lgx .seg button{color:#A9A69E}
.lgx .seg button.on{color:#141412}
.lgx .seg .thumb{background:var(--lime)!important;box-shadow:none!important}
.lgx .seg .thumb.lg-on{background:linear-gradient(180deg,rgba(236,255,160,.95),rgba(210,244,92,.6))!important}
.lgx .seg.has-thumb button.on{color:#141412}

.lgl .hd{display:flex;justify-content:space-between;align-items:baseline}
.lgl .hd span{font-size:13px;color:var(--mute)}
.lgl .gw{position:relative;max-width:300px;margin:8px auto 0}
.lgl svg{display:block;width:100%;height:auto}
.lgl .tk{stroke:var(--sf2)}
.lgl .fl{transition:stroke-dasharray .8s cubic-bezier(.2,.8,.2,1),stroke .3s}
.lgl .gc{position:absolute;left:0;right:0;bottom:4px;text-align:center}
.lgl .gc small{display:block;font-size:12.5px;color:var(--mute)}
.lgl .gc b{display:block;font-size:28px;font-weight:700;letter-spacing:-.03em;font-variant-numeric:tabular-nums;margin-top:2px}
.lgl .gc b.neg{color:var(--neg)}
.lgl .sub{display:flex;justify-content:space-between;font-size:12.5px;color:var(--mute);margin:12px 2px 0}
.lgl .sub b{color:var(--ink);font-weight:600}
.lg-rng{position:relative;height:36px;margin-top:8px;touch-action:none;cursor:pointer}
.lg-rng .tr{position:absolute;left:0;right:0;top:16px;height:4px;border-radius:9px;background:var(--sf2)}
.lg-rng .fl{position:absolute;left:0;top:16px;height:4px;border-radius:9px;background:var(--ink)}
html.dark .lg-rng .fl{background:var(--lime)}
.lg-rng .kb{will-change:left,transform;position:absolute;top:6px;width:24px;height:24px;margin-left:-12px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.18),0 4px 10px -2px rgba(0,0,0,.18),inset 0 0 0 1px rgba(0,0,0,.04);transition:transform .3s var(--spring),background .2s,box-shadow .2s}
.lg-rng.drag .kb{transform:scale(1.6,1.45);background:linear-gradient(180deg,rgba(255,255,255,.85),rgba(255,255,255,.35));
  box-shadow:inset 0 1px 1px #fff,inset 0 0 0 1px rgba(255,255,255,.75),0 8px 18px -6px rgba(0,0,0,.4)}
.lg-rng .lb{position:absolute;left:0;top:-2px;font-size:11px;color:var(--mute)}
`;
var st2 = document.createElement('style'); st2.textContent = css2; document.head.appendChild(st2);
var LGP = 'w', lgLast = null;
function lgAnchor(){
  var now = new Date(), m = (typeof statsMon !== 'undefined' && statsMon) ? statsMon : now;
  if(m.getFullYear() === now.getFullYear() && m.getMonth() === now.getMonth()) return now;
  return new Date(m.getFullYear(), m.getMonth() + 1, 0, 12);
}
function lgLastOut(){ var d = ''; DB.tx.forEach(function(x){ if(x.type === 'out' && x.date > d) d = x.date; }); return d; }
window.lgJump = function(){ var d = lgLastOut(); if(!d) return; statsMon = new Date(+d.slice(0, 4), +d.slice(5, 7) - 1, 1); LGP = 'm'; render(); };
function iso(d){ return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
var WDS = { kk:['Жс','Дс','Сс','Ср','Бс','Жм','Сб'], ru:['Вс','Пн','Вт','Ср','Чт','Пт','Сб'], en:['Su','Mo','Tu','We','Th','Fr','Sa'] };
var MNS = { kk:['Қаң','Ақп','Нау','Сәу','Мам','Мау','Шіл','Там','Қыр','Қаз','Қар','Жел'], ru:['Янв','Фев','Мар','Апр','Май','Июн','Июл','Авг','Сен','Окт','Ноя','Дек'], en:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'] };
function L(o){ return o[LANG] || o.kk; }
function lgSum(from, to){ var v = 0; DB.tx.forEach(function(x){ if(x.type === 'out' && x.date){ var k = x.date.slice(0, 10); if(k >= from && k <= to) v += Math.abs(x.amt); } }); return v; }
function lgData(p){
  var a = lgAnchor(), out = DB.tx.filter(function(x){ return x.type === 'out' && x.date; }), bars = [], ax = [], i, d, now = iso(new Date()), nowI = -1;
  var day = function(s){ var v = 0; out.forEach(function(x){ if(x.date.slice(0, 10) === s) v += Math.abs(x.amt); }); return v; };
  var shift = function(n){ var x = new Date(a); x.setDate(a.getDate() + n); return x; };
  var prev = 0, unit = '';
  if(p === 'd' || p === 'w'){
    var N = p === 'd' ? 14 : 7;
    for(i = N - 1; i >= 0; i--){ d = shift(-i); var s = iso(d); bars.push(day(s)); if(s === now) nowI = bars.length - 1;
      ax.push(p === 'w' ? L(WDS)[d.getDay()] : (i === N - 1 || i === 0 || i === 7 ? d.getDate() + '' : '')); }
    if(p === 'd'){ var tot = bars[N - 1]; prev = bars[N - 2]; return { bars:bars, ax:ax, tot:tot, prev:prev, now:N - 1, unit:'d', avg:null }; }
    prev = lgSum(iso(shift(-13)), iso(shift(-7)));
  }
  if(p === 'm'){
    var n = new Date(a.getFullYear(), a.getMonth() + 1, 0).getDate();
    for(i = 1; i <= n; i++){ d = new Date(a.getFullYear(), a.getMonth(), i); var s2 = iso(d); bars.push(day(s2)); if(s2 === now) nowI = i - 1; ax.push(i === 1 || i % 7 === 1 && i < n - 3 || i === n ? i + '' : ''); }
    var pm = new Date(a.getFullYear(), a.getMonth() - 1, 1), pe = new Date(a.getFullYear(), a.getMonth(), 0);
    prev = lgSum(iso(pm), iso(pe));
  }
  if(p === 'y'){
    for(i = 0; i < 12; i++){ var k = a.getFullYear() + '-' + String(i + 1).padStart(2, '0'), v = 0; out.forEach(function(x){ if(x.date.slice(0, 7) === k) v += Math.abs(x.amt); }); bars.push(v); ax.push(L(MNS)[i]); if(now.slice(0, 7) === k) nowI = i; }
    prev = lgSum((a.getFullYear() - 1) + '-01-01', (a.getFullYear() - 1) + '-12-31');
  }
  var t2 = 0, nz = 0; bars.forEach(function(v){ t2 += v; if(v) nz++; });
  return { bars:bars, ax:ax, tot:t2, prev:prev, now:nowI, unit:p, avg:nz > 1 ? t2 / nz : null };
}
var PWORD = { d:['кешегіден','чем вчера','vs yesterday'], w:['алдыңғы аптадан','чем на прошлой неделе','vs last week'], m:['өткен айдан','чем в прошлом месяце','vs last month'], y:['өткен жылдан','чем в прошлом году','vs last year'] };
function pw(p){ var r = PWORD[p]; return LANG === 'ru' ? r[1] : LANG === 'en' ? r[2] : r[0]; }
function lgPanel(old){
  var D = lgData(LGP), mx = Math.max.apply(null, D.bars.concat([1])), H = 96, N = D.bars.length;
  var bw = N <= 7 ? 22 : N <= 14 ? 14 : N <= 12 ? 16 : 7;
  if(N === 12) bw = 16;
  var mi = D.tot ? D.bars.indexOf(mx) : -1;
  var delta = '';
  if(D.tot && D.prev){
    var pc = Math.round((D.tot - D.prev) / D.prev * 100);
    var up = '<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>', dn = '<svg viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg>';
    delta = pc === 0 ? '<span class="dl no">' + pw(LGP) + ' ' + t('өзгеріс жоқ') + '</span>' :
      '<span class="dl ' + (pc < 0 ? 'lo' : 'hi') + '">' + (pc < 0 ? dn : up) + Math.abs(pc) + '% ' + (pc < 0 ? t('аз') : t('көп')) + ', ' + pw(LGP) + '</span>';
  }
  var empty = '';
  if(!D.tot){ var ld = lgLastOut(); empty = '<div class="empty">' + t('Бұл кезеңде шығын жоқ.') + (ld ? ' <button onclick="lgJump()">' + t('Соңғы шығынға өту') + '</button>' : '') + '</div>'; }
  var hOf = function(v){ return v ? Math.max(8, v / mx * H) : 4; };
  var bars = D.bars.map(function(v, i){
    var h0 = old && old[i] != null ? old[i] : 4;
    return '<i class="' + (v ? '' : 'z') + (i === mi ? ' mx' : '') + '" data-h="' + hOf(v).toFixed(1) + '" style="--h:' + h0 + 'px">' +
      '<b></b>' + (i === mi ? '<em>' + moneyShort(v) + '</em>' : '') + '</i>';
  }).join('');
  var avg = D.avg ? '<div class="gavg" data-b="' + (20 + D.avg / mx * H).toFixed(1) + '" style="bottom:20px"><span>' + t('орташа') + ' ' + moneyShort(D.avg) + '</span></div>' : '';
  return '<div class="lgx" id="lgx" style="--bw:' + bw + 'px">' +
    '<div class="hd"><span>' + t('Шығын') + '</span></div>' +
    '<div class="big num" id="lg-big" data-v="' + D.tot + '">' + nf(lgLast == null ? D.tot : lgLast) + '<small>' + S() + '</small></div>' +
    delta + empty +
    '<div class="gch"><div class="gbars">' + bars + '</div>' + avg + '<div class="gax">' + D.ax.map(function(x, i){ return '<i' + (i === D.now ? ' class="now"' : '') + '>' + x + '</i>'; }).join('') + '</div></div>' +
    '<div class="seg">' + [['d', 'Күн'], ['w', 'Апта'], ['m', 'Ай'], ['y', 'Жыл']].map(function(x){
      return '<button class="' + (LGP === x[0] ? 'on' : '') + '" onclick="lgSetP(\'' + x[0] + '\')">' + t(x[1]) + '</button>'; }).join('') + '</div></div>';
}
function lgSpentMonth(){ var a = lgAnchor(), k = a.getFullYear() + '-' + String(a.getMonth() + 1).padStart(2, '0'), sp = 0; DB.tx.forEach(function(x){ if(x.type === 'out' && x.date && x.date.slice(0, 7) === k) sp += Math.abs(x.amt); }); return sp; }
var ARC = Math.PI * 86;
function lgGauge(sp, lim){
  var f = Math.min(1, sp / lim), over = sp > lim, col = over ? 'var(--neg)' : f >= .8 ? 'var(--lilac)' : 'var(--lime)';
  return { dash:(f * ARC).toFixed(1) + ' ' + ARC.toFixed(1), col:col, over:over };
}
function lgLimit(){
  DB.pref = DB.pref || {}; var lim = DB.pref.monthLimit || 400000, sp = lgSpentMonth(), g = lgGauge(sp, DB.pref.monthLimit ? lim : 1e15);
  return '<div class="card lgl" id="lgl" data-sp="' + sp + '">' +
    '<div class="hd"><span>' + t('Айлық лимит') + '</span></div>' +
    '<div class="gw"><svg viewBox="0 0 200 108"><path class="tk" d="M14 100 A86 86 0 0 1 186 100" fill="none" stroke-width="14" stroke-linecap="round"/>' +
    '<path class="fl" id="lg-arc" d="M14 100 A86 86 0 0 1 186 100" fill="none" stroke-width="14" stroke-linecap="round" style="stroke:' + g.col + ';stroke-dasharray:0 ' + ARC.toFixed(1) + '" data-d="' + g.dash + '"/></svg>' +
    '<div class="gc"><small id="lg-gl">' + (!DB.pref.monthLimit ? t('Сырғытып қойыңыз') : g.over ? t('Лимиттен асты') : t('Қалды')) + '</small><b class="' + (g.over && DB.pref.monthLimit ? 'neg' : '') + '" id="lg-gv">' + (DB.pref.monthLimit ? money(Math.abs(lim - sp)) : t('Лимит қойылмаған')) + '</b></div></div>' +
    '<div class="sub"><span>' + t('Жұмсалды') + ' <b>' + money(sp) + '</b></span><span>' + t('Лимит') + ' <b id="lg-lim">' + money(lim) + '</b></span></div>' +
    '<div class="lg-rng" id="lg-rng"><i class="tr"></i><i class="fl"></i><b class="kb"></b></div></div>';
}
function lgAnimPanel(){
  var p = $('lgx'); if(!p) return;
  requestAnimationFrame(function(){ requestAnimationFrame(function(){
    p.querySelectorAll('.gbars i').forEach(function(i){ i.style.setProperty('--h', i.dataset.h + 'px'); });
    var av = p.querySelector('.gavg'); if(av) av.style.bottom = av.dataset.b + 'px';
  }); });
  var e = $('lg-big');
  if(e){
    var to = +e.dataset.v, from = lgLast == null ? to : lgLast, t0 = performance.now();
    (function step(n){ var k = Math.min(1, (n - t0) / 550), q = 1 - Math.pow(1 - k, 3); e.firstChild.nodeValue = nf(from + (to - from) * q); if(k < 1) requestAnimationFrame(step); })(t0);
    lgLast = null;
  }
  enhanceSegs(p, 'lgx');
}
window.lgSetP = function(p){
  var old = $('lgx'); if(!old){ LGP = p; return render(); }
  var e = $('lg-big'); lgLast = e ? +e.dataset.v : null; LGP = p;
  var hs = []; old.querySelectorAll('.gbars i').forEach(function(i){ hs.push(parseFloat(i.style.getPropertyValue('--h')) || 4); });
  var tmp = document.createElement('div'); tmp.innerHTML = lgPanel(hs);
  var nw = tmp.firstChild; old.parentNode.replaceChild(nw, old);
  lgAnimPanel(); buzzL();
};
function lgAfter(){
  lgAnimPanel();
  var c = $('lgl'); if(!c) return;
  var arc = $('lg-arc'); requestAnimationFrame(function(){ requestAnimationFrame(function(){ arc.style.strokeDasharray = arc.dataset.d; }); });
  var r = $('lg-rng'); if(!r || r._b) return; r._b = 1;
  var kb = r.querySelector('.kb'), fl = r.querySelector('.fl'), sp = +c.dataset.sp, s = null;
  var lim = (DB.pref && DB.pref.monthLimit) || 400000;
  var pos = function(v){ var f = (v - 50000) / 950000; kb.style.left = (f * 100) + '%'; fl.style.width = (f * 100) + '%'; };
  pos(lim);
  var paint = function(){
    var g = lgGauge(sp, lim);
    arc.style.strokeDasharray = g.dash; arc.style.stroke = g.col;
    $('lg-gl').textContent = g.over ? t('Лимиттен асты') : t('Қалды');
    var gv = $('lg-gv'); gv.textContent = money(Math.abs(lim - sp)); gv.className = g.over ? 'neg' : '';
    $('lg-lim').textContent = money(lim);
  };
  var upd = function(cx){
    var b = r.getBoundingClientRect(), f = Math.max(0, Math.min(1, (cx - b.left) / b.width)), v = Math.round((50000 + f * 950000) / 10000) * 10000;
    if(v !== lim){ lim = v; buzzL(); paint(); }
    pos(lim);
    var dx = s ? cx - s.lx : 0; if(s) s.lx = cx; kb.style.transform = 'scale(' + (1.6 + Math.min(.4, Math.abs(dx) / 25)) + ',' + (1.45 - Math.min(.2, Math.abs(dx) / 50)) + ')';
  };
  r.addEventListener('pointerdown', function(e){ s = { lx:e.clientX }; r.classList.add('drag'); try{ r.setPointerCapture(e.pointerId); }catch(_){} upd(e.clientX); });
  r.addEventListener('pointermove', function(e){ if(s) upd(e.clientX); });
  var end = function(){ if(!s) return; s = null; r.classList.remove('drag'); kb.style.transform = ''; DB.pref = DB.pref || {}; DB.pref.monthLimit = lim; save(); };
  r.addEventListener('pointerup', end); r.addEventListener('pointercancel', end);
}
var ps0 = PAGES.stats;
PAGES.stats = function(){
  var h = ps0(), i = h.indexOf('<div class="card">'), add = lgPanel(null) + lgLimit();
  return i < 0 ? h + add : h.slice(0, i) + add + h.slice(i);
};
var rp0 = renderPage;
renderPage = function(p){ rp0(p); if(p === 'stats') lgAfter(); };

/* ========== 8) Операцияны сырғытқанда шыны белгі ========== */
var css3 = `
.swipe .under span{display:inline-flex;align-items:center;gap:6px;padding:8px 13px;border-radius:99px;
  transform:scale(calc(.72 + var(--p,0) * .28));opacity:calc(.35 + var(--p,0) * .65);transition:transform .25s var(--spring),opacity .2s,background .2s,box-shadow .2s}
.swipe .under span svg.i{width:16px;height:16px}
.swipe[data-arm="1"] .under span{background:linear-gradient(180deg,rgba(255,255,255,.7),rgba(255,255,255,.25));
  box-shadow:inset 0 1px 1px #fff,inset 0 0 0 1px rgba(255,255,255,.6),0 6px 14px -6px rgba(0,0,0,.35);transform:scale(1.12)}
.swipe.del[data-arm="1"] .under span.r{color:var(--neg)}
.swipe.ed[data-arm="1"] .under span.l{color:var(--ink)}

/* ========== 9) Домалайтын сандар ========== */
.od-w{white-space:nowrap;display:inline!important;font-size:inherit!important;color:inherit!important;margin:0!important}
.od{display:inline-block!important;height:1.2em;overflow:hidden;vertical-align:top;line-height:1.2em;font-size:inherit!important;color:inherit!important;margin:0!important;padding:0!important}
.od i{display:block;font-style:normal;transition:transform .7s cubic-bezier(.2,.9,.25,1.08);will-change:transform}
.od i b{display:block;height:1.2em;font-weight:inherit}

/* ========== 10) Мақсат шеңбері (сұйық толқын) ========== */
.lq{position:relative;width:54px!important;min-width:54px;max-width:54px;height:54px;padding:0!important;margin:0!important;border-radius:50%;background:var(--sf2);overflow:hidden;flex:none;
  box-shadow:inset 0 0 0 2px var(--line),inset 0 2px 6px rgba(0,0,0,.08)}
.lq svg{position:absolute;left:0;width:200%;height:100%;top:100%;transition:top 1.2s cubic-bezier(.2,.8,.2,1);animation:lqW 2.6s linear infinite}
.lq svg path{fill:var(--lime)}
.lq svg path+path{fill:var(--lime);opacity:.45}
.lq b{position:absolute;inset:0;display:grid;place-items:center;font-size:12.5px;font-weight:700;color:var(--ink);font-variant-numeric:tabular-nums}
.lq::after{content:"";position:absolute;left:18%;top:12%;width:28%;height:18%;border-radius:50%;background:rgba(255,255,255,.55);filter:blur(1px)}
@keyframes lqW{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.lq.full svg path{fill:var(--pos)}
.lg-goal-row{display:flex;align-items:center;gap:14px}.lg-goal-row>div:not(.lq){flex:1;min-width:0}
.prog i{transition:width .9s cubic-bezier(.2,.8,.2,1)}

/* ========== 11) Сақталғанда ✓ ========== */
.btn.lg-ok{background:var(--lime)!important;color:var(--lime-ink)!important;pointer-events:none;animation:okPop .45s var(--spring)}
.btn.lg-ok svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.btn.lg-ok svg path{stroke-dasharray:24;stroke-dashoffset:24;animation:draw .35s .05s ease-out forwards}
`;
var st3 = document.createElement('style'); st3.textContent = css3; document.head.appendChild(st3);

function lgSwipes(){
  document.querySelectorAll('#ops-list .swipe').forEach(function(w){
    if(w._lg) return; w._lg = 1;
    var u = w.querySelector('.under'); if(u){ var l = u.querySelector('.l'), r = u.querySelector('.r');
      if(l) l.innerHTML = ic('edit') + l.innerHTML; if(r) r.innerHTML = r.innerHTML + ic('trash'); }
    var row = w.querySelector('.row'), armed = false;
    row.addEventListener('touchmove', function(){
      var m = /translateX\((-?[\d.]+)px/.exec(row.style.transform), dx = m ? +m[1] : 0, a = Math.abs(dx) > 90;
      w.style.setProperty('--p', Math.min(1, Math.abs(dx) / 90).toFixed(3));
      if(a !== armed){ armed = a; w.dataset.arm = a ? '1' : ''; if(a) buzzL(); }
    }, { passive:true });
    row.addEventListener('touchend', function(){ armed = false; setTimeout(function(){ w.dataset.arm = ''; w.style.setProperty('--p', 0); }, 200); });
  });
}

var bs0 = bindSwipes; bindSwipes = function(){ bs0(); lgSwipes(); };
var odPrev = {};
function odom(el, from, to){
  var a = String(from), b = String(to);
  var pad = function(x, n){ while(x.length < n) x = ' ' + x; return x; };
  if(a.replace(/\D/g, '').length !== b.replace(/\D/g, '').length) a = b.replace(/\d/g, '0');
  a = pad(a, b.length);
  var html = '', di = [];
  for(var i = 0; i < b.length; i++){
    var c = b[i];
    if(/\d/.test(c)){
      var f = /\d/.test(a[i]) ? +a[i] : 0;
      html += '<span class="od"><i style="transform:translateY(' + (-f * 1.2) + 'em)">' + '0123456789'.split('').map(function(d){ return '<b>' + d + '</b>'; }).join('') + '</i></span>';
      di.push(+c);
    } else html += c === ' ' ? '&nbsp;' : esc(c);
  }
  el.innerHTML = '<span class="od-w" aria-hidden="true">' + html + '</span>'; el.setAttribute('aria-label', to);
  var cols = el.querySelectorAll('.od i');
  requestAnimationFrame(function(){ requestAnimationFrame(function(){
    cols.forEach(function(col, k){ col.style.transitionDelay = (k * 25) + 'ms'; col.style.transform = 'translateY(' + (-di[k] * 1.2) + 'em)'; });
  }); });
  clearTimeout(el._odT); el._odT = setTimeout(function(){ if(el.isConnected && el.querySelector('.od')) el.textContent = to; }, 1100 + cols.length * 25);
}
function lgNums(p){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var root = $('p-' + p); if(!root) return;
  var els = root.querySelectorAll('.num, #lg-pc, #lg-lim'), n = 0;
  els.forEach(function(el, i){
    if(el.id === 'hero-net' || el.id === 'lg-big' || el.children.length || n > 40) return;
    var txt = el.textContent, k = p + ':' + i;
    if(!/\d/.test(txt)) return;
    var prev = odPrev[k]; odPrev[k] = txt;
    if(prev === undefined){ n++; odom(el, txt.replace(/\d/g, '0'), txt); }
    else if(prev !== txt){ n++; odom(el, prev, txt); }
  });
}

function lgGoals(){
  var root = $('p-goals'); if(!root) return;
  root.querySelectorAll('button.card').forEach(function(c){
    var pr = c.querySelector('.prog i'); if(!pr || c._lq) return; c._lq = 1;
    var pct = parseFloat(pr.style.width) || 0;
    var head = document.createElement('div'); head.className = 'lg-goal-row';
    var body = document.createElement('div'); while(c.firstChild) body.appendChild(c.firstChild);
    var wave = '<svg viewBox="0 0 200 100" preserveAspectRatio="none"><path d="M0 8 Q25 0 50 8 T100 8 T150 8 T200 8 V100 H0Z"/><path d="M0 12 Q25 4 50 12 T100 12 T150 12 T200 12 V100 H0Z" transform="translate(-20 0)"/></svg>';
    var lq = document.createElement('div'); lq.className = 'lq' + (pct >= 100 ? ' full' : ''); lq.innerHTML = wave + '<b>' + Math.round(pct) + '%</b>';
    head.appendChild(lq); head.appendChild(body); c.appendChild(head);
    var pctEl = body.querySelector('b.num'); if(pctEl && /%$/.test(pctEl.textContent)) pctEl.style.display = 'none';
    pr.style.width = '0%';
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ pr.style.width = pct + '%'; lq.querySelector('svg').style.top = (100 - Math.max(6, pct)) + '%'; }); });
  });
}
function lgProgs(p){
  var root = $('p-' + p); if(!root || p === 'goals') return;
  root.querySelectorAll('.prog i').forEach(function(pr){
    var w = pr.style.width; if(!w || pr._an) return; pr._an = 1; pr.style.width = '0%';
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ pr.style.width = w; }); });
  });
}


/* ========== 12) Қолма-қол логотипі, «Бүгін жұмсауға болады», плиткалар жасыл блюр ========== */
BANKS.forEach(function(b){ if(b[0] === 'Қолма-қол') b[5] = 'banks/cash.svg'; });
var css4 = `
.lg-today .ci{background:#141412!important;color:var(--lime)!important}
.lg-today .ci svg.i{color:var(--lime)!important}
.lg-today .prog{position:relative;height:8px;overflow:visible;background:var(--sf2)}
.lg-today .prog i{background:var(--ink)!important;border-radius:9px}
html.dark .lg-today .prog i{background:var(--lime)!important}
.lg-today .prog .pace{position:absolute;top:-4px;width:3px;height:16px;border-radius:3px;background:var(--lilac);box-shadow:0 0 0 2px var(--sf);margin-left:-1.5px}
.lg-today .lgt{display:flex;justify-content:space-between;align-items:baseline;gap:8px}
.lg-today .lgt em{font-style:normal;font-size:12px;color:var(--lilac-ink);font-weight:600;white-space:nowrap}
.lg-today .lgk{display:flex;gap:14px;margin-top:8px;font-size:11.5px;color:var(--mute)}
.lg-today .lgk i{display:inline-block;width:8px;height:8px;border-radius:3px;margin-right:5px;vertical-align:0}
.lg-today .prog i[style*="var(--neg)"]{background:var(--neg)!important}
.tile .ti,.tile .ti[style]{background:#141412!important;color:var(--lime)!important;box-shadow:none!important;width:36px;height:36px;border-radius:12px}
.tile .ti svg.i{width:19px;height:19px}
.tile .ti svg.i{color:var(--lime)!important;stroke:var(--lime)!important}
html.dark .tile .ti{background:#0A0A09!important;box-shadow:inset 0 0 0 1px #2A2A26!important}
`;
var st4 = document.createElement('style'); st4.textContent = css4; document.head.appendChild(st4);
function lgHome(){
  var root = $('p-home'); if(!root) return;
  var lbl = t('Бүгін жұмсауға болады');
  root.querySelectorAll('.card').forEach(function(c){
    var s = c.querySelector('.muted'); if(!s || s.textContent !== lbl || c._lgt) return; c._lgt = 1; c.classList.add('lg-today');
    var now = new Date(), dim = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate(), left = dim - now.getDate() + 1;
    var row = document.createElement('div'); row.className = 'lgt'; s.parentNode.insertBefore(row, s); row.appendChild(s);
    var em = document.createElement('em'); em.textContent = left + ' ' + t('күн қалды'); row.appendChild(em);
    var pr = c.querySelector('.prog'); if(pr){
      var fi = pr.querySelector('i'); if(fi && parseFloat(fi.style.width) === 0) fi.style.display = 'none';
      var pc = document.createElement('i'); pc.className = 'pace'; pc.style.left = ((now.getDate() - .5) / dim * 100).toFixed(1) + '%'; pr.appendChild(pc);
      var k = document.createElement('div'); k.className = 'lgk';
      k.innerHTML = '<span><i style="background:var(--ink)"></i>' + t('жұмсалды') + '</span><span><i style="background:var(--lilac)"></i>' + t('бүгінгі жоспар') + '</span>';
      pr.parentNode.appendChild(k);
    }
  });
}


/* ========== 13) Банк логотиптері карточка фонында, қолма-қол — Qarzhy стилінде ========== */
BANKS.forEach(function(b){ if(b[0] === 'Қолма-қол') b[5] = null; });
var CASH_IC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/></svg>';
var OPAQUE = /bcc|homecredit|jusan|otbasy/;
var ab0 = accBadge;
accBadge = function(a){
  var b = bankOf(a && a.name);
  if(b && b[0] === 'Қолма-қол') return '<span class="bank lg-cash">' + CASH_IC + '</span>';
  if(b && b[5] && !OPAQUE.test(b[5])) return '<span class="bank lg-flat"><img src="' + b[5] + '" alt="" loading="lazy" onerror="this.remove()"></span>';
  return ab0(a);
};
var css5 = `
.bank.lg-cash{background:var(--lime);color:#141412}
.bank.lg-cash svg{width:22px;height:22px}
.bank.lg-flat{background:transparent!important;box-shadow:none!important}
.bank.lg-flat img{padding:1px!important}
.bank.lg-flat img[src*="kaspi"]{background:radial-gradient(circle at 50% 50%,#fff 0 58%,transparent 59%)}
html.dark .bank.lg-flat img[src*="freedom"],html.dark .bank.lg-flat img[src*="halyk"]{filter:drop-shadow(0 0 .5px rgba(255,255,255,.5))}
`;
var st5 = document.createElement('style'); st5.textContent = css5; document.head.appendChild(st5);


/* ========== 14) Қайталанатын / пайдасыз жерлерді алып тастау ========== */
function byText(root, sel, txt){ return Array.prototype.filter.call(root.querySelectorAll(sel), function(e){ return (e.textContent || '').trim().indexOf(txt) === 0; }); }
function lgTidy(p){
  var r = $('p-' + p); if(!r) return;
  if(p === 'stats'){
    /* «Соңғы 6 ай» — «Шығын» панеліндегі «Жыл» қайталайды */
    byText(r, '.card h2', t('Соңғы 6 ай')).forEach(function(h){ h.closest('.card').remove(); });
    /* «Айлық шығын жоспары» — лимит өлшегіші қайталайды */
    byText(r, '.kv', t('Айлық шығын жоспары')).forEach(function(k){ k.remove(); });
  }
  if(p === 'accounts'){
    /* «Маған қарыз / Менің қарызым» — басты беттегі «Қарыздар» қайталайды */
    r.querySelectorAll('.grid2').forEach(function(g){ if(g.querySelector('.tile') && (g.textContent.indexOf(t('Маған қарыз')) >= 0 || g.textContent.indexOf(t('Менің қарызым')) >= 0)) g.remove(); });
    /* «Несиелерді жабу жоспары» — Есептегіште бар */
    r.querySelectorAll('button, .row').forEach(function(b){ if((b.textContent || '').indexOf(t('Несиелерді жабу жоспары')) === 0) b.remove(); });
  }
  if(p === 'more'){
    /* үш сақтық көшірме жолы → біреу */
    var rows = r.querySelectorAll('button, .row'), keep = null;
    rows.forEach(function(b){
      var tx = (b.textContent || '').trim();
      if(tx.indexOf(t('Деректі сақтау')) === 0){ keep = b; }
      else if(tx.indexOf(t('Деректі ашу')) === 0 || tx.indexOf(t('Автокөшірмелер')) === 0 || tx.indexOf('Qarzhy ' + VERSION) === 0) b.remove();
    });
    if(keep){
      keep.setAttribute('onclick', 'openBackup()');
      var bb = keep.querySelector('b'); if(bb) bb.textContent = t('Сақтық көшірме');
      var sp = keep.querySelector('.mid > span'); if(sp) sp.textContent = t('Сақтау, қайтару, автокөшірмелер');
    }
  }
}
window.openBackup = function(){
  openSheet(sheetHead(t('Сақтық көшірме')) +
    '<p class="muted" style="margin:0 0 10px;font-size:13.5px">' + t('Деректер тек осы телефонда. Файлды Drive-қа немесе поштаға сақтап қойыңыз.') + '</p>' +
    '<div class="card" style="padding:4px 16px;margin-top:0">' +
    linkRow('download', t('Файлға сақтау'), t('Drive, пошта немесе Telegram'), 'closeSheet();exportData()') +
    linkRow('upload', t('Файлдан қайтару'), t('Бұрын сақталған файлды ашу'), "closeSheet();$('file-backup').click()") +
    linkRow('history', t('Автокөшірмелер'), t('Соңғы 7 күн, өзі жасалады'), 'closeSheet();setTimeout(openSnaps,250)') + '</div>');
};
I18N['Сақтық көшірме'] = ['Резервная копия','Backup']; I18N['Сақтау, қайтару, автокөшірмелер'] = ['Сохранить, восстановить, автокопии','Save, restore, auto-backups'];
I18N['Деректер тек осы телефонда. Файлды Drive-қа немесе поштаға сақтап қойыңыз.'] = ['Данные только на этом телефоне. Сохраните файл в Drive или на почту.','Data lives only on this phone. Save a file to Drive or email.'];
I18N['Файлға сақтау'] = ['Сохранить в файл','Save to file']; I18N['Drive, пошта немесе Telegram'] = ['Drive, почта или Telegram','Drive, email or Telegram'];
I18N['Файлдан қайтару'] = ['Восстановить из файла','Restore from file']; I18N['Бұрын сақталған файлды ашу'] = ['Открыть сохранённый файл','Open a saved file']; I18N['Соңғы 7 күн, өзі жасалады'] = ['Последние 7 дней, автоматически','Last 7 days, automatic'];
I18N['Лимит қойылмаған'] = ['Лимит не задан','No limit set']; I18N['Сырғытып қойыңыз'] = ['Задайте ползунком','Set it with the slider'];

var rp1 = renderPage;
renderPage = function(p){
  rp1(p);
  if(p === 'goals') lgGoals();
  if(p === 'home') lgHome();
  lgTidy(p);
  lgProgs(p);
  lgNums(p);
};

var done0 = done, doneBusy = false;
done = function(msg){
  var b = lastBtn && lastBtn.isConnected && lastBtn.closest('#sheet') && lastBtn.classList.contains('btn') && !lastBtn.classList.contains('line') && !lastBtn.classList.contains('ok') ? lastBtn : null;
  if(!b || doneBusy || matchMedia('(prefers-reduced-motion:reduce)').matches) return done0(msg);
  doneBusy = true;
  b.style.width = b.offsetWidth + 'px';
  b.classList.add('lg-ok');
  b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' + t('Сақталды');
  try{ navigator.vibrate && navigator.vibrate([8, 30, 14]); }catch(_){}
  setTimeout(function(){ doneBusy = false; done0(msg); }, 430);
};
var lastBtn = null;
okThen = function(btn, fn){
  if(!btn || matchMedia('(prefers-reduced-motion:reduce)').matches) return fn();
  btn.style.width = btn.offsetWidth + 'px';
  btn.classList.add('ok', 'lg-ok');
  btn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' + t('Сақталды');
  try{ navigator.vibrate && navigator.vibrate([8, 30, 14]); }catch(_){}
  setTimeout(fn, 400);
};
document.addEventListener('click', function(e){ lastBtn = e.target.closest && e.target.closest('button'); }, true);

/* ========== 7) Жылдам ауысу: алдымен док қозғалады, бет келесі кадрда сызылады ========== */
var showTok = 0;
show = function(){
  document.querySelectorAll('.page').forEach(function(e){ e.classList.remove('on'); });
  var el = $('p-' + page); if(!el){ page = 'home'; el = $('p-home'); }
  drawDock();
  var my = ++showTok;
  requestAnimationFrame(function(){ if(my !== showTok) return;
    el.classList.add('on'); renderPage(page); window.scrollTo(0, 0);
    try{ localStorage.setItem('qarzhy_demo_view', page + (sub ? '/' + sub : '')); }catch(e){}
  });
};

/* аудармалар */
if(typeof I18N !== 'undefined'){ I18N['Оңға сырғыт'] = ['Потяни вправо','Slide right']; I18N['Дайын'] = ['Готово','Done']; I18N['Күн']=['День','Day']; I18N['Апта']=I18N['Апта']||['Неделя','Week']; I18N['Ай']=I18N['Ай']||['Месяц','Month']; I18N['Жыл']=I18N['Жыл']||['Год','Year']; I18N['Бұл кезеңде шығын жоқ.']=['За этот период расходов нет.','No spending in this period.']; I18N['Соңғы шығынға өту']=['К последнему расходу','Go to last expense']; I18N['өзгеріс жоқ']=['без изменений','no change']; I18N['аз']=['меньше','less']; I18N['көп']=['больше','more']; I18N['орташа']=['в среднем','avg']; I18N['Лимиттен асты']=['Сверх лимита','Over limit']; I18N['Қалды']=['Осталось','Left']; I18N['Жұмсалды']=['Потрачено','Spent']; I18N['Лимит']=['Лимит','Limit']; I18N['күн қалды']=['дн. осталось','days left']; I18N['бүгінгі жоспар']=['план на сегодня','plan to date']; I18N['Бұл кезеңде шығын жоқ']=['За этот период расходов нет','No spending in this period']; I18N['Соңғы шығын']=['Последний расход','Last expense']; I18N['Айлық лимит']=['Месячный лимит','Monthly limit']; I18N['жұмсалды']=['потрачено','spent']; }

/* бет қайта сызылғанда линзаларды қосу */
setTimeout(function(){ try{ render(); drawDock(); }catch(e){} }, 0);
})();
