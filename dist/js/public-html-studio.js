(function(N){"use strict";const ne="/assets/cover-speak-english.webp",Ce=[{path:"/assets/cover-speak-english.webp",label:"Giao ti\u1EBFp English"},{path:"/assets/cover-french.webp",label:"Ti\u1EBFng Ph\xE1p"},{path:"/assets/cover-cambridge-cefr.webp",label:"Cambridge A1\u2013C2"},{path:"/assets/cover-deutsch.webp",label:"Ti\u1EBFng \u0110\u1EE9c"},{path:"/assets/cover-ielts.webp",label:"Luy\u1EC7n thi IELTS"},{path:"/assets/cover-toeic.webp",label:"Luy\u1EC7n thi TOEIC"},{path:"/assets/cover-global-success.webp",label:"Global Success"},{path:"/assets/cover-students-class.webp",label:"L\u1EDBp h\u1ECDc sinh \u0111\u1ED9ng"},{path:"/assets/card-html-game.svg",label:"Game t\u01B0\u01A1ng t\xE1c"},{path:"/assets/card-vocab-flashcard.svg",label:"T\u1EEB v\u1EF1ng"},{path:"/assets/card-grammar-notebook.svg",label:"Ng\u1EEF ph\xE1p"},{path:"/assets/card-listening-audio.svg",label:"Luy\u1EC7n nghe"},{path:"/assets/card-exam-reading.svg",label:"Luy\u1EC7n \u0111\u1EC1"},{path:"/assets/card-sky-emerald-pattern.svg",label:"Xanh ng\u1ECDc"},{path:"/assets/card-gold-orange-pattern.svg",label:"V\xE0ng cam"},{path:"/assets/card-pink-plum-pattern.svg",label:"H\u1ED3ng m\u1EADn"}],ke=new Set(Ce.map(t=>t.path)),$e=/^\/uploads\/[a-zA-Z0-9._-]+\.(?:png|jpe?g|webp|gif)$/i,ce=new Map;function de(t){const e=q(t);return e&&ce.has(e)?ce.get(e):e||""}function q(t){let e=String(t||"").trim();if(!e||e.includes("\\")||e.includes("..")||/[\x00-\x1f]/.test(e))return"";const n=N&&N.location&&typeof N.location.origin=="string"?N.location.origin:"";if(n&&n!=="null"&&e.startsWith(n+"/")&&(e=e.slice(n.length)),/^\/\//.test(e)||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(e))return"";const a=e.split(/[?#]/)[0].trim();if(!a)return"";const r="/"+a.replace(/^\/+/,"");return ke.has(r)||$e.test(r)?r:""}function Ye(t){return!!q(t)}function Y(t){const e=q(t);return!!(e&&!ke.has(e)&&$e.test(e))}function Oe(t){return new Promise((e,n)=>{const a=(o,s,p)=>{const d=Math.min(1,800/(s||800),500/(p||500)),k=Math.max(1,Math.round((s||800)*d)),S=Math.max(1,Math.round((p||500)*d)),M=document.createElement("canvas");M.width=k,M.height=S;const D=M.getContext("2d");if(!D)return null;D.drawImage(o,0,0,k,S);const A=M.toDataURL("image/webp",.82);return A.startsWith("data:image/webp")?{dataUrl:A,filename:"cover.webp"}:{dataUrl:M.toDataURL("image/jpeg",.85),filename:"cover.jpg"}},r=()=>{const o=new FileReader;o.onerror=()=>n(new Error("Kh\xF4ng th\u1EC3 \u0111\u1ECDc file \u1EA3nh \u0111\xE3 ch\u1ECDn.")),o.onload=()=>{const s=String(o.result||""),p=new Image;p.onerror=()=>n(new Error("File \u1EA3nh kh\xF4ng h\u1EE3p l\u1EC7 ho\u1EB7c b\u1ECB h\u1ECFng.")),p.onload=()=>{try{const C=a(p,p.naturalWidth,p.naturalHeight);e(C||{dataUrl:s,filename:t.name||"cover.png"})}catch{e({dataUrl:s,filename:t.name||"cover.png"})}},p.src=s},o.readAsDataURL(t)};typeof createImageBitmap=="function"?createImageBitmap(t).then(o=>{try{const s=a(o,o.width,o.height);if(typeof o.close=="function"&&o.close(),s){e(s);return}r()}catch{try{typeof o.close=="function"&&o.close()}catch{}r()}}).catch(r):r()})}const ue=[{id:"game",label:"Game vui"},{id:"doc",label:"T\xE0i li\u1EC7u"}];function pe(t){const e=String(t||"").trim().slice(0,60);return/^game\s+vui\s+html5?$/i.test(e)?"Game vui":/^tài\s+liệu\s+html5?$/i.test(e)?"T\xE0i li\u1EC7u":e}function ze(t){const e=String(t||"").trim().slice(0,40);return/^html5?\s+tương\s+tác$/i.test(e)?"T\u01B0\u01A1ng t\xE1c":e}const Ue=/^[a-z0-9][a-z0-9_-]{0,47}$/;let me=null,we=0;function B(t){const e=String(t||"").trim().toLowerCase().replace(/[^a-z0-9_-]/g,"");return!e||e==="all"||e==="soon"||!Ue.test(e)?"":e}function ae(t){return t==="game"?"Game vui":t==="doc"?"T\xE0i li\u1EC7u":t||"T\xE0i li\u1EC7u"}function j(t){const e=t?.appState?.data?.publicHtmlCategories,n=Array.isArray(e)&&e.length>0?e:ue,a=[],r=new Set;return n.forEach(s=>{if(!s||typeof s!="object")return;const p=B(s.id);if(!p||r.has(p))return;r.add(p);const C=pe(s.label)||ae(p);a.push({id:p,label:C})}),a.length===0&&ue.forEach(s=>{r.add(s.id),a.push({...s})}),X(t).forEach(s=>{if(!s||typeof s!="object")return;const p=B(s.category);if(!p||r.has(p))return;r.add(p);const C=pe(s.categoryLabel)||ae(p);a.push({id:p,label:C})}),a.sort((s,p)=>String(s.label||"").localeCompare(String(p.label||""),"vi",{sensitivity:"base",numeric:!0})),a}function Te(t,e,n){const a=B(e),o=j(t).find(p=>p.id===a);if(o&&o.label)return o.label;const s=String(n||"").trim().slice(0,60);return s||ae(a||"doc")}function ee(t){if(!Array.isArray(t)||t.length===0)return"game";const e=t.find(n=>n.id==="game");return e?e.id:t[0].id}const he=[{id:"tai-lieu-hoc-tap",label:"T\xE0i li\u1EC7u h\u1ECDc t\u1EADp",count:0},{id:"de-on-tap",label:"\u0110\u1EC1 \xF4n t\u1EADp",count:0},{id:"ngu-phap-tu-vung",label:"Ng\u1EEF ph\xE1p & T\u1EEB v\u1EF1ng",count:0}],Se=new Set([".pdf",".doc",".docx",".ppt",".pptx",".xls",".xlsx",".png",".jpg",".jpeg",".webp",".gif"]);let ge=0;function Ie(){return{loading:!1,loadedOnce:!1,error:"",categories:he.map(t=>({...t})),items:[],reactions:{},editingId:"",title:"",category:"tai-lieu-hoc-tap",summary:"",fileUrl:"",fileName:"",fileSize:"",fileType:"",uploadingFile:!1,saving:!1,newCatLabel:"",renamingCatId:"",renamingCatLabel:"",savingCat:!1,filterCat:"all",searchQuery:""}}function be(){return{activeSection:"html",docs:Ie(),step:1,uploadMode:"file",editingId:"",title:"",category:"game",tone:"crimson",cover:ne,customCoverUrl:"",customCoverPreview:"",uploadingCover:!1,summary:"",tagsText:"T\u01B0\u01A1ng t\xE1c, Mi\u1EC5n ph\xED",codeInput:"",pendingBundle:null,pendingFileName:"",pendingFileSize:"",existingFile:"",existingAppKey:"",saving:!1,statusText:"",searchQuery:"",filterCat:"all",newCatInput:"",editingCatId:"",editingCatLabel:"",catSaving:!1,catMgrExpanded:!1,catMgrSearch:"",filterPickerOpen:!1,filterPickerSearch:"",quickCatOpen:!1,quickCatLabel:"",quickCatSaving:!1}}function te(t){(!t.appState.publicHtmlStudio||typeof t.appState.publicHtmlStudio!="object")&&(t.appState.publicHtmlStudio=be());const e=t.appState.publicHtmlStudio;e.uploadMode="file",e.step!==1&&e.step!==2&&(e.step=1),e.editingId?e.step=2:e.step===2&&(e.pendingBundle&&!e.pendingBundle.error||(e.step=1));const n=j(t),a=new Set(n.map(s=>s.id)),r=B(e.category);!r||!a.has(r)?e.category=ee(n):e.category=r,["crimson","cobalt","emerald"].includes(e.tone)||(e.tone="crimson"),e.activeSection!=="html"&&e.activeSection!=="docs"&&(e.activeSection="html"),!e.docs||typeof e.docs!="object"?e.docs=Ie():((!Array.isArray(e.docs.categories)||e.docs.categories.length===0)&&(e.docs.categories=he.map(s=>({...s}))),Array.isArray(e.docs.items)||(e.docs.items=[]),(!e.docs.reactions||typeof e.docs.reactions!="object")&&(e.docs.reactions={}),!e.docs.category&&e.docs.categories[0]&&(e.docs.category=e.docs.categories[0].id)),e.customCoverUrl=Y(e.customCoverUrl)?q(e.customCoverUrl):"",e.cover=q(e.cover)||ne,!e.customCoverUrl&&Y(e.cover)&&(e.customCoverUrl=e.cover),typeof e.customCoverPreview!="string"&&(e.customCoverPreview=""),e.uploadingCover=!!e.uploadingCover,e.catMgrExpanded=!!e.catMgrExpanded,typeof e.catMgrSearch!="string"&&(e.catMgrSearch=""),e.filterPickerOpen=!!e.filterPickerOpen,typeof e.filterPickerSearch!="string"&&(e.filterPickerSearch="");const o=e.filterCat==="all"?"all":B(e.filterCat);return o!=="all"&&!a.has(o)?e.filterCat="all":e.filterCat=o||"all",typeof e.newCatInput!="string"&&(e.newCatInput=""),typeof e.editingCatId!="string"&&(e.editingCatId=""),typeof e.editingCatLabel!="string"&&(e.editingCatLabel=""),typeof e.quickCatLabel!="string"&&(e.quickCatLabel=""),e.quickCatOpen=!!e.quickCatOpen,e.catSaving=!!e.catSaving,e.quickCatSaving=!!e.quickCatSaving,e}function ie(t,e){const n=t.searchQuery||"",a=t.filterCat||"all",r=t.newCatInput||"",o=t.editingCatId||"",s=t.editingCatLabel||"",p=ee(j(e));Object.assign(t,be(),{category:p,searchQuery:n,filterCat:a,newCatInput:r,editingCatId:o,editingCatLabel:s})}function l(t,e){return t&&typeof t.escapeHtml=="function"?t.escapeHtml(e):String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function K(t){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase().trim()}function Ee(t){return K(t).replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60)||"index"}function Be(t){const e=String(t||"").trim().match(/^\/html-apps\/([a-zA-Z0-9_-]{4,100})(?:\/|$)/);return e?e[1]:""}function W(t,e){if(t&&typeof t.formatAppBundleSize=="function")return t.formatAppBundleSize(e);const n=Number(e||0);return n>=1024*1024?`${(n/(1024*1024)).toFixed(2).replace(/\.?0+$/,"")} MB`:`${Math.max(1,Math.round(n/1024))} KB`}function Ae(t,e){return t&&typeof t.suggestTitleFromFilename=="function"?t.suggestTitleFromFilename(e):String(e||"").replace(/\.[^.]+$/,"").replace(/[-_]+/g," ").replace(/\s+/g," ").trim()}function Ne(t){return String(t||"").split(",").map(e=>e.trim()).filter(Boolean).slice(0,5).map(e=>e.slice(0,40))}function X(t){const e=t?.appState?.data?.publicHtmlItems;return Array.isArray(e)?e:[]}function je(t){const e=new Map;return t.forEach(n=>{if(!n||typeof n!="object")return;const a=B(n.category)||"doc";e.set(a,(e.get(a)||0)+1)}),e}function Le(t,e){t.appState.data||(t.appState.data={}),Array.isArray(e?.categories)&&(t.appState.data.publicHtmlCategories=e.categories),Array.isArray(e?.items)&&(t.appState.data.publicHtmlItems=e.items)}function Ke(t){if(!t||typeof t.apiFetch!="function")return;const e=t?.appState?.data?.publicHtmlCategories;Array.isArray(e)&&e.length>0||me||Date.now()-we<3e3||(me=Promise.resolve().then(()=>t.apiFetch("/api/public/html-library")).then(n=>{if(!n||!n.ok)return;t.appState.data||(t.appState.data={});let a=!1;Array.isArray(n.categories)&&n.categories.length>0&&(t.appState.data.publicHtmlCategories=n.categories,a=!0),Array.isArray(n.items)&&(!Array.isArray(t.appState.data.publicHtmlItems)||t.appState.data.publicHtmlItems.length===0)&&(t.appState.data.publicHtmlItems=n.items,a=!0),a&&t.appState?.screen==="teacher"&&t.appState?.teacherTab==="publicHtml"&&typeof t.render=="function"&&t.render()}).catch(()=>{}).finally(()=>{me=null,we=Date.now()}))}function _e(t,e){const n=K(e.searchQuery),a=e.filterCat||"all";return t.filter(r=>{if(!r||typeof r!="object")return!1;const o=B(r.category)||"doc";return a!=="all"&&o!==a?!1:n?K([r.title,r.fileName,r.summary,r.categoryLabel,...Array.isArray(r.tags)?r.tags:[]].join(" ")).includes(n):!0})}function xe(t,e,n,a){const r=e.length>1,o=e.length>8,s=!o||a.catMgrExpanded||!!a.editingCatId,p=K(a.catMgrSearch||""),C=e.map(v=>{const d=n.get(v.id)||0,k=a.editingCatId===v.id,S=p&&!k&&!K(v.label).includes(p)?" hidden":"";return k?`
            <div class="pubhtml-cat-chip is-editing" data-pubhtml-cat-chip="${l(t,v.id)}">
              <input id="pubhtml-edit-cat-input" data-pubhtml-edit-input="${l(t,v.id)}" type="text" maxlength="60" class="pubhtml-cat-edit-input" value="${l(t,a.editingCatLabel)}" placeholder="T\xEAn ph\xE2n lo\u1EA1i..." ${a.catSaving?"disabled":""} />
              <div class="pubhtml-cat-chip-actions">
                <button type="button" data-pubhtml-save-cat="${l(t,v.id)}" class="pubhtml-cat-chip-btn is-save" ${a.catSaving?"disabled":""}>${a.catSaving?"\u0110ang l\u01B0u...":"L\u01B0u"}</button>
                <button type="button" data-pubhtml-cancel-cat="${l(t,v.id)}" class="pubhtml-cat-chip-btn is-cancel" ${a.catSaving?"disabled":""}>H\u1EE7y</button>
              </div>
            </div>
          `:`
          <div class="pubhtml-cat-chip" data-pubhtml-cat-chip="${l(t,v.id)}" data-cat-chip-label="${l(t,v.label)}"${S}>
            <span class="pubhtml-cat-chip-label">${l(t,v.label)}</span>
            <span class="pubhtml-cat-chip-count">${d}</span>
            <div class="pubhtml-cat-chip-actions">
              <button type="button" data-pubhtml-edit-cat="${l(t,v.id)}" class="pubhtml-cat-chip-btn is-edit" aria-label="\u0110\u1ED5i t\xEAn ph\xE2n lo\u1EA1i ${l(t,v.label)}" title="\u0110\u1ED5i t\xEAn" ${a.catSaving?"disabled":""}>S\u1EEDa</button>
              <button type="button" data-pubhtml-del-cat="${l(t,v.id)}" class="pubhtml-cat-chip-btn is-del" aria-label="X\xF3a ph\xE2n lo\u1EA1i ${l(t,v.label)}" title="${r?"X\xF3a ph\xE2n lo\u1EA1i":"C\u1EA7n gi\u1EEF l\u1EA1i \xEDt nh\u1EA5t 1 ph\xE2n lo\u1EA1i"}" ${!r||a.catSaving?"disabled":""}>X\xF3a</button>
            </div>
          </div>
        `}).join("");return`
      <section class="pubhtml-cat-mgr surface-panel" aria-label="Qu\u1EA3n l\xFD ph\xE2n lo\u1EA1i Th\u01B0 vi\u1EC7n m\u1EDF">
        <div class="pubhtml-cat-mgr-head">
          <div>
            <h2 class="pubhtml-cat-mgr-title">Qu\u1EA3n l\xFD ph\xE2n lo\u1EA1i (${e.length}) \xB7 A\u2013Z</h2>
            <p class="pubhtml-cat-mgr-desc">S\u1EAFp x\u1EBFp theo th\u1EE9 t\u1EF1 ch\u1EEF c\xE1i A\u2013Z; b\u1EA5m \u0111\u1EC3 m\u1EDF danh s\xE1ch s\u1EEDa/x\xF3a khi c\u1EA7n.</p>
          </div>
          ${o?`<button type="button" id="pubhtml-toggle-cat-mgr" class="pubhtml-cat-mgr-toggle" aria-expanded="${s?"true":"false"}">${s?"Thu g\u1ECDn \u25B4":`M\u1EDF danh s\xE1ch (${e.length}) \u25BE`}</button>`:""}
        </div>
        ${s?`
              <div class="pubhtml-cat-mgr-body">
                ${o?`<input id="pubhtml-cat-mgr-search" type="search" class="pubhtml-input pubhtml-cat-mgr-search" placeholder="T\xECm nhanh ph\xE2n lo\u1EA1i theo t\xEAn A\u2013Z..." value="${l(t,a.catMgrSearch||"")}" />`:""}
                <div class="pubhtml-cat-chips">${C}</div>
              </div>
            `:""}
        <div class="pubhtml-cat-mgr-add">
          <input id="pubhtml-new-cat-input" type="text" maxlength="60" class="pubhtml-input pubhtml-cat-add-input" placeholder="Nh\u1EADp t\xEAn ph\xE2n lo\u1EA1i m\u1EDBi (v\xED d\u1EE5: T\u1EEB v\u1EF1ng l\u1EDBp 12)..." value="${l(t,a.newCatInput)}" ${a.catSaving?"disabled":""} />
          <button type="button" id="pubhtml-add-cat-btn" class="pubhtml-cat-add-btn" ${a.catSaving?"disabled":""}>+ Th\xEAm ph\xE2n lo\u1EA1i</button>
        </div>
      </section>
    `}const Re=[{key:"like",icon:"/assets/reactions/thich.svg",label:"Th\xEDch"},{key:"love",icon:"/assets/reactions/yeu-thich.svg",label:"Y\xEAu th\xEDch"},{key:"haha",icon:"/assets/reactions/haha.svg",label:"Haha"},{key:"wow",icon:"/assets/reactions/wow.svg",label:"Wow"},{key:"sad",icon:"/assets/reactions/buon.svg",label:"Bu\u1ED3n"},{key:"angry",icon:"/assets/reactions/phan-no.svg",label:"Ph\u1EABn n\u1ED9"},{key:"dislike",icon:"/assets/reactions/khong-thich.svg",label:"Kh\xF4ng th\xEDch"}];function Ge(t,e){const n=t.appState?.data?.publicHtmlReactions,a=n&&typeof n=="object"?n[e]:null;if(!a||Number(a.total||0)<=0)return"";const r=Re.filter(o=>Number(a[o.key]||0)>0).map(o=>`<span class="pubhtml-react-pill" title="${l(t,o.label)}"><img class="hd-react-icon" src="${o.icon}" alt="${l(t,o.label)}" width="15" height="15" /> ${Number(a[o.key])}</span>`).join("");return r?`
      <div class="pubhtml-react-row" aria-label="C\u1EA3m x\xFAc h\u1ECDc sinh v\xE0 kh\xE1ch">
        ${r}
        <span class="pubhtml-react-total">T\u1ED5ng: ${Number(a.total||0)}</span>
      </div>
    `:""}function Fe(t,e,n){const a=_e(e,n);return e.length===0?`
        <div class="pubhtml-empty-state">
          <p class="pubhtml-empty-title">Ch\u01B0a c\xF3 m\u1EE5c HTML c\xF4ng khai n\xE0o</p>
          <p class="pubhtml-empty-desc">C\xF4 Mai h\xE3y t\u1EA3i file .html / .zip \u1EDF bi\u1EC3u m\u1EABu ph\xEDa tr\xEAn \u0111\u1EC3 \u0111\u0103ng l\xEAn Trang ch\u1EE7.</p>
        </div>
      `:a.length===0?`
        <div class="pubhtml-empty-state">
          <p class="pubhtml-empty-title">Kh\xF4ng t\xECm th\u1EA5y m\u1EE5c ph\xF9 h\u1EE3p</p>
          <p class="pubhtml-empty-desc">Th\u1EED \u0111\u1ED5i t\u1EEB kh\xF3a t\xECm ki\u1EBFm ho\u1EB7c ch\u1ECDn b\u1ED9 l\u1ECDc T\u1EA5t c\u1EA3.</p>
        </div>
      `:a.map(r=>{const o=String(r.id||""),s=B(r.category)||"doc",p=s==="doc",C=s==="game",v=pe(Te(t,s,r.categoryLabel))||ae(s),d=p?"is-doc":C?"is-game":"is-custom",k=q(r.cover)||(p?"/assets/card-sky-emerald-pattern.svg":"/assets/card-html-game.svg"),S=String(r.file||""),M=r.fileName||(S?S.split("/").pop():"")||"index.html",D=r.fileSize||"",A=Array.isArray(r.tags)?r.tags.slice(0,5):[],O=["crimson","cobalt","emerald"].includes(r.tone)?r.tone:"crimson";return`
          <article class="pubhtml-item-card ${n.editingId&&n.editingId===o?"is-editing":""}" data-pubhtml-id="${l(t,o)}">
            <div class="pubhtml-item-cover-wrap is-tone-${l(t,O)}">
              <img src="${l(t,de(k)||k)}" alt="${l(t,r.title||"")}" class="pubhtml-item-cover" loading="lazy" />
            </div>
            <div class="pubhtml-item-body">
              <div class="pubhtml-item-meta">
                <span class="pubhtml-cat-pill ${d}">${l(t,v)}</span>
                <span class="pubhtml-tone-pill is-${l(t,O)}">${O==="cobalt"?"Cobalt":O==="emerald"?"Emerald":"Crimson"}</span>
                ${r.createdAt?`<span class="pubhtml-item-date">${l(t,r.createdAt)}</span>`:""}
              </div>
              <h3 class="pubhtml-item-title">${l(t,r.title||"Kh\xF4ng ti\xEAu \u0111\u1EC1")}</h3>
              <div class="pubhtml-item-file">
                <span>${l(t,M)}</span>
                ${D?`<span>\xB7 ${l(t,D)}</span>`:""}
              </div>
              ${r.summary?`<p class="pubhtml-item-summary">${l(t,r.summary)}</p>`:""}
              ${A.length>0?`<div class="pubhtml-item-tags">${A.map(h=>`<span class="pubhtml-tag">${l(t,ze(h))}</span>`).join("")}</div>`:""}
              ${Ge(t,o)}
            </div>
            <div class="pubhtml-item-actions">
              ${S?`<a href="${l(t,S)}" target="_blank" rel="noopener" class="pubhtml-action-btn is-preview">Xem th\u1EED \u2197</a>`:""}
              <button type="button" data-pubhtml-edit="${l(t,o)}" class="pubhtml-action-btn is-edit">S\u1EEDa</button>
              <button type="button" data-pubhtml-delete="${l(t,o)}" class="pubhtml-action-btn is-delete">X\xF3a</button>
            </div>
          </article>
        `}).join("")}function Ve(t){const e=te(t),n=X(t),a=j(t),r=je(n),o=n.length,s=a[0]||ue[0],p=r.get(s.id)||0,C=t?.ICONS?.upload||"",v=t?.ICONS?.codeTag||"",d=t?.ICONS?.globe||"",k=t?.ICONS?.search||"",S=!!(e.pendingBundle&&!e.pendingBundle.error),M=S?e.pendingFileName||e.pendingBundle.fileName||"index.html":e.editingId&&e.existingFile?`\u0110ang d\xF9ng: ${e.pendingFileName||e.existingFile}`:"Ch\u1ECDn ho\u1EB7c k\xE9o th\u1EA3 file .html, .htm ho\u1EB7c .zip",D=S?`${e.pendingFileSize||W(t,e.pendingBundle.totalBytes)} \xB7 ${e.pendingBundle.files?.length||1} t\u1EC7p \xB7 Nh\u1EA5n \u0111\u1EC3 \u0111\u1ED5i file kh\xE1c`:e.editingId&&e.existingFile?`${e.pendingFileSize?`${e.pendingFileSize} \xB7 `:""}Ch\u1ECDn file m\u1EDBi n\u1EBFu mu\u1ED1n thay th\u1EBF`:"H\u1ED7 tr\u1EE3 1 file HTML t\u1EF1 ch\u1EE9a ho\u1EB7c g\xF3i ZIP c\xF3 CSS/JS/\u1EA3nh/\xE2m thanh \u0111i k\xE8m",A=S&&Array.isArray(e.pendingBundle.htmlEntries)?e.pendingBundle.htmlEntries:[],O=e.uploadMode==="file"&&A.length>1?`
          <div class="pubhtml-field">
            <label for="pubhtml-entry-select" class="pubhtml-label">Trang m\u1EDF \u0111\u1EA7u trong g\xF3i ZIP</label>
            <select id="pubhtml-entry-select" class="pubhtml-select">
              ${A.map(m=>`<option value="${l(t,m)}" ${m===e.pendingBundle.entryFile?"selected":""}>${l(t,m)}</option>`).join("")}
            </select>
          </div>
        `:"",z=e.editingId?e.step==="code"?"code":2:e.step||1,h=e.uploadMode==="code"&&String(e.codeInput||"").trim()?`\u2713 M\xE3 HTML \u0111\xE3 s\u1EB5n s\xE0ng \xB7 ${W(t,new Blob([e.codeInput]).size)}`:S?`\u2713 ${e.pendingFileName||e.pendingBundle.fileName||"index.html"} \xB7 ${e.pendingFileSize||W(t,e.pendingBundle.totalBytes)}`:e.editingId&&e.existingFile?`\u0110ang d\xF9ng: ${e.pendingFileName||e.existingFile}${e.pendingFileSize?` \xB7 ${e.pendingFileSize}`:""}`:"",u=z===1?`
          <input id="pubhtml-file-input" type="file" accept=".html,.htm,.zip" class="sr-only" />
          <div class="pubhtml-big-grid">
            <label for="pubhtml-file-input" id="pubhtml-dropzone" class="pubhtml-big-card is-file">
              <span class="pubhtml-big-icon" aria-hidden="true">${C}</span>
              <span>
                <span class="pubhtml-big-title">T\u1EA3i file .html / .zip</span>
                <span class="pubhtml-big-sub">Ch\u1ECDn ho\u1EB7c k\xE9o th\u1EA3 file .html, .htm ho\u1EB7c g\xF3i .zip t\u1EEB m\xE1y</span>
              </span>
            </label>
          </div>
          ${e.pendingBundle&&e.pendingBundle.error?`<div class="pubhtml-error-banner" role="alert">${l(t,e.pendingBundle.error)}</div>`:""}
          ${e.statusText?`<div id="pubhtml-status-text" class="pubhtml-status-text" role="status" aria-live="polite">${l(t,e.statusText)}</div>`:""}
        `:z==="code"?`
          <div class="pubhtml-source-block">
            <div class="pubhtml-code-step-head">
              <label for="pubhtml-code-input" class="pubhtml-label">M\xE3 ngu\u1ED3n HTML5</label>
              <button type="button" id="pubhtml-back-step1" class="pubhtml-ready-btn">${e.editingId?"\u2190 Quay l\u1EA1i c\u1EA5u h\xECnh":"\u2190 Ch\u1ECDn c\xE1ch kh\xE1c"}</button>
            </div>
            <textarea id="pubhtml-code-input" class="pubhtml-code-textarea" rows="8" placeholder="D\xE1n to\xE0n b\u1ED9 m\xE3 &lt;!DOCTYPE html&gt;...&lt;/html&gt; v\xE0o \u0111\xE2y...">${l(t,e.codeInput)}</textarea>
            ${e.editingId&&e.existingFile?`<p class="pubhtml-field-hint">\u0110\u1EC3 tr\u1ED1ng \xF4 n\xE0y n\u1EBFu mu\u1ED1n gi\u1EEF nguy\xEAn file hi\u1EC7n t\u1EA1i (${l(t,e.pendingFileName||e.existingFile)}).</p>`:""}
            <div class="pubhtml-form-actions">
              <button type="button" id="pubhtml-code-continue" class="pubhtml-btn-primary">
                <span>Ti\u1EBFp t\u1EE5c c\u1EA5u h\xECnh \u2192</span>
              </button>
            </div>
          </div>
        `:`
          <div class="pubhtml-ready-bar">
            <input id="pubhtml-file-input" type="file" accept=".html,.htm,.zip" class="sr-only" />
            <div class="pubhtml-ready-badge">${l(t,h)}</div>
            <div class="pubhtml-ready-actions">
              <label for="pubhtml-file-input" id="pubhtml-change-file" class="pubhtml-ready-btn">\u0110\u1ED5i file</label>
              ${e.editingId?"":'<button type="button" id="pubhtml-reset-step1" class="pubhtml-ready-btn">\u2190 Ch\u1ECDn l\u1EA1i</button>'}
            </div>
          </div>
          ${e.pendingBundle&&e.pendingBundle.error?`<div class="pubhtml-error-banner" role="alert">${l(t,e.pendingBundle.error)}</div>`:""}
          ${O}

          <div class="pubhtml-fields-grid">
            <div class="pubhtml-field pubhtml-field-span2">
              <label for="pubhtml-title" class="pubhtml-label">Ti\xEAu \u0111\u1EC1 hi\u1EC3n th\u1ECB <span class="text-rose-600">*</span></label>
              <input id="pubhtml-title" type="text" required maxlength="160" class="pubhtml-input" placeholder="V\xED d\u1EE5: Game L\u1EADt Th\u1EBB T\u1EEB V\u1EF1ng Unit 5" value="${l(t,e.title)}" />
            </div>

            <div class="pubhtml-field">
              <label for="pubhtml-category" class="pubhtml-label">Ph\xE2n lo\u1EA1i</label>
              <div class="pubhtml-cat-select-row">
                <select id="pubhtml-category" class="pubhtml-select">
                  ${a.map(m=>`<option value="${l(t,m.id)}" ${e.category===m.id?"selected":""}>${l(t,m.label)}</option>`).join("")}
                </select>
                <button type="button" id="pubhtml-quick-add-cat" class="pubhtml-quick-cat-btn" aria-expanded="${e.quickCatOpen?"true":"false"}">+ T\u1EA1o m\u1EDBi</button>
              </div>
              ${e.quickCatOpen?`
                    <div class="pubhtml-quick-cat-box">
                      <input id="pubhtml-quick-cat-input" type="text" maxlength="60" class="pubhtml-input pubhtml-quick-cat-input" placeholder="T\xEAn ph\xE2n lo\u1EA1i m\u1EDBi..." value="${l(t,e.quickCatLabel)}" ${e.quickCatSaving?"disabled":""} />
                      <div class="pubhtml-quick-cat-actions">
                        <button type="button" id="pubhtml-quick-cat-save" class="pubhtml-quick-cat-save" ${e.quickCatSaving?"disabled":""}>${e.quickCatSaving?"\u0110ang l\u01B0u...":"L\u01B0u"}</button>
                        <button type="button" id="pubhtml-quick-cat-cancel" class="pubhtml-quick-cat-cancel" ${e.quickCatSaving?"disabled":""}>H\u1EE7y</button>
                      </div>
                    </div>
                  `:""}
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
              <input id="pubhtml-tags" type="text" maxlength="200" class="pubhtml-input" placeholder="T\u01B0\u01A1ng t\xE1c, Mi\u1EC5n ph\xED" value="${l(t,e.tagsText)}" />
            </div>

            <div class="pubhtml-field pubhtml-field-span2">
              <label for="pubhtml-summary" class="pubhtml-label">M\xF4 t\u1EA3 ng\u1EAFn</label>
              <textarea id="pubhtml-summary" class="pubhtml-textarea" rows="2" maxlength="320" placeholder="M\xF4 t\u1EA3 1\u20132 c\xE2u \u0111\u1EC3 h\u1ECDc sinh v\xE0 ph\u1EE5 huynh bi\u1EBFt n\u1ED9i dung b\xEAn trong...">${l(t,e.summary)}</textarea>
            </div>

            <div class="pubhtml-field pubhtml-field-span2">
              <span class="pubhtml-label">\u1EA2nh b\xECa th\u1EBB tr\xEAn Trang ch\u1EE7</span>
              <input id="pubhtml-cover-file-input" type="file" accept="image/png,image/jpeg,image/webp,image/gif" hidden />
              <div class="pubhtml-cover-grid">
                ${Ce.map(m=>`
                    <button type="button" data-pubhtml-cover="${l(t,m.path)}" class="pubhtml-cover-option ${e.cover===m.path?"is-selected":""}" aria-pressed="${e.cover===m.path?"true":"false"}">
                      <img src="${l(t,m.path)}" alt="${l(t,m.label)}" class="pubhtml-cover-thumb" />
                      <span class="pubhtml-cover-label">${l(t,m.label)}</span>
                    </button>
                  `).join("")}
                ${Y(e.customCoverUrl)||e.customCoverPreview?`
                      <button type="button" id="pubhtml-cover-custom-btn" data-pubhtml-cover="${l(t,e.customCoverUrl||"")}" class="pubhtml-cover-option ${e.uploadingCover||e.customCoverUrl&&e.cover===e.customCoverUrl?"is-selected":""}" aria-pressed="${e.uploadingCover||e.customCoverUrl&&e.cover===e.customCoverUrl?"true":"false"}" ${e.uploadingCover&&!e.customCoverUrl?"disabled":""}>
                        <img id="pubhtml-cover-custom-img" src="${l(t,e.customCoverPreview||de(e.customCoverUrl))}" alt="\u1EA2nh b\xECa ri\xEAng" class="pubhtml-cover-thumb" />
                        <span id="pubhtml-cover-custom-label" class="pubhtml-cover-label">${e.uploadingCover?"\u0110ang l\u01B0u \u1EA3nh...":"\u1EA2nh ri\xEAng"}</span>
                      </button>
                    `:""}
                <button type="button" id="pubhtml-cover-upload-btn" class="pubhtml-cover-upload-btn" ${e.uploadingCover?"disabled":""}>
                  <span class="pubhtml-cover-upload-icon" aria-hidden="true">${e.uploadingCover?"\u23F3":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>'}</span>
                  <span class="pubhtml-cover-upload-title">${e.uploadingCover?"\u0110ang t\u1EA3i \u1EA3nh...":e.customCoverUrl?"\u0110\u1ED5i \u1EA3nh ri\xEAng":"+ Th\xEAm \u1EA3nh ri\xEAng"}</span>
                  <span class="pubhtml-cover-upload-hint">PNG, JPG, WebP</span>
                </button>
              </div>
            </div>
          </div>

          ${e.statusText?`<div id="pubhtml-status-text" class="pubhtml-status-text" role="status" aria-live="polite">${l(t,e.statusText)}</div>`:""}

          <div class="pubhtml-form-actions">
            ${e.editingId?`<button type="button" id="pubhtml-cancel-edit" class="pubhtml-btn-secondary" ${e.saving?"disabled":""}>H\u1EE7y s\u1EEDa</button>`:""}
            <button type="button" id="pubhtml-submit-btn" class="pubhtml-btn-primary" ${e.saving?"disabled":""}>
              <span>${e.saving?"\u0110ang l\u01B0u...":e.editingId?"L\u01B0u thay \u0111\u1ED5i l\xEAn Trang ch\u1EE7":"\u0110\u0103ng l\xEAn Trang ch\u1EE7"}</span>
            </button>
          </div>
        `,f=`
      <div class="pubdocs-switcher" role="tablist" aria-label="Ch\u1ECDn kho c\xF4ng khai">
        <button type="button" role="tab" aria-selected="${e.activeSection==="html"?"true":"false"}" data-pubhtml-section="html" class="pubdocs-switch-btn${e.activeSection==="html"?" is-active":""}">
          <span>T\u1EF1 h\u1ECDc (.html / .zip)</span>
          <span class="pubdocs-switch-cnt">${o}</span>
        </button>
        <button type="button" role="tab" aria-selected="${e.activeSection==="docs"?"true":"false"}" data-pubhtml-section="docs" class="pubdocs-switch-btn${e.activeSection==="docs"?" is-active":""}">
          <span>T\xE0i li\u1EC7u (PDF, Word, \u1EA2nh)</span>
          <span class="pubdocs-switch-cnt">${(e.docs?.items||[]).length}</span>
        </button>
      </div>
    `;return e.activeSection==="docs"?`
        <div class="pubhtml-shell">
          <section class="pubhtml-header-card surface-panel">
            <div class="pubhtml-header-copy">
              <div class="pubhtml-header-badge">
                ${d}
                <span>C\xF4ng khai \xB7 G\xF3c h\u1ECDc m\u1EDF Trang ch\u1EE7</span>
              </div>
              <h1 class="pubhtml-title">Th\u01B0 vi\u1EC7n c\xF4ng khai \xB7 T\u1EF1 h\u1ECDc &amp; T\xE0i li\u1EC7u</h1>
            </div>
            ${f}
          </section>
          ${Qe(t,e)}
        </div>
      `:`
      <div class="pubhtml-shell">
        <section class="pubhtml-header-card surface-panel">
          <div class="pubhtml-header-copy">
            <div class="pubhtml-header-badge">
              ${d}
              <span>C\xF4ng khai \xB7 G\xF3c h\u1ECDc m\u1EDF Trang ch\u1EE7</span>
            </div>
            <h1 class="pubhtml-title">Th\u01B0 vi\u1EC7n c\xF4ng khai \xB7 T\u1EF1 h\u1ECDc &amp; T\xE0i li\u1EC7u</h1>
          </div>
          ${f}
        </section>

        <section class="mob-kpi-strip mob-kpi-3 pubhtml-kpi-strip grid grid-cols-3 gap-3" aria-label="Th\u1ED1ng k\xEA Th\u01B0 vi\u1EC7n m\u1EDF">
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted">
              <span class="mob-hide">T\u1ED5ng m\u1EE5c c\xF4ng khai</span>
              <span class="mob-only">T\u1ED5ng m\u1EE5c</span>
            </div>
            <div class="text-lg sm:text-2xl font-black text-ink-navy font-display tabular-nums mt-1">${o}</div>
          </div>
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted">
              <span class="mob-hide">S\u1ED1 ph\xE2n lo\u1EA1i</span>
              <span class="mob-only">Ph\xE2n lo\u1EA1i</span>
            </div>
            <div class="text-lg sm:text-2xl font-black text-brand-red font-display tabular-nums mt-1">${a.length}</div>
          </div>
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted truncate">${l(t,s.label)}</div>
            <div class="text-lg sm:text-2xl font-black text-emerald-700 font-display tabular-nums mt-1">${p}</div>
          </div>
        </section>

        <section class="pubhtml-form-card surface-panel" aria-label="Bi\u1EC3u m\u1EABu \u0111\u0103ng HTML Trang ch\u1EE7">
          <div class="pubhtml-form-head">
            <div>
              <h2 class="pubhtml-form-title">
                ${e.editingId?`Ch\u1EC9nh s\u1EEDa m\u1EE5c: ${l(t,e.title||e.editingId)}`:z===1?"\u0110\u0103ng m\u1EE5c HTML m\u1EDBi l\xEAn Trang ch\u1EE7":z==="code"?"D\xE1n m\xE3 ngu\u1ED3n HTML5":"Th\xF4ng tin hi\u1EC3n th\u1ECB tr\xEAn Trang ch\u1EE7"}
              </h2>
              ${e.editingId?'<p class="pubhtml-form-desc">C\xF3 th\u1EC3 s\u1EEDa th\xF4ng tin hi\u1EC3n th\u1ECB m\xE0 kh\xF4ng c\u1EA7n t\u1EA3i l\u1EA1i file, ho\u1EB7c ch\u1ECDn file/m\xE3 m\u1EDBi \u0111\u1EC3 thay th\u1EBF.</p>':z===2?'<p class="pubhtml-form-desc">Ho\xE0n thi\u1EC7n ti\xEAu \u0111\u1EC1, ph\xE2n lo\u1EA1i v\xE0 \u1EA3nh b\xECa r\u1ED3i nh\u1EA5n \u0110\u0103ng l\xEAn Trang ch\u1EE7.</p>':""}
            </div>
            ${e.editingId?'<span class="pubhtml-edit-badge">\u0110ang s\u1EEDa</span>':""}
          </div>
          ${u}
        </section>

        ${xe(t,a,r,e)}

        <section class="pubhtml-list-section surface-panel" aria-label="Danh s\xE1ch HTML \u0111ang c\xF4ng khai">
          <div class="pubhtml-list-header">
            <div>
              <h2 class="pubhtml-list-title">\u0110ang hi\u1EC3n th\u1ECB tr\xEAn Trang ch\u1EE7 (${o})</h2>
              <p class="pubhtml-list-desc">M\u1EE5c m\u1EDBi nh\u1EA5t lu\xF4n n\u1EB1m \u0111\u1EA7u danh s\xE1ch G\xF3c h\u1ECDc m\u1EDF.</p>
            </div>
          </div>

          <div class="pubhtml-list-toolbar">
            <div class="pubhtml-search-wrap">
              <span class="pubhtml-search-icon" aria-hidden="true">${k}</span>
              <input id="pubhtml-search" type="search" class="pubhtml-search-input" placeholder="T\xECm theo ti\xEAu \u0111\u1EC1, t\xEAn file, m\xF4 t\u1EA3..." value="${l(t,e.searchQuery)}" />
            </div>
            ${(()=>{if(a.length<=6)return`
                  <div class="pubhtml-filter-pills mob-chip-rail" role="tablist" aria-label="L\u1ECDc theo lo\u1EA1i">
                    <button type="button" data-pubhtml-filter="all" class="pubhtml-filter-pill ${e.filterCat==="all"?"is-active":""}">T\u1EA5t c\u1EA3 (${o})</button>
                    ${a.map(w=>{const U=r.get(w.id)||0;return`<button type="button" data-pubhtml-filter="${l(t,w.id)}" class="pubhtml-filter-pill ${e.filterCat===w.id?"is-active":""}">${l(t,w.label)} (${U})</button>`}).join("")}
                  </div>
                `;const m=a.slice(0,4),Q=new Set(m.map(w=>w.id)),_=a.find(w=>w.id===e.filterCat)||null,R=!!(_&&!Q.has(_.id)),le=R?`${_.label} (${r.get(_.id)||0})`:`T\u1EA5t c\u1EA3 ph\xE2n lo\u1EA1i (${a.length})`,Z=K(e.filterPickerSearch||""),J=[{id:"all",label:"T\u1EA5t c\u1EA3 ph\xE2n lo\u1EA1i",cnt:o},...a.map(w=>({id:w.id,label:w.label,cnt:r.get(w.id)||0}))];return`
                <div class="pubhtml-filter-compact" role="group" aria-label="L\u1ECDc theo ph\xE2n lo\u1EA1i A\u2013Z">
                  <button type="button" data-pubhtml-filter="all" class="pubhtml-filter-pill ${e.filterCat==="all"?"is-active":""}">T\u1EA5t c\u1EA3 (${o})</button>
                  <div class="pubhtml-cat-picker ${e.filterPickerOpen?"is-open":""}">
                    <button type="button" id="pubhtml-filter-picker-toggle" class="pubhtml-cat-trigger ${R?"is-active":""}" aria-haspopup="listbox" aria-expanded="${e.filterPickerOpen?"true":"false"}">
                      <span aria-hidden="true">\u{1F4C2}</span>
                      <span>${l(t,le)}</span>
                      <span class="pubhtml-cat-caret" aria-hidden="true">\u25BE</span>
                    </button>
                    <div class="pubhtml-cat-menu" role="dialog" aria-label="Ch\u1ECDn ph\xE2n lo\u1EA1i A\u2013Z">
                      <input id="pubhtml-filter-picker-search" type="search" class="pubhtml-input pubhtml-cat-search" placeholder="T\xECm ph\xE2n lo\u1EA1i A\u2013Z..." value="${l(t,e.filterPickerSearch||"")}" autocomplete="off" />
                      <div class="pubhtml-cat-grid" role="listbox">
                        ${J.map(w=>{const U=Z&&!K(w.label).includes(Z)?" hidden":"";return`
                              <button type="button" data-pubhtml-filter="${l(t,w.id)}" data-pubhtml-opt-label="${l(t,w.label)}" class="pubhtml-cat-opt ${e.filterCat===w.id?"is-active":""}"${U}>
                                <span class="pubhtml-cat-opt-text">${l(t,w.label)}</span>
                                <span class="pubhtml-cat-opt-cnt">${w.cnt}</span>
                              </button>
                            `}).join("")}
                        <p id="pubhtml-filter-picker-empty" class="pubhtml-cat-empty" hidden>Kh\xF4ng t\xECm th\u1EA5y ph\xE2n lo\u1EA1i ph\xF9 h\u1EE3p.</p>
                      </div>
                    </div>
                  </div>
                  <div class="pubhtml-quick-rail" role="tablist" aria-label="Ph\xE2n lo\u1EA1i A\u2013Z">
                    ${m.map(w=>{const U=r.get(w.id)||0;return`<button type="button" data-pubhtml-filter="${l(t,w.id)}" class="pubhtml-filter-pill ${e.filterCat===w.id?"is-active":""}">${l(t,w.label)} (${U})</button>`}).join("")}
                  </div>
                </div>
              `})()}
          </div>

          <div id="pubhtml-item-list" class="pubhtml-item-list">
            ${Fe(t,n,e)}
          </div>
        </section>
      </div>
    `}function Me(t,e){if(!e)return;const n=te(t),a=X(t);e.querySelectorAll("[data-pubhtml-edit]").forEach(r=>{r.onclick=()=>{const o=r.getAttribute("data-pubhtml-edit")||"",s=a.find(C=>String(C?.id||"")===o);if(!s)return;n.editingId=o,n.step=2,n.uploadMode="file",n.title=s.title||"",n.category=B(s.category)||ee(j(t)),n.quickCatOpen=!1,n.quickCatLabel="",n.tone=["crimson","cobalt","emerald"].includes(s.tone)?s.tone:"crimson";const p=q(s.cover)||ne;n.cover=p,n.customCoverUrl=Y(p)?p:"",n.customCoverPreview="",n.uploadingCover=!1,n.summary=s.summary||"",n.tagsText=Array.isArray(s.tags)?s.tags.join(", "):"",n.codeInput="",n.pendingBundle=null,n.existingFile=s.file||"",n.existingAppKey=s.appKey||Be(s.file),n.pendingFileName=s.fileName||(s.file?String(s.file).split("/").pop():"")||"",n.pendingFileSize=s.fileSize||"",n.statusText="",t.render(),setTimeout(()=>{const C=document.querySelector(".pubhtml-form-card");C&&typeof C.scrollIntoView=="function"&&C.scrollIntoView({behavior:"smooth",block:"start"}),document.getElementById("pubhtml-title")?.focus()},20)}}),e.querySelectorAll("[data-pubhtml-delete]").forEach(r=>{r.onclick=()=>{const o=r.getAttribute("data-pubhtml-delete")||"",p=a.find(v=>String(v?.id||"")===o)?.title||o,C=async()=>{const v=await t.apiFetch("/api/public-html/delete",{method:"POST",body:{id:o}});if(!v||!v.ok){t.showToast(v?.error||"Kh\xF4ng th\u1EC3 x\xF3a m\u1EE5c HTML n\xE0y.","error");return}t.appState.data||(t.appState.data={}),Array.isArray(v.categories)&&(t.appState.data.publicHtmlCategories=v.categories),t.appState.data.publicHtmlItems=Array.isArray(v.items)?v.items:X(t).filter(d=>String(d?.id||"")!==o),n.editingId===o&&ie(n,t),t.showToast("\u0110\xE3 x\xF3a m\u1EE5c HTML kh\u1ECFi Trang ch\u1EE7.","success"),t.render()};typeof t.openConfirmModal=="function"?t.openConfirmModal({title:"X\xE1c nh\u1EADn x\xF3a kh\u1ECFi Trang ch\u1EE7",message:`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a "${p}" kh\u1ECFi G\xF3c h\u1ECDc m\u1EDF tr\xEAn Trang ch\u1EE7 kh\xF4ng?`,confirmLabel:"X\xF3a v\u0129nh vi\u1EC5n",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:C}):typeof t.confirmAction=="function"?Promise.resolve(t.confirmAction(`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a "${p}" kh\u1ECFi Trang ch\u1EE7?`)).then(v=>{v&&C()}):N.confirm(`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a "${p}" kh\u1ECFi Trang ch\u1EE7?`)&&C()}})}function We(t){const e=te(t);Ke(t);const n=()=>{const i=document.getElementById("pubhtml-title"),c=document.getElementById("pubhtml-category"),g=document.getElementById("pubhtml-tone"),b=document.getElementById("pubhtml-tags"),T=document.getElementById("pubhtml-summary"),$=document.getElementById("pubhtml-code-input"),P=document.getElementById("pubhtml-entry-select"),I=document.getElementById("pubhtml-new-cat-input"),E=document.getElementById("pubhtml-edit-cat-input"),L=document.getElementById("pubhtml-quick-cat-input");if(i&&(e.title=i.value),c){const y=B(c.value);y&&(e.category=y)}g&&["crimson","cobalt","emerald"].includes(g.value)&&(e.tone=g.value),b&&(e.tagsText=b.value),T&&(e.summary=T.value),$&&(e.codeInput=$.value),P&&e.pendingBundle&&!e.pendingBundle.error&&(e.pendingBundle.entryFile=P.value),I&&(e.newCatInput=I.value),E&&(e.editingCatLabel=E.value),L&&(e.quickCatLabel=L.value)},a=async i=>{const c=await t.apiFetch("/api/public-html/categories/save",{method:"POST",body:i});if(!c||!c.ok)throw new Error(c?.error||"Kh\xF4ng th\u1EC3 l\u01B0u ph\xE2n lo\u1EA1i.");if(Le(t,c),c.category&&c.category.id&&(!Array.isArray(t.appState.data.publicHtmlCategories)||!t.appState.data.publicHtmlCategories.some(g=>g.id===c.category.id))){const g=j(t).filter(b=>b.id!==c.category.id);t.appState.data.publicHtmlCategories=[...g,c.category]}return c},r=async i=>{if(!i)return;n();const c=typeof t.getFileExtLower=="function"?t.getFileExtLower(i.name):(i.name.match(/\.[^.]+$/)?.[0]||"").toLowerCase();if(Se.has(c)){e.activeSection="docs",t.render(),setTimeout(()=>ve(t,i),0);return}if(![".html",".htm",".zip"].includes(c)){const g="H\u1ED7 tr\u1EE3 .html/.htm/.zip (cho T\u1EF1 h\u1ECDc) ho\u1EB7c .pdf/.doc/.docx/\u1EA3nh (cho T\xE0i li\u1EC7u).";e.pendingBundle={error:g,fileName:i.name},e.pendingFileName=i.name,e.pendingFileSize="",t.showToast(g,"error"),t.render();return}e.statusText="\u0110ang ki\u1EC3m tra g\xF3i HTML...",t.render();try{const g=await t.prepareHtmlAppBundle(i);e.pendingBundle=g,e.pendingFileName=i.name,e.pendingFileSize=W(t,g.totalBytes||i.size),e.uploadMode="file",e.step=2,e.statusText="",String(e.title||"").trim()||(e.title=Ae(t,i.name)),t.render()}catch(g){const b=g?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ECDc file HTML/ZIP.";e.pendingBundle={error:b,fileName:i.name},e.pendingFileName=i.name,e.pendingFileSize="",e.statusText="",t.showToast(b,"error"),t.render()}},o=document.getElementById("pubhtml-choose-code");o&&(o.onclick=()=>{n(),e.uploadMode="code",e.step="code",e.pendingBundle=null,e.statusText="",t.render(),setTimeout(()=>document.getElementById("pubhtml-code-input")?.focus(),0)});const s=document.getElementById("pubhtml-back-step1");s&&(s.onclick=()=>{n(),e.editingId?(e.uploadMode="file",e.step=2):e.step=1,t.render()});const p=document.getElementById("pubhtml-code-continue");p&&(p.onclick=()=>{if(n(),!String(e.codeInput||"").trim()){if(e.editingId&&e.existingFile){e.uploadMode="file",e.step=2,t.render();return}t.showToast("Vui l\xF2ng d\xE1n m\xE3 HTML tr\u01B0\u1EDBc khi ti\u1EBFp t\u1EE5c.","warning"),document.getElementById("pubhtml-code-input")?.focus();return}e.uploadMode="code",e.step=2,t.render(),setTimeout(()=>document.getElementById("pubhtml-title")?.focus(),0)});const C=document.getElementById("pubhtml-edit-code");C&&(C.onclick=()=>{n(),e.uploadMode="code",e.step="code",t.render(),setTimeout(()=>document.getElementById("pubhtml-code-input")?.focus(),0)});const v=document.getElementById("pubhtml-reset-step1");v&&(v.onclick=()=>{ie(e,t),t.render()});const d=document.getElementById("pubhtml-file-input");d&&(d.onchange=()=>{const i=d.files?.[0]||null;i&&r(i)});const k=document.getElementById("pubhtml-dropzone");k&&(k.addEventListener("dragenter",i=>{i.preventDefault(),k.classList.add("is-dragover")}),k.addEventListener("dragover",i=>{i.preventDefault(),k.classList.add("is-dragover")}),k.addEventListener("dragleave",i=>{k.contains(i.relatedTarget)||k.classList.remove("is-dragover")}),k.addEventListener("drop",i=>{i.preventDefault(),k.classList.remove("is-dragover");const c=i.dataTransfer?.files?.[0]||null;c&&r(c)}));const S=document.getElementById("pubhtml-title");S&&(S.oninput=()=>e.title=S.value);const M=document.getElementById("pubhtml-category");M&&(M.onchange=()=>{const i=e.category,c=B(M.value);c&&(e.category=c)});const D=document.getElementById("pubhtml-quick-add-cat");D&&(D.onclick=()=>{n(),e.quickCatOpen=!e.quickCatOpen,e.quickCatOpen&&(e.quickCatLabel=""),t.render(),e.quickCatOpen&&setTimeout(()=>document.getElementById("pubhtml-quick-cat-input")?.focus(),0)});const A=document.getElementById("pubhtml-quick-cat-input");A&&(A.oninput=()=>{e.quickCatLabel=A.value},A.onkeydown=i=>{i.key==="Enter"?(i.preventDefault(),document.getElementById("pubhtml-quick-cat-save")?.click()):i.key==="Escape"&&(i.preventDefault(),document.getElementById("pubhtml-quick-cat-cancel")?.click())});const O=document.getElementById("pubhtml-quick-cat-save");O&&(O.onclick=async()=>{if(e.quickCatSaving)return;n();const i=String(e.quickCatLabel||"").trim();if(!i){t.showToast("Vui l\xF2ng nh\u1EADp t\xEAn ph\xE2n lo\u1EA1i m\u1EDBi.","warning"),document.getElementById("pubhtml-quick-cat-input")?.focus();return}if(i.length>60){t.showToast("T\xEAn ph\xE2n lo\u1EA1i t\u1ED1i \u0111a 60 k\xFD t\u1EF1.","warning"),document.getElementById("pubhtml-quick-cat-input")?.focus();return}e.quickCatSaving=!0,t.render();try{const c=await a({label:i}),g=B(c.category?.id);g&&(e.category=g),e.quickCatOpen=!1,e.quickCatLabel="",e.quickCatSaving=!1,t.showToast(`\u0110\xE3 t\u1EA1o ph\xE2n lo\u1EA1i "${c.category?.label||i}".`,"success"),t.render()}catch(c){e.quickCatSaving=!1,t.showToast(c?.message||"Kh\xF4ng th\u1EC3 t\u1EA1o ph\xE2n lo\u1EA1i m\u1EDBi.","error"),t.render()}});const z=document.getElementById("pubhtml-quick-cat-cancel");z&&(z.onclick=()=>{n(),e.quickCatOpen=!1,e.quickCatLabel="",t.render()});const h=document.getElementById("pubhtml-tone");h&&(h.onchange=()=>{["crimson","cobalt","emerald"].includes(h.value)&&(e.tone=h.value)});const u=document.getElementById("pubhtml-tags");u&&(u.oninput=()=>e.tagsText=u.value);const f=document.getElementById("pubhtml-summary");f&&(f.oninput=()=>e.summary=f.value);const m=document.getElementById("pubhtml-code-input");m&&(m.oninput=()=>e.codeInput=m.value);const Q=document.getElementById("pubhtml-entry-select");Q&&(Q.onchange=()=>{e.pendingBundle&&!e.pendingBundle.error&&(e.pendingBundle.entryFile=Q.value)}),document.querySelectorAll("[data-pubhtml-cover]").forEach(i=>{i.onclick=()=>{const c=q(i.getAttribute("data-pubhtml-cover")||"");c&&(n(),e.cover=c,t.render())}});const _=document.getElementById("pubhtml-cover-upload-btn"),R=document.getElementById("pubhtml-cover-file-input");_&&R&&(_.onclick=()=>{e.uploadingCover||e.saving||(R.value="",R.click())},R.onchange=async()=>{const i=R.files&&R.files[0];if(!i)return;const c=String(i.type||"").toLowerCase(),g=String(i.name||"").toLowerCase();if(!/^image\/(png|jpeg|webp|gif)$/.test(c)&&!/\.(png|jpe?g|webp|gif)$/.test(g)){t.showToast("Vui l\xF2ng ch\u1ECDn file \u1EA3nh PNG, JPG, WebP ho\u1EB7c GIF.","warning");return}if(i.size>10*1024*1024){t.showToast("\u1EA2nh b\xECa t\u1ED1i \u0111a 10 MB.","warning");return}n(),e.uploadingCover=!0;const b=($,P,I,E)=>{const L=_.closest(".pubhtml-cover-grid");let y=document.getElementById("pubhtml-cover-custom-btn");if(!$)y&&y.remove();else if(!y&&L&&(y=document.createElement("button"),y.type="button",y.id="pubhtml-cover-custom-btn",y.className="pubhtml-cover-option is-selected",y.innerHTML='<img id="pubhtml-cover-custom-img" alt="\u1EA2nh b\xECa ri\xEAng" class="pubhtml-cover-thumb" /><span id="pubhtml-cover-custom-label" class="pubhtml-cover-label"></span>',y.onclick=()=>{const V=q(y.getAttribute("data-pubhtml-cover")||"");V&&(n(),e.cover=V,t.render())},L.insertBefore(y,_)),y){y.setAttribute("data-pubhtml-cover",E||""),y.disabled=!!(I&&!E),L&&L.querySelectorAll(".pubhtml-cover-option").forEach(x=>{const G=x===y;x.classList.toggle("is-selected",G),x.setAttribute("aria-pressed",G?"true":"false")});const V=document.getElementById("pubhtml-cover-custom-img");V&&V.getAttribute("src")!==$&&(V.src=$);const F=document.getElementById("pubhtml-cover-custom-label");F&&(F.textContent=P)}_.disabled=!!I;const H=_.querySelector(".pubhtml-cover-upload-title");H&&(H.textContent=I?"\u0110ang l\u01B0u \u1EA3nh...":e.customCoverUrl?"\u0110\u1ED5i \u1EA3nh ri\xEAng":"+ Th\xEAm \u1EA3nh ri\xEAng")};let T="";try{typeof URL<"u"&&typeof URL.createObjectURL=="function"&&(T=URL.createObjectURL(i),e.customCoverPreview=T)}catch{}e.customCoverPreview&&b(e.customCoverPreview,"\u0110ang l\u01B0u \u1EA3nh...",!0,e.customCoverUrl);try{const{dataUrl:$,filename:P}=await Oe(i);if(e.customCoverPreview=$,b($,"\u0110ang l\u01B0u \u1EA3nh...",!0,e.customCoverUrl),T){const L=T;T="",setTimeout(()=>{try{URL.revokeObjectURL(L)}catch{}},300)}const I=await t.apiFetch("/api/upload",{method:"POST",body:{filename:P,dataUrl:$}}),E=q(I?.url);if(!I||!I.ok||!E)throw new Error(I?.error||"Kh\xF4ng th\u1EC3 t\u1EA3i \u1EA3nh b\xECa l\xEAn.");ce.set(E,$),e.customCoverUrl=Y(E)?E:"",e.cover=E,e.customCoverPreview=$,e.uploadingCover=!1,b($,"\u1EA2nh ri\xEAng",!1,E),t.showToast("\u0110\xE3 t\u1EA3i \u1EA3nh b\xECa ri\xEAng th\xE0nh c\xF4ng!","success")}catch($){if(T)try{URL.revokeObjectURL(T)}catch{}const P=e.customCoverUrl?de(e.customCoverUrl):"";e.customCoverPreview=P,e.uploadingCover=!1,b(P,"\u1EA2nh ri\xEAng",!1,e.customCoverUrl),t.showToast($?.message||"Kh\xF4ng th\u1EC3 t\u1EA3i \u1EA3nh b\xECa l\xEAn.","error")}});const le=document.getElementById("pubhtml-cancel-edit");le&&(le.onclick=()=>{ie(e,t),t.render()});const Z=document.getElementById("pubhtml-submit-btn");Z&&(Z.onclick=async()=>{if(e.saving)return;if(e.uploadingCover){t.showToast("\u1EA2nh b\xECa \u0111ang \u0111\u01B0\u1EE3c l\u01B0u l\xEAn m\xE1y ch\u1EE7, vui l\xF2ng \u0111\u1EE3i th\xEAm gi\xE2y l\xE1t.","warning");return}n();const i=String(e.title||"").trim();if(!i){t.showToast("Vui l\xF2ng nh\u1EADp ti\xEAu \u0111\u1EC1 hi\u1EC3n th\u1ECB tr\xEAn Trang ch\u1EE7.","warning"),document.getElementById("pubhtml-title")?.focus();return}if(i.length>160){t.showToast("Ti\xEAu \u0111\u1EC1 t\u1ED1i \u0111a 160 k\xFD t\u1EF1.","warning"),document.getElementById("pubhtml-title")?.focus();return}const c=T=>{e.statusText=T;const $=document.getElementById("pubhtml-status-text");$?$.textContent=T:t.render()};e.saving=!0,Z.disabled=!0;const g=Z.querySelector("span");g&&(g.textContent="\u0110ang l\u01B0u...");let b="";try{let T="",$="",P="",I="";const E=(F,x,G,Je)=>{c(`\u0110ang t\u1EA3i g\xF3i HTML (${G}/${Je} t\u1EC7p \xB7 \u0111\u1EE3t ${F}/${x})...`)};if(e.uploadMode==="file"&&e.pendingBundle&&!e.pendingBundle.error){c("\u0110ang t\u1EA3i file HTML l\xEAn m\xE1y ch\u1EE7...");const F=await t.uploadHtmlAppBundle(e.pendingBundle,E);T=F.url,$=F.appKey,b=F.appKey,P=e.pendingFileName||e.pendingBundle.fileName||`${Ee(i)}.html`,I=e.pendingFileSize||W(t,F.totalBytes||e.pendingBundle.totalBytes)}else if(e.uploadMode==="code"&&String(e.codeInput||"").trim()){c("\u0110ang \u0111\xF3ng g\xF3i v\xE0 t\u1EA3i m\xE3 HTML l\xEAn m\xE1y ch\u1EE7...");const F=`${Ee(i)}.html`,x=new File([e.codeInput],F,{type:"text/html"}),G=await t.prepareAndUploadHtmlFile(x,E);T=G.url,$=G.appKey,b=G.appKey,P=F,I=G.fileSize||W(t,x.size)}else if(e.editingId&&e.existingFile)T=e.existingFile,$=e.existingAppKey||Be(e.existingFile),P=e.pendingFileName||String(e.existingFile).split("/").pop()||"index.html",I=e.pendingFileSize||"";else{const F=e.uploadMode==="code"?"Vui l\xF2ng d\xE1n m\xE3 HTML tr\u01B0\u1EDBc khi \u0111\u0103ng.":e.pendingBundle?.error||"Vui l\xF2ng ch\u1ECDn file .html, .htm ho\u1EB7c .zip tr\u01B0\u1EDBc khi \u0111\u0103ng.";t.showToast(F,"warning"),e.saving=!1,e.statusText="",t.render();return}if(!T||!T.startsWith("/html-apps/")&&!T.startsWith("/html-docs/"))throw new Error("\u0110\u01B0\u1EDDng d\u1EABn file HTML sau khi t\u1EA3i l\xEAn kh\xF4ng h\u1EE3p l\u1EC7.");c("\u0110ang l\u01B0u v\xE0o Th\u01B0 vi\u1EC7n Trang ch\u1EE7...");const L=B(e.category)||ee(j(t)),y={title:i,category:L,categoryLabel:Te(t,L),tone:["crimson","cobalt","emerald"].includes(e.tone)?e.tone:"crimson",cover:q(e.cover)||ne,summary:String(e.summary||"").trim().slice(0,320),tags:Ne(e.tagsText),file:T,appKey:$,fileName:P,fileSize:I};e.editingId&&(y.id=e.editingId);const H=await t.apiFetch("/api/public-html/save",{method:"POST",body:y});if(!H||!H.ok)throw b&&typeof t.deleteHtmlAppBundle=="function"&&t.deleteHtmlAppBundle({appKey:b}).catch(()=>{}),new Error(H?.error||"Kh\xF4ng th\u1EC3 l\u01B0u m\u1EE5c HTML v\xE0o th\u01B0 vi\u1EC7n Trang ch\u1EE7.");const V=!!e.editingId;if(t.appState.data||(t.appState.data={}),Array.isArray(H.categories)&&(t.appState.data.publicHtmlCategories=H.categories),Array.isArray(H.items))t.appState.data.publicHtmlItems=H.items;else if(H.item){const F=X(t).filter(x=>String(x?.id||"")!==String(H.item.id||""));t.appState.data.publicHtmlItems=[H.item,...F]}ie(e,t),t.showToast(V?"\u0110\xE3 c\u1EADp nh\u1EADt m\u1EE5c HTML tr\xEAn Trang ch\u1EE7!":"\u0110\xE3 \u0111\u0103ng m\u1EE5c HTML l\xEAn Trang ch\u1EE7!","success"),t.render()}catch(T){b&&typeof t.deleteHtmlAppBundle=="function"&&t.deleteHtmlAppBundle({appKey:b}).catch(()=>{}),e.saving=!1,e.statusText="",t.showToast(T?.message||"C\xF3 l\u1ED7i x\u1EA3y ra khi l\u01B0u m\u1EE5c HTML.","error"),t.render()}});const J=document.getElementById("pubhtml-new-cat-input");J&&(J.oninput=()=>{e.newCatInput=J.value},J.onkeydown=i=>{i.key==="Enter"&&(i.preventDefault(),document.getElementById("pubhtml-add-cat-btn")?.click())});const w=document.getElementById("pubhtml-add-cat-btn");w&&(w.onclick=async()=>{if(e.catSaving)return;n();const i=String(e.newCatInput||"").trim();if(!i){t.showToast("Vui l\xF2ng nh\u1EADp t\xEAn ph\xE2n lo\u1EA1i m\u1EDBi.","warning"),document.getElementById("pubhtml-new-cat-input")?.focus();return}if(i.length>60){t.showToast("T\xEAn ph\xE2n lo\u1EA1i t\u1ED1i \u0111a 60 k\xFD t\u1EF1.","warning"),document.getElementById("pubhtml-new-cat-input")?.focus();return}e.catSaving=!0,t.render();try{const c=await a({label:i});e.newCatInput="",e.catSaving=!1,t.showToast(`\u0110\xE3 th\xEAm ph\xE2n lo\u1EA1i "${c.category?.label||i}".`,"success"),t.render()}catch(c){e.catSaving=!1,t.showToast(c?.message||"Kh\xF4ng th\u1EC3 th\xEAm ph\xE2n lo\u1EA1i m\u1EDBi.","error"),t.render()}}),document.querySelectorAll("[data-pubhtml-edit-cat]").forEach(i=>{i.onclick=()=>{if(e.catSaving)return;const c=B(i.getAttribute("data-pubhtml-edit-cat")),g=j(t).find(b=>b.id===c);g&&(n(),e.editingCatId=g.id,e.editingCatLabel=g.label,t.render(),setTimeout(()=>{const b=document.getElementById("pubhtml-edit-cat-input");b&&(b.focus(),typeof b.select=="function"&&b.select())},0))}});const U=document.getElementById("pubhtml-edit-cat-input");U&&(U.oninput=()=>{e.editingCatLabel=U.value},U.onkeydown=i=>{if(i.key==="Enter"){i.preventDefault();const c=U.getAttribute("data-pubhtml-edit-input")||e.editingCatId;document.querySelector(`[data-pubhtml-save-cat="${c}"]`)?.click()}else if(i.key==="Escape"){i.preventDefault();const c=U.getAttribute("data-pubhtml-edit-input")||e.editingCatId;document.querySelector(`[data-pubhtml-cancel-cat="${c}"]`)?.click()}}),document.querySelectorAll("[data-pubhtml-save-cat]").forEach(i=>{i.onclick=async()=>{if(e.catSaving)return;const c=B(i.getAttribute("data-pubhtml-save-cat"));if(!c)return;n();const g=String(e.editingCatLabel||"").trim();if(!g){t.showToast("T\xEAn ph\xE2n lo\u1EA1i kh\xF4ng \u0111\u01B0\u1EE3c \u0111\u1EC3 tr\u1ED1ng.","warning"),document.getElementById("pubhtml-edit-cat-input")?.focus();return}if(g.length>60){t.showToast("T\xEAn ph\xE2n lo\u1EA1i t\u1ED1i \u0111a 60 k\xFD t\u1EF1.","warning"),document.getElementById("pubhtml-edit-cat-input")?.focus();return}e.catSaving=!0,t.render();try{const b=await a({id:c,label:g});e.editingCatId="",e.editingCatLabel="",e.catSaving=!1,t.showToast(`\u0110\xE3 \u0111\u1ED5i t\xEAn th\xE0nh "${b.category?.label||g}".`,"success"),t.render()}catch(b){e.catSaving=!1,t.showToast(b?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ED5i t\xEAn ph\xE2n lo\u1EA1i.","error"),t.render()}}}),document.querySelectorAll("[data-pubhtml-cancel-cat]").forEach(i=>{i.onclick=()=>{n(),e.editingCatId="",e.editingCatLabel="",t.render()}}),document.querySelectorAll("[data-pubhtml-del-cat]").forEach(i=>{i.onclick=()=>{if(e.catSaving)return;const c=B(i.getAttribute("data-pubhtml-del-cat")),g=j(t);if(g.length<=1){t.showToast("C\u1EA7n gi\u1EEF l\u1EA1i \xEDt nh\u1EA5t 1 m\u1EE5c ph\xE2n lo\u1EA1i.","warning");return}const b=g.find(y=>y.id===c);if(!b)return;const $=g.filter(y=>y.id!==c)[0],I=X(t).filter(y=>B(y?.category)===c).length,E=I>0&&$?`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a ph\xE2n lo\u1EA1i "${b.label}"? ${I} m\u1EE5c hi\u1EC7n t\u1EA1i s\u1EBD t\u1EF1 \u0111\u1ED9ng chuy\u1EC3n sang "${$.label}".`:`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a ph\xE2n lo\u1EA1i "${b.label}" kh\xF4ng?`,L=async()=>{n(),e.catSaving=!0,t.render();try{const y=await t.apiFetch("/api/public-html/categories/delete",{method:"POST",body:{id:c}});if(!y||!y.ok)throw new Error(y?.error||"Kh\xF4ng th\u1EC3 x\xF3a ph\xE2n lo\u1EA1i n\xE0y.");Le(t,y);const H=j(t);e.category===c&&(e.category=ee(H)),e.filterCat===c&&(e.filterCat="all"),e.editingCatId===c&&(e.editingCatId="",e.editingCatLabel=""),e.catSaving=!1,t.showToast(`\u0110\xE3 x\xF3a ph\xE2n lo\u1EA1i "${b.label}".`,"success"),t.render()}catch(y){e.catSaving=!1,t.showToast(y?.message||"Kh\xF4ng th\u1EC3 x\xF3a ph\xE2n lo\u1EA1i n\xE0y.","error"),t.render()}};typeof t.openConfirmModal=="function"?t.openConfirmModal({title:"X\xE1c nh\u1EADn x\xF3a ph\xE2n lo\u1EA1i",message:E,confirmLabel:"X\xF3a ph\xE2n lo\u1EA1i",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:L}):typeof t.confirmAction=="function"?Promise.resolve(t.confirmAction(E)).then(y=>{y&&L()}):N.confirm(E)&&L()}});const ye=document.getElementById("pubhtml-search");ye&&(ye.oninput=()=>{e.searchQuery=ye.value;const i=document.getElementById("pubhtml-item-list");i&&(i.innerHTML=Fe(t,X(t),e),Me(t,i))});const qe=document.getElementById("pubhtml-toggle-cat-mgr");qe&&(qe.onclick=()=>{n(),e.catMgrExpanded=!e.catMgrExpanded,t.render()});const se=document.getElementById("pubhtml-cat-mgr-search");se&&(se.oninput=()=>{e.catMgrSearch=se.value;const i=K(se.value);document.querySelectorAll(".pubhtml-cat-chips .pubhtml-cat-chip").forEach(c=>{if(c.classList.contains("is-editing")){c.hidden=!1;return}const g=c.getAttribute("data-cat-chip-label")||c.textContent||"";c.hidden=!!(i&&!K(g).includes(i))})});const oe=document.getElementById("pubhtml-filter-picker-toggle");oe&&(oe.onclick=i=>{i.stopPropagation(),e.filterPickerOpen=!e.filterPickerOpen;const c=oe.closest(".pubhtml-cat-picker");if(c&&(c.classList.toggle("is-open",e.filterPickerOpen),oe.setAttribute("aria-expanded",e.filterPickerOpen?"true":"false"),e.filterPickerOpen)){const g=document.getElementById("pubhtml-filter-picker-search");g&&setTimeout(()=>g.focus(),20)}});const re=document.getElementById("pubhtml-filter-picker-search");re&&(re.oninput=()=>{e.filterPickerSearch=re.value;const i=K(re.value);let c=0;document.querySelectorAll(".pubhtml-cat-grid .pubhtml-cat-opt").forEach(b=>{const T=b.getAttribute("data-pubhtml-opt-label")||b.textContent||"",$=!i||K(T).includes(i);b.hidden=!$,$&&(c+=1)});const g=document.getElementById("pubhtml-filter-picker-empty");g&&(g.hidden=c>0)}),document.querySelectorAll("[data-pubhtml-filter]").forEach(i=>{i.onclick=()=>{const c=i.getAttribute("data-pubhtml-filter")||"";if(new Set(["all",...j(t).map(b=>b.id)]).has(c)){if(e.filterPickerOpen=!1,e.filterCat===c){const b=document.querySelector(".pubhtml-cat-picker");b&&b.classList.remove("is-open");return}n(),e.filterCat=c,t.render()}}});const De=i=>{const c=document.querySelector(".pubhtml-cat-picker.is-open");if(c&&(!i.target||!i.target.closest(".pubhtml-cat-picker"))){e.filterPickerOpen=!1,c.classList.remove("is-open");const g=document.getElementById("pubhtml-filter-picker-toggle");g&&g.setAttribute("aria-expanded","false")}};document.removeEventListener("click",N.__msMaiPubHtmlOutsidePicker),N.__msMaiPubHtmlOutsidePicker=De,document.addEventListener("click",De),Me(t,document.getElementById("pubhtml-item-list")),document.querySelectorAll("[data-pubhtml-section]").forEach(i=>{i.onclick=()=>{const c=i.getAttribute("data-pubhtml-section");(c==="html"||c==="docs")&&(e.activeSection=c,t.render())}}),e.activeSection==="docs"&&Ze(t,e)}function Pe(t){return String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").trim()}function fe(t){t.editingId="",t.title="",t.category=t.categories[0]?.id||"tai-lieu-hoc-tap",t.summary="",t.fileUrl="",t.fileName="",t.fileSize="",t.fileType=""}async function He(t,e=!1){const a=te(t).docs;if(a.loading&&!e)return;const r=++ge;a.loading=!0,a.error="",t.render();try{const o=await t.apiFetch("/api/public/docs",{method:"GET"});if(r!==ge)return;if(!o||!o.ok)throw new Error(o?.error||"Kh\xF4ng th\u1EC3 t\u1EA3i danh s\xE1ch t\xE0i li\u1EC7u.");a.categories=Array.isArray(o.categories)&&o.categories.length?o.categories:he.map(s=>({...s})),a.items=Array.isArray(o.items)?o.items:[],a.reactions=o.reactions&&typeof o.reactions=="object"?o.reactions:{},!a.categories.some(s=>s.id===a.category)&&a.categories[0]&&(a.category=a.categories[0].id),a.loadedOnce=!0,a.loading=!1,a.error=""}catch(o){if(r!==ge)return;a.loading=!1,a.loadedOnce=!0,a.error=o?.message||"L\u1ED7i t\u1EA3i d\u1EEF li\u1EC7u t\xE0i li\u1EC7u."}t.render()}function Xe(t){return new Promise((e,n)=>{const a=new FileReader;a.onerror=()=>n(new Error("Kh\xF4ng th\u1EC3 \u0111\u1ECDc t\u1EC7p \u0111\xE3 ch\u1ECDn.")),a.onload=()=>e(String(a.result||"")),a.readAsDataURL(t)})}async function ve(t,e){const a=te(t).docs;if(!e)return;const r=(e.name.match(/\.[^.]+$/)?.[0]||"").toLowerCase();if(!Se.has(r)){t.showToast("Ch\u1EC9 h\u1ED7 tr\u1EE3 file PDF, Word (.doc, .docx), h\xECnh \u1EA3nh (PNG, JPG, WEBP, GIF) ho\u1EB7c PPT/Excel.","error");return}if(e.size>15*1024*1024){t.showToast("Dung l\u01B0\u1EE3ng t\u1EC7p v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 15 MB.","error");return}a.uploadingFile=!0,t.render();try{const o=await Xe(e),s=await t.apiFetch("/api/upload",{method:"POST",body:{filename:e.name,dataUrl:o}});if(!s||!s.ok||!s.url)throw new Error(s?.error||"Kh\xF4ng th\u1EC3 t\u1EA3i t\u1EC7p l\xEAn m\xE1y ch\u1EE7.");a.fileUrl=String(s.url).trim(),a.fileName=e.name,a.fileSize=W(t,e.size),a.fileType=r===".pdf"?"PDF":r===".doc"||r===".docx"?"WORD":[".png",".jpg",".jpeg",".webp",".gif"].includes(r)?"IMAGE":"OTHER",String(a.title||"").trim()||(a.title=Ae(t,e.name)),t.showToast(`\u0110\xE3 t\u1EA3i "${e.name}" l\xEAn! H\xE3y b\u1EA5m \u0110\u0103ng l\xEAn m\u1EE5c T\xE0i li\u1EC7u.`,"success")}catch(o){t.showToast(o?.message||"L\u1ED7i khi t\u1EA3i t\u1EC7p l\xEAn.","error")}finally{a.uploadingFile=!1,t.render()}}function Qe(t,e){const n=e.docs;!n.loadedOnce&&!n.loading&&setTimeout(()=>He(t,!1),0);const a=n.items.length,r=n.categories.length;let o=0;for(const d of n.items){const k=n.reactions[d.id];k&&Number(k.total)>0&&(o+=Number(k.total))}const s=Pe(n.searchQuery),p=n.items.filter(d=>n.filterCat!=="all"&&d.category!==n.filterCat?!1:s?Pe([d.title,d.fileName,d.categoryLabel,d.summary,d.fileType].join(" ")).includes(s):!0),C=!!n.editingId,v=n.fileType==="PDF"?"PDF":n.fileType==="WORD"?"WORD":n.fileType==="IMAGE"?"\u1EA2NH":"FILE";return`
      <div class="pubdocs-wrap space-y-4">
        <section class="mob-kpi-strip mob-kpi-3 pubhtml-kpi-strip grid grid-cols-3 gap-3" aria-label="Th\u1ED1ng k\xEA T\xE0i li\u1EC7u">
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted truncate">T\u1ED5ng file t\xE0i li\u1EC7u</div>
            <div class="text-lg sm:text-2xl font-black text-ink-navy font-display tabular-nums mt-1">${a}</div>
          </div>
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted truncate">Ph\xE2n lo\u1EA1i t\xE0i li\u1EC7u</div>
            <div class="text-lg sm:text-2xl font-black text-brand-red font-display tabular-nums mt-1">${r}</div>
          </div>
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted truncate">L\u01B0\u1EE3t th\u1EA3 c\u1EA3m x\xFAc</div>
            <div class="text-lg sm:text-2xl font-black text-emerald-700 font-display tabular-nums mt-1">${o}</div>
          </div>
        </section>

        <div id="pubdocs-editor-card" class="surface-panel p-5 sm:p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="text-base sm:text-lg font-extrabold text-ink-navy">
                ${C?"Ch\u1EC9nh s\u1EEDa T\xE0i li\u1EC7u c\xF4ng khai":"\u0110\u0103ng file PDF, Word, H\xECnh \u1EA3nh l\xEAn m\u1EE5c T\xE0i li\u1EC7u"}
              </h2>
              <p class="text-xs text-ink-muted mt-0.5">M\u1ECDi t\u1EC7p c\xF4 \u0111\u0103ng t\u1EA1i \u0111\xE2y s\u1EBD hi\u1EC3n th\u1ECB ngay tr\xEAn trang T\xE0i li\u1EC7u c\xF4ng khai \u0111\u1EC3 h\u1ECDc sinh xem ho\u1EB7c t\u1EA3i v\u1EC1.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <a href="/tu-hoc" target="_blank" rel="noopener" class="mat-secondary-pill-btn">Xem trang T\xE0i li\u1EC7u \u2197</a>
              <button type="button" id="btn-pubdocs-refresh" class="mat-secondary-pill-btn cursor-pointer" ${n.loading?"disabled":""}>
                ${n.loading?"\u0110ang t\u1EA3i...":"L\xE0m m\u1EDBi"}
              </button>
              ${C?'<button type="button" id="btn-pubdocs-cancel-edit" class="mat-secondary-pill-btn cursor-pointer">H\u1EE7y s\u1EEDa</button>':""}
            </div>
          </div>

          <input id="pubdocs-file-input" type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.png,.jpg,.jpeg,.webp,.gif" class="sr-only" />
          <label for="pubdocs-file-input" id="pubdocs-dropzone" class="coladmin-dropzone block cursor-pointer">
            ${n.uploadingFile?'<div class="coladmin-drop-empty"><strong class="text-sm text-ink-navy">\u0110ang t\u1EA3i file l\xEAn m\xE1y ch\u1EE7...</strong></div>':n.fileUrl?`
                  <div class="flex flex-wrap items-center justify-between gap-3">
                    <div class="flex items-center gap-3 min-w-0">
                      ${n.fileType==="IMAGE"?`<img src="${l(t,n.fileUrl)}" alt="" class="w-16 h-12 rounded-lg object-cover border border-slate-200 shrink-0" />`:`<span class="pubdocs-badge pubdocs-badge--${n.fileType.toLowerCase()}">${l(t,v)}</span>`}
                      <div class="min-w-0">
                        <div class="text-sm font-extrabold text-ink-navy truncate">${l(t,n.fileName||"T\u1EC7p \u0111\xE3 t\u1EA3i")}</div>
                        <div class="text-xs text-ink-muted">${n.fileSize?`${l(t,n.fileSize)} \xB7 `:""}\u0110\xE3 s\u1EB5n s\xE0ng \u2713 \xB7 B\u1EA5m v\xE0o khung \u0111\u1EC3 \u0111\u1ED5i file kh\xE1c</div>
                      </div>
                    </div>
                    <a href="${l(t,n.fileUrl)}" target="_blank" rel="noopener" class="mat-secondary-pill-btn" onclick="event.stopPropagation()">M\u1EDF th\u1EED \u2197</a>
                  </div>
                `:`
                  <div class="coladmin-drop-empty">
                    <span class="text-2xl" aria-hidden="true">\u{1F4C4}</span>
                    <div class="text-xs sm:text-sm font-bold text-ink-navy">Ch\u1ECDn ho\u1EB7c k\xE9o th\u1EA3 file PDF, Word (.doc/.docx), H\xECnh \u1EA3nh (.jpg, .png, .webp)</div>
                    <div class="text-xs text-ink-muted">Dung l\u01B0\u1EE3ng t\u1ED1i \u0111a 15 MB m\u1ED7i t\u1EC7p.</div>
                  </div>
                `}
          </label>

          <div class="coladmin-form-grid">
            <label class="space-y-1">
              <span class="text-xs font-bold text-ink-navy block">T\xEAn t\xE0i li\u1EC7u hi\u1EC3n th\u1ECB *</span>
              <input id="pubdocs-title-input" type="text" value="${l(t,n.title)}" maxlength="160" placeholder="VD: \u0110\u1EC1 c\u01B0\u01A1ng \xF4n t\u1EADp H\u1ECDc k\u1EF3 1 (PDF)" class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm" />
            </label>

            <label class="space-y-1">
              <span class="text-xs font-bold text-ink-navy block">Ph\xE2n lo\u1EA1i</span>
              <select id="pubdocs-cat-select" class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm">
                ${n.categories.map(d=>`<option value="${l(t,d.id)}" ${n.category===d.id?"selected":""}>${l(t,d.label)}</option>`).join("")}
              </select>
            </label>
          </div>

          <label class="space-y-1 block">
            <span class="text-xs font-bold text-ink-navy block">M\xF4 t\u1EA3 ng\u1EAFn (kh\xF4ng b\u1EAFt bu\u1ED9c)</span>
            <input id="pubdocs-summary-input" type="text" value="${l(t,n.summary)}" maxlength="320" placeholder="Ghi ch\xFA ng\u1EAFn cho h\u1ECDc sinh (VD: File PDF g\u1ED3m 20 trang k\xE8m \u0111\xE1p \xE1n)..." class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm" />
          </label>

          <div class="flex justify-end">
            <button type="button" id="btn-pubdocs-save" class="btn-cobalt px-6 py-2.5 min-h-[44px] rounded-full text-xs sm:text-sm font-bold cursor-pointer" ${n.saving||n.uploadingFile?"disabled":""}>
              ${n.saving?"\u0110ang l\u01B0u...":C?"L\u01B0u thay \u0111\u1ED5i":"\u0110\u0103ng l\xEAn m\u1EE5c T\xE0i li\u1EC7u"}
            </button>
          </div>
        </div>

        <div class="surface-panel p-5 sm:p-6 space-y-3">
          <h3 class="text-sm sm:text-base font-extrabold text-ink-navy">Qu\u1EA3n l\xFD ph\xE2n lo\u1EA1i T\xE0i li\u1EC7u (${r})</h3>
          <div class="flex flex-col sm:flex-row gap-2">
            <input id="pubdocs-new-cat-input" type="text" value="${l(t,n.newCatLabel)}" maxlength="60" placeholder="T\xEAn ph\xE2n lo\u1EA1i m\u1EDBi (VD: S\u01A1 \u0111\u1ED3 t\u01B0 duy)..." class="flex-1 px-3.5 py-2 min-h-[42px] rounded-xl border border-slate-200 bg-white text-sm" />
            <button type="button" id="btn-pubdocs-add-cat" class="btn-cobalt px-5 py-2 min-h-[42px] rounded-full text-xs font-bold shrink-0 cursor-pointer" ${n.savingCat?"disabled":""}>+ Th\xEAm ph\xE2n lo\u1EA1i</button>
          </div>
          <div class="flex flex-wrap gap-2 pt-1">
            ${n.categories.map(d=>n.renamingCatId===d.id?`
                    <div class="coladmin-cat-chip is-editing">
                      <input id="pubdocs-rename-cat-input" type="text" value="${l(t,n.renamingCatLabel)}" maxlength="60" class="px-2 py-1 text-xs rounded-lg border border-slate-300 bg-white" />
                      <button type="button" id="btn-pubdocs-save-rename-cat" class="text-xs font-bold text-cobalt cursor-pointer">L\u01B0u</button>
                      <button type="button" id="btn-pubdocs-cancel-rename-cat" class="text-xs font-semibold text-ink-muted cursor-pointer">H\u1EE7y</button>
                    </div>
                  `:`
                  <div class="coladmin-cat-chip">
                    <span class="font-bold text-ink-navy">${l(t,d.label)}</span>
                    <span class="coladmin-cat-count">${Number(d.count||0)}</span>
                    <button type="button" data-pubdocs-rename-cat="${l(t,d.id)}" class="coladmin-cat-act cursor-pointer">S\u1EEDa</button>
                    ${n.categories.length>1?`<button type="button" data-pubdocs-delete-cat="${l(t,d.id)}" class="coladmin-cat-act is-danger cursor-pointer">X\xF3a</button>`:""}
                  </div>
                `).join("")}
          </div>
        </div>

        <div class="surface-panel p-5 sm:p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <h3 class="text-sm sm:text-base font-extrabold text-ink-navy">\u0110ang hi\u1EC3n th\u1ECB tr\xEAn m\u1EE5c T\xE0i li\u1EC7u (${a})</h3>
            <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <select id="pubdocs-filter-cat" class="px-3 py-2 min-h-[40px] rounded-xl border border-slate-200 bg-white text-xs sm:text-sm">
                <option value="all" ${n.filterCat==="all"?"selected":""}>T\u1EA5t c\u1EA3 (${a})</option>
                ${n.categories.map(d=>`<option value="${l(t,d.id)}" ${n.filterCat===d.id?"selected":""}>${l(t,d.label)} (${Number(d.count||0)})</option>`).join("")}
              </select>
              <input id="pubdocs-search" type="search" value="${l(t,n.searchQuery)}" placeholder="T\xECm t\xEAn t\xE0i li\u1EC7u, file..." class="flex-1 sm:w-52 px-3 py-2 min-h-[40px] rounded-xl border border-slate-200 bg-white text-xs sm:text-sm" />
            </div>
          </div>

          ${n.error?`<div class="p-3.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-800 text-xs font-semibold">${l(t,n.error)}</div>`:""}

          ${p.length===0?`
                <div class="p-6 text-center rounded-2xl border border-dashed border-slate-200 text-xs sm:text-sm text-ink-muted">
                  ${a===0?"Ch\u01B0a c\xF3 file PDF, Word ho\u1EB7c h\xECnh \u1EA3nh n\xE0o \u0111\u01B0\u1EE3c \u0111\u0103ng. C\xF4 ch\u1ECDn t\u1EC7p ph\xEDa tr\xEAn \u0111\u1EC3 \u0111\u0103ng l\xEAn m\u1EE5c T\xE0i li\u1EC7u nh\xE9!":"Kh\xF4ng t\xECm th\u1EA5y t\xE0i li\u1EC7u kh\u1EDBp v\u1EDBi b\u1ED9 l\u1ECDc."}
                </div>
              `:`
                <div class="space-y-3">
                  ${p.map(d=>{const k=String(d.fileType||"other").toLowerCase();return`
                        <div class="coladmin-item-row">
                          ${d.fileType==="IMAGE"?`<img src="${l(t,d.fileUrl)}" alt="" class="coladmin-item-thumb" />`:`<div class="pubdocs-item-type-box is-${k}">${l(t,d.fileType||"FILE")}</div>`}
                          <div class="coladmin-item-main">
                            <div class="flex flex-wrap items-center gap-2">
                              <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-sky-100 text-sky-900">${l(t,d.categoryLabel||"T\xE0i li\u1EC7u")}</span>
                              <span class="text-[11px] font-semibold text-ink-muted">${l(t,d.fileName||"")}${d.fileSize?` \xB7 ${l(t,d.fileSize)}`:""}</span>
                            </div>
                            <div class="text-sm sm:text-base font-extrabold text-ink-navy mt-1">${l(t,d.title)}</div>
                            ${d.summary?`<p class="text-xs text-ink-muted mt-0.5">${l(t,d.summary)}</p>`:""}
                          </div>
                          <div class="coladmin-item-actions">
                            <a href="${l(t,d.fileUrl)}" target="_blank" rel="noopener" class="mat-secondary-pill-btn">Xem \u2197</a>
                            <button type="button" data-pubdocs-edit="${l(t,d.id)}" class="mat-secondary-pill-btn cursor-pointer">S\u1EEDa</button>
                            <button type="button" data-pubdocs-delete="${l(t,d.id)}" class="mat-secondary-pill-btn is-danger cursor-pointer">X\xF3a</button>
                          </div>
                        </div>
                      `}).join("")}
                </div>
              `}
        </div>
      </div>
    `}function Ze(t,e){const n=e.docs,a=document.getElementById("btn-pubdocs-refresh");a&&(a.onclick=()=>He(t,!0));const r=document.getElementById("btn-pubdocs-cancel-edit");r&&(r.onclick=()=>{fe(n),t.render()});const o=document.getElementById("pubdocs-file-input");o&&(o.onchange=()=>{const h=o.files?.[0];h&&ve(t,h),o.value=""});const s=document.getElementById("pubdocs-dropzone");s&&(s.ondragover=h=>{h.preventDefault(),s.classList.add("is-dragover")},s.ondragleave=()=>s.classList.remove("is-dragover"),s.ondrop=h=>{h.preventDefault(),s.classList.remove("is-dragover");const u=h.dataTransfer?.files?.[0];u&&ve(t,u)});const p=(h,u)=>{const f=document.getElementById(h);f&&(f.oninput=m=>{n[u]=m.target.value})};p("pubdocs-title-input","title"),p("pubdocs-summary-input","summary"),p("pubdocs-new-cat-input","newCatLabel");const C=document.getElementById("pubdocs-cat-select");C&&(C.onchange=h=>{n.category=h.target.value});const v=document.getElementById("btn-pubdocs-save");v&&(v.onclick=async()=>{const h=String(n.title||"").trim();if(!h){t.showToast("Vui l\xF2ng nh\u1EADp t\xEAn t\xE0i li\u1EC7u hi\u1EC3n th\u1ECB.","warning"),document.getElementById("pubdocs-title-input")?.focus();return}if(!n.fileUrl){t.showToast("Vui l\xF2ng t\u1EA3i file PDF, Word ho\u1EB7c h\xECnh \u1EA3nh tr\u01B0\u1EDBc khi \u0111\u0103ng.","warning");return}n.saving=!0,t.render();try{const u=n.categories.find(Q=>Q.id===n.category)||n.categories[0],f=await t.apiFetch("/api/public-docs/save",{method:"POST",body:{id:n.editingId||"",title:h,category:u?.id||"tai-lieu-hoc-tap",categoryLabel:u?.label||"T\xE0i li\u1EC7u h\u1ECDc t\u1EADp",summary:n.summary,fileUrl:n.fileUrl,fileName:n.fileName,fileSize:n.fileSize}});if(!f||!f.ok)throw new Error(f?.error||"Kh\xF4ng th\u1EC3 l\u01B0u t\xE0i li\u1EC7u.");Array.isArray(f.categories)&&(n.categories=f.categories),Array.isArray(f.items)&&(n.items=f.items);const m=!!n.editingId;fe(n),t.showToast(m?"\u0110\xE3 c\u1EADp nh\u1EADt t\xE0i li\u1EC7u!":"\u0110\xE3 \u0111\u0103ng l\xEAn m\u1EE5c T\xE0i li\u1EC7u!","success")}catch(u){t.showToast(u?.message||"L\u1ED7i khi l\u01B0u t\xE0i li\u1EC7u.","error")}finally{n.saving=!1,t.render()}});const d=document.getElementById("btn-pubdocs-add-cat"),k=document.getElementById("pubdocs-new-cat-input"),S=async()=>{const h=String(n.newCatLabel||"").trim();if(!h){t.showToast("Vui l\xF2ng nh\u1EADp t\xEAn ph\xE2n lo\u1EA1i m\u1EDBi.","warning"),k?.focus();return}n.savingCat=!0,t.render();try{const u=await t.apiFetch("/api/public-docs/categories/save",{method:"POST",body:{label:h}});if(!u||!u.ok)throw new Error(u?.error||"Kh\xF4ng th\u1EC3 th\xEAm ph\xE2n lo\u1EA1i.");Array.isArray(u.categories)&&(n.categories=u.categories),Array.isArray(u.items)&&(n.items=u.items),u.category?.id&&(n.category=u.category.id),n.newCatLabel="",t.showToast(`\u0110\xE3 th\xEAm ph\xE2n lo\u1EA1i "${h}"!`,"success")}catch(u){t.showToast(u?.message||"Kh\xF4ng th\u1EC3 th\xEAm ph\xE2n lo\u1EA1i.","error")}finally{n.savingCat=!1,t.render()}};d&&(d.onclick=S),k&&(k.onkeydown=h=>{h.key==="Enter"&&(h.preventDefault(),S())}),document.querySelectorAll("[data-pubdocs-rename-cat]").forEach(h=>{h.onclick=()=>{const u=h.getAttribute("data-pubdocs-rename-cat")||"",f=n.categories.find(m=>m.id===u);f&&(n.renamingCatId=f.id,n.renamingCatLabel=f.label,t.render(),setTimeout(()=>document.getElementById("pubdocs-rename-cat-input")?.focus(),0))}});const M=document.getElementById("pubdocs-rename-cat-input");M&&(M.oninput=h=>{n.renamingCatLabel=h.target.value});const D=document.getElementById("btn-pubdocs-cancel-rename-cat");D&&(D.onclick=()=>{n.renamingCatId="",n.renamingCatLabel="",t.render()});const A=document.getElementById("btn-pubdocs-save-rename-cat");A&&(A.onclick=async()=>{const h=String(n.renamingCatLabel||"").trim();if(!(!h||!n.renamingCatId)){n.savingCat=!0,t.render();try{const u=await t.apiFetch("/api/public-docs/categories/save",{method:"POST",body:{id:n.renamingCatId,label:h}});if(!u||!u.ok)throw new Error(u?.error||"Kh\xF4ng th\u1EC3 \u0111\u1ED5i t\xEAn ph\xE2n lo\u1EA1i.");Array.isArray(u.categories)&&(n.categories=u.categories),Array.isArray(u.items)&&(n.items=u.items),n.renamingCatId="",n.renamingCatLabel="",t.showToast("\u0110\xE3 c\u1EADp nh\u1EADt t\xEAn ph\xE2n lo\u1EA1i.","success")}catch(u){t.showToast(u?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ED5i t\xEAn ph\xE2n lo\u1EA1i.","error")}finally{n.savingCat=!1,t.render()}}}),document.querySelectorAll("[data-pubdocs-delete-cat]").forEach(h=>{h.onclick=async()=>{const u=h.getAttribute("data-pubdocs-delete-cat")||"",f=n.categories.find(m=>m.id===u);if(f&&N.confirm(`X\xF3a ph\xE2n lo\u1EA1i "${f.label}"? C\xE1c t\xE0i li\u1EC7u thu\u1ED9c ph\xE2n lo\u1EA1i n\xE0y s\u1EBD chuy\u1EC3n sang ph\xE2n lo\u1EA1i kh\xE1c.`))try{const m=await t.apiFetch("/api/public-docs/categories/delete",{method:"POST",body:{id:u}});if(!m||!m.ok)throw new Error(m?.error||"Kh\xF4ng th\u1EC3 x\xF3a ph\xE2n lo\u1EA1i.");Array.isArray(m.categories)&&(n.categories=m.categories),Array.isArray(m.items)&&(n.items=m.items),n.filterCat===u&&(n.filterCat="all"),n.category===u&&n.categories[0]&&(n.category=n.categories[0].id),t.showToast("\u0110\xE3 x\xF3a ph\xE2n lo\u1EA1i.","info"),t.render()}catch(m){t.showToast(m?.message||"Kh\xF4ng th\u1EC3 x\xF3a ph\xE2n lo\u1EA1i.","error")}}});const O=document.getElementById("pubdocs-filter-cat");O&&(O.onchange=h=>{n.filterCat=h.target.value||"all",t.render()});const z=document.getElementById("pubdocs-search");z&&(z.oninput=h=>{n.searchQuery=h.target.value,t.render(),setTimeout(()=>{const u=document.getElementById("pubdocs-search");if(u){u.focus();const f=u.value.length;try{u.setSelectionRange(f,f)}catch{}}},0)}),document.querySelectorAll("[data-pubdocs-edit]").forEach(h=>{h.onclick=()=>{const u=h.getAttribute("data-pubdocs-edit"),f=n.items.find(m=>m.id===u);f&&(n.editingId=f.id,n.title=f.title||"",n.category=f.category||n.categories[0]?.id||"tai-lieu-hoc-tap",n.summary=f.summary||"",n.fileUrl=f.fileUrl||"",n.fileName=f.fileName||"",n.fileSize=f.fileSize||"",n.fileType=f.fileType||"",t.render(),setTimeout(()=>{document.getElementById("pubdocs-editor-card")?.scrollIntoView({behavior:"smooth",block:"start"})},20))}}),document.querySelectorAll("[data-pubdocs-delete]").forEach(h=>{h.onclick=async()=>{const u=h.getAttribute("data-pubdocs-delete"),f=n.items.find(m=>m.id===u);if(f&&N.confirm(`X\xF3a t\xE0i li\u1EC7u "${f.title}"?`))try{const m=await t.apiFetch("/api/public-docs/delete",{method:"POST",body:{id:u}});if(!m||!m.ok)throw new Error(m?.error||"Kh\xF4ng th\u1EC3 x\xF3a t\xE0i li\u1EC7u.");Array.isArray(m.categories)&&(n.categories=m.categories),Array.isArray(m.items)&&(n.items=m.items),n.editingId===u&&fe(n),t.showToast("\u0110\xE3 x\xF3a t\xE0i li\u1EC7u.","info"),t.render()}catch(m){t.showToast(m?.message||"L\u1ED7i khi x\xF3a t\xE0i li\u1EC7u.","error")}}})}N.MS_MAI_PUBLIC_HTML_STUDIO={createInitialState:be,render:Ve,bindEvents:We,normalizeCoverUrl:q}})(window);
