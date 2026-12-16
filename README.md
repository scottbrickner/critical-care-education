# Critical Care Education

Shared GitHub Pages repo for procedural and ICU learning modules, one folder per module.
Site: https://scottbrickner.github.io/critical-care-education/

| Module | Folder | Link |
|---|---|---|
| Floating the Swan · Norris 4 ICU (prep checklist + PA catheter refresher) | `swan-icu/` | https://scottbrickner.github.io/critical-care-education/swan-icu/ |
| Reading the Wave · waveform capnography for ICU RNs (Float Pool ICU Hub) | `capnography/` | https://scottbrickner.github.io/critical-care-education/capnography/ |
| Counting the Twitch · train-of-four & NMB for ICU RNs | `tof/` | https://scottbrickner.github.io/critical-care-education/tof/ |
| Malignant Hyperthermia · Recognize. Mobilize. Reverse. (DRAFT, SME review; unlisted) | `malignant-hyperthermia/` | https://scottbrickner.github.io/critical-care-education/malignant-hyperthermia/ |
| Moderate Sedation · Keep Them Talking (DRAFT, SME review; unlisted) | `moderate-sedation/` | https://scottbrickner.github.io/critical-care-education/moderate-sedation/ |
| CTICU Pre-Hire Module · KSA self-rating + calibrated cases (DEMO, bedside feedback; unlisted) | `prehire-module/` | https://scottbrickner.github.io/critical-care-education/prehire-module/ |
| 5 West Staff Confidence Check · Form B (named, NPD-only results; unlisted; no keys in source; opens Q2 2027) | `staff-check-5west/` | https://scottbrickner.github.io/critical-care-education/staff-check-5west/ |
| Pre-Hire + Form B bank · SME review (unlisted; review code required; keys visible to anyone with the URL) | `prehire-sme-review/` | https://scottbrickner.github.io/critical-care-education/prehire-sme-review/ |
| CTICU Pre-Hire Module · Form A, working build (STAFF PILOT; 4 tracks; unlisted; no keys in source) | `prehire-cticu/` | https://scottbrickner.github.io/critical-care-education/prehire-cticu/ |
| 5 West hub · SME review portal (wave 1 drip cards; Clinical Ladder points; unlisted; personal reviewer codes issued by the admin) | `hub-sme-review/` | https://scottbrickner.github.io/critical-care-education/hub-sme-review/ |

`swan-icu/qr-swan-icu.png` is the QR code for that page; write the same URL to the NFC tag.
The PACU module still lives in the `pacu-education` repo and is linked from the hub page.

Add a module: new folder with its own `index.html`, add a row here and a link on the root `index.html`, commit, push.

The MH and moderate sedation pages are browser previews of HealthStream SCORM packages (preview mode: no LMS, nothing recorded). They are not linked from the hub until SME review is done.

The pre-hire module page is a clickable demo for bedside RN feedback before SME review. Its 9 playable cases and answer keys are visible in the page source, so treat them as demo items and retire them from the live pre-hire bank.

`prehire-cticu/` is the working pre-hire module. It ships stems and options only; the answer keys and scoring live in a private NPD report, never in this repo. Settings are in `prehire-cticu/config.js` (FormSubmit ID, run type, bank version). Keep `runType` at "Staff pilot" until HR clears pre-hire candidate data. Four tracks (experienced CTICU, ICU new to CT, RN new to ICU, new grad) routed from the profile. Items are drafts pending SME review.

`hub-sme-review/` is built, not hand-edited: `node scripts/build.mjs <5west-knowledge-hub> dist` reads the cards straight from the hub repo, then copy `dist/index.html` here. Backend is the `hub_` tables in the shared Supabase project. Sign-in is work email + a personal code that the admin issues in Admin → Reviewers & codes; codes are stored only as bcrypt hashes and 5 wrong tries lock the account for 15 minutes. The page carries the publishable key only. After any rebuild, sign in as admin and run Admin → Tools → Sync cards.
