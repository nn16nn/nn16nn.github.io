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
html{-webkit-tap-highlight-color:transparent}button{touch-action:manipulation}
.seg,.seg *{touch-action:pan-y!important}.dock,.dock *{touch-action:none!important}.lg-slide,.lg-slide *,.lg-rng,.lg-rng *{touch-action:none!important}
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
  var b = e.target.closest('button[data-tab]'); if(!b) return;
  var pill = dock.querySelector('.pill'); if(!pill) return;
  dk = { on:true, sx:e.clientX, px:pill.offsetLeft, moved:false, pill:pill, dock:dock, id:e.pointerId };
  if(b.classList.contains('on')){ pill.classList.add('lg-lens', 'lg-on', 'lg-drag'); buzzL(); }
}, true);
document.addEventListener('pointermove', function(e){
  if(!dk.on || e.pointerId !== dk.id) return;
  var dx = e.clientX - dk.sx; if(!dk.moved && Math.abs(dx) > 8){ dk.moved = true; dk.pill.style.opacity = 1; dk.pill.classList.add('lg-lens', 'lg-on', 'lg-drag'); try{ dk.dock.setPointerCapture(e.pointerId); }catch(_){} }
  if(!dk.moved) return;
  e.preventDefault();
  var x = Math.max(4, Math.min(dk.dock.clientWidth - 56, e.clientX - dk.dock.getBoundingClientRect().left - 26));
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
      var b = e.target.closest('button'); if(!b || !sg.contains(b)) return;
      s = { sx:e.clientX, sy:e.clientY, w:th.offsetWidth, moved:false, lock:null, id:e.pointerId, lx:e.clientX, under:sg.querySelector('button.on') };
      sg._lgDragged = false;
      if(b.classList.contains('on')) th.classList.add('lg-on', 'lg-drag');
    });
    sg.addEventListener('pointermove', function(e){
      if(!s || e.pointerId !== s.id) return;
      var dx = e.clientX - s.sx, dy = e.clientY - s.sy;
      if(s.lock === null){
        if(Math.abs(dx) > 6 && Math.abs(dx) >= Math.abs(dy)){ s.lock = true; s.moved = true; try{ sg.setPointerCapture(e.pointerId); }catch(_){} th.classList.add('lg-on', 'lg-drag'); sg.classList.add('lg-dragging'); }
        else if(Math.abs(dy) > 8){ s = null; th.classList.remove('lg-on', 'lg-drag'); return; }
        else return;
      }
      if(e.cancelable) e.preventDefault();
      var r = sg.getBoundingClientRect(), x = Math.max(4, Math.min(sg.clientWidth - s.w - 4, e.clientX - r.left - s.w / 2));
      th.style.left = x + 'px';
      var v = Math.min(.3, Math.abs(e.clientX - s.lx) / 40); s.lx = e.clientX;
      th.style.transform = 'scale(' + (1.14 + v) + ',' + (1.22 - v / 2) + ')';
      var bs = sg.querySelectorAll('button'), c = x + s.w / 2, best = null, bd = 1e9;
      bs.forEach(function(bb){ var d = Math.abs(bb.offsetLeft + bb.offsetWidth / 2 - c); if(d < bd){ bd = d; best = bb; } bb.classList.remove('lg-under'); });
      if(best){ best.classList.add('lg-under'); if(best !== s.under){ s.under = best; buzzL(); } }
    }, { passive:false });
    var end = function(){
      if(!s) return; var was = s; s = null;
      th.classList.remove('lg-drag'); sg.classList.remove('lg-dragging'); th.style.transform = '';
      sg.querySelectorAll('button').forEach(function(bb){ bb.classList.remove('lg-under'); });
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
  var f = Math.min(1, sp / lim), over = sp > lim, col = over ? 'var(--neg)' : f >= .8 ? 'var(--warn)' : 'var(--lime)';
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
  p.querySelectorAll('.gbars i').forEach(function(b, i){
    b.style.cursor = 'pointer';
    b.addEventListener('click', function(){
      var a = lgAnchor();
      if(LGP === 'y'){ statsMon = new Date(a.getFullYear(), i, 1); LGP = 'm'; render(); return; }
      var d;
      if(LGP === 'm') d = new Date(a.getFullYear(), a.getMonth(), i + 1);
      else { var N = LGP === 'd' ? 14 : 7; d = new Date(a); d.setDate(a.getDate() - (N - 1 - i)); }
      if(b.classList.contains('z')) return;
      opsF = { type:'out', acc:'', q:'', cat:'', mon:'', day:iso(d) }; go('ops');
    });
  });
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
.od i{display:block;font-style:normal;transition:transform .42s cubic-bezier(.2,.9,.3,1)}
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
    cols.forEach(function(col, k){ col.style.transitionDelay = (k * 12) + 'ms'; col.style.transform = 'translateY(' + (-di[k] * 1.2) + 'em)'; });
  }); });
  clearTimeout(el._odT); el._odT = setTimeout(function(){ if(el.isConnected && el.querySelector('.od')) el.textContent = to; }, 520 + cols.length * 12);
}
function lgNums(p){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var root = $('p-' + p); if(!root) return;
  var els = root.querySelectorAll('.num, #lg-pc, #lg-lim'), n = 0;
  els.forEach(function(el, i){
    if(el.id === 'hero-net' || el.id === 'lg-big' || el.children.length || n > 40) return;
    var txt = el.textContent, hold = el.closest('.row, .tile, .cell, .kv, .card'), lab = hold && hold.querySelector('.mid b, b:not(.num), span');
    var k = p + ':' + (el.id || (lab && lab !== el ? lab.textContent.slice(0, 40) : '') + ':' + Array.prototype.indexOf.call((hold || root).querySelectorAll('.num'), el));
    if(!/\d/.test(txt)) return;
    var prev = odPrev[k]; odPrev[k] = txt;
    if(prev !== undefined && prev !== txt && n < 12){ n++; odom(el, prev, txt); }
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
    var skipLq = lgGoalFx && (c.getAttribute('onclick') || '').indexOf(lgGoalFx.id) >= 0;
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ pr.style.width = pct + '%'; if(!skipLq) lq.querySelector('svg').style.top = (100 - Math.max(6, pct)) + '%'; }); });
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
.lg-today .prog i:not(.pace){background:var(--ink)!important;border-radius:9px}
html.dark .lg-today .prog i:not(.pace){background:var(--neg)!important}
html.dark .lg-today .prog .pace{background:#F1EEE6}
.lg-today .prog .pace{position:absolute;top:-4px;width:3px;height:16px;border-radius:3px;background:var(--ink);box-shadow:0 0 0 2px var(--sf);margin-left:-1.5px}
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
      k.innerHTML = '<span><i style="background:var(--neg)"></i>' + t('жұмсалды') + '</span><span><i style="background:var(--ink)"></i>' + t('бүгінгі жоспар') + '</span>';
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
    /* «Шығын күнтізбесі» — «Шығын» панеліндегі «Ай» қайталайды; «Капитал тарихы» — басты беттегі тренд қайталайды */
    byText(r, '.card h2', t('Шығын күнтізбесі')).forEach(function(h){ h.closest('.card').remove(); });
    byText(r, '.card h2', t('Капитал тарихы')).forEach(function(h){ h.closest('.card').remove(); });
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
I18N['Сізге'] = ['Вам должны','Owed to you']; I18N['Сізден'] = ['Вы должны','You owe']; I18N['Сақтық көшірме'] = ['Резервная копия','Backup']; I18N['Сақтау, қайтару, автокөшірмелер'] = ['Сохранить, восстановить, автокопии','Save, restore, auto-backups'];
I18N['Деректер тек осы телефонда. Файлды Drive-қа немесе поштаға сақтап қойыңыз.'] = ['Данные только на этом телефоне. Сохраните файл в Drive или на почту.','Data lives only on this phone. Save a file to Drive or email.'];
I18N['Файлға сақтау'] = ['Сохранить в файл','Save to file']; I18N['Drive, пошта немесе Telegram'] = ['Drive, почта или Telegram','Drive, email or Telegram'];
I18N['Файлдан қайтару'] = ['Восстановить из файла','Restore from file']; I18N['Бұрын сақталған файлды ашу'] = ['Открыть сохранённый файл','Open a saved file']; I18N['Соңғы 7 күн, өзі жасалады'] = ['Последние 7 дней, автоматически','Last 7 days, automatic'];
I18N['Лимит қойылмаған'] = ['Лимит не задан','No limit set']; I18N['Сырғытып қойыңыз'] = ['Задайте ползунком','Set it with the slider'];


/* ========== 15) «Бүгін» күйі, санат шеңбері, мақсат тиыны, капитал картасын сырғыту ========== */
var css6 = `
.lg-today{transition:background .7s ease}
.lg-today .ci svg.i{transition:color .5s}
.lg-today .prog i:not(.pace){transition:width .9s cubic-bezier(.2,.8,.2,1),background .5s}
.lg-today.lgs-fast{background:color-mix(in srgb,var(--warn) 12%,var(--sf))}
.lg-today.lgs-fast .ci svg.i{color:#F2B53A!important}
.lg-today.lgs-fast .prog i:not(.pace){background:var(--neg)!important}
.lg-today.lgs-fast .lgt em{color:var(--warn)}
.lg-today.lgs-over{background:color-mix(in srgb,var(--neg) 10%,var(--sf))}
.lg-today.lgs-over .ci svg.i{color:#FF8A73!important}
.lg-today.lgs-over .prog i:not(.pace){background:var(--neg)!important}
.lg-today.lgs-over .lgt em,.lg-today.lgs-over b.num{color:var(--neg)}
.lg-today.lgs-ok .lgt em{color:var(--mute)}

.donut circle+circle{cursor:pointer;transition:stroke-width .35s var(--spring),opacity .3s,stroke-dasharray .6s cubic-bezier(.2,.8,.2,1)}
.donut.sel circle+circle{opacity:.28}
.donut.sel circle.on{opacity:1;stroke-width:32}
.donut .c{transition:transform .3s var(--spring)}
.donut .c i{display:block;font-style:normal;font-size:12px;color:var(--mute);margin-top:2px}
.donut.sel .c{transform:scale(1.04)}

.lq .coin{position:absolute;left:50%;top:-30px;width:20px;height:20px;margin-left:-10px;border-radius:50%;z-index:3;
  background:radial-gradient(circle at 35% 30%,#F4FFC4,#D2F45C 55%,#9BBF2E);box-shadow:inset 0 0 0 1.5px rgba(20,20,18,.35);
  display:grid;place-items:center;font-size:11px;font-weight:800;color:#141412;animation:lqCoin .62s cubic-bezier(.5,0,.75,0) forwards}
@keyframes lqCoin{0%{transform:translateY(0) rotateY(0)}100%{transform:translateY(58px) rotateY(540deg);opacity:.0}}
.lq .spl{position:absolute;left:50%;width:34px;height:10px;margin-left:-17px;border-radius:50%;border:2px solid var(--lime);opacity:0;z-index:2}
.lq .spl.go{animation:lqSpl .55s ease-out}
@keyframes lqSpl{0%{opacity:.9;transform:scale(.3)}100%{opacity:0;transform:scale(1.6)}}
.lq.win{animation:lqWin 1.2s ease-out}
@keyframes lqWin{0%{box-shadow:0 0 0 0 rgba(210,244,92,.9),inset 0 0 0 2px var(--line)}100%{box-shadow:0 0 0 18px rgba(210,244,92,0),inset 0 0 0 2px var(--line)}}

.hero.lg-sw{touch-action:pan-y;will-change:transform}
.hero.lg-sw.drag{transition:none}
.hero.lg-sw.back{transition:transform .5s var(--spring)}
.hero .lg-shine{position:absolute;inset:0;pointer-events:none;z-index:2;border-radius:inherit;opacity:0;transition:opacity .25s;
  background:linear-gradient(105deg,transparent 30%,rgba(255,255,255,.14) 45%,transparent 60%)}
.hero.drag .lg-shine{opacity:1}
.hero .pill.lg-past{background:var(--lilac)!important;color:#141412!important;cursor:pointer}
.hero .lg-dots{position:absolute;left:0;right:0;bottom:7px;display:flex;justify-content:center;gap:4px;z-index:2}
.hero .lg-dots i{width:5px;height:5px;border-radius:9px;background:var(--hero-mute);opacity:.45;transition:width .3s,opacity .3s,background .3s}
.hero .lg-dots i.on{width:14px;opacity:1;background:var(--lime)}
`;
var st6 = document.createElement('style'); st6.textContent = css6; document.head.appendChild(st6);
I18N['Жылдам жұмсап жатырсыз'] = ['Тратите быстрее плана','Spending ahead of plan']; I18N['Лимиттен асты'] = I18N['Лимиттен асты'] || ['Сверх лимита','Over limit'];
I18N['санат'] = ['категория','category'];

/* A) «Бүгін» карточкасының күйі */
function lgTodayState(){
  var c = document.querySelector('#p-home .lg-today'); if(!c || c._st) return; c._st = 1;
  var lim = DB.pref.monthLimit; if(!(lim > 0)) return;
  var now = new Date(), dim = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate(), out = monthSum(ym(now)).out;
  var pace = lim * now.getDate() / dim, st = out > lim ? 'over' : out > pace * 1.05 ? 'fast' : 'ok';
  var em = c.querySelector('.lgt em');
  if(em && st === 'fast') em.textContent = t('Жылдам жұмсап жатырсыз');
  if(em && st === 'over') em.textContent = t('Лимиттен асты');
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ c.classList.add('lgs-' + st); }); });
}

