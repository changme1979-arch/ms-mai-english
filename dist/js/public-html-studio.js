(function(G){"use strict";const j=[{path:"/assets/card-html-game.svg",label:"Game t\u01B0\u01A1ng t\xE1c"},{path:"/assets/card-sky-emerald-pattern.svg",label:"Xanh ng\u1ECDc"},{path:"/assets/card-gold-orange-pattern.svg",label:"V\xE0ng cam"},{path:"/assets/card-pink-plum-pattern.svg",label:"H\u1ED3ng m\u1EADn"}],L=new Set(j.map(t=>t.path));function D(){return{step:1,uploadMode:"file",editingId:"",title:"",category:"game",tone:"crimson",cover:"/assets/card-html-game.svg",summary:"",tagsText:"HTML5 t\u01B0\u01A1ng t\xE1c, Mi\u1EC5n ph\xED",codeInput:"",pendingBundle:null,pendingFileName:"",pendingFileSize:"",existingFile:"",existingAppKey:"",saving:!1,statusText:"",searchQuery:"",filterCat:"all"}}function P(t){(!t.appState.publicHtmlStudio||typeof t.appState.publicHtmlStudio!="object")&&(t.appState.publicHtmlStudio=D());const e=t.appState.publicHtmlStudio;if(e.uploadMode!=="file"&&e.uploadMode!=="code"&&(e.uploadMode="file"),e.step!==1&&e.step!=="code"&&e.step!==2&&(e.step=1),e.editingId)e.step!=="code"&&(e.step=2);else if(e.step===2){const n=!!(e.pendingBundle&&!e.pendingBundle.error),u=!!String(e.codeInput||"").trim();!n&&!(e.uploadMode==="code"&&u)&&(e.step=1)}return e.category!=="game"&&e.category!=="doc"&&(e.category="game"),["crimson","cobalt","emerald"].includes(e.tone)||(e.tone="crimson"),L.has(e.cover)||(e.cover="/assets/card-html-game.svg"),["all","game","doc"].includes(e.filterCat)||(e.filterCat="all"),e}function z(t){const e=t.searchQuery||"",n=t.filterCat||"all";Object.assign(t,D(),{searchQuery:e,filterCat:n})}function a(t,e){return t&&typeof t.escapeHtml=="function"?t.escapeHtml(e):String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function V(t){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase().trim()}function q(t){return V(t).replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60)||"index"}function _(t){const e=String(t||"").trim().match(/^\/html-apps\/([a-zA-Z0-9_-]{4,100})(?:\/|$)/);return e?e[1]:""}function M(t,e){if(t&&typeof t.formatAppBundleSize=="function")return t.formatAppBundleSize(e);const n=Number(e||0);return n>=1024*1024?`${(n/(1024*1024)).toFixed(2).replace(/\.?0+$/,"")} MB`:`${Math.max(1,Math.round(n/1024))} KB`}function R(t,e){return t&&typeof t.suggestTitleFromFilename=="function"?t.suggestTitleFromFilename(e):String(e||"").replace(/\.[^.]+$/,"").replace(/[-_]+/g," ").replace(/\s+/g," ").trim()}function W(t){return String(t||"").split(",").map(e=>e.trim()).filter(Boolean).slice(0,5).map(e=>e.slice(0,40))}function C(t){const e=t?.appState?.data?.publicHtmlItems;return Array.isArray(e)?e:[]}function J(t,e){const n=V(e.searchQuery),u=e.filterCat||"all";return t.filter(i=>!i||typeof i!="object"||u!=="all"&&i.category!==u?!1:n?V([i.title,i.fileName,i.summary,i.categoryLabel,...Array.isArray(i.tags)?i.tags:[]].join(" ")).includes(n):!0)}function Q(t,e,n){const u=J(e,n);return e.length===0?`
        <div class="pubhtml-empty-state">
          <p class="pubhtml-empty-title">Ch\u01B0a c\xF3 m\u1EE5c HTML c\xF4ng khai n\xE0o</p>
          <p class="pubhtml-empty-desc">C\xF4 Mai h\xE3y t\u1EA3i file .html / .zip ho\u1EB7c d\xE1n m\xE3 HTML \u1EDF bi\u1EC3u m\u1EABu ph\xEDa tr\xEAn \u0111\u1EC3 \u0111\u0103ng l\xEAn Trang ch\u1EE7.</p>
        </div>
      `:u.length===0?`
        <div class="pubhtml-empty-state">
          <p class="pubhtml-empty-title">Kh\xF4ng t\xECm th\u1EA5y m\u1EE5c ph\xF9 h\u1EE3p</p>
          <p class="pubhtml-empty-desc">Th\u1EED \u0111\u1ED5i t\u1EEB kh\xF3a t\xECm ki\u1EBFm ho\u1EB7c ch\u1ECDn b\u1ED9 l\u1ECDc T\u1EA5t c\u1EA3.</p>
        </div>
      `:u.map(i=>{const o=String(i.id||""),s=i.category==="doc",m=i.categoryLabel||(s?"T\xE0i li\u1EC7u HTML":"Game vui HTML"),T=L.has(i.cover)?i.cover:s?"/assets/card-sky-emerald-pattern.svg":"/assets/card-html-game.svg",d=String(i.file||""),r=i.fileName||(d?d.split("/").pop():"")||"index.html",I=i.fileSize||"",S=Array.isArray(i.tags)?i.tags.slice(0,5):[],f=["crimson","cobalt","emerald"].includes(i.tone)?i.tone:"crimson";return`
          <article class="pubhtml-item-card ${n.editingId&&n.editingId===o?"is-editing":""}" data-pubhtml-id="${a(t,o)}">
            <div class="pubhtml-item-cover-wrap is-tone-${a(t,f)}">
              <img src="${a(t,T)}" alt="${a(t,i.title||"")}" class="pubhtml-item-cover" loading="lazy" />
            </div>
            <div class="pubhtml-item-body">
              <div class="pubhtml-item-meta">
                <span class="pubhtml-cat-pill ${s?"is-doc":"is-game"}">${a(t,m)}</span>
                <span class="pubhtml-tone-pill is-${a(t,f)}">${f==="cobalt"?"Cobalt":f==="emerald"?"Emerald":"Crimson"}</span>
                ${i.createdAt?`<span class="pubhtml-item-date">${a(t,i.createdAt)}</span>`:""}
              </div>
              <h3 class="pubhtml-item-title">${a(t,i.title||"Kh\xF4ng ti\xEAu \u0111\u1EC1")}</h3>
              <div class="pubhtml-item-file">
                <span>${a(t,r)}</span>
                ${I?`<span>\xB7 ${a(t,I)}</span>`:""}
              </div>
              ${i.summary?`<p class="pubhtml-item-summary">${a(t,i.summary)}</p>`:""}
              ${S.length>0?`<div class="pubhtml-item-tags">${S.map(v=>`<span class="pubhtml-tag">${a(t,v)}</span>`).join("")}</div>`:""}
            </div>
            <div class="pubhtml-item-actions">
              ${d?`<a href="${a(t,d)}" target="_blank" rel="noopener" class="pubhtml-action-btn is-preview">Xem th\u1EED \u2197</a>`:""}
              <button type="button" data-pubhtml-edit="${a(t,o)}" class="pubhtml-action-btn is-edit">S\u1EEDa</button>
              <button type="button" data-pubhtml-delete="${a(t,o)}" class="pubhtml-action-btn is-delete">X\xF3a</button>
            </div>
          </article>
        `}).join("")}function Y(t){const e=P(t),n=C(t),u=n.length,i=n.filter(c=>c&&c.category==="game").length,o=n.filter(c=>c&&c.category==="doc").length,s=t?.ICONS?.upload||"",m=t?.ICONS?.codeTag||"",T=t?.ICONS?.globe||"",d=t?.ICONS?.search||"",r=!!(e.pendingBundle&&!e.pendingBundle.error),I=r?e.pendingFileName||e.pendingBundle.fileName||"index.html":e.editingId&&e.existingFile?`\u0110ang d\xF9ng: ${e.pendingFileName||e.existingFile}`:"Ch\u1ECDn ho\u1EB7c k\xE9o th\u1EA3 file .html, .htm ho\u1EB7c .zip",S=r?`${e.pendingFileSize||M(t,e.pendingBundle.totalBytes)} \xB7 ${e.pendingBundle.files?.length||1} t\u1EC7p \xB7 Nh\u1EA5n \u0111\u1EC3 \u0111\u1ED5i file kh\xE1c`:e.editingId&&e.existingFile?`${e.pendingFileSize?`${e.pendingFileSize} \xB7 `:""}Ch\u1ECDn file m\u1EDBi n\u1EBFu mu\u1ED1n thay th\u1EBF`:"H\u1ED7 tr\u1EE3 1 file HTML t\u1EF1 ch\u1EE9a ho\u1EB7c g\xF3i ZIP c\xF3 CSS/JS/\u1EA3nh/\xE2m thanh \u0111i k\xE8m",f=r&&Array.isArray(e.pendingBundle.htmlEntries)?e.pendingBundle.htmlEntries:[],k=e.uploadMode==="file"&&f.length>1?`
          <div class="pubhtml-field">
            <label for="pubhtml-entry-select" class="pubhtml-label">Trang m\u1EDF \u0111\u1EA7u trong g\xF3i ZIP</label>
            <select id="pubhtml-entry-select" class="pubhtml-select">
              ${f.map(c=>`<option value="${a(t,c)}" ${c===e.pendingBundle.entryFile?"selected":""}>${a(t,c)}</option>`).join("")}
            </select>
          </div>
        `:"",v=e.editingId?e.step==="code"?"code":2:e.step||1,w=e.uploadMode==="code"&&String(e.codeInput||"").trim()?`\u2713 M\xE3 HTML \u0111\xE3 s\u1EB5n s\xE0ng \xB7 ${M(t,new Blob([e.codeInput]).size)}`:r?`\u2713 ${e.pendingFileName||e.pendingBundle.fileName||"index.html"} \xB7 ${e.pendingFileSize||M(t,e.pendingBundle.totalBytes)}`:e.editingId&&e.existingFile?`\u0110ang d\xF9ng: ${e.pendingFileName||e.existingFile}${e.pendingFileSize?` \xB7 ${e.pendingFileSize}`:""}`:"",A=v===1?`
          <input id="pubhtml-file-input" type="file" accept=".html,.htm,.zip" class="sr-only" />
          <div class="pubhtml-big-grid">
            <label for="pubhtml-file-input" id="pubhtml-dropzone" class="pubhtml-big-card is-file">
              <span class="pubhtml-big-icon" aria-hidden="true">${s}</span>
              <span>
                <span class="pubhtml-big-title">T\u1EA3i file .html / .zip</span>
                <span class="pubhtml-big-sub">Ch\u1ECDn ho\u1EB7c k\xE9o th\u1EA3 file .html, .htm ho\u1EB7c g\xF3i .zip t\u1EEB m\xE1y</span>
              </span>
            </label>
            <button type="button" id="pubhtml-choose-code" class="pubhtml-big-card is-code">
              <span class="pubhtml-big-icon" aria-hidden="true">${m}</span>
              <span>
                <span class="pubhtml-big-title">D\xE1n m\xE3 HTML</span>
                <span class="pubhtml-big-sub">D\xE1n tr\u1EF1c ti\u1EBFp m\xE3 ngu\u1ED3n HTML5 \u0111\u1EC3 t\u1EA1o nhanh</span>
              </span>
            </button>
          </div>
          ${e.pendingBundle&&e.pendingBundle.error?`<div class="pubhtml-error-banner" role="alert">${a(t,e.pendingBundle.error)}</div>`:""}
          ${e.statusText?`<div id="pubhtml-status-text" class="pubhtml-status-text" role="status" aria-live="polite">${a(t,e.statusText)}</div>`:""}
        `:v==="code"?`
          <div class="pubhtml-source-block">
            <div class="pubhtml-code-step-head">
              <label for="pubhtml-code-input" class="pubhtml-label">M\xE3 ngu\u1ED3n HTML5</label>
              <button type="button" id="pubhtml-back-step1" class="pubhtml-ready-btn">${e.editingId?"\u2190 Quay l\u1EA1i c\u1EA5u h\xECnh":"\u2190 Ch\u1ECDn c\xE1ch kh\xE1c"}</button>
            </div>
            <textarea id="pubhtml-code-input" class="pubhtml-code-textarea" rows="8" placeholder="D\xE1n to\xE0n b\u1ED9 m\xE3 &lt;!DOCTYPE html&gt;...&lt;/html&gt; v\xE0o \u0111\xE2y...">${a(t,e.codeInput)}</textarea>
            ${e.editingId&&e.existingFile?`<p class="pubhtml-field-hint">\u0110\u1EC3 tr\u1ED1ng \xF4 n\xE0y n\u1EBFu mu\u1ED1n gi\u1EEF nguy\xEAn file hi\u1EC7n t\u1EA1i (${a(t,e.pendingFileName||e.existingFile)}).</p>`:""}
            <div class="pubhtml-form-actions">
              <button type="button" id="pubhtml-code-continue" class="pubhtml-btn-primary">
                <span>Ti\u1EBFp t\u1EE5c c\u1EA5u h\xECnh \u2192</span>
              </button>
            </div>
          </div>
        `:`
          <div class="pubhtml-ready-bar">
            <input id="pubhtml-file-input" type="file" accept=".html,.htm,.zip" class="sr-only" />
            <div class="pubhtml-ready-badge">${a(t,w)}</div>
            <div class="pubhtml-ready-actions">
              <label for="pubhtml-file-input" id="pubhtml-change-file" class="pubhtml-ready-btn">\u0110\u1ED5i file</label>
              <button type="button" id="pubhtml-edit-code" class="pubhtml-ready-btn">${e.uploadMode==="code"?"S\u1EEDa m\xE3 HTML":"D\xE1n m\xE3 HTML"}</button>
              ${e.editingId?"":'<button type="button" id="pubhtml-reset-step1" class="pubhtml-ready-btn">\u2190 Ch\u1ECDn l\u1EA1i</button>'}
            </div>
          </div>
          ${e.pendingBundle&&e.pendingBundle.error?`<div class="pubhtml-error-banner" role="alert">${a(t,e.pendingBundle.error)}</div>`:""}
          ${k}

          <div class="pubhtml-fields-grid">
            <div class="pubhtml-field pubhtml-field-span2">
              <label for="pubhtml-title" class="pubhtml-label">Ti\xEAu \u0111\u1EC1 hi\u1EC3n th\u1ECB <span class="text-rose-600">*</span></label>
              <input id="pubhtml-title" type="text" required maxlength="160" class="pubhtml-input" placeholder="V\xED d\u1EE5: Game L\u1EADt Th\u1EBB T\u1EEB V\u1EF1ng Unit 5" value="${a(t,e.title)}" />
            </div>

            <div class="pubhtml-field">
              <label for="pubhtml-category" class="pubhtml-label">Ph\xE2n lo\u1EA1i</label>
              <select id="pubhtml-category" class="pubhtml-select">
                <option value="game" ${e.category==="game"?"selected":""}>Game vui HTML</option>
                <option value="doc" ${e.category==="doc"?"selected":""}>T\xE0i li\u1EC7u HTML</option>
              </select>
            </div>

            <div class="pubhtml-field">
              <label for="pubhtml-tone" class="pubhtml-label">T\xF4ng m\xE0u th\u1EBB</label>
              <select id="pubhtml-tone" class="pubhtml-select">
                <option value="crimson" ${e.tone==="crimson"?"selected":""}>\u0110\u1ECF H\u1ED3ng Ng\u1ECDc (Crimson)</option>
                <option value="cobalt" ${e.tone==="cobalt"?"selected":""}>Xanh \u0110\u1EA1i D\u01B0\u01A1ng (Cobalt)</option>
                <option value="emerald" ${e.tone==="emerald"?"selected":""}>Xanh Ng\u1ECDc L\u1EE5c (Emerald)</option>
              </select>
            </div>

            <div class="pubhtml-field pubhtml-field-span2">
              <label for="pubhtml-tags" class="pubhtml-label">Nh\xE3n g\u1EAFn tr\xEAn th\u1EBB (ng\u0103n c\xE1ch b\u1EB1ng d\u1EA5u ph\u1EA9y)</label>
              <input id="pubhtml-tags" type="text" maxlength="200" class="pubhtml-input" placeholder="HTML5 t\u01B0\u01A1ng t\xE1c, Mi\u1EC5n ph\xED" value="${a(t,e.tagsText)}" />
            </div>

            <div class="pubhtml-field pubhtml-field-span2">
              <label for="pubhtml-summary" class="pubhtml-label">M\xF4 t\u1EA3 ng\u1EAFn</label>
              <textarea id="pubhtml-summary" class="pubhtml-textarea" rows="2" maxlength="320" placeholder="M\xF4 t\u1EA3 1\u20132 c\xE2u \u0111\u1EC3 h\u1ECDc sinh v\xE0 ph\u1EE5 huynh bi\u1EBFt n\u1ED9i dung b\xEAn trong...">${a(t,e.summary)}</textarea>
            </div>

            <div class="pubhtml-field pubhtml-field-span2">
              <span class="pubhtml-label">\u1EA2nh b\xECa th\u1EBB tr\xEAn Trang ch\u1EE7</span>
              <div class="pubhtml-cover-grid">
                ${j.map(c=>`
                    <button type="button" data-pubhtml-cover="${a(t,c.path)}" class="pubhtml-cover-option ${e.cover===c.path?"is-selected":""}" aria-pressed="${e.cover===c.path?"true":"false"}">
                      <img src="${a(t,c.path)}" alt="${a(t,c.label)}" class="pubhtml-cover-thumb" />
                      <span class="pubhtml-cover-label">${a(t,c.label)}</span>
                    </button>
                  `).join("")}
              </div>
            </div>
          </div>

          ${e.statusText?`<div id="pubhtml-status-text" class="pubhtml-status-text" role="status" aria-live="polite">${a(t,e.statusText)}</div>`:""}

          <div class="pubhtml-form-actions">
            ${e.editingId?`<button type="button" id="pubhtml-cancel-edit" class="pubhtml-btn-secondary" ${e.saving?"disabled":""}>H\u1EE7y s\u1EEDa</button>`:""}
            <button type="button" id="pubhtml-submit-btn" class="pubhtml-btn-primary" ${e.saving?"disabled":""}>
              <span>${e.saving?"\u0110ang l\u01B0u...":e.editingId?"L\u01B0u thay \u0111\u1ED5i l\xEAn Trang ch\u1EE7":"\u0110\u0103ng l\xEAn Trang ch\u1EE7"}</span>
            </button>
          </div>
        `;return`
      <div class="pubhtml-shell">
        <section class="pubhtml-header-card surface-panel">
          <div class="pubhtml-header-copy">
            <div class="pubhtml-header-badge">
              ${T}
              <span>C\xF4ng khai \xB7 G\xF3c h\u1ECDc m\u1EDF Trang ch\u1EE7</span>
            </div>
            <h1 class="pubhtml-title">Th\u01B0 vi\u1EC7n HTML Trang ch\u1EE7 (Mi\u1EC5n ph\xED)</h1>
          </div>
        </section>

        <section class="mob-kpi-strip mob-kpi-3 pubhtml-kpi-strip grid grid-cols-3 gap-3" aria-label="Th\u1ED1ng k\xEA Th\u01B0 vi\u1EC7n m\u1EDF">
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted">
              <span class="mob-hide">T\u1ED5ng m\u1EE5c c\xF4ng khai</span>
              <span class="mob-only">T\u1ED5ng m\u1EE5c</span>
            </div>
            <div class="text-lg sm:text-2xl font-black text-ink-navy font-display tabular-nums mt-1">${u}</div>
          </div>
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted">
              <span class="mob-hide">Game vui HTML</span>
              <span class="mob-only">Game vui</span>
            </div>
            <div class="text-lg sm:text-2xl font-black text-brand-red font-display tabular-nums mt-1">${i}</div>
          </div>
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted">
              <span class="mob-hide">T\xE0i li\u1EC7u HTML</span>
              <span class="mob-only">T\xE0i li\u1EC7u</span>
            </div>
            <div class="text-lg sm:text-2xl font-black text-emerald-700 font-display tabular-nums mt-1">${o}</div>
          </div>
        </section>

        <section class="pubhtml-form-card surface-panel" aria-label="Bi\u1EC3u m\u1EABu \u0111\u0103ng HTML Trang ch\u1EE7">
          <div class="pubhtml-form-head">
            <div>
              <h2 class="pubhtml-form-title">
                ${e.editingId?`Ch\u1EC9nh s\u1EEDa m\u1EE5c: ${a(t,e.title||e.editingId)}`:v===1?"\u0110\u0103ng m\u1EE5c HTML m\u1EDBi l\xEAn Trang ch\u1EE7":v==="code"?"D\xE1n m\xE3 ngu\u1ED3n HTML5":"Th\xF4ng tin hi\u1EC3n th\u1ECB tr\xEAn Trang ch\u1EE7"}
              </h2>
              ${e.editingId?'<p class="pubhtml-form-desc">C\xF3 th\u1EC3 s\u1EEDa th\xF4ng tin hi\u1EC3n th\u1ECB m\xE0 kh\xF4ng c\u1EA7n t\u1EA3i l\u1EA1i file, ho\u1EB7c ch\u1ECDn file/m\xE3 m\u1EDBi \u0111\u1EC3 thay th\u1EBF.</p>':v===2?'<p class="pubhtml-form-desc">Ho\xE0n thi\u1EC7n ti\xEAu \u0111\u1EC1, ph\xE2n lo\u1EA1i v\xE0 \u1EA3nh b\xECa r\u1ED3i nh\u1EA5n \u0110\u0103ng l\xEAn Trang ch\u1EE7.</p>':""}
            </div>
            ${e.editingId?'<span class="pubhtml-edit-badge">\u0110ang s\u1EEDa</span>':""}
          </div>
          ${A}
        </section>

        <section class="pubhtml-list-section surface-panel" aria-label="Danh s\xE1ch HTML \u0111ang c\xF4ng khai">
          <div class="pubhtml-list-header">
            <div>
              <h2 class="pubhtml-list-title">\u0110ang hi\u1EC3n th\u1ECB tr\xEAn Trang ch\u1EE7 (${u})</h2>
              <p class="pubhtml-list-desc">M\u1EE5c m\u1EDBi nh\u1EA5t lu\xF4n n\u1EB1m \u0111\u1EA7u danh s\xE1ch G\xF3c h\u1ECDc m\u1EDF.</p>
            </div>
          </div>

          <div class="pubhtml-list-toolbar">
            <div class="pubhtml-search-wrap">
              <span class="pubhtml-search-icon" aria-hidden="true">${d}</span>
              <input id="pubhtml-search" type="search" class="pubhtml-search-input" placeholder="T\xECm theo ti\xEAu \u0111\u1EC1, t\xEAn file, m\xF4 t\u1EA3..." value="${a(t,e.searchQuery)}" />
            </div>
            <div class="pubhtml-filter-pills mob-chip-rail" role="tablist" aria-label="L\u1ECDc theo lo\u1EA1i">
              <button type="button" data-pubhtml-filter="all" class="pubhtml-filter-pill ${e.filterCat==="all"?"is-active":""}">T\u1EA5t c\u1EA3 (${u})</button>
              <button type="button" data-pubhtml-filter="game" class="pubhtml-filter-pill ${e.filterCat==="game"?"is-active":""}">Game vui (${i})</button>
              <button type="button" data-pubhtml-filter="doc" class="pubhtml-filter-pill ${e.filterCat==="doc"?"is-active":""}">T\xE0i li\u1EC7u (${o})</button>
            </div>
          </div>

          <div id="pubhtml-item-list" class="pubhtml-item-list">
            ${Q(t,n,e)}
          </div>
        </section>
      </div>
    `}function X(t,e){if(!e)return;const n=P(t),u=C(t);e.querySelectorAll("[data-pubhtml-edit]").forEach(i=>{i.onclick=()=>{const o=i.getAttribute("data-pubhtml-edit")||"",s=u.find(m=>String(m?.id||"")===o);s&&(n.editingId=o,n.step=2,n.uploadMode="file",n.title=s.title||"",n.category=s.category==="doc"?"doc":"game",n.tone=["crimson","cobalt","emerald"].includes(s.tone)?s.tone:"crimson",n.cover=L.has(s.cover)?s.cover:"/assets/card-html-game.svg",n.summary=s.summary||"",n.tagsText=Array.isArray(s.tags)?s.tags.join(", "):"",n.codeInput="",n.pendingBundle=null,n.existingFile=s.file||"",n.existingAppKey=s.appKey||_(s.file),n.pendingFileName=s.fileName||(s.file?String(s.file).split("/").pop():"")||"",n.pendingFileSize=s.fileSize||"",n.statusText="",t.render(),setTimeout(()=>{const m=document.querySelector(".pubhtml-form-card");m&&typeof m.scrollIntoView=="function"&&m.scrollIntoView({behavior:"smooth",block:"start"}),document.getElementById("pubhtml-title")?.focus()},20))}}),e.querySelectorAll("[data-pubhtml-delete]").forEach(i=>{i.onclick=()=>{const o=i.getAttribute("data-pubhtml-delete")||"",m=u.find(d=>String(d?.id||"")===o)?.title||o,T=async()=>{const d=await t.apiFetch("/api/public-html/delete",{method:"POST",body:{id:o}});if(!d||!d.ok){t.showToast(d?.error||"Kh\xF4ng th\u1EC3 x\xF3a m\u1EE5c HTML n\xE0y.","error");return}t.appState.data||(t.appState.data={}),t.appState.data.publicHtmlItems=Array.isArray(d.items)?d.items:C(t).filter(r=>String(r?.id||"")!==o),n.editingId===o&&z(n),t.showToast("\u0110\xE3 x\xF3a m\u1EE5c HTML kh\u1ECFi Trang ch\u1EE7.","success"),t.render()};typeof t.openConfirmModal=="function"?t.openConfirmModal({title:"X\xE1c nh\u1EADn x\xF3a kh\u1ECFi Trang ch\u1EE7",message:`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a "${m}" kh\u1ECFi G\xF3c h\u1ECDc m\u1EDF tr\xEAn Trang ch\u1EE7 kh\xF4ng?`,confirmLabel:"X\xF3a v\u0129nh vi\u1EC5n",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:T}):typeof t.confirmAction=="function"?Promise.resolve(t.confirmAction(`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a "${m}" kh\u1ECFi Trang ch\u1EE7?`)).then(d=>{d&&T()}):G.confirm(`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a "${m}" kh\u1ECFi Trang ch\u1EE7?`)&&T()}})}function x(t){const e=P(t),n=()=>{const l=document.getElementById("pubhtml-title"),p=document.getElementById("pubhtml-category"),g=document.getElementById("pubhtml-tone"),y=document.getElementById("pubhtml-tags"),h=document.getElementById("pubhtml-summary"),$=document.getElementById("pubhtml-code-input"),E=document.getElementById("pubhtml-entry-select");l&&(e.title=l.value),p&&(e.category=p.value==="doc"?"doc":"game"),g&&["crimson","cobalt","emerald"].includes(g.value)&&(e.tone=g.value),y&&(e.tagsText=y.value),h&&(e.summary=h.value),$&&(e.codeInput=$.value),E&&e.pendingBundle&&!e.pendingBundle.error&&(e.pendingBundle.entryFile=E.value)},u=async l=>{if(!l)return;n();const p=typeof t.getFileExtLower=="function"?t.getFileExtLower(l.name):(l.name.match(/\.[^.]+$/)?.[0]||"").toLowerCase();if(![".html",".htm",".zip"].includes(p)){const g="Ch\u1EC9 h\u1ED7 tr\u1EE3 file .html, .htm ho\u1EB7c g\xF3i .zip ch\u1EE9a file HTML.";e.pendingBundle={error:g,fileName:l.name},e.pendingFileName=l.name,e.pendingFileSize="",t.showToast(g,"error"),t.render();return}e.statusText="\u0110ang ki\u1EC3m tra g\xF3i HTML...",t.render();try{const g=await t.prepareHtmlAppBundle(l);e.pendingBundle=g,e.pendingFileName=l.name,e.pendingFileSize=M(t,g.totalBytes||l.size),e.uploadMode="file",e.step=2,e.statusText="",String(e.title||"").trim()||(e.title=R(t,l.name)),t.render()}catch(g){const y=g?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ECDc file HTML/ZIP.";e.pendingBundle={error:y,fileName:l.name},e.pendingFileName=l.name,e.pendingFileSize="",e.statusText="",t.showToast(y,"error"),t.render()}},i=document.getElementById("pubhtml-choose-code");i&&(i.onclick=()=>{n(),e.uploadMode="code",e.step="code",e.pendingBundle=null,e.statusText="",t.render(),setTimeout(()=>document.getElementById("pubhtml-code-input")?.focus(),0)});const o=document.getElementById("pubhtml-back-step1");o&&(o.onclick=()=>{n(),e.editingId?(e.uploadMode="file",e.step=2):e.step=1,t.render()});const s=document.getElementById("pubhtml-code-continue");s&&(s.onclick=()=>{if(n(),!String(e.codeInput||"").trim()){if(e.editingId&&e.existingFile){e.uploadMode="file",e.step=2,t.render();return}t.showToast("Vui l\xF2ng d\xE1n m\xE3 HTML tr\u01B0\u1EDBc khi ti\u1EBFp t\u1EE5c.","warning"),document.getElementById("pubhtml-code-input")?.focus();return}e.uploadMode="code",e.step=2,t.render(),setTimeout(()=>document.getElementById("pubhtml-title")?.focus(),0)});const m=document.getElementById("pubhtml-edit-code");m&&(m.onclick=()=>{n(),e.uploadMode="code",e.step="code",t.render(),setTimeout(()=>document.getElementById("pubhtml-code-input")?.focus(),0)});const T=document.getElementById("pubhtml-reset-step1");T&&(T.onclick=()=>{z(e),t.render()});const d=document.getElementById("pubhtml-file-input");d&&(d.onchange=()=>{const l=d.files?.[0]||null;l&&u(l)});const r=document.getElementById("pubhtml-dropzone");r&&(r.addEventListener("dragenter",l=>{l.preventDefault(),r.classList.add("is-dragover")}),r.addEventListener("dragover",l=>{l.preventDefault(),r.classList.add("is-dragover")}),r.addEventListener("dragleave",l=>{r.contains(l.relatedTarget)||r.classList.remove("is-dragover")}),r.addEventListener("drop",l=>{l.preventDefault(),r.classList.remove("is-dragover");const p=l.dataTransfer?.files?.[0]||null;p&&u(p)}));const I=document.getElementById("pubhtml-title");I&&(I.oninput=()=>e.title=I.value);const S=document.getElementById("pubhtml-category");S&&(S.onchange=()=>{const l=e.category;e.category=S.value==="doc"?"doc":"game",!e.editingId&&(l==="game"&&e.cover==="/assets/card-html-game.svg"&&e.category==="doc"||l==="doc"&&e.cover==="/assets/card-sky-emerald-pattern.svg"&&e.category==="game")&&(e.cover=e.category==="doc"?"/assets/card-sky-emerald-pattern.svg":"/assets/card-html-game.svg",n(),t.render())});const f=document.getElementById("pubhtml-tone");f&&(f.onchange=()=>{["crimson","cobalt","emerald"].includes(f.value)&&(e.tone=f.value)});const k=document.getElementById("pubhtml-tags");k&&(k.oninput=()=>e.tagsText=k.value);const v=document.getElementById("pubhtml-summary");v&&(v.oninput=()=>e.summary=v.value);const w=document.getElementById("pubhtml-code-input");w&&(w.oninput=()=>e.codeInput=w.value);const A=document.getElementById("pubhtml-entry-select");A&&(A.onchange=()=>{e.pendingBundle&&!e.pendingBundle.error&&(e.pendingBundle.entryFile=A.value)}),document.querySelectorAll("[data-pubhtml-cover]").forEach(l=>{l.onclick=()=>{const p=l.getAttribute("data-pubhtml-cover")||"";L.has(p)&&(n(),e.cover=p,t.render())}});const c=document.getElementById("pubhtml-cancel-edit");c&&(c.onclick=()=>{z(e),t.render()});const N=document.getElementById("pubhtml-submit-btn");N&&(N.onclick=async()=>{if(e.saving)return;n();const l=String(e.title||"").trim();if(!l){t.showToast("Vui l\xF2ng nh\u1EADp ti\xEAu \u0111\u1EC1 hi\u1EC3n th\u1ECB tr\xEAn Trang ch\u1EE7.","warning"),document.getElementById("pubhtml-title")?.focus();return}if(l.length>160){t.showToast("Ti\xEAu \u0111\u1EC1 t\u1ED1i \u0111a 160 k\xFD t\u1EF1.","warning"),document.getElementById("pubhtml-title")?.focus();return}const p=h=>{e.statusText=h;const $=document.getElementById("pubhtml-status-text");$?$.textContent=h:t.render()};e.saving=!0,N.disabled=!0;const g=N.querySelector("span");g&&(g.textContent="\u0110ang l\u01B0u...");let y="";try{let h="",$="",E="",K="";const U=(b,F,H,te)=>{p(`\u0110ang t\u1EA3i g\xF3i HTML (${H}/${te} t\u1EC7p \xB7 \u0111\u1EE3t ${b}/${F})...`)};if(e.uploadMode==="file"&&e.pendingBundle&&!e.pendingBundle.error){p("\u0110ang t\u1EA3i file HTML l\xEAn m\xE1y ch\u1EE7...");const b=await t.uploadHtmlAppBundle(e.pendingBundle,U);h=b.url,$=b.appKey,y=b.appKey,E=e.pendingFileName||e.pendingBundle.fileName||`${q(l)}.html`,K=e.pendingFileSize||M(t,b.totalBytes||e.pendingBundle.totalBytes)}else if(e.uploadMode==="code"&&String(e.codeInput||"").trim()){p("\u0110ang \u0111\xF3ng g\xF3i v\xE0 t\u1EA3i m\xE3 HTML l\xEAn m\xE1y ch\u1EE7...");const b=`${q(l)}.html`,F=new File([e.codeInput],b,{type:"text/html"}),H=await t.prepareAndUploadHtmlFile(F,U);h=H.url,$=H.appKey,y=H.appKey,E=b,K=H.fileSize||M(t,F.size)}else if(e.editingId&&e.existingFile)h=e.existingFile,$=e.existingAppKey||_(e.existingFile),E=e.pendingFileName||String(e.existingFile).split("/").pop()||"index.html",K=e.pendingFileSize||"";else{const b=e.uploadMode==="code"?"Vui l\xF2ng d\xE1n m\xE3 HTML tr\u01B0\u1EDBc khi \u0111\u0103ng.":e.pendingBundle?.error||"Vui l\xF2ng ch\u1ECDn file .html, .htm ho\u1EB7c .zip tr\u01B0\u1EDBc khi \u0111\u0103ng.";t.showToast(b,"warning"),e.saving=!1,e.statusText="",t.render();return}if(!h||!h.startsWith("/html-apps/")&&!h.startsWith("/html-docs/"))throw new Error("\u0110\u01B0\u1EDDng d\u1EABn file HTML sau khi t\u1EA3i l\xEAn kh\xF4ng h\u1EE3p l\u1EC7.");p("\u0110ang l\u01B0u v\xE0o Th\u01B0 vi\u1EC7n Trang ch\u1EE7...");const Z={title:l,category:e.category==="doc"?"doc":"game",tone:["crimson","cobalt","emerald"].includes(e.tone)?e.tone:"crimson",cover:L.has(e.cover)?e.cover:"/assets/card-html-game.svg",summary:String(e.summary||"").trim().slice(0,320),tags:W(e.tagsText),file:h,appKey:$,fileName:E,fileSize:K};e.editingId&&(Z.id=e.editingId);const B=await t.apiFetch("/api/public-html/save",{method:"POST",body:Z});if(!B||!B.ok)throw y&&typeof t.deleteHtmlAppBundle=="function"&&t.deleteHtmlAppBundle({appKey:y}).catch(()=>{}),new Error(B?.error||"Kh\xF4ng th\u1EC3 l\u01B0u m\u1EE5c HTML v\xE0o th\u01B0 vi\u1EC7n Trang ch\u1EE7.");const ee=!!e.editingId;if(t.appState.data||(t.appState.data={}),Array.isArray(B.items))t.appState.data.publicHtmlItems=B.items;else if(B.item){const b=C(t).filter(F=>String(F?.id||"")!==String(B.item.id||""));t.appState.data.publicHtmlItems=[B.item,...b]}z(e),t.showToast(ee?"\u0110\xE3 c\u1EADp nh\u1EADt m\u1EE5c HTML tr\xEAn Trang ch\u1EE7!":"\u0110\xE3 \u0111\u0103ng m\u1EE5c HTML l\xEAn Trang ch\u1EE7!","success"),t.render()}catch(h){y&&typeof t.deleteHtmlAppBundle=="function"&&t.deleteHtmlAppBundle({appKey:y}).catch(()=>{}),e.saving=!1,e.statusText="",t.showToast(h?.message||"C\xF3 l\u1ED7i x\u1EA3y ra khi l\u01B0u m\u1EE5c HTML.","error"),t.render()}});const O=document.getElementById("pubhtml-search");O&&(O.oninput=()=>{e.searchQuery=O.value;const l=document.getElementById("pubhtml-item-list");l&&(l.innerHTML=Q(t,C(t),e),X(t,l))}),document.querySelectorAll("[data-pubhtml-filter]").forEach(l=>{l.onclick=()=>{const p=l.getAttribute("data-pubhtml-filter");!["all","game","doc"].includes(p)||e.filterCat===p||(n(),e.filterCat=p,t.render())}}),X(t,document.getElementById("pubhtml-item-list"))}G.MS_MAI_PUBLIC_HTML_STUDIO={createInitialState:D,render:Y,bindEvents:x}})(window);
