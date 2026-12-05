/* BLOOM: low-tech access simulator (USSD and SMS).
   For women without a smartphone or data. A feature phone dials *889# or texts a short word,
   and gets the same help: urgent care timer, services, case status.
   Open it with "Open phone simulator" in the demo guide, or add #phone to the address.
   Demo only: a real service needs a telecom partner and a server. Languages: English here;
   the translation teammate can add Amharic and Afaan Oromoo to the strings below. */
(function () {
'use strict';
const { get } = window.bloomUI;
const $ = (s, r = document) => r.querySelector(s);
const STEPS = ['Report received', 'Adviser assigned', 'Service booked'];
const MENU = 'BLOOM\n1 I need help now\n2 Urgent care timer\n3 Find a service\n4 My case status\n0 Exit';
const SMS_HELP = 'Bloom. Text: HELP, TIME 5 (hours since it happened), FIND, or STATUS BL-XXXX-XXXX.';
const ID = /^BL-[A-Z0-9]{4}-[A-Z0-9]{4}$/;
let state = 'menu';

const helpText = () => 'If you are in danger call 991 (police) or 907 (ambulance). For medical care go to a One-Stop Center. Reply 2 for the timer, 3 for services.';
function timerText(h) {
  const l = (total, name) => h >= total ? name + ': time has passed. Still go to a clinic.' : name + ': ' + Math.floor(total - h) + ' h left.';
  return l(72, 'HIV medicine') + '\n' + l(120, 'Emergency contraception');
}
function findText() {
  const av = get('bloom_avail') || {};
  const open = (window.bloomPlaces || []).filter(p => (p[0] in av ? av[p[0]] : p[3])).slice(0, 3);
  return open.length ? 'Open now (sample):\n' + open.map(p => '- ' + p[0] + ' (' + p[1] + ')').join('\n') : 'No open services listed. Call 991.';
}
function statusText(id) {
  const c = get('bloom_case');
  return c && c.id === id ? 'Case ' + id + ': ' + STEPS[c.step] + '.' + (c.funded ? ' Costs covered.' : '') : 'Case not found. Check the number.';
}

function ussd(text) {
  const t = text.trim();
  if (t === '*889#') { state = 'menu'; return MENU; }
  if (state === 'end') return 'Session ended. Dial *889# to start again.';
  if (state === 'after') { state = 'menu'; return MENU; }
  if (state === 'timer') {
    const n = Number(t);
    if (!t || isNaN(n) || n < 0) return 'Type hours as a number, for example 5.';
    state = 'after'; return timerText(n) + '\n0 Back';
  }
  if (state === 'status') {
    state = 'after'; return statusText(t.toUpperCase()) + '\n0 Back';
  }
  if (t === '1') { state = 'after'; return helpText() + '\n0 Back'; }
  if (t === '2') { state = 'timer'; return 'How many hours ago did it happen?\nType a number.'; }
  if (t === '3') { state = 'after'; return findText() + '\n0 Back'; }
  if (t === '4') { state = 'status'; return 'Type your case number\n(BL-XXXX-XXXX)'; }
  if (t === '0') { state = 'end'; return 'Goodbye. Stay safe.'; }
  return 'Invalid choice.\n' + MENU;
}
function sms(text) {
  const u = text.trim().toUpperCase();
  let m;
  if (/^(HELP|MENU|START)$/.test(u)) return SMS_HELP;
  if ((m = u.match(/^TIME\s+(\d+(\.\d+)?)$/))) return timerText(Number(m[1]));
  if (u === 'FIND') return findText();
  if ((m = u.match(/^STATUS\s+(\S+)$/)) && ID.test(m[1])) return statusText(m[1]);
  return SMS_HELP;
}

const st = document.createElement('style');
st.textContent = '#phone-sim{width:300px}#phone-sim .scr{background:#B7D3A8;color:#16210f;font-family:"Courier New",monospace;font-size:13.5px;padding:12px;border-radius:10px;height:300px;overflow:auto;white-space:pre-wrap;border:3px solid #2b2b2b}#phone-sim .tabs{display:flex;gap:6px;margin:10px 0}#phone-sim .tabs button{flex:1;padding:8px;border-radius:10px;background:var(--paper);border:1px solid var(--line)}#phone-sim .tabs button.on{background:var(--berry);border-color:var(--berry);color:#fff}#phone-sim .row{display:flex;gap:6px;margin-top:10px}#phone-sim input{flex:1;min-width:0;padding:9px;border-radius:10px;border:1px solid var(--line);font:inherit}#phone-sim .go{padding:9px 14px;border-radius:10px;background:var(--berry);color:#fff;font-weight:600}.sms-b{margin:6px 0;padding:7px 10px;border-radius:10px;max-width:92%;font-family:system-ui,sans-serif}.sms-b.me{background:#fff;margin-left:auto}.sms-b.net{background:#E2EDD8}';
document.head.appendChild(st);

let box = null, mode = 'ussd', screen = 'Dial *889# to start.', thread = [];
function draw() {
  const body = mode === 'ussd' ? esc(screen) : thread.map(m => '<div class="sms-b ' + m[0] + '">' + esc(m[1]) + '</div>').join('') || '<div class="sms-b net">Text HELP to 889 to start.</div>';
  box.innerHTML = '<h2>Phone simulator</h2><p>A basic phone with no internet. Same help, any handset.</p>' +
    '<div class="tabs"><button data-m="ussd" class="' + (mode === 'ussd' ? 'on' : '') + '">USSD *889#</button><button data-m="sms" class="' + (mode === 'sms' ? 'on' : '') + '">SMS to 889</button></div>' +
    '<div class="scr" id="ps-scr">' + body + '</div>' +
    '<div class="row"><input id="ps-in" placeholder="' + (mode === 'ussd' ? 'Type *889# or a number' : 'Type a text') + '" autocomplete="off"><button class="go" id="ps-go">Send</button></div>';
  const s = $('#ps-scr', box); s.scrollTop = s.scrollHeight;
  $('#ps-in', box).focus();
}
function esc(s) { return String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])); }
function send() {
  const v = $('#ps-in', box).value; if (!v.trim()) return;
  if (mode === 'ussd') screen = ussd(v); else { thread.push(['me', v], ['net', sms(v)]); }
  draw();
}
function openSim() {
  if (!box) {
    box = document.createElement('aside'); box.id = 'phone-sim'; box.className = 'demo-panel';
    $('.stage').appendChild(box);
    box.addEventListener('click', e => { if (e.target.dataset.m) { mode = e.target.dataset.m; draw(); } if (e.target.id === 'ps-go') send(); });
    box.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'ps-in') send(); });
  }
  box.hidden = false; draw();
}
const actions = $('.demo-actions');
if (actions) { const b = document.createElement('button'); b.textContent = 'Open phone simulator'; b.onclick = openSim; actions.appendChild(b); }
if (location.hash === '#phone') openSim();
})();
