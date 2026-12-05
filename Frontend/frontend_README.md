# Bloom frontend

The survivor app and the demo staff view. It is plain HTML, CSS and JavaScript. There is nothing to install.

## Run it
- **Quick look:** double-click `index.html`. Everything works except offline mode.
- **Full test (including offline mode):** in VS Code install the **Live Server** extension, right-click `index.html`, and choose **Open with Live Server**.

## Demo guide
A box on the left of the page explains the demo.
1. Press and hold the flower at the top for 1 second.
2. PIN `1234` opens the safe space. PIN `0000` opens a harmless decoy journal.
3. **Exit now**, pressing **Esc** twice, switching tabs, or two quiet minutes returns to the tracker.
4. The demo guide also has **Open staff view**, **Open phone simulator**, and **Reset demo data**.

## Folder map
| File | What it does | Owner |
|---|---|---|
| `index.html` | Page structure and the list of scripts | shared, ask before editing |
| `css/styles.css` | Colors, layout, animations | shared |
| `js/app.js` | Tracker, secret press, PIN lock, bloom animation, quick exit | shared |
| `js/pieces.js` | Vault, case, urgent care timer, emergency, find help | |
| `js/contact.js` | How we contact you, trusted people | |
| `js/staff.js` | Staff view (case manager) | |
| `js/safety.js` | How Bloom protects you, erase everything | |
| `js/evidence-guide.js` | Step-by-step evidence guide | |
| `js/proof.js` | Printable proof sheet for the vault | |
| `js/accessibility.js` | Text size, high contrast, calm mode | |
| `js/access.js` | USSD and SMS phone simulator | |
| `js/offline.js`, `sw.js`, `manifest.webmanifest`, `icon.svg` | Offline mode and installable app | |
| `js/guide.js` | AI guide screen | AI teammates |
| `js/languages.js` | Amharic, Afaan Oromoo, Tigrinya | translation teammate |

## How a new screen is added
Each feature is its own file. Copy `js/contact.js` as a pattern:
1. Build the screen with `window.bloomUI.mk('name', 'Title', htmlString)`. It adds Back and Exit now buttons for you.
2. Register it: `window.openPiece.name = function () { ... }`.
3. Give its card in `index.html` a `data-open="name"` attribute.
4. Add one `<script>` line to `index.html`, after `pieces.js`.

## What is stored (browser storage, all keys start with `bloom_`)
`bloom_tracker_v1` tracker log, `bloom_pins_v1` PINs (as salted hashes), `bloom_vault` locked vault items, `bloom_case` the case, `bloom_contact` contact settings, `bloom_avail` provider availability, `bloom_a11y` accessibility, `bloom_police` police alert choice.
"Erase everything now" in Security settings removes all of them.

## Known limits (be honest with judges)
- The data lives in one browser. The staff view works because it shares that browser. A real service needs a backend.
- PINs have 4 digits. A real version limits guesses and uses the PIN to lock a stronger key.
- The alert to contacts and police is simulated. The two call buttons (991 and 907) are real calls.
- The service list, police stations and employers are **sample data**.
- Service workers (offline mode) work only over http or https.
- Translations and medical or legal wording must be reviewed by professionals.

## Team rules
- One feature, one file, one owner.
- Work on your own branch. Pull `main` every day.
- Never commit `.env` files or API keys.
