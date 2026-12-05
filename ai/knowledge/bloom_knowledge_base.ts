export type LangCode = 'en' | 'am' | 'om' | 'ti';

export const LANGUAGES: { code: LangCode; label: string; nativeLabel: string }[] = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'am', label: 'Amharic', nativeLabel: 'አማርኛ' },
  { code: 'om', label: 'Afaan Oromoo', nativeLabel: 'Afaan Oromoo' },
  { code: 'ti', label: 'Tigrinya', nativeLabel: 'ትግርኛ' },
];

export interface KnowledgeEntry {
  id: string;
  section: string;
  status: 'VERIFIED' | 'DRAFT' | 'UNVERIFIED';
  title: Record<LangCode, string>;
  body: Record<LangCode, string>;
}

export interface GlossaryItem {
  termEn: string;
  terms: Record<LangCode, string>;
  meaning: Record<LangCode, string>;
}

export const LIMITS_NOTICE: Record<LangCode, string> = {
  en: 'This guide is an AI, not a doctor, lawyer, or adviser. Do not type your name, phone number, address, or another person’s name here. Put evidence in My vault.',
  am: 'ይህ መመሪያ AI ነው እንጂ ሐኪም፣ ጠበቃ ወይም አማካሪ አይደለም። ስምዎን፣ ስልክ ቁጥርዎን፣ አድራሻዎን ወይም የሌላ ሰው ስም እዚህ አይጻፉ። ማስረጃዎችን በ«የእኔ ካዝና» ውስጥ ያስቀምጡ።',
  om: 'Qajeelfamni kun AI dha malee doktora, abukaatoo yookiin gorsaa miti. Maqaa kee, lakkoofsa bilbilaa, teessoo yookiin maqaa nama biraa asitti hin barreessin. Ragaa Kuusaa Koo (Vault) keessa kaa’i.',
  ti: 'እዚ መምርሒ AI እዩ እምበር ሓኪም፣ ጠበቓ ወይ ኣማኻሪ ኣይኮነን። ስምኪ፣ ቁጽሪ ስልክኺ፣ ኣድራሻኺ ወይ ስም ካልእ ሰብ ኣብዚ ኣይትጸሓፊ። መርትዖታት ኣብ ናይ ውልቂ ካዝና (Vault) ኣቐምጥዮም።',
};

export const STARTER_QUESTIONS: Record<LangCode, string[]> = {
  en: [
    'Was what happened my fault?',
    'Is this chat private and safe?',
    'What is a One-Stop Center?',
    'What happens after I create a case?',
    'Should I wash or throw away clothes before a clinic?',
    'What if someone forces me to open the app?',
  ],
  am: [
    'የተፈጠረው ነገር የእኔ ጥፋት ነው?',
    'ይህ ውይይት ሚስጥራዊ እና ደህንነቱ የተጠበቀ ነው?',
    'የአንድ ማዕከል አገልግሎት (One-Stop Center) ምንድነው?',
    'ጉዳዬን ካስመዘገብኩ በኋላ ምን ይሆናል?',
    'ወደ ክሊኒክ ከመሄዴ በፊት ልብሶቼን ማጠብ ወይም መጣል አለብኝ?',
    'አንድ ሰው መተግበሪያውን እንድከፍት ቢያስገድደኝ ምን ላድርግ?',
  ],
  om: [
    'Wanti uumame dogoggora koo turee?',
    'Haasawaan kun iccitii fi nageenya qabaa?',
    'Giddugalli Tajaajila Tokkoo (One-Stop Center) maali?',
    'Erga dhimma koo galmeessee booda maal ta’a?',
    'Kilinika deemuun dura uffata koo miiccuu ykn gatuun qabaa?',
    'Namni tokko appii kana akkan banu yoo na dirqisiise maal godha?',
  ],
  ti: [
    'እቲ ዘጋጠመ ነገር ናተይ ጌጋ ድዩ?',
    'እዚ ዝርርብ ምስጢራውን ውሑስን ድዩ?',
    'ማእከል ሓደ-ደውታ (One-Stop Center) እንታይ እዩ?',
    'ጉዳየይ ምስ መዝገብኩ እንታይ ይኸውን?',
    'ናብ ክሊኒክ ቅድሚ ምኻደይ ክዳውንተይ ክሓጽብ ወይ ክድርቢ ኣለኒ ድዩ?',
    'ሓደ ሰብ ነዚ ኣፕ ክኸፍቶ እንተገዲዱኒ እንታይ ክገብር?',
  ],
};