/* B) санат шеңбері */
function lgDonut(){
  var d = document.querySelector('#p-stats .donut'); if(!d || d._b) return; d._b = 1;
  var cs = Array.prototype.slice.call(d.querySelectorAll('svg circle')).slice(1);
  var items = catTotals(ym(statsMon), statsKind), total = 0; items.forEach(function(x){ total += x.v; });
  var c = d.querySelector('.c'), sp = c.querySelector('span'), bn = c.querySelector('b'), L0 = sp.textContent, V0 = bn.textContent, cur = -1;
  var show = function(i){
    if(i === cur || i < 0){ cur = -1; d.classList.remove('sel'); cs.forEach(function(x){ x.classList.remove('on'); }); sp.textContent = L0; var o = bn.textContent; bn.textContent = V0; odom(bn, o, V0); var e = c.querySelector('i'); if(e) e.remove(); return; }
    cur = i; var it = items[i]; if(!it) return;
    d.classList.add('sel'); cs.forEach(function(x, k){ x.classList.toggle('on', k === i); });
    sp.textContent = t(it.cat); var o2 = bn.textContent, nv = moneyShort(it.v); bn.textContent = nv; odom(bn, o2, nv);
    var e2 = c.querySelector('i') || c.appendChild(document.createElement('i')); e2.textContent = (it.v / total * 100).toFixed(it.v / total < .1 ? 1 : 0).replace('.', ',') + '%';
    buzzL();
  };
  cs.forEach(function(x, i){ x.addEventListener('click', function(ev){ ev.stopPropagation(); show(i); }); });
  c.style.cursor = 'pointer'; c.addEventListener('click', function(){ show(-1); });
}

/* C) мақсатқа тиын */
var lgGoalFx = null;
var atg0 = addToGoal;
addToGoal = function(id){
  var g = goalOf(id), before = g && g.target ? Math.min(100, (g.saved || 0) / g.target * 100) : 0;
  atg0(id);
  var after = g && g.target ? Math.min(100, (g.saved || 0) / g.target * 100) : 0;
  if(after > before) lgGoalFx = { id:id, from:before, to:after };
};
function lgGoalCoin(){
  if(!lgGoalFx) return; var fx = lgGoalFx; lgGoalFx = null;
  var card = document.querySelector('#p-goals button.card[onclick*="' + fx.id + '"]'); if(!card) return;
  var lq = card.querySelector('.lq'), sv = lq && lq.querySelector('svg'); if(!sv) return;
  sv.style.transition = 'none'; sv.style.top = (100 - Math.max(6, fx.from)) + '%';
  var lbl = lq.querySelector('b'); if(lbl) lbl.textContent = Math.round(fx.from) + '%';
  setTimeout(function(){
    var coin = document.createElement('i'); coin.className = 'coin'; coin.textContent = '₸'; lq.appendChild(coin);
    setTimeout(function(){
      coin.remove();
      var sp = document.createElement('i'); sp.className = 'spl go'; sp.style.top = (100 - Math.max(6, fx.from) - 5) + '%'; lq.appendChild(sp);
      sv.style.transition = ''; sv.style.top = (100 - Math.max(6, fx.to)) + '%';
      if(lbl) odom(lbl, Math.round(fx.from) + '%', Math.round(fx.to) + '%');
      try{ navigator.vibrate && navigator.vibrate(12); }catch(_){}
      if(fx.to >= 100) setTimeout(function(){ lq.classList.add('full', 'win'); try{ navigator.vibrate && navigator.vibrate([10, 50, 10, 50, 20]); }catch(_){} }, 700);
      setTimeout(function(){ sp.remove(); }, 600);
    }, 600);
  }, 200);
}

/* D) капитал картасын сырғытып ай ауыстыру */
var heroOff = 0;
function lgHero(){
  var h = document.querySelector('#p-home .hero'); if(!h || h._sw) return; h._sw = 1;
  h.classList.add('lg-sw'); h.insertAdjacentHTML('beforeend', '<i class="lg-shine"></i><div class="lg-dots">' + [-3, -2, -1, 0].map(function(k){ return '<i data-k="' + k + '"></i>'; }).join('') + '</div>');
  var pill = h.querySelector('.lab .pill'), cells = h.querySelectorAll('.hrow .cell b'), s = null;
  var paint = function(anim){
    var now = new Date(), d = new Date(now.getFullYear(), now.getMonth() + heroOff, 1), M = monthSum(ym(d));
    pill.textContent = monName(d.getMonth()) + (d.getFullYear() !== now.getFullYear() ? ' ' + d.getFullYear() : '');
    pill.classList.toggle('lg-past', heroOff !== 0);
    [M.in, M.out].forEach(function(v, i){ var b = cells[i], o = b.textContent, n = moneyShort(v); if(anim && o !== n) odom(b, o, n); else b.textContent = n; });
    h.querySelectorAll('.lg-dots i').forEach(function(x){ x.classList.toggle('on', +x.dataset.k === Math.max(-3, heroOff)); });
    h.querySelectorAll('.hrow .cell').forEach(function(c){ c.dataset.mon = ym(d); });
  };
  paint(false);
  pill.addEventListener('click', function(e){ if(heroOff){ e.stopPropagation(); heroOff = 0; paint(true); buzzL(); } });
  h.querySelectorAll('.hrow .cell').forEach(function(c){ c.addEventListener('click', function(){ var m = c.dataset.mon; if(m){ statsMon = new Date(+m.slice(0, 4), +m.slice(5, 7) - 1, 1); } }, true); });
  h.addEventListener('pointerdown', function(e){ s = { x:e.clientX, y:e.clientY, dx:0, lock:null, id:e.pointerId }; });
  h.addEventListener('pointermove', function(e){
    if(!s || e.pointerId !== s.id) return;
    var dx = e.clientX - s.x, dy = e.clientY - s.y;
    if(s.lock === null){ if(Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) { s.lock = true; try{ h.setPointerCapture(e.pointerId); }catch(_){} h.classList.add('drag'); h.classList.remove('back'); } else if(Math.abs(dy) > 8) { s = null; return; } }
    if(!s.lock) return;
    var lim = heroOff >= 0 && dx < 0 ? .25 : 1; s.dx = dx * lim;
    h.style.transform = 'translateX(' + (s.dx * .6) + 'px) rotateY(' + (s.dx / 30) + 'deg) scale(' + (1 - Math.min(.03, Math.abs(s.dx) / 3000)) + ')';
    var sh = h.querySelector('.lg-shine'); if(sh) sh.style.backgroundPosition = (s.dx / 3) + 'px 0';
  });
  var end = function(){
    if(!s) return; var was = s; s = null;
    h.classList.remove('drag'); h.classList.add('back'); h.style.transform = '';
    if(!was.lock) return;
    h._skip = true; setTimeout(function(){ h._skip = false; }, 50);
    if(was.dx > 60){ heroOff--; paint(true); buzzL(); }
    else if(was.dx < -60 && heroOff < 0){ heroOff++; paint(true); buzzL(); }
  };
  h.addEventListener('pointerup', end); h.addEventListener('pointercancel', end);
  h.addEventListener('click', function(e){ if(h._skip){ e.stopPropagation(); e.preventDefault(); } }, true);
}


/* ========== 16) «Менің қаржым» ішінде Зейнетақы бөлімі ========== */
var css7 = `
.lg-pen .bank,.lg-pen .bank.emp{background:var(--lime)!important;color:#141412!important;box-shadow:none!important}
.lg-pen .bank svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.lg-pen .mid span em{font-style:normal;font-weight:600}
.lg-pen .mid span em.up{color:var(--pos)}.lg-pen .mid span em.dn{color:var(--neg)}
.lg-pen .amt small.gr{color:var(--pos)}.lg-pen .amt small.rd{color:var(--neg)}
.lg-pen-sum{padding:14px 14px 12px;border-top:1px solid var(--line)}
.lg-pen-sum .r1{display:flex;justify-content:space-between;align-items:baseline;gap:10px}
.lg-pen-sum .r1 span{font-size:13px;color:var(--mute)}
.lg-pen-sum .r1 b{font-size:19px;font-weight:700;letter-spacing:-.02em}
.lg-pen-sum .thr{height:6px;border-radius:9px;background:var(--sf2);margin-top:10px;overflow:hidden}
.lg-pen-sum .thr i{display:block;height:100%;border-radius:9px;background:var(--ink);transition:width .9s cubic-bezier(.2,.8,.2,1)}
html.dark .lg-pen-sum .thr i{background:var(--lime)}
.lg-pen-sum .r2{display:flex;justify-content:space-between;font-size:12px;color:var(--mute);margin-top:6px;gap:8px}
.lg-pen-sum .r2 b{color:var(--ink);font-weight:600}
.lg-pen-net{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border-top:1px solid var(--line);width:100%;text-align:left}
.lg-pen-net span{font-size:13.5px}
.lg-pen-net small{display:block;font-size:12px;color:var(--mute);margin-top:2px}
`;
var st7 = document.createElement('style'); st7.textContent = css7; document.head.appendChild(st7);
var PEN_IC = { lock:'<svg viewBox="0 0 24 24"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>',
  bld:'<svg viewBox="0 0 24 24"><path d="M4 20.5h16M6 20.5V9l6-4.5 6 4.5v11.5M10 20.5v-5h4v5"/></svg>' };
function penName(a){
  if(a.k === 'opvr') return t('Жұмыс беруші (ЖМЗЖ)');
  if(a.k === 'nb') return t('Ұлттық банк');
  return String(a.name || '').replace(/^ОПВ\s*·\s*/, '').replace(/\s*\((консервативный|умеренный|агрессивный)\)\s*/i, '').trim();
}
function penRisk(a){ var m = String(a.name || '').match(/\((консервативный|умеренный|агрессивный)\)/i); return m ? ({ 'консервативный':t('консервативті'), 'умеренный':t('орташа'), 'агрессивный':t('агрессивті') })[m[1].toLowerCase()] : ''; }
accountsExtra = function(){
  var p = DB.pension;
  var h = '<div class="sec">' + t('Зейнетақы') + '<button class="more" onclick="pensionFile()">' + ic('upload') + t(p && p.bal ? 'Жаңарту' : 'Жүктеу') + '</button></div>';
  if(!p || !p.bal){
    return h + '<button class="card empty" style="width:100%;margin-top:0" onclick="pensionFile()">' + t('ЕНПФ үзіндісін (PDF) жүктеңіз — жинағыңыз осында шығады.') + '</button>';
  }
  var accs = (p.accs || []).slice().sort(function(a, b){ var o = { uip:0, nb:1, opvr:2 }; return (o[a.k] - o[b.k]) || (b.bal - a.bal); });
  h += '<div class="list lg-pen">' + accs.map(function(a){
    var y = a.hist && a.hist.length ? a.hist[a.hist.length - 1] : null, sub = [];
    var rk = penRisk(a); if(rk) sub.push(rk);
    if(y && y.y !== null) sub.push(t('биыл') + ' <em class="' + (y.i !== null && y.y < y.i ? 'dn' : 'up') + '">' + (y.y > 0 ? '+' : '') + String(y.y).replace('.', ',') + '%</em>');
    if(a.k === 'opvr') sub.push(t('мұраға қалмайды'));
    var inc = a.inc ? '<small class="' + (a.inc < 0 ? 'rd' : 'gr') + '">' + (a.inc > 0 ? '+' : '−') + moneyShort(Math.abs(a.inc)) + '</small>' : '';
    return '<button class="row" onclick="go(\'pension\')"><span class="bank' + (a.k === 'opvr' ? ' emp' : '') + '">' + (a.k === 'opvr' ? PEN_IC.bld : PEN_IC.lock) + '</span>' +
      '<span class="mid"><b>' + esc(penName(a)) + '</b><span>' + sub.join(' · ') + '</span></span><span class="amt num">' + money(a.bal) + inc + '</span></button>';
  }).join('');
  var own = p.opv || p.bal, thr = p.thr || 0, pc = thr ? Math.min(100, own / thr * 100) : 0;
  h += '<div class="lg-pen-sum"><div class="r1"><span>' + t('Өз жинағыңыз') + ' · ' + fullDate(p.asOf) + '</span><b class="num">' + money(own) + '</b></div>' +
    (thr ? '<div class="thr"><i style="width:0" data-w="' + pc.toFixed(1) + '"></i></div><div class="r2"><span>' + t('Ерте алу шегі') + ' <b>' + moneyShort(thr) + '</b></span><span>' +
      (own >= thr ? t('Алуға болады') + ' <b>' + moneyShort(p.epv || own - thr) + '</b>' : t('Жетпейді') + ' <b>' + moneyShort(thr - own) + '</b>') + '</span></div>' : '') + '</div>';
  return h + '</div>';
};

