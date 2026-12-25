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
.lg-lens{transition:left .5s var(--spring),width .5s var(--spring),transform .35s var(--spring),background .25s,box-shadow .25s!important}
.lg-lens.lg-on{
  background:rgba(255,255,255,.22)!important;
  -webkit-backdrop-filter:blur(1.5px) saturate(1.8) brightness(1.08);backdrop-filter:blur(1.5px) saturate(1.8) brightness(1.08);
  box-shadow:inset 0 1px 1px rgba(255,255,255,.95),inset 0 -1px 1px rgba(0,0,0,.10),inset 0 0 0 1px rgba(255,255,255,.55),
             inset 6px 8px 14px -8px rgba(255,255,255,.9),inset -6px -8px 14px -8px rgba(120,140,160,.35),0 10px 24px -8px rgba(0,0,0,.35)!important}
html.dark .lg-lens.lg-on{background:rgba(255,255,255,.10)!important;box-shadow:inset 0 1px 1px rgba(255,255,255,.55),inset 0 0 0 1px rgba(255,255,255,.22),inset 6px 8px 14px -8px rgba(255,255,255,.35),0 10px 24px -8px rgba(0,0,0,.7)!important}
.lg-lens.lg-drag{transition:transform .25s var(--spring),background .25s,box-shadow .25s!important}

/* док */
.dock .pill.lg-lens{height:40px}
.dock .pill.lg-on{transform:scale(1.28,1.18);z-index:2}
.dock.lg-dragging button{transition:transform .25s var(--spring),opacity .15s}
.dock.lg-dragging button.lg-under{transform:scale(1.18);opacity:1}
.dock.lg-dragging button.lg-under svg.i{color:var(--lime)}

/* seg */
.seg .thumb.lg-on{transform:scale(1.14,1.22);z-index:2}
.seg.lg-dragging button.lg-under{color:var(--ink)}
.seg{touch-action:pan-y}

/* ауыстырғыш */
.sw::after{transition:left .42s var(--spring),width .3s var(--spring),background .2s,box-shadow .2s}
.sw.lg-press::after{width:30px;background:rgba(255,255,255,.55);-webkit-backdrop-filter:blur(1px) saturate(1.8);backdrop-filter:blur(1px) saturate(1.8);
  box-shadow:inset 0 1px 1px #fff,inset 0 0 0 1px rgba(255,255,255,.7),0 4px 10px -3px rgba(0,0,0,.35)}
.sw.on.lg-press::after{left:13px}

/* сырғытып растау */
.lg-slide{position:relative;height:56px;border-radius:99px;background:var(--sf2);overflow:hidden;margin-top:14px;touch-action:none;user-select:none;-webkit-user-select:none}
.lg-slide .fill{position:absolute;left:0;top:0;bottom:0;width:56px;border-radius:99px;background:var(--neg);transition:width .45s var(--spring)}
.lg-slide .lbl{position:absolute;inset:0;display:grid;place-items:center;font-size:14.5px;font-weight:600;color:var(--mute);padding-left:40px;
  background:linear-gradient(90deg,var(--mute) 0 40%,var(--ink) 50%,var(--mute) 60% 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:lgShine 2.4s linear infinite}
@keyframes lgShine{from{background-position:100% 0}to{background-position:-150% 0}}
.lg-slide .knob{position:absolute;top:4px;left:4px;width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:#fff;color:#141412;
  box-shadow:0 2px 8px rgba(0,0,0,.18);transition:left .45s var(--spring),transform .3s var(--spring),background .2s,box-shadow .2s;cursor:grab;z-index:2}
.lg-slide .knob svg{width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.lg-slide.drag .knob{transition:transform .3s var(--spring),background .2s,box-shadow .2s;transform:scale(1.22,1.12);background:rgba(255,255,255,.30);
  -webkit-backdrop-filter:blur(1.5px) saturate(2) brightness(1.1);backdrop-filter:blur(1.5px) saturate(2) brightness(1.1);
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
    clearTimeout(pill._t); pill._t = setTimeout(function(){ pill.classList.remove('lg-on'); }, 380);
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
      b.addEventListener('click', function(){ if(sg._lgDragged) return; th.classList.add('lg-on'); clearTimeout(th._t); th._t = setTimeout(function(){ th.classList.remove('lg-on'); }, 420); });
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
        setTimeout(function(){ sg._lgDragged = false; th.classList.remove('lg-on'); if(!was.under.classList.contains('on')) was.under.click(); }, 160);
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
      setTimeout(function(){ close(fn); }, 650);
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
      { duration:900, easing:'cubic-bezier(.4,0,.2,1)', pseudoElement:'::view-transition-new(root)' });
    ring.style.left = x + 'px'; ring.style.top = y + 'px';
    ring.animate([{ width:'0px', height:'0px', opacity:1 }, { width:(R * 2) + 'px', height:(R * 2) + 'px', opacity:.9, offset:.85 }, { width:(R * 2.1) + 'px', height:(R * 2.1) + 'px', opacity:0 }],
      { duration:900, easing:'cubic-bezier(.4,0,.2,1)' });
  });
};

/* аудармалар */
if(typeof I18N !== 'undefined'){ I18N['Оңға сырғыт'] = ['Потяни вправо','Slide right']; I18N['Дайын'] = ['Готово','Done']; }

/* бет қайта сызылғанда линзаларды қосу */
setTimeout(function(){ try{ render(); drawDock(); }catch(e){} }, 0);
})();
