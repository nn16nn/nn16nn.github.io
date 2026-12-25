/* =========================================================
   Qarzhy — Дауыспен енгізу (Pro) + Досыңды шақыр (1 апта тегін)
   Дизайнға тимейді: бар парақ, бар батырма стильдері қолданылады.
   ========================================================= */
PRO_CFG.on = true; /* демо: Pro құлпы қосулы */
IC.mic = '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>';

/* ---------- + мәзірі: «Дауыс» қосамыз ---------- */
FAN.splice(4, 0, ['voice', 'mic', 'Дауыс']);
(function(){
  var orig = toggleFan;
  toggleFan = function(force){
    orig(force);
    if(!fanOn) return;
    var bs = document.querySelectorAll('#fan .fan-b'), n = bs.length;
    var W = $('fan').clientWidth || 390, rx = Math.min(150, W / 2 - 40), ry = 190;
    bs.forEach(function(b, i){
      var a = (-168 + i * (156 / (n - 1))) * Math.PI / 180;
      b.style.setProperty('--x', (Math.cos(a) * rx).toFixed(1) + 'px');
      b.style.setProperty('--y', (Math.sin(a) * ry - 6).toFixed(1) + 'px');
      if(FAN[i] && FAN[i][0] === 'voice' && !isPro()) b.querySelector('.fan-ic').insertAdjacentHTML('beforeend', '<i class="v-pro">PRO</i>');
    });
  };
  var go0 = fanGo;
  fanGo = function(k){
    if(k !== 'voice') return go0(k);
    toggleFan(false);
    setTimeout(function(){ openVoice(); }, 160);
  };
})();

/* ---------- «Жаңа операция» парағында микрофон ---------- */
(function(){
  var orig = drawTxSheet;
  drawTxSheet = function(){
    orig();
    if(F && F.id) return;
    var h3 = document.querySelector('#sheet-body h3');
    if(h3 && !h3.querySelector('.v-mic')){
      h3.querySelector('.x').insertAdjacentHTML('beforebegin', '<button class="x v-mic" onclick="openVoice(F.type)" aria-label="' + t('Дауыспен') + '" style="margin-left:auto;margin-right:8px;background:var(--lime);color:#141412;position:relative">' + ic('mic') + (isPro() ? '' : '<i class="v-pro">PRO</i>') + '</button>');
      var x = h3.querySelectorAll('.x'); if(x[1]) x[1].style.marginLeft = '0';
    }
  };
})();

/* ---------- Pro тізіміне дауыс ---------- */
PRO_PERKS.unshift(['mic', 'Дауыспен енгізу', 'Шығын, кіріс, аударым — айтсаңыз болды. Қаз · Рус · Eng']);
(function(){
  var orig = drawPaywall;
  drawPaywall = function(){
    orig();
    var b = $('sheet-body');
    if(VREASON === 'voice'){
      b.querySelector('h3').insertAdjacentHTML('afterend', '<div class="card" style="background:var(--hero);color:var(--hero-ink);margin:0 0 10px;display:flex;gap:12px;align-items:center"><span style="width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:var(--lime);color:#141412;flex:none">' + ic('mic') + '</span><span><b style="font-size:16px;display:block">' + t('Дауыспен енгізу — Pro') + '</b><span style="font-size:13px;color:var(--hero-mute)">' + t('Айтасыз — шығын, кіріс, аударым өзі жазылады') + '</span></span></div>');
      setTimeout(function(){ VREASON = null; }, 1500);
    }
    if(!proPaid()){
      var last = b.querySelector('.btn.line.sm');
      if(last) last.insertAdjacentHTML('beforebegin', '<button class="btn line" style="border:none" onclick="openInvite()">' + ic('gift') + t('Досымның коды бар — 1 апта тегін') + '</button>');
    }
  };
})();
var VREASON = null;