function lgPenAfter(){ var i = document.querySelector('#p-accounts .lg-pen-sum .thr i'); if(i) requestAnimationFrame(function(){ requestAnimationFrame(function(){ i.style.width = i.dataset.w + '%'; }); }); }
(function(){
  var T = { 'Зейнетақы':['Пенсия','Pension'], 'Жаңарту':['Обновить','Update'], 'Жұмыс беруші (ЖМЗЖ)':['Работодатель (ОПВР)','Employer (OPVR)'], 'Ұлттық банк':['Нацбанк','National Bank'],
    'консервативті':['консервативный','conservative'], 'агрессивті':['агрессивный','aggressive'], 'мұраға қалмайды':['не наследуется','not inherited'],
    'Өз жинағыңыз':['Ваши накопления','Your savings'], 'Ерте алу шегі':['Порог досрочного снятия','Early withdrawal threshold'], 'Алуға болады':['Можно снять','Available'],
    'Жетпейді':['Не хватает','Short by'], 'Таза капиталға қосу':['Учитывать в капитале','Count in net worth'], 'Зейнетақыны негізгі капиталдағы сомаға қосады':['Добавляет пенсию к сумме капитала','Adds pension to net worth'],
    'ЕНПФ үзіндісін (PDF) жүктеңіз — жинағыңыз осында шығады.':['Загрузите выписку ЕНПФ (PDF) — накопления появятся здесь.','Upload your ENPF statement (PDF) to see savings here.'] };
  Object.keys(T).forEach(function(k){ if(!I18N[k]) I18N[k] = T[k]; });
})();


/* ЕНПФ үзіндісін жаңартқанда «қатып қалмасын»: pdf.js алдын ала жүктеледі, оқып жатқанда белгі шығады */
var css8 = `
.lg-pen.lg-busy{position:relative;pointer-events:none;min-height:60px}
.lg-pen.lg-busy .row,.lg-pen.lg-busy .lg-pen-sum{opacity:.45;transition:opacity .2s}
.lg-busy-pill{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;align-items:center;gap:9px;padding:10px 16px;border-radius:99px;z-index:3;
  background:#141412;color:#F1EEE6;font-size:13px;font-weight:600;white-space:nowrap;box-shadow:0 8px 24px -8px rgba(0,0,0,.45)}
.lg-busy-pill i{width:14px;height:14px;border-radius:50%;border:2px solid var(--lime);border-right-color:transparent;animation:sp .7s linear infinite}
`;
var st8 = document.createElement('style'); st8.textContent = css8; document.head.appendChild(st8);
function lgUnbusy(){ document.querySelectorAll('.lg-busy').forEach(function(b){ b.classList.remove('lg-busy'); var p = b.querySelector('.lg-busy-pill'); if(p) p.remove(); }); }
var toast1 = toast; toast = function(m, u){ if(!/оқылып жатыр/.test(m)) lgUnbusy(); return toast1(m, u); };
/* loadScript: жүктеліп жатқан скриптті күтеді (бұрын бірден «дайын» деп қайтаратын) */
var LS_P = {};
loadScript = function(url){
  if(LS_P[url]) return LS_P[url];
  LS_P[url] = new Promise(function(res, rej){
    var ex = document.querySelector('script[src="' + url + '"]');
    if(ex && (ex.dataset.ok || (url === CDN_PDF && window.pdfjsLib) || (/tesseract/.test(url) && window.Tesseract))) return res();
    var sc = ex || document.createElement('script');
    sc.addEventListener('load', function(){ sc.dataset.ok = 1; res(); }); sc.addEventListener('error', function(){ delete LS_P[url]; rej(new Error('load')); });
    if(!ex){ sc.src = url; document.head.appendChild(sc); }
  });
  return LS_P[url];
};
var pf0 = pensionFile;
pensionFile = function(){ if(typeof isPro === 'function' && !isPro()){ openPaywall(); return; } return pf0.apply(this, arguments); };
var pdfWarm = false;
function warmPDF(){
  if(typeof isPro === 'function' && !isPro()) return;
  if(pdfWarm || typeof CDN_PDF === 'undefined') return; pdfWarm = true;
  var go = function(){ try{ loadScript(CDN_PDF); var l = document.createElement('link'); l.rel = 'prefetch'; l.href = CDN_PDFW; document.head.appendChild(l); }catch(e){} };
  (window.requestIdleCallback || function(f){ setTimeout(f, 1200); })(go);
}
document.addEventListener('change', function(e){
  if(!e.target || e.target.id !== 'file-pension' || !e.target.files || !e.target.files.length) return;
  var box = document.querySelector('#p-accounts .lg-pen') || document.querySelector('#p-pension .hero');
  if(box){ box.classList.add('lg-busy'); var pl = document.createElement('div'); pl.className = 'lg-busy-pill'; pl.innerHTML = '<i></i>' + t('Үзінді оқылып жатыр…'); box.appendChild(pl); }
  setTimeout(lgUnbusy, 20000);
}, true);


/* ========== 17) Беттер арасында саусақпен ауысу ========== */
var css9 = `
.page.lg-pdrag{animation:none!important;transition:none;will-change:transform,opacity}
.page.lg-prel{transition:transform .28s var(--spring),opacity .2s}
.page.on.lg-inL{animation:pgL .32s cubic-bezier(.2,.8,.2,1)!important}
.page.on.lg-inR{animation:pgR .32s cubic-bezier(.2,.8,.2,1)!important}
@keyframes pgL{from{opacity:.2;transform:translateX(56px)}to{opacity:1;transform:none}}
@keyframes pgR{from{opacity:.2;transform:translateX(-56px)}to{opacity:1;transform:none}}
#lg-edge{position:fixed;left:0;top:50%;width:34px;height:34px;margin-top:-17px;border-radius:50%;background:#141412;color:var(--lime);display:grid;place-items:center;
  z-index:40;pointer-events:none;opacity:0;transform:translateX(-40px) scale(.6);transition:opacity .15s}
#lg-edge svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
`;
var st9 = document.createElement('style'); st9.textContent = css9; document.head.appendChild(st9);
var edge = document.createElement('div'); edge.id = 'lg-edge'; edge.innerHTML = '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>'; document.body.appendChild(edge);
var navStack = [], navDir = '';
var go1 = go;
go = function(p, s2, rep){
  if(p !== page && !lgBackNav) navStack.push(page + (sub ? '/' + sub : ''));
  if(navStack.length > 30) navStack.shift();
  return go1(p, s2, rep);
};
var lgBackNav = false;
function navBack(){
  var prev = navStack.pop();
  if(!prev){ if(TABS.indexOf(page) < 0){ navDir = 'R'; back(); } return; }
  var pp = prev.split('/'); lgBackNav = true; navDir = 'R';
  try{ go(pp[0], pp.slice(1).join('/')); } finally { lgBackNav = false; }
}
var show1 = show;
show = function(){
  show1();
  if(navDir){ var d = navDir; navDir = ''; var el = $('p-' + page);
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ if(!el) return; el.classList.remove('lg-inL', 'lg-inR'); el.offsetWidth; el.classList.add('lg-in' + d);
      setTimeout(function(){ el.classList.remove('lg-in' + d); }, 400); }); }); }
};
var NOSW = '.seg, .hero, .swipe, .lg-rng, .lg-slide, .donut, .gbars, .chips, .cats, .days, .scroll, .hscroll, input, textarea, select, .dock, #sheet, .fan, #fan, [data-noswipe]';
function hScrollable(el){
  for(var e = el; e && e !== document.body; e = e.parentElement){
    if(e.scrollWidth > e.clientWidth + 2){ var o = getComputedStyle(e).overflowX; if(o === 'auto' || o === 'scroll') return true; }
  }
  return false;
}
var ps = null;
document.addEventListener('touchstart', function(e){
  ps = null;
  if(e.touches.length !== 1 || sheetOn || fanOn) return;
  var tg = e.target; if(!tg.closest || tg.closest(NOSW) || tg.closest('#dlg, #toast, .veil, #veil') || hScrollable(tg) || !$('p-' + page)) return;
  var t0 = e.touches[0];
  ps = { x:t0.clientX, y:t0.clientY, t:Date.now(), dx:0, lock:null, edge:t0.clientX < 28, el:$('p-' + page) };
}, { passive:true });
document.addEventListener('touchmove', function(e){
  if(!ps) return;
  var t0 = e.touches[0], dx = t0.clientX - ps.x, dy = t0.clientY - ps.y;
  if(ps.lock === null){
    if(Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.4){ ps.lock = true; ps.el.classList.add('lg-pdrag'); }
    else if(Math.abs(dy) > 10){ ps = null; return; }
    else return;
  }
  var ti = TABS.indexOf(page), isTab = ti >= 0, back = ps.edge || !isTab;
  var can = back ? dx > 0 : (dx < 0 ? ti < TABS.length - 1 : ti > 0);
  ps.dx = dx; ps.can = can; ps.back = back;
  var eff = can ? dx * .55 : dx * .12;
  ps.el.style.transform = 'translateX(' + eff + 'px)';
  ps.el.style.opacity = String(1 - Math.min(.35, Math.abs(eff) / 500));
  if(back && dx > 0){ var k = Math.min(1, dx / 90); edge.style.opacity = k; edge.style.transform = 'translateX(' + (-40 + k * 52) + 'px) scale(' + (.6 + k * .4) + ')'; }
}, { passive:true });
document.addEventListener('touchend', function(){
  if(!ps) return; var s2 = ps; ps = null;
  if(!s2.lock) return;
  var el = s2.el, fast = Math.abs(s2.dx) / Math.max(1, Date.now() - s2.t) > .5, ok = s2.can && (Math.abs(s2.dx) > 80 || (fast && Math.abs(s2.dx) > 40));
  el.classList.remove('lg-pdrag'); el.classList.add('lg-prel'); el.style.transform = ''; el.style.opacity = '';
  setTimeout(function(){ el.classList.remove('lg-prel'); }, 300);
  edge.style.opacity = 0; edge.style.transform = '';
  if(!ok) return;
  buzzL();
  if(s2.back){ navBack(); return; }
  var ti = TABS.indexOf(page), nt = TABS[ti + (s2.dx < 0 ? 1 : -1)];
  navDir = s2.dx < 0 ? 'L' : 'R';
  go(nt);
}, { passive:true });
document.addEventListener('touchcancel', function(){ if(ps && ps.el){ ps.el.classList.remove('lg-pdrag'); ps.el.style.transform = ''; ps.el.style.opacity = ''; } ps = null; edge.style.opacity = 0; }, { passive:true });


/* ========== 18) Операция сүзгілерінің түстері ========== */
var css10 = `
.chip .cd{width:8px;height:8px;border-radius:50%;flex:none}
.chip.tk-out .cd{background:var(--neg)}.chip.tk-in .cd{background:var(--pos)}.chip.tk-tr .cd{background:var(--lilac)}
.chip.tk-all.on{background:var(--ink);color:var(--bg)}
.chip.tk-out.on{background:var(--neg);color:#fff}.chip.tk-out.on .cd{background:#fff}
.chip.tk-in.on{background:var(--pos);color:#fff}.chip.tk-in.on .cd{background:#fff}
.chip.tk-tr.on{background:var(--lilac);color:#141412}.chip.tk-tr.on .cd{background:#141412}
select.chip.tk-acc{background-color:var(--sf);color:var(--ink);box-shadow:var(--sh)}
select.chip.tk-acc.on{background-color:var(--lime);color:#141412}
html.dark .chip.tk-out.on{background:#E0533B}html.dark .chip.tk-in.on{background:#2FA36E}
`;
var st10 = document.createElement('style'); st10.textContent = css10; document.head.appendChild(st10);


