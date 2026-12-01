/* HosPRO NDA — shared config, template and helpers
   Live at: hospro.co.uk/nda/ */

/* ============================================================
   CONFIG — EDIT THESE THREE BLOCKS BEFORE GOING LIVE
   ============================================================ */

// 1) Firebase project. Point at whichever project you want to host NDA records in.
//    Simplest: reuse the Brandon Hall project you already run (brandonhall-7bdef)
//    or create a new project "hospro-nda". Values come from Firebase console
//    → Project settings → Your apps → Web app → Config.
window.NDA_FIREBASE = {
  apiKey:            "AIzaSyDnPWrPGInDRTCF1Go710XC_8_77l_72i0",
  authDomain:        "brandonhall-7bdef.firebaseapp.com",
  projectId:         "brandonhall-7bdef",
  storageBucket:     "brandonhall-7bdef.firebasestorage.app",
  messagingSenderId: "391317900568",
  appId:             "1:391317900568:web:643c9d6691f7f16d65226d"
};

// 2) Admin access code (same pattern as /entity). Client-side only;
//    enough to keep casual visitors out of the admin page.
window.NDA_ADMIN_CODE = "3132";

// 3) HosPRO party — appears in every NDA. Edit if the legal entity differs.
window.NDA_DISCLOSER = {
  tradingName:  "HosPRO",
  legalEntity:  "HosPRO",             // put the Ltd company name here when confirmed
  companyNo:    "",                   // e.g. "12345678" once set up, otherwise leave blank
  address:      "17 Hanover Square, London W1S 1BN, United Kingdom",
  contactName:  "Ajay Kawa",
  contactEmail: "ajay@hospro.co.uk",
  website:      "www.hospro.co.uk"
};

// Where signing links live. Keep as /nda/sign.html so GitHub Pages serves it.
window.NDA_SIGN_BASE = "https://hospro.co.uk/nda/sign.html";

/* ============================================================
   NDA TEMPLATE — UK one-way confidentiality agreement
   Any {{token}} is replaced at render time
   ============================================================ */