/* =================== ДАУЫС =================== */
var V = { lang: 'kk', type: null, heard: '', listening: false, rec: null };
var V_EX = {
  kk: ['Кофеге бір жарым мың', 'Такси екі мың үш жүз', 'Айлық түсті үш жүз мың', 'Kaspi-ден Freedom-ға елу мың аудардым', 'Анама жиырма мың'],
  ru: ['Кофе полторы тысячи', 'Такси две тысячи триста', 'Пришла зарплата 300 тысяч', 'Перевёл с Kaspi на Freedom 50 тысяч', 'Маме двадцать тысяч'],
  en: ['Coffee 1500', 'Taxi 2300', 'Salary received 300000', 'Transfer 50000 Kaspi to Freedom', 'Mom 20000']
};
function openVoice(type){
  if(!isPro()){ VREASON = 'voice'; openPaywall(); return; }
  V.type = type || null; V.heard = ''; V.listening = false;
  drawVoice();
}
function drawVoice(){
  var h = sheetHead(t('Дауыспен енгізу'));
  h += '<div class="seg">' + [['kk', 'Қазақша'], ['ru', 'Русский'], ['en', 'English']].map(function(x){ return '<button class="' + (V.lang === x[0] ? 'on' : '') + '" onclick="V.lang=\'' + x[0] + '\';drawVoice()">' + x[1] + '</button>'; }).join('') + '</div>';
  h += '<div class="seg" style="margin-top:8px">' + [[null, 'Авто'], ['out', 'Шығын'], ['in', 'Кіріс'], ['tr', 'Аударым']].map(function(x){ return '<button class="' + (V.type === x[0] ? 'on' : '') + '" onclick="V.type=' + (x[0] ? '\'' + x[0] + '\'' : 'null') + ';drawVoice()">' + t(x[1]) + '</button>'; }).join('') + '</div>';
  h += '<button class="v-big' + (V.listening ? ' rec' : '') + '" onclick="vListen()">' + ic('mic') + '</button>';
  h += '<p class="v-live" style="text-align:center;font-weight:600;font-size:16px;margin:0 0 4px">' + (V.listening ? t('Тыңдап тұрмын… (тоқтату үшін басыңыз)') : t('Басып, сөйлеңіз')) + '</p>';
  if(V.err){ h += '<div class="card" style="margin:8px 0;background:#E2474C14;color:var(--neg);font-size:13.5px;line-height:1.45"><b>' + esc(V.err) + '</b><br><span style="color:var(--mute)">' + t('Демо браузерде ашылған, ол микрофонды шектеуі мүмкін. Нақты қолданбада Android-тың өз дауыс тануы қолданылады. Әзірге төменге жазып немесе мысалды басып көріңіз.') + '</span></div>'; V.err = null; }
  h += '<p class="muted" style="text-align:center;font-size:12.5px;margin:0 0 10px">' + t('Мысалы, басып көріңіз:') + '</p>';
  h += '<div class="chips" style="justify-content:center;flex-wrap:wrap">' + V_EX[V.lang].map(function(e){ return '<button class="chip" onclick="vHeard(this.textContent)">' + esc(e) + '</button>'; }).join('') + '</div>';
  h += '<label class="f"><span>' + t('Немесе жазыңыз') + '</span><input class="in" id="v-txt" placeholder="Magnum 12 480" onkeydown="if(event.key===\'Enter\')vHeard(this.value)"></label>';
  h += '<p class="muted" style="font-size:12.5px;line-height:1.45;margin:10px 0 0">' + t('Түрі өзі анықталады: «аудардым» → аударым, «түсті / айлық» → кіріс, қалғаны → шығын. Сома (сөзбен де), санат, шот өзі толады — сақтамас бұрын тексересіз.') + '</p>';
  openSheet(h);
}
function vListen(){
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!SR){ vMicErr('Бұл браузер дауыс тануды қолдамайды.'); return; }
  if(V.listening){ try{ V.rec.stop(); }catch(e){} return; }
  try{
    var r = new SR(), got = '';
    V.rec = r; r.lang = { kk: 'kk-KZ', ru: 'ru-RU', en: 'en-US' }[V.lang]; r.interimResults = true; r.maxAlternatives = 1;
    r.onresult = function(e){ got = ''; for(var k = 0; k < e.results.length; k++) got += e.results[k][0].transcript; var el = document.querySelector('#sheet-body .v-live'); if(el) el.textContent = '«' + got + '»'; };
    r.onerror = function(e){ V.listening = false; vMicErr(e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'Микрофонға рұқсат жоқ.' : e.error === 'no-speech' ? 'Дауыс естілмеді — қайта басып көріңіз.' : e.error === 'network' ? 'Дауыс тану үшін интернет керек.' : 'Дауыс танылмады (' + e.error + ').'); };
    r.onend = function(){ var was = V.listening; V.listening = false; if(got) vHeard(got); else if(was) drawVoice(); };
    V.listening = true; drawVoice(); r.start();
  }catch(e){ V.listening = false; vMicErr('Микрофонды ашу мүмкін болмады.'); }
}
function vMicErr(msg){
  V.listening = false; V.err = msg; drawVoice();
  setTimeout(function(){ var i = $('v-txt'); if(i) i.focus(); }, 200);
}
/* ---------- сөзден сома ---------- */
var V_NUM = {'нөл':0,'бір':1,'екі':2,'үш':3,'төрт':4,'бес':5,'алты':6,'жеті':7,'сегіз':8,'тоғыз':9,'он':10,'жиырма':20,'отыз':30,'қырық':40,'елу':50,'алпыс':60,'жетпіс':70,'сексен':80,'тоқсан':90,
 'один':1,'одна':1,'два':2,'две':2,'три':3,'четыре':4,'пять':5,'шесть':6,'семь':7,'восемь':8,'девять':9,'десять':10,'двадцать':20,'тридцать':30,'сорок':40,'пятьдесят':50,'шестьдесят':60,'семьдесят':70,'восемьдесят':80,'девяносто':90,'сто':100,'двести':200,'триста':300,'четыреста':400,'пятьсот':500,'шестьсот':600,'семьсот':700,'восемьсот':800,'девятьсот':900,
 'one':1,'two':2,'three':3,'four':4,'five':5,'six':6,'seven':7,'eight':8,'nine':9,'ten':10,'twenty':20,'thirty':30,'forty':40,'fifty':50,'sixty':60,'seventy':70,'eighty':80,'ninety':90};