/* ========== 19) Qarzhy түс жүйесі: шығын — қызыл, кіріс — жасыл, аударым — көкшіл ========== */
var css11 = `
:root{--tr:#6B5FD8}html.dark{--tr:#B6ADF5}
.trc{color:var(--tr)!important}
.tyseg:has(.ty-out.on) .thumb{background:var(--neg)!important}
.tyseg:has(.ty-in.on) .thumb{background:var(--pos)!important}
.tyseg:has(.ty-tr.on) .thumb{background:var(--lilac)!important}
.tyseg.has-thumb button.on.ty-out,.tyseg.has-thumb button.on.ty-in{color:#fff!important}
.tyseg.has-thumb button.on.ty-tr{color:#141412!important}
.tyseg:not(.has-thumb) button.on.ty-out{background:var(--neg);color:#fff}
.tyseg:not(.has-thumb) button.on.ty-in{background:var(--pos);color:#fff}
.tyseg:not(.has-thumb) button.on.ty-tr{background:var(--lilac);color:#141412}
#sheet-body:has(.tyseg .ty-out.on) .amtbox input{color:var(--neg)}
#sheet-body:has(.tyseg .ty-in.on) .amtbox input{color:var(--pos)}
#sheet-body:has(.tyseg .ty-tr.on) .amtbox input{color:var(--tr)}
.fan-b.fk-out .fan-ic{background:var(--neg)!important;color:#fff!important}
.fan-b.fk-in .fan-ic{background:var(--pos)!important;color:#fff!important}
.fan-b.fk-tr .fan-ic{background:var(--lilac)!important;color:#141412!important}
.fan-b.fk-out .fan-ic svg.i,.fan-b.fk-in .fan-ic svg.i{color:#fff!important}
.fan-b.fk-tr .fan-ic svg.i{color:#141412!important}
`;
var st11 = document.createElement('style'); st11.textContent = css11; document.head.appendChild(st11);
if(typeof CAT_META !== 'undefined'){ ['Аударымдар', 'Аударым'].forEach(function(k){ if(CAT_META[k]) CAT_META[k] = [CAT_META[k][0], '#8C82EE']; }); }

/* ========== 20) Премиум: тренд сызығы, ұзақ басу мәзірі, ай сторисі, өз пернетақтасы ========== */
var css12 = `
/* тренд */
.hero .lg-tr{position:relative;height:46px;margin:2px -4px 12px;touch-action:none;z-index:1}
.hero .lg-tr svg{display:block;width:100%;height:100%;overflow:visible}
.hero .lg-tr .ln{fill:none;stroke:var(--lime);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:var(--len);stroke-dashoffset:var(--len);animation:trDraw 1.1s cubic-bezier(.3,.7,.2,1) .15s forwards}
html.dark .hero .lg-tr .ln{stroke:#141412}
.hero .lg-tr .ar{opacity:0;animation:trFade .6s .7s forwards}
@keyframes trDraw{to{stroke-dashoffset:0}}@keyframes trFade{to{opacity:1}}
.hero .lg-tr .dot{fill:var(--lime);stroke:var(--hero);stroke-width:3}
html.dark .hero .lg-tr .dot{fill:#141412}
.hero .lg-tr .cur{position:absolute;top:-4px;bottom:-2px;width:1.5px;background:var(--hero-ink);opacity:0;transition:opacity .15s;pointer-events:none}
.hero .lg-tr .tip{position:absolute;top:-30px;transform:translateX(-50%);padding:4px 9px;border-radius:99px;background:var(--hero-ink);color:var(--hero);font-size:11.5px;font-weight:650;white-space:nowrap;opacity:0;transition:opacity .15s;pointer-events:none}
.hero .lg-tr.on .cur,.hero .lg-tr.on .tip{opacity:1}
.hero .lg-dl{display:inline-flex;align-items:center;gap:4px;margin:6px 0 2px;font-size:12.5px;font-weight:650;padding:4px 9px;border-radius:99px;background:rgba(210,244,92,.14);color:var(--lime);position:relative;z-index:1}
.hero .lg-dl.dn{background:rgba(255,107,82,.15);color:#FF8A73}
html.dark .hero .lg-dl{background:rgba(20,20,18,.1);color:#141412}
.hero .lg-dl svg{width:12px;height:12px;stroke:currentColor;fill:none;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}

/* ұзақ басу мәзірі */
.row[data-id]{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}
.row[data-id].lg-hold{transform:scale(.97);transition:transform .35s ease}
#lgctx{position:fixed;inset:0;z-index:80;background:rgba(10,10,9,.32);-webkit-backdrop-filter:blur(10px) saturate(1.2);backdrop-filter:blur(10px) saturate(1.2);opacity:0;transition:opacity .2s}
#lgctx.on{opacity:1}
#lgctx .cl{position:fixed;margin:0;border-radius:18px;box-shadow:0 18px 40px -12px rgba(0,0,0,.45);transform:scale(1);transition:transform .35s var(--spring);pointer-events:none;overflow:hidden}
#lgctx.on .cl{transform:scale(1.04)}
#lgctx .mn{position:fixed;min-width:220px;border-radius:18px;background:var(--sf);box-shadow:0 18px 40px -12px rgba(0,0,0,.4);overflow:hidden;transform-origin:top left;transform:scale(.6);opacity:0;transition:transform .35s var(--spring),opacity .2s}
#lgctx.on .mn{transform:scale(1);opacity:1}
#lgctx .mn button{display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;padding:13px 16px;font-size:15px;font-weight:550;text-align:left}
#lgctx .mn button+button{border-top:1px solid var(--line)}
#lgctx .mn button svg.i{width:19px;height:19px}
#lgctx .mn button.del{color:var(--neg)}
#lgctx .mn button:active{background:var(--sf2)}

/* ай сторисі (кіру карточкасы) */
.lg-stc{display:flex;align-items:center;gap:12px;width:100%;text-align:left;margin-top:12px;padding:12px 14px;background:var(--sf);border-radius:var(--r);box-shadow:var(--sh)}
.lg-stc .rg{width:46px;height:46px;border-radius:50%;padding:2.5px;background:conic-gradient(var(--lime),var(--lilac),var(--lime));flex:none}
.lg-stc .rg span{display:grid;place-items:center;width:100%;height:100%;border-radius:50%;background:#141412;color:var(--lime);font-weight:750;font-size:15px;border:2.5px solid var(--sf)}
.lg-stc b{display:block;font-size:14.5px;font-weight:600}.lg-stc small{display:block;font-size:12.5px;color:var(--mute);margin-top:1px}
.lg-stc>svg.i{margin-left:auto;color:var(--mute)}
/* сторис */
#lgst{position:fixed;inset:0;z-index:90;background:#0B0B0A;color:#F1EEE6;display:flex;flex-direction:column;touch-action:none;user-select:none;-webkit-user-select:none;
  transform:translateY(100%);transition:transform .45s cubic-bezier(.2,.8,.2,1)}
#lgst.on{transform:none}
#lgst .pg{display:flex;gap:4px;padding:calc(env(safe-area-inset-top) + 12px) 14px 0}
#lgst .pg i{flex:1;height:3px;border-radius:3px;background:rgba(255,255,255,.22);overflow:hidden}
#lgst .pg i b{display:block;height:100%;width:0;background:#fff}
#lgst .tp{display:flex;align-items:center;justify-content:space-between;padding:12px 16px 0;font-size:13px;color:#A9A69E}
#lgst .tp .mk{font-family:'Cormorant',serif;font-weight:700;font-size:22px;color:#F1EEE6}
#lgst .tp button{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;color:#F1EEE6;background:rgba(255,255,255,.08)}
#lgst .sl{flex:1;position:relative;overflow:hidden}
#lgst .s{position:absolute;inset:0;padding:30px 24px 40px;display:flex;flex-direction:column;justify-content:center;opacity:0;transform:translateX(30px);transition:opacity .35s,transform .45s cubic-bezier(.2,.8,.2,1);pointer-events:none}
#lgst .s.on{opacity:1;transform:none}
#lgst .s.out{opacity:0;transform:translateX(-30px)}
#lgst .s h3{font-size:15px;font-weight:550;color:#A9A69E;margin:0 0 10px}
#lgst .s .hg{font-size:52px;font-weight:750;letter-spacing:-.04em;line-height:1;font-variant-numeric:tabular-nums}
#lgst .s .hg small{font-size:20px;color:#A9A69E;margin-left:4px;letter-spacing:0}
#lgst .s p{font-size:17px;line-height:1.45;color:#D9D6CE;margin:16px 0 0;max-width:30ch}
#lgst .s .lm{color:var(--lime)}#lgst .s .li{color:var(--lilac)}#lgst .s .rd{color:#FF8A73}
#lgst .s .big-ic{width:76px;height:76px;border-radius:24px;background:var(--lime);color:#141412;display:grid;place-items:center;margin-bottom:22px}
#lgst .s .big-ic svg.i{width:38px;height:38px}
#lgst .s .bar{height:12px;border-radius:9px;background:rgba(255,255,255,.1);margin-top:22px;overflow:hidden}
#lgst .s .bar i{display:block;height:100%;border-radius:9px;background:var(--lime);width:0;transition:width 1s .3s cubic-bezier(.2,.8,.2,1)}
#lgst .s.on .bar i{width:var(--w)}
#lgst .s ul{list-style:none;padding:0;margin:20px 0 0}
#lgst .s li{display:flex;justify-content:space-between;gap:12px;padding:11px 0;border-top:1px solid rgba(255,255,255,.1);font-size:15px}
#lgst .s li b{font-variant-numeric:tabular-nums}
#lgst .ft{padding:0 16px calc(env(safe-area-inset-bottom) + 16px)}
#lgst .ft button{width:100%;padding:15px;border-radius:16px;background:var(--lime);color:#141412;font-weight:650;font-size:15px}

/* пернетақта */
#lgkp{position:fixed;left:0;right:0;bottom:0;z-index:66;background:var(--sf);padding:10px 10px calc(env(safe-area-inset-bottom) + 10px);
  box-shadow:0 -12px 30px -14px rgba(0,0,0,.35);border-radius:22px 22px 0 0;transform:translateY(105%);transition:transform .32s cubic-bezier(.2,.8,.2,1)}
#lgkp.on{transform:none}
#lgkp .ex{display:flex;justify-content:space-between;align-items:center;padding:0 8px 8px;font-size:13px;color:var(--mute);min-height:22px}
#lgkp .ex b{color:var(--ink);font-weight:650;font-variant-numeric:tabular-nums}
#lgkp .g{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}
#lgkp .g button{height:52px;border-radius:15px;background:var(--sf2);font-size:22px;font-weight:600;color:var(--ink);font-variant-numeric:tabular-nums;transition:transform .12s,background .15s}
#lgkp .g button.op{background:transparent;box-shadow:inset 0 0 0 1.5px var(--line);font-size:20px;color:var(--mute)}
#lgkp .g button.ok{background:var(--ink);color:var(--bg);font-size:16px}
html.dark #lgkp .g button.ok{background:var(--lime);color:#141412}
#lgkp .g button.k0{font-size:17px}
#lgkp .g button:active,#lgkp .g button.pr{transform:scale(.93);background:linear-gradient(180deg,#fff,var(--sf2))}
html.dark #lgkp .g button:active,html.dark #lgkp .g button.pr{background:linear-gradient(180deg,#3a3a35,var(--sf2))}
#lgkp .g button svg{width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
body.lg-kpon #sheet-body{padding-bottom:300px}
.amtbox input.lg-kpin{caret-color:transparent}
.amtbox.lg-act input{animation:kpBlink 1s steps(2) infinite}
@keyframes kpBlink{50%{text-decoration:underline 2px var(--lime);text-underline-offset:6px}}
`;
var st12 = document.createElement('style'); st12.textContent = css12; document.head.appendChild(st12);
(function(){ var T = { 'осы айда':['за этот месяц','this month'], 'Түзету':['Изменить','Edit'], 'Қайталау':['Повторить','Repeat'], 'Өшіру':['Удалить','Delete'],
  'қорытындысы':['— итоги','recap'], '5 слайд, 1 минут':['5 слайдов, 1 минута','5 slides, 1 minute'], 'Айдың шығыны':['Расходы за месяц','Spent this month'],
  'Ең көп жұмсаған санат':['Больше всего ушло на','Top category'], 'Ең қымбат күн':['Самый дорогой день','Priciest day'], 'Жинағаныңыз':['Вы отложили','You saved'],
  'Келесі айға кеңес':['Совет на следующий месяц','Tip for next month'], 'Бөлісу':['Поделиться','Share'], 'Дайын':['Готово','Done'] };
  Object.keys(T).forEach(function(k){ if(!I18N[k]) I18N[k] = T[k]; }); })();

