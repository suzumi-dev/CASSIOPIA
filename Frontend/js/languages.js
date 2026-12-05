/* BLOOM: languages (English, Amharic, Afaan Oromoo, Tigrinya).
   How it works: DICTIONARY maps an English phrase to [Amharic, Afaan Oromoo, Tigrinya].
   When she picks a language, every matching phrase on screen is swapped, including screens opened later.
   Any phrase not listed stays in English, so a missing translation never breaks the app.
   TO ADD A TRANSLATION: add one line to DICTIONARY using the exact English text.
   ALL TRANSLATIONS BELOW ARE FIRST DRAFTS and must be reviewed by native speakers before real use.
   The guide screen (js/guide.js) has its own full wording in the same four languages. */
(function () {
'use strict';
const { get, put, modal } = window.bloomUI;
const $ = (s, r = document) => r.querySelector(s);
const phone = $('#phone');
const LANGS = [['en', 'English', 'EN'], ['am', 'አማርኛ', 'አማ'], ['om', 'Afaan Oromoo', 'OM'], ['ti', 'ትግርኛ', 'ትግ']];
const IDX = { am: 0, om: 1, ti: 2 };

const DICTIONARY = {
  'Language': ['ቋንቋ', 'Afaan', 'ቋንቋ'],
  'Choose your language': ['ቋንቋዎን ይምረጡ', 'Afaan kee filadhu', 'ቋንቋኹም ምረጹ'],
  'Back': ['ተመለስ', 'Duubatti', 'ተመለስ'],
  'Cancel': ['ሰርዝ', 'Haqi', 'ሰርዝ'],
  'Open': ['ክፈት', 'Bani', 'ክፈት'],
  'Delete': ['ሰርዝ', 'Haqi', 'ሰርዝ'],
  'Today': ['ዛሬ', `Har'a`, 'ሎሚ'],
  'Calendar': ['የቀን መቁጠሪያ', 'Kaleendaara', 'ካላንደር'],
  'Insights': ['ግንዛቤዎች', 'Hubannoo', 'ትንተና'],
  'Log period today': ['ዛሬ የወር አበባ ያስመዝግቡ', `Har'a ji'a keessan galmeessaa`, 'ሎሚ ወርሓዊ ኣደብ መዝግቡ'],
  'How are you feeling?': ['ዛሬ እንዴት ነዎት?', 'Akkam jirtu?', 'ከመይ ኣለኹም?'],
  'days until next period': ['ቀናት እስከ ቀጣዩ የወር አበባ', `Guyyoota hanga ji'a itti aanuu`, 'መዓልትታት ክሳብ ዝቕጽል ኣደብ'],
  'day until next period': ['ቀን እስከ ቀጣዩ የወር አበባ', `Guyyaa hanga ji'a itti aanuu`, 'መዓልቲ ክሳብ ዝቕጽል ኣደብ'],
  'Private journal': ['የግል ማስታወሻ', 'Galmee Dhuunfaa', 'ውልቃዊ መዝገብ'],
  'Enter your PIN to open your notes.': ['ማስታወሻዎን ለመክፈት ፒንዎን ያስገቡ።', 'Yaadannoo kee banuuf PIN kee galchi.', 'መዘኻኸሪኹም ንምክፋት PIN የእቱ።'],
  'Incorrect PIN. Try again.': ['ፒኑ ትክክል አይደለም። እንደገና ይሞክሩ።', `PIN sirrii miti. Irra deebi'ii yaali.`, 'PIN ጌጋ እዩ። ደጊምኩም ፈትኑ።'],
  'You’re safe here': ['እዚህ ደህና ነዎት', 'Asitti nageenya qabdu', 'ኣብዚ ውሑስ ኢኹም'],
  'Only you can see this space.': ['ይህንን ቦታ እርስዎ ብቻ ማየት ይችላሉ።', `Iddoo kana ati qofa ilaaluu dandeessa.`, 'ነዚ ቦታ ንስኹም ጥራይ ክትርእይዎ ትኽእሉ።'],
  'Exit now': ['አሁን ይውጡ', 'Amma bahi', 'ሕጂ ውጹ'],
  'Talk to the guide': ['መመሪያውን ያነጋግሩ', `Qajeelfama haasa'i`, 'ምስ መምርሒ ተዛረቡ'],
  'Ask about your options, in your language.': ['ስለ አማራጮችዎ በቋንቋዎ ይጠይቁ።', 'Filannoowwan kee afaan keetiin gaafadhu.', 'ብዛዕባ ኣማራጺታትኩም ብቋንቋኹም ሕተቱ።'],
  'My vault': ['የማስረጃ ማከማቻዬ', 'Kuusaa Ragaa Koo', 'መኽዘን መርትዖይ'],
  'Keep photos and notes safe and hidden.': ['ፎቶዎችንና ማስታወሻዎችን ደህንነታቸው ተጠብቆ ደብቀው ያስቀምጡ።', `Suuraa fi yaadannoo of eeggannoodhaan dhoksii kaa'i.`, 'ፎቶታትን መዘኻኸሪታትን ውሑስን ሕቡእን ጌርኩም ሓዙ።'],
  'My case': ['ጉዳዬ', 'Dhimma Koo', 'ጉዳየይ'],
  'Tell your story once. See where it stands.': ['ታሪክዎን አንድ ጊዜ ብቻ ይንገሩ። ሁኔታውን ይመልከቱ።', `Seenaa kee altokko qofa himi. Haala isaa ilaali.`, 'ዛንታኹም ሓንሳብ ጥራይ ንገሩ። ኩነታቱ ርኣዩ።'],
  'Find help nearby': ['በአቅራቢያ እርዳታ ያግኙ', 'Gargaarsa dhiyoo argadhu', 'ቀረባ ሓገዝ ርኸቡ'],
  'Clinics, legal aid, shelters, counselors.': ['ክሊኒኮች፣ የሕግ ድጋፍ፣ መጠለያዎች፣ አማካሪዎች።', 'Kilinikoota, gargaarsa seeraa, iddoo daangessaa, gorsitoota.', 'ክሊኒካት፣ ሕጋዊ ሓገዝ፣ መጽለሊ፣ ኣማኸርቲ።'],
  'Urgent care timer': ['የአስቸኳይ ሕክምና ሰዓት ቆጣሪ', `Sa'aatii Yaalii Ariifachiisaa`, 'ናይ ህጹጽ ሕክምና ቆጸራ ሰዓት'],
  'Hours left for emergency medicine.': ['ለድንገተኛ መድኃኒት የቀሩ ሰዓቶች።', `Sa'aatiin qoricha ariifachiisaa hafe.`, 'ንህጹጽ መድሃኒት ዝተረፉ ሰዓታት።'],
  'How we contact you': ['እንዴት እንደምናገኝዎ', 'Akkamitti isin qunnamna', 'ከመይ ጌርና ንረኽበኩም'],
  'Choose when and how advisers reach you.': ['አማካሪዎች መቼና እንዴት እንደሚያገኙዎ ይምረጡ።', `Gorsitoonni yoom fi akkamitti isin qunnamuu akka danda'an filadhaa.`, 'ኣማኸርቲ መዓስን ከመይን ከም ዝረኽቡኹም ምረጹ።'],
  'Evidence guide': ['የማስረጃ መመሪያ', 'Qajeelfama Ragaa', 'መምርሒ መርትዖ'],
  'What to keep and what to avoid, step by step.': ['ምን መያዝና ምን ማስወገድ እንዳለብዎ ደረጃ በደረጃ።', 'Maal eegdu fi maal of irraa fageessitu, tarkaanfii tarkaanfiidhaan.', 'ክትሕዝዎ ዝግባእን ክትርሕቕዎ ዝግባእን ብደረጃ።'],
  'Emergency': ['የአደጋ ጊዜ', 'Balaa Ariifachiisaa', 'ህጹጽ'],
  'Hold to send your location to people you trust.': ['ያሉበትን ቦታ ለሚያምኗቸው ሰዎች ለመላክ ይያዙ።', 'Iddoo kee namoota amantu ergachuuf qabi.', 'ዘለኹምዎ ቦታ ንዘተኣማምንዎም ሰባት ንምልኣኽ ሓዙ።'],
  'Security settings': ['የደህንነት ቅንብሮች', 'Qindaa’ina Nageenyaa', 'ናይ ውሕስነት ቅጥዕታት'],
  'Press Esc twice to leave fast.': ['በፍጥነት ለመውጣት Esc ሁለቴ ይጫኑ።', 'Ariitiidhaan bahuuf Esc altokko lama tuqi.', 'ብፍጥነት ንምውጻእ Esc ክልተ ግዜ ጠውቑ።'],
  'Hold for 3 seconds': ['ለ3 ሰከንድ ይያዙ', 'Sekondii 3f qabi', 'ን3 ሰከንድ ሓዙ'],
  'Call police 991': ['ፖሊስ 991 ይደውሉ', 'Poolisii 991 waami', 'ፖሊስ 991 ደውሉ'],
  'Ambulance 907': ['አምቡላንስ 907', 'Ambulaansii 907', 'ኣምቡላንስ 907'],
  'Also alert the nearest police station': ['ቅርብ የሆነውን ፖሊስ ጣቢያ ያሳውቁ', 'Buufata poolisii dhiyoo illee beeksisi', 'እቲ ቀረባ ጣብያ ፖሊስ እውን ኣፍልጡ'],
  'Sound loud alarm': ['ጮክ ያለ ማንቂያ ያሰሙ', 'Sagaleen guddaa dhageesisi', 'ዓቢ ኣላርም ኣስምዑ'],
  'Save note': ['ማስታወሻ አስቀምጥ', `Yaadannoo olkaa'i`, 'መዘኻኸሪ ኣቐምጥ'],
  'Add photo': ['ፎቶ ጨምር', 'Suuraa dabali', 'ፎቶ ወስኽ'],
  'Proof sheet': ['የማስረጃ ወረቀት', 'Waraqaa Ragaa', 'ወረቐት መርትዖ'],
  'Back up': ['ምትኬ ያስቀምጡ', 'Kuusaa dabalataa', 'ምትክ ኣቐምጡ'],
  'Restore': ['መልስ', 'Deebisi', 'ምለስ'],
  'Create my case': ['ጉዳዬን ፍጠር', 'Dhimma koo uumi', 'ጉዳየይ ፍጠር'],
  'Remove my case': ['ጉዳዬን አስወግድ', 'Dhimma koo haqi', 'ጉዳየይ ኣልግስ'],
  'Where it stands': ['አሁን ያለበት ሁኔታ', 'Haala amma irra jiru', 'ሕጂ ዘለዎ ኩነታት'],
  'Report received': ['ሪፖርቱ ደርሷል', 'Gabaasni ga’eera', 'ጸብጻብ ተቐቢሉ'],
  'Adviser assigned': ['አማካሪ ተመድቧል', 'Gorsaan ramadameera', 'ኣማኻሪ ተመዲቡ'],
  'Service booked': ['አገልግሎት ተይዟል', 'Tajaajilli qabameera', 'ኣገልግሎት ተታሒዙ'],
  'How Bloom protects you': ['Bloom እንዴት እንደሚጠብቅዎ', 'Bloom akkamitti isin eega', 'Bloom ከመይ ጌሩ የሕልወኩም'],
  'Erase everything now': ['ሁሉንም አሁን ደምስስ', 'Hundumaa amma haqi', 'ኩሉ ሕጂ ደምስስ'],
  'Accessibility': ['ተደራሽነት', 'Argamummaa', 'ተበጻሕነት'],
  'Save PINs': ['ፒኖችን አስቀምጥ', `PIN olkaa'i`, 'PINታት ኣቐምጥ'],
  /* tracker */
  'Cycle tracker': ['የወር አበባ መከታተያ', 'Hordoffii maraatuu', 'መከታተሊ ወርሓዊ ዑደት'],
  'Log a period to start': ['ለመጀመር የወር አበባ ያስመዝግቡ', `Jalqabuuf ji'a galmeessi`, 'ንምጅማር ኣደብ መዝግብ'],
  'Predictions appear after your first log.': ['ትንበያዎች ከመጀመሪያው ምዝገባ በኋላ ይታያሉ።', 'Tilmaamni erga galmee jalqabaa booda mul’ata.', 'ትንበያታት ድሕሪ ቀዳማይ መዝገብ ይረኣዩ።'],
  'Your period is expected': ['የወር አበባዎ ዛሬ ይጠበቃል', `Ji'i keessan eegama`, 'ኣደብኩም ይጽበ'],
  'day late': ['ቀን ዘግይቷል', 'Guyyaa turtii', 'መዓልቲ ዘጊዩ'],
  'days late': ['ቀናት ዘግይቷል', 'Guyyoota turtii', 'መዓልታት ዘጊዩ'],
  'Remove today’s log': ['የዛሬን ምዝገባ አስወግድ', `Galmee har'aa haqi`, 'ናይ ሎሚ መዝገብ ኣልግስ'],
  'You can only log days up to today.': ['እስከ ዛሬ ድረስ ያሉ ቀናትን ብቻ ማስመዝገብ ይችላሉ።', `Guyyoota hanga har'aatti qofa galmeessuu dandeessa.`, 'ክሳብ ሎሚ ዘለዉ መዓልታት ጥራይ ክትመዝግቡ ትኽእሉ።'],
  'Tap a day to add or remove it from your period log.': ['ቀንን ለመጨመር ወይም ለማስወገድ ይንኩት።', `Guyyaa galmee ji'aa keessaa dabaluuf ykn haquuf tuqi.`, 'መዓልቲ ንምውሳኽ ወይ ንምእላይ ጠውቁዋ።'],
  'Period': ['የወር አበባ', `Ji'a`, 'ኣደብ'],
  'Expected': ['የሚጠበቅ', 'Eegamu', 'ዝጽበ'],
  'Mon': ['ሰኞ', 'Wiix', 'ሰኑ'], 'Tue': ['ማክሰ', 'Kibx', 'ሰሉ'], 'Wed': ['ረቡዕ', 'Roob', 'ረቡ'], 'Thu': ['ሐሙስ', 'Kam', 'ሓሙ'],
  'Fri': ['ዓርብ', 'Jim', 'ዓር'], 'Sat': ['ቅዳሜ', 'San', 'ቀዳ'], 'Sun': ['እሑድ', 'Dil', 'ሰን'],
  'days, average cycle': ['ቀናት፣ አማካይ ዑደት', 'guyyoota, giddugaleessa marsaa', 'መዓልታት፣ ማእከላይ ዑደት'],
  'days, average period': ['ቀናት፣ አማካይ የወር አበባ ጊዜ', `guyyoota, giddugaleessa yeroo ji'aa`, 'መዓልታት፣ ማእከላይ ግዜ ኣደብ'],
  'last period started': ['የመጨረሻው የወር አበባ የጀመረበት', `ji'i dhumaa kan jalqabe`, 'ዳሕረዋይ ኣደብ ዝጀመረሉ'],
  'periods logged': ['የተመዘገቡ የወር አበባዎች', `ji'oota galmaa'an`, 'ዝተመዝገቡ ኣደባት'],
  'Recent cycle lengths': ['የቅርብ ጊዜ የዑደት ርዝመት', 'Dheerina marsaa dhiyoo', 'ናይ ቀረባ ዑደት ንውሓት'],
  'Log at least two periods to see your cycle history.': ['የዑደት ታሪክዎን ለማየት ቢያንስ ሁለት የወር አበባዎችን ያስመዝግቡ።', `Seenaa marsaa kee ilaaluuf ji'a lama xiqqaate galmeessi.`, 'ታሪኽ ዑደትኩም ንምርኣይ እንተ ወሓደ ክልተ ኣደባት መዝግቡ።'],
  'Cramps': ['የሆድ ቁርጠት', 'Dhukkubbii garaa', 'ቁርጠት ከብዲ'],
  'Headache': ['ራስ ምታት', 'Mataa dhukkubbii', 'ቁርጠት ርእሲ'],
  'Tired': ['ድካም', 'Dadhabbii', 'ድኻም'],
  'Bloating': ['የሆድ መነፋት', 'Garaa bokkoksuu', 'ምምፍሳስ'],
  'Mood swings': ['የስሜት መለዋወጥ', 'Miira jijjiiramuu', 'ለውጢ ስምዒት'],
  'Feeling fine': ['ደህና ነኝ', 'Gaarii natti dhagahama', 'ጽቡቕ እየ'],
  'Drinking enough water can ease bloating and headaches.': ['በቂ ውሃ መጠጣት የሆድ መነፋትንና ራስ ምታትን ሊያቃልል ይችላል።', `Bishaan gahaa dhuguun garaa bokkoksuu fi mataa dhukkubbii salphisuu danda'a.`, 'ብቑዕ ማይ ምስታይ ምምፍሳስን ቁርጠት ርእስን የቕልል።'],
  'Gentle stretching or a short walk often helps with cramps.': ['ቀስ ያለ የሰውነት ማንጠልጠልና አጭር የእግር ጉዞ የሆድ ቁርጠትን ብዙ ጊዜ ያቃልላል።', `Qaama harkisuu laafaa ykn deemsa gabaabaan dhukkubbii garaa yeroo baay'ee salphisa.`, 'ፍኹስ ዝበለ ምጥጣፍ ኣካል ወይ ሓጺር ጉዕዞ እግሪ ቁርጠት ከብዲ ብዙሓት ግዜ የቕልል።'],
  'Tracking for a few months makes predictions more accurate.': ['ለጥቂት ወራት መከታተል ትንበያዎችን የበለጠ ትክክለኛ ያደርጋል።', `Ji'a muraasaaf hordofuun tilmaamni sirrii akka ta'u taasisa.`, 'ንቑሩብ ኣዋርሕ ምክትታል ትንበያታት ዝያዳ ልዑል ይገብር።'],
  'Iron-rich foods like lentils and leafy greens can help you feel less tired.': ['እንደ ምስር እና ጎመን ያሉ በብረት የበለጸጉ ምግቦች ድካምን ለመቀነስ ሊረዱ ይችላሉ።', `Nyaata sibiilaan badhaadhe akka misira fi kookii baala magariisaa dadhabbii hir'isuuf gargaaru.`, 'ከም ምስርን ጎመንን ዝኣመሰሉ ብብረት ሃብታም መግቢታት ድኻም ከቕልሉ ይኽእሉ።']
};


// Phrases with a changing part (dates, numbers): [regular expression, one function per language]
const PATTERNS = [
  [/^Expected (.+)\. Cycle day (\d+)\.$/, {
    am: m => `የሚጠበቀው ${m[1]}። የዑደት ቀን ${m[2]}።`,
    om: m => `Eegamu ${m[1]}. Guyyaa marsaa ${m[2]}.`,
    ti: m => `ዝጽበ ${m[1]}። መዓልቲ ዑደት ${m[2]}።` }]
];

let lang = get('bloom_lang') || 'en';
const rec = new WeakMap();   // text node -> { en: original, tr: translated }

function trNode(n) {
  const r = rec.get(n);
  if (r && n.nodeValue === r.tr) return;
  if (r) rec.delete(n);
  if (lang === 'en') return;
  const o = n.nodeValue, k = o.trim(), e = DICTIONARY[k];
  let tr = null;
  if (e) tr = o.replace(k, e[IDX[lang]]);
  else for (const p of PATTERNS) { const m = k.match(p[0]); if (m) { tr = o.replace(k, p[1][lang](m)); break; } }
  if (!tr) return;
  rec.set(n, { en: o, tr }); n.nodeValue = tr;
}
function walk(root, restore) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = w.nextNode())) {
    if (restore) { const r = rec.get(n); if (r && n.nodeValue === r.tr) { n.nodeValue = r.en; rec.delete(n); } }
    trNode(n);
  }
}
new MutationObserver(muts => {
  muts.forEach(m => {
    if (m.type === 'characterData') trNode(m.target);
    m.addedNodes.forEach(n => { if (n.nodeType === 3) trNode(n); else if (n.nodeType === 1) walk(n, false); });
  });
}).observe(phone, { subtree: true, childList: true, characterData: true });

