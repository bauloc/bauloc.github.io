import{d as e,g as t}from"./c-button-Cw3qDSN2.js";import{A as n,O as r,j as i,k as a}from"./c-module-states-BA8m7N-h.js";function o(e){return`<style>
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
</style>`}function s(e){let t=i(e.website_url),n=`${l}/terms/${r(e.slug)}/`,s=o(`:root{--accent:#10b981;--accent-dark:#059669;--accent-dim:#ecfdf5;--accent-mid:#6ee7b7;--hdr-a:#0a1f18;--hdr-b:#052e16}`),c=`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`,u=e.data_collected&&e.data_collected.length>0?`<div class="pill-list">${e.data_collected.map(e=>`<span class="pill">${r(Object.hasOwn(m,e)?m[e]??e:e)}</span>`).join(``)}</div>`:`<p class="no-data">We do not collect any personal information from you.</p>`,d=e.third_party_services&&e.third_party_services.filter(Boolean).length>0?`<p>The App uses the following third-party services that may collect information:</p>
       <div class="pill-list">${e.third_party_services.filter(Boolean).map(e=>`<span class="pill">${r(e)}</span>`).join(``)}</div>
       <p>Each service operates under its own privacy policy governing the use of your information.</p>`:`<p>We do not use any third-party analytics, advertising, or tracking services.</p>`,f=e.children_under_13?`<div class="callout">This App is designed for children. We take children&#39;s privacy seriously and comply with the Children&#39;s Online Privacy Protection Act (COPPA) and applicable laws. We do not knowingly collect personal information from children under 13 without verifiable parental consent. If you believe we have collected information from a child without proper consent, please contact us immediately.</div>`:`<p>The App is not directed to children under the age of 13. We do not knowingly collect personal information from children under 13. If we learn that we have collected such information, we will delete it promptly.</p>`;return`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Privacy Policy — ${r(e.app_name)}</title>
  ${s}
</head>
<body>
<div class="page-wrap">

  <header class="page-header">
    <div class="page-type-label">Privacy Policy</div>
    <h1>${r(e.app_name)}</h1>
    <div class="header-meta">
      <span>Effective: ${a(e.effective_date)}</span>
      <span>Last Updated: ${a(e.last_updated||e.effective_date)}</span>
    </div>
    <a class="sibling-btn" href="${n}">${c} View Terms of Service</a>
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
      <p class="intro-text">This Privacy Policy describes how <strong>${r(e.developer_name)}</strong> ("we," "us," or "our") collects, uses, and protects your information when you use the <strong>${r(e.app_name)}</strong> mobile application ("the App").</p>

      <div class="section-block" id="s1">
        <div class="section-heading"><span class="section-num">01</span><h2>Information We Collect</h2></div>
        ${u}
      </div>

      <div class="section-block" id="s2">
        <div class="section-heading"><span class="section-num">02</span><h2>How We Use Your Information</h2></div>
        <p>${r(e.data_used_for)}</p>
      </div>

      <div class="section-block" id="s3">
        <div class="section-heading"><span class="section-num">03</span><h2>Information Sharing</h2></div>
        <p>We do not sell, trade, or otherwise transfer your personal information to outside parties except as described in this policy. We may share information with trusted third parties who assist us in operating the App, provided those parties agree to keep this information confidential.</p>
      </div>

      <div class="section-block" id="s4">
        <div class="section-heading"><span class="section-num">04</span><h2>Third-Party Services</h2></div>
        ${d}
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
        ${f}
      </div>

      <div class="section-block" id="s8">
        <div class="section-heading"><span class="section-num">08</span><h2>Your Rights</h2></div>
        <p>Depending on your location, you may have the right to access, correct, or delete personal information we hold about you. To exercise these rights, please contact us at <a href="mailto:${r(e.contact_email)}">${r(e.contact_email)}</a>.</p>
      </div>

      <div class="section-block" id="s9">
        <div class="section-heading"><span class="section-num">09</span><h2>Changes to This Policy</h2></div>
        <p>We may update this Privacy Policy from time to time. We will notify you of significant changes by updating the "Last Updated" date. Please review this policy periodically.</p>
      </div>

      <div class="section-block" id="s10">
        <div class="section-heading"><span class="section-num">10</span><h2>Contact Us</h2></div>
        <p>If you have any questions about this Privacy Policy, please contact us:</p>
        <div class="contact-box">
          <p><strong>${r(e.developer_name)}</strong></p>
          <p>Email: <a href="mailto:${r(e.contact_email)}">${r(e.contact_email)}</a></p>
          ${t?`<p>Website: <a href="${r(t)}">${r(t)}</a></p>`:``}
          <p>${r(e.country)}</p>
        </div>
      </div>
    </main>
  </div>

  <footer class="page-footer">
    <div class="footer-left">
      <strong>${r(e.developer_name)}</strong> &bull; ${r(e.country)}
      ${t?`<br><a href="${r(t)}">${r(t)}</a>`:``}
    </div>
    <a class="footer-sibling" href="${n}">${c} Terms of Service</a>
  </footer>

</div>
</body>
</html>`}function c(e){let t=i(e.website_url),n=`${l}/privacy/${r(e.slug)}/`,s=o(`:root{--accent:#4f6ef7;--accent-dark:#3a57e8;--accent-dim:#eef2ff;--accent-mid:#a5b4fc;--hdr-a:#0f172a;--hdr-b:#1e1b4b}`),c=`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;return`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Terms of Service — ${r(e.app_name)}</title>
  ${s}
</head>
<body>
<div class="page-wrap">

  <header class="page-header">
    <div class="page-type-label">Terms of Service</div>
    <h1>${r(e.app_name)}</h1>
    <div class="header-meta">
      <span>Effective: ${a(e.effective_date)}</span>
      <span>Last Updated: ${a(e.last_updated||e.effective_date)}</span>
    </div>
    <a class="sibling-btn" href="${n}">${c} View Privacy Policy</a>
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
      <p class="intro-text">These Terms of Service govern your use of <strong>${r(e.app_name)}</strong>, operated by <strong>${r(e.developer_name)}</strong>. By downloading, installing, or using the App you agree to these terms.</p>

      <div class="section-block" id="s1">
        <div class="section-heading"><span class="section-num">01</span><h2>Acceptance of Terms</h2></div>
        <p>By downloading, installing, or using <strong>${r(e.app_name)}</strong> ("the App"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the App.</p>
      </div>

      <div class="section-block" id="s2">
        <div class="section-heading"><span class="section-num">02</span><h2>Description of the App</h2></div>
        <p>${r(e.app_description)}</p>
      </div>

      <div class="section-block" id="s3">
        <div class="section-heading"><span class="section-num">03</span><h2>Use of the App</h2></div>
        <p>You agree to use the App only for lawful purposes and in a way that does not infringe the rights of others or restrict their use and enjoyment of the App. You must not misuse the App by knowingly introducing viruses or other malicious material.</p>
      </div>

      <div class="section-block" id="s4">
        <div class="section-heading"><span class="section-num">04</span><h2>Intellectual Property</h2></div>
        <p>The App and its original content, features, and functionality are owned by <strong>${r(e.developer_name)}</strong> and are protected by applicable intellectual property laws. You may not copy, modify, distribute, sell, or lease any part of the App without prior written permission.</p>
      </div>

      <div class="section-block" id="s5">
        <div class="section-heading"><span class="section-num">05</span><h2>User Accounts</h2></div>
        ${e.has_account_creation?`<p>You may need to create an account to use certain features of the App. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.</p>`:`<p>The App does not require you to create an account. You can use all features without registering.</p>`}
      </div>

      <div class="section-block" id="s6">
        <div class="section-heading"><span class="section-num">06</span><h2>Limitation of Liability</h2></div>
        <p>To the maximum extent permitted by applicable law, <strong>${r(e.developer_name)}</strong> shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of, or inability to use, the App.</p>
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
        <p>These Terms shall be governed by and construed in accordance with the laws of ${r(e.country)}, without regard to its conflict of law provisions.</p>
      </div>

      <div class="section-block" id="s10">
        <div class="section-heading"><span class="section-num">10</span><h2>Contact</h2></div>
        <p>If you have any questions about these Terms of Service, please contact us:</p>
        <div class="contact-box">
          <p><strong>${r(e.developer_name)}</strong></p>
          <p>Email: <a href="mailto:${r(e.contact_email)}">${r(e.contact_email)}</a></p>
          ${t?`<p>Website: <a href="${r(t)}">${r(t)}</a></p>`:``}
          <p>${r(e.country)}</p>
        </div>
      </div>
    </main>
  </div>

  <footer class="page-footer">
    <div class="footer-left">
      <strong>${r(e.developer_name)}</strong> &bull; ${r(e.country)}
      ${t?`<br><a href="${r(t)}">${r(t)}</a>`:``}
    </div>
    <a class="footer-sibling" href="${n}">${c} Privacy Policy</a>
  </footer>

</div>
</body>
</html>`}var l=`https://bauloc.github.io`,u=`data/term-privacy/db.json`,d=`data/term-privacy/pages/`,f=/^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$/,p=[`name`,`email`,`location`,`device_info`,`usage_data`,`camera`,`microphone`,`contacts`,`payment`],m={name:`User name`,email:`Email address`,location:`Location data`,device_info:`Device information and identifiers`,usage_data:`App usage data and analytics`,camera:`Camera access`,microphone:`Microphone access`,contacts:`Contact list`,payment:`Payment information`},h=e=>`${l}/terms/${e}/`,g=e=>`${l}/privacy/${e}/`,_=e=>`${d}${e}.json`;function v(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}var y=(e,t=``)=>typeof e==`string`?e:t,b=e=>Array.isArray(e)?e.filter(e=>typeof e==`string`):[];function x(e){let t=b(e);return(t.includes(`both`)?[`ios`,`android`]:t).filter(e=>e===`ios`||e===`android`)}function S(e){let t=JSON.parse(e);if(!v(t)||!Array.isArray(t.entries))throw Error(`${u} is not a page index (no "entries" list)`);return{version:typeof t.version==`number`?t.version:1,...typeof t.updated_at==`string`?{updated_at:t.updated_at}:{},entries:t.entries.filter(v).map(e=>{let t=y(e.slug);return{slug:t,app_name:y(e.app_name,t),created_at:y(e.created_at),updated_at:y(e.updated_at),terms_url:y(e.terms_url,h(t)),privacy_url:y(e.privacy_url,g(t)),platform:x(e.platform)}})}}function C(e){let t=JSON.parse(e);if(!v(t))throw Error(`Page data is not an object`);return{slug:y(t.slug),app_name:y(t.app_name),developer_name:y(t.developer_name),developer_email:y(t.developer_email),website_url:y(t.website_url),platform:x(t.platform),app_description:y(t.app_description),effective_date:y(t.effective_date),last_updated:y(t.last_updated),data_collected:b(t.data_collected),data_used_for:y(t.data_used_for),third_party_services:b(t.third_party_services),has_account_creation:t.has_account_creation===!0,children_under_13:t.children_under_13===!0,contact_email:y(t.contact_email),country:y(t.country,`Vietnam`),created_at:y(t.created_at),updated_at:y(t.updated_at)}}function w(e){return{slug:``,app_name:``,developer_name:`PLSOFT`,developer_email:`loc.plsoft@gmail.com`,website_url:``,platform:[],app_description:``,effective_date:e,data_collected:[],data_used_for:``,third_party_services:[],has_account_creation:!1,children_under_13:!1,contact_email:`loc.plsoft@gmail.com`,country:`Vietnam`}}function T(e){return e.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).replace(/đ/g,`d`).replace(/Đ/g,`D`).toLowerCase().trim().replace(/[^a-z0-9\s-]/g,``).replace(/\s+/g,`-`).replace(/-+/g,`-`).replace(/^-|-$/g,``)}var E=e({en:{appName:`App Name is required`,slug:`URL Slug is required`,slugPattern:`URL Slug may use only a–z, 0–9 and inner hyphens, at most 64 characters`,platform:`Platform is required`,appDescription:`App Description is required`,developerName:`Developer Name is required`,developerEmail:`Developer Email is required`,website:`Website must start with http:// or https://`,country:`Country is required`,date:`Effective Date is required`,dateValid:`Effective Date must be a valid date`,dataUsedFor:`Data usage description is required`,contactEmail:`Contact email is required`,deleted:e=>`"${e}" was deleted after you opened it, so nothing was published. Close this and check the list.`,changed:e=>`"${e}" was changed elsewhere after you opened it, so nothing was published. Close this and open it again to edit the latest version.`},vi:{appName:`Cần nhập tên ứng dụng`,slug:`Cần nhập slug`,slugPattern:`Slug chỉ gồm a–z, 0–9 và dấu gạch nối ở giữa, tối đa 64 ký tự`,platform:`Cần chọn nền tảng`,appDescription:`Cần nhập mô tả ứng dụng`,developerName:`Cần nhập tên nhà phát triển`,developerEmail:`Cần nhập email nhà phát triển`,website:`Website phải bắt đầu bằng http:// hoặc https://`,country:`Cần nhập quốc gia`,date:`Cần nhập ngày hiệu lực`,dateValid:`Ngày hiệu lực không hợp lệ`,dataUsedFor:`Cần mô tả cách dùng dữ liệu`,contactEmail:`Cần nhập email liên hệ`,deleted:e=>`"${e}" đã bị xóa sau khi bạn mở, nên chưa đăng gì cả. Hãy đóng lại và kiểm tra danh sách.`,changed:e=>`"${e}" đã được sửa ở nơi khác sau khi bạn mở, nên chưa đăng gì cả. Hãy đóng lại rồi mở lại để sửa bản mới nhất.`}});function D(e,r=t()){let i=E[r],a=[];e.app_name.trim()||a.push(i.appName),e.slug.trim()?f.test(e.slug)||a.push(i.slugPattern):a.push(i.slug),e.platform.length===0&&a.push(i.platform),e.app_description.trim()||a.push(i.appDescription),e.developer_name.trim()||a.push(i.developerName),e.developer_email.trim()||a.push(i.developerEmail);let o=e.website_url.trim();return o&&!/^https?:\/\//i.test(o)&&a.push(i.website),e.country.trim()||a.push(i.country),e.effective_date?n(e.effective_date)||a.push(i.dateValid):a.push(i.date),a}function O(e,n=t()){let r=E[n],i=[];return e.data_used_for.trim()||i.push(r.dataUsedFor),e.contact_email.trim()||i.push(r.contactEmail),i}function k(e){return{...e,slug:e.slug.trim(),app_name:e.app_name.trim(),developer_name:e.developer_name.trim(),developer_email:e.developer_email.trim(),website_url:e.website_url.trim(),app_description:e.app_description.trim(),data_used_for:e.data_used_for.trim(),contact_email:e.contact_email.trim(),country:e.country.trim(),third_party_services:e.third_party_services.map(e=>e.trim()).filter(Boolean)}}function A(e,t,n,r){let i=k(n?{...e,slug:n.slug}:e),a=n?.created_at||r,o={slug:i.slug,app_name:i.app_name,developer_name:i.developer_name,developer_email:i.developer_email,website_url:i.website_url,platform:i.platform,app_description:i.app_description,effective_date:i.effective_date,last_updated:i.effective_date,data_collected:i.data_collected,data_used_for:i.data_used_for,third_party_services:i.third_party_services,has_account_creation:i.has_account_creation,children_under_13:i.children_under_13,contact_email:i.contact_email,country:i.country,created_at:a,updated_at:r},l={slug:o.slug,app_name:o.app_name,created_at:a,updated_at:r,terms_url:h(o.slug),privacy_url:g(o.slug),platform:o.platform},d=t.entries.filter(e=>e.slug!==o.slug),f=t.entries.findIndex(e=>e.slug===o.slug)>=0?t.entries.map(e=>e.slug===o.slug?l:e):[l,...d],p={...t,entries:f,updated_at:r};return{writes:[{path:_(o.slug),content:JSON.stringify(o,null,2)},{path:u,content:JSON.stringify(p,null,2)},{path:`terms/${o.slug}/index.html`,content:c(o)},{path:`privacy/${o.slug}/index.html`,content:s(o)}],deletes:[],message:`${n?`Update`:`Add`} term & privacy: ${o.slug}`,db:p}}function j(e,n,r,i,a=t()){return i===null||!n.entries.some(t=>t.slug===e)?E[a].deleted(e):i===r?null:E[a].changed(e)}function M(e,t,n){let r={...t,entries:t.entries.filter(t=>t.slug!==e),updated_at:n};return{writes:[{path:u,content:JSON.stringify(r,null,2)}],deletes:[_(e),`terms/${e}/index.html`,`privacy/${e}/index.html`],message:`Delete term & privacy: ${e}`,db:r}}export{w as a,C as c,g as d,T as f,O as h,j as i,M as l,D as m,u as n,_ as o,h as p,l as r,S as s,p as t,A as u};