/* ---- 1) Капитал тренді ---- */
function netSeries(days){
  var now = totals().net, end = new Date(), pts = [];
  var eff = {}; DB.tx.forEach(function(x){ if(!x.date || x.type === 'tr') return; var d = x.date.slice(0, 10); eff[d] = (eff[d] || 0) + (x.type === 'in' ? x.amt : -x.amt); });
  var v = now;
  for(var i = 0; i < days; i++){
    var d = new Date(end); d.setDate(end.getDate() - i); var k = iso(d);
    pts.unshift({ d:k, v:v }); v -= (eff[k] || 0);
  }
  return pts;
}
function lgTrend(){
  var h = document.querySelector('#p-home .hero'); if(!h || h._tr || isFresh()) return; h._tr = 1;
  var big = h.querySelector('#hero-net'); if(!big) return;
  var P = netSeries(30), W = 300, H = 46, mn = Infinity, mx = -Infinity;
  P.forEach(function(p){ mn = Math.min(mn, p.v); mx = Math.max(mx, p.v); });
  if(mx - mn < 1){ mx += 1; mn -= 1; }
  var X = function(i){ return i / (P.length - 1) * W; }, Y = function(v){ return 4 + (1 - (v - mn) / (mx - mn)) * (H - 10); };
  var d = P.map(function(p, i){ return (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(p.v).toFixed(1); }).join(' ');
  var len = 0; for(var i = 1; i < P.length; i++){ len += Math.hypot(X(i) - X(i - 1), Y(P[i].v) - Y(P[i - 1].v)); }
  var now = new Date(), som = iso(new Date(now.getFullYear(), now.getMonth(), 0)), base = null;
  P.forEach(function(p){ if(p.d <= som) base = p.v; }); if(base === null) base = P[0].v;
  var dv = P[P.length - 1].v - base;
  var up = '<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>', dn = '<svg viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg>';
  big.insertAdjacentHTML('afterend', '<span class="lg-dl' + (dv < 0 ? ' dn' : '') + '">' + (dv < 0 ? dn : up) + moneyShort(Math.abs(dv)) + ' ' + t('осы айда') + '</span>' +
    '<div class="lg-tr"><svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none"><defs><linearGradient id="trg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D2F45C" stop-opacity=".28"/><stop offset="1" stop-color="#D2F45C" stop-opacity="0"/></linearGradient></defs>' +
    '<path class="ar" d="' + d + ' L' + W + ' ' + H + ' L0 ' + H + 'Z" fill="url(#trg)"/><path class="ln" d="' + d + '" style="--len:' + len.toFixed(0) + '" vector-effect="non-scaling-stroke"/>' +
    '<circle class="dot" cx="' + W + '" cy="' + Y(P[P.length - 1].v).toFixed(1) + '" r="4.5" vector-effect="non-scaling-stroke"/></svg><i class="cur"></i><span class="tip"></span></div>');
  var tr = h.querySelector('.lg-tr'), cur = tr.querySelector('.cur'), tip = tr.querySelector('.tip'), last = -1;
  var at = function(cx){
    var r = tr.getBoundingClientRect(), f = Math.max(0, Math.min(1, (cx - r.left) / r.width)), i = Math.round(f * (P.length - 1));
    var x = i / (P.length - 1) * r.width; cur.style.left = x + 'px'; tip.style.left = Math.max(60, Math.min(r.width - 60, x)) + 'px';
    if(i !== last){ last = i; var dd = parseISO(P[i].d); tip.textContent = dd.getDate() + ' ' + monName(dd.getMonth()).toLowerCase().slice(0, 3) + '. ' + moneyShort(P[i].v); buzzL(); }
  };
  tr.addEventListener('pointerdown', function(e){ e.stopPropagation(); tr.classList.add('on'); try{ tr.setPointerCapture(e.pointerId); }catch(_){} at(e.clientX); });
  tr.addEventListener('pointermove', function(e){ if(tr.classList.contains('on')) at(e.clientX); });
  var off = function(){ tr.classList.remove('on'); last = -1; };
  tr.addEventListener('pointerup', off); tr.addEventListener('pointercancel', off);
  tr.addEventListener('click', function(e){ e.stopPropagation(); });
}

/* ---- 2) Ұзақ басу → шыны мәзір ---- */
var hold = null, holdSkip = 0;
function ctxOpen(row){
  var id = row.dataset.id, x = txOf(id); if(!x) return;
  try{ navigator.vibrate && navigator.vibrate(14); }catch(_){}
  var r = row.getBoundingClientRect(), ov = document.createElement('div'); ov.id = 'lgctx';
  var cl = row.cloneNode(true); cl.classList.add('cl'); cl.classList.remove('lg-hold'); cl.style.left = r.left + 'px'; cl.style.top = r.top + 'px'; cl.style.width = r.width + 'px'; cl.style.height = r.height + 'px';
  var mn = document.createElement('div'); mn.className = 'mn';
  mn.innerHTML = '<button data-a="e">' + t('Түзету') + ic('edit') + '</button><button data-a="r">' + t('Қайталау') + ic('swap') + '</button><button data-a="d" class="del">' + t('Өшіру') + ic('trash') + '</button>';
  ov.appendChild(cl); ov.appendChild(mn); document.body.appendChild(ov);
  var below = r.bottom + 170 < innerHeight - 90, top = below ? r.bottom + 12 : r.top - 12 - 150;
  mn.style.left = Math.min(r.left + 8, innerWidth - 236) + 'px'; mn.style.top = Math.max(12, top) + 'px'; mn.style.transformOrigin = (below ? 'top' : 'bottom') + ' left';
  requestAnimationFrame(function(){ ov.classList.add('on'); });
  var close = function(cb){ ov.classList.remove('on'); setTimeout(function(){ ov.remove(); if(cb) cb(); }, 200); };
  ov.addEventListener('click', function(e){
    var b = e.target.closest('button[data-a]'); if(!b){ close(); return; }
    var a = b.dataset.a;
    close(function(){
      if(a === 'e') openTx(null, id);
      if(a === 'd') delTx(id);
      if(a === 'r'){ openTx(x.type); F.cat = x.cat; F.acc = x.acc || F.acc; F.to = x.to || F.to; F.amt = String(x.amt); F.note = x.note || ''; F.date = todayISO(); drawTxSheet(); }
    });
  });
}
document.addEventListener('pointerdown', function(e){
  var row = e.target.closest && e.target.closest('.row[data-id]'); if(!row || sheetOn) return;
  var sx = e.clientX, sy = e.clientY;
  clearTimeout(hold && hold.t);
  hold = { row:row, sx:sx, sy:sy, t:setTimeout(function(){ if(!hold) return; holdSkip = Date.now(); row.classList.remove('lg-hold'); ctxOpen(row); hold = null; }, 430) };
  setTimeout(function(){ if(hold && hold.row === row) row.classList.add('lg-hold'); }, 120);
}, true);
document.addEventListener('pointermove', function(e){ if(hold && Math.hypot(e.clientX - hold.sx, e.clientY - hold.sy) > 8){ clearTimeout(hold.t); hold.row.classList.remove('lg-hold'); hold = null; } }, true);
['pointerup', 'pointercancel'].forEach(function(n){ document.addEventListener(n, function(){ if(hold){ clearTimeout(hold.t); hold.row.classList.remove('lg-hold'); hold = null; } }, true); });
document.addEventListener('click', function(e){ if(Date.now() - holdSkip < 500 && e.target.closest && e.target.closest('.row[data-id]')){ e.stopPropagation(); e.preventDefault(); } }, true);
document.addEventListener('contextmenu', function(e){ if(e.target.closest && e.target.closest('.row[data-id]')) e.preventDefault(); });

/* ---- 3) Ай қорытындысы — сторис ---- */
function storyMonth(){ var n = new Date(); return new Date(n.getFullYear(), n.getMonth() - 1, 1); }
function lgStoryCard(){
  var r = $('p-home'); if(!r || r._stc || isFresh()) return; r._stc = 1;
  var m = storyMonth(), k = ym(m), any = DB.tx.some(function(x){ return x.date && x.date.slice(0, 7) === k && x.type === 'out'; });
  if(!any) return;
  var hero = r.querySelector('.hero'); if(!hero) return;
  hero.insertAdjacentHTML('afterend', '<button class="lg-stc" onclick="openStory()"><span class="rg"><span>' + monName(m.getMonth()).slice(0, 1) + '</span></span><span><b>' + monName(m.getMonth()) + ' ' + t('қорытындысы') + '</b><small>' + t('5 слайд, 1 минут') + '</small></span>' + ic('right') + '</button>');
}
window.openStory = function(){
  var m = storyMonth(), k = ym(m), pk = ym(new Date(m.getFullYear(), m.getMonth() - 1, 1));
  var M = monthSum(k), P = monthSum(pk), cats = catTotals(k, 'out'), tot = M.out || 1;
  var days = {}; DB.tx.forEach(function(x){ if(x.type === 'out' && x.date && x.date.slice(0, 7) === k){ var d = x.date.slice(0, 10); (days[d] = days[d] || { v:0, l:[] }).v += x.amt; days[d].l.push(x); } });
  var top = Object.keys(days).sort(function(a, b){ return days[b].v - days[a].v; })[0];
  var saved = M.in - M.out, rate = M.in ? Math.round(saved / M.in * 100) : 0, ch = P.out ? Math.round((M.out - P.out) / P.out * 100) : null;
  var c0 = cats[0], cpc = c0 ? Math.round(c0.v / tot * 100) : 0;
  var tip = c0 && cpc >= 30 ? '«' + esc(t(c0.cat)) + '» ' + t('шығынның') + ' ' + cpc + '%. ' + t('Осы санатқа айлық лимит қойып көріңіз.')
    : saved < 0 ? t('Шығын кірістен асып кетті. Келесі айға айлық лимит қойыңыз.')
    : rate < 10 ? t('Кірістің кемінде 10%-ын ай басында бөліп қойыңыз — сонда жинақ өзі өседі.')
    : t('Жақсы ай! Жинақтың бір бөлігін мақсатқа салыңыз.');
  var mname = monName(m.getMonth());
  var S2 = [
    '<h3>' + mname + ' · ' + t('Айдың шығыны') + '</h3><div class="hg">' + nf(M.out) + '<small>' + S() + '</small></div>' +
      (ch !== null ? '<p>' + t('Алдыңғы аймен салыстырғанда') + ' <b class="' + (ch <= 0 ? 'lm' : 'rd') + '">' + Math.abs(ch) + '% ' + (ch <= 0 ? t('аз') : t('көп')) + '</b>.</p>' : ''),
    c0 ? '<div class="big-ic">' + ic(catMeta(c0.cat)[0]) + '</div><h3>' + t('Ең көп жұмсаған санат') + '</h3><div class="hg" style="font-size:40px">' + esc(t(c0.cat)) + '</div><p><b class="lm">' + money(c0.v) + '</b> — ' + t('айлық шығынның') + ' ' + cpc + '%</p><div class="bar"><i style="--w:' + cpc + '%"></i></div>' : '',
    top ? '<h3>' + t('Ең қымбат күн') + '</h3><div class="hg" style="font-size:44px">' + fullDate(top) + '</div><p class="li">' + money(days[top].v) + '</p><ul>' +
      days[top].l.sort(function(a, b){ return b.amt - a.amt; }).slice(0, 3).map(function(x){ return '<li><span>' + esc(x.note || t(x.cat)) + '</span><b>' + money(x.amt) + '</b></li>'; }).join('') + '</ul>' : '',
    '<h3>' + t('Жинағаныңыз') + '</h3><div class="hg ' + (saved < 0 ? 'rd' : 'lm') + '">' + (saved < 0 ? '−' : '') + nf(Math.abs(saved)) + '<small>' + S() + '</small></div><p>' + t('Кіріс') + ' ' + money(M.in) + ', ' + t('шығын') + ' ' + money(M.out) + '.' + (M.in ? ' ' + t('Жинақ үлесі') + ' <b class="lm">' + rate + '%</b>.' : '') + '</p>',
    '<div class="big-ic" style="background:var(--lilac)">' + ic('target') + '</div><h3>' + t('Келесі айға кеңес') + '</h3><p style="font-size:22px;line-height:1.35;color:#F1EEE6;max-width:24ch">' + tip + '</p>'
  ].filter(Boolean);
  var el = document.createElement('div'); el.id = 'lgst';
  el.innerHTML = '<div class="pg">' + S2.map(function(){ return '<i><b></b></i>'; }).join('') + '</div><div class="tp"><span class="mk">qarzhy</span><button aria-label="' + t('Жабу') + '">' + ic('x') + '</button></div>' +
    '<div class="sl">' + S2.map(function(h){ return '<div class="s">' + h + '</div>'; }).join('') + '</div><div class="ft"><button>' + t('Бөлісу') + '</button></div>';
  document.body.appendChild(el); requestAnimationFrame(function(){ el.classList.add('on'); });
  var ss = el.querySelectorAll('.s'), bars = el.querySelectorAll('.pg b'), cur = -1, t0 = 0, dur = 5600, paused = false, pauseAt = 0, raf = 0, closed = false;
  var goS = function(i){
    if(i >= ss.length){ close(); return; } if(i < 0) i = 0;
    ss.forEach(function(s, j){ s.classList.toggle('on', j === i); s.classList.toggle('out', j < i); });
    bars.forEach(function(b, j){ b.style.width = j < i ? '100%' : '0'; });
    cur = i; t0 = performance.now(); buzzL();
  };
  var tick = function(n){ if(closed) return; if(!paused){ var k = Math.min(1, (n - t0) / dur); bars[cur].style.width = (k * 100) + '%'; if(k >= 1) goS(cur + 1); } raf = requestAnimationFrame(tick); };
  var close = function(){ closed = true; cancelAnimationFrame(raf); el.classList.remove('on'); setTimeout(function(){ el.remove(); }, 450); };
  el.querySelector('.tp button').onclick = close;
  el.querySelector('.ft button').onclick = function(e){
    e.stopPropagation();
    var txt = 'Qarzhy · ' + mname + '\n' + t('Айдың шығыны') + ': ' + money(M.out) + (c0 ? '\n' + t('Ең көп жұмсаған санат') + ': ' + t(c0.cat) + ' (' + cpc + '%)' : '') + '\n' + t('Жинағаныңыз') + ': ' + money(saved);
    if(navigator.share) navigator.share({ text:txt }).catch(function(){}); else { try{ navigator.clipboard.writeText(txt); toast('Көшірілді'); }catch(_){} }
  };
  var sl = el.querySelector('.sl'), ps2 = null;
  sl.addEventListener('pointerdown', function(e){ ps2 = { x:e.clientX, y:e.clientY, t:Date.now() }; paused = true; pauseAt = performance.now(); });
  sl.addEventListener('pointerup', function(e){
    if(!ps2) return; var dy = e.clientY - ps2.y, dx = e.clientX - ps2.x, long = Date.now() - ps2.t > 300; ps2 = null;
    t0 += performance.now() - pauseAt; paused = false;
    if(dy > 80){ close(); return; }
    if(long && Math.abs(dx) < 10) return;
    if(dx < -50 || (Math.abs(dx) < 10 && e.clientX > innerWidth * .35)) goS(cur + 1); else goS(cur - 1);
  });
  goS(0); raf = requestAnimationFrame(tick);
};
(function(){ var T = { 'шығынның':['составляет','is'], 'Осы санатқа айлық лимит қойып көріңіз.':['Попробуйте поставить лимит на эту категорию.','Try a monthly limit for it.'],
  'Шығын кірістен асып кетті. Келесі айға айлық лимит қойыңыз.':['Расходы превысили доходы. Поставьте лимит на следующий месяц.','You spent more than you earned. Set a limit for next month.'],
  'Кірістің кемінде 10%-ын ай басында бөліп қойыңыз — сонда жинақ өзі өседі.':['Откладывайте хотя бы 10% дохода в начале месяца.','Put aside at least 10% of income at the start of the month.'],
  'Жақсы ай! Жинақтың бір бөлігін мақсатқа салыңыз.':['Хороший месяц! Отправьте часть в цель.','Good month! Move some savings to a goal.'],
  'Алдыңғы аймен салыстырғанда':['По сравнению с прошлым месяцем','Compared to last month'], 'айлық шығынның':['от расходов месяца','of monthly spend'],
  'Жинақ үлесі':['Доля сбережений','Savings rate'], 'шығын':['расход','spent'], 'Көшірілді':['Скопировано','Copied'] };
  Object.keys(T).forEach(function(k){ if(!I18N[k]) I18N[k] = T[k]; }); })();

/* ---- 4) Өз пернетақтасы ---- */
var kp = null, kpExpr = '';
function kpEval(s){
  var parts = String(s).replace(/,/g, '.').match(/[+\-−]?[^+\-−]+/g) || [], v = 0;
  parts.forEach(function(p){ var n = parseFloat(p.replace('−', '-')); if(isFinite(n)) v += n; });
  return Math.round(v * 100) / 100;
}
function kpBuild(){
  if(kp) return kp;
  kp = document.createElement('div'); kp.id = 'lgkp';
  var B = function(k, cls, lab){ return '<button data-k="' + k + '"' + (cls ? ' class="' + cls + '"' : '') + '>' + (lab || k) + '</button>'; };
  var bs = '<svg viewBox="0 0 24 24"><path d="M21 5H9l-6 7 6 7h12zM18 9l-6 6M12 9l6 6"/></svg>';
  kp.innerHTML = '<div class="ex"><span id="kp-ex"></span><b id="kp-rs"></b></div><div class="g">' +
    B('1') + B('2') + B('3') + B('back', 'op', bs) + B('4') + B('5') + B('6') + B('+', 'op') + B('7') + B('8') + B('9') + B('−', 'op') + B('000', 'k0') + B('0') + B(',', 'op') + B('ok', 'ok', t('Дайын')) + '</div>';
  document.body.appendChild(kp);
  var press = function(k){
    var inp = $('f-amt'); if(!inp) return kpHide();
    if(k === 'ok'){ kpCommit(); kpHide(); return; }
    if(k === 'back') kpExpr = kpExpr.slice(0, -1);
    else if(k === '+' || k === '−'){ if(!kpExpr) return; if(/[+−]$/.test(kpExpr)) kpExpr = kpExpr.slice(0, -1); kpExpr += k; }
    else if(k === ','){ var lastN = kpExpr.split(/[+−]/).pop(); if(lastN.indexOf(',') < 0) kpExpr += (lastN ? '' : '0') + ','; }
    else { if(kpExpr.replace(/[^0-9]/g, '').length > 12) return; if(kpExpr === '0') kpExpr = ''; kpExpr += k; }
    kpShow2();
  };
  kp.addEventListener('pointerdown', function(e){
    var b = e.target.closest('button[data-k]'); if(!b) return; e.preventDefault();
    b.classList.add('pr'); setTimeout(function(){ b.classList.remove('pr'); }, 120);
    try{ navigator.vibrate && navigator.vibrate(6); }catch(_){}
    press(b.dataset.k);
    if(b.dataset.k === 'back'){ var rep = null, go2 = setTimeout(function(){ rep = setInterval(function(){ press('back'); }, 70); }, 420);
      var stop = function(){ clearTimeout(go2); clearInterval(rep); document.removeEventListener('pointerup', stop); document.removeEventListener('pointercancel', stop); };
      document.addEventListener('pointerup', stop); document.addEventListener('pointercancel', stop); }
  });
  return kp;
}
function kpShow2(){
  var inp = $('f-amt'); if(!inp) return;
  var v = kpEval(kpExpr), hasOp = /[+−]/.test(kpExpr.replace(/^−/, ''));
  var grp = function(x){ return x.replace(/(^|[+−])(\d+)/g, function(_, o, n){ return o + n.replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }); };
  inp.value = kpExpr ? (hasOp ? grp(kpExpr) : nf(v, true).replace(/\u00A0/g, ' ')) : '';
  if(!hasOp && kpExpr && /,$/.test(kpExpr)) inp.value += ',';
  if(!hasOp && kpExpr && /,\d+$/.test(kpExpr)) inp.value = kpExpr.split(',')[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ',' + kpExpr.split(',')[1];
  F.amt = v ? String(v) : '';
  fitAmt(inp); if(window.fxHint){ try{ fxHint(); splitHint(); }catch(_){} }
  $('kp-ex').textContent = hasOp ? grp(kpExpr) : ''; $('kp-rs').textContent = hasOp ? '= ' + money(v) : '';
}
function kpCommit(){ var inp = $('f-amt'); if(!inp) return; var v = kpEval(kpExpr); kpExpr = v ? String(v).replace('.', ',') : ''; F.amt = v ? String(v) : ''; inp.value = v ? nf(v, true).replace(/\u00A0/g, ' ') : ''; fitAmt(inp); }
function kpShow(){ kpBuild(); requestAnimationFrame(function(){ kp.classList.add('on'); }); document.body.classList.add('lg-kpon'); var b = $('f-amt'); if(b) b.parentNode.classList.add('lg-act'); kpShow2(); }
function kpHide(){ if(kp) kp.classList.remove('on'); document.body.classList.remove('lg-kpon'); var b = $('f-amt'); if(b){ b.parentNode.classList.remove('lg-act'); } }
var dts0 = drawTxSheet;
drawTxSheet = function(){
  dts0();
  var inp = $('f-amt'); if(!inp) return;
  inp.setAttribute('inputmode', 'none'); inp.setAttribute('readonly', ''); inp.classList.add('lg-kpin');
  kpExpr = F.amt ? String(F.amt).replace('.', ',') : '';
  if(kpExpr) inp.value = nf(num(F.amt), true).replace(/\u00A0/g, ' ');
  fitAmt(inp);
  inp.addEventListener('pointerdown', function(e){ e.preventDefault(); kpShow(); });
  if(kp && kp.classList.contains('on')) kpShow();
};
var ot0 = openTx;
openTx = function(type, editId){ ot0(type, editId); if(!editId && $('f-amt')) setTimeout(kpShow, 260); };
var cs0 = closeSheet;
closeSheet = function(a){ kpHide(); return cs0(a); };
document.addEventListener('pointerdown', function(e){
  if(!kp || !kp.classList.contains('on')) return;
  if(e.target.closest('#lgkp') || e.target.closest('.amtbox')) return;
  kpCommit(); kpHide();
}, true);


/* ========== 21) Мағыналық түстер: шығынға қатысты — қызыл, кіріс — жасыл, аударым — көкшіл ========== */
var css13 = `
.hc.l1{background:color-mix(in srgb,var(--neg) 16%,var(--sf2));color:var(--ink)}
.hc.l2{background:color-mix(in srgb,var(--neg) 34%,var(--sf2));color:var(--ink)}
.hc.l3{background:color-mix(in srgb,var(--neg) 62%,var(--sf2));color:#fff}
.hc.l4,html.dark .hc.l4{background:var(--neg);color:#fff}
.ins-ic,.ins-ic[style]{background:var(--lime)!important;color:#141412!important}
.ins-ic svg.i{color:#141412!important}
.hero .cell .lg-v-in{color:#4FD08F}.hero .cell .lg-v-out{color:#FF8A73}
html.dark .hero .cell .lg-v-in{color:#0E6E45}html.dark .hero .cell .lg-v-out{color:#B8321C}
.lg-today .prog i:not(.pace){background:var(--neg)!important}
.lg-today.lgs-fast .prog i:not(.pace){background:var(--neg)!important}
.lgx .gbars i b{background:rgba(255,107,82,.5)}
.lgx .gbars i.mx b{background:#FF6B52}
.lgx .gbars i em{color:#FF8A73}
.lgx .gax i.now{color:#FF8A73}
.lgx .gavg{border-top-color:rgba(255,255,255,.45)}.lgx .gavg span{color:#C9C6BE}
.lgx .dl.lo{background:rgba(79,208,143,.14);color:#4FD08F}
.lgx .dl.hi{background:rgba(255,107,82,.15);color:#FF8A73}
.lgx .seg .thumb,.lgx .seg .thumb.lg-on{background:#FF6B52!important}
.lgx .seg.has-thumb button.on,.lgx .seg button.on{color:#fff}
.lgx .empty button{color:#FF8A73}
.day .num.lg-dn{color:var(--neg)}.day .num.lg-up{color:var(--pos)}
`;
var st13 = document.createElement('style'); st13.textContent = css13; document.head.appendChild(st13);
function lgSemantic(p){
  var r = $('p-' + p); if(!r) return;
  if(p === 'home'){ var c = r.querySelectorAll('.hero .hrow .cell b'); if(c[0]) c[0].classList.add('lg-v-in'); if(c[1]) c[1].classList.add('lg-v-out'); }
  if(p === 'stats'){ r.querySelectorAll('.stat3 > div').forEach(function(d){ var sp = d.querySelector('span'), b = d.querySelector('b'); if(sp && b && sp.textContent === t('Айлық орташа шығын')) b.classList.add('neg'); }); }
  if(p === 'ops' || p === 'home'){ r.querySelectorAll('.day .num').forEach(function(n){ var tx = n.textContent.trim(); n.classList.toggle('lg-dn', /^[−-]/.test(tx)); n.classList.toggle('lg-up', /^\+/.test(tx)); }); }
}
var dol0 = drawOpsList; drawOpsList = function(){ dol0.apply(this, arguments); lgSemantic('ops'); };


/* ========== 22) «+» мәзірінің түстері, дауыспен бірден жазу ========== */
var css14 = `
.fan-b.fk-scan .fan-ic{background:var(--lime)!important;color:#141412!important}
.fan-b.fk-voice .fan-ic{background:#141412!important;color:var(--lime)!important;box-shadow:0 0 0 2px var(--lime) inset}
.fan-b.fk-import .fan-ic{background:var(--lime)!important;color:#141412!important}
.fan-b.fk-scan .fan-ic svg.i,.fan-b.fk-import .fan-ic svg.i{color:#141412!important}
.fan-b.fk-voice .fan-ic svg.i{color:var(--lime)!important}
.row.lg-new{animation:lgNew 1.6s ease-out}
@keyframes lgNew{0%{background:color-mix(in srgb,var(--lime) 55%,var(--sf))}100%{background:var(--sf)}}
`;
var st14 = document.createElement('style'); st14.textContent = css14; document.head.appendChild(st14);
var vh0 = vHeard;
vHeard = function(s){
  s = (s || '').trim(); if(!s) return;
  var r = vParse(s);
  var lastAcc = acc(DB.pref.acc) ? DB.pref.acc : (assets()[0] || {}).id;
  var from = r.acc || lastAcc, to = r.to;
  if(r.type === 'tr' && (!to || to === from)){ var o = assets().filter(function(a){ return a.id !== from; })[0]; to = o ? o.id : null; }
  if(!(r.amt > 0) || !from || (r.type === 'tr' && !to)) return vh0(s);
  V.listening = false; V.heard = s;
  var x = { id:newId(), type:r.type, cat:r.type === 'tr' ? 'Аударым' : (CATS[r.type].indexOf(r.cat) >= 0 ? r.cat : 'Басқа'), amt:Math.abs(r.amt), date:todayISO(),
    note:r.type === 'tr' ? '' : (r.note || '').replace(/\s*(kaspi|каспи\w*|freedom|фридом\w*|halyk|халык\w*|халық\w*|gold|голд)\s*/gi, ' ').trim().replace(/^./, function(c){ return c.toUpperCase(); }), acc:from, loan:null, to:r.type === 'tr' ? to : null };
  var fa = acc(from), ta = to && acc(to); if((fa && fa.cur && fa.cur !== BASE()) || (ta && ta.cur && ta.cur !== BASE())) return vh0(s);
  DB.tx.push(x); applyTx(x, 1);
  save(); closeSheet(true); render();
  try{ navigator.vibrate && navigator.vibrate([8, 30, 14]); }catch(_){}
  setTimeout(function(){ var row = document.querySelector('.page.on .row[data-id="' + x.id + '"]'); if(row) row.classList.add('lg-new'); }, 450);
  var lab = x.type === 'in' ? t('Кіріс') : x.type === 'tr' ? t('Аударым') : t('Шығын');
  toast('✓ ' + lab + ' ' + money(x.amt).replace(/ /g, '\u00A0') + (x.type !== 'tr' ? ' · ' + t(x.cat) : ''), function(){
    var y = txOf(x.id); if(!y) return; applyTx(y, -1); DB.tx = DB.tx.filter(function(z){ return z.id !== x.id; }); save(); render();
  });
};
I18N['Кіріс қосылды'] = I18N['Кіріс қосылды'] || ['Доход добавлен','Income added']; I18N['Шығын қосылды'] = I18N['Шығын қосылды'] || ['Расход добавлен','Expense added']; I18N['Аударым қосылды'] = I18N['Аударым қосылды'] || ['Перевод добавлен','Transfer added'];

/* ========== 23) Дауыс: қазақша, орысша, ағылшынша жақсы түсіну ========== */
(function(){
var NW = {
  /* kk */ 'нөл':0,'бір':1,'бiр':1,'бир':1,'екі':2,'еки':2,'үш':3,'уш':3,'төрт':4,'торт':4,'бес':5,'алты':6,'жеті':7,'жети':7,'сегіз':8,'сегиз':8,'тоғыз':9,'тогыз':9,
  'он':10,'жиырма':20,'жиырмы':20,'отыз':30,'қырық':40,'кырык':40,'елу':50,'алпыс':60,'жетпіс':70,'жетпис':70,'сексен':80,'тоқсан':90,'токсан':90,
  /* ru */ 'ноль':0,'один':1,'одна':1,'одну':1,'два':2,'две':2,'три':3,'четыре':4,'пять':5,'шесть':6,'семь':7,'восемь':8,'девять':9,'десять':10,
  'одиннадцать':11,'двенадцать':12,'тринадцать':13,'четырнадцать':14,'пятнадцать':15,'шестнадцать':16,'семнадцать':17,'восемнадцать':18,'девятнадцать':19,
  'двадцать':20,'тридцать':30,'сорок':40,'пятьдесят':50,'шестьдесят':60,'семьдесят':70,'восемьдесят':80,'девяносто':90,
  'сто':100,'двести':200,'триста':300,'четыреста':400,'пятьсот':500,'шестьсот':600,'семьсот':700,'восемьсот':800,'девятьсот':900,
  /* en */ 'zero':0,'a':1,'an':1,'one':1,'two':2,'three':3,'four':4,'five':5,'six':6,'seven':7,'eight':8,'nine':9,'ten':10,'eleven':11,'twelve':12,'thirteen':13,'fourteen':14,
  'fifteen':15,'sixteen':16,'seventeen':17,'eighteen':18,'nineteen':19,'twenty':20,'thirty':30,'forty':40,'fifty':50,'sixty':60,'seventy':70,'eighty':80,'ninety':90
};
var HALF = { 'жарым':.5, 'половина':.5, 'пол':.5, 'half':.5 }, ONEHALF = { 'полтора':1.5, 'полторы':1.5 };
var MUL = [[/^(жүз|жуз|hundred)/, 100, true], [/^(мың|мын|тысяч|тысяча|тысячи|тыщ|тыс|thousand|грand|grand|k)$/, 1000], [/^(мың|мын)/, 1000], [/^(тысяч|тыщ)/, 1000],
  [/^(миллион|млн|million|mln|m)$/, 1e6], [/^(миллион|million)/, 1e6], [/^(миллиард|млрд|billion)/, 1e9]];
var KK_SUF = /(ға|ге|қа|ке|ды|ді|ты|ті|ның|нің|дың|дің|тың|тің|ын|ін|н|да|де|та|те|дан|ден|тан|тен|нан|нен|дай|дей|теңге|тенге|тг)+$/;
function numWord(w){
  if(NW[w] !== undefined) return NW[w];
  if(ONEHALF[w] !== undefined) return ONEHALF[w];
  var st = w.replace(KK_SUF, ''); if(st !== w && NW[st] !== undefined && st.length >= 2) return NW[st];
  return null;
}
function mulWord(w){
  var st = w.replace(KK_SUF, '');
  for(var i = 0; i < MUL.length; i++) if(MUL[i][0].test(w) || MUL[i][0].test(st)) return MUL[i][1];
  return null;
}
function prep(s){
  return String(s).toLowerCase().replace(/ё/g, 'е')
    .replace(/(\d),(\d{3})(?!\d)/g, '$1$2')               /* 12,480 → 12480 */
    .replace(/(\d)[\s\u00A0\u2009](?=\d{3}(?!\d))/g, '$1')  /* 12 480 → 12480 */
    .replace(/(\d)\s*(k|к)\b/g, '$1 мың')
    .replace(/(\d)(мың|мын|тыс\w*|млн|k)/g, '$1 $2')
    .replace(/[₸$€]/g, ' ');
}
window.vAmount = function(s){
  var w = prep(s).split(/[^0-9a-zа-яәіңғүұқөһ.,]+/i).filter(Boolean).map(function(x){ return x.replace(/[.,]$/, ''); });
  var tot = 0, cur = 0, any = false, last = Infinity, best = 0;
  var flush = function(){ var v = tot + cur; if(v > best) best = v; tot = 0; cur = 0; any = false; last = Infinity; };
  for(var i = 0; i < w.length; i++){
    var x = w[i], v = null, m = null;
    if(/^\d+([.,]\d+)?$/.test(x)) v = parseFloat(x.replace(',', '.'));
    else if((x === 'a' || x === 'an')){ if(w[i + 1] && mulWord(w[i + 1])) v = 1; else continue; }
    else { v = numWord(x); if(v === null) m = mulWord(x); }
    if(v !== null){
      if(any && v >= last){ flush(); }
      cur += v; any = true; last = v; continue;
    }
    if(m !== null){
      if(m === 100){ cur = (cur || 1) * 100; last = 100; any = true; continue; }
      if(any && m >= 1000 && tot && tot < m){ tot = (tot + cur) * m; cur = 0; last = m; continue; }
      tot += (cur || 1) * m; cur = 0; any = true; last = m; continue;
    }
    if(HALF[x] !== undefined && any){ cur += .5; last = .5; continue; }
    if(any && /^(и|да|and|мен|пен|бен|теңге|тенге|тг|tenge|kzt|руб\w*|долл\w*|dollars?|bucks)$/.test(x)) continue;
    if(any) flush();
  }
  flush();
  return Math.round(best);
};
var CATX = [
  [/кофе|кафе|ресторан|тамақ|тамаққ|азық|(^|\s)нан(?![а-яәіңғүұқөһ])|сүт|(^|\s)ет(?![а-яәіңғүұқөһ])|базар|магнит|дүкен|магазин|продукт|еда|обед|ужин|завтрак|пообед|поужин|перекус|бургер|пицц|шаурм|доставк|glovo|wolt|magnum|small|galmart|anvar|fix price|coffee|cafe|restaurant|food|grocer|lunch|dinner|breakfast|snack|түскі ас|кешкі ас|таңғы ас|асхана|столов/, 'Тамақ'],
  [/такси|yandex|яндекс|indrive|uber|автобус|метро|бензин|жанармай|заправк|азс|парковк|көлік|машин|жөндеу авто|шиномонтаж|taxi|bus|fuel|petrol|gas station|parking|car wash|автомойк|билет|поезд|ұшақ|самолет|flight|train/, 'Көлік'],
  [/пәтер|үй ақы|жалға|аренд|квартир|коммунал|жарық|свет\b|электр|су\b|вода\b|отоплен|rent|utilit|electric|water bill/, 'Тұрғын үй'],
  [/телефон|байланыс|интернет|связь|мобильн|beeline|билайн|kcell|кселл|tele2|теле2|activ|актив|altel|алтел|phone|mobile|internet/, 'Байланыс'],
  [/дәрі|дәріхана|аптек|дәрігер|емхана|аурухана|врач|больниц|клиник|стоматолог|тіс|лекарств|анализ|pharmacy|doctor|clinic|medicine|dentist|hospital/, 'Денсаулық'],
  [/кино|ойын|steam|netflix|spotify|youtube premium|концерт|театр|игр|боулинг|бар\b|клуб|cinema|movie|game|concert|kinopark|киноп/, 'Ойын-сауық'],
  [/киім|аяқ киім|кроссовк|куртк|джинс|одежд|обув|футболк|clothes|shoes|sneakers|jacket|waikiki|zara|lc waikiki|ostin|остин/, 'Киім'],
  [/анама|әкеме|ата-анама|ата анама|әке-шешеме|мамам|маме\b|мамы|папе\b|папы|родител|mom\b|dad\b|parents|mother|father/, 'Әке-шешеме'],
  [/курс|оқу|мектеп|кітап|университет|колледж|репетитор|книг|учеб|школ|study|course|book|tuition|school|lesson/, 'Білім'],
  [/сыйлық|туған күн|тойға|той\b|подар|день рожден|свадьб|gift|birthday|present|wedding/, 'Сыйлық'],
  [/брокер|акция|акции|инвест|облигац|broker|stocks?|invest|bonds?|etf|freedom broker|фридом брокер/, 'Инвестиция'],
  [/несие|кредит|рассроч|ипотек|loan|mortgage|installment/, 'Несие төлемі']
];
var INX = [
  [/жалақы|айлық|зарплат|зп\b|аванс|оклад|salary|paycheck|wage|got paid/, 'Жалақы'],
  [/кешбэк|кэшбэк|кэшбек|кешбек|cashback|cash back/, 'Кэшбэк'],
  [/фриланс|freelance|заказ\b|тапсырыс/, 'Фриланс'],
  [/дивиденд|dividend|купон|пайыз|процент|interest/, 'Инвестиция'],
  [/сыйлық|подар|gift|сыйға/, 'Сыйлық'],
  [/бизнес|сатылым|продаж|выручк|клиент|business|sale|revenue/, 'Бизнес']
];
function cyb(re){ return new RegExp(re.source.replace(/\\b/g, '(?![a-zа-яәіңғүұқөһ0-9])'), re.flags); }
CATX.forEach(function(c){ c[0] = cyb(c[0]); }); INX.forEach(function(c){ c[0] = cyb(c[0]); });
var IN_RE = /жалақы|айлық|зарплат|аванс|оклад|түсті|келді|кіріс|табыс|тапқан|таптым|қайтарды|қайтып берді|бонус|сыйақы|кешбэк|кэшбэк|кэшбек|стипенди|получил|получила|пришл|пришло|поступил|поступлен|доход|заработал|вернул[аи]? мне|мне вернули|возврат|премия|salary|received|receive|got paid|income|earned|refund|cashback|bonus|paycheck|dividend|дивиденд/;
var TR_RE = /аудар|перевел|перевела|перевод|перекинул|скинул|transfer|moved|жібердім|жiбердiм|отправил|отправила|sent/;
var ACC_ALIAS = [[/kaspi|каспи/, /kaspi/], [/freedom|фридом|фридоме/, /freedom/], [/halyk|халык|халық|халыке/, /halyk|халык/], [/jusan|жусан|жүсан/, /jusan/], [/forte|форте/, /forte/],
  [/bereke|береке/, /bereke/], [/bcc|бцк|центр ?кредит|centercredit/, /bcc|центр|center/], [/otbasy|отбасы/, /otbasy|отбасы/], [/home ?credit|хоум ?кредит/, /home/],
  [/қолма-қол|колма-кол|қолма қол|наличн|нал\b|cash|ақшалай/, /қолма|cash|нал/]];
function accMentions(L){
  var out = [];
  var pref = function(list){ return list.sort(function(a, b){ var ka = (a.cur || BASE()) === BASE() ? 0 : 1, kb = (b.cur || BASE()) === BASE() ? 0 : 1; return ka - kb || (b.id === DB.pref.acc) - (a.id === DB.pref.acc); })[0]; };
  ACC_ALIAS.forEach(function(p){ var re = new RegExp(p[0].source, 'g'), m; while((m = re.exec(L))){ var a = pref(assets().filter(function(x){ return p[1].test(x.name.toLowerCase()); })); if(a && !out.some(function(o){ return Math.abs(o.i - m.index) < 3; })) out.push({ i:m.index, id:a.id }); } });
  assets().forEach(function(a){ var w = a.name.toLowerCase().split(/\s+/)[0]; if(w.length >= 4){ var i = L.indexOf(w); if(i >= 0 && !out.some(function(o){ return o.id === a.id || Math.abs(o.i - i) < 3; })) out.push({ i:i, id:a.id }); } });
  return out.sort(function(a, b){ return a.i - b.i; });
}
var STOP = /^(құйдым|құйдырдым|түсті|келді|келіп|түсіп|пришла|пришло|пришли|получил|получила|заработал|поступило|поступила|received|got|кіріс|доход|мен|мына|осы|бүгін|кеше|енді|үшін|теңге|тенге|тг|тг\.|ақша|ақшасы|төледім|төлеп|төледі|сатып|алдым|алды|жұмсадым|кетті|берді|бердім|жібердім|аудардым|аударым|аудару|шотқа|шоттан|картадан|картаға|я|мне|мы|сегодня|вчера|за|на|в|во|с|со|по|для|и|потратил|потратила|купил|купила|оплатил|оплатила|заплатил|заплатила|отдал|отдала|перевел|перевела|перевод|скинул|рублей|тенге|тыщ|тысяч|тысячи|тысяча|тыс|i|we|today|yesterday|for|on|at|to|from|in|the|and|spent|paid|bought|sent|transfer|transferred|received|got|my|tenge|kzt|dollars?|бір|жарым|жүз|мың|мын|миллион|млн|million|thousand|hundred|half|k|рет|раз)$/;
window.vParse = function(s){
  var L = prep(s), r = { type:'out', amt:vAmount(s), cat:'Басқа', note:'', acc:null, to:null };
  var accs = accMentions(L), isTr = TR_RE.test(L), isIn = IN_RE.test(L);
  if(isTr && accs.length >= 2) r.type = 'tr';
  else if(isIn && !/төледім|оплатил|paid|купил|bought|потратил|spent/.test(L)) r.type = 'in';
  else r.type = 'out';
  if(V.type) r.type = V.type;
  if(r.type === 'tr'){
    var a1 = accs[0] && accs[0].id, a2 = accs[1] && accs[1].id;
    /* «на/в/to/-ға X» — қай шотқа */
    var toFirst = accs[0] && /(на|в|to|into)\s*$/.test(L.slice(Math.max(0, accs[0].i - 6), accs[0].i));
    var fromSecond = accs[1] && /(с|со|from)\s*$/.test(L.slice(Math.max(0, accs[1].i - 6), accs[1].i));
    if(toFirst || fromSecond){ r.acc = a2; r.to = a1; } else { r.acc = a1; r.to = a2; }
    return r;
  }
  if(accs[0]) r.acc = accs[0].id;
  var tbl = r.type === 'in' ? INX : CATX;
  for(var i = 0; i < tbl.length; i++) if(tbl[i][0].test(L)){ r.cat = tbl[i][1]; break; }
  if(r.type === 'out' && r.cat === 'Басқа' && isTr) r.cat = 'Аударымдар';
  /* атауы: сан, валюта, шот және көмекші сөздерсіз */
  var accWords = /^(kaspi|каспи\w*|freedom\w*|фридом\w*|halyk\w*|халык\w*|халық\w*|jusan|жусан\w*|forte|форте\w*|bereke|береке\w*|gold|голд|red|ред|superapp|bank|банк\w*|карта\w*|card|қолма-қол\w*|наличн\w*|cash)$/;
  var words = String(s).replace(/[0-9][0-9\s.,\u00A0\u2009]*/g, ' ').replace(/[₸$€]/g, ' ').split(/\s+/).filter(function(w){
    var l = w.toLowerCase().replace(/[.,!?«»"]/g, '').replace(/-?(ге|ға|қа|ке|ден|дан|тан|тен|нан|нен)$/, '');
    var lw = w.toLowerCase().replace(/[.,!?«»"]/g, '');
    return lw && !STOP.test(lw) && !STOP.test(l) && !accWords.test(lw) && !accWords.test(l) && numWord(lw) === null && mulWord(lw) === null && HALF[lw] === undefined;
  });
  words = words.map(function(w){
    w = w.replace(/-(ға|ге|қа|ке|нан|нен|дан|ден|тан|тен|да|де|та|те|ны|ні|ды|ді|ты|ті)$/i, '');
    if(/[а-яәіңғүұқөһ]{3,}(ға|ге|қа|ке|нан|нен|дан|ден|тан|тен)$/i.test(w) && /[әіңғүұқөһ]|ға$|ге$|қа$|ке$|нан$|дан$|ден$|нен$/i.test(w)) w = w.replace(/(ға|ге|қа|ке|нан|нен|дан|ден|тан|тен)$/i, '');
    return w;
  }).filter(Boolean);
  r.note = words.join(' ').replace(/^[^a-zа-яәіңғүұқөһ0-9]+/i, '').slice(0, 40).replace(/^./, function(c){ return c.toUpperCase(); });
  return r;
};
})();


/* ========== 24) Дауыс: пернетақтаның микрофоны (Яндекс пернетақтасы — қазақшаны жақсы таниды) ========== */
var css15 = `
.v-kb{margin:4px 0 14px;padding:14px;border-radius:18px;background:#141412;color:#F1EEE6}
.v-kb b{display:flex;align-items:center;gap:8px;font-size:14.5px}
.v-kb b svg.i{color:var(--lime);width:18px;height:18px}
.v-kb small{display:block;color:#A9A69E;font-size:12.5px;line-height:1.4;margin:4px 0 10px}
.v-kb textarea{width:100%;min-height:58px;border:0;border-radius:14px;padding:12px 14px;font:inherit;font-size:16px;resize:none;background:#26261F;color:#F1EEE6;outline:none;box-shadow:inset 0 0 0 1.5px #3A3A33}
.v-kb textarea:focus{box-shadow:inset 0 0 0 2px var(--lime)}
.v-kb .vk-st{display:flex;justify-content:space-between;align-items:center;margin-top:8px;font-size:12.5px;color:#A9A69E;min-height:18px}
.v-kb .vk-st i{display:block;height:3px;border-radius:3px;background:var(--lime);width:0}
.v-kb .vk-st i.run{transition:width 1.4s linear;width:60px}
`;
var st15 = document.createElement('style'); st15.textContent = css15; document.head.appendChild(st15);
(function(){ var T = { 'Пернетақтаның микрофонымен айтыңыз':['Скажите через микрофон клавиатуры','Use your keyboard\'s microphone'],
  'Мына өрісті басыңыз да, пернетақтадағы 🎤 батырмасын басып айтыңыз. Яндекс пернетақтасы қазақшаны ең дәл таниды.':['Нажмите на поле и затем 🎤 на клавиатуре. Яндекс Клавиатура лучше всего понимает казахский.','Tap the field, then the 🎤 on your keyboard. Yandex Keyboard recognises Kazakh best.'],
  'Айтып болған соң өзі жазылады':['После паузы запишется само','Saves itself after a pause'], 'Немесе мына үлкен батырма':['Или большая кнопка','Or the big button'] };
  Object.keys(T).forEach(function(k){ if(!I18N[k]) I18N[k] = T[k]; }); })();
var dv0 = drawVoice;
drawVoice = function(){
  dv0();
  var body = $('sheet-body'); if(!body || body.querySelector('.v-kb')) return;
  var segs = body.querySelectorAll('.seg'), after = segs[segs.length - 1]; if(!after) return;
  after.insertAdjacentHTML('afterend', '<div class="v-kb"><b>' + ic('mic') + t('Пернетақтаның микрофонымен айтыңыз') + '</b><small>' + t('Мына өрісті басыңыз да, пернетақтадағы 🎤 батырмасын басып айтыңыз. Яндекс пернетақтасы қазақшаны ең дәл таниды.') + '</small>' +
    '<textarea id="v-kb" rows="2" enterkeyhint="done" placeholder="Такси екі мың үш жүз"></textarea><div class="vk-st"><span id="v-kb-st">' + t('Айтып болған соң өзі жазылады') + '</span><i id="v-kb-bar"></i></div></div>' +
    '<p class="muted" style="text-align:center;font-size:12.5px;margin:0 0 -6px">' + t('Немесе мына үлкен батырма') + '</p>');
  var ta = $('v-kb'), bar = $('v-kb-bar'), tm = null, last = '';
  var go2 = function(){ var v = ta.value.trim(); if(!v || v === last) return; last = v; if(!(vAmount(v) > 0)){ $('v-kb-st').textContent = t('Соманы естімедім — жазыңыз'); return; } vHeard(v); };
  ta.addEventListener('input', function(){
    clearTimeout(tm); bar.classList.remove('run'); bar.offsetWidth;
    if(!ta.value.trim()) return;
    bar.classList.add('run'); tm = setTimeout(go2, 1500);
  });
  ta.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); clearTimeout(tm); go2(); } });
  var old = $('v-txt'); if(old){ var lb = old.closest('label'); if(lb) lb.remove(); }
  if(!V.listening) setTimeout(function(){ try{ ta.focus(); }catch(_){} }, 350);
};

var rp1 = renderPage;
renderPage = function(p){
  rp1(p);
  if(p === 'goals') lgGoals();
  if(p === 'home'){ lgHome(); lgTodayState(); lgHero(); lgTrend(); lgStoryCard(); }
  if(p === 'stats') lgDonut();
  if(p === 'goals' && lgGoalFx){ clearTimeout(window._gcT); window._gcT = setTimeout(lgGoalCoin, 80); }
  lgTidy(p);
  lgSemantic(p);
  if(p === 'accounts'){ lgPenAfter(); warmPDF(); }
  if(p === 'pension') warmPDF();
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