const st = document.createElement('style');
st.textContent = 'body.lang-am,body.lang-ti{font-family:var(--sans),"Noto Sans Ethiopic","Nyala","Ebrima",sans-serif}.lang-pill{margin-left:auto;padding:7px 12px;border-radius:999px;background:var(--blush);color:var(--berry);font-weight:700;font-size:13px}';
document.head.appendChild(st);

function setLang(code) {
  lang = code; put('bloom_lang', code);
  document.documentElement.lang = code;
  document.body.classList.toggle('lang-am', code === 'am'); document.body.classList.toggle('lang-ti', code === 'ti');
  walk(phone, true);
  const pill = $('#lang-btn'); if (pill) pill.textContent = LANGS.find(l => l[0] === code)[2];
  window.dispatchEvent(new Event('bloom-lang'));
}
function openPicker() {
  const m = modal('<b>Choose your language</b><div class="p-row" style="flex-direction:column;margin-top:14px">' +
    LANGS.map(l => '<button class="p-btn' + (lang === l[0] ? '' : ' alt') + '" data-l="' + l[0] + '" style="font-size:17px">' + l[1] + '</button>').join('') + '</div>');
  walk(m, false);
  m.onclick = e => { const c = e.target.dataset && e.target.dataset.l; if (c) { setLang(c); m.remove(); } else if (e.target === m) m.remove(); };
}

const head = $('.t-head');
if (head) { const b = document.createElement('button'); b.id = 'lang-btn'; b.className = 'lang-pill'; b.setAttribute('aria-label', 'Language'); b.textContent = LANGS.find(l => l[0] === lang)[2]; b.onclick = openPicker; head.appendChild(b); }
const foot = $('#screen-safe .s-foot');
if (foot) { const b = document.createElement('button'); b.className = 'linkbtn'; b.textContent = 'Language'; b.onclick = openPicker; foot.insertBefore(b, foot.lastElementChild); }

window.bloomLang = { get: () => lang, set: setLang, open: openPicker };
if (lang !== 'en') setLang(lang);
})();
