# HosPRO NDA — online signing

A private signing system to send and sign UK non-disclosure agreements from
**hospro.co.uk/nda**. Admin creates the NDA with the recipient's details;
recipient receives an email with a link, reads the agreement, signs online
(drawn signature + typed name); both parties get the signed PDF.

## What is in this folder

```
nda/
  index.html           Admin dashboard — list of all NDAs
  create.html          Admin — create and send a new NDA
  sign.html            Recipient — read and sign (public, token-gated)
  view.html            Admin — view one NDA, download PDF, resend, withdraw
  nda-common.js        Config (Firebase, Discloser details, access code) and the NDA template
  nda.css              Styles (match hospro.co.uk — Manrope, navy, teal)
  firestore-rules.txt  Rules to add to firestore.rules
  README.md            This file
```

## Where to upload

Drop the `nda` folder into the ROOT of the `hospro-website` repo, beside
`index.html`, `platform.html`, etc. It goes live at:

**https://hospro.co.uk/nda/**

Same rule as `entity/`: upload the FOLDER itself, never its contents into
the root — that would overwrite the public homepage.

## One-time setup (about 20 minutes)

### 1. Pick a Firebase project

Use the existing **brandonhall-7bdef** project if you want to keep everything
in one place. For a cleaner separation you could create a new project called
`hospro-nda`.

In Firebase Console → Project settings → Your apps → Web, copy the config
block and paste the values into `nda-common.js` under `window.NDA_FIREBASE`.

### 2. Add the Firestore rules

Open `firestore-rules.txt` and copy the two `match /…` blocks into your live
`firestore.rules`. Publish the rules.

The provided rules let:
- the admin UI read and write to `nda_agreements` (loose for now, tighten
  later with Firebase Auth as noted in the file),
- recipients update only `viewed/signed/signature` fields on **their own**
  agreement, and only with the correct per-doc token,
- the Trigger-Email extension pick up queued emails.

### 3. Install the "Trigger Email from Firestore" extension

This is what actually sends the emails.

1. Firebase Console → Extensions → **Trigger Email from Firestore** → Install.
2. Collection name: `mail`
3. SMTP settings — one of the following:
   - **Gmail:** `smtps://<you>@gmail.com:<app-password>@smtp.gmail.com:465`
     (create an app password in your Google Account → Security → 2-Step
     Verification → App passwords. Your normal Gmail password will not work.)
   - **Any other provider** (SendGrid, Mailgun, Postmark, Fastmail, your own
     Microsoft 365, etc.) — use the SMTP string they give you.
4. Default From: `HosPRO <ajay@hospro.co.uk>`
5. Finish install. The extension deploys a Cloud Function that watches the
   `mail` collection and sends everything written to it.

Test it: in Firestore, manually add a doc to `mail` with
`{ to: "yourself@…", message: { subject:"test", text:"hi" } }`. You should
get the email within a minute.

### 4. Edit the Discloser block

In `nda-common.js`, update `window.NDA_DISCLOSER` if any of the following
should differ from the defaults:

- `legalEntity` and `companyNo` — set these once the legal entity is
  confirmed (e.g. "HosPRO Ltd" and the company number). Until then it falls
  back to the trading name "HosPRO".
- `contactName`, `contactEmail` — if someone else will send and sign.

### 5. Set the admin access code

`window.NDA_ADMIN_CODE` in `nda-common.js`. Default is `3132`. This is a
client-side gate (good enough to keep casual visitors out, same pattern as
`entity/`). It is **not** a replacement for real authentication — do not
rely on it to protect signed PDFs in isolation.

### 6. (Optional) Switch to Firebase Auth

When you have a few NDAs in flight and want proper admin security:
1. Firebase Console → Authentication → turn on Email/Password or Google.
2. Create your own admin user.
3. Replace the client-side `NDA_ADMIN_CODE` gate with a Firebase Auth
   sign-in on `index.html`, `create.html` and `view.html` (sign.html should
   stay public).
4. Tighten `firestore-rules.txt` with the commented block at the bottom.

## How to use it

1. **Open** https://hospro.co.uk/nda/ → enter the admin code.
2. **New NDA** → fill in the recipient (name, title, company, email,
   address), pick the purpose and the term, preview, Send.
3. The recipient receives an email with an **Open and sign the NDA** button.
4. They open the link, scroll through the agreement, type their full name,
   draw a signature, tick the two confirmations and click **I agree and
   sign**.
5. Both parties immediately receive the signed PDF by email; it is also
   stored against the agreement in the admin dashboard.
6. From the dashboard you can **copy the link**, **re-send the email** or
   **withdraw** an NDA that has not yet been signed.

## What the signed PDF contains

- The full NDA text with all the details filled in.
- Two signature blocks: HosPRO (typed) and the recipient (their drawn
  signature plus typed name, title, date).
- A **Signature audit trail** page: reference, who it was sent to, when it
  was sent, viewed and signed, the signer's IP address and browser, and
  which NDA template version was used.

## The NDA itself

- English law, English courts jurisdiction (clause 13).
- One-way NDA (you disclose, they receive).
- Covers: platform, source code, architecture, databases, documentation,
  business, finances, customers, personal data, and the existence of the
  discussions themselves.
- Prohibits: copying, reverse engineering, decompiling, derivative works,
  circumvention, filing IP based on the Confidential Information, and
  poaching staff for 12 months.
- Standard carve-outs (public domain, independently developed, lawful third
  party, legal compulsion with notice).
- No licence or IP transfer; return or destroy on request; 3-year default
  term (adjustable per NDA); survival of key clauses.
- Injunctive relief available; UK GDPR / DPA 2018 clause.
- Electronic signatures and counterparts expressly permitted.

Reviewed against standard UK NDA drafting. For high-value or unusual deals
run it past your solicitor first — the template is in `nda-common.js` and
is easy to adjust.

## Storage model (Firestore)

```
nda_agreements/{id}
  id             — same as the doc id
  token          — 16-byte hex, required to view / sign
  status         — "sent" | "viewed" | "signed" | "declined"
  templateVersion
  disclosing     — snapshot of window.NDA_DISCLOSER at the time of send
  recipient      — { fullName, jobTitle, company, address, email }
  purpose        — text
  term           — "three (3) years" etc.
  createdAt      — serverTimestamp
  viewedAt       — serverTimestamp (first time the recipient opened the link)
  signedAt       — serverTimestamp
  signedAtIso    — ISO string, for the audit trail
  signature      — {
                    typedName,            // full name typed by the signer
                    confirmedEmail,       // email they confirmed on signing
                    dataUrl,              // PNG dataURL of the drawn signature
                    ip,                   // from api.ipify.org at sign time
                    userAgent             // browser UA
                   }

mail/{auto}      — writes consumed by the Trigger Email extension
```
