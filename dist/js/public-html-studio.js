(function(R){"use strict";const at=[{path:"/assets/card-html-game.svg",label:"Game t\u01B0\u01A1ng t\xE1c"},{path:"/assets/card-sky-emerald-pattern.svg",label:"Xanh ng\u1ECDc"},{path:"/assets/card-gold-orange-pattern.svg",label:"V\xE0ng cam"},{path:"/assets/card-pink-plum-pattern.svg",label:"H\u1ED3ng m\u1EADn"}],j=new Set(at.map(e=>e.path)),Z=[{id:"game",label:"Game vui HTML"},{id:"doc",label:"T\xE0i li\u1EC7u HTML"}],mt=/^[a-z0-9][a-z0-9_-]{0,47}$/;let W=null,it=0;function b(e){const t=String(e||"").trim().toLowerCase().replace(/[^a-z0-9_-]/g,"");return!t||t==="all"||t==="soon"||!mt.test(t)?"":t}function Y(e){return e==="game"?"Game vui HTML":e==="doc"?"T\xE0i li\u1EC7u HTML":e||"T\xE0i li\u1EC7u HTML"}function $(e){const t=e?.appState?.data?.publicHtmlCategories,a=Array.isArray(t)&&t.length>0?t:Z,r=[],s=new Set;return a.forEach(i=>{if(!i||typeof i!="object")return;const c=b(i.id);if(!c||s.has(c))return;s.add(c);const y=String(i.label||"").trim().slice(0,60)||Y(c);r.push({id:c,label:y})}),r.length===0&&Z.forEach(i=>{s.add(i.id),r.push({...i})}),F(e).forEach(i=>{if(!i||typeof i!="object")return;const c=b(i.category);if(!c||s.has(c))return;s.add(c);const y=String(i.categoryLabel||"").trim().slice(0,60)||Y(c);r.push({id:c,label:y})}),r}function lt(e,t,a){const r=b(t),d=$(e).find(c=>c.id===r);if(d&&d.label)return d.label;const i=String(a||"").trim().slice(0,60);return i||Y(r||"doc")}function V(e){if(!Array.isArray(e)||e.length===0)return"game";const t=e.find(a=>a.id==="game");return t?t.id:e[0].id}function J(){return{step:1,uploadMode:"file",editingId:"",title:"",category:"game",tone:"crimson",cover:"/assets/card-html-game.svg",summary:"",tagsText:"HTML5 t\u01B0\u01A1ng t\xE1c, Mi\u1EC5n ph\xED",codeInput:"",pendingBundle:null,pendingFileName:"",pendingFileSize:"",existingFile:"",existingAppKey:"",saving:!1,statusText:"",searchQuery:"",filterCat:"all",newCatInput:"",editingCatId:"",editingCatLabel:"",catSaving:!1,quickCatOpen:!1,quickCatLabel:"",quickCatSaving:!1}}function x(e){(!e.appState.publicHtmlStudio||typeof e.appState.publicHtmlStudio!="object")&&(e.appState.publicHtmlStudio=J());const t=e.appState.publicHtmlStudio;if(t.uploadMode!=="file"&&t.uploadMode!=="code"&&(t.uploadMode="file"),t.step!==1&&t.step!=="code"&&t.step!==2&&(t.step=1),t.editingId)t.step!=="code"&&(t.step=2);else if(t.step===2){const i=!!(t.pendingBundle&&!t.pendingBundle.error),c=!!String(t.codeInput||"").trim();!i&&!(t.uploadMode==="code"&&c)&&(t.step=1)}const a=$(e),r=new Set(a.map(i=>i.id)),s=b(t.category);!s||!r.has(s)?t.category=V(a):t.category=s,["crimson","cobalt","emerald"].includes(t.tone)||(t.tone="crimson"),j.has(t.cover)||(t.cover="/assets/card-html-game.svg");const d=t.filterCat==="all"?"all":b(t.filterCat);return d!=="all"&&!r.has(d)?t.filterCat="all":t.filterCat=d||"all",typeof t.newCatInput!="string"&&(t.newCatInput=""),typeof t.editingCatId!="string"&&(t.editingCatId=""),typeof t.editingCatLabel!="string"&&(t.editingCatLabel=""),typeof t.quickCatLabel!="string"&&(t.quickCatLabel=""),t.quickCatOpen=!!t.quickCatOpen,t.catSaving=!!t.catSaving,t.quickCatSaving=!!t.quickCatSaving,t}function G(e,t){const a=e.searchQuery||"",r=e.filterCat||"all",s=e.newCatInput||"",d=e.editingCatId||"",i=e.editingCatLabel||"",c=V($(t));Object.assign(e,J(),{category:c,searchQuery:a,filterCat:r,newCatInput:s,editingCatId:d,editingCatLabel:i})}function o(e,t){return e&&typeof e.escapeHtml=="function"?e.escapeHtml(t):String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function tt(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase().trim()}function st(e){return tt(e).replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60)||"index"}function ot(e){const t=String(e||"").trim().match(/^\/html-apps\/([a-zA-Z0-9_-]{4,100})(?:\/|$)/);return t?t[1]:""}function z(e,t){if(e&&typeof e.formatAppBundleSize=="function")return e.formatAppBundleSize(t);const a=Number(t||0);return a>=1024*1024?`${(a/(1024*1024)).toFixed(2).replace(/\.?0+$/,"")} MB`:`${Math.max(1,Math.round(a/1024))} KB`}function ht(e,t){return e&&typeof e.suggestTitleFromFilename=="function"?e.suggestTitleFromFilename(t):String(t||"").replace(/\.[^.]+$/,"").replace(/[-_]+/g," ").replace(/\s+/g," ").trim()}function gt(e){return String(e||"").split(",").map(t=>t.trim()).filter(Boolean).slice(0,5).map(t=>t.slice(0,40))}function F(e){const t=e?.appState?.data?.publicHtmlItems;return Array.isArray(t)?t:[]}function bt(e){const t=new Map;return e.forEach(a=>{if(!a||typeof a!="object")return;const r=b(a.category)||"doc";t.set(r,(t.get(r)||0)+1)}),t}function rt(e,t){e.appState.data||(e.appState.data={}),Array.isArray(t?.categories)&&(e.appState.data.publicHtmlCategories=t.categories),Array.isArray(t?.items)&&(e.appState.data.publicHtmlItems=t.items)}function ft(e){if(!e||typeof e.apiFetch!="function")return;const t=e?.appState?.data?.publicHtmlCategories;Array.isArray(t)&&t.length>0||W||Date.now()-it<3e3||(W=Promise.resolve().then(()=>e.apiFetch("/api/public/html-library")).then(a=>{if(!a||!a.ok)return;e.appState.data||(e.appState.data={});let r=!1;Array.isArray(a.categories)&&a.categories.length>0&&(e.appState.data.publicHtmlCategories=a.categories,r=!0),Array.isArray(a.items)&&(!Array.isArray(e.appState.data.publicHtmlItems)||e.appState.data.publicHtmlItems.length===0)&&(e.appState.data.publicHtmlItems=a.items,r=!0),r&&e.appState?.screen==="teacher"&&e.appState?.teacherTab==="publicHtml"&&typeof e.render=="function"&&e.render()}).catch(()=>{}).finally(()=>{W=null,it=Date.now()}))}function yt(e,t){const a=tt(t.searchQuery),r=t.filterCat||"all";return e.filter(s=>{if(!s||typeof s!="object")return!1;const d=b(s.category)||"doc";return r!=="all"&&d!==r?!1:a?tt([s.title,s.fileName,s.summary,s.categoryLabel,...Array.isArray(s.tags)?s.tags:[]].join(" ")).includes(a):!0})}function vt(e,t,a,r){const s=t.length>1,d=t.map(i=>{const c=a.get(i.id)||0;return r.editingCatId===i.id?`
            <div class="pubhtml-cat-chip is-editing" data-pubhtml-cat-chip="${o(e,i.id)}">
              <input id="pubhtml-edit-cat-input" data-pubhtml-edit-input="${o(e,i.id)}" type="text" maxlength="60" class="pubhtml-cat-edit-input" value="${o(e,r.editingCatLabel)}" placeholder="T\xEAn ph\xE2n lo\u1EA1i..." ${r.catSaving?"disabled":""} />
              <div class="pubhtml-cat-chip-actions">
                <button type="button" data-pubhtml-save-cat="${o(e,i.id)}" class="pubhtml-cat-chip-btn is-save" ${r.catSaving?"disabled":""}>${r.catSaving?"\u0110ang l\u01B0u...":"L\u01B0u"}</button>
                <button type="button" data-pubhtml-cancel-cat="${o(e,i.id)}" class="pubhtml-cat-chip-btn is-cancel" ${r.catSaving?"disabled":""}>H\u1EE7y</button>
              </div>
            </div>
          `:`
          <div class="pubhtml-cat-chip" data-pubhtml-cat-chip="${o(e,i.id)}">
            <span class="pubhtml-cat-chip-label">${o(e,i.label)}</span>
            <span class="pubhtml-cat-chip-count">${c}</span>
            <div class="pubhtml-cat-chip-actions">
              <button type="button" data-pubhtml-edit-cat="${o(e,i.id)}" class="pubhtml-cat-chip-btn is-edit" aria-label="\u0110\u1ED5i t\xEAn ph\xE2n lo\u1EA1i ${o(e,i.label)}" title="\u0110\u1ED5i t\xEAn" ${r.catSaving?"disabled":""}>S\u1EEDa</button>
              <button type="button" data-pubhtml-del-cat="${o(e,i.id)}" class="pubhtml-cat-chip-btn is-del" aria-label="X\xF3a ph\xE2n lo\u1EA1i ${o(e,i.label)}" title="${s?"X\xF3a ph\xE2n lo\u1EA1i":"C\u1EA7n gi\u1EEF l\u1EA1i \xEDt nh\u1EA5t 1 ph\xE2n lo\u1EA1i"}" ${!s||r.catSaving?"disabled":""}>X\xF3a</button>
            </div>
          </div>
        `}).join("");return`
      <section class="pubhtml-cat-mgr surface-panel" aria-label="Qu\u1EA3n l\xFD ph\xE2n lo\u1EA1i Th\u01B0 vi\u1EC7n m\u1EDF">
        <div class="pubhtml-cat-mgr-head">
          <div>
            <h2 class="pubhtml-cat-mgr-title">Qu\u1EA3n l\xFD ph\xE2n lo\u1EA1i (${t.length})</h2>
            <p class="pubhtml-cat-mgr-desc">Th\xEAm, \u0111\u1ED5i t\xEAn ho\u1EB7c x\xF3a ph\xE2n lo\u1EA1i; m\u1EE5c thu\u1ED9c ph\xE2n lo\u1EA1i b\u1ECB x\xF3a s\u1EBD t\u1EF1 \u0111\u1ED9ng chuy\u1EC3n sang ph\xE2n lo\u1EA1i \u0111\u1EA7u ti\xEAn c\xF2n l\u1EA1i.</p>
          </div>
        </div>
        <div class="pubhtml-cat-chips">${d}</div>
        <div class="pubhtml-cat-mgr-add">
          <input id="pubhtml-new-cat-input" type="text" maxlength="60" class="pubhtml-input pubhtml-cat-add-input" placeholder="Nh\u1EADp t\xEAn ph\xE2n lo\u1EA1i m\u1EDBi (v\xED d\u1EE5: T\u1EEB v\u1EF1ng l\u1EDBp 12)..." value="${o(e,r.newCatInput)}" ${r.catSaving?"disabled":""} />
          <button type="button" id="pubhtml-add-cat-btn" class="pubhtml-cat-add-btn" ${r.catSaving?"disabled":""}>+ Th\xEAm ph\xE2n lo\u1EA1i</button>
        </div>
      </section>
    `}function ct(e,t,a){const r=yt(t,a);return t.length===0?`
        <div class="pubhtml-empty-state">
          <p class="pubhtml-empty-title">Ch\u01B0a c\xF3 m\u1EE5c HTML c\xF4ng khai n\xE0o</p>
          <p class="pubhtml-empty-desc">C\xF4 Mai h\xE3y t\u1EA3i file .html / .zip ho\u1EB7c d\xE1n m\xE3 HTML \u1EDF bi\u1EC3u m\u1EABu ph\xEDa tr\xEAn \u0111\u1EC3 \u0111\u0103ng l\xEAn Trang ch\u1EE7.</p>
        </div>
      `:r.length===0?`
        <div class="pubhtml-empty-state">
          <p class="pubhtml-empty-title">Kh\xF4ng t\xECm th\u1EA5y m\u1EE5c ph\xF9 h\u1EE3p</p>
          <p class="pubhtml-empty-desc">Th\u1EED \u0111\u1ED5i t\u1EEB kh\xF3a t\xECm ki\u1EBFm ho\u1EB7c ch\u1ECDn b\u1ED9 l\u1ECDc T\u1EA5t c\u1EA3.</p>
        </div>
      `:r.map(s=>{const d=String(s.id||""),i=b(s.category)||"doc",c=i==="doc",y=i==="game",g=lt(e,i,s.categoryLabel),E=c?"is-doc":y?"is-game":"is-custom",v=j.has(s.cover)?s.cover:c?"/assets/card-sky-emerald-pattern.svg":"/assets/card-html-game.svg",C=String(s.file||""),N=s.fileName||(C?C.split("/").pop():"")||"index.html",D=s.fileSize||"",I=Array.isArray(s.tags)?s.tags.slice(0,5):[],w=["crimson","cobalt","emerald"].includes(s.tone)?s.tone:"crimson";return`
          <article class="pubhtml-item-card ${a.editingId&&a.editingId===d?"is-editing":""}" data-pubhtml-id="${o(e,d)}">
            <div class="pubhtml-item-cover-wrap is-tone-${o(e,w)}">
              <img src="${o(e,v)}" alt="${o(e,s.title||"")}" class="pubhtml-item-cover" loading="lazy" />
            </div>
            <div class="pubhtml-item-body">
              <div class="pubhtml-item-meta">
                <span class="pubhtml-cat-pill ${E}">${o(e,g)}</span>
                <span class="pubhtml-tone-pill is-${o(e,w)}">${w==="cobalt"?"Cobalt":w==="emerald"?"Emerald":"Crimson"}</span>
                ${s.createdAt?`<span class="pubhtml-item-date">${o(e,s.createdAt)}</span>`:""}
              </div>
              <h3 class="pubhtml-item-title">${o(e,s.title||"Kh\xF4ng ti\xEAu \u0111\u1EC1")}</h3>
              <div class="pubhtml-item-file">
                <span>${o(e,N)}</span>
                ${D?`<span>\xB7 ${o(e,D)}</span>`:""}
              </div>
              ${s.summary?`<p class="pubhtml-item-summary">${o(e,s.summary)}</p>`:""}
              ${I.length>0?`<div class="pubhtml-item-tags">${I.map(M=>`<span class="pubhtml-tag">${o(e,M)}</span>`).join("")}</div>`:""}
            </div>
            <div class="pubhtml-item-actions">
              ${C?`<a href="${o(e,C)}" target="_blank" rel="noopener" class="pubhtml-action-btn is-preview">Xem th\u1EED \u2197</a>`:""}
              <button type="button" data-pubhtml-edit="${o(e,d)}" class="pubhtml-action-btn is-edit">S\u1EEDa</button>
              <button type="button" data-pubhtml-delete="${o(e,d)}" class="pubhtml-action-btn is-delete">X\xF3a</button>
            </div>
          </article>
        `}).join("")}function Ct(e){const t=x(e),a=F(e),r=$(e),s=bt(a),d=a.length,i=r[0]||Z[0],c=s.get(i.id)||0,y=e?.ICONS?.upload||"",g=e?.ICONS?.codeTag||"",E=e?.ICONS?.globe||"",v=e?.ICONS?.search||"",C=!!(t.pendingBundle&&!t.pendingBundle.error),N=C?t.pendingFileName||t.pendingBundle.fileName||"index.html":t.editingId&&t.existingFile?`\u0110ang d\xF9ng: ${t.pendingFileName||t.existingFile}`:"Ch\u1ECDn ho\u1EB7c k\xE9o th\u1EA3 file .html, .htm ho\u1EB7c .zip",D=C?`${t.pendingFileSize||z(e,t.pendingBundle.totalBytes)} \xB7 ${t.pendingBundle.files?.length||1} t\u1EC7p \xB7 Nh\u1EA5n \u0111\u1EC3 \u0111\u1ED5i file kh\xE1c`:t.editingId&&t.existingFile?`${t.pendingFileSize?`${t.pendingFileSize} \xB7 `:""}Ch\u1ECDn file m\u1EDBi n\u1EBFu mu\u1ED1n thay th\u1EBF`:"H\u1ED7 tr\u1EE3 1 file HTML t\u1EF1 ch\u1EE9a ho\u1EB7c g\xF3i ZIP c\xF3 CSS/JS/\u1EA3nh/\xE2m thanh \u0111i k\xE8m",I=C&&Array.isArray(t.pendingBundle.htmlEntries)?t.pendingBundle.htmlEntries:[],w=t.uploadMode==="file"&&I.length>1?`
          <div class="pubhtml-field">
            <label for="pubhtml-entry-select" class="pubhtml-label">Trang m\u1EDF \u0111\u1EA7u trong g\xF3i ZIP</label>
            <select id="pubhtml-entry-select" class="pubhtml-select">
              ${I.map(m=>`<option value="${o(e,m)}" ${m===t.pendingBundle.entryFile?"selected":""}>${o(e,m)}</option>`).join("")}
            </select>
          </div>
        `:"",L=t.editingId?t.step==="code"?"code":2:t.step||1,M=t.uploadMode==="code"&&String(t.codeInput||"").trim()?`\u2713 M\xE3 HTML \u0111\xE3 s\u1EB5n s\xE0ng \xB7 ${z(e,new Blob([t.codeInput]).size)}`:C?`\u2713 ${t.pendingFileName||t.pendingBundle.fileName||"index.html"} \xB7 ${t.pendingFileSize||z(e,t.pendingBundle.totalBytes)}`:t.editingId&&t.existingFile?`\u0110ang d\xF9ng: ${t.pendingFileName||t.existingFile}${t.pendingFileSize?` \xB7 ${t.pendingFileSize}`:""}`:"",_=L===1?`
          <input id="pubhtml-file-input" type="file" accept=".html,.htm,.zip" class="sr-only" />
          <div class="pubhtml-big-grid">
            <label for="pubhtml-file-input" id="pubhtml-dropzone" class="pubhtml-big-card is-file">
              <span class="pubhtml-big-icon" aria-hidden="true">${y}</span>
              <span>
                <span class="pubhtml-big-title">T\u1EA3i file .html / .zip</span>
                <span class="pubhtml-big-sub">Ch\u1ECDn ho\u1EB7c k\xE9o th\u1EA3 file .html, .htm ho\u1EB7c g\xF3i .zip t\u1EEB m\xE1y</span>
              </span>
            </label>
            <button type="button" id="pubhtml-choose-code" class="pubhtml-big-card is-code">
              <span class="pubhtml-big-icon" aria-hidden="true">${g}</span>
              <span>
                <span class="pubhtml-big-title">D\xE1n m\xE3 HTML</span>
                <span class="pubhtml-big-sub">D\xE1n tr\u1EF1c ti\u1EBFp m\xE3 ngu\u1ED3n HTML5 \u0111\u1EC3 t\u1EA1o nhanh</span>
              </span>
            </button>
          </div>
          ${t.pendingBundle&&t.pendingBundle.error?`<div class="pubhtml-error-banner" role="alert">${o(e,t.pendingBundle.error)}</div>`:""}
          ${t.statusText?`<div id="pubhtml-status-text" class="pubhtml-status-text" role="status" aria-live="polite">${o(e,t.statusText)}</div>`:""}
        `:L==="code"?`
          <div class="pubhtml-source-block">
            <div class="pubhtml-code-step-head">
              <label for="pubhtml-code-input" class="pubhtml-label">M\xE3 ngu\u1ED3n HTML5</label>
              <button type="button" id="pubhtml-back-step1" class="pubhtml-ready-btn">${t.editingId?"\u2190 Quay l\u1EA1i c\u1EA5u h\xECnh":"\u2190 Ch\u1ECDn c\xE1ch kh\xE1c"}</button>
            </div>
            <textarea id="pubhtml-code-input" class="pubhtml-code-textarea" rows="8" placeholder="D\xE1n to\xE0n b\u1ED9 m\xE3 &lt;!DOCTYPE html&gt;...&lt;/html&gt; v\xE0o \u0111\xE2y...">${o(e,t.codeInput)}</textarea>
            ${t.editingId&&t.existingFile?`<p class="pubhtml-field-hint">\u0110\u1EC3 tr\u1ED1ng \xF4 n\xE0y n\u1EBFu mu\u1ED1n gi\u1EEF nguy\xEAn file hi\u1EC7n t\u1EA1i (${o(e,t.pendingFileName||t.existingFile)}).</p>`:""}
            <div class="pubhtml-form-actions">
              <button type="button" id="pubhtml-code-continue" class="pubhtml-btn-primary">
                <span>Ti\u1EBFp t\u1EE5c c\u1EA5u h\xECnh \u2192</span>
              </button>
            </div>
          </div>
        `:`
          <div class="pubhtml-ready-bar">
            <input id="pubhtml-file-input" type="file" accept=".html,.htm,.zip" class="sr-only" />
            <div class="pubhtml-ready-badge">${o(e,M)}</div>
            <div class="pubhtml-ready-actions">
              <label for="pubhtml-file-input" id="pubhtml-change-file" class="pubhtml-ready-btn">\u0110\u1ED5i file</label>
              <button type="button" id="pubhtml-edit-code" class="pubhtml-ready-btn">${t.uploadMode==="code"?"S\u1EEDa m\xE3 HTML":"D\xE1n m\xE3 HTML"}</button>
              ${t.editingId?"":'<button type="button" id="pubhtml-reset-step1" class="pubhtml-ready-btn">\u2190 Ch\u1ECDn l\u1EA1i</button>'}
            </div>
          </div>
          ${t.pendingBundle&&t.pendingBundle.error?`<div class="pubhtml-error-banner" role="alert">${o(e,t.pendingBundle.error)}</div>`:""}
          ${w}

          <div class="pubhtml-fields-grid">
            <div class="pubhtml-field pubhtml-field-span2">
              <label for="pubhtml-title" class="pubhtml-label">Ti\xEAu \u0111\u1EC1 hi\u1EC3n th\u1ECB <span class="text-rose-600">*</span></label>
              <input id="pubhtml-title" type="text" required maxlength="160" class="pubhtml-input" placeholder="V\xED d\u1EE5: Game L\u1EADt Th\u1EBB T\u1EEB V\u1EF1ng Unit 5" value="${o(e,t.title)}" />
            </div>

            <div class="pubhtml-field">
              <label for="pubhtml-category" class="pubhtml-label">Ph\xE2n lo\u1EA1i</label>
              <div class="pubhtml-cat-select-row">
                <select id="pubhtml-category" class="pubhtml-select">
                  ${r.map(m=>`<option value="${o(e,m.id)}" ${t.category===m.id?"selected":""}>${o(e,m.label)}</option>`).join("")}
                </select>
                <button type="button" id="pubhtml-quick-add-cat" class="pubhtml-quick-cat-btn" aria-expanded="${t.quickCatOpen?"true":"false"}">+ T\u1EA1o m\u1EDBi</button>
              </div>
              ${t.quickCatOpen?`
                    <div class="pubhtml-quick-cat-box">
                      <input id="pubhtml-quick-cat-input" type="text" maxlength="60" class="pubhtml-input pubhtml-quick-cat-input" placeholder="T\xEAn ph\xE2n lo\u1EA1i m\u1EDBi..." value="${o(e,t.quickCatLabel)}" ${t.quickCatSaving?"disabled":""} />
                      <div class="pubhtml-quick-cat-actions">
                        <button type="button" id="pubhtml-quick-cat-save" class="pubhtml-quick-cat-save" ${t.quickCatSaving?"disabled":""}>${t.quickCatSaving?"\u0110ang l\u01B0u...":"L\u01B0u"}</button>
                        <button type="button" id="pubhtml-quick-cat-cancel" class="pubhtml-quick-cat-cancel" ${t.quickCatSaving?"disabled":""}>H\u1EE7y</button>
                      </div>
                    </div>
                  `:""}
            </div>

            <div class="pubhtml-field">
              <label for="pubhtml-tone" class="pubhtml-label">T\xF4ng m\xE0u th\u1EBB</label>
              <select id="pubhtml-tone" class="pubhtml-select">
                <option value="crimson" ${t.tone==="crimson"?"selected":""}>\u0110\u1ECF H\u1ED3ng Ng\u1ECDc (Crimson)</option>
                <option value="cobalt" ${t.tone==="cobalt"?"selected":""}>Xanh \u0110\u1EA1i D\u01B0\u01A1ng (Cobalt)</option>
                <option value="emerald" ${t.tone==="emerald"?"selected":""}>Xanh Ng\u1ECDc L\u1EE5c (Emerald)</option>
              </select>
            </div>

            <div class="pubhtml-field pubhtml-field-span2">
              <label for="pubhtml-tags" class="pubhtml-label">Nh\xE3n g\u1EAFn tr\xEAn th\u1EBB (ng\u0103n c\xE1ch b\u1EB1ng d\u1EA5u ph\u1EA9y)</label>
              <input id="pubhtml-tags" type="text" maxlength="200" class="pubhtml-input" placeholder="HTML5 t\u01B0\u01A1ng t\xE1c, Mi\u1EC5n ph\xED" value="${o(e,t.tagsText)}" />
            </div>

            <div class="pubhtml-field pubhtml-field-span2">
              <label for="pubhtml-summary" class="pubhtml-label">M\xF4 t\u1EA3 ng\u1EAFn</label>
              <textarea id="pubhtml-summary" class="pubhtml-textarea" rows="2" maxlength="320" placeholder="M\xF4 t\u1EA3 1\u20132 c\xE2u \u0111\u1EC3 h\u1ECDc sinh v\xE0 ph\u1EE5 huynh bi\u1EBFt n\u1ED9i dung b\xEAn trong...">${o(e,t.summary)}</textarea>
            </div>

            <div class="pubhtml-field pubhtml-field-span2">
              <span class="pubhtml-label">\u1EA2nh b\xECa th\u1EBB tr\xEAn Trang ch\u1EE7</span>
              <div class="pubhtml-cover-grid">
                ${at.map(m=>`
                    <button type="button" data-pubhtml-cover="${o(e,m.path)}" class="pubhtml-cover-option ${t.cover===m.path?"is-selected":""}" aria-pressed="${t.cover===m.path?"true":"false"}">
                      <img src="${o(e,m.path)}" alt="${o(e,m.label)}" class="pubhtml-cover-thumb" />
                      <span class="pubhtml-cover-label">${o(e,m.label)}</span>
                    </button>
                  `).join("")}
              </div>
            </div>
          </div>

          ${t.statusText?`<div id="pubhtml-status-text" class="pubhtml-status-text" role="status" aria-live="polite">${o(e,t.statusText)}</div>`:""}

          <div class="pubhtml-form-actions">
            ${t.editingId?`<button type="button" id="pubhtml-cancel-edit" class="pubhtml-btn-secondary" ${t.saving?"disabled":""}>H\u1EE7y s\u1EEDa</button>`:""}
            <button type="button" id="pubhtml-submit-btn" class="pubhtml-btn-primary" ${t.saving?"disabled":""}>
              <span>${t.saving?"\u0110ang l\u01B0u...":t.editingId?"L\u01B0u thay \u0111\u1ED5i l\xEAn Trang ch\u1EE7":"\u0110\u0103ng l\xEAn Trang ch\u1EE7"}</span>
            </button>
          </div>
        `;return`
      <div class="pubhtml-shell">
        <section class="pubhtml-header-card surface-panel">
          <div class="pubhtml-header-copy">
            <div class="pubhtml-header-badge">
              ${E}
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
            <div class="text-lg sm:text-2xl font-black text-ink-navy font-display tabular-nums mt-1">${d}</div>
          </div>
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted">
              <span class="mob-hide">S\u1ED1 ph\xE2n lo\u1EA1i</span>
              <span class="mob-only">Ph\xE2n lo\u1EA1i</span>
            </div>
            <div class="text-lg sm:text-2xl font-black text-brand-red font-display tabular-nums mt-1">${r.length}</div>
          </div>
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted truncate">${o(e,i.label)}</div>
            <div class="text-lg sm:text-2xl font-black text-emerald-700 font-display tabular-nums mt-1">${c}</div>
          </div>
        </section>

        <section class="pubhtml-form-card surface-panel" aria-label="Bi\u1EC3u m\u1EABu \u0111\u0103ng HTML Trang ch\u1EE7">
          <div class="pubhtml-form-head">
            <div>
              <h2 class="pubhtml-form-title">
                ${t.editingId?`Ch\u1EC9nh s\u1EEDa m\u1EE5c: ${o(e,t.title||t.editingId)}`:L===1?"\u0110\u0103ng m\u1EE5c HTML m\u1EDBi l\xEAn Trang ch\u1EE7":L==="code"?"D\xE1n m\xE3 ngu\u1ED3n HTML5":"Th\xF4ng tin hi\u1EC3n th\u1ECB tr\xEAn Trang ch\u1EE7"}
              </h2>
              ${t.editingId?'<p class="pubhtml-form-desc">C\xF3 th\u1EC3 s\u1EEDa th\xF4ng tin hi\u1EC3n th\u1ECB m\xE0 kh\xF4ng c\u1EA7n t\u1EA3i l\u1EA1i file, ho\u1EB7c ch\u1ECDn file/m\xE3 m\u1EDBi \u0111\u1EC3 thay th\u1EBF.</p>':L===2?'<p class="pubhtml-form-desc">Ho\xE0n thi\u1EC7n ti\xEAu \u0111\u1EC1, ph\xE2n lo\u1EA1i v\xE0 \u1EA3nh b\xECa r\u1ED3i nh\u1EA5n \u0110\u0103ng l\xEAn Trang ch\u1EE7.</p>':""}
            </div>
            ${t.editingId?'<span class="pubhtml-edit-badge">\u0110ang s\u1EEDa</span>':""}
          </div>
          ${_}
        </section>

        ${vt(e,r,s,t)}

        <section class="pubhtml-list-section surface-panel" aria-label="Danh s\xE1ch HTML \u0111ang c\xF4ng khai">
          <div class="pubhtml-list-header">
            <div>
              <h2 class="pubhtml-list-title">\u0110ang hi\u1EC3n th\u1ECB tr\xEAn Trang ch\u1EE7 (${d})</h2>
              <p class="pubhtml-list-desc">M\u1EE5c m\u1EDBi nh\u1EA5t lu\xF4n n\u1EB1m \u0111\u1EA7u danh s\xE1ch G\xF3c h\u1ECDc m\u1EDF.</p>
            </div>
          </div>

          <div class="pubhtml-list-toolbar">
            <div class="pubhtml-search-wrap">
              <span class="pubhtml-search-icon" aria-hidden="true">${v}</span>
              <input id="pubhtml-search" type="search" class="pubhtml-search-input" placeholder="T\xECm theo ti\xEAu \u0111\u1EC1, t\xEAn file, m\xF4 t\u1EA3..." value="${o(e,t.searchQuery)}" />
            </div>
            <div class="pubhtml-filter-pills mob-chip-rail" role="tablist" aria-label="L\u1ECDc theo lo\u1EA1i">
              <button type="button" data-pubhtml-filter="all" class="pubhtml-filter-pill ${t.filterCat==="all"?"is-active":""}">T\u1EA5t c\u1EA3 (${d})</button>
              ${r.map(m=>{const X=s.get(m.id)||0;return`<button type="button" data-pubhtml-filter="${o(e,m.id)}" class="pubhtml-filter-pill ${t.filterCat===m.id?"is-active":""}">${o(e,m.label)} (${X})</button>`}).join("")}
            </div>
          </div>

          <div id="pubhtml-item-list" class="pubhtml-item-list">
            ${ct(e,a,t)}
          </div>
        </section>
      </div>
    `}function dt(e,t){if(!t)return;const a=x(e),r=F(e);t.querySelectorAll("[data-pubhtml-edit]").forEach(s=>{s.onclick=()=>{const d=s.getAttribute("data-pubhtml-edit")||"",i=r.find(c=>String(c?.id||"")===d);i&&(a.editingId=d,a.step=2,a.uploadMode="file",a.title=i.title||"",a.category=b(i.category)||V($(e)),a.quickCatOpen=!1,a.quickCatLabel="",a.tone=["crimson","cobalt","emerald"].includes(i.tone)?i.tone:"crimson",a.cover=j.has(i.cover)?i.cover:"/assets/card-html-game.svg",a.summary=i.summary||"",a.tagsText=Array.isArray(i.tags)?i.tags.join(", "):"",a.codeInput="",a.pendingBundle=null,a.existingFile=i.file||"",a.existingAppKey=i.appKey||ot(i.file),a.pendingFileName=i.fileName||(i.file?String(i.file).split("/").pop():"")||"",a.pendingFileSize=i.fileSize||"",a.statusText="",e.render(),setTimeout(()=>{const c=document.querySelector(".pubhtml-form-card");c&&typeof c.scrollIntoView=="function"&&c.scrollIntoView({behavior:"smooth",block:"start"}),document.getElementById("pubhtml-title")?.focus()},20))}}),t.querySelectorAll("[data-pubhtml-delete]").forEach(s=>{s.onclick=()=>{const d=s.getAttribute("data-pubhtml-delete")||"",c=r.find(g=>String(g?.id||"")===d)?.title||d,y=async()=>{const g=await e.apiFetch("/api/public-html/delete",{method:"POST",body:{id:d}});if(!g||!g.ok){e.showToast(g?.error||"Kh\xF4ng th\u1EC3 x\xF3a m\u1EE5c HTML n\xE0y.","error");return}e.appState.data||(e.appState.data={}),Array.isArray(g.categories)&&(e.appState.data.publicHtmlCategories=g.categories),e.appState.data.publicHtmlItems=Array.isArray(g.items)?g.items:F(e).filter(E=>String(E?.id||"")!==d),a.editingId===d&&G(a,e),e.showToast("\u0110\xE3 x\xF3a m\u1EE5c HTML kh\u1ECFi Trang ch\u1EE7.","success"),e.render()};typeof e.openConfirmModal=="function"?e.openConfirmModal({title:"X\xE1c nh\u1EADn x\xF3a kh\u1ECFi Trang ch\u1EE7",message:`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a "${c}" kh\u1ECFi G\xF3c h\u1ECDc m\u1EDF tr\xEAn Trang ch\u1EE7 kh\xF4ng?`,confirmLabel:"X\xF3a v\u0129nh vi\u1EC5n",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:y}):typeof e.confirmAction=="function"?Promise.resolve(e.confirmAction(`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a "${c}" kh\u1ECFi Trang ch\u1EE7?`)).then(g=>{g&&y()}):R.confirm(`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a "${c}" kh\u1ECFi Trang ch\u1EE7?`)&&y()}})}function St(e){const t=x(e);ft(e);const a=()=>{const n=document.getElementById("pubhtml-title"),l=document.getElementById("pubhtml-category"),u=document.getElementById("pubhtml-tone"),p=document.getElementById("pubhtml-tags"),f=document.getElementById("pubhtml-summary"),S=document.getElementById("pubhtml-code-input"),q=document.getElementById("pubhtml-entry-select"),B=document.getElementById("pubhtml-new-cat-input"),A=document.getElementById("pubhtml-edit-cat-input"),H=document.getElementById("pubhtml-quick-cat-input");if(n&&(t.title=n.value),l){const h=b(l.value);h&&(t.category=h)}u&&["crimson","cobalt","emerald"].includes(u.value)&&(t.tone=u.value),p&&(t.tagsText=p.value),f&&(t.summary=f.value),S&&(t.codeInput=S.value),q&&t.pendingBundle&&!t.pendingBundle.error&&(t.pendingBundle.entryFile=q.value),B&&(t.newCatInput=B.value),A&&(t.editingCatLabel=A.value),H&&(t.quickCatLabel=H.value)},r=async n=>{const l=await e.apiFetch("/api/public-html/categories/save",{method:"POST",body:n});if(!l||!l.ok)throw new Error(l?.error||"Kh\xF4ng th\u1EC3 l\u01B0u ph\xE2n lo\u1EA1i.");if(rt(e,l),l.category&&l.category.id&&(!Array.isArray(e.appState.data.publicHtmlCategories)||!e.appState.data.publicHtmlCategories.some(u=>u.id===l.category.id))){const u=$(e).filter(p=>p.id!==l.category.id);e.appState.data.publicHtmlCategories=[...u,l.category]}return l},s=async n=>{if(!n)return;a();const l=typeof e.getFileExtLower=="function"?e.getFileExtLower(n.name):(n.name.match(/\.[^.]+$/)?.[0]||"").toLowerCase();if(![".html",".htm",".zip"].includes(l)){const u="Ch\u1EC9 h\u1ED7 tr\u1EE3 file .html, .htm ho\u1EB7c g\xF3i .zip ch\u1EE9a file HTML.";t.pendingBundle={error:u,fileName:n.name},t.pendingFileName=n.name,t.pendingFileSize="",e.showToast(u,"error"),e.render();return}t.statusText="\u0110ang ki\u1EC3m tra g\xF3i HTML...",e.render();try{const u=await e.prepareHtmlAppBundle(n);t.pendingBundle=u,t.pendingFileName=n.name,t.pendingFileSize=z(e,u.totalBytes||n.size),t.uploadMode="file",t.step=2,t.statusText="",String(t.title||"").trim()||(t.title=ht(e,n.name)),e.render()}catch(u){const p=u?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ECDc file HTML/ZIP.";t.pendingBundle={error:p,fileName:n.name},t.pendingFileName=n.name,t.pendingFileSize="",t.statusText="",e.showToast(p,"error"),e.render()}},d=document.getElementById("pubhtml-choose-code");d&&(d.onclick=()=>{a(),t.uploadMode="code",t.step="code",t.pendingBundle=null,t.statusText="",e.render(),setTimeout(()=>document.getElementById("pubhtml-code-input")?.focus(),0)});const i=document.getElementById("pubhtml-back-step1");i&&(i.onclick=()=>{a(),t.editingId?(t.uploadMode="file",t.step=2):t.step=1,e.render()});const c=document.getElementById("pubhtml-code-continue");c&&(c.onclick=()=>{if(a(),!String(t.codeInput||"").trim()){if(t.editingId&&t.existingFile){t.uploadMode="file",t.step=2,e.render();return}e.showToast("Vui l\xF2ng d\xE1n m\xE3 HTML tr\u01B0\u1EDBc khi ti\u1EBFp t\u1EE5c.","warning"),document.getElementById("pubhtml-code-input")?.focus();return}t.uploadMode="code",t.step=2,e.render(),setTimeout(()=>document.getElementById("pubhtml-title")?.focus(),0)});const y=document.getElementById("pubhtml-edit-code");y&&(y.onclick=()=>{a(),t.uploadMode="code",t.step="code",e.render(),setTimeout(()=>document.getElementById("pubhtml-code-input")?.focus(),0)});const g=document.getElementById("pubhtml-reset-step1");g&&(g.onclick=()=>{G(t,e),e.render()});const E=document.getElementById("pubhtml-file-input");E&&(E.onchange=()=>{const n=E.files?.[0]||null;n&&s(n)});const v=document.getElementById("pubhtml-dropzone");v&&(v.addEventListener("dragenter",n=>{n.preventDefault(),v.classList.add("is-dragover")}),v.addEventListener("dragover",n=>{n.preventDefault(),v.classList.add("is-dragover")}),v.addEventListener("dragleave",n=>{v.contains(n.relatedTarget)||v.classList.remove("is-dragover")}),v.addEventListener("drop",n=>{n.preventDefault(),v.classList.remove("is-dragover");const l=n.dataTransfer?.files?.[0]||null;l&&s(l)}));const C=document.getElementById("pubhtml-title");C&&(C.oninput=()=>t.title=C.value);const N=document.getElementById("pubhtml-category");N&&(N.onchange=()=>{const n=t.category,l=b(N.value);l&&(t.category=l,!t.editingId&&(n==="game"&&t.cover==="/assets/card-html-game.svg"&&t.category==="doc"||n==="doc"&&t.cover==="/assets/card-sky-emerald-pattern.svg"&&t.category==="game")&&(t.cover=t.category==="doc"?"/assets/card-sky-emerald-pattern.svg":"/assets/card-html-game.svg",a(),e.render()))});const D=document.getElementById("pubhtml-quick-add-cat");D&&(D.onclick=()=>{a(),t.quickCatOpen=!t.quickCatOpen,t.quickCatOpen&&(t.quickCatLabel=""),e.render(),t.quickCatOpen&&setTimeout(()=>document.getElementById("pubhtml-quick-cat-input")?.focus(),0)});const I=document.getElementById("pubhtml-quick-cat-input");I&&(I.oninput=()=>{t.quickCatLabel=I.value},I.onkeydown=n=>{n.key==="Enter"?(n.preventDefault(),document.getElementById("pubhtml-quick-cat-save")?.click()):n.key==="Escape"&&(n.preventDefault(),document.getElementById("pubhtml-quick-cat-cancel")?.click())});const w=document.getElementById("pubhtml-quick-cat-save");w&&(w.onclick=async()=>{if(t.quickCatSaving)return;a();const n=String(t.quickCatLabel||"").trim();if(!n){e.showToast("Vui l\xF2ng nh\u1EADp t\xEAn ph\xE2n lo\u1EA1i m\u1EDBi.","warning"),document.getElementById("pubhtml-quick-cat-input")?.focus();return}if(n.length>60){e.showToast("T\xEAn ph\xE2n lo\u1EA1i t\u1ED1i \u0111a 60 k\xFD t\u1EF1.","warning"),document.getElementById("pubhtml-quick-cat-input")?.focus();return}t.quickCatSaving=!0,e.render();try{const l=await r({label:n}),u=b(l.category?.id);u&&(t.category=u),t.quickCatOpen=!1,t.quickCatLabel="",t.quickCatSaving=!1,e.showToast(`\u0110\xE3 t\u1EA1o ph\xE2n lo\u1EA1i "${l.category?.label||n}".`,"success"),e.render()}catch(l){t.quickCatSaving=!1,e.showToast(l?.message||"Kh\xF4ng th\u1EC3 t\u1EA1o ph\xE2n lo\u1EA1i m\u1EDBi.","error"),e.render()}});const L=document.getElementById("pubhtml-quick-cat-cancel");L&&(L.onclick=()=>{a(),t.quickCatOpen=!1,t.quickCatLabel="",e.render()});const M=document.getElementById("pubhtml-tone");M&&(M.onchange=()=>{["crimson","cobalt","emerald"].includes(M.value)&&(t.tone=M.value)});const _=document.getElementById("pubhtml-tags");_&&(_.oninput=()=>t.tagsText=_.value);const m=document.getElementById("pubhtml-summary");m&&(m.oninput=()=>t.summary=m.value);const X=document.getElementById("pubhtml-code-input");X&&(X.oninput=()=>t.codeInput=X.value);const et=document.getElementById("pubhtml-entry-select");et&&(et.onchange=()=>{t.pendingBundle&&!t.pendingBundle.error&&(t.pendingBundle.entryFile=et.value)}),document.querySelectorAll("[data-pubhtml-cover]").forEach(n=>{n.onclick=()=>{const l=n.getAttribute("data-pubhtml-cover")||"";j.has(l)&&(a(),t.cover=l,e.render())}});const ut=document.getElementById("pubhtml-cancel-edit");ut&&(ut.onclick=()=>{G(t,e),e.render()});const Q=document.getElementById("pubhtml-submit-btn");Q&&(Q.onclick=async()=>{if(t.saving)return;a();const n=String(t.title||"").trim();if(!n){e.showToast("Vui l\xF2ng nh\u1EADp ti\xEAu \u0111\u1EC1 hi\u1EC3n th\u1ECB tr\xEAn Trang ch\u1EE7.","warning"),document.getElementById("pubhtml-title")?.focus();return}if(n.length>160){e.showToast("Ti\xEAu \u0111\u1EC1 t\u1ED1i \u0111a 160 k\xFD t\u1EF1.","warning"),document.getElementById("pubhtml-title")?.focus();return}const l=f=>{t.statusText=f;const S=document.getElementById("pubhtml-status-text");S?S.textContent=f:e.render()};t.saving=!0,Q.disabled=!0;const u=Q.querySelector("span");u&&(u.textContent="\u0110ang l\u01B0u...");let p="";try{let f="",S="",q="",B="";const A=(T,K,P,kt)=>{l(`\u0110ang t\u1EA3i g\xF3i HTML (${P}/${kt} t\u1EC7p \xB7 \u0111\u1EE3t ${T}/${K})...`)};if(t.uploadMode==="file"&&t.pendingBundle&&!t.pendingBundle.error){l("\u0110ang t\u1EA3i file HTML l\xEAn m\xE1y ch\u1EE7...");const T=await e.uploadHtmlAppBundle(t.pendingBundle,A);f=T.url,S=T.appKey,p=T.appKey,q=t.pendingFileName||t.pendingBundle.fileName||`${st(n)}.html`,B=t.pendingFileSize||z(e,T.totalBytes||t.pendingBundle.totalBytes)}else if(t.uploadMode==="code"&&String(t.codeInput||"").trim()){l("\u0110ang \u0111\xF3ng g\xF3i v\xE0 t\u1EA3i m\xE3 HTML l\xEAn m\xE1y ch\u1EE7...");const T=`${st(n)}.html`,K=new File([t.codeInput],T,{type:"text/html"}),P=await e.prepareAndUploadHtmlFile(K,A);f=P.url,S=P.appKey,p=P.appKey,q=T,B=P.fileSize||z(e,K.size)}else if(t.editingId&&t.existingFile)f=t.existingFile,S=t.existingAppKey||ot(t.existingFile),q=t.pendingFileName||String(t.existingFile).split("/").pop()||"index.html",B=t.pendingFileSize||"";else{const T=t.uploadMode==="code"?"Vui l\xF2ng d\xE1n m\xE3 HTML tr\u01B0\u1EDBc khi \u0111\u0103ng.":t.pendingBundle?.error||"Vui l\xF2ng ch\u1ECDn file .html, .htm ho\u1EB7c .zip tr\u01B0\u1EDBc khi \u0111\u0103ng.";e.showToast(T,"warning"),t.saving=!1,t.statusText="",e.render();return}if(!f||!f.startsWith("/html-apps/")&&!f.startsWith("/html-docs/"))throw new Error("\u0110\u01B0\u1EDDng d\u1EABn file HTML sau khi t\u1EA3i l\xEAn kh\xF4ng h\u1EE3p l\u1EC7.");l("\u0110ang l\u01B0u v\xE0o Th\u01B0 vi\u1EC7n Trang ch\u1EE7...");const H=b(t.category)||V($(e)),h={title:n,category:H,categoryLabel:lt(e,H),tone:["crimson","cobalt","emerald"].includes(t.tone)?t.tone:"crimson",cover:j.has(t.cover)?t.cover:"/assets/card-html-game.svg",summary:String(t.summary||"").trim().slice(0,320),tags:gt(t.tagsText),file:f,appKey:S,fileName:q,fileSize:B};t.editingId&&(h.id=t.editingId);const k=await e.apiFetch("/api/public-html/save",{method:"POST",body:h});if(!k||!k.ok)throw p&&typeof e.deleteHtmlAppBundle=="function"&&e.deleteHtmlAppBundle({appKey:p}).catch(()=>{}),new Error(k?.error||"Kh\xF4ng th\u1EC3 l\u01B0u m\u1EE5c HTML v\xE0o th\u01B0 vi\u1EC7n Trang ch\u1EE7.");const Tt=!!t.editingId;if(e.appState.data||(e.appState.data={}),Array.isArray(k.categories)&&(e.appState.data.publicHtmlCategories=k.categories),Array.isArray(k.items))e.appState.data.publicHtmlItems=k.items;else if(k.item){const T=F(e).filter(K=>String(K?.id||"")!==String(k.item.id||""));e.appState.data.publicHtmlItems=[k.item,...T]}G(t,e),e.showToast(Tt?"\u0110\xE3 c\u1EADp nh\u1EADt m\u1EE5c HTML tr\xEAn Trang ch\u1EE7!":"\u0110\xE3 \u0111\u0103ng m\u1EE5c HTML l\xEAn Trang ch\u1EE7!","success"),e.render()}catch(f){p&&typeof e.deleteHtmlAppBundle=="function"&&e.deleteHtmlAppBundle({appKey:p}).catch(()=>{}),t.saving=!1,t.statusText="",e.showToast(f?.message||"C\xF3 l\u1ED7i x\u1EA3y ra khi l\u01B0u m\u1EE5c HTML.","error"),e.render()}});const U=document.getElementById("pubhtml-new-cat-input");U&&(U.oninput=()=>{t.newCatInput=U.value},U.onkeydown=n=>{n.key==="Enter"&&(n.preventDefault(),document.getElementById("pubhtml-add-cat-btn")?.click())});const pt=document.getElementById("pubhtml-add-cat-btn");pt&&(pt.onclick=async()=>{if(t.catSaving)return;a();const n=String(t.newCatInput||"").trim();if(!n){e.showToast("Vui l\xF2ng nh\u1EADp t\xEAn ph\xE2n lo\u1EA1i m\u1EDBi.","warning"),document.getElementById("pubhtml-new-cat-input")?.focus();return}if(n.length>60){e.showToast("T\xEAn ph\xE2n lo\u1EA1i t\u1ED1i \u0111a 60 k\xFD t\u1EF1.","warning"),document.getElementById("pubhtml-new-cat-input")?.focus();return}t.catSaving=!0,e.render();try{const l=await r({label:n});t.newCatInput="",t.catSaving=!1,e.showToast(`\u0110\xE3 th\xEAm ph\xE2n lo\u1EA1i "${l.category?.label||n}".`,"success"),e.render()}catch(l){t.catSaving=!1,e.showToast(l?.message||"Kh\xF4ng th\u1EC3 th\xEAm ph\xE2n lo\u1EA1i m\u1EDBi.","error"),e.render()}}),document.querySelectorAll("[data-pubhtml-edit-cat]").forEach(n=>{n.onclick=()=>{if(t.catSaving)return;const l=b(n.getAttribute("data-pubhtml-edit-cat")),u=$(e).find(p=>p.id===l);u&&(a(),t.editingCatId=u.id,t.editingCatLabel=u.label,e.render(),setTimeout(()=>{const p=document.getElementById("pubhtml-edit-cat-input");p&&(p.focus(),typeof p.select=="function"&&p.select())},0))}});const O=document.getElementById("pubhtml-edit-cat-input");O&&(O.oninput=()=>{t.editingCatLabel=O.value},O.onkeydown=n=>{if(n.key==="Enter"){n.preventDefault();const l=O.getAttribute("data-pubhtml-edit-input")||t.editingCatId;document.querySelector(`[data-pubhtml-save-cat="${l}"]`)?.click()}else if(n.key==="Escape"){n.preventDefault();const l=O.getAttribute("data-pubhtml-edit-input")||t.editingCatId;document.querySelector(`[data-pubhtml-cancel-cat="${l}"]`)?.click()}}),document.querySelectorAll("[data-pubhtml-save-cat]").forEach(n=>{n.onclick=async()=>{if(t.catSaving)return;const l=b(n.getAttribute("data-pubhtml-save-cat"));if(!l)return;a();const u=String(t.editingCatLabel||"").trim();if(!u){e.showToast("T\xEAn ph\xE2n lo\u1EA1i kh\xF4ng \u0111\u01B0\u1EE3c \u0111\u1EC3 tr\u1ED1ng.","warning"),document.getElementById("pubhtml-edit-cat-input")?.focus();return}if(u.length>60){e.showToast("T\xEAn ph\xE2n lo\u1EA1i t\u1ED1i \u0111a 60 k\xFD t\u1EF1.","warning"),document.getElementById("pubhtml-edit-cat-input")?.focus();return}t.catSaving=!0,e.render();try{const p=await r({id:l,label:u});t.editingCatId="",t.editingCatLabel="",t.catSaving=!1,e.showToast(`\u0110\xE3 \u0111\u1ED5i t\xEAn th\xE0nh "${p.category?.label||u}".`,"success"),e.render()}catch(p){t.catSaving=!1,e.showToast(p?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ED5i t\xEAn ph\xE2n lo\u1EA1i.","error"),e.render()}}}),document.querySelectorAll("[data-pubhtml-cancel-cat]").forEach(n=>{n.onclick=()=>{a(),t.editingCatId="",t.editingCatLabel="",e.render()}}),document.querySelectorAll("[data-pubhtml-del-cat]").forEach(n=>{n.onclick=()=>{if(t.catSaving)return;const l=b(n.getAttribute("data-pubhtml-del-cat")),u=$(e);if(u.length<=1){e.showToast("C\u1EA7n gi\u1EEF l\u1EA1i \xEDt nh\u1EA5t 1 m\u1EE5c ph\xE2n lo\u1EA1i.","warning");return}const p=u.find(h=>h.id===l);if(!p)return;const S=u.filter(h=>h.id!==l)[0],B=F(e).filter(h=>b(h?.category)===l).length,A=B>0&&S?`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a ph\xE2n lo\u1EA1i "${p.label}"? ${B} m\u1EE5c hi\u1EC7n t\u1EA1i s\u1EBD t\u1EF1 \u0111\u1ED9ng chuy\u1EC3n sang "${S.label}".`:`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a ph\xE2n lo\u1EA1i "${p.label}" kh\xF4ng?`,H=async()=>{a(),t.catSaving=!0,e.render();try{const h=await e.apiFetch("/api/public-html/categories/delete",{method:"POST",body:{id:l}});if(!h||!h.ok)throw new Error(h?.error||"Kh\xF4ng th\u1EC3 x\xF3a ph\xE2n lo\u1EA1i n\xE0y.");rt(e,h);const k=$(e);t.category===l&&(t.category=V(k)),t.filterCat===l&&(t.filterCat="all"),t.editingCatId===l&&(t.editingCatId="",t.editingCatLabel=""),t.catSaving=!1,e.showToast(`\u0110\xE3 x\xF3a ph\xE2n lo\u1EA1i "${p.label}".`,"success"),e.render()}catch(h){t.catSaving=!1,e.showToast(h?.message||"Kh\xF4ng th\u1EC3 x\xF3a ph\xE2n lo\u1EA1i n\xE0y.","error"),e.render()}};typeof e.openConfirmModal=="function"?e.openConfirmModal({title:"X\xE1c nh\u1EADn x\xF3a ph\xE2n lo\u1EA1i",message:A,confirmLabel:"X\xF3a ph\xE2n lo\u1EA1i",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:H}):typeof e.confirmAction=="function"?Promise.resolve(e.confirmAction(A)).then(h=>{h&&H()}):R.confirm(A)&&H()}});const nt=document.getElementById("pubhtml-search");nt&&(nt.oninput=()=>{t.searchQuery=nt.value;const n=document.getElementById("pubhtml-item-list");n&&(n.innerHTML=ct(e,F(e),t),dt(e,n))}),document.querySelectorAll("[data-pubhtml-filter]").forEach(n=>{n.onclick=()=>{const l=n.getAttribute("data-pubhtml-filter")||"";!new Set(["all",...$(e).map(p=>p.id)]).has(l)||t.filterCat===l||(a(),t.filterCat=l,e.render())}}),dt(e,document.getElementById("pubhtml-item-list"))}R.MS_MAI_PUBLIC_HTML_STUDIO={createInitialState:J,render:Ct,bindEvents:St}})(window);
