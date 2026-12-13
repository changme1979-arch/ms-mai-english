(function(F){"use strict";const et="/assets/cover-speak-english.webp",mt=[{path:"/assets/cover-speak-english.webp",label:"Giao ti\u1EBFp English"},{path:"/assets/cover-french.webp",label:"Ti\u1EBFng Ph\xE1p"},{path:"/assets/cover-cambridge-cefr.webp",label:"Cambridge A1\u2013C2"},{path:"/assets/cover-deutsch.webp",label:"Ti\u1EBFng \u0110\u1EE9c"},{path:"/assets/cover-ielts.webp",label:"Luy\u1EC7n thi IELTS"},{path:"/assets/cover-toeic.webp",label:"Luy\u1EC7n thi TOEIC"},{path:"/assets/cover-global-success.webp",label:"Global Success"},{path:"/assets/cover-students-class.webp",label:"L\u1EDBp h\u1ECDc sinh \u0111\u1ED9ng"},{path:"/assets/card-html-game.svg",label:"Game t\u01B0\u01A1ng t\xE1c"},{path:"/assets/card-vocab-flashcard.svg",label:"T\u1EEB v\u1EF1ng"},{path:"/assets/card-grammar-notebook.svg",label:"Ng\u1EEF ph\xE1p"},{path:"/assets/card-listening-audio.svg",label:"Luy\u1EC7n nghe"},{path:"/assets/card-exam-reading.svg",label:"Luy\u1EC7n \u0111\u1EC1"},{path:"/assets/card-sky-emerald-pattern.svg",label:"Xanh ng\u1ECDc"},{path:"/assets/card-gold-orange-pattern.svg",label:"V\xE0ng cam"},{path:"/assets/card-pink-plum-pattern.svg",label:"H\u1ED3ng m\u1EADn"}],ht=new Set(mt.map(e=>e.path)),gt=/^\/uploads\/[a-zA-Z0-9._-]+\.(?:png|jpe?g|webp|gif)$/i;function q(e){let t=String(e||"").trim();if(!t||t.includes("\\")||t.includes("..")||/[\x00-\x1f]/.test(t))return"";const a=F&&F.location&&typeof F.location.origin=="string"?F.location.origin:"";if(a&&a!=="null"&&t.startsWith(a+"/")&&(t=t.slice(a.length)),/^\/\//.test(t)||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(t))return"";const l=t.split(/[?#]/)[0].trim();if(!l)return"";const s="/"+l.replace(/^\/+/,"");return ht.has(s)||gt.test(s)?s:""}function Ut(e){return!!q(e)}function X(e){const t=q(e);return!!(t&&!ht.has(t)&&gt.test(t))}function It(e){return new Promise((t,a)=>{const l=new FileReader;l.onerror=()=>a(new Error("Kh\xF4ng th\u1EC3 \u0111\u1ECDc file \u1EA3nh \u0111\xE3 ch\u1ECDn.")),l.onload=()=>{const s=String(l.result||""),c=new Image;c.onerror=()=>a(new Error("File \u1EA3nh kh\xF4ng h\u1EE3p l\u1EC7 ho\u1EB7c b\u1ECB h\u1ECFng.")),c.onload=()=>{try{let g=c.naturalWidth||1200,m=c.naturalHeight||750;const S=Math.min(1,1200/g,750/m),y=Math.max(1,Math.round(g*S)),k=Math.max(1,Math.round(m*S)),E=document.createElement("canvas");E.width=y,E.height=k;const P=E.getContext("2d");if(!P){t({dataUrl:s,filename:e.name||"cover.png"});return}P.drawImage(c,0,0,y,k);const T=E.toDataURL("image/webp",.86);if(T.startsWith("data:image/webp")){t({dataUrl:T,filename:"cover.webp"});return}const M=E.toDataURL("image/jpeg",.88);t({dataUrl:M,filename:"cover.jpg"})}catch{t({dataUrl:s,filename:e.name||"cover.png"})}},c.src=s},l.readAsDataURL(e)})}const rt=[{id:"game",label:"Game vui"},{id:"doc",label:"T\xE0i li\u1EC7u"}];function ot(e){const t=String(e||"").trim().slice(0,60);return/^game\s+vui\s+html5?$/i.test(t)?"Game vui":/^tài\s+liệu\s+html5?$/i.test(t)?"T\xE0i li\u1EC7u":t}function Bt(e){const t=String(e||"").trim().slice(0,40);return/^html5?\s+tương\s+tác$/i.test(t)?"T\u01B0\u01A1ng t\xE1c":t}const Et=/^[a-z0-9][a-z0-9_-]{0,47}$/;let ct=null,bt=0;function $(e){const t=String(e||"").trim().toLowerCase().replace(/[^a-z0-9_-]/g,"");return!t||t==="all"||t==="soon"||!Et.test(t)?"":t}function nt(e){return e==="game"?"Game vui":e==="doc"?"T\xE0i li\u1EC7u":e||"T\xE0i li\u1EC7u"}function L(e){const t=e?.appState?.data?.publicHtmlCategories,a=Array.isArray(t)&&t.length>0?t:rt,l=[],s=new Set;return a.forEach(o=>{if(!o||typeof o!="object")return;const d=$(o.id);if(!d||s.has(d))return;s.add(d);const g=ot(o.label)||nt(d);l.push({id:d,label:g})}),l.length===0&&rt.forEach(o=>{s.add(o.id),l.push({...o})}),_(e).forEach(o=>{if(!o||typeof o!="object")return;const d=$(o.category);if(!d||s.has(d))return;s.add(d);const g=ot(o.categoryLabel)||nt(d);l.push({id:d,label:g})}),l.sort((o,d)=>String(o.label||"").localeCompare(String(d.label||""),"vi",{sensitivity:"base",numeric:!0})),l}function ft(e,t,a){const l=$(t),c=L(e).find(d=>d.id===l);if(c&&c.label)return c.label;const o=String(a||"").trim().slice(0,60);return o||nt(l||"doc")}function Q(e){if(!Array.isArray(e)||e.length===0)return"game";const t=e.find(a=>a.id==="game");return t?t.id:e[0].id}function ut(){return{step:1,uploadMode:"file",editingId:"",title:"",category:"game",tone:"crimson",cover:et,customCoverUrl:"",uploadingCover:!1,summary:"",tagsText:"T\u01B0\u01A1ng t\xE1c, Mi\u1EC5n ph\xED",codeInput:"",pendingBundle:null,pendingFileName:"",pendingFileSize:"",existingFile:"",existingAppKey:"",saving:!1,statusText:"",searchQuery:"",filterCat:"all",newCatInput:"",editingCatId:"",editingCatLabel:"",catSaving:!1,catMgrExpanded:!1,catMgrSearch:"",filterPickerOpen:!1,filterPickerSearch:"",quickCatOpen:!1,quickCatLabel:"",quickCatSaving:!1}}function pt(e){(!e.appState.publicHtmlStudio||typeof e.appState.publicHtmlStudio!="object")&&(e.appState.publicHtmlStudio=ut());const t=e.appState.publicHtmlStudio;t.uploadMode="file",t.step!==1&&t.step!==2&&(t.step=1),t.editingId?t.step=2:t.step===2&&(t.pendingBundle&&!t.pendingBundle.error||(t.step=1));const a=L(e),l=new Set(a.map(o=>o.id)),s=$(t.category);!s||!l.has(s)?t.category=Q(a):t.category=s,["crimson","cobalt","emerald"].includes(t.tone)||(t.tone="crimson"),t.customCoverUrl=X(t.customCoverUrl)?q(t.customCoverUrl):"",t.cover=q(t.cover)||et,!t.customCoverUrl&&X(t.cover)&&(t.customCoverUrl=t.cover),t.uploadingCover=!!t.uploadingCover,t.catMgrExpanded=!!t.catMgrExpanded,typeof t.catMgrSearch!="string"&&(t.catMgrSearch=""),t.filterPickerOpen=!!t.filterPickerOpen,typeof t.filterPickerSearch!="string"&&(t.filterPickerSearch="");const c=t.filterCat==="all"?"all":$(t.filterCat);return c!=="all"&&!l.has(c)?t.filterCat="all":t.filterCat=c||"all",typeof t.newCatInput!="string"&&(t.newCatInput=""),typeof t.editingCatId!="string"&&(t.editingCatId=""),typeof t.editingCatLabel!="string"&&(t.editingCatLabel=""),typeof t.quickCatLabel!="string"&&(t.quickCatLabel=""),t.quickCatOpen=!!t.quickCatOpen,t.catSaving=!!t.catSaving,t.quickCatSaving=!!t.quickCatSaving,t}function at(e,t){const a=e.searchQuery||"",l=e.filterCat||"all",s=e.newCatInput||"",c=e.editingCatId||"",o=e.editingCatLabel||"",d=Q(L(t));Object.assign(e,ut(),{category:d,searchQuery:a,filterCat:l,newCatInput:s,editingCatId:c,editingCatLabel:o})}function r(e,t){return e&&typeof e.escapeHtml=="function"?e.escapeHtml(t):String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function A(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase().trim()}function yt(e){return A(e).replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60)||"index"}function vt(e){const t=String(e||"").trim().match(/^\/html-apps\/([a-zA-Z0-9_-]{4,100})(?:\/|$)/);return t?t[1]:""}function V(e,t){if(e&&typeof e.formatAppBundleSize=="function")return e.formatAppBundleSize(t);const a=Number(t||0);return a>=1024*1024?`${(a/(1024*1024)).toFixed(2).replace(/\.?0+$/,"")} MB`:`${Math.max(1,Math.round(a/1024))} KB`}function wt(e,t){return e&&typeof e.suggestTitleFromFilename=="function"?e.suggestTitleFromFilename(t):String(t||"").replace(/\.[^.]+$/,"").replace(/[-_]+/g," ").replace(/\s+/g," ").trim()}function Lt(e){return String(e||"").split(",").map(t=>t.trim()).filter(Boolean).slice(0,5).map(t=>t.slice(0,40))}function _(e){const t=e?.appState?.data?.publicHtmlItems;return Array.isArray(t)?t:[]}function At(e){const t=new Map;return e.forEach(a=>{if(!a||typeof a!="object")return;const l=$(a.category)||"doc";t.set(l,(t.get(l)||0)+1)}),t}function Ct(e,t){e.appState.data||(e.appState.data={}),Array.isArray(t?.categories)&&(e.appState.data.publicHtmlCategories=t.categories),Array.isArray(t?.items)&&(e.appState.data.publicHtmlItems=t.items)}function Mt(e){if(!e||typeof e.apiFetch!="function")return;const t=e?.appState?.data?.publicHtmlCategories;Array.isArray(t)&&t.length>0||ct||Date.now()-bt<3e3||(ct=Promise.resolve().then(()=>e.apiFetch("/api/public/html-library")).then(a=>{if(!a||!a.ok)return;e.appState.data||(e.appState.data={});let l=!1;Array.isArray(a.categories)&&a.categories.length>0&&(e.appState.data.publicHtmlCategories=a.categories,l=!0),Array.isArray(a.items)&&(!Array.isArray(e.appState.data.publicHtmlItems)||e.appState.data.publicHtmlItems.length===0)&&(e.appState.data.publicHtmlItems=a.items,l=!0),l&&e.appState?.screen==="teacher"&&e.appState?.teacherTab==="publicHtml"&&typeof e.render=="function"&&e.render()}).catch(()=>{}).finally(()=>{ct=null,bt=Date.now()}))}function qt(e,t){const a=A(t.searchQuery),l=t.filterCat||"all";return e.filter(s=>{if(!s||typeof s!="object")return!1;const c=$(s.category)||"doc";return l!=="all"&&c!==l?!1:a?A([s.title,s.fileName,s.summary,s.categoryLabel,...Array.isArray(s.tags)?s.tags:[]].join(" ")).includes(a):!0})}function Ht(e,t,a,l){const s=t.length>1,c=t.length>8,o=!c||l.catMgrExpanded||!!l.editingCatId,d=A(l.catMgrSearch||""),g=t.map(m=>{const S=a.get(m.id)||0,y=l.editingCatId===m.id,k=d&&!y&&!A(m.label).includes(d)?" hidden":"";return y?`
            <div class="pubhtml-cat-chip is-editing" data-pubhtml-cat-chip="${r(e,m.id)}">
              <input id="pubhtml-edit-cat-input" data-pubhtml-edit-input="${r(e,m.id)}" type="text" maxlength="60" class="pubhtml-cat-edit-input" value="${r(e,l.editingCatLabel)}" placeholder="T\xEAn ph\xE2n lo\u1EA1i..." ${l.catSaving?"disabled":""} />
              <div class="pubhtml-cat-chip-actions">
                <button type="button" data-pubhtml-save-cat="${r(e,m.id)}" class="pubhtml-cat-chip-btn is-save" ${l.catSaving?"disabled":""}>${l.catSaving?"\u0110ang l\u01B0u...":"L\u01B0u"}</button>
                <button type="button" data-pubhtml-cancel-cat="${r(e,m.id)}" class="pubhtml-cat-chip-btn is-cancel" ${l.catSaving?"disabled":""}>H\u1EE7y</button>
              </div>
            </div>
          `:`
          <div class="pubhtml-cat-chip" data-pubhtml-cat-chip="${r(e,m.id)}" data-cat-chip-label="${r(e,m.label)}"${k}>
            <span class="pubhtml-cat-chip-label">${r(e,m.label)}</span>
            <span class="pubhtml-cat-chip-count">${S}</span>
            <div class="pubhtml-cat-chip-actions">
              <button type="button" data-pubhtml-edit-cat="${r(e,m.id)}" class="pubhtml-cat-chip-btn is-edit" aria-label="\u0110\u1ED5i t\xEAn ph\xE2n lo\u1EA1i ${r(e,m.label)}" title="\u0110\u1ED5i t\xEAn" ${l.catSaving?"disabled":""}>S\u1EEDa</button>
              <button type="button" data-pubhtml-del-cat="${r(e,m.id)}" class="pubhtml-cat-chip-btn is-del" aria-label="X\xF3a ph\xE2n lo\u1EA1i ${r(e,m.label)}" title="${s?"X\xF3a ph\xE2n lo\u1EA1i":"C\u1EA7n gi\u1EEF l\u1EA1i \xEDt nh\u1EA5t 1 ph\xE2n lo\u1EA1i"}" ${!s||l.catSaving?"disabled":""}>X\xF3a</button>
            </div>
          </div>
        `}).join("");return`
      <section class="pubhtml-cat-mgr surface-panel" aria-label="Qu\u1EA3n l\xFD ph\xE2n lo\u1EA1i Th\u01B0 vi\u1EC7n m\u1EDF">
        <div class="pubhtml-cat-mgr-head">
          <div>
            <h2 class="pubhtml-cat-mgr-title">Qu\u1EA3n l\xFD ph\xE2n lo\u1EA1i (${t.length}) \xB7 A\u2013Z</h2>
            <p class="pubhtml-cat-mgr-desc">S\u1EAFp x\u1EBFp theo th\u1EE9 t\u1EF1 ch\u1EEF c\xE1i A\u2013Z; b\u1EA5m \u0111\u1EC3 m\u1EDF danh s\xE1ch s\u1EEDa/x\xF3a khi c\u1EA7n.</p>
          </div>
          ${c?`<button type="button" id="pubhtml-toggle-cat-mgr" class="pubhtml-cat-mgr-toggle" aria-expanded="${o?"true":"false"}">${o?"Thu g\u1ECDn \u25B4":`M\u1EDF danh s\xE1ch (${t.length}) \u25BE`}</button>`:""}
        </div>
        ${o?`
              <div class="pubhtml-cat-mgr-body">
                ${c?`<input id="pubhtml-cat-mgr-search" type="search" class="pubhtml-input pubhtml-cat-mgr-search" placeholder="T\xECm nhanh ph\xE2n lo\u1EA1i theo t\xEAn A\u2013Z..." value="${r(e,l.catMgrSearch||"")}" />`:""}
                <div class="pubhtml-cat-chips">${g}</div>
              </div>
            `:""}
        <div class="pubhtml-cat-mgr-add">
          <input id="pubhtml-new-cat-input" type="text" maxlength="60" class="pubhtml-input pubhtml-cat-add-input" placeholder="Nh\u1EADp t\xEAn ph\xE2n lo\u1EA1i m\u1EDBi (v\xED d\u1EE5: T\u1EEB v\u1EF1ng l\u1EDBp 12)..." value="${r(e,l.newCatInput)}" ${l.catSaving?"disabled":""} />
          <button type="button" id="pubhtml-add-cat-btn" class="pubhtml-cat-add-btn" ${l.catSaving?"disabled":""}>+ Th\xEAm ph\xE2n lo\u1EA1i</button>
        </div>
      </section>
    `}const Ft=[{key:"like",emoji:"\u{1F44D}",label:"Th\xEDch"},{key:"love",emoji:"\u2764\uFE0F",label:"Y\xEAu th\xEDch"},{key:"haha",emoji:"\u{1F602}",label:"Haha"},{key:"wow",emoji:"\u{1F62E}",label:"Wow"},{key:"sad",emoji:"\u{1F622}",label:"Bu\u1ED3n"},{key:"angry",emoji:"\u{1F621}",label:"Ph\u1EABn n\u1ED9"},{key:"dislike",emoji:"\u{1F44E}",label:"Kh\xF4ng th\xEDch"}];function Pt(e,t){const a=e.appState?.data?.publicHtmlReactions,l=a&&typeof a=="object"?a[t]:null;if(!l||Number(l.total||0)<=0)return"";const s=Ft.filter(c=>Number(l[c.key]||0)>0).map(c=>`<span class="pubhtml-react-pill" title="${r(e,c.label)}">${c.emoji} ${Number(l[c.key])}</span>`).join("");return s?`
      <div class="pubhtml-react-row" aria-label="C\u1EA3m x\xFAc h\u1ECDc sinh v\xE0 kh\xE1ch">
        ${s}
        <span class="pubhtml-react-total">T\u1ED5ng: ${Number(l.total||0)}</span>
      </div>
    `:""}function kt(e,t,a){const l=qt(t,a);return t.length===0?`
        <div class="pubhtml-empty-state">
          <p class="pubhtml-empty-title">Ch\u01B0a c\xF3 m\u1EE5c HTML c\xF4ng khai n\xE0o</p>
          <p class="pubhtml-empty-desc">C\xF4 Mai h\xE3y t\u1EA3i file .html / .zip \u1EDF bi\u1EC3u m\u1EABu ph\xEDa tr\xEAn \u0111\u1EC3 \u0111\u0103ng l\xEAn Trang ch\u1EE7.</p>
        </div>
      `:l.length===0?`
        <div class="pubhtml-empty-state">
          <p class="pubhtml-empty-title">Kh\xF4ng t\xECm th\u1EA5y m\u1EE5c ph\xF9 h\u1EE3p</p>
          <p class="pubhtml-empty-desc">Th\u1EED \u0111\u1ED5i t\u1EEB kh\xF3a t\xECm ki\u1EBFm ho\u1EB7c ch\u1ECDn b\u1ED9 l\u1ECDc T\u1EA5t c\u1EA3.</p>
        </div>
      `:l.map(s=>{const c=String(s.id||""),o=$(s.category)||"doc",d=o==="doc",g=o==="game",m=ot(ft(e,o,s.categoryLabel))||nt(o),S=d?"is-doc":g?"is-game":"is-custom",y=q(s.cover)||(d?"/assets/card-sky-emerald-pattern.svg":"/assets/card-html-game.svg"),k=String(s.file||""),E=s.fileName||(k?k.split("/").pop():"")||"index.html",P=s.fileSize||"",T=Array.isArray(s.tags)?s.tags.slice(0,5):[],M=["crimson","cobalt","emerald"].includes(s.tone)?s.tone:"crimson";return`
          <article class="pubhtml-item-card ${a.editingId&&a.editingId===c?"is-editing":""}" data-pubhtml-id="${r(e,c)}">
            <div class="pubhtml-item-cover-wrap is-tone-${r(e,M)}">
              <img src="${r(e,y)}" alt="${r(e,s.title||"")}" class="pubhtml-item-cover" loading="lazy" />
            </div>
            <div class="pubhtml-item-body">
              <div class="pubhtml-item-meta">
                <span class="pubhtml-cat-pill ${S}">${r(e,m)}</span>
                <span class="pubhtml-tone-pill is-${r(e,M)}">${M==="cobalt"?"Cobalt":M==="emerald"?"Emerald":"Crimson"}</span>
                ${s.createdAt?`<span class="pubhtml-item-date">${r(e,s.createdAt)}</span>`:""}
              </div>
              <h3 class="pubhtml-item-title">${r(e,s.title||"Kh\xF4ng ti\xEAu \u0111\u1EC1")}</h3>
              <div class="pubhtml-item-file">
                <span>${r(e,E)}</span>
                ${P?`<span>\xB7 ${r(e,P)}</span>`:""}
              </div>
              ${s.summary?`<p class="pubhtml-item-summary">${r(e,s.summary)}</p>`:""}
              ${T.length>0?`<div class="pubhtml-item-tags">${T.map(D=>`<span class="pubhtml-tag">${r(e,Bt(D))}</span>`).join("")}</div>`:""}
              ${Pt(e,c)}
            </div>
            <div class="pubhtml-item-actions">
              ${k?`<a href="${r(e,k)}" target="_blank" rel="noopener" class="pubhtml-action-btn is-preview">Xem th\u1EED \u2197</a>`:""}
              <button type="button" data-pubhtml-edit="${r(e,c)}" class="pubhtml-action-btn is-edit">S\u1EEDa</button>
              <button type="button" data-pubhtml-delete="${r(e,c)}" class="pubhtml-action-btn is-delete">X\xF3a</button>
            </div>
          </article>
        `}).join("")}function zt(e){const t=pt(e),a=_(e),l=L(e),s=At(a),c=a.length,o=l[0]||rt[0],d=s.get(o.id)||0,g=e?.ICONS?.upload||"",m=e?.ICONS?.codeTag||"",S=e?.ICONS?.globe||"",y=e?.ICONS?.search||"",k=!!(t.pendingBundle&&!t.pendingBundle.error),E=k?t.pendingFileName||t.pendingBundle.fileName||"index.html":t.editingId&&t.existingFile?`\u0110ang d\xF9ng: ${t.pendingFileName||t.existingFile}`:"Ch\u1ECDn ho\u1EB7c k\xE9o th\u1EA3 file .html, .htm ho\u1EB7c .zip",P=k?`${t.pendingFileSize||V(e,t.pendingBundle.totalBytes)} \xB7 ${t.pendingBundle.files?.length||1} t\u1EC7p \xB7 Nh\u1EA5n \u0111\u1EC3 \u0111\u1ED5i file kh\xE1c`:t.editingId&&t.existingFile?`${t.pendingFileSize?`${t.pendingFileSize} \xB7 `:""}Ch\u1ECDn file m\u1EDBi n\u1EBFu mu\u1ED1n thay th\u1EBF`:"H\u1ED7 tr\u1EE3 1 file HTML t\u1EF1 ch\u1EE9a ho\u1EB7c g\xF3i ZIP c\xF3 CSS/JS/\u1EA3nh/\xE2m thanh \u0111i k\xE8m",T=k&&Array.isArray(t.pendingBundle.htmlEntries)?t.pendingBundle.htmlEntries:[],M=t.uploadMode==="file"&&T.length>1?`
          <div class="pubhtml-field">
            <label for="pubhtml-entry-select" class="pubhtml-label">Trang m\u1EDF \u0111\u1EA7u trong g\xF3i ZIP</label>
            <select id="pubhtml-entry-select" class="pubhtml-select">
              ${T.map(b=>`<option value="${r(e,b)}" ${b===t.pendingBundle.entryFile?"selected":""}>${r(e,b)}</option>`).join("")}
            </select>
          </div>
        `:"",z=t.editingId?t.step==="code"?"code":2:t.step||1,D=t.uploadMode==="code"&&String(t.codeInput||"").trim()?`\u2713 M\xE3 HTML \u0111\xE3 s\u1EB5n s\xE0ng \xB7 ${V(e,new Blob([t.codeInput]).size)}`:k?`\u2713 ${t.pendingFileName||t.pendingBundle.fileName||"index.html"} \xB7 ${t.pendingFileSize||V(e,t.pendingBundle.totalBytes)}`:t.editingId&&t.existingFile?`\u0110ang d\xF9ng: ${t.pendingFileName||t.existingFile}${t.pendingFileSize?` \xB7 ${t.pendingFileSize}`:""}`:"",J=z===1?`
          <input id="pubhtml-file-input" type="file" accept=".html,.htm,.zip" class="sr-only" />
          <div class="pubhtml-big-grid">
            <label for="pubhtml-file-input" id="pubhtml-dropzone" class="pubhtml-big-card is-file">
              <span class="pubhtml-big-icon" aria-hidden="true">${g}</span>
              <span>
                <span class="pubhtml-big-title">T\u1EA3i file .html / .zip</span>
                <span class="pubhtml-big-sub">Ch\u1ECDn ho\u1EB7c k\xE9o th\u1EA3 file .html, .htm ho\u1EB7c g\xF3i .zip t\u1EEB m\xE1y</span>
              </span>
            </label>
          </div>
          ${t.pendingBundle&&t.pendingBundle.error?`<div class="pubhtml-error-banner" role="alert">${r(e,t.pendingBundle.error)}</div>`:""}
          ${t.statusText?`<div id="pubhtml-status-text" class="pubhtml-status-text" role="status" aria-live="polite">${r(e,t.statusText)}</div>`:""}
        `:z==="code"?`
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
            <div class="pubhtml-ready-badge">${r(e,D)}</div>
            <div class="pubhtml-ready-actions">
              <label for="pubhtml-file-input" id="pubhtml-change-file" class="pubhtml-ready-btn">\u0110\u1ED5i file</label>
              ${t.editingId?"":'<button type="button" id="pubhtml-reset-step1" class="pubhtml-ready-btn">\u2190 Ch\u1ECDn l\u1EA1i</button>'}
            </div>
          </div>
          ${t.pendingBundle&&t.pendingBundle.error?`<div class="pubhtml-error-banner" role="alert">${r(e,t.pendingBundle.error)}</div>`:""}
          ${M}

          <div class="pubhtml-fields-grid">
            <div class="pubhtml-field pubhtml-field-span2">
              <label for="pubhtml-title" class="pubhtml-label">Ti\xEAu \u0111\u1EC1 hi\u1EC3n th\u1ECB <span class="text-rose-600">*</span></label>
              <input id="pubhtml-title" type="text" required maxlength="160" class="pubhtml-input" placeholder="V\xED d\u1EE5: Game L\u1EADt Th\u1EBB T\u1EEB V\u1EF1ng Unit 5" value="${r(e,t.title)}" />
            </div>

            <div class="pubhtml-field">
              <label for="pubhtml-category" class="pubhtml-label">Ph\xE2n lo\u1EA1i</label>
              <div class="pubhtml-cat-select-row">
                <select id="pubhtml-category" class="pubhtml-select">
                  ${l.map(b=>`<option value="${r(e,b.id)}" ${t.category===b.id?"selected":""}>${r(e,b.label)}</option>`).join("")}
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
                ${mt.map(b=>`
                    <button type="button" data-pubhtml-cover="${r(e,b.path)}" class="pubhtml-cover-option ${t.cover===b.path?"is-selected":""}" aria-pressed="${t.cover===b.path?"true":"false"}">
                      <img src="${r(e,b.path)}" alt="${r(e,b.label)}" class="pubhtml-cover-thumb" />
                      <span class="pubhtml-cover-label">${r(e,b.label)}</span>
                    </button>
                  `).join("")}
                ${X(t.customCoverUrl)?`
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
              ${S}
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
            <div class="text-xs font-bold text-ink-muted truncate">${r(e,o.label)}</div>
            <div class="text-lg sm:text-2xl font-black text-emerald-700 font-display tabular-nums mt-1">${d}</div>
          </div>
        </section>

        <section class="pubhtml-form-card surface-panel" aria-label="Bi\u1EC3u m\u1EABu \u0111\u0103ng HTML Trang ch\u1EE7">
          <div class="pubhtml-form-head">
            <div>
              <h2 class="pubhtml-form-title">
                ${t.editingId?`Ch\u1EC9nh s\u1EEDa m\u1EE5c: ${r(e,t.title||t.editingId)}`:z===1?"\u0110\u0103ng m\u1EE5c HTML m\u1EDBi l\xEAn Trang ch\u1EE7":z==="code"?"D\xE1n m\xE3 ngu\u1ED3n HTML5":"Th\xF4ng tin hi\u1EC3n th\u1ECB tr\xEAn Trang ch\u1EE7"}
              </h2>
              ${t.editingId?'<p class="pubhtml-form-desc">C\xF3 th\u1EC3 s\u1EEDa th\xF4ng tin hi\u1EC3n th\u1ECB m\xE0 kh\xF4ng c\u1EA7n t\u1EA3i l\u1EA1i file, ho\u1EB7c ch\u1ECDn file/m\xE3 m\u1EDBi \u0111\u1EC3 thay th\u1EBF.</p>':z===2?'<p class="pubhtml-form-desc">Ho\xE0n thi\u1EC7n ti\xEAu \u0111\u1EC1, ph\xE2n lo\u1EA1i v\xE0 \u1EA3nh b\xECa r\u1ED3i nh\u1EA5n \u0110\u0103ng l\xEAn Trang ch\u1EE7.</p>':""}
            </div>
            ${t.editingId?'<span class="pubhtml-edit-badge">\u0110ang s\u1EEDa</span>':""}
          </div>
          ${J}
        </section>

        ${Ht(e,l,s,t)}

        <section class="pubhtml-list-section surface-panel" aria-label="Danh s\xE1ch HTML \u0111ang c\xF4ng khai">
          <div class="pubhtml-list-header">
            <div>
              <h2 class="pubhtml-list-title">\u0110ang hi\u1EC3n th\u1ECB tr\xEAn Trang ch\u1EE7 (${c})</h2>
              <p class="pubhtml-list-desc">M\u1EE5c m\u1EDBi nh\u1EA5t lu\xF4n n\u1EB1m \u0111\u1EA7u danh s\xE1ch G\xF3c h\u1ECDc m\u1EDF.</p>
            </div>
          </div>

          <div class="pubhtml-list-toolbar">
            <div class="pubhtml-search-wrap">
              <span class="pubhtml-search-icon" aria-hidden="true">${y}</span>
              <input id="pubhtml-search" type="search" class="pubhtml-search-input" placeholder="T\xECm theo ti\xEAu \u0111\u1EC1, t\xEAn file, m\xF4 t\u1EA3..." value="${r(e,t.searchQuery)}" />
            </div>
            ${(()=>{if(l.length<=6)return`
                  <div class="pubhtml-filter-pills mob-chip-rail" role="tablist" aria-label="L\u1ECDc theo lo\u1EA1i">
                    <button type="button" data-pubhtml-filter="all" class="pubhtml-filter-pill ${t.filterCat==="all"?"is-active":""}">T\u1EA5t c\u1EA3 (${c})</button>
                    ${l.map(h=>{const K=s.get(h.id)||0;return`<button type="button" data-pubhtml-filter="${r(e,h.id)}" class="pubhtml-filter-pill ${t.filterCat===h.id?"is-active":""}">${r(e,h.label)} (${K})</button>`}).join("")}
                  </div>
                `;const b=l.slice(0,4),Y=new Set(b.map(h=>h.id)),U=l.find(h=>h.id===t.filterCat)||null,x=!!(U&&!Y.has(U.id)),j=x?`${U.label} (${s.get(U.id)||0})`:`T\u1EA5t c\u1EA3 ph\xE2n lo\u1EA1i (${l.length})`,tt=A(t.filterPickerSearch||""),G=[{id:"all",label:"T\u1EA5t c\u1EA3 ph\xE2n lo\u1EA1i",cnt:c},...l.map(h=>({id:h.id,label:h.label,cnt:s.get(h.id)||0}))];return`
                <div class="pubhtml-filter-compact" role="group" aria-label="L\u1ECDc theo ph\xE2n lo\u1EA1i A\u2013Z">
                  <button type="button" data-pubhtml-filter="all" class="pubhtml-filter-pill ${t.filterCat==="all"?"is-active":""}">T\u1EA5t c\u1EA3 (${c})</button>
                  <div class="pubhtml-cat-picker ${t.filterPickerOpen?"is-open":""}">
                    <button type="button" id="pubhtml-filter-picker-toggle" class="pubhtml-cat-trigger ${x?"is-active":""}" aria-haspopup="listbox" aria-expanded="${t.filterPickerOpen?"true":"false"}">
                      <span aria-hidden="true">\u{1F4C2}</span>
                      <span>${r(e,j)}</span>
                      <span class="pubhtml-cat-caret" aria-hidden="true">\u25BE</span>
                    </button>
                    <div class="pubhtml-cat-menu" role="dialog" aria-label="Ch\u1ECDn ph\xE2n lo\u1EA1i A\u2013Z">
                      <input id="pubhtml-filter-picker-search" type="search" class="pubhtml-input pubhtml-cat-search" placeholder="T\xECm ph\xE2n lo\u1EA1i A\u2013Z..." value="${r(e,t.filterPickerSearch||"")}" autocomplete="off" />
                      <div class="pubhtml-cat-grid" role="listbox">
                        ${G.map(h=>{const K=tt&&!A(h.label).includes(tt)?" hidden":"";return`
                              <button type="button" data-pubhtml-filter="${r(e,h.id)}" data-pubhtml-opt-label="${r(e,h.label)}" class="pubhtml-cat-opt ${t.filterCat===h.id?"is-active":""}"${K}>
                                <span class="pubhtml-cat-opt-text">${r(e,h.label)}</span>
                                <span class="pubhtml-cat-opt-cnt">${h.cnt}</span>
                              </button>
                            `}).join("")}
                        <p id="pubhtml-filter-picker-empty" class="pubhtml-cat-empty" hidden>Kh\xF4ng t\xECm th\u1EA5y ph\xE2n lo\u1EA1i ph\xF9 h\u1EE3p.</p>
                      </div>
                    </div>
                  </div>
                  <div class="pubhtml-quick-rail" role="tablist" aria-label="Ph\xE2n lo\u1EA1i A\u2013Z">
                    ${b.map(h=>{const K=s.get(h.id)||0;return`<button type="button" data-pubhtml-filter="${r(e,h.id)}" class="pubhtml-filter-pill ${t.filterCat===h.id?"is-active":""}">${r(e,h.label)} (${K})</button>`}).join("")}
                  </div>
                </div>
              `})()}
          </div>

          <div id="pubhtml-item-list" class="pubhtml-item-list">
            ${kt(e,a,t)}
          </div>
        </section>
      </div>
    `}function $t(e,t){if(!t)return;const a=pt(e),l=_(e);t.querySelectorAll("[data-pubhtml-edit]").forEach(s=>{s.onclick=()=>{const c=s.getAttribute("data-pubhtml-edit")||"",o=l.find(g=>String(g?.id||"")===c);if(!o)return;a.editingId=c,a.step=2,a.uploadMode="file",a.title=o.title||"",a.category=$(o.category)||Q(L(e)),a.quickCatOpen=!1,a.quickCatLabel="",a.tone=["crimson","cobalt","emerald"].includes(o.tone)?o.tone:"crimson";const d=q(o.cover)||et;a.cover=d,a.customCoverUrl=X(d)?d:"",a.uploadingCover=!1,a.summary=o.summary||"",a.tagsText=Array.isArray(o.tags)?o.tags.join(", "):"",a.codeInput="",a.pendingBundle=null,a.existingFile=o.file||"",a.existingAppKey=o.appKey||vt(o.file),a.pendingFileName=o.fileName||(o.file?String(o.file).split("/").pop():"")||"",a.pendingFileSize=o.fileSize||"",a.statusText="",e.render(),setTimeout(()=>{const g=document.querySelector(".pubhtml-form-card");g&&typeof g.scrollIntoView=="function"&&g.scrollIntoView({behavior:"smooth",block:"start"}),document.getElementById("pubhtml-title")?.focus()},20)}}),t.querySelectorAll("[data-pubhtml-delete]").forEach(s=>{s.onclick=()=>{const c=s.getAttribute("data-pubhtml-delete")||"",d=l.find(m=>String(m?.id||"")===c)?.title||c,g=async()=>{const m=await e.apiFetch("/api/public-html/delete",{method:"POST",body:{id:c}});if(!m||!m.ok){e.showToast(m?.error||"Kh\xF4ng th\u1EC3 x\xF3a m\u1EE5c HTML n\xE0y.","error");return}e.appState.data||(e.appState.data={}),Array.isArray(m.categories)&&(e.appState.data.publicHtmlCategories=m.categories),e.appState.data.publicHtmlItems=Array.isArray(m.items)?m.items:_(e).filter(S=>String(S?.id||"")!==c),a.editingId===c&&at(a,e),e.showToast("\u0110\xE3 x\xF3a m\u1EE5c HTML kh\u1ECFi Trang ch\u1EE7.","success"),e.render()};typeof e.openConfirmModal=="function"?e.openConfirmModal({title:"X\xE1c nh\u1EADn x\xF3a kh\u1ECFi Trang ch\u1EE7",message:`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a "${d}" kh\u1ECFi G\xF3c h\u1ECDc m\u1EDF tr\xEAn Trang ch\u1EE7 kh\xF4ng?`,confirmLabel:"X\xF3a v\u0129nh vi\u1EC5n",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:g}):typeof e.confirmAction=="function"?Promise.resolve(e.confirmAction(`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a "${d}" kh\u1ECFi Trang ch\u1EE7?`)).then(m=>{m&&g()}):F.confirm(`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a "${d}" kh\u1ECFi Trang ch\u1EE7?`)&&g()}})}function Ot(e){const t=pt(e);Mt(e);const a=()=>{const n=document.getElementById("pubhtml-title"),i=document.getElementById("pubhtml-category"),u=document.getElementById("pubhtml-tone"),p=document.getElementById("pubhtml-tags"),v=document.getElementById("pubhtml-summary"),f=document.getElementById("pubhtml-code-input"),I=document.getElementById("pubhtml-entry-select"),H=document.getElementById("pubhtml-new-cat-input"),O=document.getElementById("pubhtml-edit-cat-input"),N=document.getElementById("pubhtml-quick-cat-input");if(n&&(t.title=n.value),i){const C=$(i.value);C&&(t.category=C)}u&&["crimson","cobalt","emerald"].includes(u.value)&&(t.tone=u.value),p&&(t.tagsText=p.value),v&&(t.summary=v.value),f&&(t.codeInput=f.value),I&&t.pendingBundle&&!t.pendingBundle.error&&(t.pendingBundle.entryFile=I.value),H&&(t.newCatInput=H.value),O&&(t.editingCatLabel=O.value),N&&(t.quickCatLabel=N.value)},l=async n=>{const i=await e.apiFetch("/api/public-html/categories/save",{method:"POST",body:n});if(!i||!i.ok)throw new Error(i?.error||"Kh\xF4ng th\u1EC3 l\u01B0u ph\xE2n lo\u1EA1i.");if(Ct(e,i),i.category&&i.category.id&&(!Array.isArray(e.appState.data.publicHtmlCategories)||!e.appState.data.publicHtmlCategories.some(u=>u.id===i.category.id))){const u=L(e).filter(p=>p.id!==i.category.id);e.appState.data.publicHtmlCategories=[...u,i.category]}return i},s=async n=>{if(!n)return;a();const i=typeof e.getFileExtLower=="function"?e.getFileExtLower(n.name):(n.name.match(/\.[^.]+$/)?.[0]||"").toLowerCase();if(![".html",".htm",".zip"].includes(i)){const u="Ch\u1EC9 h\u1ED7 tr\u1EE3 file .html, .htm ho\u1EB7c g\xF3i .zip ch\u1EE9a file HTML.";t.pendingBundle={error:u,fileName:n.name},t.pendingFileName=n.name,t.pendingFileSize="",e.showToast(u,"error"),e.render();return}t.statusText="\u0110ang ki\u1EC3m tra g\xF3i HTML...",e.render();try{const u=await e.prepareHtmlAppBundle(n);t.pendingBundle=u,t.pendingFileName=n.name,t.pendingFileSize=V(e,u.totalBytes||n.size),t.uploadMode="file",t.step=2,t.statusText="",String(t.title||"").trim()||(t.title=wt(e,n.name)),e.render()}catch(u){const p=u?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ECDc file HTML/ZIP.";t.pendingBundle={error:p,fileName:n.name},t.pendingFileName=n.name,t.pendingFileSize="",t.statusText="",e.showToast(p,"error"),e.render()}},c=document.getElementById("pubhtml-choose-code");c&&(c.onclick=()=>{a(),t.uploadMode="code",t.step="code",t.pendingBundle=null,t.statusText="",e.render(),setTimeout(()=>document.getElementById("pubhtml-code-input")?.focus(),0)});const o=document.getElementById("pubhtml-back-step1");o&&(o.onclick=()=>{a(),t.editingId?(t.uploadMode="file",t.step=2):t.step=1,e.render()});const d=document.getElementById("pubhtml-code-continue");d&&(d.onclick=()=>{if(a(),!String(t.codeInput||"").trim()){if(t.editingId&&t.existingFile){t.uploadMode="file",t.step=2,e.render();return}e.showToast("Vui l\xF2ng d\xE1n m\xE3 HTML tr\u01B0\u1EDBc khi ti\u1EBFp t\u1EE5c.","warning"),document.getElementById("pubhtml-code-input")?.focus();return}t.uploadMode="code",t.step=2,e.render(),setTimeout(()=>document.getElementById("pubhtml-title")?.focus(),0)});const g=document.getElementById("pubhtml-edit-code");g&&(g.onclick=()=>{a(),t.uploadMode="code",t.step="code",e.render(),setTimeout(()=>document.getElementById("pubhtml-code-input")?.focus(),0)});const m=document.getElementById("pubhtml-reset-step1");m&&(m.onclick=()=>{at(t,e),e.render()});const S=document.getElementById("pubhtml-file-input");S&&(S.onchange=()=>{const n=S.files?.[0]||null;n&&s(n)});const y=document.getElementById("pubhtml-dropzone");y&&(y.addEventListener("dragenter",n=>{n.preventDefault(),y.classList.add("is-dragover")}),y.addEventListener("dragover",n=>{n.preventDefault(),y.classList.add("is-dragover")}),y.addEventListener("dragleave",n=>{y.contains(n.relatedTarget)||y.classList.remove("is-dragover")}),y.addEventListener("drop",n=>{n.preventDefault(),y.classList.remove("is-dragover");const i=n.dataTransfer?.files?.[0]||null;i&&s(i)}));const k=document.getElementById("pubhtml-title");k&&(k.oninput=()=>t.title=k.value);const E=document.getElementById("pubhtml-category");E&&(E.onchange=()=>{const n=t.category,i=$(E.value);i&&(t.category=i)});const P=document.getElementById("pubhtml-quick-add-cat");P&&(P.onclick=()=>{a(),t.quickCatOpen=!t.quickCatOpen,t.quickCatOpen&&(t.quickCatLabel=""),e.render(),t.quickCatOpen&&setTimeout(()=>document.getElementById("pubhtml-quick-cat-input")?.focus(),0)});const T=document.getElementById("pubhtml-quick-cat-input");T&&(T.oninput=()=>{t.quickCatLabel=T.value},T.onkeydown=n=>{n.key==="Enter"?(n.preventDefault(),document.getElementById("pubhtml-quick-cat-save")?.click()):n.key==="Escape"&&(n.preventDefault(),document.getElementById("pubhtml-quick-cat-cancel")?.click())});const M=document.getElementById("pubhtml-quick-cat-save");M&&(M.onclick=async()=>{if(t.quickCatSaving)return;a();const n=String(t.quickCatLabel||"").trim();if(!n){e.showToast("Vui l\xF2ng nh\u1EADp t\xEAn ph\xE2n lo\u1EA1i m\u1EDBi.","warning"),document.getElementById("pubhtml-quick-cat-input")?.focus();return}if(n.length>60){e.showToast("T\xEAn ph\xE2n lo\u1EA1i t\u1ED1i \u0111a 60 k\xFD t\u1EF1.","warning"),document.getElementById("pubhtml-quick-cat-input")?.focus();return}t.quickCatSaving=!0,e.render();try{const i=await l({label:n}),u=$(i.category?.id);u&&(t.category=u),t.quickCatOpen=!1,t.quickCatLabel="",t.quickCatSaving=!1,e.showToast(`\u0110\xE3 t\u1EA1o ph\xE2n lo\u1EA1i "${i.category?.label||n}".`,"success"),e.render()}catch(i){t.quickCatSaving=!1,e.showToast(i?.message||"Kh\xF4ng th\u1EC3 t\u1EA1o ph\xE2n lo\u1EA1i m\u1EDBi.","error"),e.render()}});const z=document.getElementById("pubhtml-quick-cat-cancel");z&&(z.onclick=()=>{a(),t.quickCatOpen=!1,t.quickCatLabel="",e.render()});const D=document.getElementById("pubhtml-tone");D&&(D.onchange=()=>{["crimson","cobalt","emerald"].includes(D.value)&&(t.tone=D.value)});const J=document.getElementById("pubhtml-tags");J&&(J.oninput=()=>t.tagsText=J.value);const b=document.getElementById("pubhtml-summary");b&&(b.oninput=()=>t.summary=b.value);const Y=document.getElementById("pubhtml-code-input");Y&&(Y.oninput=()=>t.codeInput=Y.value);const U=document.getElementById("pubhtml-entry-select");U&&(U.onchange=()=>{t.pendingBundle&&!t.pendingBundle.error&&(t.pendingBundle.entryFile=U.value)}),document.querySelectorAll("[data-pubhtml-cover]").forEach(n=>{n.onclick=()=>{const i=q(n.getAttribute("data-pubhtml-cover")||"");i&&(a(),t.cover=i,e.render())}});const x=document.getElementById("pubhtml-cover-upload-btn"),j=document.getElementById("pubhtml-cover-file-input");x&&j&&(x.onclick=()=>{t.uploadingCover||t.saving||(j.value="",j.click())},j.onchange=async()=>{const n=j.files&&j.files[0];if(!n)return;const i=String(n.type||"").toLowerCase(),u=String(n.name||"").toLowerCase();if(!/^image\/(png|jpeg|webp|gif)$/.test(i)&&!/\.(png|jpe?g|webp|gif)$/.test(u)){e.showToast("Vui l\xF2ng ch\u1ECDn file \u1EA3nh PNG, JPG, WebP ho\u1EB7c GIF.","warning");return}if(n.size>10*1024*1024){e.showToast("\u1EA2nh b\xECa t\u1ED1i \u0111a 10 MB.","warning");return}a(),t.uploadingCover=!0,e.render();try{const{dataUrl:p,filename:v}=await It(n),f=await e.apiFetch("/api/upload",{method:"POST",body:{filename:v,dataUrl:p}}),I=q(f?.url);if(!f||!f.ok||!I)throw new Error(f?.error||"Kh\xF4ng th\u1EC3 t\u1EA3i \u1EA3nh b\xECa l\xEAn.");t.customCoverUrl=X(I)?I:"",t.cover=I,t.uploadingCover=!1,e.showToast("\u0110\xE3 t\u1EA3i \u1EA3nh b\xECa ri\xEAng th\xE0nh c\xF4ng!","success"),e.render()}catch(p){t.uploadingCover=!1,e.showToast(p?.message||"Kh\xF4ng th\u1EC3 t\u1EA3i \u1EA3nh b\xECa l\xEAn.","error"),e.render()}});const tt=document.getElementById("pubhtml-cancel-edit");tt&&(tt.onclick=()=>{at(t,e),e.render()});const G=document.getElementById("pubhtml-submit-btn");G&&(G.onclick=async()=>{if(t.saving)return;a();const n=String(t.title||"").trim();if(!n){e.showToast("Vui l\xF2ng nh\u1EADp ti\xEAu \u0111\u1EC1 hi\u1EC3n th\u1ECB tr\xEAn Trang ch\u1EE7.","warning"),document.getElementById("pubhtml-title")?.focus();return}if(n.length>160){e.showToast("Ti\xEAu \u0111\u1EC1 t\u1ED1i \u0111a 160 k\xFD t\u1EF1.","warning"),document.getElementById("pubhtml-title")?.focus();return}const i=v=>{t.statusText=v;const f=document.getElementById("pubhtml-status-text");f?f.textContent=v:e.render()};t.saving=!0,G.disabled=!0;const u=G.querySelector("span");u&&(u.textContent="\u0110ang l\u01B0u...");let p="";try{let v="",f="",I="",H="";const O=(B,Z,W,Dt)=>{i(`\u0110ang t\u1EA3i g\xF3i HTML (${W}/${Dt} t\u1EC7p \xB7 \u0111\u1EE3t ${B}/${Z})...`)};if(t.uploadMode==="file"&&t.pendingBundle&&!t.pendingBundle.error){i("\u0110ang t\u1EA3i file HTML l\xEAn m\xE1y ch\u1EE7...");const B=await e.uploadHtmlAppBundle(t.pendingBundle,O);v=B.url,f=B.appKey,p=B.appKey,I=t.pendingFileName||t.pendingBundle.fileName||`${yt(n)}.html`,H=t.pendingFileSize||V(e,B.totalBytes||t.pendingBundle.totalBytes)}else if(t.uploadMode==="code"&&String(t.codeInput||"").trim()){i("\u0110ang \u0111\xF3ng g\xF3i v\xE0 t\u1EA3i m\xE3 HTML l\xEAn m\xE1y ch\u1EE7...");const B=`${yt(n)}.html`,Z=new File([t.codeInput],B,{type:"text/html"}),W=await e.prepareAndUploadHtmlFile(Z,O);v=W.url,f=W.appKey,p=W.appKey,I=B,H=W.fileSize||V(e,Z.size)}else if(t.editingId&&t.existingFile)v=t.existingFile,f=t.existingAppKey||vt(t.existingFile),I=t.pendingFileName||String(t.existingFile).split("/").pop()||"index.html",H=t.pendingFileSize||"";else{const B=t.uploadMode==="code"?"Vui l\xF2ng d\xE1n m\xE3 HTML tr\u01B0\u1EDBc khi \u0111\u0103ng.":t.pendingBundle?.error||"Vui l\xF2ng ch\u1ECDn file .html, .htm ho\u1EB7c .zip tr\u01B0\u1EDBc khi \u0111\u0103ng.";e.showToast(B,"warning"),t.saving=!1,t.statusText="",e.render();return}if(!v||!v.startsWith("/html-apps/")&&!v.startsWith("/html-docs/"))throw new Error("\u0110\u01B0\u1EDDng d\u1EABn file HTML sau khi t\u1EA3i l\xEAn kh\xF4ng h\u1EE3p l\u1EC7.");i("\u0110ang l\u01B0u v\xE0o Th\u01B0 vi\u1EC7n Trang ch\u1EE7...");const N=$(t.category)||Q(L(e)),C={title:n,category:N,categoryLabel:ft(e,N),tone:["crimson","cobalt","emerald"].includes(t.tone)?t.tone:"crimson",cover:q(t.cover)||et,summary:String(t.summary||"").trim().slice(0,320),tags:Lt(t.tagsText),file:v,appKey:f,fileName:I,fileSize:H};t.editingId&&(C.id=t.editingId);const w=await e.apiFetch("/api/public-html/save",{method:"POST",body:C});if(!w||!w.ok)throw p&&typeof e.deleteHtmlAppBundle=="function"&&e.deleteHtmlAppBundle({appKey:p}).catch(()=>{}),new Error(w?.error||"Kh\xF4ng th\u1EC3 l\u01B0u m\u1EE5c HTML v\xE0o th\u01B0 vi\u1EC7n Trang ch\u1EE7.");const Nt=!!t.editingId;if(e.appState.data||(e.appState.data={}),Array.isArray(w.categories)&&(e.appState.data.publicHtmlCategories=w.categories),Array.isArray(w.items))e.appState.data.publicHtmlItems=w.items;else if(w.item){const B=_(e).filter(Z=>String(Z?.id||"")!==String(w.item.id||""));e.appState.data.publicHtmlItems=[w.item,...B]}at(t,e),e.showToast(Nt?"\u0110\xE3 c\u1EADp nh\u1EADt m\u1EE5c HTML tr\xEAn Trang ch\u1EE7!":"\u0110\xE3 \u0111\u0103ng m\u1EE5c HTML l\xEAn Trang ch\u1EE7!","success"),e.render()}catch(v){p&&typeof e.deleteHtmlAppBundle=="function"&&e.deleteHtmlAppBundle({appKey:p}).catch(()=>{}),t.saving=!1,t.statusText="",e.showToast(v?.message||"C\xF3 l\u1ED7i x\u1EA3y ra khi l\u01B0u m\u1EE5c HTML.","error"),e.render()}});const h=document.getElementById("pubhtml-new-cat-input");h&&(h.oninput=()=>{t.newCatInput=h.value},h.onkeydown=n=>{n.key==="Enter"&&(n.preventDefault(),document.getElementById("pubhtml-add-cat-btn")?.click())});const K=document.getElementById("pubhtml-add-cat-btn");K&&(K.onclick=async()=>{if(t.catSaving)return;a();const n=String(t.newCatInput||"").trim();if(!n){e.showToast("Vui l\xF2ng nh\u1EADp t\xEAn ph\xE2n lo\u1EA1i m\u1EDBi.","warning"),document.getElementById("pubhtml-new-cat-input")?.focus();return}if(n.length>60){e.showToast("T\xEAn ph\xE2n lo\u1EA1i t\u1ED1i \u0111a 60 k\xFD t\u1EF1.","warning"),document.getElementById("pubhtml-new-cat-input")?.focus();return}t.catSaving=!0,e.render();try{const i=await l({label:n});t.newCatInput="",t.catSaving=!1,e.showToast(`\u0110\xE3 th\xEAm ph\xE2n lo\u1EA1i "${i.category?.label||n}".`,"success"),e.render()}catch(i){t.catSaving=!1,e.showToast(i?.message||"Kh\xF4ng th\u1EC3 th\xEAm ph\xE2n lo\u1EA1i m\u1EDBi.","error"),e.render()}}),document.querySelectorAll("[data-pubhtml-edit-cat]").forEach(n=>{n.onclick=()=>{if(t.catSaving)return;const i=$(n.getAttribute("data-pubhtml-edit-cat")),u=L(e).find(p=>p.id===i);u&&(a(),t.editingCatId=u.id,t.editingCatLabel=u.label,e.render(),setTimeout(()=>{const p=document.getElementById("pubhtml-edit-cat-input");p&&(p.focus(),typeof p.select=="function"&&p.select())},0))}});const R=document.getElementById("pubhtml-edit-cat-input");R&&(R.oninput=()=>{t.editingCatLabel=R.value},R.onkeydown=n=>{if(n.key==="Enter"){n.preventDefault();const i=R.getAttribute("data-pubhtml-edit-input")||t.editingCatId;document.querySelector(`[data-pubhtml-save-cat="${i}"]`)?.click()}else if(n.key==="Escape"){n.preventDefault();const i=R.getAttribute("data-pubhtml-edit-input")||t.editingCatId;document.querySelector(`[data-pubhtml-cancel-cat="${i}"]`)?.click()}}),document.querySelectorAll("[data-pubhtml-save-cat]").forEach(n=>{n.onclick=async()=>{if(t.catSaving)return;const i=$(n.getAttribute("data-pubhtml-save-cat"));if(!i)return;a();const u=String(t.editingCatLabel||"").trim();if(!u){e.showToast("T\xEAn ph\xE2n lo\u1EA1i kh\xF4ng \u0111\u01B0\u1EE3c \u0111\u1EC3 tr\u1ED1ng.","warning"),document.getElementById("pubhtml-edit-cat-input")?.focus();return}if(u.length>60){e.showToast("T\xEAn ph\xE2n lo\u1EA1i t\u1ED1i \u0111a 60 k\xFD t\u1EF1.","warning"),document.getElementById("pubhtml-edit-cat-input")?.focus();return}t.catSaving=!0,e.render();try{const p=await l({id:i,label:u});t.editingCatId="",t.editingCatLabel="",t.catSaving=!1,e.showToast(`\u0110\xE3 \u0111\u1ED5i t\xEAn th\xE0nh "${p.category?.label||u}".`,"success"),e.render()}catch(p){t.catSaving=!1,e.showToast(p?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ED5i t\xEAn ph\xE2n lo\u1EA1i.","error"),e.render()}}}),document.querySelectorAll("[data-pubhtml-cancel-cat]").forEach(n=>{n.onclick=()=>{a(),t.editingCatId="",t.editingCatLabel="",e.render()}}),document.querySelectorAll("[data-pubhtml-del-cat]").forEach(n=>{n.onclick=()=>{if(t.catSaving)return;const i=$(n.getAttribute("data-pubhtml-del-cat")),u=L(e);if(u.length<=1){e.showToast("C\u1EA7n gi\u1EEF l\u1EA1i \xEDt nh\u1EA5t 1 m\u1EE5c ph\xE2n lo\u1EA1i.","warning");return}const p=u.find(C=>C.id===i);if(!p)return;const f=u.filter(C=>C.id!==i)[0],H=_(e).filter(C=>$(C?.category)===i).length,O=H>0&&f?`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a ph\xE2n lo\u1EA1i "${p.label}"? ${H} m\u1EE5c hi\u1EC7n t\u1EA1i s\u1EBD t\u1EF1 \u0111\u1ED9ng chuy\u1EC3n sang "${f.label}".`:`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a ph\xE2n lo\u1EA1i "${p.label}" kh\xF4ng?`,N=async()=>{a(),t.catSaving=!0,e.render();try{const C=await e.apiFetch("/api/public-html/categories/delete",{method:"POST",body:{id:i}});if(!C||!C.ok)throw new Error(C?.error||"Kh\xF4ng th\u1EC3 x\xF3a ph\xE2n lo\u1EA1i n\xE0y.");Ct(e,C);const w=L(e);t.category===i&&(t.category=Q(w)),t.filterCat===i&&(t.filterCat="all"),t.editingCatId===i&&(t.editingCatId="",t.editingCatLabel=""),t.catSaving=!1,e.showToast(`\u0110\xE3 x\xF3a ph\xE2n lo\u1EA1i "${p.label}".`,"success"),e.render()}catch(C){t.catSaving=!1,e.showToast(C?.message||"Kh\xF4ng th\u1EC3 x\xF3a ph\xE2n lo\u1EA1i n\xE0y.","error"),e.render()}};typeof e.openConfirmModal=="function"?e.openConfirmModal({title:"X\xE1c nh\u1EADn x\xF3a ph\xE2n lo\u1EA1i",message:O,confirmLabel:"X\xF3a ph\xE2n lo\u1EA1i",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:N}):typeof e.confirmAction=="function"?Promise.resolve(e.confirmAction(O)).then(C=>{C&&N()}):F.confirm(O)&&N()}});const dt=document.getElementById("pubhtml-search");dt&&(dt.oninput=()=>{t.searchQuery=dt.value;const n=document.getElementById("pubhtml-item-list");n&&(n.innerHTML=kt(e,_(e),t),$t(e,n))});const St=document.getElementById("pubhtml-toggle-cat-mgr");St&&(St.onclick=()=>{a(),t.catMgrExpanded=!t.catMgrExpanded,e.render()});const it=document.getElementById("pubhtml-cat-mgr-search");it&&(it.oninput=()=>{t.catMgrSearch=it.value;const n=A(it.value);document.querySelectorAll(".pubhtml-cat-chips .pubhtml-cat-chip").forEach(i=>{if(i.classList.contains("is-editing")){i.hidden=!1;return}const u=i.getAttribute("data-cat-chip-label")||i.textContent||"";i.hidden=!!(n&&!A(u).includes(n))})});const lt=document.getElementById("pubhtml-filter-picker-toggle");lt&&(lt.onclick=n=>{n.stopPropagation(),t.filterPickerOpen=!t.filterPickerOpen;const i=lt.closest(".pubhtml-cat-picker");if(i&&(i.classList.toggle("is-open",t.filterPickerOpen),lt.setAttribute("aria-expanded",t.filterPickerOpen?"true":"false"),t.filterPickerOpen)){const u=document.getElementById("pubhtml-filter-picker-search");u&&setTimeout(()=>u.focus(),20)}});const st=document.getElementById("pubhtml-filter-picker-search");st&&(st.oninput=()=>{t.filterPickerSearch=st.value;const n=A(st.value);let i=0;document.querySelectorAll(".pubhtml-cat-grid .pubhtml-cat-opt").forEach(p=>{const v=p.getAttribute("data-pubhtml-opt-label")||p.textContent||"",f=!n||A(v).includes(n);p.hidden=!f,f&&(i+=1)});const u=document.getElementById("pubhtml-filter-picker-empty");u&&(u.hidden=i>0)}),document.querySelectorAll("[data-pubhtml-filter]").forEach(n=>{n.onclick=()=>{const i=n.getAttribute("data-pubhtml-filter")||"";if(new Set(["all",...L(e).map(p=>p.id)]).has(i)){if(t.filterPickerOpen=!1,t.filterCat===i){const p=document.querySelector(".pubhtml-cat-picker");p&&p.classList.remove("is-open");return}a(),t.filterCat=i,e.render()}}});const Tt=n=>{const i=document.querySelector(".pubhtml-cat-picker.is-open");if(i&&(!n.target||!n.target.closest(".pubhtml-cat-picker"))){t.filterPickerOpen=!1,i.classList.remove("is-open");const u=document.getElementById("pubhtml-filter-picker-toggle");u&&u.setAttribute("aria-expanded","false")}};document.removeEventListener("click",F.__msMaiPubHtmlOutsidePicker),F.__msMaiPubHtmlOutsidePicker=Tt,document.addEventListener("click",Tt),$t(e,document.getElementById("pubhtml-item-list"))}F.MS_MAI_PUBLIC_HTML_STUDIO={createInitialState:ut,render:zt,bindEvents:Ot,normalizeCoverUrl:q}})(window);
