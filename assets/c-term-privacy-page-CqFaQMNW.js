import{i as e,t}from"./c-react-CcnNsOSo.js";import{t as n}from"./c-jsx-runtime-DSUQuDuZ.js";import{c as r,d as i,g as a,p as o,t as s,y as c}from"./c-button-Cw3qDSN2.js";import{t as l}from"./c-arrow-left-FtUizP-P.js";import{t as u}from"./c-arrow-right-D_EWOQGf.js";import{t as d}from"./c-calendar-days-p0ohc3lC.js";import{n as f,t as p}from"./c-date-picker-B-qB4Smm.js";import{t as m}from"./c-check-BaT6kC_Y.js";import{$ as h,J as g,r as _}from"./c-layout-2dgDO8yr.js";import{t as v}from"./c-eye-BXJ9S2gU.js";import{t as y}from"./c-file-text-DCZ2PBkI.js";import{d as ee,r as b,t as te}from"./c-spinner-CvDI5H26.js";import{a as x,c as S,i as C,n as ne,o as re,r as w,s as T,t as ie}from"./c-form-sheet-BvTm9jWI.js";import{t as E}from"./c-plus-coyaV94m.js";import{t as ae}from"./c-smartphone-BYsU9E57.js";import{r as D,s as O,u as k}from"./c-dropdown-menu-CQi_U3jq.js";import{f as A,o as oe,t as se}from"./c-field-BbvIBuwq.js";import{t as ce}from"./c-switch-CAP1_XMF.js";import{t as le}from"./c-toggle-DPA74WdQ.js";import{t as ue}from"./c-textarea-BXYox5a1.js";import{r as de,t as fe}from"./c-value-field-GccHb3mB.js";import{t as pe}from"./c-skeleton-BwFiof2P.js";import{_ as j,g as M,h as N,m as P,n as me,p as F,r as he}from"./c-console-context-CRAvfiWj.js";import{i as I,n as L,r as R,t as ge}from"./c-module-states-BmvWvWei.js";import{t as z}from"./c-errors-FgE4rMct.js";import{t as B}from"./c-platform-badge-Bt-D3cte.js";var V=e(t(),1);function H(e){return`<style>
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
</style>`}function _e(e){let t=j(e.website_url),n=`${U}/terms/${P(e.slug)}/`,r=H(`:root{--accent:#10b981;--accent-dark:#059669;--accent-dim:#ecfdf5;--accent-mid:#6ee7b7;--hdr-a:#0a1f18;--hdr-b:#052e16}`),i=`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`,a=e.data_collected&&e.data_collected.length>0?`<div class="pill-list">${e.data_collected.map(e=>`<span class="pill">${P(Object.hasOwn(xe,e)?xe[e]??e:e)}</span>`).join(``)}</div>`:`<p class="no-data">We do not collect any personal information from you.</p>`,o=e.third_party_services&&e.third_party_services.filter(Boolean).length>0?`<p>The App uses the following third-party services that may collect information:</p>
       <div class="pill-list">${e.third_party_services.filter(Boolean).map(e=>`<span class="pill">${P(e)}</span>`).join(``)}</div>
       <p>Each service operates under its own privacy policy governing the use of your information.</p>`:`<p>We do not use any third-party analytics, advertising, or tracking services.</p>`,s=e.children_under_13?`<div class="callout">This App is designed for children. We take children&#39;s privacy seriously and comply with the Children&#39;s Online Privacy Protection Act (COPPA) and applicable laws. We do not knowingly collect personal information from children under 13 without verifiable parental consent. If you believe we have collected information from a child without proper consent, please contact us immediately.</div>`:`<p>The App is not directed to children under the age of 13. We do not knowingly collect personal information from children under 13. If we learn that we have collected such information, we will delete it promptly.</p>`;return`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Privacy Policy — ${P(e.app_name)}</title>
  ${r}
</head>
<body>
<div class="page-wrap">

  <header class="page-header">
    <div class="page-type-label">Privacy Policy</div>
    <h1>${P(e.app_name)}</h1>
    <div class="header-meta">
      <span>Effective: ${N(e.effective_date)}</span>
      <span>Last Updated: ${N(e.last_updated||e.effective_date)}</span>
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
      <p class="intro-text">This Privacy Policy describes how <strong>${P(e.developer_name)}</strong> ("we," "us," or "our") collects, uses, and protects your information when you use the <strong>${P(e.app_name)}</strong> mobile application ("the App").</p>

      <div class="section-block" id="s1">
        <div class="section-heading"><span class="section-num">01</span><h2>Information We Collect</h2></div>
        ${a}
      </div>

      <div class="section-block" id="s2">
        <div class="section-heading"><span class="section-num">02</span><h2>How We Use Your Information</h2></div>
        <p>${P(e.data_used_for)}</p>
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
        <p>Depending on your location, you may have the right to access, correct, or delete personal information we hold about you. To exercise these rights, please contact us at <a href="mailto:${P(e.contact_email)}">${P(e.contact_email)}</a>.</p>
      </div>

      <div class="section-block" id="s9">
        <div class="section-heading"><span class="section-num">09</span><h2>Changes to This Policy</h2></div>
        <p>We may update this Privacy Policy from time to time. We will notify you of significant changes by updating the "Last Updated" date. Please review this policy periodically.</p>
      </div>

      <div class="section-block" id="s10">
        <div class="section-heading"><span class="section-num">10</span><h2>Contact Us</h2></div>
        <p>If you have any questions about this Privacy Policy, please contact us:</p>
        <div class="contact-box">
          <p><strong>${P(e.developer_name)}</strong></p>
          <p>Email: <a href="mailto:${P(e.contact_email)}">${P(e.contact_email)}</a></p>
          ${t?`<p>Website: <a href="${P(t)}">${P(t)}</a></p>`:``}
          <p>${P(e.country)}</p>
        </div>
      </div>
    </main>
  </div>

  <footer class="page-footer">
    <div class="footer-left">
      <strong>${P(e.developer_name)}</strong> &bull; ${P(e.country)}
      ${t?`<br><a href="${P(t)}">${P(t)}</a>`:``}
    </div>
    <a class="footer-sibling" href="${n}">${i} Terms of Service</a>
  </footer>

</div>
</body>
</html>`}function ve(e){let t=j(e.website_url),n=`${U}/privacy/${P(e.slug)}/`,r=H(`:root{--accent:#4f6ef7;--accent-dark:#3a57e8;--accent-dim:#eef2ff;--accent-mid:#a5b4fc;--hdr-a:#0f172a;--hdr-b:#1e1b4b}`),i=`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;return`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Terms of Service — ${P(e.app_name)}</title>
  ${r}
</head>
<body>
<div class="page-wrap">

  <header class="page-header">
    <div class="page-type-label">Terms of Service</div>
    <h1>${P(e.app_name)}</h1>
    <div class="header-meta">
      <span>Effective: ${N(e.effective_date)}</span>
      <span>Last Updated: ${N(e.last_updated||e.effective_date)}</span>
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
      <p class="intro-text">These Terms of Service govern your use of <strong>${P(e.app_name)}</strong>, operated by <strong>${P(e.developer_name)}</strong>. By downloading, installing, or using the App you agree to these terms.</p>

      <div class="section-block" id="s1">
        <div class="section-heading"><span class="section-num">01</span><h2>Acceptance of Terms</h2></div>
        <p>By downloading, installing, or using <strong>${P(e.app_name)}</strong> ("the App"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the App.</p>
      </div>

      <div class="section-block" id="s2">
        <div class="section-heading"><span class="section-num">02</span><h2>Description of the App</h2></div>
        <p>${P(e.app_description)}</p>
      </div>

      <div class="section-block" id="s3">
        <div class="section-heading"><span class="section-num">03</span><h2>Use of the App</h2></div>
        <p>You agree to use the App only for lawful purposes and in a way that does not infringe the rights of others or restrict their use and enjoyment of the App. You must not misuse the App by knowingly introducing viruses or other malicious material.</p>
      </div>

      <div class="section-block" id="s4">
        <div class="section-heading"><span class="section-num">04</span><h2>Intellectual Property</h2></div>
        <p>The App and its original content, features, and functionality are owned by <strong>${P(e.developer_name)}</strong> and are protected by applicable intellectual property laws. You may not copy, modify, distribute, sell, or lease any part of the App without prior written permission.</p>
      </div>

      <div class="section-block" id="s5">
        <div class="section-heading"><span class="section-num">05</span><h2>User Accounts</h2></div>
        ${e.has_account_creation?`<p>You may need to create an account to use certain features of the App. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.</p>`:`<p>The App does not require you to create an account. You can use all features without registering.</p>`}
      </div>

      <div class="section-block" id="s6">
        <div class="section-heading"><span class="section-num">06</span><h2>Limitation of Liability</h2></div>
        <p>To the maximum extent permitted by applicable law, <strong>${P(e.developer_name)}</strong> shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of, or inability to use, the App.</p>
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
        <p>These Terms shall be governed by and construed in accordance with the laws of ${P(e.country)}, without regard to its conflict of law provisions.</p>
      </div>

      <div class="section-block" id="s10">
        <div class="section-heading"><span class="section-num">10</span><h2>Contact</h2></div>
        <p>If you have any questions about these Terms of Service, please contact us:</p>
        <div class="contact-box">
          <p><strong>${P(e.developer_name)}</strong></p>
          <p>Email: <a href="mailto:${P(e.contact_email)}">${P(e.contact_email)}</a></p>
          ${t?`<p>Website: <a href="${P(t)}">${P(t)}</a></p>`:``}
          <p>${P(e.country)}</p>
        </div>
      </div>
    </main>
  </div>

  <footer class="page-footer">
    <div class="footer-left">
      <strong>${P(e.developer_name)}</strong> &bull; ${P(e.country)}
      ${t?`<br><a href="${P(t)}">${P(t)}</a>`:``}
    </div>
    <a class="footer-sibling" href="${n}">${i} Privacy Policy</a>
  </footer>

</div>
</body>
</html>`}var U=`https://bauloc.github.io`,W=`data/term-privacy/db.json`,ye=`data/term-privacy/pages/`,G=/^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$/,be=[`name`,`email`,`location`,`device_info`,`usage_data`,`camera`,`microphone`,`contacts`,`payment`],xe={name:`User name`,email:`Email address`,location:`Location data`,device_info:`Device information and identifiers`,usage_data:`App usage data and analytics`,camera:`Camera access`,microphone:`Microphone access`,contacts:`Contact list`,payment:`Payment information`},Se=e=>`${U}/terms/${e}/`,K=e=>`${U}/privacy/${e}/`,q=e=>`${ye}${e}.json`;function J(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}var Y=(e,t=``)=>typeof e==`string`?e:t,X=e=>Array.isArray(e)?e.filter(e=>typeof e==`string`):[];function Ce(e){let t=X(e);return(t.includes(`both`)?[`ios`,`android`]:t).filter(e=>e===`ios`||e===`android`)}function Z(e){let t=JSON.parse(e);if(!J(t)||!Array.isArray(t.entries))throw Error(`${W} is not a page index (no "entries" list)`);return{version:typeof t.version==`number`?t.version:1,...typeof t.updated_at==`string`?{updated_at:t.updated_at}:{},entries:t.entries.filter(J).map(e=>{let t=Y(e.slug);return{slug:t,app_name:Y(e.app_name,t),created_at:Y(e.created_at),updated_at:Y(e.updated_at),terms_url:Y(e.terms_url,Se(t)),privacy_url:Y(e.privacy_url,K(t)),platform:Ce(e.platform)}})}}function we(e){let t=JSON.parse(e);if(!J(t))throw Error(`Page data is not an object`);return{slug:Y(t.slug),app_name:Y(t.app_name),developer_name:Y(t.developer_name),developer_email:Y(t.developer_email),website_url:Y(t.website_url),platform:Ce(t.platform),app_description:Y(t.app_description),effective_date:Y(t.effective_date),last_updated:Y(t.last_updated),data_collected:X(t.data_collected),data_used_for:Y(t.data_used_for),third_party_services:X(t.third_party_services),has_account_creation:t.has_account_creation===!0,children_under_13:t.children_under_13===!0,contact_email:Y(t.contact_email),country:Y(t.country,`Vietnam`),created_at:Y(t.created_at),updated_at:Y(t.updated_at)}}function Te(e){return{slug:``,app_name:``,developer_name:`PLSOFT`,developer_email:`loc.plsoft@gmail.com`,website_url:``,platform:[],app_description:``,effective_date:e,data_collected:[],data_used_for:``,third_party_services:[],has_account_creation:!1,children_under_13:!1,contact_email:`loc.plsoft@gmail.com`,country:`Vietnam`}}function Ee(e){return e.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).replace(/đ/g,`d`).replace(/Đ/g,`D`).toLowerCase().trim().replace(/[^a-z0-9\s-]/g,``).replace(/\s+/g,`-`).replace(/-+/g,`-`).replace(/^-|-$/g,``)}var Q=i({en:{appName:`App Name is required`,slug:`URL Slug is required`,slugPattern:`URL Slug may use only a–z, 0–9 and inner hyphens, at most 64 characters`,platform:`Platform is required`,appDescription:`App Description is required`,developerName:`Developer Name is required`,developerEmail:`Developer Email is required`,website:`Website must start with http:// or https://`,country:`Country is required`,date:`Effective Date is required`,dateValid:`Effective Date must be a valid date`,dataUsedFor:`Data usage description is required`,contactEmail:`Contact email is required`,deleted:e=>`"${e}" was deleted after you opened it, so nothing was published. Close this and check the list.`,changed:e=>`"${e}" was changed elsewhere after you opened it, so nothing was published. Close this and open it again to edit the latest version.`},vi:{appName:`Cần nhập tên ứng dụng`,slug:`Cần nhập slug`,slugPattern:`Slug chỉ gồm a–z, 0–9 và dấu gạch nối ở giữa, tối đa 64 ký tự`,platform:`Cần chọn nền tảng`,appDescription:`Cần nhập mô tả ứng dụng`,developerName:`Cần nhập tên nhà phát triển`,developerEmail:`Cần nhập email nhà phát triển`,website:`Website phải bắt đầu bằng http:// hoặc https://`,country:`Cần nhập quốc gia`,date:`Cần nhập ngày hiệu lực`,dateValid:`Ngày hiệu lực không hợp lệ`,dataUsedFor:`Cần mô tả cách dùng dữ liệu`,contactEmail:`Cần nhập email liên hệ`,deleted:e=>`"${e}" đã bị xóa sau khi bạn mở, nên chưa đăng gì cả. Hãy đóng lại và kiểm tra danh sách.`,changed:e=>`"${e}" đã được sửa ở nơi khác sau khi bạn mở, nên chưa đăng gì cả. Hãy đóng lại rồi mở lại để sửa bản mới nhất.`}});function De(e,t=a()){let n=Q[t],r=[];e.app_name.trim()||r.push(n.appName),e.slug.trim()?G.test(e.slug)||r.push(n.slugPattern):r.push(n.slug),e.platform.length===0&&r.push(n.platform),e.app_description.trim()||r.push(n.appDescription),e.developer_name.trim()||r.push(n.developerName),e.developer_email.trim()||r.push(n.developerEmail);let i=e.website_url.trim();return i&&!/^https?:\/\//i.test(i)&&r.push(n.website),e.country.trim()||r.push(n.country),e.effective_date?M(e.effective_date)||r.push(n.dateValid):r.push(n.date),r}function Oe(e,t=a()){let n=Q[t],r=[];return e.data_used_for.trim()||r.push(n.dataUsedFor),e.contact_email.trim()||r.push(n.contactEmail),r}function ke(e){return{...e,slug:e.slug.trim(),app_name:e.app_name.trim(),developer_name:e.developer_name.trim(),developer_email:e.developer_email.trim(),website_url:e.website_url.trim(),app_description:e.app_description.trim(),data_used_for:e.data_used_for.trim(),contact_email:e.contact_email.trim(),country:e.country.trim(),third_party_services:e.third_party_services.map(e=>e.trim()).filter(Boolean)}}function Ae(e,t,n,r){let i=ke(n?{...e,slug:n.slug}:e),a=n?.created_at||r,o={slug:i.slug,app_name:i.app_name,developer_name:i.developer_name,developer_email:i.developer_email,website_url:i.website_url,platform:i.platform,app_description:i.app_description,effective_date:i.effective_date,last_updated:i.effective_date,data_collected:i.data_collected,data_used_for:i.data_used_for,third_party_services:i.third_party_services,has_account_creation:i.has_account_creation,children_under_13:i.children_under_13,contact_email:i.contact_email,country:i.country,created_at:a,updated_at:r},s={slug:o.slug,app_name:o.app_name,created_at:a,updated_at:r,terms_url:Se(o.slug),privacy_url:K(o.slug),platform:o.platform},c=t.entries.filter(e=>e.slug!==o.slug),l=t.entries.findIndex(e=>e.slug===o.slug)>=0?t.entries.map(e=>e.slug===o.slug?s:e):[s,...c],u={...t,entries:l,updated_at:r};return{writes:[{path:q(o.slug),content:JSON.stringify(o,null,2)},{path:W,content:JSON.stringify(u,null,2)},{path:`terms/${o.slug}/index.html`,content:ve(o)},{path:`privacy/${o.slug}/index.html`,content:_e(o)}],deletes:[],message:`${n?`Update`:`Add`} term & privacy: ${o.slug}`,db:u}}function je(e,t,n,r,i=a()){return r===null||!t.entries.some(t=>t.slug===e)?Q[i].deleted(e):r===n?null:Q[i].changed(e)}function Me(e,t,n){let r={...t,entries:t.entries.filter(t=>t.slug!==e),updated_at:n};return{writes:[{path:W,content:JSON.stringify(r,null,2)}],deletes:[q(e),`terms/${e}/index.html`,`privacy/${e}/index.html`],message:`Delete term & privacy: ${e}`,db:r}}var $=n();function Ne({kind:e,url:t}){let n=o(F).pages,r=e===`terms`?n.terms:n.privacy;return(0,$.jsx)(fe,{tag:(0,$.jsx)(`span`,{className:`inline-block w-14 [&:lang(vi)]:w-20`,children:r}),copy:{text:t,label:n.copyUrl(r)},children:(0,$.jsx)(de,{href:t,children:t.replace(/^https:\/\//,``)})})}function Pe({entry:e,busy:t,onEdit:n,onDelete:r}){let i=o(F),a=i.pages,s=i.date(e.created_at.split(`T`)[0]??``);return(0,$.jsxs)(re,{title:e.app_name,titleHint:e.app_name,meta:(0,$.jsx)(T,{items:[(0,$.jsx)(B,{platforms:e.platform},`p`),s]}),menuLabel:a.actionsFor(e.app_name),menu:(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(D,{disabled:t,onSelect:n,children:[(0,$.jsx)(S,{}),` `,a.edit]}),(0,$.jsx)(D,{asChild:!0,children:(0,$.jsxs)(`a`,{href:e.terms_url,target:`_blank`,rel:`noopener noreferrer`,children:[(0,$.jsx)(h,{}),` `,a.openTerms]})}),(0,$.jsx)(D,{asChild:!0,children:(0,$.jsxs)(`a`,{href:e.privacy_url,target:`_blank`,rel:`noopener noreferrer`,children:[(0,$.jsx)(h,{}),` `,a.openPrivacy]})}),(0,$.jsx)(O,{}),(0,$.jsxs)(D,{variant:`destructive`,disabled:t,onSelect:r,children:[(0,$.jsx)(k,{}),` `,a.delete]})]}),children:[(0,$.jsx)(Ne,{kind:`terms`,url:e.terms_url}),(0,$.jsx)(Ne,{kind:`privacy`,url:e.privacy_url})]})}var Fe=()=>f(new Date),Ie={version:1,entries:[]};function Le({step:e}){let t=o(F).sheet,n=[{n:1,title:t.general,sub:t.generalSub},{n:2,title:t.privacyDetails,sub:t.privacyDetailsSub}];return(0,$.jsx)(`ol`,{className:`bg-muted/40 flex items-center gap-3 border-b px-6 py-3`,children:n.map((t,n)=>{let i=t.n===e,a=t.n<e;return(0,$.jsxs)(`li`,{className:`flex flex-1 items-center gap-3`,children:[n>0&&(0,$.jsx)(`span`,{"aria-hidden":`true`,className:`bg-border -ml-1 h-px w-6 shrink-0`}),(0,$.jsx)(`span`,{className:r(`grid size-7 shrink-0 place-items-center rounded-full text-xs font-semibold`,i&&`bg-primary text-primary-foreground`,a&&`border-success/30 bg-success/10 text-success-foreground border`,!i&&!a&&`bg-muted text-muted-foreground border`),children:a?(0,$.jsx)(m,{className:`size-4`}):t.n}),(0,$.jsxs)(`span`,{className:`leading-tight`,children:[(0,$.jsx)(`span`,{className:r(`block text-sm font-medium`,!i&&`text-muted-foreground`),children:t.title}),(0,$.jsx)(`span`,{className:`text-muted-foreground block text-xs`,children:t.sub})]})]},t.n)})})}function Re(e){let t=URL.createObjectURL(new Blob([e],{type:`text/html`}));window.open(t,`_blank`,`noopener`),window.setTimeout(()=>{URL.revokeObjectURL(t)},6e4)}function ze({editing:e,onClose:t,onIndex:n}){let{repo:r,openSettings:i}=me(),a=o(F),d=a.sheet,f=c(),[h,_]=(0,V.useState)(()=>Te(Fe())),[y,ee]=(0,V.useState)(null),b=(0,V.useRef)(``),[S,re]=(0,V.useState)(e!==null),[T,E]=(0,V.useState)(1),[ae,D]=(0,V.useState)(!1),[O,k]=(0,V.useState)([]),[de,fe]=(0,V.useState)(null),j=de!==null&&de===r,[M,N]=(0,V.useState)(!1),P=(0,V.useRef)(null);(0,V.useEffect)(()=>{P.current?.scrollTo({top:0})},[T]);let[I,L]=(0,V.useState)(0),R=e=>{k(e),e.length>0&&L(e=>e+1)};(0,V.useLayoutEffect)(()=>{I>0&&P.current?.scrollTo({top:0,behavior:`smooth`})},[I]);let ge=(0,V.useEffectEvent)((e,n)=>{r.read(q(e)).then(t=>{if(!n())return;if(t===null)throw Error(d.noAnswers(e));let r=we(t);b.current=t,ee(r),_({...r,third_party_services:r.third_party_services.map((e,t)=>t===0?e:` ${e}`)}),re(!1)}).catch(e=>{n()&&(z(d.loadFailed,e,i),t())})});(0,V.useEffect)(()=>{if(e===null)return;let t=!0;return ge(e,()=>t),()=>{t=!1}},[e]);let B=(e,t)=>{_(n=>({...n,[e]:t})),k([])},H=(e,t)=>{B(`platform`,t?[...h.platform,e]:h.platform.filter(t=>t!==e))},_e=(e,t)=>{B(`data_collected`,t?[...h.data_collected,e]:h.data_collected.filter(t=>t!==e))},ve=()=>{let e=De(h,f);R(e),e.length===0&&E(2)},U=e=>{let t=Ae(h,Ie,y,new Date().toISOString()).writes.find(t=>t.path.startsWith(`${e}/`));t&&Re(t.content)},ye=async()=>{let e=[...De(h,f),...Oe(h,f)];if(R(e),fe(null),e.length>0)return;let o=r;N(!0);let s=g.loading(y?d.updating:d.publishing);try{let e=await r.head(),i=await r.read(W,e);if(i===null)throw Error(d.indexMissingNothingPublished(W));let o=Z(i);if(y===null){let t=h.slug.trim();if(o.entries.some(e=>e.slug===t)||await r.read(q(t),e)!==null){g.dismiss(s),E(1),R([d.slugTaken(t)]);return}}else{let t=await r.read(q(y.slug),e),i=je(y.slug,o,b.current,t,f);if(i!==null){g.dismiss(s),n(o),R([i]);return}}let c=Ae(h,o,y,new Date().toISOString());await r.commit({...c,parent:e});let l=y?.slug??h.slug.trim();g.success(y?d.updated:d.published,{id:s,description:(0,$.jsx)(`span`,{children:d.liveSoon({terms:(0,$.jsx)(`a`,{className:`underline`,href:Se(l),target:`_blank`,rel:`noopener noreferrer`,children:a.pages.terms}),privacy:(0,$.jsx)(`a`,{className:`underline`,href:K(l),target:`_blank`,rel:`noopener noreferrer`,children:a.pages.privacy})})}),duration:8e3}),n(c.db),t()}catch(e){e instanceof he?(g.dismiss(s),fe(o),L(e=>e+1)):z(d.publishFailed,e,i,s)}finally{N(!1)}},G=h.slug.trim()||`slug`;return(0,$.jsxs)(x,{title:y?d.editTitle:d.newTitle,description:(0,$.jsxs)($.Fragment,{children:[y?d.editDescription(y.slug):d.newDescription,d.answersInEnglish&&` ${d.answersInEnglish}`]}),busy:M,onClose:t,bodyRef:P,between:(0,$.jsx)(Le,{step:T}),footer:(0,$.jsxs)(ie,{children:[(0,$.jsx)(s,{variant:`outline`,disabled:M,onClick:t,children:a.cancel}),T===2&&(0,$.jsxs)(s,{variant:`outline`,disabled:M,onClick:()=>{k([]),E(1)},children:[(0,$.jsx)(l,{}),` `,d.back]}),T===1?(0,$.jsxs)(s,{disabled:S,onClick:ve,children:[d.next,` `,(0,$.jsx)(u,{})]}):(0,$.jsxs)(s,{disabled:M,onClick:()=>{ye()},children:[M?(0,$.jsx)(te,{"aria-hidden":`true`}):(0,$.jsx)(m,{}),y?d.savePublish:d.publish]})]}),children:[(O.length>0||j)&&(0,$.jsx)(ne,{problems:j?[d.tokenRefused,...O]:O,action:j?(0,$.jsx)(s,{size:`sm`,variant:`outline`,onClick:i,children:a.updateToken}):void 0}),S?(0,$.jsx)(`div`,{className:`space-y-4`,"aria-label":a.loading,children:[0,1,2,3].map(e=>(0,$.jsx)(pe,{className:`h-9 w-full`},e))}):T===1?(0,$.jsxs)(`div`,{className:`grid gap-8`,children:[(0,$.jsxs)(C,{title:d.app,children:[(0,$.jsx)(w,{id:`tp-app-name`,label:d.appName,required:!0,children:(0,$.jsx)(A,{id:`tp-app-name`,placeholder:d.appNamePlaceholder,value:h.app_name,onChange:e=>{let t=e.target.value;_(e=>({...e,app_name:t,slug:y||ae?e.slug:Ee(t)})),k([])}})}),(0,$.jsx)(w,{id:`tp-slug`,label:d.slug,required:!0,hint:y?d.slugFixed:(0,$.jsxs)(`span`,{className:`font-mono`,children:[`bauloc.github.io/terms/`,(0,$.jsx)(`b`,{className:`text-foreground font-semibold`,children:G}),`/ · /privacy/`,(0,$.jsx)(`b`,{className:`text-foreground font-semibold`,children:G}),`/`]}),children:(0,$.jsx)(A,{id:`tp-slug`,placeholder:`my-awesome-app`,value:h.slug,disabled:y!==null,className:`font-mono`,onChange:e=>{D(!0),B(`slug`,e.target.value)}})}),(0,$.jsx)(w,{label:d.platform,required:!0,children:(0,$.jsx)(`div`,{className:`flex gap-2`,children:[`ios`,`android`].map(e=>(0,$.jsx)(le,{size:`sm`,variant:`chip`,pressed:h.platform.includes(e),onPressedChange:t=>{H(e,t)},children:e===`ios`?`iOS`:`Android`},e))})}),(0,$.jsx)(w,{id:`tp-desc`,label:d.appDescription,required:!0,children:(0,$.jsx)(ue,{id:`tp-desc`,rows:3,placeholder:d.appDescriptionPlaceholder,value:h.app_description,onChange:e=>{B(`app_description`,e.target.value)}})})]}),(0,$.jsx)(C,{title:d.developer,children:(0,$.jsxs)(`div`,{className:`grid gap-4 sm:grid-cols-2`,children:[(0,$.jsx)(w,{id:`tp-dev-name`,label:d.name,required:!0,children:(0,$.jsx)(A,{id:`tp-dev-name`,value:h.developer_name,onChange:e=>{B(`developer_name`,e.target.value)}})}),(0,$.jsx)(w,{id:`tp-dev-email`,label:d.email,required:!0,children:(0,$.jsx)(A,{id:`tp-dev-email`,type:`email`,value:h.developer_email,onChange:e=>{B(`developer_email`,e.target.value)}})}),(0,$.jsx)(w,{id:`tp-website`,label:d.website,children:(0,$.jsx)(A,{id:`tp-website`,type:`url`,placeholder:d.websitePlaceholder,value:h.website_url,onChange:e=>{B(`website_url`,e.target.value)}})}),(0,$.jsx)(w,{id:`tp-country`,label:d.country,required:!0,children:(0,$.jsx)(A,{id:`tp-country`,value:h.country,onChange:e=>{B(`country`,e.target.value)}})})]})}),(0,$.jsx)(C,{title:d.effectiveDate,children:(0,$.jsx)(w,{id:`tp-date`,label:d.date,required:!0,children:(0,$.jsx)(`div`,{children:(0,$.jsx)(p,{id:`tp-date`,className:`w-48`,value:h.effective_date,onChange:e=>{B(`effective_date`,e)}})})})})]}):(0,$.jsxs)(`div`,{className:`grid gap-8`,children:[(0,$.jsxs)(C,{title:d.dataCollection,children:[(0,$.jsx)(w,{label:d.dataCollected,hint:d.dataCollectedHint,children:(0,$.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:be.map(e=>(0,$.jsx)(le,{size:`sm`,variant:`chip`,pressed:h.data_collected.includes(e),onPressedChange:t=>{_e(e,t)},children:d.data[e]},e))})}),(0,$.jsx)(w,{id:`tp-used-for`,label:d.dataUsedFor,required:!0,children:(0,$.jsx)(ue,{id:`tp-used-for`,rows:3,placeholder:d.dataUsedForPlaceholder,value:h.data_used_for,onChange:e=>{B(`data_used_for`,e.target.value)}})}),(0,$.jsx)(w,{id:`tp-third`,label:d.thirdParty,hint:d.thirdPartyHint,children:(0,$.jsx)(A,{id:`tp-third`,placeholder:d.thirdPartyPlaceholder,value:h.third_party_services.join(`,`),onChange:e=>{B(`third_party_services`,e.target.value.split(`,`))}})})]}),(0,$.jsx)(C,{title:d.appSettings,children:[[`has_account_creation`,d.accountCreation],[`children_under_13`,d.children]].map(([e,t])=>(0,$.jsxs)(se,{orientation:`horizontal`,children:[(0,$.jsx)(oe,{htmlFor:`tp-${e}`,children:t}),(0,$.jsx)(ce,{id:`tp-${e}`,checked:h[e],onCheckedChange:t=>{B(e,t)}})]},e))}),(0,$.jsx)(C,{title:d.contact,children:(0,$.jsx)(w,{id:`tp-contact`,label:d.contactEmail,required:!0,children:(0,$.jsx)(A,{id:`tp-contact`,type:`email`,value:h.contact_email,onChange:e=>{B(`contact_email`,e.target.value)}})})}),(0,$.jsx)(C,{title:d.preview,children:(0,$.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,$.jsxs)(s,{variant:`outline`,size:`sm`,onClick:()=>{U(`terms`)},children:[(0,$.jsx)(v,{}),` `,d.termsOfService]}),(0,$.jsxs)(s,{variant:`outline`,size:`sm`,onClick:()=>{U(`privacy`)},children:[(0,$.jsx)(v,{}),` `,d.privacyPolicy]})]})})]})]})}async function Be(e){try{let t=await e(W);return t===null?{status:`missing`}:{status:`ready`,db:Z(t)}}catch(e){return{status:`failed`,message:e instanceof Error?e.message:null,auth:e instanceof he}}}function Ve(){let{repo:e,openSettings:t}=me(),n=o(F),r=n.pages,[i,a]=(0,V.useState)({status:`loading`}),[c,l]=(0,V.useState)(null),[u,f]=(0,V.useState)(null),[p,m]=(0,V.useState)(!1);(0,V.useEffect)(()=>{let t=!0;return Be(t=>e.read(t)).then(e=>{t&&a(e)}),()=>{t=!1}},[e]);let h=()=>{a({status:`loading`}),Be(t=>e.read(t)).then(a)},v=(0,V.useCallback)(()=>{l(null)},[]),te=async n=>{m(!0);let i=g.loading(r.deleting(n.app_name));try{let t=await e.head(),o=await e.read(W,t);if(o===null)throw Error(r.indexMissingNothingDeleted(W));let s=Z(o);if(!s.entries.some(e=>e.slug===n.slug)){a({status:`ready`,db:s}),g.info(r.alreadyDeleted,{id:i,description:r.alreadyDeletedDetail(n.app_name)});return}let c=Me(n.slug,s,new Date().toISOString());await e.commit({...c,parent:t}),a({status:`ready`,db:c.db}),g.success(r.deleted,{id:i,description:r.deletedDetail(n.app_name)})}catch(e){z(r.deleteFailed,e,t,i)}finally{m(!1)}},x=i.status===`ready`?i.db.entries:[],S=x.map(e=>e.updated_at).sort().at(-1);return(0,$.jsxs)(`div`,{className:`flex flex-col gap-6`,children:[(0,$.jsx)(_,{title:n.module.termPrivacy.title,description:n.module.termPrivacy.description,actions:(0,$.jsxs)(s,{disabled:i.status!==`ready`||p,onClick:()=>{l({editing:null})},children:[(0,$.jsx)(E,{}),` `,r.newPage]})}),i.status===`loading`&&(0,$.jsx)(I,{label:n.loading}),(i.status===`missing`||i.status===`failed`)&&(0,$.jsx)(R,{title:i.status===`missing`?r.indexMissing:r.loadFailed,detail:i.status===`missing`?r.indexMissingDetail(`data/term-privacy/db.json`):i.message??n.unknownError,action:i.status===`failed`&&i.auth?(0,$.jsx)(s,{size:`sm`,variant:`outline`,onClick:t,children:n.updateToken}):(0,$.jsxs)(s,{size:`sm`,variant:`outline`,onClick:h,children:[(0,$.jsx)(ee,{}),` `,r.retry]})}),i.status===`ready`&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(`div`,{className:`grid gap-4 sm:grid-cols-3`,children:[(0,$.jsx)(b,{label:r.apps,value:x.length,hint:r.pagesLive(x.length*2),icon:(0,$.jsx)(y,{})}),(0,$.jsx)(b,{label:r.platforms,value:(0,$.jsxs)($.Fragment,{children:[x.filter(e=>e.platform.includes(`ios`)).length,(0,$.jsx)(`span`,{className:`text-muted-foreground text-sm font-normal`,children:` iOS · `}),x.filter(e=>e.platform.includes(`android`)).length,(0,$.jsx)(`span`,{className:`text-muted-foreground text-sm font-normal`,children:` Android`})]}),icon:(0,$.jsx)(ae,{})}),(0,$.jsx)(b,{label:r.lastPublished,value:S&&n.date(S.split(`T`)[0]??``)||`—`,hint:r.goLive,icon:(0,$.jsx)(d,{})})]}),x.length===0?(0,$.jsx)(L,{icon:(0,$.jsx)(y,{}),title:r.empty,detail:r.emptyDetail,action:(0,$.jsxs)(s,{onClick:()=>{l({editing:null})},children:[(0,$.jsx)(E,{}),` `,r.createFirst]})}):(0,$.jsx)(`div`,{className:`grid gap-4 lg:grid-cols-2`,children:x.map(e=>(0,$.jsx)(Pe,{entry:e,busy:p,onEdit:()=>{l({editing:e.slug})},onDelete:()=>{f(e)}},e.slug))})]}),c!==null&&(0,$.jsx)(ze,{editing:c.editing,onClose:v,onIndex:e=>{a({status:`ready`,db:e})}},c.editing??`(new)`),(0,$.jsx)(ge,{open:u!==null,onOpenChange:e=>{e||f(null)},title:r.deleteTitle(u?.app_name??``),description:r.deleteDetail,cancel:n.cancel,confirm:r.delete,onConfirm:()=>{u&&te(u)}})]})}export{Ve as t};