export const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    id: 'app-disguise',
    section: 'App Features',
    status: 'VERIFIED',
    title: {
      en: 'Hidden by design & Quick exit',
      am: 'በድብቅ የተሰራ መግቢያ እና ፈጣን መውጫ',
      om: 'Haguuggii fi Baha Saffisaa',
      ti: 'ብሕቡእ ዝተሰርሐ መእተውን ቅልጡፍ መውጽእን',
    },
    body: {
      en: 'Bloom looks and works like a real period tracker. Pressing and holding the hidden flower spot plus entering your real 4-digit passcode makes it bloom into your safe space. A second decoy passcode opens a harmless fake journal if someone forces you to unlock it. One tap on Quick exit (or pressing Esc twice, or switching tabs) closes the safe space immediately and returns to the period tracker.',
      am: 'ብሉም (Bloom) በውጭው እንደ እውነተኛ የወር አበባ መከታተያ ይመስላል እና ይሰራል። በማያ ገጹ ላይ ያለውን የተደበቀ የአበባ ምልክት ተጭኖ በመያዝ እና ትክክለኛውን ባለ 4 አሃዝ የይለፍ ቃል በማስገባት ወደ ደህንነቱ የተጠበቀው ቦታ ይገባሉ። አንድ ሰው እንዲከፍቱ ካስገደደዎት ሁለተኛው የማታለያ የይለፍ ቃል (Decoy PIN) ምንም ጉዳት የሌለው የግል ማስታወሻ ይከፍታል። «አሁን ውጣ» የሚለውን መጫን ወይም ታብ መቀየር ወዲያውኑ ወደ ወር አበባ መከታተያው ይመልስዎታል።',
      om: 'Bloom alaan akka hordoffii marsaa laguu dhugaatti hojjeta. Bakka dhokataa abaaboo irratti tuqanii qabachuun lakkoofsa iccitii dhugaa galchuun gara bakka nageenyaatti bana. Namni yoo si dirqisiise, lakkoofsi iccitii lammaffaan yaadannoo sobaa miidhaa hin qabne bana. Baha saffisaa tuquun yeruma sana gara hordoffii laguutti deebisa.',
      ti: 'ብሉም (Bloom) ብደገ ከም ሓቀኛ መከታተሊ ጽግያት ይሰርሕ። ነታ ሕብእቲ ምልክት ዕምባባ ጸቒጥካ ብምሓዝን ትኽክለኛ 4-ኣሃዝ መሕለፊ ቃል ብምእታውን ናብ ውሑስ ቦታ ይዕምብብ። ካልእ ሰብ ክትከፍትዮ እንተገዲዱኪ፡ እቲ ካልኣይ ናይ ምትላል መሕለፊ ቃል (Decoy PIN) ንጹህ መዘከርታ ይኸፍት። ቅልጡፍ መውጽኢ ብምጥዋቕ ብኡንብኡ ናብ መከታተሊ ጽግያት ይምለስ።',
    },
  },
  {
    id: 'app-vault',
    section: 'App Features',
    status: 'VERIFIED',
    title: {
      en: 'Evidence vault (encrypted & timestamped)',
      am: 'የማስረጃ ካዝና (የተመሰጠረ እና በሰዓት የተመዘገበ)',
      om: 'Kuusaa Ragaa (Iccitiin cufamee fi yeroon kan mirkanaa’e)',
      ti: 'ካዝና መርትዖ (ዝተመስጠረን ግዜኡ ዝተመዝገበን)',
    },
    body: {
      en: 'The vault is a private place for photos, messages, and notes. Files are encrypted (locked) on your phone with your PIN before anything is backed up, so the Bloom server only holds locked data and cannot read it. Each item gets a timestamp and a SHA-256 digital fingerprint showing it was not altered later. Vault files can only be deleted with your passcode.',
      am: 'ካዝናው (Vault) ለፎቶዎች፣ ለመልዕክቶች እና ለማስታወሻዎች የተዘጋጀ የግል ቦታ ነው። ፋይሎች ወደ አገልጋዩ ከመላካቸው በፊት በስልክዎ ላይ በእርስዎ የይለፍ ቃል (PIN) ይመሰጠራሉ፤ ስለዚህ የብሉም አገልጋይ የተቆለፈ መረጃ ብቻ ነው የሚይዘው እና ሊያነበው አይችልም። እያንዳንዱ ፋይል በኋላ እንዳልተቀየረ የሚያሳይ የጊዜ ማህተም እና ዲጂታል አሻራ ይኖረዋል። ፋይሎች የሚሰረዙት በእርስዎ የይለፍ ቃል ብቻ ነው።',
      om: 'Kuusaan (Vault) bakka dhunfaa suuraawwan, ergaawwanii fi yaadannoowwan itti olkaa’amanidha. Faayiloonni gara sarvariitti osoo hin ergamin dura bilbila kee irratti PIN keetiin cufamu; kanaaf sarvarichi waan cufame qofa qabata malee dubbisuu hin danda’u. Faayilli hundi yeroo fi mallattoo dijitaalaa booda akka hin jijjiiramne agarsiisu qaba. Lakkoofsa iccitii keetiin qofa haqama.',
      ti: 'እቲ ካዝና (Vault) ንስእልታት፡ መልእኽትታትን መዘከርታታትን ዝኸውን ውልቃዊ ቦታ እዩ። ፋይላት ቅድሚ ምልኣኾም ኣብ ስልክኺ ብናትኪ መሕለፊ ቃል (PIN) ይምስጠሩ፡ ስለዚ ሰርቨር ብሉም ነቲ ዝተዓጽወ ዳታ ከንብቦ ኣይክእልን። ነፍሲ ወከፍ ፋይል ደሓር ከምዘይተቀየረ ዘርኢ መዓልታዊ መዝገብን ዲጂታላዊ ኣሰርን (fingerprint) ይወሃቦ። ብናትኪ መሕለፊ ቃል ጥራይ ይድምሰሱ።',
    },
  },
  {
    id: 'app-case',
    section: 'App Features',
    status: 'VERIFIED',
    title: {
      en: 'Tell it once (Case ID & consent)',
      am: 'አንድ ጊዜ ብቻ ይናገሩ (የጉዳይ መለያ እና ፈቃድ)',
      om: 'Yeroo Tokko Qofa Himi (Lakkoofsa Dhimmaa fi Hayyama)',
      ti: 'ሓንሳብ ጥራይ ተዛረቢ (መለለዪ ጉዳይን ፍቓድን)',
    },
    body: {
      en: 'You tell your story once and receive a Case ID. No real name is needed. Your story is encrypted on your phone before it is sent. Only the services you consent to (such as legal aid, health clinic, counselor, or shelter) can receive referrals, and each sees only what they need so you never have to retell your trauma.',
      am: 'ታሪክዎን አንድ ጊዜ ብቻ ተናግረው የጉዳይ መለያ ቁጥር (Case ID) ያገኛሉ። ትክክለኛ ስምዎን መስጠት አያስፈልግም። ታሪክዎ ከመላኩ በፊት በስልክዎ ላይ ይመሰጠራል። እርስዎ የፈቀዱላቸው አገልግሎቶች ብቻ (ለምሳሌ የህግ እርዳታ፣ የጤና ክሊኒክ፣ የስነ-ልቦና አማካሪ ወይም መጠለያ) የሚያስፈልጋቸውን ብቻ ያያሉ፤ ስለዚህ ህመምዎን ደጋግመው መናገር አይኖርብዎትም።',
      om: 'Seenaa kee yeroo tokko qofa himtee lakkoofsa dhimmaa (Case ID) argatta. Maqaan dhugaa hin barbaachisu. Seenaan kee osoo hin ergamin dura bilbila kee irratti iccitiin cufama. Tajaajiloota ati hayyamte qofaaf (kan akka gargaarsa seeraa, kilinika, gorsaa ykn bakka qubannaa) ergama; tokko tokko waan isaan barbaachisu qofa argu.',
      ti: 'ዛንታኺ ሓንሳብ ጥራይ ተዛሪብኪ መለለዪ ጉዳይ (Case ID) ትረኽቢ። ሓቀኛ ስም ኣየድልን። ዛንታኺ ቅድሚ ምልኣኹ ኣብ ስልክኺ ይምስጠር። እቶም ንስኺ ዝፈቐድክሎም ኣገልግሎታት ጥራይ (ሕጋዊ ሓገዝ፣ ክሊኒክ ጥዕና፣ ኣማኻሪ ወይ መዕቆቢ) ነቲ ዘድልዮም ክፋል ጥራይ ይርእዩ፡ ስለዚ ቃንዛኺ ደጋጊምኪ ምዝንታው ኣየድልየክን።',
    },
  },
  {
    id: 'app-other-tools',
    section: 'App Features',
    status: 'VERIFIED',
    title: {
      en: 'Contact choices, Service map, Emergency button & Countdown screen',
      am: 'የመገናኛ ምርጫዎች፣ የአገልግሎት ካርታ፣ የአደጋ ጊዜ ቁልፍ እና የሰዓት ቆጣሪ',
      om: 'Filannoo Quunnamtii, Kaartaa Tajaajilaa, Qabduu Balaa Tasaa fi Lakkooftuu Yeroo',
      ti: 'ምርጫ ርክብ፣ ካርታ ኣገልግሎት፣ ህጹጽ መጠወቕን ቆጻሪ ሰዓትን',
    },
    body: {
      en: 'Contact choices: you decide how and when advisers reach you (for example in-app only or set hours). Service map: shows shelters, clinics, legal aid, and counselors with live open/full status. Emergency button: press and hold for 3 seconds to send your live location to your chosen trusted contacts. Countdown screen (Urgent care timer): shows how many hours remain for HIV prevention medicine and emergency contraception — this AI guide never states those hour windows itself; check the Urgent care timer screen directly.',
      am: 'የመገናኛ ምርጫዎች፡ አማካሪዎች እንዴት እና መቼ እንደሚያገኙዎት እርስዎ ይወስናሉ (በመተግበሪያው ውስጥ ብቻ ወይም በተወሰኑ ሰዓታት)። የአገልግሎት ካርታ፡ መጠለያዎች፣ ክሊኒኮች፣ የህግ እርዳታ እና የምክር ማዕከላት ክፍት መሆናቸውን ያሳያል። የአደጋ ጊዜ ቁልፍ፡ ለ3 ሰከንድ ተጭነው ሲይዙ የቀጥታ መገኛዎን ለታመኑ ሰዎች ይልካል። የአስቸኳይ ጊዜ ህክምና ቆጣሪ (Urgent care timer)፡ ለኤችአይቪ መከላከያ መድሃኒት እና ለድንገተኛ እርግዝና መከላከያ የቀሩትን ሰዓታት ያሳያል፤ ይህ የAI መመሪያ እነዚያን ሰዓታት በራሱ አይናገርም፣ እባክዎ የሰዓት ቆጣሪውን ገጽ ይመልከቱ።',
      om: 'Filannoo quunnamtii: gorsitoonni akkamittii fi yoom akka si quunnaman ati murteessita. Kaartaa tajaajilaa: bakka qubannaa, kilinika, gargaarsa seeraa fi gorsaa banaa ta’uu isaanii agarsiisa. Qabduu balaa tasaa: sekondii 3f qabachuun bakka jirtu namoota amantuuf erga. Lakkooftuu yeroo yaalaa ariifachiisaa (Urgent care timer): sa’aatii qoricha ittisa HIV fi ittisa ulfaa ariifachiisaaf hafe agarsiisa — qajeelfamni AI kun sa’aatii sana ofii isaa hin dubbatu, fuula lakkooftuu yeroo ilaali.',
      ti: 'ምርጫታት ርክብ፡ ኣማኸርቲ ብኸመይን መዓስን ከምዝረኽቡኺ ንስኺ ትውስኒ። ካርታ ኣገልግሎት፡ መዕቆቢታት፡ ክሊኒካት፡ ሕጋዊ ሓገዝን ምኽርን ክፉታት ምዃኖም የርኢ። ህጹጽ መጠወቒ፡ ን3 ሰከንድ ጸቒጥኪ ምስ እትሕዝዮ ህሉው ቦታኺ ናብ እትኣምንዮም ሰባት ይልእኽ። ቆጻሪ ሰዓት ህጹጽ ክንክን (Urgent care timer)፡ ንመከላኸሊ ኤች.ኣይ.ቪን ህጹጽ መከላኸሊ ጥንስን ዝተረፈ ሰዓታት የርኢ — እዚ AI መምርሒ ነቶም ሰዓታት ባዕሉ ኣይዛረቦምን እዩ፡ ነቲ ገጽ ቆጻሪ ሰዓት ርኣዪ።',
    },
  },
  {
    id: 'honest-limits',
    section: 'Honest Limits',
    status: 'VERIFIED',
    title: {
      en: 'Honest limits & digital safety',
      am: 'ግልጽ ገደቦች እና የዲጂታል ደህንነት',
      om: 'Daangaa dhugaa fi nageenya dijitaalaa',
      ti: 'ግልጺ ገደባትን ዲጂታላዊ ድሕነትን',
    },
    body: {
      en: '1) This AI guide is not a doctor, lawyer, or adviser; for serious help it points you to a trained person. 2) Do not type your name, phone number, address, or the other person’s name into this chat. 3) This chat is not a vault; evidence belongs in My vault. 4) On a basic phone using USSD (*889#), the mobile carrier can see your phone number and that the service was used, and the code may appear in dial history — USSD is not fully anonymous. 5) Screenshots taken with your phone’s hardware buttons may be saved to your phone gallery; the app cannot stop your phone from doing that.',
      am: '1) ይህ የAI መመሪያ ሐኪም፣ ጠበቃ ወይም አማካሪ አይደለም፤ ለከባድ እርዳታ ወደ ሰለጠነ ባለሙያ ይመራዎታል። 2) ስምዎን፣ ስልክ ቁጥርዎን፣ አድራሻዎን ወይም የሌላውን ሰው ስም እዚህ ውይይት ውስጥ አይጻፉ። 3) ይህ ውይይት ካዝና አይደለም፤ ማስረጃዎች በ«የእኔ ካዝና» ውስጥ መቀመጥ አለባቸው። 4) መደበኛ ስልክ በUSSD (*889#) ሲጠቀሙ የስልክ ኩባንያው ቁጥርዎን እና አገልግሎቱን መጠቀምዎን ሊያይ ይችላል፣ ኮዱም በተደወሉ ቁጥሮች ዝርዝር ውስጥ ሊታይ ይችላል። 5) በስልክዎ ቁልፎች የሚወሰድ ስክሪንሾት (screenshot) በስልክዎ ጋለሪ ውስጥ ሊቀመጥ ይችላል፤ መተግበሪያው ያንን ማስቆም አይችልም።',
      om: '1) Qajeelfamni AI kun doktora, abukaatoo ykn gorsaa miti; gargaarsa cimaaf nama leenji’etti si qajeelcha. 2) Maqaa kee, lakkoofsa bilbilaa, teessoo ykn maqaa nama biraa haasawa kana keessatti hin barreessin. 3) Haasawaan kun kuusaa (vault) miti; ragaan Kuusaa Koo keessa taa’a. 4) Bilbila idilee irratti USSD (*889#) yoo fayyadamte, dhaabbatni bilbilaa lakkoofsa kee arguu danda’a, koodichis seenaa bilbilaa keessa taa’uu danda’a. 5) Suuraa iskiriinii (screenshot) qabduu bilbilaatiin kaafame gaalerii bilbilaa keessa taa’uu danda’a.',
      ti: '1) እዚ AI መምርሒ ሓኪም፡ ጠበቓ ወይ ኣማኻሪ ኣይኮነን፤ ንከቢድ ሓገዝ ናብ ዝሰልጠነ ሰብ ይመርሓኪ። 2) ስምኪ፡ ቁጽሪ ስልክኺ፡ ኣድራሻኺ ወይ ስም ካልእ ሰብ ኣብዚ ዝርርብ ኣይትጸሓፊ። 3) እዚ ዝርርብ ካዝና ኣይኮነን፤ መርትዖታት ኣብ ናይ ውልቂ ካዝና (My vault) ክቕመጡ ኣለዎም። 4) ብተራ ስልኪ USSD (*889#) ክትጥቀሚ ከለኺ ኩባንያ ቴሌፎን ቁጽርኺ ክርኢ ይኽእል እዩ፡ እቲ ኮድ እውን ኣብ ታሪኽ ስልኪ ክተርፍ ይኽእል እዩ። 5) ብመጠወቒታት ስልኪ ዝውሰድ ስክሪንሾት (screenshot) ኣብ ጋለሪ ስልኪ ክቕመጥ ይኽእል እዩ።',
    },
  },
  {
    id: 'case-steps',
    section: 'After Filing a Case',
    status: 'UNVERIFIED',
    title: {
      en: 'What happens after you file a case',
      am: 'ጉዳይዎን ካስመዘገቡ በኋላ ምን ይሆናል',
      om: 'Erga dhimma galmeessee booda maal ta’a',
      ti: 'ጉዳይኪ ምስ መዝገብኪ እንታይ ይኸውን',
    },
    body: {
      en: 'Your case moves through three steps: 1) Report received (Bloom has your case; nothing more is needed from you). 2) Adviser assigned (a referred service acknowledged your request and one trained case manager is your single human contact). 3) Service booked (an appointment or place is scheduled or completed). Each referral status moves from pending -> acknowledged -> scheduled -> completed. You use your Case ID to check status anytime, and you decide which service sees which part of your case.',
      am: 'ጉዳይዎ በሶስት ደረጃዎች ያልፋል፡ 1) ሪፖርቱ ደርሷል (ብሉም ጉዳይዎን ተቀብሏል)። 2) አማካሪ ተመድቧል (የተመረጠው አገልግሎት ጥያቄውን አይቶ አንድ የሰለጠነ የጉዳይ አስተባባሪ የእርስዎ ብቸኛ የሰው መገናኛ ይሆናል)። 3) አገልግሎት ተይዟል (ቀጠሮ ወይም ቦታ ተዘጋጅቷል)። በጉዳይ መለያ ቁጥርዎ (Case ID) ሁኔታውን በማንኛውም ጊዜ ማየት ይችላሉ።',
      om: 'Dhimmi kee tarkaanfii sadii keessa darba: 1) Gabaasni fudhatameera. 2) Gorsaan ramadameera (tajaajilli tokko gaaffii kee fudhatee nama leenji’e tokko siif ramada). 3) Tajaajilli qabameera (beellamni ykn bakki qophaa’eera). Lakkoofsa dhimmaa (Case ID) keetiin yeroo barbaadde hordofuu dandeessa.',
      ti: 'ጉዳይኪ ብሰለስተ ደረጃታት ይሓልፍ፡ 1) ጸብጻብ ተቐቢሉ (ብሉም ጉዳይኪ ኣለዎ)። 2) ኣማኻሪ ተመዲቡ (ሓደ ኣገልግሎት ርእይዎ ሓደ ዝሰልጠነ ኣካያዲ ጉዳይ መራኸቢኺ ይኸውን)። 3) ኣገልግሎት ተታሒዙ (ቆጸራ ወይ ቦታ ተዳልዩ)። ብመለለዪ ጉዳይኪ (Case ID) ኩነታቱ ክትከታተሊ ትኽእሊ።',
    },
  },
  {
    id: 'faq-fault',
    section: 'FAQ',
    status: 'DRAFT',
    title: {
      en: 'Was it my fault?',
      am: 'የእኔ ጥፋት ነበር?',
      om: 'Dogoggora koo turee?',
      ti: 'ናተይ ጌጋ ድዩ ነይሩ?',
    },
    body: {
      en: 'No. What happened is not your fault, whatever you were doing, wearing, or wherever you were.',
      am: 'አይደለም። የሆነው ነገር በፍጹም የእርስዎ ጥፋት አይደለም፤ ምንም እያደረጉ፣ ምንም ለብሰው ወይም የትም ቦታ ቢሆኑ ጥፋቱ የእርስዎ አይደለም።',
      om: 'Lakki. Wanti uumame dogoggora kee miti; maal iyyuu yoo hojjette, maal iyyuu yoo uffatte ykn eessa iyyuu yoo jiraatte balleessaan kan kee miti.',
      ti: 'ኣይፋልን። እቲ ዘጋጠመ ናትኪ ጌጋ ኣይኮነን፤ እንታይ እኳ እንተገበርኪ፡ እንታይ እኳ እንተለበስኪ ወይ ኣበይ እኳ እንተነበርኪ ጌጋኺ ኣይኮነን።',
    },
  },
  {
    id: 'first-hours',
    section: 'First Hours & Care',
    status: 'DRAFT',
    title: {
      en: 'One-Stop Centers, washing, and seeking care later',
      am: 'የአንድ ማዕከል አገልግሎቶች፣ መታጠብ እና ዘግይቶ እርዳታ ስለመፈለግ',
      om: 'Giddugala Tajaajila Tokkoo, dhiqachuu fi yeroo booda yaala argachuu',
      ti: 'ማእከላት ሓደ-ደውታ፡ ምሕጻብን ደሓር ሓገዝ ምድላይን',
    },
    body: {
      en: 'A One-Stop Center is a hospital service that aims to bring medical care, counseling, and police or legal support together in one place so you do not have to visit many offices (examples like Gandhi Memorial, Menelik II, and Tirunesh Beijing are pending hospital confirmation). Before going to the clinic: if you can, keep clothes and items as they are in a paper bag and avoid washing; if you have already washed or changed, you can still go for care — you are welcome either way. Even if a long time has passed, you can still go; care is available for other health needs and a health worker can explain what is possible. It is never too late to seek care.',
      am: 'የአንድ ማዕከል አገልግሎት (One-Stop Center) በሆስፒታል ውስጥ የህክምና እርዳታን፣ የምክር አገልግሎትን እና የህግ ወይም የፖሊስ ድጋፍን በአንድ ቦታ የሚሰጥ አገልግሎት ነው (እንደ ጋንዲ መታሰቢያ፣ ምኒልክ ዳግማዊ እና ጥሩነሽ ቤጂንግ ያሉ ሆስፒታሎች ማረጋገጫ በመጠባበቅ ላይ ናቸው)። ወደ ክሊኒክ ከመሄድዎ በፊት ከቻሉ ልብሶችን ሳያጥቡ በወረቀት ከረጢት ማስቀመጥ ይረዳል፤ ነገር ግን አስቀድመው ከታጠቡ ወይም ከቀየሩም አሁንም ለህክምና መሄድ ይችላሉ። ብዙ ጊዜ ቢያልፍም እንኳን ቢሆን መሄድ ይችላሉ፤ ለሌሎች የጤና ፍላጎቶች እንክብካቤ ይገኛል — ፈጽሞ አልረፈደም።',
      om: 'Giddugalli Tajaajila Tokkoo (One-Stop Center) tajaajila hospitaala keessatti yaala fayyaa, gorsaa fi deeggarsa seeraa bakka tokkotti kennudha. Kilinika osoo hin deemin dura yoo dandeesse uffata kee osoo hin miiccin boorsaa waraqaa keessa kaa’uun ni gargaara; garuu yoo dhiqattee ykn jijjiiratteellee ammallee yaalaaf deemuu dandeessa. Yeroon dheeraan yoo darbe illee deemuu dandeessa — tajaajilli fayyaa jira, matumaa hin barfanne.',
      ti: 'ማእከል ሓደ-ደውታ (One-Stop Center) ኣብ ውሽጢ ሆስፒታል ሕክምናዊ ክንክን፡ ምኽርን ሕጋዊ ወይ ፖሊሳዊ ሓገዝን ብሓደ ዝህብ ኣገልግሎት እዩ። ናብ ክሊኒክ ቅድሚ ምኻድኪ እንተኽኢልኪ ክዳውንቲ ከይሓጸብኪ ኣብ ናይ ወረቐት ከረጺት ምዕቃብ ይሕግዝ፤ እንተተሓጺብኪ ወይ እንተቀዪርኪ እውን ሕጂ ናብ ሕክምና ክትከዲ ትኽእሊ ኢኺ። ነዊሕ ግዜ እንተሓሊፉ እውን ክትከዲ ትኽእሊ ኢኺ — ሓገዝ ምድላይ ፈጺሙ ኣይደንጎየን።',
    },
  },
  {
    id: 'safety-rights',
    section: 'Safety & Rights',
    status: 'DRAFT',
    title: {
      en: 'Safety options & unverified legal topics',
      am: 'የደህንነት አማራጮች እና በማጣራት ላይ ያሉ የህግ ጉዳዮች',
      om: 'Filannoo nageenyaa fi dhimmoota seeraa hin mirkanoofne',
      ti: 'ኣማራጺታት ድሕነትን ዘይተረጋገጹ ሕጋዊ ጉዳያትን',
    },
    body: {
      en: 'Emergency button: use when you feel in immediate danger; hold for 3 seconds so trusted contacts receive your live location. Forced unlock: use your decoy PIN (0000 by default) to open a harmless fake journal, or press Quick exit. Note on legal & hospital specifics: exact rules on medical care without police reporting, mandatory reporting duties, free lawyer eligibility, or bringing a companion to specific clinics are still awaiting legal/clinical review in this guide — please ask a verified adviser or legal aid center via Find help nearby for confirmed guidance.',
      am: 'የአደጋ ጊዜ ቁልፍ፡ አሁን አደጋ ላይ እንዳሉ ሲሰማዎት ለ3 ሰከንድ ተጭነው ይያዙ፤ የቀጥታ መገኛዎ ለታመኑ ሰዎች ይላካል። ተገድደው እንዲከፍቱ ሲጠየቁ፡ የማታለያ PIN (0000) ይጠቀሙ። ማሳሰቢያ፡ ያለ ፖሊስ ሪፖርት ህክምና ስለማግኘት፣ ስለ ነጻ ጠበቃ ወይም ወደ ክሊኒክ ሰው ይዞ ስለመግባት ዝርዝር ህጎች ገና በባለሙያ እየተረጋገጡ ስለሆነ ትክክለኛ መረጃ ለማግኘት በ«በአቅራቢያ እርዳታ ያግኙ» ውስጥ ያለውን የህግ ወይም የጤና ባለሙያ ያነጋግሩ።',
      om: 'Qabduu balaa tasaa: yeroo balaa keessa jirtu sekondii 3f qabadhu. Dirqisiifamtee yoo bante: lakkoofsa iccitii sobaa (0000) fayyadami. Hubachiisa: seeronni gargaarsa abukaatoo bilisaa, gabaasa poolisii fi nama waliin gara kilinikaa deemuu ammallee mirkaneessa ogeessaa eegaa waan jiraniif, odeeffannoo mirkanaa’eef tajaajila gargaarsa seeraa ykn gorsaa quunnami.',
      ti: 'ህጹጽ መጠወቒ፡ ሕጂ ኣብ ሓደጋ ምስ እትስምዒ ን3 ሰከንድ ጸቒጥኪ ሓዝዮ። ብሓይሊ ክትከፍቲ እንተተገዲድኪ፡ ናይ ምትላል PIN (0000) ተጠቐሚ። መዘኻኸሪ፡ ብዛዕባ ብዘይ ጸብጻብ ፖሊስ ሕክምና ምርካብ፡ ነጻ ጠበቓ ወይ ሰብ ሒዝካ ናብ ክሊኒክ ምእታው ዝርዝራት ገና ብክኢላታት ስለዘይተረጋገጹ፡ ንዝተረጋገጸ ሓበሬታ ብ«ኣብ ጥቓኻ ሓገዝ ድለ» ኣቢልኪ ምስ ሕጋዊ ወይ ጥዕናዊ ኣማኻሪ ተራኸቢ።',
    },
  },
];

