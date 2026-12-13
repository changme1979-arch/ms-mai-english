(function(D){"use strict";const X="/assets/cover-speak-english.webp",st=[{path:"/assets/cover-speak-english.webp",label:"Giao ti\u1EBFp English"},{path:"/assets/cover-french.webp",label:"Ti\u1EBFng Ph\xE1p"},{path:"/assets/cover-cambridge-cefr.webp",label:"Cambridge A1\u2013C2"},{path:"/assets/cover-deutsch.webp",label:"Ti\u1EBFng \u0110\u1EE9c"},{path:"/assets/cover-ielts.webp",label:"Luy\u1EC7n thi IELTS"},{path:"/assets/cover-toeic.webp",label:"Luy\u1EC7n thi TOEIC"},{path:"/assets/cover-global-success.webp",label:"Global Success"},{path:"/assets/cover-students-class.webp",label:"L\u1EDBp h\u1ECDc sinh \u0111\u1ED9ng"},{path:"/assets/card-html-game.svg",label:"Game t\u01B0\u01A1ng t\xE1c"},{path:"/assets/card-vocab-flashcard.svg",label:"T\u1EEB v\u1EF1ng"},{path:"/assets/card-grammar-notebook.svg",label:"Ng\u1EEF ph\xE1p"},{path:"/assets/card-listening-audio.svg",label:"Luy\u1EC7n nghe"},{path:"/assets/card-exam-reading.svg",label:"Luy\u1EC7n \u0111\u1EC1"},{path:"/assets/card-sky-emerald-pattern.svg",label:"Xanh ng\u1ECDc"},{path:"/assets/card-gold-orange-pattern.svg",label:"V\xE0ng cam"},{path:"/assets/card-pink-plum-pattern.svg",label:"H\u1ED3ng m\u1EADn"}],ot=new Set(st.map(e=>e.path)),rt=/^\/uploads\/[a-zA-Z0-9._-]+\.(?:png|jpe?g|webp|gif)$/i;function A(e){let t=String(e||"").trim();if(!t||t.includes("\\")||t.includes("..")||/[\x00-\x1f]/.test(t))return"";const n=D&&D.location&&typeof D.location.origin=="string"?D.location.origin:"";if(n&&n!=="null"&&t.startsWith(n+"/")&&(t=t.slice(n.length)),/^\/\//.test(t)||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(t))return"";const l=t.split(/[?#]/)[0].trim();if(!l)return"";const i="/"+l.replace(/^\/+/,"");return ot.has(i)||rt.test(i)?i:""}function zt(e){return!!A(e)}function V(e){const t=A(e);return!!(t&&!ot.has(t)&&rt.test(t))}function Ct(e){return new Promise((t,n)=>{const l=new FileReader;l.onerror=()=>n(new Error("Kh\xF4ng th\u1EC3 \u0111\u1ECDc file \u1EA3nh \u0111\xE3 ch\u1ECDn.")),l.onload=()=>{const i=String(l.result||""),c=new Image;c.onerror=()=>n(new Error("File \u1EA3nh kh\xF4ng h\u1EE3p l\u1EC7 ho\u1EB7c b\u1ECB h\u1ECFng.")),c.onload=()=>{try{let m=c.naturalWidth||1200,g=c.naturalHeight||750;const I=Math.min(1,1200/m,750/g),C=Math.max(1,Math.round(m*I)),k=Math.max(1,Math.round(g*I)),w=document.createElement("canvas");w.width=C,w.height=k;const H=w.getContext("2d");if(!H){t({dataUrl:i,filename:e.name||"cover.png"});return}H.drawImage(c,0,0,C,k);const S=w.toDataURL("image/webp",.86);if(S.startsWith("data:image/webp")){t({dataUrl:S,filename:"cover.webp"});return}const L=w.toDataURL("image/jpeg",.88);t({dataUrl:L,filename:"cover.jpg"})}catch{t({dataUrl:i,filename:e.name||"cover.png"})}},c.src=i},l.readAsDataURL(e)})}const x=[{id:"game",label:"Game vui"},{id:"doc",label:"T\xE0i li\u1EC7u"}];function ct(e){const t=String(e||"").trim().slice(0,60);return/^game\s+vui\s+html5?$/i.test(t)?"Game vui":/^tài\s+liệu\s+html5?$/i.test(t)?"T\xE0i li\u1EC7u":t}function kt(e){const t=String(e||"").trim().slice(0,40);return/^html5?\s+tương\s+tác$/i.test(t)?"T\u01B0\u01A1ng t\xE1c":t}const St=/^[a-z0-9][a-z0-9_-]{0,47}$/;let tt=null,ut=0;function v(e){const t=String(e||"").trim().toLowerCase().replace(/[^a-z0-9_-]/g,"");return!t||t==="all"||t==="soon"||!St.test(t)?"":t}function Q(e){return e==="game"?"Game vui":e==="doc"?"T\xE0i li\u1EC7u":e||"T\xE0i li\u1EC7u"}function E(e){const t=e?.appState?.data?.publicHtmlCategories,n=Array.isArray(t)&&t.length>0?t:x,l=[],i=new Set;return n.forEach(s=>{if(!s||typeof s!="object")return;const p=v(s.id);if(!p||i.has(p))return;i.add(p);const m=ct(s.label)||Q(p);l.push({id:p,label:m})}),l.length===0&&x.forEach(s=>{i.add(s.id),l.push({...s})}),U(e).forEach(s=>{if(!s||typeof s!="object")return;const p=v(s.category);if(!p||i.has(p))return;i.add(p);const m=String(s.categoryLabel||"").trim().slice(0,60)||Q(p);l.push({id:p,label:m})}),l}function dt(e,t,n){const l=v(t),c=E(e).find(p=>p.id===l);if(c&&c.label)return c.label;const s=String(n||"").trim().slice(0,60);return s||Q(l||"doc")}function G(e){if(!Array.isArray(e)||e.length===0)return"game";const t=e.find(n=>n.id==="game");return t?t.id:e[0].id}function et(){return{step:1,uploadMode:"file",editingId:"",title:"",category:"game",tone:"crimson",cover:X,customCoverUrl:"",uploadingCover:!1,summary:"",tagsText:"T\u01B0\u01A1ng t\xE1c, Mi\u1EC5n ph\xED",codeInput:"",pendingBundle:null,pendingFileName:"",pendingFileSize:"",existingFile:"",existingAppKey:"",saving:!1,statusText:"",searchQuery:"",filterCat:"all",newCatInput:"",editingCatId:"",editingCatLabel:"",catSaving:!1,quickCatOpen:!1,quickCatLabel:"",quickCatSaving:!1}}function nt(e){(!e.appState.publicHtmlStudio||typeof e.appState.publicHtmlStudio!="object")&&(e.appState.publicHtmlStudio=et());const t=e.appState.publicHtmlStudio;t.uploadMode="file",t.step!==1&&t.step!==2&&(t.step=1),t.editingId?t.step=2:t.step===2&&(t.pendingBundle&&!t.pendingBundle.error||(t.step=1));const n=E(e),l=new Set(n.map(s=>s.id)),i=v(t.category);!i||!l.has(i)?t.category=G(n):t.category=i,["crimson","cobalt","emerald"].includes(t.tone)||(t.tone="crimson"),t.customCoverUrl=V(t.customCoverUrl)?A(t.customCoverUrl):"",t.cover=A(t.cover)||X,!t.customCoverUrl&&V(t.cover)&&(t.customCoverUrl=t.cover),t.uploadingCover=!!t.uploadingCover;const c=t.filterCat==="all"?"all":v(t.filterCat);return c!=="all"&&!l.has(c)?t.filterCat="all":t.filterCat=c||"all",typeof t.newCatInput!="string"&&(t.newCatInput=""),typeof t.editingCatId!="string"&&(t.editingCatId=""),typeof t.editingCatLabel!="string"&&(t.editingCatLabel=""),typeof t.quickCatLabel!="string"&&(t.quickCatLabel=""),t.quickCatOpen=!!t.quickCatOpen,t.catSaving=!!t.catSaving,t.quickCatSaving=!!t.quickCatSaving,t}function Z(e,t){const n=e.searchQuery||"",l=e.filterCat||"all",i=e.newCatInput||"",c=e.editingCatId||"",s=e.editingCatLabel||"",p=G(E(t));Object.assign(e,et(),{category:p,searchQuery:n,filterCat:l,newCatInput:i,editingCatId:c,editingCatLabel:s})}function r(e,t){return e&&typeof e.escapeHtml=="function"?e.escapeHtml(t):String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function at(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase().trim()}function pt(e){return at(e).replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60)||"index"}function mt(e){const t=String(e||"").trim().match(/^\/html-apps\/([a-zA-Z0-9_-]{4,100})(?:\/|$)/);return t?t[1]:""}function O(e,t){if(e&&typeof e.formatAppBundleSize=="function")return e.formatAppBundleSize(t);const n=Number(t||0);return n>=1024*1024?`${(n/(1024*1024)).toFixed(2).replace(/\.?0+$/,"")} MB`:`${Math.max(1,Math.round(n/1024))} KB`}function $t(e,t){return e&&typeof e.suggestTitleFromFilename=="function"?e.suggestTitleFromFilename(t):String(t||"").replace(/\.[^.]+$/,"").replace(/[-_]+/g," ").replace(/\s+/g," ").trim()}function Tt(e){return String(e||"").split(",").map(t=>t.trim()).filter(Boolean).slice(0,5).map(t=>t.slice(0,40))}function U(e){const t=e?.appState?.data?.publicHtmlItems;return Array.isArray(t)?t:[]}function It(e){const t=new Map;return e.forEach(n=>{if(!n||typeof n!="object")return;const l=v(n.category)||"doc";t.set(l,(t.get(l)||0)+1)}),t}function ht(e,t){e.appState.data||(e.appState.data={}),Array.isArray(t?.categories)&&(e.appState.data.publicHtmlCategories=t.categories),Array.isArray(t?.items)&&(e.appState.data.publicHtmlItems=t.items)}function wt(e){if(!e||typeof e.apiFetch!="function")return;const t=e?.appState?.data?.publicHtmlCategories;Array.isArray(t)&&t.length>0||tt||Date.now()-ut<3e3||(tt=Promise.resolve().then(()=>e.apiFetch("/api/public/html-library")).then(n=>{if(!n||!n.ok)return;e.appState.data||(e.appState.data={});let l=!1;Array.isArray(n.categories)&&n.categories.length>0&&(e.appState.data.publicHtmlCategories=n.categories,l=!0),Array.isArray(n.items)&&(!Array.isArray(e.appState.data.publicHtmlItems)||e.appState.data.publicHtmlItems.length===0)&&(e.appState.data.publicHtmlItems=n.items,l=!0),l&&e.appState?.screen==="teacher"&&e.appState?.teacherTab==="publicHtml"&&typeof e.render=="function"&&e.render()}).catch(()=>{}).finally(()=>{tt=null,ut=Date.now()}))}function Bt(e,t){const n=at(t.searchQuery),l=t.filterCat||"all";return e.filter(i=>{if(!i||typeof i!="object")return!1;const c=v(i.category)||"doc";return l!=="all"&&c!==l?!1:n?at([i.title,i.fileName,i.summary,i.categoryLabel,...Array.isArray(i.tags)?i.tags:[]].join(" ")).includes(n):!0})}function Et(e,t,n,l){const i=t.length>1,c=t.map(s=>{const p=n.get(s.id)||0;return l.editingCatId===s.id?`
            <div class="pubhtml-cat-chip is-editing" data-pubhtml-cat-chip="${r(e,s.id)}">
              <input id="pubhtml-edit-cat-input" data-pubhtml-edit-input="${r(e,s.id)}" type="text" maxlength="60" class="pubhtml-cat-edit-input" value="${r(e,l.editingCatLabel)}" placeholder="T\xEAn ph\xE2n lo\u1EA1i..." ${l.catSaving?"disabled":""} />
              <div class="pubhtml-cat-chip-actions">
                <button type="button" data-pubhtml-save-cat="${r(e,s.id)}" class="pubhtml-cat-chip-btn is-save" ${l.catSaving?"disabled":""}>${l.catSaving?"\u0110ang l\u01B0u...":"L\u01B0u"}</button>
                <button type="button" data-pubhtml-cancel-cat="${r(e,s.id)}" class="pubhtml-cat-chip-btn is-cancel" ${l.catSaving?"disabled":""}>H\u1EE7y</button>
              </div>
            </div>
          `:`
          <div class="pubhtml-cat-chip" data-pubhtml-cat-chip="${r(e,s.id)}">
            <span class="pubhtml-cat-chip-label">${r(e,s.label)}</span>
            <span class="pubhtml-cat-chip-count">${p}</span>
            <div class="pubhtml-cat-chip-actions">
              <button type="button" data-pubhtml-edit-cat="${r(e,s.id)}" class="pubhtml-cat-chip-btn is-edit" aria-label="\u0110\u1ED5i t\xEAn ph\xE2n lo\u1EA1i ${r(e,s.label)}" title="\u0110\u1ED5i t\xEAn" ${l.catSaving?"disabled":""}>S\u1EEDa</button>
              <button type="button" data-pubhtml-del-cat="${r(e,s.id)}" class="pubhtml-cat-chip-btn is-del" aria-label="X\xF3a ph\xE2n lo\u1EA1i ${r(e,s.label)}" title="${i?"X\xF3a ph\xE2n lo\u1EA1i":"C\u1EA7n gi\u1EEF l\u1EA1i \xEDt nh\u1EA5t 1 ph\xE2n lo\u1EA1i"}" ${!i||l.catSaving?"disabled":""}>X\xF3a</button>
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
        <div class="pubhtml-cat-chips">${c}</div>
        <div class="pubhtml-cat-mgr-add">
          <input id="pubhtml-new-cat-input" type="text" maxlength="60" class="pubhtml-input pubhtml-cat-add-input" placeholder="Nh\u1EADp t\xEAn ph\xE2n lo\u1EA1i m\u1EDBi (v\xED d\u1EE5: T\u1EEB v\u1EF1ng l\u1EDBp 12)..." value="${r(e,l.newCatInput)}" ${l.catSaving?"disabled":""} />
          <button type="button" id="pubhtml-add-cat-btn" class="pubhtml-cat-add-btn" ${l.catSaving?"disabled":""}>+ Th\xEAm ph\xE2n lo\u1EA1i</button>
        </div>
      </section>
    `}const Lt=[{key:"like",emoji:"\u{1F44D}",label:"Th\xEDch"},{key:"love",emoji:"\u2764\uFE0F",label:"Y\xEAu th\xEDch"},{key:"haha",emoji:"\u{1F602}",label:"Haha"},{key:"wow",emoji:"\u{1F62E}",label:"Wow"},{key:"sad",emoji:"\u{1F622}",label:"Bu\u1ED3n"},{key:"angry",emoji:"\u{1F621}",label:"Ph\u1EABn n\u1ED9"},{key:"dislike",emoji:"\u{1F44E}",label:"Kh\xF4ng th\xEDch"}];function At(e,t){const n=e.appState?.data?.publicHtmlReactions,l=n&&typeof n=="object"?n[t]:null;if(!l||Number(l.total||0)<=0)return"";const i=Lt.filter(c=>Number(l[c.key]||0)>0).map(c=>`<span class="pubhtml-react-pill" title="${r(e,c.label)}">${c.emoji} ${Number(l[c.key])}</span>`).join("");return i?`
      <div class="pubhtml-react-row" aria-label="C\u1EA3m x\xFAc h\u1ECDc sinh v\xE0 kh\xE1ch">
        ${i}
        <span class="pubhtml-react-total">T\u1ED5ng: ${Number(l.total||0)}</span>
      </div>
    `:""}function gt(e,t,n){const l=Bt(t,n);return t.length===0?`
        <div class="pubhtml-empty-state">
          <p class="pubhtml-empty-title">Ch\u01B0a c\xF3 m\u1EE5c HTML c\xF4ng khai n\xE0o</p>
          <p class="pubhtml-empty-desc">C\xF4 Mai h\xE3y t\u1EA3i file .html / .zip \u1EDF bi\u1EC3u m\u1EABu ph\xEDa tr\xEAn \u0111\u1EC3 \u0111\u0103ng l\xEAn Trang ch\u1EE7.</p>
        </div>
      `:l.length===0?`
        <div class="pubhtml-empty-state">
          <p class="pubhtml-empty-title">Kh\xF4ng t\xECm th\u1EA5y m\u1EE5c ph\xF9 h\u1EE3p</p>
          <p class="pubhtml-empty-desc">Th\u1EED \u0111\u1ED5i t\u1EEB kh\xF3a t\xECm ki\u1EBFm ho\u1EB7c ch\u1ECDn b\u1ED9 l\u1ECDc T\u1EA5t c\u1EA3.</p>
        </div>
      `:l.map(i=>{const c=String(i.id||""),s=v(i.category)||"doc",p=s==="doc",m=s==="game",g=ct(dt(e,s,i.categoryLabel))||Q(s),I=p?"is-doc":m?"is-game":"is-custom",C=A(i.cover)||(p?"/assets/card-sky-emerald-pattern.svg":"/assets/card-html-game.svg"),k=String(i.file||""),w=i.fileName||(k?k.split("/").pop():"")||"index.html",H=i.fileSize||"",S=Array.isArray(i.tags)?i.tags.slice(0,5):[],L=["crimson","cobalt","emerald"].includes(i.tone)?i.tone:"crimson";return`
          <article class="pubhtml-item-card ${n.editingId&&n.editingId===c?"is-editing":""}" data-pubhtml-id="${r(e,c)}">
            <div class="pubhtml-item-cover-wrap is-tone-${r(e,L)}">
              <img src="${r(e,C)}" alt="${r(e,i.title||"")}" class="pubhtml-item-cover" loading="lazy" />
            </div>
            <div class="pubhtml-item-body">
              <div class="pubhtml-item-meta">
                <span class="pubhtml-cat-pill ${I}">${r(e,g)}</span>
                <span class="pubhtml-tone-pill is-${r(e,L)}">${L==="cobalt"?"Cobalt":L==="emerald"?"Emerald":"Crimson"}</span>
                ${i.createdAt?`<span class="pubhtml-item-date">${r(e,i.createdAt)}</span>`:""}
              </div>
              <h3 class="pubhtml-item-title">${r(e,i.title||"Kh\xF4ng ti\xEAu \u0111\u1EC1")}</h3>
              <div class="pubhtml-item-file">
                <span>${r(e,w)}</span>
                ${H?`<span>\xB7 ${r(e,H)}</span>`:""}
              </div>
              ${i.summary?`<p class="pubhtml-item-summary">${r(e,i.summary)}</p>`:""}
              ${S.length>0?`<div class="pubhtml-item-tags">${S.map(N=>`<span class="pubhtml-tag">${r(e,kt(N))}</span>`).join("")}</div>`:""}
              ${At(e,c)}
            </div>
            <div class="pubhtml-item-actions">
              ${k?`<a href="${r(e,k)}" target="_blank" rel="noopener" class="pubhtml-action-btn is-preview">Xem th\u1EED \u2197</a>`:""}
              <button type="button" data-pubhtml-edit="${r(e,c)}" class="pubhtml-action-btn is-edit">S\u1EEDa</button>
              <button type="button" data-pubhtml-delete="${r(e,c)}" class="pubhtml-action-btn is-delete">X\xF3a</button>
            </div>
          </article>
        `}).join("")}function Ft(e){const t=nt(e),n=U(e),l=E(e),i=It(n),c=n.length,s=l[0]||x[0],p=i.get(s.id)||0,m=e?.ICONS?.upload||"",g=e?.ICONS?.codeTag||"",I=e?.ICONS?.globe||"",C=e?.ICONS?.search||"",k=!!(t.pendingBundle&&!t.pendingBundle.error),w=k?t.pendingFileName||t.pendingBundle.fileName||"index.html":t.editingId&&t.existingFile?`\u0110ang d\xF9ng: ${t.pendingFileName||t.existingFile}`:"Ch\u1ECDn ho\u1EB7c k\xE9o th\u1EA3 file .html, .htm ho\u1EB7c .zip",H=k?`${t.pendingFileSize||O(e,t.pendingBundle.totalBytes)} \xB7 ${t.pendingBundle.files?.length||1} t\u1EC7p \xB7 Nh\u1EA5n \u0111\u1EC3 \u0111\u1ED5i file kh\xE1c`:t.editingId&&t.existingFile?`${t.pendingFileSize?`${t.pendingFileSize} \xB7 `:""}Ch\u1ECDn file m\u1EDBi n\u1EBFu mu\u1ED1n thay th\u1EBF`:"H\u1ED7 tr\u1EE3 1 file HTML t\u1EF1 ch\u1EE9a ho\u1EB7c g\xF3i ZIP c\xF3 CSS/JS/\u1EA3nh/\xE2m thanh \u0111i k\xE8m",S=k&&Array.isArray(t.pendingBundle.htmlEntries)?t.pendingBundle.htmlEntries:[],L=t.uploadMode==="file"&&S.length>1?`
          <div class="pubhtml-field">
            <label for="pubhtml-entry-select" class="pubhtml-label">Trang m\u1EDF \u0111\u1EA7u trong g\xF3i ZIP</label>
            <select id="pubhtml-entry-select" class="pubhtml-select">
              ${S.map(h=>`<option value="${r(e,h)}" ${h===t.pendingBundle.entryFile?"selected":""}>${r(e,h)}</option>`).join("")}
            </select>
          </div>
        `:"",q=t.editingId?t.step==="code"?"code":2:t.step||1,N=t.uploadMode==="code"&&String(t.codeInput||"").trim()?`\u2713 M\xE3 HTML \u0111\xE3 s\u1EB5n s\xE0ng \xB7 ${O(e,new Blob([t.codeInput]).size)}`:k?`\u2713 ${t.pendingFileName||t.pendingBundle.fileName||"index.html"} \xB7 ${t.pendingFileSize||O(e,t.pendingBundle.totalBytes)}`:t.editingId&&t.existingFile?`\u0110ang d\xF9ng: ${t.pendingFileName||t.existingFile}${t.pendingFileSize?` \xB7 ${t.pendingFileSize}`:""}`:"",R=q===1?`
          <input id="pubhtml-file-input" type="file" accept=".html,.htm,.zip" class="sr-only" />
          <div class="pubhtml-big-grid">
            <label for="pubhtml-file-input" id="pubhtml-dropzone" class="pubhtml-big-card is-file">
              <span class="pubhtml-big-icon" aria-hidden="true">${m}</span>
              <span>
                <span class="pubhtml-big-title">T\u1EA3i file .html / .zip</span>
                <span class="pubhtml-big-sub">Ch\u1ECDn ho\u1EB7c k\xE9o th\u1EA3 file .html, .htm ho\u1EB7c g\xF3i .zip t\u1EEB m\xE1y</span>
              </span>
            </label>
          </div>
          ${t.pendingBundle&&t.pendingBundle.error?`<div class="pubhtml-error-banner" role="alert">${r(e,t.pendingBundle.error)}</div>`:""}
          ${t.statusText?`<div id="pubhtml-status-text" class="pubhtml-status-text" role="status" aria-live="polite">${r(e,t.statusText)}</div>`:""}
        `:q==="code"?`
          <div class="pubhtml-source-block">
            <div class="pubhtml-code-step-head">
              <label for="pubhtml-code-input" class="pubhtml-label">M\xE3 ngu\u1ED3n HTML5</label>
              <button type="button" id="pubhtml-back-step1" class="pubhtml-ready-btn">${t.editingId?"\u2190 Quay l\u1EA1i c\u1EA5u h\xECnh":"\u2190 Ch\u1ECDn c\xE1ch kh\xE1c"}</button>
            </div>
            <textarea id="pubhtml-code-input" class="pubhtml-code-textarea" rows="8" placeholder="D\xE1n to\xE0n b\u1ED9 m\xE3 &lt;!DOCTYPE html&gt;...&lt;/html&gt; v\xE0o \u0111\xE2y...">${r(e,t.codeInput)}</textarea>
            ${t.editingId&&t.existingFile?`<p class="pubhtml-field-hint">\u0110\u1EC3 tr\u1ED1ng \xF4 n\xE0y n\u1EBFu mu\u1ED1n gi\u1EEF nguy\xEAn file hi\u1EC7n t\u1EA1i (${r(e,t.pendingFileName||t.existingFile)}).</p>`:""}
            <div class="pubhtml-form-actions">
              <button type="button" id="pubhtml-code-continue" class="pubhtml-btn-primary">
                <span>Ti\u1EBFp t\u1EE5c c\u1EA5u h\xECnh \u2192</span>
              </button>
            </div>
          </div>
        `:`
          <div class="pubhtml-ready-bar">
            <input id="pubhtml-file-input" type="file" accept=".html,.htm,.zip" class="sr-only" />
            <div class="pubhtml-ready-badge">${r(e,N)}</div>
            <div class="pubhtml-ready-actions">
              <label for="pubhtml-file-input" id="pubhtml-change-file" class="pubhtml-ready-btn">\u0110\u1ED5i file</label>
              ${t.editingId?"":'<button type="button" id="pubhtml-reset-step1" class="pubhtml-ready-btn">\u2190 Ch\u1ECDn l\u1EA1i</button>'}
            </div>
          </div>
          ${t.pendingBundle&&t.pendingBundle.error?`<div class="pubhtml-error-banner" role="alert">${r(e,t.pendingBundle.error)}</div>`:""}
          ${L}

          <div class="pubhtml-fields-grid">
            <div class="pubhtml-field pubhtml-field-span2">
              <label for="pubhtml-title" class="pubhtml-label">Ti\xEAu \u0111\u1EC1 hi\u1EC3n th\u1ECB <span class="text-rose-600">*</span></label>
              <input id="pubhtml-title" type="text" required maxlength="160" class="pubhtml-input" placeholder="V\xED d\u1EE5: Game L\u1EADt Th\u1EBB T\u1EEB V\u1EF1ng Unit 5" value="${r(e,t.title)}" />
            </div>

            <div class="pubhtml-field">
              <label for="pubhtml-category" class="pubhtml-label">Ph\xE2n lo\u1EA1i</label>
              <div class="pubhtml-cat-select-row">
                <select id="pubhtml-category" class="pubhtml-select">
                  ${l.map(h=>`<option value="${r(e,h.id)}" ${t.category===h.id?"selected":""}>${r(e,h.label)}</option>`).join("")}
                </select>
                <button type="button" id="pubhtml-quick-add-cat" class="pubhtml-quick-cat-btn" aria-expanded="${t.quickCatOpen?"true":"false"}">+ T\u1EA1o m\u1EDBi</button>
              </div>
              ${t.quickCatOpen?`
                    <div class="pubhtml-quick-cat-box">
                      <input id="pubhtml-quick-cat-input" type="text" maxlength="60" class="pubhtml-input pubhtml-quick-cat-input" placeholder="T\xEAn ph\xE2n lo\u1EA1i m\u1EDBi..." value="${r(e,t.quickCatLabel)}" ${t.quickCatSaving?"disabled":""} />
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
              <input id="pubhtml-tags" type="text" maxlength="200" class="pubhtml-input" placeholder="T\u01B0\u01A1ng t\xE1c, Mi\u1EC5n ph\xED" value="${r(e,t.tagsText)}" />
            </div>

            <div class="pubhtml-field pubhtml-field-span2">
              <label for="pubhtml-summary" class="pubhtml-label">M\xF4 t\u1EA3 ng\u1EAFn</label>
              <textarea id="pubhtml-summary" class="pubhtml-textarea" rows="2" maxlength="320" placeholder="M\xF4 t\u1EA3 1\u20132 c\xE2u \u0111\u1EC3 h\u1ECDc sinh v\xE0 ph\u1EE5 huynh bi\u1EBFt n\u1ED9i dung b\xEAn trong...">${r(e,t.summary)}</textarea>
            </div>

            <div class="pubhtml-field pubhtml-field-span2">
              <span class="pubhtml-label">\u1EA2nh b\xECa th\u1EBB tr\xEAn Trang ch\u1EE7</span>
              <input id="pubhtml-cover-file-input" type="file" accept="image/png,image/jpeg,image/webp,image/gif" hidden />
              <div class="pubhtml-cover-grid">
                ${st.map(h=>`
                    <button type="button" data-pubhtml-cover="${r(e,h.path)}" class="pubhtml-cover-option ${t.cover===h.path?"is-selected":""}" aria-pressed="${t.cover===h.path?"true":"false"}">
                      <img src="${r(e,h.path)}" alt="${r(e,h.label)}" class="pubhtml-cover-thumb" />
                      <span class="pubhtml-cover-label">${r(e,h.label)}</span>
                    </button>
                  `).join("")}
                ${V(t.customCoverUrl)?`
                      <button type="button" data-pubhtml-cover="${r(e,t.customCoverUrl)}" class="pubhtml-cover-option ${t.cover===t.customCoverUrl?"is-selected":""}" aria-pressed="${t.cover===t.customCoverUrl?"true":"false"}">
                        <img src="${r(e,t.customCoverUrl)}" alt="\u1EA2nh b\xECa ri\xEAng" class="pubhtml-cover-thumb" />
                        <span class="pubhtml-cover-label">\u1EA2nh ri\xEAng</span>
                      </button>
                    `:""}
                <button type="button" id="pubhtml-cover-upload-btn" class="pubhtml-cover-upload-btn" ${t.uploadingCover?"disabled":""}>
                  <span class="pubhtml-cover-upload-icon" aria-hidden="true">${t.uploadingCover?"\u23F3":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>'}</span>
                  <span class="pubhtml-cover-upload-title">${t.uploadingCover?"\u0110ang t\u1EA3i \u1EA3nh...":t.customCoverUrl?"\u0110\u1ED5i \u1EA3nh ri\xEAng":"+ Th\xEAm \u1EA3nh ri\xEAng"}</span>
                  <span class="pubhtml-cover-upload-hint">PNG, JPG, WebP</span>
                </button>
              </div>
            </div>
          </div>

          ${t.statusText?`<div id="pubhtml-status-text" class="pubhtml-status-text" role="status" aria-live="polite">${r(e,t.statusText)}</div>`:""}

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
              ${I}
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
            <div class="text-lg sm:text-2xl font-black text-ink-navy font-display tabular-nums mt-1">${c}</div>
          </div>
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted">
              <span class="mob-hide">S\u1ED1 ph\xE2n lo\u1EA1i</span>
              <span class="mob-only">Ph\xE2n lo\u1EA1i</span>
            </div>
            <div class="text-lg sm:text-2xl font-black text-brand-red font-display tabular-nums mt-1">${l.length}</div>
          </div>
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted truncate">${r(e,s.label)}</div>
            <div class="text-lg sm:text-2xl font-black text-emerald-700 font-display tabular-nums mt-1">${p}</div>
          </div>
        </section>

        <section class="pubhtml-form-card surface-panel" aria-label="Bi\u1EC3u m\u1EABu \u0111\u0103ng HTML Trang ch\u1EE7">
          <div class="pubhtml-form-head">
            <div>
              <h2 class="pubhtml-form-title">
                ${t.editingId?`Ch\u1EC9nh s\u1EEDa m\u1EE5c: ${r(e,t.title||t.editingId)}`:q===1?"\u0110\u0103ng m\u1EE5c HTML m\u1EDBi l\xEAn Trang ch\u1EE7":q==="code"?"D\xE1n m\xE3 ngu\u1ED3n HTML5":"Th\xF4ng tin hi\u1EC3n th\u1ECB tr\xEAn Trang ch\u1EE7"}
              </h2>
              ${t.editingId?'<p class="pubhtml-form-desc">C\xF3 th\u1EC3 s\u1EEDa th\xF4ng tin hi\u1EC3n th\u1ECB m\xE0 kh\xF4ng c\u1EA7n t\u1EA3i l\u1EA1i file, ho\u1EB7c ch\u1ECDn file/m\xE3 m\u1EDBi \u0111\u1EC3 thay th\u1EBF.</p>':q===2?'<p class="pubhtml-form-desc">Ho\xE0n thi\u1EC7n ti\xEAu \u0111\u1EC1, ph\xE2n lo\u1EA1i v\xE0 \u1EA3nh b\xECa r\u1ED3i nh\u1EA5n \u0110\u0103ng l\xEAn Trang ch\u1EE7.</p>':""}
            </div>
            ${t.editingId?'<span class="pubhtml-edit-badge">\u0110ang s\u1EEDa</span>':""}
          </div>
          ${R}
        </section>

        ${Et(e,l,i,t)}

        <section class="pubhtml-list-section surface-panel" aria-label="Danh s\xE1ch HTML \u0111ang c\xF4ng khai">
          <div class="pubhtml-list-header">
            <div>
              <h2 class="pubhtml-list-title">\u0110ang hi\u1EC3n th\u1ECB tr\xEAn Trang ch\u1EE7 (${c})</h2>
              <p class="pubhtml-list-desc">M\u1EE5c m\u1EDBi nh\u1EA5t lu\xF4n n\u1EB1m \u0111\u1EA7u danh s\xE1ch G\xF3c h\u1ECDc m\u1EDF.</p>
            </div>
          </div>

          <div class="pubhtml-list-toolbar">
            <div class="pubhtml-search-wrap">
              <span class="pubhtml-search-icon" aria-hidden="true">${C}</span>
              <input id="pubhtml-search" type="search" class="pubhtml-search-input" placeholder="T\xECm theo ti\xEAu \u0111\u1EC1, t\xEAn file, m\xF4 t\u1EA3..." value="${r(e,t.searchQuery)}" />
            </div>
            <div class="pubhtml-filter-pills mob-chip-rail" role="tablist" aria-label="L\u1ECDc theo lo\u1EA1i">
              <button type="button" data-pubhtml-filter="all" class="pubhtml-filter-pill ${t.filterCat==="all"?"is-active":""}">T\u1EA5t c\u1EA3 (${c})</button>
              ${l.map(h=>{const W=i.get(h.id)||0;return`<button type="button" data-pubhtml-filter="${r(e,h.id)}" class="pubhtml-filter-pill ${t.filterCat===h.id?"is-active":""}">${r(e,h.label)} (${W})</button>`}).join("")}
            </div>
          </div>

          <div id="pubhtml-item-list" class="pubhtml-item-list">
            ${gt(e,n,t)}
          </div>
        </section>
      </div>
    `}function bt(e,t){if(!t)return;const n=nt(e),l=U(e);t.querySelectorAll("[data-pubhtml-edit]").forEach(i=>{i.onclick=()=>{const c=i.getAttribute("data-pubhtml-edit")||"",s=l.find(m=>String(m?.id||"")===c);if(!s)return;n.editingId=c,n.step=2,n.uploadMode="file",n.title=s.title||"",n.category=v(s.category)||G(E(e)),n.quickCatOpen=!1,n.quickCatLabel="",n.tone=["crimson","cobalt","emerald"].includes(s.tone)?s.tone:"crimson";const p=A(s.cover)||X;n.cover=p,n.customCoverUrl=V(p)?p:"",n.uploadingCover=!1,n.summary=s.summary||"",n.tagsText=Array.isArray(s.tags)?s.tags.join(", "):"",n.codeInput="",n.pendingBundle=null,n.existingFile=s.file||"",n.existingAppKey=s.appKey||mt(s.file),n.pendingFileName=s.fileName||(s.file?String(s.file).split("/").pop():"")||"",n.pendingFileSize=s.fileSize||"",n.statusText="",e.render(),setTimeout(()=>{const m=document.querySelector(".pubhtml-form-card");m&&typeof m.scrollIntoView=="function"&&m.scrollIntoView({behavior:"smooth",block:"start"}),document.getElementById("pubhtml-title")?.focus()},20)}}),t.querySelectorAll("[data-pubhtml-delete]").forEach(i=>{i.onclick=()=>{const c=i.getAttribute("data-pubhtml-delete")||"",p=l.find(g=>String(g?.id||"")===c)?.title||c,m=async()=>{const g=await e.apiFetch("/api/public-html/delete",{method:"POST",body:{id:c}});if(!g||!g.ok){e.showToast(g?.error||"Kh\xF4ng th\u1EC3 x\xF3a m\u1EE5c HTML n\xE0y.","error");return}e.appState.data||(e.appState.data={}),Array.isArray(g.categories)&&(e.appState.data.publicHtmlCategories=g.categories),e.appState.data.publicHtmlItems=Array.isArray(g.items)?g.items:U(e).filter(I=>String(I?.id||"")!==c),n.editingId===c&&Z(n,e),e.showToast("\u0110\xE3 x\xF3a m\u1EE5c HTML kh\u1ECFi Trang ch\u1EE7.","success"),e.render()};typeof e.openConfirmModal=="function"?e.openConfirmModal({title:"X\xE1c nh\u1EADn x\xF3a kh\u1ECFi Trang ch\u1EE7",message:`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a "${p}" kh\u1ECFi G\xF3c h\u1ECDc m\u1EDF tr\xEAn Trang ch\u1EE7 kh\xF4ng?`,confirmLabel:"X\xF3a v\u0129nh vi\u1EC5n",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:m}):typeof e.confirmAction=="function"?Promise.resolve(e.confirmAction(`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a "${p}" kh\u1ECFi Trang ch\u1EE7?`)).then(g=>{g&&m()}):D.confirm(`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a "${p}" kh\u1ECFi Trang ch\u1EE7?`)&&m()}})}function Ht(e){const t=nt(e);wt(e);const n=()=>{const a=document.getElementById("pubhtml-title"),o=document.getElementById("pubhtml-category"),u=document.getElementById("pubhtml-tone"),d=document.getElementById("pubhtml-tags"),f=document.getElementById("pubhtml-summary"),y=document.getElementById("pubhtml-code-input"),$=document.getElementById("pubhtml-entry-select"),F=document.getElementById("pubhtml-new-cat-input"),M=document.getElementById("pubhtml-edit-cat-input"),z=document.getElementById("pubhtml-quick-cat-input");if(a&&(t.title=a.value),o){const b=v(o.value);b&&(t.category=b)}u&&["crimson","cobalt","emerald"].includes(u.value)&&(t.tone=u.value),d&&(t.tagsText=d.value),f&&(t.summary=f.value),y&&(t.codeInput=y.value),$&&t.pendingBundle&&!t.pendingBundle.error&&(t.pendingBundle.entryFile=$.value),F&&(t.newCatInput=F.value),M&&(t.editingCatLabel=M.value),z&&(t.quickCatLabel=z.value)},l=async a=>{const o=await e.apiFetch("/api/public-html/categories/save",{method:"POST",body:a});if(!o||!o.ok)throw new Error(o?.error||"Kh\xF4ng th\u1EC3 l\u01B0u ph\xE2n lo\u1EA1i.");if(ht(e,o),o.category&&o.category.id&&(!Array.isArray(e.appState.data.publicHtmlCategories)||!e.appState.data.publicHtmlCategories.some(u=>u.id===o.category.id))){const u=E(e).filter(d=>d.id!==o.category.id);e.appState.data.publicHtmlCategories=[...u,o.category]}return o},i=async a=>{if(!a)return;n();const o=typeof e.getFileExtLower=="function"?e.getFileExtLower(a.name):(a.name.match(/\.[^.]+$/)?.[0]||"").toLowerCase();if(![".html",".htm",".zip"].includes(o)){const u="Ch\u1EC9 h\u1ED7 tr\u1EE3 file .html, .htm ho\u1EB7c g\xF3i .zip ch\u1EE9a file HTML.";t.pendingBundle={error:u,fileName:a.name},t.pendingFileName=a.name,t.pendingFileSize="",e.showToast(u,"error"),e.render();return}t.statusText="\u0110ang ki\u1EC3m tra g\xF3i HTML...",e.render();try{const u=await e.prepareHtmlAppBundle(a);t.pendingBundle=u,t.pendingFileName=a.name,t.pendingFileSize=O(e,u.totalBytes||a.size),t.uploadMode="file",t.step=2,t.statusText="",String(t.title||"").trim()||(t.title=$t(e,a.name)),e.render()}catch(u){const d=u?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ECDc file HTML/ZIP.";t.pendingBundle={error:d,fileName:a.name},t.pendingFileName=a.name,t.pendingFileSize="",t.statusText="",e.showToast(d,"error"),e.render()}},c=document.getElementById("pubhtml-choose-code");c&&(c.onclick=()=>{n(),t.uploadMode="code",t.step="code",t.pendingBundle=null,t.statusText="",e.render(),setTimeout(()=>document.getElementById("pubhtml-code-input")?.focus(),0)});const s=document.getElementById("pubhtml-back-step1");s&&(s.onclick=()=>{n(),t.editingId?(t.uploadMode="file",t.step=2):t.step=1,e.render()});const p=document.getElementById("pubhtml-code-continue");p&&(p.onclick=()=>{if(n(),!String(t.codeInput||"").trim()){if(t.editingId&&t.existingFile){t.uploadMode="file",t.step=2,e.render();return}e.showToast("Vui l\xF2ng d\xE1n m\xE3 HTML tr\u01B0\u1EDBc khi ti\u1EBFp t\u1EE5c.","warning"),document.getElementById("pubhtml-code-input")?.focus();return}t.uploadMode="code",t.step=2,e.render(),setTimeout(()=>document.getElementById("pubhtml-title")?.focus(),0)});const m=document.getElementById("pubhtml-edit-code");m&&(m.onclick=()=>{n(),t.uploadMode="code",t.step="code",e.render(),setTimeout(()=>document.getElementById("pubhtml-code-input")?.focus(),0)});const g=document.getElementById("pubhtml-reset-step1");g&&(g.onclick=()=>{Z(t,e),e.render()});const I=document.getElementById("pubhtml-file-input");I&&(I.onchange=()=>{const a=I.files?.[0]||null;a&&i(a)});const C=document.getElementById("pubhtml-dropzone");C&&(C.addEventListener("dragenter",a=>{a.preventDefault(),C.classList.add("is-dragover")}),C.addEventListener("dragover",a=>{a.preventDefault(),C.classList.add("is-dragover")}),C.addEventListener("dragleave",a=>{C.contains(a.relatedTarget)||C.classList.remove("is-dragover")}),C.addEventListener("drop",a=>{a.preventDefault(),C.classList.remove("is-dragover");const o=a.dataTransfer?.files?.[0]||null;o&&i(o)}));const k=document.getElementById("pubhtml-title");k&&(k.oninput=()=>t.title=k.value);const w=document.getElementById("pubhtml-category");w&&(w.onchange=()=>{const a=t.category,o=v(w.value);o&&(t.category=o)});const H=document.getElementById("pubhtml-quick-add-cat");H&&(H.onclick=()=>{n(),t.quickCatOpen=!t.quickCatOpen,t.quickCatOpen&&(t.quickCatLabel=""),e.render(),t.quickCatOpen&&setTimeout(()=>document.getElementById("pubhtml-quick-cat-input")?.focus(),0)});const S=document.getElementById("pubhtml-quick-cat-input");S&&(S.oninput=()=>{t.quickCatLabel=S.value},S.onkeydown=a=>{a.key==="Enter"?(a.preventDefault(),document.getElementById("pubhtml-quick-cat-save")?.click()):a.key==="Escape"&&(a.preventDefault(),document.getElementById("pubhtml-quick-cat-cancel")?.click())});const L=document.getElementById("pubhtml-quick-cat-save");L&&(L.onclick=async()=>{if(t.quickCatSaving)return;n();const a=String(t.quickCatLabel||"").trim();if(!a){e.showToast("Vui l\xF2ng nh\u1EADp t\xEAn ph\xE2n lo\u1EA1i m\u1EDBi.","warning"),document.getElementById("pubhtml-quick-cat-input")?.focus();return}if(a.length>60){e.showToast("T\xEAn ph\xE2n lo\u1EA1i t\u1ED1i \u0111a 60 k\xFD t\u1EF1.","warning"),document.getElementById("pubhtml-quick-cat-input")?.focus();return}t.quickCatSaving=!0,e.render();try{const o=await l({label:a}),u=v(o.category?.id);u&&(t.category=u),t.quickCatOpen=!1,t.quickCatLabel="",t.quickCatSaving=!1,e.showToast(`\u0110\xE3 t\u1EA1o ph\xE2n lo\u1EA1i "${o.category?.label||a}".`,"success"),e.render()}catch(o){t.quickCatSaving=!1,e.showToast(o?.message||"Kh\xF4ng th\u1EC3 t\u1EA1o ph\xE2n lo\u1EA1i m\u1EDBi.","error"),e.render()}});const q=document.getElementById("pubhtml-quick-cat-cancel");q&&(q.onclick=()=>{n(),t.quickCatOpen=!1,t.quickCatLabel="",e.render()});const N=document.getElementById("pubhtml-tone");N&&(N.onchange=()=>{["crimson","cobalt","emerald"].includes(N.value)&&(t.tone=N.value)});const R=document.getElementById("pubhtml-tags");R&&(R.oninput=()=>t.tagsText=R.value);const h=document.getElementById("pubhtml-summary");h&&(h.oninput=()=>t.summary=h.value);const W=document.getElementById("pubhtml-code-input");W&&(W.oninput=()=>t.codeInput=W.value);const it=document.getElementById("pubhtml-entry-select");it&&(it.onchange=()=>{t.pendingBundle&&!t.pendingBundle.error&&(t.pendingBundle.entryFile=it.value)}),document.querySelectorAll("[data-pubhtml-cover]").forEach(a=>{a.onclick=()=>{const o=A(a.getAttribute("data-pubhtml-cover")||"");o&&(n(),t.cover=o,e.render())}});const ft=document.getElementById("pubhtml-cover-upload-btn"),j=document.getElementById("pubhtml-cover-file-input");ft&&j&&(ft.onclick=()=>{t.uploadingCover||t.saving||(j.value="",j.click())},j.onchange=async()=>{const a=j.files&&j.files[0];if(!a)return;const o=String(a.type||"").toLowerCase(),u=String(a.name||"").toLowerCase();if(!/^image\/(png|jpeg|webp|gif)$/.test(o)&&!/\.(png|jpe?g|webp|gif)$/.test(u)){e.showToast("Vui l\xF2ng ch\u1ECDn file \u1EA3nh PNG, JPG, WebP ho\u1EB7c GIF.","warning");return}if(a.size>10*1024*1024){e.showToast("\u1EA2nh b\xECa t\u1ED1i \u0111a 10 MB.","warning");return}n(),t.uploadingCover=!0,e.render();try{const{dataUrl:d,filename:f}=await Ct(a),y=await e.apiFetch("/api/upload",{method:"POST",body:{filename:f,dataUrl:d}}),$=A(y?.url);if(!y||!y.ok||!$)throw new Error(y?.error||"Kh\xF4ng th\u1EC3 t\u1EA3i \u1EA3nh b\xECa l\xEAn.");t.customCoverUrl=V($)?$:"",t.cover=$,t.uploadingCover=!1,e.showToast("\u0110\xE3 t\u1EA3i \u1EA3nh b\xECa ri\xEAng th\xE0nh c\xF4ng!","success"),e.render()}catch(d){t.uploadingCover=!1,e.showToast(d?.message||"Kh\xF4ng th\u1EC3 t\u1EA3i \u1EA3nh b\xECa l\xEAn.","error"),e.render()}});const yt=document.getElementById("pubhtml-cancel-edit");yt&&(yt.onclick=()=>{Z(t,e),e.render()});const J=document.getElementById("pubhtml-submit-btn");J&&(J.onclick=async()=>{if(t.saving)return;n();const a=String(t.title||"").trim();if(!a){e.showToast("Vui l\xF2ng nh\u1EADp ti\xEAu \u0111\u1EC1 hi\u1EC3n th\u1ECB tr\xEAn Trang ch\u1EE7.","warning"),document.getElementById("pubhtml-title")?.focus();return}if(a.length>160){e.showToast("Ti\xEAu \u0111\u1EC1 t\u1ED1i \u0111a 160 k\xFD t\u1EF1.","warning"),document.getElementById("pubhtml-title")?.focus();return}const o=f=>{t.statusText=f;const y=document.getElementById("pubhtml-status-text");y?y.textContent=f:e.render()};t.saving=!0,J.disabled=!0;const u=J.querySelector("span");u&&(u.textContent="\u0110ang l\u01B0u...");let d="";try{let f="",y="",$="",F="";const M=(T,K,_,Mt)=>{o(`\u0110ang t\u1EA3i g\xF3i HTML (${_}/${Mt} t\u1EC7p \xB7 \u0111\u1EE3t ${T}/${K})...`)};if(t.uploadMode==="file"&&t.pendingBundle&&!t.pendingBundle.error){o("\u0110ang t\u1EA3i file HTML l\xEAn m\xE1y ch\u1EE7...");const T=await e.uploadHtmlAppBundle(t.pendingBundle,M);f=T.url,y=T.appKey,d=T.appKey,$=t.pendingFileName||t.pendingBundle.fileName||`${pt(a)}.html`,F=t.pendingFileSize||O(e,T.totalBytes||t.pendingBundle.totalBytes)}else if(t.uploadMode==="code"&&String(t.codeInput||"").trim()){o("\u0110ang \u0111\xF3ng g\xF3i v\xE0 t\u1EA3i m\xE3 HTML l\xEAn m\xE1y ch\u1EE7...");const T=`${pt(a)}.html`,K=new File([t.codeInput],T,{type:"text/html"}),_=await e.prepareAndUploadHtmlFile(K,M);f=_.url,y=_.appKey,d=_.appKey,$=T,F=_.fileSize||O(e,K.size)}else if(t.editingId&&t.existingFile)f=t.existingFile,y=t.existingAppKey||mt(t.existingFile),$=t.pendingFileName||String(t.existingFile).split("/").pop()||"index.html",F=t.pendingFileSize||"";else{const T=t.uploadMode==="code"?"Vui l\xF2ng d\xE1n m\xE3 HTML tr\u01B0\u1EDBc khi \u0111\u0103ng.":t.pendingBundle?.error||"Vui l\xF2ng ch\u1ECDn file .html, .htm ho\u1EB7c .zip tr\u01B0\u1EDBc khi \u0111\u0103ng.";e.showToast(T,"warning"),t.saving=!1,t.statusText="",e.render();return}if(!f||!f.startsWith("/html-apps/")&&!f.startsWith("/html-docs/"))throw new Error("\u0110\u01B0\u1EDDng d\u1EABn file HTML sau khi t\u1EA3i l\xEAn kh\xF4ng h\u1EE3p l\u1EC7.");o("\u0110ang l\u01B0u v\xE0o Th\u01B0 vi\u1EC7n Trang ch\u1EE7...");const z=v(t.category)||G(E(e)),b={title:a,category:z,categoryLabel:dt(e,z),tone:["crimson","cobalt","emerald"].includes(t.tone)?t.tone:"crimson",cover:A(t.cover)||X,summary:String(t.summary||"").trim().slice(0,320),tags:Tt(t.tagsText),file:f,appKey:y,fileName:$,fileSize:F};t.editingId&&(b.id=t.editingId);const B=await e.apiFetch("/api/public-html/save",{method:"POST",body:b});if(!B||!B.ok)throw d&&typeof e.deleteHtmlAppBundle=="function"&&e.deleteHtmlAppBundle({appKey:d}).catch(()=>{}),new Error(B?.error||"Kh\xF4ng th\u1EC3 l\u01B0u m\u1EE5c HTML v\xE0o th\u01B0 vi\u1EC7n Trang ch\u1EE7.");const qt=!!t.editingId;if(e.appState.data||(e.appState.data={}),Array.isArray(B.categories)&&(e.appState.data.publicHtmlCategories=B.categories),Array.isArray(B.items))e.appState.data.publicHtmlItems=B.items;else if(B.item){const T=U(e).filter(K=>String(K?.id||"")!==String(B.item.id||""));e.appState.data.publicHtmlItems=[B.item,...T]}Z(t,e),e.showToast(qt?"\u0110\xE3 c\u1EADp nh\u1EADt m\u1EE5c HTML tr\xEAn Trang ch\u1EE7!":"\u0110\xE3 \u0111\u0103ng m\u1EE5c HTML l\xEAn Trang ch\u1EE7!","success"),e.render()}catch(f){d&&typeof e.deleteHtmlAppBundle=="function"&&e.deleteHtmlAppBundle({appKey:d}).catch(()=>{}),t.saving=!1,t.statusText="",e.showToast(f?.message||"C\xF3 l\u1ED7i x\u1EA3y ra khi l\u01B0u m\u1EE5c HTML.","error"),e.render()}});const Y=document.getElementById("pubhtml-new-cat-input");Y&&(Y.oninput=()=>{t.newCatInput=Y.value},Y.onkeydown=a=>{a.key==="Enter"&&(a.preventDefault(),document.getElementById("pubhtml-add-cat-btn")?.click())});const vt=document.getElementById("pubhtml-add-cat-btn");vt&&(vt.onclick=async()=>{if(t.catSaving)return;n();const a=String(t.newCatInput||"").trim();if(!a){e.showToast("Vui l\xF2ng nh\u1EADp t\xEAn ph\xE2n lo\u1EA1i m\u1EDBi.","warning"),document.getElementById("pubhtml-new-cat-input")?.focus();return}if(a.length>60){e.showToast("T\xEAn ph\xE2n lo\u1EA1i t\u1ED1i \u0111a 60 k\xFD t\u1EF1.","warning"),document.getElementById("pubhtml-new-cat-input")?.focus();return}t.catSaving=!0,e.render();try{const o=await l({label:a});t.newCatInput="",t.catSaving=!1,e.showToast(`\u0110\xE3 th\xEAm ph\xE2n lo\u1EA1i "${o.category?.label||a}".`,"success"),e.render()}catch(o){t.catSaving=!1,e.showToast(o?.message||"Kh\xF4ng th\u1EC3 th\xEAm ph\xE2n lo\u1EA1i m\u1EDBi.","error"),e.render()}}),document.querySelectorAll("[data-pubhtml-edit-cat]").forEach(a=>{a.onclick=()=>{if(t.catSaving)return;const o=v(a.getAttribute("data-pubhtml-edit-cat")),u=E(e).find(d=>d.id===o);u&&(n(),t.editingCatId=u.id,t.editingCatLabel=u.label,e.render(),setTimeout(()=>{const d=document.getElementById("pubhtml-edit-cat-input");d&&(d.focus(),typeof d.select=="function"&&d.select())},0))}});const P=document.getElementById("pubhtml-edit-cat-input");P&&(P.oninput=()=>{t.editingCatLabel=P.value},P.onkeydown=a=>{if(a.key==="Enter"){a.preventDefault();const o=P.getAttribute("data-pubhtml-edit-input")||t.editingCatId;document.querySelector(`[data-pubhtml-save-cat="${o}"]`)?.click()}else if(a.key==="Escape"){a.preventDefault();const o=P.getAttribute("data-pubhtml-edit-input")||t.editingCatId;document.querySelector(`[data-pubhtml-cancel-cat="${o}"]`)?.click()}}),document.querySelectorAll("[data-pubhtml-save-cat]").forEach(a=>{a.onclick=async()=>{if(t.catSaving)return;const o=v(a.getAttribute("data-pubhtml-save-cat"));if(!o)return;n();const u=String(t.editingCatLabel||"").trim();if(!u){e.showToast("T\xEAn ph\xE2n lo\u1EA1i kh\xF4ng \u0111\u01B0\u1EE3c \u0111\u1EC3 tr\u1ED1ng.","warning"),document.getElementById("pubhtml-edit-cat-input")?.focus();return}if(u.length>60){e.showToast("T\xEAn ph\xE2n lo\u1EA1i t\u1ED1i \u0111a 60 k\xFD t\u1EF1.","warning"),document.getElementById("pubhtml-edit-cat-input")?.focus();return}t.catSaving=!0,e.render();try{const d=await l({id:o,label:u});t.editingCatId="",t.editingCatLabel="",t.catSaving=!1,e.showToast(`\u0110\xE3 \u0111\u1ED5i t\xEAn th\xE0nh "${d.category?.label||u}".`,"success"),e.render()}catch(d){t.catSaving=!1,e.showToast(d?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ED5i t\xEAn ph\xE2n lo\u1EA1i.","error"),e.render()}}}),document.querySelectorAll("[data-pubhtml-cancel-cat]").forEach(a=>{a.onclick=()=>{n(),t.editingCatId="",t.editingCatLabel="",e.render()}}),document.querySelectorAll("[data-pubhtml-del-cat]").forEach(a=>{a.onclick=()=>{if(t.catSaving)return;const o=v(a.getAttribute("data-pubhtml-del-cat")),u=E(e);if(u.length<=1){e.showToast("C\u1EA7n gi\u1EEF l\u1EA1i \xEDt nh\u1EA5t 1 m\u1EE5c ph\xE2n lo\u1EA1i.","warning");return}const d=u.find(b=>b.id===o);if(!d)return;const y=u.filter(b=>b.id!==o)[0],F=U(e).filter(b=>v(b?.category)===o).length,M=F>0&&y?`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a ph\xE2n lo\u1EA1i "${d.label}"? ${F} m\u1EE5c hi\u1EC7n t\u1EA1i s\u1EBD t\u1EF1 \u0111\u1ED9ng chuy\u1EC3n sang "${y.label}".`:`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a ph\xE2n lo\u1EA1i "${d.label}" kh\xF4ng?`,z=async()=>{n(),t.catSaving=!0,e.render();try{const b=await e.apiFetch("/api/public-html/categories/delete",{method:"POST",body:{id:o}});if(!b||!b.ok)throw new Error(b?.error||"Kh\xF4ng th\u1EC3 x\xF3a ph\xE2n lo\u1EA1i n\xE0y.");ht(e,b);const B=E(e);t.category===o&&(t.category=G(B)),t.filterCat===o&&(t.filterCat="all"),t.editingCatId===o&&(t.editingCatId="",t.editingCatLabel=""),t.catSaving=!1,e.showToast(`\u0110\xE3 x\xF3a ph\xE2n lo\u1EA1i "${d.label}".`,"success"),e.render()}catch(b){t.catSaving=!1,e.showToast(b?.message||"Kh\xF4ng th\u1EC3 x\xF3a ph\xE2n lo\u1EA1i n\xE0y.","error"),e.render()}};typeof e.openConfirmModal=="function"?e.openConfirmModal({title:"X\xE1c nh\u1EADn x\xF3a ph\xE2n lo\u1EA1i",message:M,confirmLabel:"X\xF3a ph\xE2n lo\u1EA1i",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:z}):typeof e.confirmAction=="function"?Promise.resolve(e.confirmAction(M)).then(b=>{b&&z()}):D.confirm(M)&&z()}});const lt=document.getElementById("pubhtml-search");lt&&(lt.oninput=()=>{t.searchQuery=lt.value;const a=document.getElementById("pubhtml-item-list");a&&(a.innerHTML=gt(e,U(e),t),bt(e,a))}),document.querySelectorAll("[data-pubhtml-filter]").forEach(a=>{a.onclick=()=>{const o=a.getAttribute("data-pubhtml-filter")||"";!new Set(["all",...E(e).map(d=>d.id)]).has(o)||t.filterCat===o||(n(),t.filterCat=o,e.render())}}),bt(e,document.getElementById("pubhtml-item-list"))}D.MS_MAI_PUBLIC_HTML_STUDIO={createInitialState:et,render:Ft,bindEvents:Ht,normalizeCoverUrl:A}})(window);
