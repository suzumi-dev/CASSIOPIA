/* BLOOM: "Talk to the guide".
   Asks the AI server (POST BLOOM_API/chat). If the server is off, slow, or answers badly,
   the guide answers from the built-in replies below, in the same screen, so it never fails on stage.
   The AI notice is always shown. Built-in replies are plain, safe guidance, not medical or legal advice.
   All wording needs review by native speakers and by a health and legal professional. */
(function () {
'use strict';
const { mk, esc } = window.bloomUI;
const $ = (s, r = document) => r.querySelector(s);
const LANGS = [['en', 'English'], ['am', 'አማርኛ'], ['om', 'Afaan Oromoo'], ['ti', 'ትግርኛ']];
const TOPICS = ['safe', 'options', 'evidence', 'medical', 'legal', 'plan', 'human'];

const UI = {
  en: { title: 'Talk to the guide', notice: 'A kind guide that explains your options. It is an AI, not a doctor or lawyer. What you write here is not saved.', hello: 'Hello. I can explain your options in plain words. What would you like to know?', ph: 'Type your question', send: 'Send', offline: 'Offline answer', kase: 'Open My case', topics: ['Am I safe now?', 'My options', 'Keeping evidence', 'Medical care', 'My rights', 'Safety plan', 'Talk to a person'] },
  am: { title: 'መመሪያውን ያነጋግሩ', notice: 'ስለ አማራጮችዎ የሚያስረዳ ርኅሩኅ መመሪያ። እሱ AI ነው፣ ሐኪም ወይም የሕግ ባለሙያ አይደለም። እዚህ የሚጽፉት አይቀመጥም።', hello: 'ሰላም። አማራጮችዎን በቀላል ቃላት ማስረዳት እችላለሁ። ምን ማወቅ ይፈልጋሉ?', ph: 'ጥያቄዎን ይጻፉ', send: 'ላክ', offline: 'ከመስመር ውጭ መልስ', kase: 'ጉዳዬን ክፈት', topics: ['አሁን ደህና ነኝ?', 'አማራጮቼ', 'ማስረጃ መያዝ', 'ሕክምና', 'መብቶቼ', 'የደህንነት እቅድ', 'ከሰው ጋር ማውራት'] },
  om: { title: `Qajeelfama haasa'i`, notice: `Qajeelfama gaarii filannoowwan kee ibsu. AI dha, doktora ykn abukaatoo miti. Wanti as barreessitu hin kuufamu.`, hello: `Akkam. Filannoowwan kee jechoota salphaan ibsuu nan danda'a. Maal beekuu barbaaddaa?`, ph: 'Gaaffii kee barreessi', send: 'Ergi', offline: 'Deebii interneetii malee', kase: 'Dhimma Koo bani', topics: ['Amma nageenya qabaa?', 'Filannoowwan koo', 'Ragaa eegsisuu', 'Tajaajila fayyaa', 'Mirga koo', 'Karoora nageenyaa', `Nama waliin haasa'uu`] },
  ti: { title: 'ምስ መምርሒ ተዛረቡ', notice: 'ኣማራጺታትኩም ዝገልጽ ሕያዋይ መምርሒ። AI እዩ፡ ሓኪም ወይ ሕጋዊ ኣማኻሪ ኣይኮነን። ኣብዚ ዝጽሕፍዎ ኣይሕዛን እዩ።', hello: 'ሰላም። ኣማራጺታትኩም ብቀሊል ቃላት ክገልጸልኩም እኽእል። እንታይ ክትፈልጡ ትደልዩ?', ph: 'ሕቶኹም ጽሓፉ', send: 'ስደድ', offline: 'ብዘይ መስመር መልሲ', kase: 'ጉዳየይ ክፈት', topics: ['ሕጂ ውሑስ ድየ?', 'ኣማራጺታተይ', 'መርትዖ ምሕላው', 'ሕክምናዊ ሓገዝ', 'መሰላተይ', 'መደብ ውሕስነት', 'ምስ ሰብ ምዝርራብ'] }
};

const A = {
  en: {
    safe: `If you are in danger right now, use the Emergency button or go to a person or place you trust. You do not have to decide anything else today.`,
    options: `You can do one or more of these, in any order: get medical care, speak to a counselor, ask a legal adviser about your rights, or find a safe place to stay. You choose what happens and who knows.`,
    evidence: `Keep what you can. If you plan a medical exam, try not to wash or change clothes. Keep messages and photos. Save them in My vault, where they are locked with your PIN and hidden.`,
    medical: `Please open the Urgent care timer in the app for time-sensitive information. A health worker can explain your options. You can still seek care even if time has passed.`,
    legal: `You have the right to be treated with dignity, to report or not report, to have your case kept private, and to ask for protection. A legal adviser can explain your options. Tell your story once in My case and choose who sees it.`,
    plan: `A basic safety plan: 1) choose a safe place and a person you trust, 2) keep important papers and a little money where you can reach them, 3) agree a code word with someone you trust, 4) know your fastest way out. Keep your phone charged.`,
    human: `I am an automated guide and cannot replace a person. Open My case to ask an adviser to contact you in the way you chose.`,
    fb: `I can help with: your safety now, your options, keeping evidence, medical care, your rights, a safety plan, or talking to a person. Choose one below.`
  },
  am: {
    safe: `አሁን አደጋ ላይ ከሆኑ የአደጋ ጊዜ ቁልፉን ይጠቀሙ ወይም ወደሚተማመኑበት ሰው ወይም ቦታ ይሂዱ። ዛሬ ሌላ ምንም ውሳኔ መወሰን አይጠበቅብዎትም።`,
    options: `ከእነዚህ አንድ ወይም ከዚያ በላይ በፈለጉት ቅደም ተከተል ማድረግ ይችላሉ፦ የሕክምና እርዳታ ማግኘት፣ ከአማካሪ ጋር መነጋገር፣ ስለ መብትዎ የሕግ አማካሪ መጠየቅ፣ ደህንነቱ የተጠበቀ ማረፊያ ማግኘት። ምን እንደሚሆንና ማን እንደሚያውቅ እርስዎ ይወስናሉ።`,
    evidence: `የሚችሉትን ይያዙ፦ የሕክምና ምርመራ ለማድረግ ካሰቡ አይታጠቡ፣ ልብስ አይቀይሩ፤ መልዕክቶችንና ፎቶዎችን ያስቀምጡ። በ«ማስረጃ ማከማቻዬ» ውስጥ በፒንዎ ተቆልፈው ተደብቀው ይቀመጣሉ።`,
    medical: `ለጊዜ የሚመለከት መረጃ እባክዎ በመተግበሪያው ውስጥ ያለውን «የአስቸኳይ ሕክምና ሰዓት ቆጣሪ» ይክፈቱ። የጤና ባለሙያ አማራጮችዎን ሊያስረዳዎት ይችላል።`,
    legal: `በክብር የመስተናገድ፣ ጉዳዩን የማሳወቅ ወይም ያለማሳወቅ፣ ጉዳይዎ በሚስጥር የመያዝና ጥበቃ የመጠየቅ መብት አለዎት። የሕግ አማካሪ አማራጮችዎን ሊያስረዳዎት ይችላል። በ«ጉዳዬ» ውስጥ ታሪክዎን አንድ ጊዜ ብቻ ይንገሩ፤ ማን እንደሚያየውም ይምረጡ።`,
    plan: `መሠረታዊ የደህንነት እቅድ፦ 1) ደህንነቱ የተጠበቀ ቦታና የሚያምኑት ሰው ይምረጡ፣ 2) ጠቃሚ ሰነዶችንና ጥቂት ገንዘብ በቀላሉ በሚደርሱበት ቦታ ያስቀምጡ፣ 3) ከሚያምኑት ሰው ጋር የሚስጥር ቃል ይስማሙ፣ 4) ፈጣኑን የመውጫ መንገድ ይወቁ። ስልክዎን ቻርጅ ያድርጉ።`,
    human: `እኔ አውቶማቲክ መመሪያ ነኝ፤ ሰውን መተካት አልችልም። አማካሪ በመረጡት መንገድ እንዲያነጋግርዎ «ጉዳዬ»ን ይክፈቱ።`,
    fb: `በእነዚህ ልረዳዎት እችላለሁ፦ አሁን ያለዎት ደህንነት፣ አማራጮችዎ፣ ማስረጃ መያዝ፣ የሕክምና እርዳታ፣ መብቶችዎ፣ የደህንነት እቅድ ወይም ከሰው ጋር መነጋገር። ከታች ይምረጡ።`
  },
  om: {
    safe: `Yoo amma balaa keessa jirtan, qabduu Balaa Ariifachiisaa (Emergency) fayyadamaa ykn gara nama amantan yookiin iddoo amantan deemaa. Har'a murtoo biraa murteessuun isin hin barbaachisu.`,
    options: `Kanneen armaan gadii tokko ykn isaa ol, tartiiba feetan hordofuun gochuu dandeessu: tajaajila fayyaa argachuu, gorsaa waliin haasa'uu, mirga keessan ilaalchisee gorsaa seeraa gaafachuu, iddoo nageenyi keessatti eegamu argachuu. Maaltu akka ta'u fi eenyutu akka beeku isin murteessitu.`,
    evidence: `Kan dandeessan eegaa: qorannoo fayyaa yoo yaaddan hin dhiqatinaa uffata hin jijjiirinaa; ergaawwanii fi suuraawwan olkaa'aa. 'Kuusaa Ragaa Koo' keessatti PIN keessaniin cufamanii dhokataa turu.`,
    medical: `Odeeffannoo yeroo murteessaa ta'eef, 'Sa'aatii Yaalii Ariifachiisaa' appii keessa jiru bani. Ogeessi fayyaa filannoowwan kee siif ibsuu danda'a. Yeroon yoo darbe illee tajaajila fayyaa barbaaduu dandeessa.`,
    legal: `Kabajaan simatamuu, gabaasuu ykn dhiisuu, dhimmi keessan icciitiin eegamuu fi eegumsa gaafachuu mirga qabdu. Gorsaan seeraa filannoowwan keessan isinitti ibsuu danda'a. 'Dhimma Koo' keessatti seenaa keessan altokko qofa himaa; eenyutu akka argu filadhaa.`,
    plan: `Karoora nageenyaa bu'uuraa: 1) iddoo nageenyi keessatti eegamu fi nama amantan filadhaa, 2) waraqaawwan barbaachisoo fi maallaqa muraasa iddoo salphaatti argattan kaa'aa, 3) nama amantan waliin dubbii icciitii walii galaa, 4) karaa ariifachiisaa bahu beekaa. Bilbila keessan chaarjii godhaa.`,
    human: `Ani qajeelfama ofumaan hojjatuudha; nama bakka bu'uu hin danda'u. Gorsaan karaa filattan isin qunnamu 'Dhimma Koo' bani.`,
    fb: `Kanneen irratti isin gargaaruu nan danda'a: nageenya amma, filannoowwan keessan, ragaa eegsisuu, tajaajila fayyaa, mirga keessan, karoora nageenyaa ykn nama waliin haasa'uu. Armaan gadii filadhaa.`
  },
  ti: {
    safe: `ሕጂ ኣብ ሓደጋ እንተሎኹም፡ እቲ ናይ ህጹጽ ሓገዝ መጠወቒ ተጠቐሙ ወይ ናብ እትውከልዎ ሰብ ወይ ቦታ ኪዱ። ሎሚ ካልእ ውሳነ ክትወስኑ ኣየድልየኩምን።`,
    options: `ካብዞም ዝስዕቡ ሓደ ወይ ልዕሊኡ ብዝደለኹምዎ ተኸተልታ ክትገብሩ ትኽእሉ ኢኹም፦ ሕክምናዊ ሓገዝ ምርካብ፣ ምስ ኣማኻሪ ምዝርራብ፣ ብዛዕባ መሰልኩም ሕጋዊ ኣማኻሪ ምሕታት፣ ውሑስ መጽለሊ ምርካብ። እንታይ ከም ዝኸውንን መን ከም ዝፈልጥን ንስኹም ትውስኑ።`,
    evidence: `ክትሕዝዎ ዝከኣል ሓዙ፦ ሕክምናዊ ምርመራ ክትገብሩ እንተሓሲብኩም ኣይትሕጸቡ፣ ክዳን ኣይትቕይሩ፤ መልእኽትታትን ፎቶታትን ኣይትሰርዙ። ኣብ «መኽዘን መርትዖይ» ብPIN ተዓጽዮም ሕቡኣት ኮይኖም ይሕዙ።`,
    medical: `ንግዜ ዝምልከት ሓበሬታ፡ በጃኹም ኣብቲ መተግበሪ ዘሎ «ናይ ህጹጽ ሕክምና ቆጸራ ሰዓት» ክፈቱ። ሓደ ክኢላ ጥዕና ኣማራጺታትኩም ክገልጸልኩም ይኽእል።`,
    legal: `ብኽብሪ ናይ ምርኣይ፣ ጉዳይ ናይ ምምልካት ወይ ዘይምምልካት፣ ጉዳይኩም ብሕቡእ ናይ ምሕዛእን ሓለዋ ናይ ምሕታትን መሰል ኣለኩም። ሕጋዊ ኣማኻሪ ኣማራጺታትኩም ክገልጸልኩም ይኽእል። ኣብ «ጉዳየይ» ዛንታኹም ሓንሳብ ጥራይ ንገሩ፤ መን ከም ዝርእዮ እውን ምረጹ።`,
    plan: `መሰረታዊ መደብ ውሕስነት፦ 1) ውሑስ ቦታን እትውከልዎ ሰብን ምረጹ፣ 2) ኣገዳሲ ሰነዳትን ቁሩብ ገንዘብን ብቀሊሉ ኣብ ዝበጽሑዎ ቦታ ኣቐምጡ፣ 3) ምስ እትውከልዎ ሰብ ሚስጢራዊ ቃል ተሰማምዑ፣ 4) እቲ ዝቐልጠፈ መውጽኢ መንገዲ ፍለጡ። ተሌፎንኩም ቻርጅ ግበሩ።`,
    human: `ኣነ ኣውቶማቲካዊ መምርሒ እየ፤ ሰብ ክትክእ ኣይክእልን። ኣማኻሪ ብዝመረጽኩሞ መንገዲ ክረኽበኩም «ጉዳየይ» ክፈቱ።`,
    fb: `ኣብዞም ክሕግዘኩም እኽእል፦ ሕጂ ዘለኩም ውሕስነት፣ ኣማራጺታትኩም፣ መርትዖ ምሕላው፣ ሕክምናዊ ሓገዝ፣ መሰላትኩም፣ መደብ ውሕስነት፣ ወይ ምስ ሰብ ምዝርራብ። ንታሕቲ ምረጹ።`
  }
};
const K = {
  safe: ['safe', 'danger', 'afraid', 'scared', 'unsafe', 'ደህንነት', 'አደጋ', 'ሓደጋ', 'ውሕስነት', 'nageenya', 'balaa', 'sodaa'],
  options: ['option', 'what can i do', 'choice', 'አማራጭ', 'ኣማራጺ', 'filannoo'],
  evidence: ['evidence', 'proof', 'photo', 'screenshot', 'ማስረጃ', 'መርትዖ', 'ragaa'],
  medical: ['medical', 'clinic', 'hospital', 'hiv', 'pregnan', 'injur', 'doctor', 'ሕክምና', 'ሆስፒታል', 'ክሊኒክ', 'fayyaa', 'kilinika'],
  legal: ['legal', 'right', 'law', 'police', 'court', 'lawyer', 'መብት', 'ሕግ', 'መሰል', 'mirga', 'seera'],
  plan: ['plan', 'escape', 'leave', 'shelter', 'እቅድ', 'መደብ', 'karoora'],
  human: ['person', 'human', 'counselor', 'adviser', 'talk to', 'ሰው', 'ሰብ', 'nama']
};
const CRISIS = /kill myself|suicide|want to die|hurt me|beat me|raped|rape|attack/i;
const NUMS = '\n991 (police) · 907 (ambulance)';

function topicOf(msg) {
  const m = msg.toLowerCase();
  if (CRISIS.test(m)) return 'safe';
  return TOPICS.find(t => K[t].some(w => m.includes(w))) || null;
}
const lang = () => (window.bloomLang ? window.bloomLang.get() : 'en');
function local(msg, topic) {
  const t = topic || topicOf(msg), a = A[lang()] || A.en;
  return t ? a[t] + (t === 'safe' ? NUMS : '') : a.fb;
}

async function ask(msg, hist) {
  const base = (window.BLOOM_API || '').replace(/\/$/, '');
  if (base) {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 9000);
    try {
      const r = await fetch(base + '/ai/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctl.signal,
        body: JSON.stringify({ message: msg, language: lang(), history: hist.slice(-8) }) });
      if (r.ok) {
        const j = await r.json();
        // source "fallback" means the server has no Gemini key: its one fixed reply is less helpful than the topic answers here.
        if (j.source === 'fallback') return { text: topicOf(msg) ? local(msg) : j.reply, offline: true };
        if (j.reply) return { text: j.reply, offline: false };
      }
    } catch (e) { /* use the built-in reply */ } finally { clearTimeout(timer); }
  }
  return { text: local(msg), offline: true };
}