window.NDA_TEMPLATE = `
NON-DISCLOSURE AGREEMENT

This Agreement is made on {{date}}

BETWEEN:

(1) {{disclosing_name}} of {{disclosing_address}}{{disclosing_company_no}}
    (the "Disclosing Party"); and

(2) {{receiving_name}}{{receiving_title}} of {{receiving_company}}, {{receiving_address}}
    (the "Receiving Party").

Each a "Party" and together the "Parties".

1. BACKGROUND

1.1 The Disclosing Party has developed and owns a hotel operating platform and related
    intellectual property known as HosPRO (the "Platform"), including without limitation
    source code, architecture, databases, interfaces, documentation, workflows, operating
    data and know-how.

1.2 The Parties wish to enter into discussions in connection with {{purpose}}
    (the "Permitted Purpose").

1.3 To enable those discussions the Disclosing Party may disclose Confidential Information
    (as defined below) to the Receiving Party on the terms set out in this Agreement.

2. DEFINITIONS

2.1 "Confidential Information" means all information of any kind (whether or not marked
    as confidential) relating to the Platform or to the business, finances, customers,
    operations, plans, strategy, staff, suppliers, products or affairs of the Disclosing
    Party which is disclosed to or obtained by the Receiving Party (whether before or
    after the date of this Agreement) in connection with the Permitted Purpose. It
    includes, without limitation: source code, object code, scripts, algorithms, data
    models, database schemas, configuration, system architecture, deployment and
    infrastructure details, API designs, user interfaces and screens, technical
    documentation, training materials, product roadmaps, financial information,
    commercial terms, pricing, client and partner lists, personal data, and the
    existence and content of the discussions between the Parties.

2.2 "Representatives" means the Receiving Party's directors, officers, employees and
    professional advisers who have a genuine need to know the Confidential Information
    for the Permitted Purpose, and who are bound by written obligations of confidence
    at least as strict as those in this Agreement.

3. OBLIGATIONS OF THE RECEIVING PARTY

3.1 The Receiving Party shall:
    (a) keep the Confidential Information strictly confidential;
    (b) use the Confidential Information solely for the Permitted Purpose and for no
        other purpose whatsoever;
    (c) take at least the same degree of care to protect the Confidential Information
        as it takes to protect its own confidential information of a similar nature
        (and in any event no less than a reasonable degree of care);
    (d) not disclose or allow any part of the Confidential Information to be disclosed
        to any person other than its Representatives;
    (e) procure that each Representative to whom it discloses Confidential Information
        complies with this Agreement as if they were a party to it, and remain fully
        responsible for any breach by any of its Representatives.

3.2 The Receiving Party shall notify the Disclosing Party in writing as soon as it
    becomes aware of any actual or suspected unauthorised disclosure, copying or use
    of any Confidential Information.

4. RESTRICTIONS ON USE OF THE PLATFORM AND CODE

4.1 The Receiving Party shall not, without the Disclosing Party's prior written consent:
    (a) copy, reproduce, publish, distribute or create derivative works of any
        Confidential Information or any part of the Platform (including any source
        code, object code, user interface, documentation or screen designs);
    (b) reverse engineer, decompile, disassemble, modify, translate or otherwise
        attempt to derive the source code, algorithms, structure or internal workings
        of the Platform;
    (c) circumvent, remove or disable any security, authentication or access control
        measures of the Platform;
    (d) use the Confidential Information or the Platform to develop, procure,
        commission or assist the development of any competing product or service;
    (e) file or support the filing of any patent, trademark, design right or other
        intellectual property application based on or incorporating any Confidential
        Information;
    (f) solicit, recruit or offer employment or engagement to any employee, contractor
        or representative of the Disclosing Party for a period of twelve (12) months
        from the date of this Agreement.

5. PERMITTED DISCLOSURES

5.1 The obligations in clauses 3 and 4 do not apply to any Confidential Information
    which the Receiving Party can demonstrate:
    (a) is or becomes publicly available other than through a breach of this
        Agreement or of any other duty of confidence;
    (b) was lawfully in its possession before disclosure by the Disclosing Party,
        without any obligation of confidence;
    (c) is lawfully received from a third party without any obligation of confidence;
    (d) is independently developed by the Receiving Party without access to or use
        of any Confidential Information.

5.2 The Receiving Party may disclose Confidential Information to the extent required
    by law, by any court or regulator of competent jurisdiction, or by the rules of a
    recognised stock exchange, provided that (where lawful) it first notifies the
    Disclosing Party in writing and takes all reasonable steps to limit the scope of
    the disclosure and preserve the confidentiality of the information.

6. NO LICENCE OR ASSIGNMENT

6.1 All Confidential Information remains the property of the Disclosing Party. Nothing
    in this Agreement grants the Receiving Party any licence, right, title or interest
    (whether express, implied, by estoppel or otherwise) in or to the Platform, the
    Confidential Information or any intellectual property rights of the Disclosing
    Party, save for the limited right to use the Confidential Information for the
    Permitted Purpose on the terms of this Agreement.

7. RETURN OR DESTRUCTION

7.1 Upon the written request of the Disclosing Party, and in any event on termination
    of the discussions between the Parties, the Receiving Party shall promptly and at
    its own expense:
    (a) return to the Disclosing Party or destroy (at the Disclosing Party's option)
        all Confidential Information in its possession or control, in any form or
        medium; and
    (b) on request, certify in writing to the Disclosing Party that it has complied
        with this clause 7.

7.2 The Receiving Party may retain one (1) copy of the Confidential Information to the
    extent required by applicable law, regulation or bona fide internal records
    policy, provided that any such retained copy remains subject to this Agreement.

8. NO OBLIGATION TO PROCEED

8.1 Neither Party is obliged by this Agreement to disclose any particular information
    or to enter into any further agreement, transaction or relationship. Either Party
    may terminate the discussions at any time, for any reason, on written notice.

9. TERM AND SURVIVAL

9.1 This Agreement takes effect on the date first set out above and continues in force
    for {{term}} ("Term"), save that the obligations in clauses 3, 4, 6 and 7 shall
    survive termination of this Agreement and continue to apply to each item of
    Confidential Information for so long as it retains its confidential character.

10. REMEDIES

10.1 The Receiving Party acknowledges that damages alone may not be an adequate remedy
     for any breach of this Agreement by it, and that the Disclosing Party shall be
     entitled, without proof of special damage, to seek injunctive relief, specific
     performance or any other equitable remedy, in addition to any other remedy
     available to it under this Agreement or at law.

11. DATA PROTECTION

11.1 Each Party shall comply with its respective obligations under the UK General Data
     Protection Regulation and the Data Protection Act 2018 in connection with any
     personal data disclosed or received under this Agreement.

12. GENERAL

12.1 This Agreement constitutes the entire agreement between the Parties in relation
     to its subject matter and supersedes all prior discussions, correspondence and
     agreements on that subject matter.

12.2 No variation of this Agreement is valid unless in writing and signed by or on
     behalf of each Party.

12.3 No failure or delay by either Party in exercising any right or remedy shall
     operate as a waiver of that right or remedy.

12.4 If any provision of this Agreement is held to be invalid or unenforceable, it
     shall be severed and the remaining provisions shall continue in full force.

12.5 This Agreement does not create any partnership, agency or joint venture between
     the Parties.

12.6 This Agreement may be signed electronically and in counterparts, and each
     counterpart when signed shall be an original. Delivery by e-mail or through a
     signing platform shall be valid delivery for the purposes of this Agreement.

13. GOVERNING LAW AND JURISDICTION

13.1 This Agreement and any dispute or claim arising out of or in connection with it
     or its subject matter or formation (including non-contractual disputes or claims)
     is governed by and construed in accordance with the laws of England and Wales.

13.2 The Parties irrevocably agree that the courts of England and Wales have
     exclusive jurisdiction to settle any such dispute or claim.

SIGNED AS AN AGREEMENT:
`;