function vAmount(s){
  s = s.toLowerCase().replace(/(\d)[\s ]+(?=\d{3}\b)/g, '$1');
  if(/бір жарым мың|полторы тыс/.test(s)) return 1500;
  var m = s.match(/(\d+(?:[.,]\d+)?)\s*(мың|тысяч\w*|тыс\.?|k\b|к\b|млн|миллион\w*)?/);
  if(m){ var v = parseFloat(m[1].replace(',', '.')); if(m[2]) v *= /млн|миллион/.test(m[2]) ? 1e6 : 1000; return Math.round(v); }
  var tot = 0, cur = 0, any = false;
  s.split(/[\s\-,.]+/).forEach(function(w){
    if(w === 'жүз' || w === 'hundred'){ cur = (cur || 1) * 100; any = true; }
    else if(/^(мың|тысяч\w*|тыщ\w*|thousand)$/.test(w)){ tot += (cur || 1) * 1000; cur = 0; any = true; }
    else if(/^(миллион\w*|million)$/.test(w)){ tot += (cur || 1) * 1e6; cur = 0; any = true; }
    else if(w === 'жарым'){ cur += 500; any = true; }
    else if(V_NUM[w] !== undefined){ cur += V_NUM[w]; any = true; }
  });
  return any ? tot + cur : 0;
}
var V_CAT = [
  [/кофе|кафе|тамақ|магазин|magnum|small|galmart|азық|продукт|еда|обед|түскі|coffee|food|lunch|нан\b|ет\b|базар/, 'Тамақ'],
  [/такси|yandex|indrive|бензин|жанармай|автобус|көлік|taxi|топливо|азс/, 'Көлік'],
  [/пәтер|жалға|аренд|квартир|коммунал|rent/, 'Тұрғын үй'],
  [/телефон|beeline|kcell|tele2|altel|байланыс|связь|интернет|phone/, 'Байланыс'],
  [/дәрі|аптек|дәрігер|врач|больниц|pharmacy/, 'Денсаулық'],
  [/кино|ойын|netflix|steam|kinopark|игр|cinema|game/, 'Ойын-сауық'],
  [/киім|одежд|аяқ киім|clothes|waikiki/, 'Киім'],
  [/анама|әкеме|ата-ана|әке-шеше|маме|папе|родител|mom|dad|parents/, 'Әке-шешеме'],
  [/курс|оқу|мектеп|учеб|школ|study|course/, 'Білім'],
  [/сыйлық|подар|gift/, 'Сыйлық'],
  [/брокер|акция|инвест|broker|invest/, 'Инвестиция'],
  [/несие|кредит|рассроч|loan/, 'Несие төлемі']
];
function vAccBy(re){ var a = assets().filter(function(x){ return re.test(x.name.toLowerCase()); }); return a.length ? a[0].id : null; }
function vParse(s){
  var L = s.toLowerCase(), r = { type: 'out', amt: vAmount(L), cat: 'Басқа', note: '', acc: null, to: null };
  if(/аудар|перевод|перевёл|перевел|transfer/.test(L)) r.type = 'tr';
  else if(/айлық|жалақы|түсті|кіріс|келді|зарплат|пришл|получил|доход|salary|income|received|кешбэк|кэшбэк|cashback|қайтарды/.test(L)) r.type = 'in';
  if(V.type) r.type = V.type;
  var K = /kaspi|каспи/, FR = /freedom|фридом/, HL = /halyk|халык|халық/;
  if(r.type === 'tr'){
    var names = [];
    L.replace(/kaspi|каспи|freedom|фридом|halyk|халык|халық/g, function(m){ names.push(m); });
    var re = function(m){ return K.test(m) ? K : FR.test(m) ? FR : HL; };
    if(names[0]) r.acc = vAccBy(re(names[0]));
    if(names[1]) r.to = vAccBy(re(names[1]));
    if(/(на|в|to)\s+(kaspi|каспи)/.test(L) && names.length === 2 && K.test(names[0])){ var t0 = r.acc; r.acc = r.to; r.to = t0; }
  } else {
    if(r.type === 'in') r.cat = /айлық|жалақы|зарплат|salary/.test(L) ? 'Жалақы' : /кешбэк|кэшбэк|cashback/.test(L) ? 'Кэшбэк' : /фриланс|freelance/.test(L) ? 'Фриланс' : 'Басқа';
    else for(var i = 0; i < V_CAT.length; i++) if(V_CAT[i][0].test(L)){ r.cat = V_CAT[i][1]; break; }
    if(K.test(L)) r.acc = vAccBy(K); else if(FR.test(L)) r.acc = vAccBy(FR); else if(HL.test(L)) r.acc = vAccBy(HL);
    r.note = s.replace(/\d[\d\s.,]*/g, ' ').split(/\s+/).filter(function(w){ var l = w.toLowerCase(); return w && V_NUM[l] === undefined && !/^(мың|жүз|жарым|тысяч\w*|тыс|полторы|теңге|тг|₸|түсті|айлық|аудардым|перевёл|перевел|пришла|зарплата|кофеге|на|с|в|ға|ге|ден|дан)$/.test(l); }).join(' ').trim();
    if(r.note.length > 40) r.note = r.note.slice(0, 40);
  }
  return r;
}
function vHeard(s){
  s = (s || '').trim(); if(!s) return;
  V.listening = false; V.heard = s;
  var r = vParse(s);
  closeSheet(true);
  openTx(r.type);
  if(r.amt) F.amt = String(r.amt);
  if(r.type !== 'tr'){ if(CATS[r.type].indexOf(r.cat) >= 0) F.cat = r.cat; if(r.note) F.note = r.note.replace(/^./, function(c){ return c.toUpperCase(); }); }
  if(r.acc) F.acc = r.acc;
  if(r.type === 'tr'){ if(r.to && r.to !== F.acc) F.to = r.to; else { var o = assets().filter(function(a){ return a.id !== F.acc; })[0]; F.to = o ? o.id : null; } }
  drawTxSheet();
  var b = $('sheet-body').querySelector('.seg');
  if(b) b.insertAdjacentHTML('beforebegin', '<div class="v-heard">' + ic('mic') + '<span>«' + esc(s) + '»</span></div>');
  toast(r.amt ? t('Тексеріп, «Сақтау» басыңыз') : t('Соманы естімедім — жазыңыз'));
}