export const GLOSSARY: GlossaryItem[] = [
  {
    termEn: 'One-Stop Center',
    terms: {
      en: 'One-Stop Center',
      am: 'የአንድ ማዕከል አገልግሎት (One-Stop Center)',
      om: 'Giddugala Tajaajila Tokkoo',
      ti: 'ማእከል ሓደ-ደውታ (One-Stop Center)',
    },
    meaning: {
      en: 'A hospital service that brings care, counseling, and support together in one place.',
      am: 'በሆስፒታል ውስጥ የህክምና፣ የምክር እና የህግ ድጋፍን በአንድ ቦታ የሚሰጥ አገልግሎት።',
      om: 'Tajaajila hospitaalaa kan yaala, gorsaa fi deeggarsa bakka tokkotti walitti fidu.',
      ti: 'ሕክምና፣ ምኽርን ሓገዝን ብሓደ ኣብ ሓደ ቦታ ዘቕርብ ናይ ሆስፒታል ኣገልግሎት።',
    },
  },
  {
    termEn: 'HIV prevention medicine (PEP)',
    terms: {
      en: 'HIV prevention medicine (PEP)',
      am: 'የኤችአይቪ መከላከያ መድሃኒት (PEP)',
      om: 'Qoricha ittisa HIV (PEP)',
      ti: 'መከላኸሊ መድሃኒት ኤች.ኣይ.ቪ (PEP)',
    },
    meaning: {
      en: 'Medicine taken soon after possible exposure to lower the chance of getting HIV.',
      am: 'ለኤችአይቪ ከተጋለጡ በኋላ በፍጥነት በመውሰድ የቫይረሱን እድል የሚቀንስ መድሃኒት።',
      om: 'Qoricha saaxilamuu booda dafee fudhatamuun carraa HIV qabamuu hir’isu.',
      ti: 'ድሕሪ ምቅላዕ ኤች.ኣይ.ቪ ንምክልኻል ቀልጢፉ ዝውሰድ መድሃኒት።',
    },
  },
  {
    termEn: 'Emergency contraception',
    terms: {
      en: 'Emergency contraception',
      am: 'ድንገተኛ የእርግዝና መከላከያ',
      om: 'Ittisa ulfaa ariifachiisaa',
      ti: 'ህጹጽ መከላኸሊ ጥንሲ',
    },
    meaning: {
      en: 'Medicine or method used soon after sex to lower the chance of pregnancy.',
      am: 'ያልተፈለገ እርግዝናን ለመከላከል በፍጥነት የሚወሰድ መድሃኒት ወይም ዘዴ።',
      om: 'Qoricha ykn mala walqunnamtii booda dafee ulfa ittisuuf gargaaru.',
      ti: 'ድሕሪ ጾታዊ ርክብ ጥንሲ ንምክልኻል ቀልጢፉ ዝውሰድ መድሃኒት ወይ ሜላ።',
    },
  },
  {
    termEn: 'Forensic examination',
    terms: {
      en: 'Forensic examination',
      am: 'የፎረንሲክ የህክምና ምርመራ',
      om: 'Qorannoo fayyaa ragaaf oolu',
      ti: 'ፎረንሲክ ሕክምናዊ መርመራ',
    },
    meaning: {
      en: 'A medical check that records and keeps evidence, with your consent.',
      am: 'በእርስዎ ፈቃድ ማስረጃን የሚመዘግብ እና የሚያስቀምጥ የህክምና ምርመራ።',
      om: 'Qorannoo fayyaa hayyama keetiin ragaa galmeessee qabatu.',
      ti: 'ብፍቓድኪ መርትዖ ዝምዝግብን ዝዕቅብን ሕክምናዊ መርመራ።',
    },
  },
  {
    termEn: 'Evidence',
    terms: {
      en: 'Evidence',
      am: 'ማስረጃ',
      om: 'Ragaa',
      ti: 'መርትዖ',
    },
    meaning: {
      en: 'Things such as clothes, photos, or messages that can show what happened.',
      am: 'የሆነውን ነገር ሊያሳዩ የሚችሉ ልብሶች፣ ፎቶዎች ወይም መልዕክቶች።',
      om: 'Wantoota akka uffataa, suuraa ykn ergaa wanta ta’e agarsiisan.',
      ti: 'ዝተፈጸመ ነገር ከርእዩ ዝኽእሉ ክዳውንቲ፣ ስእልታት ወይ መልእኽትታት።',
    },
  },
  {
    termEn: 'Vault',
    terms: {
      en: 'Vault',
      am: 'ካዝና (Vault)',
      om: 'Kuusaa (Vault)',
      ti: 'ካዝና (Vault)',
    },
    meaning: {
      en: 'The private, locked place in the app for evidence.',
      am: 'በመተግበሪያው ውስጥ ማስረጃዎችን ለመጠበቅ የተቆለፈ የግል ቦታ።',
      om: 'Bakka dhunfaa appii keessatti ragaa iccitiin itti olkaa’amu.',
      ti: 'ኣብ ውሽጢ ኣፕ መርትዖ ንምዕቃብ ዝተዓጽወ ውልቃዊ ቦታ።',
    },
  },
  {
    termEn: 'Case ID',
    terms: {
      en: 'Case ID',
      am: 'የጉዳይ መለያ ቁጥር (Case ID)',
      om: 'Lakkoofsa Dhimmaa (Case ID)',
      ti: 'መለለዪ ጉዳይ (Case ID)',
    },
    meaning: {
      en: 'The number that identifies your case without using your name.',
      am: 'ስምዎን ሳይጠቀሙ ጉዳይዎን የሚለዩበት ቁጥር።',
      om: 'Lakkoofsa maqaa kee osoo hin fayyadamin dhimma kee adda baasu.',
      ti: 'ስምኪ ከይተጠቐምኪ ጉዳይኪ እተለልይሉ ቁጽሪ።',
    },
  },
  {
    termEn: 'Adviser / case manager',
    terms: {
      en: 'Adviser / case manager',
      am: 'አማካሪ / የጉዳይ አስተባባሪ',
      om: 'Gorsaa / Hoogganaa Dhimmaa',
      ti: 'ኣማኻሪ / ኣካያዲ ጉዳይ',
    },
    meaning: {
      en: 'The trained person who is your single human contact.',
      am: 'የሰለጠነ እና የእርስዎ ብቸኛ የሰው መገናኛ የሆነ ባለሙያ።',
      om: 'Nama leenji’e kan quunnamtii namaa tokkicha siif ta’u.',
      ti: 'ዝሰልጠነን እንኮ ሰብኣዊ መራኸቢኺን ዝኾነ ክኢላ።',
    },
  },
  {
    termEn: 'Referral',
    terms: {
      en: 'Referral',
      am: 'ሪፈራል (የአገልግሎት ጥያቄ)',
      om: 'Ergama Tajaajilaa (Referral)',
      ti: 'መወከሲ (Referral)',
    },
    meaning: {
      en: 'A request sent to a service for help.',
      am: 'እርዳታ ለማግኘት ወደ አንድ አገልግሎት የሚላክ ጥያቄ።',
      om: 'Gaaffii gargaarsa argachuuf gara tajaajila tokkootti ergamu.',
      ti: 'ሓገዝ ንምርካብ ናብ ሓደ ኣገልግሎት ዝለኣኽ ሕቶ።',
    },
  },
  {
    termEn: 'Consent',
    terms: {
      en: 'Consent',
      am: 'ፈቃድ (Consent)',
      om: 'Hayyama',
      ti: 'ፍቓድ (Consent)',
    },
    meaning: {
      en: 'Your choice about who may see which part of your story.',
      am: 'የታሪክዎን የትኛውን ክፍል ማን ማየት እንደሚችል የእርስዎ ምርጫ።',
      om: 'Filannoo kee waa’ee eenyu kutaa seenaa kee kam akka arguu danda’u.',
      ti: 'ኣየናይ ክፋል ዛንታኺ መን ክርኢ ከምዝኽእል ናትኪ ምርጫ።',
    },
  },
  {
    termEn: 'Quick exit',
    terms: {
      en: 'Quick exit',
      am: 'ፈጣን መውጫ',
      om: 'Baha Saffisaa',
      ti: 'ቅልጡፍ መውጽኢ',
    },
    meaning: {
      en: 'One tap that returns the app to the period tracker immediately.',
      am: 'መተግበሪያውን ወዲያውኑ ወደ ወር አበባ መከታተያው የሚመልስ አንድ ንክኪ።',
      om: 'Tuqaa tokko kan appii yeruma sana gara hordoffii laguutti deebisu.',
      ti: 'ነቲ ኣፕ ብኡንብኡ ናብ መከታተሊ ጽግያት ዝመልስ ሓደ መጠወቒ።',
    },
  },
];

export function buildKnowledgePrompt(): string {
  const sections = KNOWLEDGE_BASE.map(
    (entry) =>
      `[${entry.section} | STATUS: ${entry.status}] ${entry.title.en}\n` +
      `- EN: ${entry.body.en}\n` +
      `- AM: ${entry.body.am}\n` +
      `- OM: ${entry.body.om}\n` +
      `- TI: ${entry.body.ti}`
  ).join('\n\n');

  const glossaryRows = GLOSSARY.map(
    (g) =>
      `- ${g.termEn} | AM: ${g.terms.am} | OM: ${g.terms.om} | TI: ${g.terms.ti} — Meaning: ${g.meaning.en}`
  ).join('\n');

  return `
=== BLOOM KNOWLEDGE BASE ===
${sections}

=== BLOOM MULTILINGUAL GLOSSARY ===
${glossaryRows}
`.trim();
}