/* ============================================================
   HELPERS
   ============================================================ */

function ndaInitFirebase(){
  if(!window.firebase){
    throw new Error("Firebase SDK not loaded. Check the <script> tags in the HTML.");
  }
  if(!firebase.apps.length){
    firebase.initializeApp(window.NDA_FIREBASE);
  }
  return {
    db: firebase.firestore(),
    fv: firebase.firestore.FieldValue
  };
}

function ndaFmtDate(d){
  const dt = d instanceof Date ? d : (d && d.toDate ? d.toDate() : new Date(d));
  return dt.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
}
function ndaFmtDateTime(d){
  const dt = d instanceof Date ? d : (d && d.toDate ? d.toDate() : new Date(d));
  return dt.toLocaleString("en-GB",{day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"});
}

function ndaRender(agreement){
  const d  = window.NDA_DISCLOSER;
  const tr = {
    date: ndaFmtDate(agreement.createdAt || new Date()),
    disclosing_name: d.legalEntity || d.tradingName,
    disclosing_address: d.address,
    disclosing_company_no: d.companyNo ? " (company number " + d.companyNo + ")" : "",
    receiving_name: agreement.recipient.fullName,
    receiving_title: agreement.recipient.jobTitle ? ", " + agreement.recipient.jobTitle + "," : "",
    receiving_company: agreement.recipient.company,
    receiving_address: agreement.recipient.address,
    purpose: agreement.purpose,
    term: agreement.term
  };
  return window.NDA_TEMPLATE.replace(/\{\{(\w+)\}\}/g, (m,k)=> tr[k] ?? "");
}

function ndaRandomId(){
  const a = new Uint8Array(16);
  crypto.getRandomValues(a);
  return Array.from(a, b => b.toString(16).padStart(2,"0")).join("");
}

function ndaEscape(s){
  return (s==null?"":String(s)).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
}

/* Email documents written here are picked up by the Firebase
   "Trigger Email from Firestore" extension and sent via SMTP. */
async function ndaQueueEmail(db, to, subject, html){
  const d = window.NDA_DISCLOSER;
  await db.collection("mail").add({
    to: Array.isArray(to) ? to : [to],
    message: {
      subject,
      html,
      text: html.replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim()
    },
    from: `${d.tradingName} <${d.contactEmail}>`,
    replyTo: d.contactEmail
  });
}

/* Generate a PDF of the fully signed NDA and return a Blob */
async function ndaMakePdf(agreement){
  if(!window.jspdf) throw new Error("jsPDF not loaded");
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({unit:"mm",format:"a4"});
  const d = window.NDA_DISCLOSER;

  // Header block
  doc.setFont("helvetica","bold"); doc.setFontSize(18);
  doc.text(d.tradingName, 20, 22);
  doc.setFont("helvetica","normal"); doc.setFontSize(9);
  doc.text(d.address, 20, 28);
  doc.text(d.website, 20, 32.5);
  doc.setLineWidth(0.4); doc.line(20, 36, 190, 36);

  // Reference
  doc.setFontSize(9);
  doc.text("Reference: " + (agreement.id||"-"), 20, 42);
  doc.text("Status: SIGNED", 190, 42, {align:"right"});

  // Body text
  const body = ndaRender(agreement);
  doc.setFont("helvetica","normal"); doc.setFontSize(10);
  const lines = doc.splitTextToSize(body, 170);
  let y = 50;
  const pageH = 297, bottom = 275;
  for(const ln of lines){
    if(y > bottom){ doc.addPage(); y = 25; }
    doc.text(ln, 20, y); y += 4.6;
  }

  // Signature panel
  if(y > bottom - 70){ doc.addPage(); y = 25; }
  y += 6;
  doc.setDrawColor(200); doc.line(20, y, 190, y); y += 8;

  doc.setFont("helvetica","bold"); doc.setFontSize(11);
  doc.text("For " + (d.legalEntity || d.tradingName), 20, y);
  doc.text("For " + (agreement.recipient.company || agreement.recipient.fullName), 110, y);
  y += 5;

  // Disclosing signature block (typed)
  doc.setFont("helvetica","italic"); doc.setFontSize(14);
  doc.text(d.contactName, 20, y + 9);
  doc.setLineWidth(0.3); doc.line(20, y + 12, 95, y + 12);
  doc.setFont("helvetica","normal"); doc.setFontSize(9);
  doc.text("Name:  " + d.contactName, 20, y + 17);
  doc.text("Title: Director", 20, y + 22);
  doc.text("Date:  " + ndaFmtDate(agreement.createdAt || new Date()), 20, y + 27);

  // Receiving signature block (drawn or typed)
  if(agreement.signature?.dataUrl){
    try{ doc.addImage(agreement.signature.dataUrl, "PNG", 110, y, 70, 20); }catch(e){}
  } else {
    doc.setFont("helvetica","italic"); doc.setFontSize(14);
    doc.text(agreement.recipient.fullName, 110, y + 9);
  }
  doc.setLineWidth(0.3); doc.line(110, y + 22, 185, y + 22);
  doc.setFont("helvetica","normal"); doc.setFontSize(9);
  doc.text("Name:  " + agreement.recipient.fullName, 110, y + 27);
  if(agreement.recipient.jobTitle) doc.text("Title: " + agreement.recipient.jobTitle, 110, y + 32);
  doc.text("Date:  " + ndaFmtDate(agreement.signedAt), 110, y + (agreement.recipient.jobTitle?37:32));

  // Audit trail page
  doc.addPage();
  doc.setFont("helvetica","bold"); doc.setFontSize(12);
  doc.text("Signature audit trail", 20, 25);
  doc.setFont("helvetica","normal"); doc.setFontSize(9); y = 35;
  const trail = [
    ["Reference", agreement.id],
    ["Sent to",   `${agreement.recipient.fullName} <${agreement.recipient.email}>`],
    ["Sent on",   ndaFmtDateTime(agreement.createdAt)],
    ["Viewed on", agreement.viewedAt ? ndaFmtDateTime(agreement.viewedAt) : "—"],
    ["Signed on", agreement.signedAt ? ndaFmtDateTime(agreement.signedAt) : "—"],
    ["Signed by", agreement.signature?.typedName || agreement.recipient.fullName],
    ["IP address", agreement.signature?.ip || "—"],
    ["User agent", agreement.signature?.userAgent || "—"],
    ["NDA version", agreement.templateVersion || "1.0"],
  ];
  for(const [k,v] of trail){
    doc.setFont("helvetica","bold"); doc.text(k, 20, y);
    doc.setFont("helvetica","normal"); doc.text(doc.splitTextToSize(String(v||"—"), 115), 60, y);
    y += 6;
  }

  return doc.output("blob");
}

function ndaBlobToDataUrl(blob){
  return new Promise((res, rej)=>{
    const r = new FileReader();
    r.onload = ()=> res(r.result);
    r.onerror = ()=> rej(r.error);
    r.readAsDataURL(blob);
  });
}
