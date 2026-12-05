/* BLOOM: accessibility settings (inside Security settings).
   Text size, high contrast, and calm mode (no animations). Saved on the device. */
(function () {
'use strict';
const { mk, get, put } = window.bloomUI;
const $ = (s, r = document) => r.querySelector(s);
const st = document.createElement('style');
st.textContent = '.a11y-large .screen{zoom:1.12}.a11y-xl .screen{zoom:1.25}.a11y-contrast{--night-muted:#EADFF3;--muted:#463852;--line:#8E7AA1;--night-card:#4A2A6B}.a11y-contrast .card,.a11y-contrast .item{border-color:#F5ECF9 !important}.a11y-calm *{animation-duration:.01s !important;animation-delay:0s !important;transition:none !important}';
document.head.appendChild(st);

const read = () => Object.assign({ size: 'normal', contrast: false, calm: false }, get('bloom_a11y') || {});
function apply() {
  const a = read(), c = document.body.classList;
  c.toggle('a11y-large', a.size === 'large'); c.toggle('a11y-xl', a.size === 'xl');
  c.toggle('a11y-contrast', a.contrast); c.toggle('a11y-calm', a.calm);
}
function screen() {
  const a = read();
  const b = mk('a11y', 'Accessibility',
    '<label class="p-lab">Text size</label><div class="p-row" id="a-size">' +
    [['normal', 'Normal'], ['large', 'Large'], ['xl', 'Extra large']].map(s => '<button class="p-btn' + (a.size === s[0] ? '' : ' alt') + '" data-s="' + s[0] + '">' + s[1] + '</button>').join('') + '</div>' +
    '<label class="chk" style="margin-top:20px"><input type="checkbox" id="a-con"' + (a.contrast ? ' checked' : '') + '>High contrast (clearer text and borders)</label>' +
    '<label class="chk"><input type="checkbox" id="a-calm"' + (a.calm ? ' checked' : '') + '>Calm mode (no moving animations)</label>' +
    '<p class="note">Buttons and fields have labels for screen readers. The Evidence guide can read its steps aloud.</p>');
  b.onclick = e => { if (e.target.dataset.s) { const x = read(); x.size = e.target.dataset.s; put('bloom_a11y', x); apply(); screen(); } };
  $('#a-con', b).onchange = e => { const x = read(); x.contrast = e.target.checked; put('bloom_a11y', x); apply(); };
  $('#a-calm', b).onchange = e => { const x = read(); x.calm = e.target.checked; put('bloom_a11y', x); apply(); };
}
const form = $('#screen-settings .form');
if (form) { form.insertAdjacentHTML('beforeend', '<button class="p-btn alt" id="s-a11y">Accessibility</button>'); $('#s-a11y').onclick = screen; }
window.openPiece.a11y = screen;
apply();
})();