/* =================== ДОСЫҢДЫ ШАҚЫР =================== */
var INV_AL = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
function invChk(s){ var a = 0; for(var i = 0; i < s.length; i++) a += INV_AL.indexOf(s[i]) * (i + 1); return INV_AL[a % INV_AL.length]; }
function invValid(c){ return /^[A-Z2-9]{6}$/.test(c) && c.split('').every(function(x){ return INV_AL.indexOf(x) >= 0; }) && invChk(c.slice(0, 5)) === c[5]; }
function invMy(){
  var c = localStorage.getItem('qarzhy_demo_code');
  if(!c){ var s = ''; var r = new Uint32Array(5); (window.crypto || {}).getRandomValues ? crypto.getRandomValues(r) : r.forEach(function(_, i){ r[i] = Math.random() * 1e9; }); for(var i = 0; i < 5; i++) s += INV_AL[r[i] % INV_AL.length]; c = s + invChk(s); localStorage.setItem('qarzhy_demo_code', c); }
  return c;
}
var INV_ERR = { bad: 'Код қате — 6 таңбаны тексеріңіз.', own: 'Өз кодыңызды енгізе алмайсыз.', used: 'Шақыру коды бұрын қолданылған — бір аккаунтқа бір-ақ рет.', trial: 'Бұл Google аккаунтта тегін кезең бұрын болған.', paid: 'Сізде Pro белсенді.' };
var invMsg = null;
function invApply(c){
  c = (c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if(!invValid(c)) return 'bad';
  if(c === invMy()) return 'own';
  if(proPaid()) return 'paid';
  if(PRO.refBy) return 'used';
  if(PRO.trialStart) return 'trial';
  PRO.refBy = c; PRO.trialStart = Date.now(); PRO.trialDays = 7; proSave();
  return null;
}
function openInvite(){
  var my = invMy(), demoA = 'AB3CD' + invChk('AB3CD'), demoB = 'MZ8PT' + invChk('MZ8PT');
  var h = sheetHead(t('Досыңды шақыр'));
  h += '<div class="card" style="background:var(--hero);color:var(--hero-ink);margin-top:0"><b style="font-size:19px;display:block">' + t('Досыңа — 1 апта Pro тегін') + '</b><span style="font-size:13.5px;color:var(--hero-mute)">' + t('Сілтеме арқылы орнатса, код өзі қойылады.') + '</span>' +
    '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px"><span style="color:var(--hero-mute);font-size:14px">' + t('Менің кодым') + '</span><b class="num" style="font-size:24px;letter-spacing:3px">' + my + '</b></div>' +
    '<button class="btn lime" onclick="toast(\'Сілтеме көшірілді\')">' + t('Сілтемемен бөлісу') + '</button></div>';
  h += '<label class="f"><span>' + t('Досымның коды') + '</span><input class="in" id="inv-in" maxlength="6" placeholder="AB12CD" style="text-transform:uppercase;letter-spacing:3px;font-weight:700"></label>';
  if(PRO.refBy) h += '<div class="card" style="margin-top:10px;color:var(--pos);font-weight:600">' + ic('check') + ' ' + t('Қолданылды') + ': ' + esc(PRO.refBy) + ' · 7 ' + t('күн') + ' Pro</div>';
  if(invMsg) h += '<div class="card" style="margin-top:10px;color:var(--neg);font-weight:600">' + t(INV_ERR[invMsg]) + '</div>';
  h += '<button class="btn" onclick="invMsg=invApply($(\'inv-in\').value);if(!invMsg){toast(\'1 апта Pro тегін ашылды 🎉\')}openInvite()">' + ic('gift') + t('1 апта тегін алу') + '</button>';
  h += '<p class="muted" style="font-size:12.5px;line-height:1.5;margin:10px 0 0">Демо: досың <b onclick="$(\'inv-in\').value=\'' + demoA + '\'">' + demoA + '</b> · екінші досың <b onclick="$(\'inv-in\').value=\'' + demoB + '\'">' + demoB + '</b> · өз кодың <b onclick="$(\'inv-in\').value=\'' + my + '\'">' + my + '</b> · қате <b onclick="$(\'inv-in\').value=\'AB3CDX\'">AB3CDX</b></p>';
  h += '<div class="list" style="margin-top:12px">' + [
    ['Бір аккаунтқа — бір рет', 'Тегін аптаны Google Play береді, қайта орнату көмектеспейді'],
    ['Өз кодыңды қолдана алмайсың', 'Өз кодың енгізілсе — бас тартады'],
    ['Ойдан код өтпейді', '6-шы таңба — тексеру белгісі'],
    ['Екінші код бермейді', 'Бір досыңның кодын қолдансаң, басқасы өтпейді']
  ].map(function(r){ return '<div class="row"><span class="ci" style="background:var(--lime);color:#141412">' + ic('check') + '</span><span class="mid"><b>' + t(r[0]) + '</b><span>' + t(r[1]) + '</span></span></div>'; }).join('') + '</div>';
  h += '<button class="btn line sm" style="margin-top:10px" onclick="PRO.refBy=null;PRO.trialStart=null;proSave();invMsg=null;openInvite()">Демоны қайта бастау</button>';
  openSheet(h); invMsg = null;
}

/* ---------- стиль (тек жаңа элементтер үшін) ---------- */
(function(){
  var st = document.createElement('style');
  st.textContent =
    '.v-pro{position:absolute;top:-6px;right:-8px;background:#141412;color:#D2F45C;font-size:9px;font-weight:800;font-style:normal;padding:2px 5px;border-radius:6px;line-height:1.2;border:1px solid #D2F45C}' +
    '.fan-ic{position:relative}#fan .fan-b{width:72px;margin-left:-36px}#fan .fan-ic{width:50px;height:50px;border-radius:17px}#fan .fan-t{white-space:nowrap}' +
    '.v-big{display:grid;place-items:center;width:96px;height:96px;border-radius:50%;border:none;background:var(--lime);color:#141412;margin:22px auto 12px;position:relative;cursor:pointer}' +
    '.v-big svg.i{width:40px;height:40px}' +
    '.v-big.rec:before,.v-big.rec:after{content:"";position:absolute;inset:-10px;border-radius:50%;border:2px solid var(--lime);animation:vring 1.4s infinite}.v-big.rec:after{animation-delay:.7s}' +
    '@keyframes vring{from{transform:scale(.85);opacity:1}to{transform:scale(1.35);opacity:0}}' +
    '.v-heard{display:flex;gap:8px;align-items:center;background:var(--sf2);border-radius:14px;padding:10px 12px;margin:0 0 10px;font-size:14px;font-weight:600}.v-heard svg.i{width:18px;height:18px;flex:none}';
  document.head.appendChild(st);
})();

/* ---------- демо: Google Play орнына ---------- */
proBuy = function(k){
  PRO.sku = PRO_CFG.skus[k]; if(k === 'life') PRO.life = true; else PRO.exp = Date.now() + (k === 'year' ? 365 : 30) * 864e5;
  proSave(); closeSheet(); toast('Pro ашылды 🎉 (демо)'); if(typeof show === 'function') show();
};
function proDemoReset(){ PRO = {}; proSave(); try{ localStorage.removeItem('qarzhy_pro_test'); }catch(e){} if(typeof show === 'function') show(); toast('Демо: Pro алынды'); }

/* =================== АШЫҚ ТҮСТІ ИКОНКАЛАР =================== */
CAT_META['Аударымдар'] = ['swap', '#6366F1'];
CAT_META['Аударым'] = ['swap', '#6366F1'];
CAT_META['Басқа'] = ['other', '#84CC16'];
var IC_COL = { target: '#16A34A', people: '#2F7DE1', repeat: '#E07A2F', calc: '#8B5CF6', cal: '#0E9F9C', download: '#2F7DE1', upload: '#0E9F9C',
  lock: '#7B47E0', card: '#B9750F', bell: '#E2474C', globe: '#0A8FB0', moon: '#6366F1', sun: '#E0A400', trash: '#E2474C', gift: '#D23C8F',
  receipt: '#E07A2F', pie: '#8B5CF6', star: '#E0A400', help: '#2F7DE1', info: '#2F7DE1', shield: '#16A34A', coin: '#C08A06', invest: '#169A55',
  bank: '#0A8FB0', wallet: '#2F7DE1', mic: '#16A34A', user: '#7B47E0', edit: '#E07A2F', swap: '#6366F1', chart: '#8B5CF6', flag: '#16A34A' };
function icTint(n){ var c = IC_COL[n] || '#6366F1'; return 'background:' + c + '1F;color:' + c; }
tile = function(icn, title, subt, act){
  return '<button class="tile" onclick="' + act + '"><span class="ti" style="' + icTint(icn) + '">' + ic(icn) + '</span><div><b>' + title + '</b><span class="num">' + subt + '</span></div></button>';
};
linkRow = function(icn, title, subt, act){
  return '<button class="row" onclick="' + act + '"><span class="ci" style="' + icTint(icn) + '">' + ic(icn) + '</span><span class="mid"><b>' + title + '</b><span class="num">' + subt + '</span></span>' + ic('right') + '</button>';
};
/* басқа жердегі сұр квадраттарды да бояймыз */
(function(){
  var fix = function(){
    document.querySelectorAll('#app .ci, #app .ti').forEach(function(e){
      var bg = e.getAttribute('style') || '';
      if(bg.indexOf('var(--sf2)') < 0 && bg.indexOf('background') >= 0) return;
      var u = e.querySelector('svg use, svg'); if(!u) return;
      var n = e.dataset.ic; if(!n){ for(var k in IC) if(e.innerHTML.indexOf(IC[k]) >= 0){ n = k; break; } e.dataset.ic = n || ''; }
      if(n) e.setAttribute('style', bg.replace(/background:var\(--sf2\);?/, '') + ';' + icTint(n));
    });
  };
  var r0 = render; render = function(){ r0.apply(this, arguments); setTimeout(fix, 0); };
  var rp = renderPage; renderPage = function(){ rp.apply(this, arguments); setTimeout(fix, 0); };
  setTimeout(fix, 300);
})();

/* =================== «ҚАЙТАРУ» ӨЗІ ЖАБЫЛАДЫ =================== */
toast = function(msg, undo){
  var e = $('toast');
  e.innerHTML = '<span>' + esc(t(msg)) + '</span>' + (undo ? '<button id="t-undo">' + t('Қайтару') + '</button>' : '');
  e.classList.add('on');
  var hide = function(){ e.classList.remove('on'); document.removeEventListener('pointerdown', away, true); };
  var away = function(ev){ if(!e.contains(ev.target)) setTimeout(hide, 250); };
  if(undo){ $('t-undo').onclick = function(){ hide(); undo(); }; setTimeout(function(){ document.addEventListener('pointerdown', away, true); }, 50); }
  clearTimeout(toastTm); toastTm = setTimeout(hide, undo ? 3500 : 1800);
};

/* =================== ОПЕРАЦИЯЛАР: ТАҢДАУ, БАРЛЫҒЫН ЖОЮ =================== */
var SEL = null; /* null = таңдау режимі өшік, әйтпесе {id:true} */
(function(){
  var orig = drawOpsList;
  drawOpsList = function(){
    orig();
    var lb = $('ops-list'), top = lb && lb.parentElement ? lb.parentElement.querySelector('.top') : null;
    if(top && !top.querySelector('.sel-b')){
      top.insertAdjacentHTML('beforeend', '<button class="ibtn sel-b" onclick="selToggle()" aria-label="' + t('Таңдау') + '" style="margin-left:6px">' + ic(SEL ? 'x' : 'check') + '</button>');
    }
    if(!SEL){ var bar0 = $('sel-bar'); if(bar0) bar0.remove(); return; }
    document.querySelectorAll('#ops-list .row[data-id]').forEach(function(r){
      var on = !!SEL[r.dataset.id];
      r.classList.toggle('sel-on', on);
      if(!r.querySelector('.sel-c')) r.insertAdjacentHTML('afterbegin', '<span class="sel-c">' + ic('check') + '</span>');
    });
    selBar();
  };
  document.addEventListener('click', function(ev){
    if(!SEL) return;
    var r = ev.target.closest && ev.target.closest('#ops-list .row[data-id]'); if(!r) return;
    ev.stopImmediatePropagation(); ev.preventDefault();
    var id = r.dataset.id; if(SEL[id]) delete SEL[id]; else SEL[id] = true;
    r.classList.toggle('sel-on', !!SEL[id]); buzz(); selBar();
  }, true);
  /* ұзақ басса — таңдау режимі */
  var lpT = null;
  document.addEventListener('touchstart', function(ev){
    var r = ev.target.closest && ev.target.closest('#ops-list .row[data-id]'); if(!r || SEL) return;
    lpT = setTimeout(function(){ SEL = {}; SEL[r.dataset.id] = true; buzz(); drawOpsList(); }, 550);
  }, { passive: true });
  ['touchend', 'touchmove'].forEach(function(n){ document.addEventListener(n, function(){ clearTimeout(lpT); }, { passive: true }); });
  var go0 = go; go = function(p){ if(p !== 'ops'){ SEL = null; var b = $('sel-bar'); if(b) b.remove(); } return go0.apply(this, arguments); };
})();
function selToggle(){ SEL = SEL ? null : {}; render(); }
function selBar(){
  var n = Object.keys(SEL || {}).length, all = opsFiltered(), allOn = n && n >= all.length;
  var b = $('sel-bar');
  if(!b){ b = document.createElement('div'); b.id = 'sel-bar'; document.body.appendChild(b); }
  b.innerHTML = '<span><b class="num">' + n + '</b> ' + t('таңдалды') + '</span>' +
    '<button onclick="selAll()">' + ic('check') + (allOn ? t('Алып тастау') : t('Барлығы') + ' (' + all.length + ')') + '</button>' +
    '<button class="del" onclick="selDel()"' + (n ? '' : ' disabled') + '>' + ic('trash') + t('Жою') + '</button>' +
    '<button class="x" onclick="selToggle()">' + ic('x') + '</button>';
}
function selAll(){
  var all = opsFiltered(), n = Object.keys(SEL).length;
  SEL = {}; if(n < all.length) all.forEach(function(x){ SEL[x.id] = true; });
  drawOpsList();
}
function selDel(){
  var ids = Object.keys(SEL || {}); if(!ids.length) return;
  ask(ids.length + ' ' + t('операция өшіріледі. Жалғастырасыз ба?'), function(){
    var gone = DB.tx.filter(function(x){ return SEL[x.id]; });
    gone.forEach(function(x){ applyTx(x, -1); });
    DB.tx = DB.tx.filter(function(x){ return !SEL[x.id]; });
    SEL = null; save(); render(); var bb = $('sel-bar'); if(bb) bb.remove();
    toast(gone.length + ' ' + t('операция өшірілді'), function(){ gone.forEach(function(x){ DB.tx.push(x); applyTx(x, 1); }); save(); render(); });
  }, 'Жою');
}
(function(){
  var st = document.createElement('style');
  st.textContent =
    '#ops-list .row{position:relative}.sel-c{width:24px;height:24px;border-radius:50%;border:2px solid var(--line);display:grid;place-items:center;flex:none;color:transparent;margin-right:-2px}' +
    '.sel-c svg.i{width:14px;height:14px;stroke-width:3}.row.sel-on{background:var(--sf2)!important}.row.sel-on .sel-c{background:var(--lime);border-color:var(--lime);color:#141412}' +
    '#sel-bar{position:fixed;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom) + 14px);z-index:55;background:#141412;color:#F4F1E8;border-radius:24px;padding:10px 10px 10px 16px;display:flex;align-items:center;gap:8px;box-shadow:0 14px 30px -10px rgba(0,0,0,.5);max-width:520px;margin:0 auto}' +
    '#sel-bar>span{flex:1;font-size:14px}#sel-bar button{display:flex;align-items:center;gap:6px;background:#2B2B27;color:#F4F1E8;border-radius:14px;padding:10px 12px;font-weight:600;font-size:13.5px}' +
    '#sel-bar button svg.i{width:16px;height:16px}#sel-bar .del{background:#E2474C;color:#fff}#sel-bar .del[disabled]{opacity:.4}#sel-bar .x{padding:10px}' +
    'body:has(#sel-bar) .dock{opacity:0;pointer-events:none}';
  document.head.appendChild(st);
})();

/* =================== БАРЛЫҚ ИКОНКА — «мерзімі өткен қарыз» стилінде (лайм фон, қара сызық) =================== */
/* банк логотиптеріне тимейміз */
var LIME_IC = 'background:var(--lime);color:#141412';
icTint = function(){ return LIME_IC; };
catIc = function(c){ var m = catMeta(c); return '<span class="ci" style="' + LIME_IC + '">' + ic(m[0]) + '</span>'; };
(function(){
  var ab = accBadge;
  accBadge = function(a){
    var b = bankOf(a && a.name);
    if(b) return ab(a);
    if(a && a.kind === 'debt') return '<span class="ci" style="' + LIME_IC + '">' + ic('card') + '</span>';
    return '<span class="ci" style="' + LIME_IC + '">' + ic(a && a.icon && IC[a.icon] ? a.icon : 'wallet') + '</span>';
  };
})();
(function(){
  var st = document.createElement('style');
  st.textContent = '.tile .ti,.cat .ci{background:var(--lime)!important;color:#141412!important}';
  document.head.appendChild(st);
})();

/* =================== БАНК ЛОГОТИПТЕРІ ҚОРАПҚА ДӘЛ СЫЙСЫН =================== */
(function(){
  var st = document.createElement('style');
  st.textContent =
    '.bank img{padding:5px;object-fit:contain}' +
    '.bank img[src*="bcc"],.bank img[src*="homecredit"],.bank img[src*="jusan"],.bank img[src*="otbasy"]{padding:0;object-fit:cover;width:100%;height:100%;border-radius:inherit}';
  document.head.appendChild(st);
})();
