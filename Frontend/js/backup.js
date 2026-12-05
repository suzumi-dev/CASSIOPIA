/* BLOOM: encrypted cloud backup and restore of the vault.
   - The vault items are already locked with her PIN. Only that locked text is uploaded.
   - She gets a recovery code (shown once). The server only sees a fingerprint of it.
   - Restore on a new phone: recovery code + the PIN she used when she saved.
   - If the server is off, a demo cloud inside this browser is used and clearly labeled.
   Backend contract: POST /vault/backup {vault_id, items}   GET /vault/backup with header X-Vault-Id */
(function () {
'use strict';
const { get, put, modal, unseal } = window.bloomUI;
const $ = (s, r = document) => r.querySelector(s);
const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const rnd = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), x => A[x % A.length]).join('');
const clean = c => c.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
async function idOf(code) {   // the secret vault_id the server expects (64 hex characters), made from her recovery code
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('bloom-backup:' + clean(code)));
  return Array.from(new Uint8Array(d), b => b.toString(16).padStart(2, '0')).join('');
}
const base = () => (window.BLOOM_API || '').replace(/\/$/, '');
async function call(path, opts) {
  if (!base()) throw new Error('no server');
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 6000);
  try {
    const r = await fetch(base() + path, Object.assign({ signal: ctl.signal }, opts));
    if (!r.ok) throw new Error('http ' + r.status);
    return r.json();
  } finally { clearTimeout(t); }
}
// Our vault item <-> the backend's VaultBackupItem
const toServer = i => ({ client_id: i.id, kind: i.kind, name: i.name, content_hash: i.hash, client_ts: i.ts, salt: i.salt, iv: i.iv, ct: i.ct });
const fromServer = i => ({ id: i.client_id, kind: i.kind, name: i.name, hash: i.content_hash, ts: i.client_ts, salt: i.salt, iv: i.iv, ct: i.ct });
const demoKey = id => 'democloud_vault_' + id;     // kept even after "Erase everything", like a real server would
async function upload(id, items) {
  try {
    await call('/vault/backup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ vault_id: id, items: items.map(toServer) }) });
    return 'server';
  } catch (e) { localStorage.setItem(demoKey(id), JSON.stringify(items)); return 'demo'; }
}
async function download(id) {
  try { const rows = await call('/vault/backup', { headers: { 'X-Vault-Id': id } }); return { items: rows.map(fromServer), via: 'server' }; }
  catch (e) { const raw = localStorage.getItem(demoKey(id)); if (raw) return { items: JSON.parse(raw), via: 'demo' }; throw e; }
}
const where = via => via === 'server' ? 'the server' : 'the demo cloud (no server connected)';

async function backup() {
  const items = get('bloom_vault') || [];
  if (!items.length) return toast('Your vault is empty. Save something first.');
  let meta = get('bloom_backup'), code = null;
  if (!meta || meta.id.length !== 64) { code = rnd(4) + '-' + rnd(4) + '-' + rnd(4); meta = { id: await idOf(code) }; }
  const via = await upload(meta.id, items);
  put('bloom_backup', { id: meta.id, ts: Date.now(), via });
  if (code) {
    const m = modal('<b>Your recovery code</b><p style="font-size:26px;letter-spacing:.08em;margin:14px 0;font-weight:700">' + code + '</p>' +
      '<p class="note">Write it down somewhere safe. It is shown only once. If you lose your phone, this code and your PIN bring your evidence back. Nobody can restore it without them, not even us.</p>' +
      '<p class="note">Saved to ' + where(via) + '.</p><div class="p-row"><button class="p-btn" id="b-ok">I wrote it down</button></div>');
    $('#b-ok', m).onclick = () => m.remove();
  } else toast('Backup updated on ' + where(via) + '.');
}

function restore() {
  const m = modal('<b>Restore from backup</b><label class="p-lab">Recovery code</label><input class="p-in" id="r-code" placeholder="XXXX-XXXX-XXXX" autocomplete="off">' +
    '<label class="p-lab">The PIN you used when you saved</label><input class="p-in" id="r-pin" inputmode="numeric" maxlength="4" type="password" placeholder="PIN">' +
    '<div class="p-row"><button class="p-btn" id="r-go">Restore</button><button class="p-btn alt" id="r-no">Cancel</button></div>');
  $('#r-no', m).onclick = () => m.remove();
  $('#r-go', m).onclick = async () => {
    const code = $('#r-code', m).value, pin = $('#r-pin', m).value;
    if (clean(code).length < 12 || !/^\d{4}$/.test(pin)) return toast('Enter the full code and your 4-digit PIN.');
    let res;
    try { res = await download(await idOf(code)); } catch (e) { return toast('No backup found for that code, or the server is off.'); }
    const items = res.items;
    if (!items.length) return toast('That backup is empty.');
    const old = window.bloomPin; window.bloomPin = pin;
    try { await unseal(items[0]); } catch (e) { window.bloomPin = old; return toast('That PIN does not match this backup.'); }
    const have = get('bloom_vault') || [];
    put('bloom_vault', items.concat(have.filter(h => !items.some(i => i.id === h.id))));
    const pins = await loadPins();                       // the vault opens only with the PIN it was saved under
    store.set(PIN_KEY, { real: await makeEntry(pin), duress: pins.duress });
    put('bloom_backup', { id: await idOf(code), ts: Date.now(), via: res.via });
    m.remove(); toast('Restored ' + items.length + ' item(s) from ' + where(res.via) + '.');
    window.openPiece.vault();
  };
}
window.bloomBackup = { backup, restore };
})();
