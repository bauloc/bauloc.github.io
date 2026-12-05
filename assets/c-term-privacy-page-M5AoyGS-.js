import{i as e,t}from"./c-react-CcnNsOSo.js";import{t as n}from"./c-jsx-runtime-DSUQuDuZ.js";import{_ as r,d as i,l as a,m as o,o as s,t as c}from"./c-button-2cxMCr1Q.js";import{t as l}from"./c-arrow-left-vSOREuSk.js";import{t as u}from"./c-arrow-right-CD4kChip.js";import{t as d}from"./c-calendar-days-Doe107C4.js";import{t as f}from"./c-check-DvIb15rb.js";import{w as p}from"./c-dialog-B9ZR6fYn.js";import{t as m}from"./c-eye--KFSBz0p.js";import{t as h}from"./c-file-text-C8LejBNR.js";import{c as ee,l as g,u as _}from"./c-card-D6udpi6M.js";import{t as v}from"./c-plus-puewT4jF.js";import{t as y}from"./c-smartphone-DqVHjQrw.js";import{a as te,c as ne,i as b,n as re,o as x,r as S,s as ie,t as ae}from"./c-alert-dialog-DBziE8wf.js";import{n as C,t as w}from"./c-label-cQKCrTMd.js";import{t as oe}from"./c-switch-CyCPyBoX.js";import{t as T}from"./c-toggle-Crelqfw-.js";import{t as E}from"./c-input-DW2bd7wX.js";import{a as se,i as ce,n as le,o as ue,r as de,t as fe}from"./c-sheet-CopUzyHO.js";import{t as pe}from"./c-textarea-C8DGzwb5.js";import{n as D,t as O}from"./c-page-header-CwF5kpbf.js";import{_ as k,g as A,h as j,m as M,n as me,p as N,r as he}from"./c-console-context-Dd2gV1SZ.js";import{t as P}from"./c-errors-cHzMiniK.js";import{t as F}from"./c-page-card-IUWtqS_9.js";var I=e(t(),1);function L(e){return`<style>
${e}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",sans-serif;font-size:16px;line-height:1.75;color:#334155;background:#f1f5f9}
.page-wrap{max-width:860px;margin:0 auto;background:#fff;min-height:100vh;box-shadow:0 0 0 1px #e2e8f0}
/* Header */
.page-header{background:linear-gradient(135deg,var(--hdr-a) 0%,var(--hdr-b) 100%);padding:52px 52px 44px}
.page-type-label{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--accent-mid);margin-bottom:12px}
.page-header h1{font-size:2.4rem;font-weight:800;color:#fff;line-height:1.15;letter-spacing:-.02em;margin-bottom:18px}
.header-meta{display:flex;flex-wrap:wrap;gap:4px 20px;font-size:13px;color:#94a3b8;margin-bottom:24px}
.sibling-btn{display:inline-flex;align-items:center;gap:7px;padding:8px 18px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:8px;color:#e2e8f0;font-size:13px;font-weight:600;text-decoration:none;transition:background .15s}
.sibling-btn:hover{background:rgba(255,255,255,.18);text-decoration:none}
.sibling-btn svg{opacity:.7}
/* Layout */
.layout-wrap{display:flex;align-items:flex-start}
.toc-col{width:210px;flex-shrink:0;position:sticky;top:0;max-height:100vh;overflow-y:auto;padding:36px 0 36px 28px;border-right:1px solid #e2e8f0}
.toc-label{font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#94a3b8;margin-bottom:14px;padding-left:10px}
.toc-list{list-style:none;display:flex;flex-direction:column;gap:1px}
.toc-list li a{display:block;font-size:12.5px;color:#64748b;text-decoration:none;padding:5px 10px;border-left:2px solid transparent;line-height:1.4;transition:color .12s,border-color .12s,background .12s;border-radius:0 4px 4px 0}
.toc-list li a:hover{color:var(--accent);border-left-color:var(--accent);background:var(--accent-dim)}
/* Content */
.content-col{flex:1;min-width:0;padding:48px 52px}
.intro-text{font-size:15.5px;color:#475569;margin-bottom:44px;padding-bottom:32px;border-bottom:1px solid #e2e8f0;line-height:1.8}
/* Sections */
.section-block{margin-bottom:52px;scroll-margin-top:24px}
.section-heading{display:flex;align-items:center;gap:14px;margin-bottom:16px}
.section-num{display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:8px;background:var(--accent);color:#fff;font-size:12px;font-weight:800;flex-shrink:0;letter-spacing:.02em}
.section-heading h2{font-size:1.05rem;font-weight:700;color:#1e293b;line-height:1.3}
.section-block p{font-size:15px;color:#475569;margin-bottom:12px;line-height:1.8}
.section-block p:last-child{margin-bottom:0}
.section-block strong{color:#1e293b;font-weight:600}
.section-block a{color:var(--accent);text-decoration:none}
.section-block a:hover{text-decoration:underline}
/* Pills */
.pill-list{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 16px}
.pill{display:inline-flex;align-items:center;gap:6px;padding:4px 13px;background:var(--accent-dim);border:1px solid var(--accent-mid);border-radius:99px;font-size:12.5px;font-weight:600;color:var(--accent-dark);white-space:nowrap}
.pill::before{content:'';width:5px;height:5px;border-radius:50%;background:var(--accent);flex-shrink:0}
/* Contact box */
.contact-box{background:var(--accent-dim);border:1px solid var(--accent-mid);border-left:4px solid var(--accent);border-radius:10px;padding:20px 24px;margin-top:14px}
.contact-box p{margin-bottom:6px !important;font-size:14.5px !important}
.contact-box p:last-child{margin-bottom:0 !important}
/* Callout */
.callout{background:#fffbeb;border:1px solid #fcd34d;border-left:4px solid #f59e0b;border-radius:8px;padding:16px 20px;margin-top:12px;font-size:14.5px;color:#78350f;line-height:1.7}
/* No data */
.no-data{font-size:15px;color:#64748b;font-style:italic;margin-top:4px}
/* Footer */
.page-footer{background:#f8fafc;border-top:1px solid #e2e8f0;padding:32px 52px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px}
.footer-left{font-size:13px;color:#64748b;line-height:1.7}
.footer-left a{color:var(--accent);text-decoration:none}
.footer-left a:hover{text-decoration:underline}
.footer-sibling{display:inline-flex;align-items:center;gap:7px;padding:8px 18px;background:var(--accent-dim);border:1px solid var(--accent-mid);border-radius:8px;color:var(--accent-dark);font-size:13px;font-weight:600;text-decoration:none}
.footer-sibling:hover{opacity:.85;text-decoration:none}
/* Responsive */
@media(max-width:768px){
  .page-header{padding:36px 24px 32px}
  .page-header h1{font-size:1.8rem}
  .toc-col{display:none}
  .content-col{padding:36px 24px}
  .page-footer{padding:24px}
}
@media(max-width:480px){
  .page-header{padding:28px 18px 24px}
  .page-header h1{font-size:1.5rem}
  .content-col{padding:24px 18px}
  .page-footer{padding:20px 18px;flex-direction:column;align-items:flex-start}
}
</style>`}function R(e){let t=k(e.website_url),n=`${B}/terms/${M(e.slug)}/`,r=L(`:root{--accent:#10b981;--accent-dark:#059669;--accent-dim:#ecfdf5;--accent-mid:#6ee7b7;--hdr-a:#0a1f18;--hdr-b:#052e16}`),i=`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`,a=e.data_collected&&e.data_collected.length>0?`<div class="pill-list">${e.data_collected.map(e=>`<span class="pill">${M(Object.hasOwn(U,e)?U[e]??e:e)}</span>`).join(``)}</div>`:`<p class="no-data">We do not collect any personal information from you.</p>`,o=e.third_party_services&&e.third_party_services.filter(Boolean).length>0?`<p>The App uses the following third-party services that may collect information:</p>
       <div class="pill-list">${e.third_party_services.filter(Boolean).map(e=>`<span class="pill">${M(e)}</span>`).join(``)}</div>
       <p>Each service operates under its own privacy policy governing the use of your information.</p>`:`<p>We do not use any third-party analytics, advertising, or tracking services.</p>`,s=e.children_under_13?`<div class="callout">This App is designed for children. We take children&#39;s privacy seriously and comply with the Children&#39;s Online Privacy Protection Act (COPPA) and applicable laws. We do not knowingly collect personal information from children under 13 without verifiable parental consent. If you believe we have collected information from a child without proper consent, please contact us immediately.</div>`:`<p>The App is not directed to children under the age of 13. We do not knowingly collect personal information from children under 13. If we learn that we have collected such information, we will delete it promptly.</p>`;return`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Privacy Policy — ${M(e.app_name)}</title>
  ${r}
</head>
<body>
<div class="page-wrap">

  <header class="page-header">
    <div class="page-type-label">Privacy Policy</div>
    <h1>${M(e.app_name)}</h1>
    <div class="header-meta">
      <span>Effective: ${j(e.effective_date)}</span>
      <span>Last Updated: ${j(e.last_updated||e.effective_date)}</span>
    </div>
    <a class="sibling-btn" href="${n}">${i} View Terms of Service</a>
  </header>

  <div class="layout-wrap">
    <nav class="toc-col">
      <div class="toc-label">On this page</div>
      <ol class="toc-list">
        <li><a href="#s1">Information We Collect</a></li>
        <li><a href="#s2">How We Use It</a></li>
        <li><a href="#s3">Information Sharing</a></li>
        <li><a href="#s4">Third-Party Services</a></li>
        <li><a href="#s5">Data Security</a></li>
        <li><a href="#s6">Data Retention</a></li>
        <li><a href="#s7">Children's Privacy</a></li>
        <li><a href="#s8">Your Rights</a></li>
        <li><a href="#s9">Changes to Policy</a></li>
        <li><a href="#s10">Contact Us</a></li>
      </ol>
    </nav>

    <main class="content-col">
      <p class="intro-text">This Privacy Policy describes how <strong>${M(e.developer_name)}</strong> ("we," "us," or "our") collects, uses, and protects your information when you use the <strong>${M(e.app_name)}</strong> mobile application ("the App").</p>

      <div class="section-block" id="s1">
        <div class="section-heading"><span class="section-num">01</span><h2>Information We Collect</h2></div>
        ${a}
      </div>

      <div class="section-block" id="s2">
        <div class="section-heading"><span class="section-num">02</span><h2>How We Use Your Information</h2></div>
        <p>${M(e.data_used_for)}</p>
      </div>

      <div class="section-block" id="s3">
        <div class="section-heading"><span class="section-num">03</span><h2>Information Sharing</h2></div>
        <p>We do not sell, trade, or otherwise transfer your personal information to outside parties except as described in this policy. We may share information with trusted third parties who assist us in operating the App, provided those parties agree to keep this information confidential.</p>
      </div>

      <div class="section-block" id="s4">
        <div class="section-heading"><span class="section-num">04</span><h2>Third-Party Services</h2></div>
        ${o}
      </div>

      <div class="section-block" id="s5">
        <div class="section-heading"><span class="section-num">05</span><h2>Data Security</h2></div>
        <p>We implement appropriate technical and organizational measures to protect your information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure.</p>
      </div>

      <div class="section-block" id="s6">
        <div class="section-heading"><span class="section-num">06</span><h2>Data Retention</h2></div>
        <p>We retain your information for as long as necessary to provide the services offered by the App, or as required by law. You may request deletion of your data at any time by contacting us.</p>
      </div>

      <div class="section-block" id="s7">
        <div class="section-heading"><span class="section-num">07</span><h2>Children's Privacy</h2></div>
        ${s}
      </div>

      <div class="section-block" id="s8">
        <div class="section-heading"><span class="section-num">08</span><h2>Your Rights</h2></div>
        <p>Depending on your location, you may have the right to access, correct, or delete personal information we hold about you. To exercise these rights, please contact us at <a href="mailto:${M(e.contact_email)}">${M(e.contact_email)}</a>.</p>
      </div>

      <div class="section-block" id="s9">
        <div class="section-heading"><span class="section-num">09</span><h2>Changes to This Policy</h2></div>
        <p>We may update this Privacy Policy from time to time. We will notify you of significant changes by updating the "Last Updated" date. Please review this policy periodically.</p>
      </div>

      <div class="section-block" id="s10">
        <div class="section-heading"><span class="section-num">10</span><h2>Contact Us</h2></div>
        <p>If you have any questions about this Privacy Policy, please contact us:</p>
        <div class="contact-box">
          <p><strong>${M(e.developer_name)}</strong></p>
          <p>Email: <a href="mailto:${M(e.contact_email)}">${M(e.contact_email)}</a></p>
          ${t?`<p>Website: <a href="${M(t)}">${M(t)}</a></p>`:``}
          <p>${M(e.country)}</p>
        </div>
      </div>
    </main>
  </div>

  <footer class="page-footer">
    <div class="footer-left">
      <strong>${M(e.developer_name)}</strong> &bull; ${M(e.country)}
      ${t?`<br><a href="${M(t)}">${M(t)}</a>`:``}
    </div>
    <a class="footer-sibling" href="${n}">${i} Terms of Service</a>
  </footer>

</div>
</body>
</html>`}function z(e){let t=k(e.website_url),n=`${B}/privacy/${M(e.slug)}/`,r=L(`:root{--accent:#4f6ef7;--accent-dark:#3a57e8;--accent-dim:#eef2ff;--accent-mid:#a5b4fc;--hdr-a:#0f172a;--hdr-b:#1e1b4b}`),i=`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;return`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Terms of Service — ${M(e.app_name)}</title>
  ${r}
</head>
<body>
<div class="page-wrap">

  <header class="page-header">
    <div class="page-type-label">Terms of Service</div>
    <h1>${M(e.app_name)}</h1>
    <div class="header-meta">
      <span>Effective: ${j(e.effective_date)}</span>
      <span>Last Updated: ${j(e.last_updated||e.effective_date)}</span>
    </div>
    <a class="sibling-btn" href="${n}">${i} View Privacy Policy</a>
  </header>

  <div class="layout-wrap">
    <nav class="toc-col">
      <div class="toc-label">On this page</div>
      <ol class="toc-list">
        <li><a href="#s1">Acceptance of Terms</a></li>
        <li><a href="#s2">Description of App</a></li>
        <li><a href="#s3">Use of App</a></li>
        <li><a href="#s4">Intellectual Property</a></li>
        <li><a href="#s5">User Accounts</a></li>
        <li><a href="#s6">Limitation of Liability</a></li>
        <li><a href="#s7">Disclaimer of Warranties</a></li>
        <li><a href="#s8">Changes to Terms</a></li>
        <li><a href="#s9">Governing Law</a></li>
        <li><a href="#s10">Contact</a></li>
      </ol>
    </nav>

    <main class="content-col">
      <p class="intro-text">These Terms of Service govern your use of <strong>${M(e.app_name)}</strong>, operated by <strong>${M(e.developer_name)}</strong>. By downloading, installing, or using the App you agree to these terms.</p>

      <div class="section-block" id="s1">
        <div class="section-heading"><span class="section-num">01</span><h2>Acceptance of Terms</h2></div>
        <p>By downloading, installing, or using <strong>${M(e.app_name)}</strong> ("the App"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the App.</p>
      </div>

      <div class="section-block" id="s2">
        <div class="section-heading"><span class="section-num">02</span><h2>Description of the App</h2></div>
        <p>${M(e.app_description)}</p>
      </div>

      <div class="section-block" id="s3">
        <div class="section-heading"><span class="section-num">03</span><h2>Use of the App</h2></div>
        <p>You agree to use the App only for lawful purposes and in a way that does not infringe the rights of others or restrict their use and enjoyment of the App. You must not misuse the App by knowingly introducing viruses or other malicious material.</p>
      </div>

      <div class="section-block" id="s4">
        <div class="section-heading"><span class="section-num">04</span><h2>Intellectual Property</h2></div>
        <p>The App and its original content, features, and functionality are owned by <strong>${M(e.developer_name)}</strong> and are protected by applicable intellectual property laws. You may not copy, modify, distribute, sell, or lease any part of the App without prior written permission.</p>
      </div>

      <div class="section-block" id="s5">
        <div class="section-heading"><span class="section-num">05</span><h2>User Accounts</h2></div>
        ${e.has_account_creation?`<p>You may need to create an account to use certain features of the App. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.</p>`:`<p>The App does not require you to create an account. You can use all features without registering.</p>`}
      </div>

      <div class="section-block" id="s6">
        <div class="section-heading"><span class="section-num">06</span><h2>Limitation of Liability</h2></div>
        <p>To the maximum extent permitted by applicable law, <strong>${M(e.developer_name)}</strong> shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of, or inability to use, the App.</p>
      </div>

      <div class="section-block" id="s7">
        <div class="section-heading"><span class="section-num">07</span><h2>Disclaimer of Warranties</h2></div>
        <p>The App is provided "as is" and "as available" without any warranties of any kind, either express or implied. We do not warrant that the App will be uninterrupted, error-free, or free of viruses or other harmful components.</p>
      </div>

      <div class="section-block" id="s8">
        <div class="section-heading"><span class="section-num">08</span><h2>Changes to Terms</h2></div>
        <p>We reserve the right to modify these Terms of Service at any time. We will notify you of significant changes by updating the "Last Updated" date. Your continued use of the App after changes are posted constitutes your acceptance of the updated terms.</p>
      </div>

      <div class="section-block" id="s9">
        <div class="section-heading"><span class="section-num">09</span><h2>Governing Law</h2></div>
        <p>These Terms shall be governed by and construed in accordance with the laws of ${M(e.country)}, without regard to its conflict of law provisions.</p>
      </div>

      <div class="section-block" id="s10">
        <div class="section-heading"><span class="section-num">10</span><h2>Contact</h2></div>
        <p>If you have any questions about these Terms of Service, please contact us:</p>
        <div class="contact-box">
          <p><strong>${M(e.developer_name)}</strong></p>
          <p>Email: <a href="mailto:${M(e.contact_email)}">${M(e.contact_email)}</a></p>
          ${t?`<p>Website: <a href="${M(t)}">${M(t)}</a></p>`:``}
          <p>${M(e.country)}</p>
        </div>
      </div>
    </main>
  </div>

  <footer class="page-footer">
    <div class="footer-left">
      <strong>${M(e.developer_name)}</strong> &bull; ${M(e.country)}
      ${t?`<br><a href="${M(t)}">${M(t)}</a>`:``}
    </div>
    <a class="footer-sibling" href="${n}">${i} Privacy Policy</a>
  </footer>

</div>
</body>
</html>`}var B=`https://bauloc.github.io`,V=`data/term-privacy/db.json`,ge=`data/term-privacy/pages/`,H=/^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$/,_e=[`name`,`email`,`location`,`device_info`,`usage_data`,`camera`,`microphone`,`contacts`,`payment`],U={name:`User name`,email:`Email address`,location:`Location data`,device_info:`Device information and identifiers`,usage_data:`App usage data and analytics`,camera:`Camera access`,microphone:`Microphone access`,contacts:`Contact list`,payment:`Payment information`},W=e=>`${B}/terms/${e}/`,G=e=>`${B}/privacy/${e}/`,K=e=>`${ge}${e}.json`;function q(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}var J=(e,t=``)=>typeof e==`string`?e:t,Y=e=>Array.isArray(e)?e.filter(e=>typeof e==`string`):[];function ve(e){let t=Y(e);return(t.includes(`both`)?[`ios`,`android`]:t).filter(e=>e===`ios`||e===`android`)}function ye(e){let t=JSON.parse(e);if(!q(t)||!Array.isArray(t.entries))throw Error(`${V} is not a page index (no "entries" list)`);return{version:typeof t.version==`number`?t.version:1,...typeof t.updated_at==`string`?{updated_at:t.updated_at}:{},entries:t.entries.filter(q).map(e=>{let t=J(e.slug);return{slug:t,app_name:J(e.app_name,t),created_at:J(e.created_at),updated_at:J(e.updated_at),terms_url:J(e.terms_url,W(t)),privacy_url:J(e.privacy_url,G(t)),platform:ve(e.platform)}})}}function be(e){let t=JSON.parse(e);if(!q(t))throw Error(`Page data is not an object`);return{slug:J(t.slug),app_name:J(t.app_name),developer_name:J(t.developer_name),developer_email:J(t.developer_email),website_url:J(t.website_url),platform:ve(t.platform),app_description:J(t.app_description),effective_date:J(t.effective_date),last_updated:J(t.last_updated),data_collected:Y(t.data_collected),data_used_for:J(t.data_used_for),third_party_services:Y(t.third_party_services),has_account_creation:t.has_account_creation===!0,children_under_13:t.children_under_13===!0,contact_email:J(t.contact_email),country:J(t.country,`Vietnam`),created_at:J(t.created_at),updated_at:J(t.updated_at)}}function xe(e){return{slug:``,app_name:``,developer_name:`PLSOFT`,developer_email:`loc.plsoft@gmail.com`,website_url:``,platform:[],app_description:``,effective_date:e,data_collected:[],data_used_for:``,third_party_services:[],has_account_creation:!1,children_under_13:!1,contact_email:`loc.plsoft@gmail.com`,country:`Vietnam`}}function Se(e){return e.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).replace(/đ/g,`d`).replace(/Đ/g,`D`).toLowerCase().trim().replace(/[^a-z0-9\s-]/g,``).replace(/\s+/g,`-`).replace(/-+/g,`-`).replace(/^-|-$/g,``)}var X=a({en:{appName:`App Name is required`,slug:`URL Slug is required`,slugPattern:`URL Slug may use only a–z, 0–9 and inner hyphens, at most 64 characters`,platform:`Platform is required`,appDescription:`App Description is required`,developerName:`Developer Name is required`,developerEmail:`Developer Email is required`,website:`Website must start with http:// or https://`,country:`Country is required`,date:`Effective Date is required`,dateValid:`Effective Date must be a valid date`,dataUsedFor:`Data usage description is required`,contactEmail:`Contact email is required`,deleted:e=>`"${e}" was deleted after you opened it, so nothing was published. Close this and check the list.`,changed:e=>`"${e}" was changed elsewhere after you opened it, so nothing was published. Close this and open it again to edit the latest version.`},vi:{appName:`Cần nhập tên ứng dụng`,slug:`Cần nhập slug`,slugPattern:`Slug chỉ gồm a–z, 0–9 và dấu gạch nối ở giữa, tối đa 64 ký tự`,platform:`Cần chọn nền tảng`,appDescription:`Cần nhập mô tả ứng dụng`,developerName:`Cần nhập tên nhà phát triển`,developerEmail:`Cần nhập email nhà phát triển`,website:`Website phải bắt đầu bằng http:// hoặc https://`,country:`Cần nhập quốc gia`,date:`Cần nhập ngày hiệu lực`,dateValid:`Ngày hiệu lực không hợp lệ`,dataUsedFor:`Cần mô tả cách dùng dữ liệu`,contactEmail:`Cần nhập email liên hệ`,deleted:e=>`"${e}" đã bị xóa sau khi bạn mở, nên chưa đăng gì cả. Hãy đóng lại và kiểm tra danh sách.`,changed:e=>`"${e}" đã được sửa ở nơi khác sau khi bạn mở, nên chưa đăng gì cả. Hãy đóng lại rồi mở lại để sửa bản mới nhất.`}});function Ce(e,t=o()){let n=X[t],r=[];e.app_name.trim()||r.push(n.appName),e.slug.trim()?H.test(e.slug)||r.push(n.slugPattern):r.push(n.slug),e.platform.length===0&&r.push(n.platform),e.app_description.trim()||r.push(n.appDescription),e.developer_name.trim()||r.push(n.developerName),e.developer_email.trim()||r.push(n.developerEmail);let i=e.website_url.trim();return i&&!/^https?:\/\//i.test(i)&&r.push(n.website),e.country.trim()||r.push(n.country),e.effective_date?A(e.effective_date)||r.push(n.dateValid):r.push(n.date),r}function we(e,t=o()){let n=X[t],r=[];return e.data_used_for.trim()||r.push(n.dataUsedFor),e.contact_email.trim()||r.push(n.contactEmail),r}function Te(e){return{...e,slug:e.slug.trim(),app_name:e.app_name.trim(),developer_name:e.developer_name.trim(),developer_email:e.developer_email.trim(),website_url:e.website_url.trim(),app_description:e.app_description.trim(),data_used_for:e.data_used_for.trim(),contact_email:e.contact_email.trim(),country:e.country.trim(),third_party_services:e.third_party_services.map(e=>e.trim()).filter(Boolean)}}function Ee(e,t,n,r){let i=Te(n?{...e,slug:n.slug}:e),a=n?.created_at||r,o={slug:i.slug,app_name:i.app_name,developer_name:i.developer_name,developer_email:i.developer_email,website_url:i.website_url,platform:i.platform,app_description:i.app_description,effective_date:i.effective_date,last_updated:i.effective_date,data_collected:i.data_collected,data_used_for:i.data_used_for,third_party_services:i.third_party_services,has_account_creation:i.has_account_creation,children_under_13:i.children_under_13,contact_email:i.contact_email,country:i.country,created_at:a,updated_at:r},s={slug:o.slug,app_name:o.app_name,created_at:a,updated_at:r,terms_url:W(o.slug),privacy_url:G(o.slug),platform:o.platform},c=t.entries.filter(e=>e.slug!==o.slug),l=t.entries.findIndex(e=>e.slug===o.slug)>=0?t.entries.map(e=>e.slug===o.slug?s:e):[s,...c],u={...t,entries:l,updated_at:r};return{writes:[{path:K(o.slug),content:JSON.stringify(o,null,2)},{path:V,content:JSON.stringify(u,null,2)},{path:`terms/${o.slug}/index.html`,content:z(o)},{path:`privacy/${o.slug}/index.html`,content:R(o)}],deletes:[],message:`${n?`Update`:`Add`} term & privacy: ${o.slug}`,db:u}}function De(e,t,n,r,i=o()){return r===null||!t.entries.some(t=>t.slug===e)?X[i].deleted(e):r===n?null:X[i].changed(e)}function Oe(e,t,n){let r={...t,entries:t.entries.filter(t=>t.slug!==e),updated_at:n};return{writes:[{path:V,content:JSON.stringify(r,null,2)}],deletes:[K(e),`terms/${e}/index.html`,`privacy/${e}/index.html`],message:`Delete term & privacy: ${e}`,db:r}}var Z=n(),ke=()=>new Date().toISOString().split(`T`)[0]??``,Ae={version:1,entries:[]};function Q({id:e,label:t,required:n,hint:r,children:i}){return(0,Z.jsxs)(`div`,{className:`grid gap-2`,children:[(0,Z.jsxs)(w,{htmlFor:e,children:[t,n&&(0,Z.jsx)(`span`,{className:`text-destructive`,children:`*`})]}),i,r!==void 0&&(0,Z.jsx)(`div`,{className:`text-muted-foreground text-xs`,children:r})]})}function $({title:e,children:t}){return(0,Z.jsxs)(`section`,{className:`grid gap-4`,children:[(0,Z.jsx)(`h3`,{className:`text-muted-foreground border-b pb-2 text-xs font-semibold tracking-wider uppercase`,children:e}),t]})}function je({step:e}){let t=i(N).sheet,n=[{n:1,title:t.general,sub:t.generalSub},{n:2,title:t.privacyDetails,sub:t.privacyDetailsSub}];return(0,Z.jsx)(`ol`,{className:`bg-muted/40 flex items-center gap-3 border-y px-6 py-3`,children:n.map((t,n)=>{let r=t.n===e,i=t.n<e;return(0,Z.jsxs)(`li`,{className:`flex flex-1 items-center gap-3`,children:[n>0&&(0,Z.jsx)(`span`,{"aria-hidden":`true`,className:`bg-border -ml-1 h-px w-6 shrink-0`}),(0,Z.jsx)(`span`,{className:s(`grid size-7 shrink-0 place-items-center rounded-full text-xs font-semibold`,r&&`bg-primary text-primary-foreground`,i&&`bg-success text-white`,!r&&!i&&`bg-muted text-muted-foreground border`),children:i?(0,Z.jsx)(f,{className:`size-4`}):t.n}),(0,Z.jsxs)(`span`,{className:`leading-tight`,children:[(0,Z.jsx)(`span`,{className:s(`block text-sm font-medium`,!r&&`text-muted-foreground`),children:t.title}),(0,Z.jsx)(`span`,{className:`text-muted-foreground block text-xs`,children:t.sub})]})]},t.n)})})}function Me(e){let t=URL.createObjectURL(new Blob([e],{type:`text/html`}));window.open(t,`_blank`,`noopener`),window.setTimeout(()=>{URL.revokeObjectURL(t)},6e4)}function Ne({editing:e,onClose:t,onIndex:n}){let{repo:a,openSettings:o}=me(),s=i(N),d=s.sheet,h=r(),[g,v]=(0,I.useState)(()=>xe(ke())),[y,te]=(0,I.useState)(null),ne=(0,I.useRef)(``),[b,re]=(0,I.useState)(e!==null),[x,S]=(0,I.useState)(1),[ie,ae]=(0,I.useState)(!1),[D,O]=(0,I.useState)([]),[k,A]=(0,I.useState)(null),j=k!==null&&k===a,[M,F]=(0,I.useState)(!1),L=(0,I.useRef)(null);(0,I.useEffect)(()=>{L.current?.scrollTo({top:0})},[x]);let[R,z]=(0,I.useState)(0),B=e=>{O(e),e.length>0&&z(e=>e+1)};(0,I.useLayoutEffect)(()=>{R>0&&L.current?.scrollTo({top:0,behavior:`smooth`})},[R]);let ge=(0,I.useEffectEvent)((e,n)=>{a.read(K(e)).then(t=>{if(!n())return;if(t===null)throw Error(d.noAnswers(e));let r=be(t);ne.current=t,te(r),v({...r,third_party_services:r.third_party_services.map((e,t)=>t===0?e:` ${e}`)}),re(!1)}).catch(e=>{n()&&(P(d.loadFailed,e,o),t())})});(0,I.useEffect)(()=>{if(e===null)return;let t=!0;return ge(e,()=>t),()=>{t=!1}},[e]);let H=(e,t)=>{v(n=>({...n,[e]:t})),O([])},U=(e,t)=>{H(`platform`,t?[...g.platform,e]:g.platform.filter(t=>t!==e))},q=(e,t)=>{H(`data_collected`,t?[...g.data_collected,e]:g.data_collected.filter(t=>t!==e))},J=()=>{let e=Ce(g,h);B(e),e.length===0&&S(2)},Y=e=>{let t=Ee(g,Ae,y,new Date().toISOString()).writes.find(t=>t.path.startsWith(`${e}/`));t&&Me(t.content)},ve=async()=>{let e=[...Ce(g,h),...we(g,h)];if(B(e),A(null),e.length>0)return;let r=a;F(!0);let i=p.loading(y?d.updating:d.publishing);try{let e=await a.head(),r=await a.read(V,e);if(r===null)throw Error(d.indexMissingNothingPublished(V));let o=ye(r);if(y===null){let t=g.slug.trim();if(o.entries.some(e=>e.slug===t)||await a.read(K(t),e)!==null){p.dismiss(i),S(1),B([d.slugTaken(t)]);return}}else{let t=await a.read(K(y.slug),e),r=De(y.slug,o,ne.current,t,h);if(r!==null){p.dismiss(i),n(o),B([r]);return}}let c=Ee(g,o,y,new Date().toISOString());await a.commit({...c,parent:e});let l=y?.slug??g.slug.trim();p.success(y?d.updated:d.published,{id:i,description:(0,Z.jsx)(`span`,{children:d.liveSoon({terms:(0,Z.jsx)(`a`,{className:`underline`,href:W(l),target:`_blank`,rel:`noopener noreferrer`,children:s.pages.terms}),privacy:(0,Z.jsx)(`a`,{className:`underline`,href:G(l),target:`_blank`,rel:`noopener noreferrer`,children:s.pages.privacy})})}),duration:8e3}),n(c.db),t()}catch(e){e instanceof he?(p.dismiss(i),A(r),z(e=>e+1)):P(d.publishFailed,e,o,i)}finally{F(!1)}},X=g.slug.trim()||`slug`;return(0,Z.jsx)(fe,{open:!0,onOpenChange:e=>{!e&&!M&&t()},children:(0,Z.jsxs)(le,{className:`w-full gap-0 p-0 sm:max-w-xl`,children:[(0,Z.jsxs)(se,{className:`px-6 pt-6 pb-4`,children:[(0,Z.jsx)(ue,{className:`text-lg`,children:y?d.editTitle:d.newTitle}),(0,Z.jsxs)(de,{children:[y?d.editDescription(y.slug):d.newDescription,d.answersInEnglish&&` ${d.answersInEnglish}`]})]}),(0,Z.jsx)(je,{step:x}),(0,Z.jsxs)(`div`,{ref:L,className:`flex-1 overflow-y-auto px-6 py-6`,children:[(D.length>0||j)&&(0,Z.jsxs)(`div`,{role:`alert`,className:`border-destructive/30 bg-destructive/5 text-destructive mb-6 flex gap-3 rounded-lg border p-3 text-sm`,children:[(0,Z.jsx)(ee,{className:`mt-0.5 size-4 shrink-0`}),(0,Z.jsxs)(`div`,{className:`flex-1 space-y-2`,children:[(0,Z.jsxs)(`ul`,{className:`list-inside space-y-0.5`,children:[j&&(0,Z.jsx)(`li`,{children:d.tokenRefused}),D.map(e=>(0,Z.jsx)(`li`,{children:e},e))]}),j&&(0,Z.jsx)(c,{size:`sm`,variant:`outline`,onClick:o,children:s.updateToken})]})]}),b?(0,Z.jsx)(`div`,{className:`space-y-4`,"aria-label":s.loading,children:[0,1,2,3].map(e=>(0,Z.jsx)(C,{className:`h-9 w-full`},e))}):x===1?(0,Z.jsxs)(`div`,{className:`grid gap-8`,children:[(0,Z.jsxs)($,{title:d.app,children:[(0,Z.jsx)(Q,{id:`tp-app-name`,label:d.appName,required:!0,children:(0,Z.jsx)(E,{id:`tp-app-name`,placeholder:d.appNamePlaceholder,value:g.app_name,onChange:e=>{let t=e.target.value;v(e=>({...e,app_name:t,slug:y||ie?e.slug:Se(t)})),O([])}})}),(0,Z.jsx)(Q,{id:`tp-slug`,label:d.slug,required:!0,hint:y?d.slugFixed:(0,Z.jsxs)(`span`,{className:`font-mono`,children:[`bauloc.github.io/terms/`,(0,Z.jsx)(`b`,{className:`text-foreground`,children:X}),`/ · /privacy/`,(0,Z.jsx)(`b`,{className:`text-foreground`,children:X}),`/`]}),children:(0,Z.jsx)(E,{id:`tp-slug`,placeholder:`my-awesome-app`,value:g.slug,disabled:y!==null,className:`font-mono`,onChange:e=>{ae(!0),H(`slug`,e.target.value)}})}),(0,Z.jsx)(Q,{label:d.platform,required:!0,children:(0,Z.jsx)(`div`,{className:`flex gap-2`,children:[`ios`,`android`].map(e=>(0,Z.jsx)(T,{variant:`outline`,pressed:g.platform.includes(e),onPressedChange:t=>{U(e,t)},className:`data-[state=on]:border-primary px-4`,children:e===`ios`?`iOS`:`Android`},e))})}),(0,Z.jsx)(Q,{id:`tp-desc`,label:d.appDescription,required:!0,children:(0,Z.jsx)(pe,{id:`tp-desc`,rows:3,placeholder:d.appDescriptionPlaceholder,value:g.app_description,onChange:e=>{H(`app_description`,e.target.value)}})})]}),(0,Z.jsx)($,{title:d.developer,children:(0,Z.jsxs)(`div`,{className:`grid gap-4 sm:grid-cols-2`,children:[(0,Z.jsx)(Q,{id:`tp-dev-name`,label:d.name,required:!0,children:(0,Z.jsx)(E,{id:`tp-dev-name`,value:g.developer_name,onChange:e=>{H(`developer_name`,e.target.value)}})}),(0,Z.jsx)(Q,{id:`tp-dev-email`,label:d.email,required:!0,children:(0,Z.jsx)(E,{id:`tp-dev-email`,type:`email`,value:g.developer_email,onChange:e=>{H(`developer_email`,e.target.value)}})}),(0,Z.jsx)(Q,{id:`tp-website`,label:d.website,children:(0,Z.jsx)(E,{id:`tp-website`,type:`url`,placeholder:d.websitePlaceholder,value:g.website_url,onChange:e=>{H(`website_url`,e.target.value)}})}),(0,Z.jsx)(Q,{id:`tp-country`,label:d.country,required:!0,children:(0,Z.jsx)(E,{id:`tp-country`,value:g.country,onChange:e=>{H(`country`,e.target.value)}})})]})}),(0,Z.jsx)($,{title:d.effectiveDate,children:(0,Z.jsx)(Q,{id:`tp-date`,label:d.date,required:!0,children:(0,Z.jsx)(E,{id:`tp-date`,type:`date`,className:`w-48`,max:`9999-12-31`,value:g.effective_date,onChange:e=>{H(`effective_date`,e.target.value)}})})})]}):(0,Z.jsxs)(`div`,{className:`grid gap-8`,children:[(0,Z.jsxs)($,{title:d.dataCollection,children:[(0,Z.jsx)(Q,{label:d.dataCollected,hint:d.dataCollectedHint,children:(0,Z.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:_e.map(e=>(0,Z.jsx)(T,{size:`sm`,variant:`outline`,pressed:g.data_collected.includes(e),onPressedChange:t=>{q(e,t)},className:`data-[state=on]:border-primary rounded-full px-3`,children:d.data[e]},e))})}),(0,Z.jsx)(Q,{id:`tp-used-for`,label:d.dataUsedFor,required:!0,children:(0,Z.jsx)(pe,{id:`tp-used-for`,rows:3,placeholder:d.dataUsedForPlaceholder,value:g.data_used_for,onChange:e=>{H(`data_used_for`,e.target.value)}})}),(0,Z.jsx)(Q,{id:`tp-third`,label:d.thirdParty,hint:d.thirdPartyHint,children:(0,Z.jsx)(E,{id:`tp-third`,placeholder:d.thirdPartyPlaceholder,value:g.third_party_services.join(`,`),onChange:e=>{H(`third_party_services`,e.target.value.split(`,`))}})})]}),(0,Z.jsx)($,{title:d.appSettings,children:[[`has_account_creation`,d.accountCreation],[`children_under_13`,d.children]].map(([e,t])=>(0,Z.jsxs)(`div`,{className:`flex items-center justify-between gap-4`,children:[(0,Z.jsx)(w,{htmlFor:`tp-${e}`,className:`font-normal`,children:t}),(0,Z.jsx)(oe,{id:`tp-${e}`,checked:g[e],onCheckedChange:t=>{H(e,t)}})]},e))}),(0,Z.jsx)($,{title:d.contact,children:(0,Z.jsx)(Q,{id:`tp-contact`,label:d.contactEmail,required:!0,children:(0,Z.jsx)(E,{id:`tp-contact`,type:`email`,value:g.contact_email,onChange:e=>{H(`contact_email`,e.target.value)}})})}),(0,Z.jsx)($,{title:d.preview,children:(0,Z.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,Z.jsxs)(c,{variant:`outline`,size:`sm`,onClick:()=>{Y(`terms`)},children:[(0,Z.jsx)(m,{}),` `,d.termsOfService]}),(0,Z.jsxs)(c,{variant:`outline`,size:`sm`,onClick:()=>{Y(`privacy`)},children:[(0,Z.jsx)(m,{}),` `,d.privacyPolicy]})]})})]})]}),(0,Z.jsxs)(ce,{className:`flex-row justify-end gap-2 border-t px-6 py-4`,children:[(0,Z.jsx)(c,{variant:`outline`,disabled:M,onClick:t,children:s.cancel}),x===2&&(0,Z.jsxs)(c,{variant:`outline`,disabled:M,onClick:()=>{O([]),S(1)},children:[(0,Z.jsx)(l,{}),` `,d.back]}),x===1?(0,Z.jsxs)(c,{disabled:b,onClick:J,children:[d.next,` `,(0,Z.jsx)(u,{})]}):(0,Z.jsxs)(c,{disabled:M,onClick:()=>{ve()},children:[M?(0,Z.jsx)(_,{className:`animate-spin`}):(0,Z.jsx)(f,{}),y?d.savePublish:d.publish]})]})]})})}async function Pe(e){try{let t=await e(V);return t===null?{status:`missing`}:{status:`ready`,db:ye(t)}}catch(e){return{status:`failed`,message:e instanceof Error?e.message:null,auth:e instanceof he}}}function Fe(){let{repo:e,openSettings:t}=me(),n=i(N),r=n.pages,[a,o]=(0,I.useState)({status:`loading`}),[s,l]=(0,I.useState)(null),[u,f]=(0,I.useState)(null),[m,_]=(0,I.useState)(!1);(0,I.useEffect)(()=>{let t=!0;return Pe(t=>e.read(t)).then(e=>{t&&o(e)}),()=>{t=!1}},[e]);let w=()=>{o({status:`loading`}),Pe(t=>e.read(t)).then(o)},oe=(0,I.useCallback)(()=>{l(null)},[]),T=async n=>{_(!0);let i=p.loading(r.deleting(n.app_name));try{let t=await e.head(),a=await e.read(V,t);if(a===null)throw Error(r.indexMissingNothingDeleted(V));let s=ye(a);if(!s.entries.some(e=>e.slug===n.slug)){o({status:`ready`,db:s}),p.info(r.alreadyDeleted,{id:i,description:r.alreadyDeletedDetail(n.app_name)});return}let c=Oe(n.slug,s,new Date().toISOString());await e.commit({...c,parent:t}),o({status:`ready`,db:c.db}),p.success(r.deleted,{id:i,description:r.deletedDetail(n.app_name)})}catch(e){P(r.deleteFailed,e,t,i)}finally{_(!1)}},E=a.status===`ready`?a.db.entries:[],se=E.map(e=>e.updated_at).sort().at(-1);return(0,Z.jsxs)(`div`,{className:`space-y-6`,children:[(0,Z.jsx)(O,{title:n.module.termPrivacy.title,description:n.module.termPrivacy.description,actions:(0,Z.jsxs)(c,{disabled:a.status!==`ready`||m,onClick:()=>{l({editing:null})},children:[(0,Z.jsx)(v,{}),` `,r.newPage]})}),a.status===`loading`&&(0,Z.jsxs)(`div`,{className:`grid gap-4 md:grid-cols-3`,"aria-label":n.loading,children:[[0,1,2].map(e=>(0,Z.jsx)(C,{className:`h-28 rounded-xl`},e)),(0,Z.jsx)(C,{className:`h-44 rounded-xl md:col-span-3`})]}),(a.status===`missing`||a.status===`failed`)&&(0,Z.jsxs)(`div`,{className:`border-destructive/30 bg-destructive/5 flex flex-col items-start gap-3 rounded-xl border p-5 sm:flex-row sm:items-center`,children:[(0,Z.jsx)(ee,{className:`text-destructive size-5 shrink-0`}),(0,Z.jsxs)(`div`,{className:`flex-1 text-sm`,children:[(0,Z.jsx)(`p`,{className:`font-medium`,children:a.status===`missing`?r.indexMissing:r.loadFailed}),(0,Z.jsx)(`p`,{className:`text-muted-foreground mt-0.5`,children:a.status===`missing`?r.indexMissingDetail(`data/term-privacy/db.json`):a.message??n.unknownError})]}),a.status===`failed`&&a.auth?(0,Z.jsx)(c,{variant:`outline`,onClick:t,children:n.updateToken}):(0,Z.jsxs)(c,{variant:`outline`,onClick:w,children:[(0,Z.jsx)(g,{}),` `,r.retry]})]}),a.status===`ready`&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`div`,{className:`grid gap-4 sm:grid-cols-3`,children:[(0,Z.jsx)(D,{label:r.apps,value:E.length,hint:r.pagesLive(E.length*2),icon:(0,Z.jsx)(h,{})}),(0,Z.jsx)(D,{label:r.platforms,value:(0,Z.jsxs)(`span`,{children:[E.filter(e=>e.platform.includes(`ios`)).length,(0,Z.jsx)(`span`,{className:`text-muted-foreground text-base font-normal`,children:` iOS · `}),E.filter(e=>e.platform.includes(`android`)).length,(0,Z.jsx)(`span`,{className:`text-muted-foreground text-base font-normal`,children:` Android`})]}),icon:(0,Z.jsx)(y,{})}),(0,Z.jsx)(D,{label:r.lastPublished,value:se&&n.date(se.split(`T`)[0]??``)||`—`,hint:r.goLive,icon:(0,Z.jsx)(d,{})})]}),E.length===0?(0,Z.jsxs)(`div`,{className:`flex flex-col items-center rounded-xl border border-dashed px-6 py-16 text-center`,children:[(0,Z.jsx)(`div`,{className:`bg-primary/10 text-primary grid size-12 place-items-center rounded-full`,children:(0,Z.jsx)(h,{className:`size-6`})}),(0,Z.jsx)(`h2`,{className:`mt-4 font-semibold`,children:r.empty}),(0,Z.jsx)(`p`,{className:`text-muted-foreground mt-1 max-w-sm text-sm`,children:r.emptyDetail}),(0,Z.jsxs)(c,{className:`mt-6`,onClick:()=>{l({editing:null})},children:[(0,Z.jsx)(v,{}),` `,r.createFirst]})]}):(0,Z.jsx)(`div`,{className:`grid gap-4 lg:grid-cols-2`,children:E.map(e=>(0,Z.jsx)(F,{entry:e,busy:m,onEdit:()=>{l({editing:e.slug})},onDelete:()=>{f(e)}},e.slug))})]}),s!==null&&(0,Z.jsx)(Ne,{editing:s.editing,onClose:oe,onIndex:e=>{o({status:`ready`,db:e})}},s.editing??`(new)`),(0,Z.jsx)(ae,{open:u!==null,onOpenChange:e=>{e||f(null)},children:(0,Z.jsxs)(b,{children:[(0,Z.jsxs)(ie,{children:[(0,Z.jsx)(ne,{children:r.deleteTitle(u?.app_name??``)}),(0,Z.jsx)(te,{children:r.deleteDetail})]}),(0,Z.jsxs)(x,{children:[(0,Z.jsx)(S,{children:n.cancel}),(0,Z.jsx)(re,{variant:`destructive`,onClick:()=>{u&&T(u)},children:r.delete})]})]})})]})}export{Fe as t};