function guide() {
  const hist = [];
  const b = mk('guide', '', '');
  const draw = first => {
    const u = UI[lang()] || UI.en;
    b.parentElement.querySelector('h1').textContent = u.title;
    if (first) b.innerHTML = '<p class="note" style="margin-top:0" id="g-notice"></p><div class="p-row" id="g-langs" style="margin:10px 0"></div><div id="g-msgs" style="display:flex;flex-direction:column;gap:10px;margin:12px 0"></div><div class="p-row" id="g-topics"></div><div class="p-row" style="flex-wrap:nowrap"><input class="p-in" id="g-in" autocomplete="off"><button class="p-btn" id="g-send"></button></div>';
    $('#g-notice', b).textContent = u.notice;
    $('#g-langs', b).innerHTML = LANGS.map(l => '<button class="p-btn' + (lang() === l[0] ? '' : ' alt') + '" data-l="' + l[0] + '" style="padding:7px 12px;font-size:14px">' + l[1] + '</button>').join('');
    $('#g-topics', b).innerHTML = TOPICS.map((t, i) => '<button class="p-btn alt" data-t="' + t + '" style="padding:8px 12px;font-size:13.5px">' + esc(u.topics[i]) + '</button>').join('');
    $('#g-in', b).placeholder = u.ph; $('#g-send', b).textContent = u.send;
  };
  const bubble = (who, text, extra) => {
    const d = document.createElement('div');
    d.className = 'item'; d.style.cssText = who === 'me' ? 'align-self:flex-end;background:var(--petal);color:#3A1230;max-width:88%;margin:0' : 'max-width:92%;margin:0;white-space:pre-wrap';
    d.textContent = text; if (extra) d.insertAdjacentHTML('beforeend', extra);
    $('#g-msgs', b).appendChild(d); d.scrollIntoView({ block: 'end' }); return d;
  };
  async function send(msg, topic) {
    if (!msg.trim()) return;
    bubble('me', msg); hist.push({ role: 'user', text: msg });
    const wait = bubble('bot', '…');
    const res = topic ? { text: local(msg, topic), offline: true } : await ask(msg, hist);
    wait.remove();
    const u = UI[lang()] || UI.en, t = topic || topicOf(msg);
    bubble('bot', res.text, (res.offline ? '<small>' + esc(u.offline) + '</small>' : '') + (t === 'human' ? '<div class="p-row"><button class="p-btn alt" data-case="1">' + esc(u.kase) + '</button></div>' : ''));
    hist.push({ role: 'model', text: res.text.slice(0, 2000) });
  }
  draw(true);
  bubble('bot', (UI[lang()] || UI.en).hello);
  b.onclick = e => {
    const t = e.target;
    if (t.dataset.l) { window.bloomLang.set(t.dataset.l); }
    if (t.dataset.t) send((UI[lang()] || UI.en).topics[TOPICS.indexOf(t.dataset.t)], t.dataset.t);
    if (t.id === 'g-send') { const i = $('#g-in', b); send(i.value); i.value = ''; }
    if (t.dataset.case) window.openPiece.case();
  };
  b.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'g-in') { send(e.target.value); e.target.value = ''; } });
  window.addEventListener('bloom-lang', () => { if (document.body.contains(b) && $('#g-notice', b)) draw(false); });
}
window.openPiece.guide = guide;
})();
