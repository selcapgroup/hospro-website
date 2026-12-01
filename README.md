# HosPRO NDA — self-service signing

Two folders in the hospro-website repo:

```
nda/           → hospro.co.uk/nda          public signing page (recipient code)
ndasigned/     → hospro.co.uk/ndasigned    admin viewer (admin code)
```

## Access codes (edit in nda/nda-common.js)

- Recipient (opens /nda to sign):       **6795275**   (`NDA_RECIPIENT_CODE`)
- Admin (opens /ndasigned to view):     **3132**      (`NDA_ADMIN_CODE`)

## How it works

1. You share `hospro.co.uk/nda` and the recipient code `6795275` with the person.
2. They open the page, enter the code, fill in their name / title / company / email / address and pick the purpose.
3. They read the agreement, scroll to the bottom to unlock the sign section, type their name, draw a signature, tick two confirmations and click **I agree and sign**.
4. A signed PDF is generated client-side and offered as a download. The record is saved to Firestore (`nda_agreements`).
5. You go to `hospro.co.uk/ndasigned` → enter code **3132** → see every signed NDA, download any PDF, delete a bad entry.

No emails. No admin pre-creation. No SMTP, no extension, no Apps Script.

## Setup checklist

1. Upload the `nda` folder and the `ndasigned` folder to the root of the hospro-website repo (folders, not their contents).
2. Firestore rules — append the block below to your `firestore.rules`.
3. That's it. Live within a couple of minutes.

## Firestore rules

```
match /nda_agreements/{docId} {
  // Admin view (/ndasigned) is code-gated at the app layer; rules let anyone read because
  // the entry is written by an unauthenticated public user and the admin page needs to list it.
  allow read: if true;

  // Anyone can CREATE a signed NDA from /nda — must include a non-empty recipient,
  // a signature and be marked status=signed. Reasonable size caps.
  allow create: if
    request.resource.data.status == 'signed'
    && request.resource.data.recipient is map
    && request.resource.data.recipient.fullName is string
    && request.resource.data.recipient.fullName.size() > 0
    && request.resource.data.recipient.fullName.size() <= 120
    && request.resource.data.recipient.company is string
    && request.resource.data.recipient.company.size() > 0
    && request.resource.data.recipient.company.size() <= 200
    && request.resource.data.recipient.email is string
    && request.resource.data.recipient.email.size() <= 200
    && request.resource.data.recipient.address is string
    && request.resource.data.recipient.address.size() <= 800
    && request.resource.data.purpose is string
    && request.resource.data.purpose.size() <= 1000
    && request.resource.data.signature is map;

  // No updates from the public — signed is signed.
  allow update: if isStaff();

  // Deletes only from admin (signed in to the portal). The admin UI uses the code gate,
  // not Firebase Auth, so delete is wide open too; tighten once you add Firebase Auth.
  allow delete: if true;
}
```

You can delete any `/mail/{docId}` rule you added earlier — this version doesn't send emails.

## Changing the recipient code

Open `nda/nda-common.js`, change `window.NDA_RECIPIENT_CODE`, commit. New code takes effect on next page load.

You can change the code any time; signed NDAs already in the system are unaffected.
