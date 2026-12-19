(function(O){"use strict";const te="/assets/cover-speak-english.webp",ve=[{path:"/assets/cover-speak-english.webp",label:"Giao ti\u1EBFp English"},{path:"/assets/cover-french.webp",label:"Ti\u1EBFng Ph\xE1p"},{path:"/assets/cover-cambridge-cefr.webp",label:"Cambridge A1\u2013C2"},{path:"/assets/cover-deutsch.webp",label:"Ti\u1EBFng \u0110\u1EE9c"},{path:"/assets/cover-ielts.webp",label:"Luy\u1EC7n thi IELTS"},{path:"/assets/cover-toeic.webp",label:"Luy\u1EC7n thi TOEIC"},{path:"/assets/cover-global-success.webp",label:"Global Success"},{path:"/assets/cover-students-class.webp",label:"L\u1EDBp h\u1ECDc sinh \u0111\u1ED9ng"},{path:"/assets/card-html-game.svg",label:"Game t\u01B0\u01A1ng t\xE1c"},{path:"/assets/card-vocab-flashcard.svg",label:"T\u1EEB v\u1EF1ng"},{path:"/assets/card-grammar-notebook.svg",label:"Ng\u1EEF ph\xE1p"},{path:"/assets/card-listening-audio.svg",label:"Luy\u1EC7n nghe"},{path:"/assets/card-exam-reading.svg",label:"Luy\u1EC7n \u0111\u1EC1"},{path:"/assets/card-sky-emerald-pattern.svg",label:"Xanh ng\u1ECDc"},{path:"/assets/card-gold-orange-pattern.svg",label:"V\xE0ng cam"},{path:"/assets/card-pink-plum-pattern.svg",label:"H\u1ED3ng m\u1EADn"}],ke=new Set(ve.map(t=>t.path)),Ce=/^\/uploads\/[a-zA-Z0-9._-]+\.(?:png|jpe?g|webp|gif)$/i,re=new Map;function ce(t){const e=z(t);return e&&re.has(e)?re.get(e):e||""}function z(t){let e=String(t||"").trim();if(!e||e.includes("\\")||e.includes("..")||/[\x00-\x1f]/.test(e))return"";const n=O&&O.location&&typeof O.location.origin=="string"?O.location.origin:"";if(n&&n!=="null"&&e.startsWith(n+"/")&&(e=e.slice(n.length)),/^\/\//.test(e)||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(e))return"";const a=e.split(/[?#]/)[0].trim();if(!a)return"";const s="/"+a.replace(/^\/+/,"");return ke.has(s)||Ce.test(s)?s:""}function Ye(t){return!!z(t)}function J(t){const e=z(t);return!!(e&&!ke.has(e)&&Ce.test(e))}function De(t){return new Promise((e,n)=>{const a=new FileReader;a.onerror=()=>n(new Error("Kh\xF4ng th\u1EC3 \u0111\u1ECDc file \u1EA3nh \u0111\xE3 ch\u1ECDn.")),a.onload=()=>{const s=String(a.result||""),c=new Image;c.onerror=()=>n(new Error("File \u1EA3nh kh\xF4ng h\u1EE3p l\u1EC7 ho\u1EB7c b\u1ECB h\u1ECFng.")),c.onload=()=>{try{let v=c.naturalWidth||960,f=c.naturalHeight||600;const d=Math.min(1,960/v,600/f),k=Math.max(1,Math.round(v*d)),w=Math.max(1,Math.round(f*d)),L=document.createElement("canvas");L.width=k,L.height=w;const P=L.getContext("2d");if(!P){e({dataUrl:s,filename:t.name||"cover.png"});return}P.drawImage(c,0,0,k,w);const E=L.toDataURL("image/webp",.82);if(E.startsWith("data:image/webp")){e({dataUrl:E,filename:"cover.webp"});return}const A=L.toDataURL("image/jpeg",.88);e({dataUrl:A,filename:"cover.jpg"})}catch{e({dataUrl:s,filename:t.name||"cover.png"})}},c.src=s},a.readAsDataURL(t)})}const de=[{id:"game",label:"Game vui"},{id:"doc",label:"T\xE0i li\u1EC7u"}];function ue(t){const e=String(t||"").trim().slice(0,60);return/^game\s+vui\s+html5?$/i.test(e)?"Game vui":/^tài\s+liệu\s+html5?$/i.test(e)?"T\xE0i li\u1EC7u":e}function Oe(t){const e=String(t||"").trim().slice(0,40);return/^html5?\s+tương\s+tác$/i.test(e)?"T\u01B0\u01A1ng t\xE1c":e}const ze=/^[a-z0-9][a-z0-9_-]{0,47}$/;let pe=null,$e=0;function I(t){const e=String(t||"").trim().toLowerCase().replace(/[^a-z0-9_-]/g,"");return!e||e==="all"||e==="soon"||!ze.test(e)?"":e}function ne(t){return t==="game"?"Game vui":t==="doc"?"T\xE0i li\u1EC7u":t||"T\xE0i li\u1EC7u"}function U(t){const e=t?.appState?.data?.publicHtmlCategories,n=Array.isArray(e)&&e.length>0?e:de,a=[],s=new Set;return n.forEach(o=>{if(!o||typeof o!="object")return;const b=I(o.id);if(!b||s.has(b))return;s.add(b);const v=ue(o.label)||ne(b);a.push({id:b,label:v})}),a.length===0&&de.forEach(o=>{s.add(o.id),a.push({...o})}),x(t).forEach(o=>{if(!o||typeof o!="object")return;const b=I(o.category);if(!b||s.has(b))return;s.add(b);const v=ue(o.categoryLabel)||ne(b);a.push({id:b,label:v})}),a.sort((o,b)=>String(o.label||"").localeCompare(String(b.label||""),"vi",{sensitivity:"base",numeric:!0})),a}function we(t,e,n){const a=I(e),c=U(t).find(b=>b.id===a);if(c&&c.label)return c.label;const o=String(n||"").trim().slice(0,60);return o||ne(a||"doc")}function Y(t){if(!Array.isArray(t)||t.length===0)return"game";const e=t.find(n=>n.id==="game");return e?e.id:t[0].id}const me=[{id:"tai-lieu-hoc-tap",label:"T\xE0i li\u1EC7u h\u1ECDc t\u1EADp",count:0},{id:"de-on-tap",label:"\u0110\u1EC1 \xF4n t\u1EADp",count:0},{id:"ngu-phap-tu-vung",label:"Ng\u1EEF ph\xE1p & T\u1EEB v\u1EF1ng",count:0}],Se=new Set([".pdf",".doc",".docx",".ppt",".pptx",".xls",".xlsx",".png",".jpg",".jpeg",".webp",".gif"]);let he=0;function Te(){return{loading:!1,loadedOnce:!1,error:"",categories:me.map(t=>({...t})),items:[],reactions:{},editingId:"",title:"",category:"tai-lieu-hoc-tap",summary:"",fileUrl:"",fileName:"",fileSize:"",fileType:"",uploadingFile:!1,saving:!1,newCatLabel:"",renamingCatId:"",renamingCatLabel:"",savingCat:!1,filterCat:"all",searchQuery:""}}function ge(){return{activeSection:"html",docs:Te(),step:1,uploadMode:"file",editingId:"",title:"",category:"game",tone:"crimson",cover:te,customCoverUrl:"",customCoverPreview:"",uploadingCover:!1,summary:"",tagsText:"T\u01B0\u01A1ng t\xE1c, Mi\u1EC5n ph\xED",codeInput:"",pendingBundle:null,pendingFileName:"",pendingFileSize:"",existingFile:"",existingAppKey:"",saving:!1,statusText:"",searchQuery:"",filterCat:"all",newCatInput:"",editingCatId:"",editingCatLabel:"",catSaving:!1,catMgrExpanded:!1,catMgrSearch:"",filterPickerOpen:!1,filterPickerSearch:"",quickCatOpen:!1,quickCatLabel:"",quickCatSaving:!1}}function ee(t){(!t.appState.publicHtmlStudio||typeof t.appState.publicHtmlStudio!="object")&&(t.appState.publicHtmlStudio=ge());const e=t.appState.publicHtmlStudio;e.uploadMode="file",e.step!==1&&e.step!==2&&(e.step=1),e.editingId?e.step=2:e.step===2&&(e.pendingBundle&&!e.pendingBundle.error||(e.step=1));const n=U(t),a=new Set(n.map(o=>o.id)),s=I(e.category);!s||!a.has(s)?e.category=Y(n):e.category=s,["crimson","cobalt","emerald"].includes(e.tone)||(e.tone="crimson"),e.activeSection!=="html"&&e.activeSection!=="docs"&&(e.activeSection="html"),!e.docs||typeof e.docs!="object"?e.docs=Te():((!Array.isArray(e.docs.categories)||e.docs.categories.length===0)&&(e.docs.categories=me.map(o=>({...o}))),Array.isArray(e.docs.items)||(e.docs.items=[]),(!e.docs.reactions||typeof e.docs.reactions!="object")&&(e.docs.reactions={}),!e.docs.category&&e.docs.categories[0]&&(e.docs.category=e.docs.categories[0].id)),e.customCoverUrl=J(e.customCoverUrl)?z(e.customCoverUrl):"",e.cover=z(e.cover)||te,!e.customCoverUrl&&J(e.cover)&&(e.customCoverUrl=e.cover),typeof e.customCoverPreview!="string"&&(e.customCoverPreview=""),e.uploadingCover=!!e.uploadingCover,e.catMgrExpanded=!!e.catMgrExpanded,typeof e.catMgrSearch!="string"&&(e.catMgrSearch=""),e.filterPickerOpen=!!e.filterPickerOpen,typeof e.filterPickerSearch!="string"&&(e.filterPickerSearch="");const c=e.filterCat==="all"?"all":I(e.filterCat);return c!=="all"&&!a.has(c)?e.filterCat="all":e.filterCat=c||"all",typeof e.newCatInput!="string"&&(e.newCatInput=""),typeof e.editingCatId!="string"&&(e.editingCatId=""),typeof e.editingCatLabel!="string"&&(e.editingCatLabel=""),typeof e.quickCatLabel!="string"&&(e.quickCatLabel=""),e.quickCatOpen=!!e.quickCatOpen,e.catSaving=!!e.catSaving,e.quickCatSaving=!!e.quickCatSaving,e}function ae(t,e){const n=t.searchQuery||"",a=t.filterCat||"all",s=t.newCatInput||"",c=t.editingCatId||"",o=t.editingCatLabel||"",b=Y(U(e));Object.assign(t,ge(),{category:b,searchQuery:n,filterCat:a,newCatInput:s,editingCatId:c,editingCatLabel:o})}function l(t,e){return t&&typeof t.escapeHtml=="function"?t.escapeHtml(e):String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function N(t){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase().trim()}function Ie(t){return N(t).replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60)||"index"}function Ee(t){const e=String(t||"").trim().match(/^\/html-apps\/([a-zA-Z0-9_-]{4,100})(?:\/|$)/);return e?e[1]:""}function _(t,e){if(t&&typeof t.formatAppBundleSize=="function")return t.formatAppBundleSize(e);const n=Number(e||0);return n>=1024*1024?`${(n/(1024*1024)).toFixed(2).replace(/\.?0+$/,"")} MB`:`${Math.max(1,Math.round(n/1024))} KB`}function Be(t,e){return t&&typeof t.suggestTitleFromFilename=="function"?t.suggestTitleFromFilename(e):String(e||"").replace(/\.[^.]+$/,"").replace(/[-_]+/g," ").replace(/\s+/g," ").trim()}function Ue(t){return String(t||"").split(",").map(e=>e.trim()).filter(Boolean).slice(0,5).map(e=>e.slice(0,40))}function x(t){const e=t?.appState?.data?.publicHtmlItems;return Array.isArray(e)?e:[]}function Ne(t){const e=new Map;return t.forEach(n=>{if(!n||typeof n!="object")return;const a=I(n.category)||"doc";e.set(a,(e.get(a)||0)+1)}),e}function Le(t,e){t.appState.data||(t.appState.data={}),Array.isArray(e?.categories)&&(t.appState.data.publicHtmlCategories=e.categories),Array.isArray(e?.items)&&(t.appState.data.publicHtmlItems=e.items)}function je(t){if(!t||typeof t.apiFetch!="function")return;const e=t?.appState?.data?.publicHtmlCategories;Array.isArray(e)&&e.length>0||pe||Date.now()-$e<3e3||(pe=Promise.resolve().then(()=>t.apiFetch("/api/public/html-library")).then(n=>{if(!n||!n.ok)return;t.appState.data||(t.appState.data={});let a=!1;Array.isArray(n.categories)&&n.categories.length>0&&(t.appState.data.publicHtmlCategories=n.categories,a=!0),Array.isArray(n.items)&&(!Array.isArray(t.appState.data.publicHtmlItems)||t.appState.data.publicHtmlItems.length===0)&&(t.appState.data.publicHtmlItems=n.items,a=!0),a&&t.appState?.screen==="teacher"&&t.appState?.teacherTab==="publicHtml"&&typeof t.render=="function"&&t.render()}).catch(()=>{}).finally(()=>{pe=null,$e=Date.now()}))}function Ke(t,e){const n=N(e.searchQuery),a=e.filterCat||"all";return t.filter(s=>{if(!s||typeof s!="object")return!1;const c=I(s.category)||"doc";return a!=="all"&&c!==a?!1:n?N([s.title,s.fileName,s.summary,s.categoryLabel,...Array.isArray(s.tags)?s.tags:[]].join(" ")).includes(n):!0})}function Re(t,e,n,a){const s=e.length>1,c=e.length>8,o=!c||a.catMgrExpanded||!!a.editingCatId,b=N(a.catMgrSearch||""),v=e.map(f=>{const d=n.get(f.id)||0,k=a.editingCatId===f.id,w=b&&!k&&!N(f.label).includes(b)?" hidden":"";return k?`
            <div class="pubhtml-cat-chip is-editing" data-pubhtml-cat-chip="${l(t,f.id)}">
              <input id="pubhtml-edit-cat-input" data-pubhtml-edit-input="${l(t,f.id)}" type="text" maxlength="60" class="pubhtml-cat-edit-input" value="${l(t,a.editingCatLabel)}" placeholder="T\xEAn ph\xE2n lo\u1EA1i..." ${a.catSaving?"disabled":""} />
              <div class="pubhtml-cat-chip-actions">
                <button type="button" data-pubhtml-save-cat="${l(t,f.id)}" class="pubhtml-cat-chip-btn is-save" ${a.catSaving?"disabled":""}>${a.catSaving?"\u0110ang l\u01B0u...":"L\u01B0u"}</button>
                <button type="button" data-pubhtml-cancel-cat="${l(t,f.id)}" class="pubhtml-cat-chip-btn is-cancel" ${a.catSaving?"disabled":""}>H\u1EE7y</button>
              </div>
            </div>
          `:`
          <div class="pubhtml-cat-chip" data-pubhtml-cat-chip="${l(t,f.id)}" data-cat-chip-label="${l(t,f.label)}"${w}>
            <span class="pubhtml-cat-chip-label">${l(t,f.label)}</span>
            <span class="pubhtml-cat-chip-count">${d}</span>
            <div class="pubhtml-cat-chip-actions">
              <button type="button" data-pubhtml-edit-cat="${l(t,f.id)}" class="pubhtml-cat-chip-btn is-edit" aria-label="\u0110\u1ED5i t\xEAn ph\xE2n lo\u1EA1i ${l(t,f.label)}" title="\u0110\u1ED5i t\xEAn" ${a.catSaving?"disabled":""}>S\u1EEDa</button>
              <button type="button" data-pubhtml-del-cat="${l(t,f.id)}" class="pubhtml-cat-chip-btn is-del" aria-label="X\xF3a ph\xE2n lo\u1EA1i ${l(t,f.label)}" title="${s?"X\xF3a ph\xE2n lo\u1EA1i":"C\u1EA7n gi\u1EEF l\u1EA1i \xEDt nh\u1EA5t 1 ph\xE2n lo\u1EA1i"}" ${!s||a.catSaving?"disabled":""}>X\xF3a</button>
            </div>
          </div>
        `}).join("");return`
      <section class="pubhtml-cat-mgr surface-panel" aria-label="Qu\u1EA3n l\xFD ph\xE2n lo\u1EA1i Th\u01B0 vi\u1EC7n m\u1EDF">
        <div class="pubhtml-cat-mgr-head">
          <div>
            <h2 class="pubhtml-cat-mgr-title">Qu\u1EA3n l\xFD ph\xE2n lo\u1EA1i (${e.length}) \xB7 A\u2013Z</h2>
            <p class="pubhtml-cat-mgr-desc">S\u1EAFp x\u1EBFp theo th\u1EE9 t\u1EF1 ch\u1EEF c\xE1i A\u2013Z; b\u1EA5m \u0111\u1EC3 m\u1EDF danh s\xE1ch s\u1EEDa/x\xF3a khi c\u1EA7n.</p>
          </div>
          ${c?`<button type="button" id="pubhtml-toggle-cat-mgr" class="pubhtml-cat-mgr-toggle" aria-expanded="${o?"true":"false"}">${o?"Thu g\u1ECDn \u25B4":`M\u1EDF danh s\xE1ch (${e.length}) \u25BE`}</button>`:""}
        </div>
        ${o?`
              <div class="pubhtml-cat-mgr-body">
                ${c?`<input id="pubhtml-cat-mgr-search" type="search" class="pubhtml-input pubhtml-cat-mgr-search" placeholder="T\xECm nhanh ph\xE2n lo\u1EA1i theo t\xEAn A\u2013Z..." value="${l(t,a.catMgrSearch||"")}" />`:""}
                <div class="pubhtml-cat-chips">${v}</div>
              </div>
            `:""}
        <div class="pubhtml-cat-mgr-add">
          <input id="pubhtml-new-cat-input" type="text" maxlength="60" class="pubhtml-input pubhtml-cat-add-input" placeholder="Nh\u1EADp t\xEAn ph\xE2n lo\u1EA1i m\u1EDBi (v\xED d\u1EE5: T\u1EEB v\u1EF1ng l\u1EDBp 12)..." value="${l(t,a.newCatInput)}" ${a.catSaving?"disabled":""} />
          <button type="button" id="pubhtml-add-cat-btn" class="pubhtml-cat-add-btn" ${a.catSaving?"disabled":""}>+ Th\xEAm ph\xE2n lo\u1EA1i</button>
        </div>
      </section>
    `}const _e=[{key:"like",emoji:"\u{1F44D}",label:"Th\xEDch"},{key:"love",emoji:"\u2764\uFE0F",label:"Y\xEAu th\xEDch"},{key:"haha",emoji:"\u{1F602}",label:"Haha"},{key:"wow",emoji:"\u{1F62E}",label:"Wow"},{key:"sad",emoji:"\u{1F622}",label:"Bu\u1ED3n"},{key:"angry",emoji:"\u{1F621}",label:"Ph\u1EABn n\u1ED9"},{key:"dislike",emoji:"\u{1F44E}",label:"Kh\xF4ng th\xEDch"}];function xe(t,e){const n=t.appState?.data?.publicHtmlReactions,a=n&&typeof n=="object"?n[e]:null;if(!a||Number(a.total||0)<=0)return"";const s=_e.filter(c=>Number(a[c.key]||0)>0).map(c=>`<span class="pubhtml-react-pill" title="${l(t,c.label)}">${c.emoji} ${Number(a[c.key])}</span>`).join("");return s?`
      <div class="pubhtml-react-row" aria-label="C\u1EA3m x\xFAc h\u1ECDc sinh v\xE0 kh\xE1ch">
        ${s}
        <span class="pubhtml-react-total">T\u1ED5ng: ${Number(a.total||0)}</span>
      </div>
    `:""}function Ae(t,e,n){const a=Ke(e,n);return e.length===0?`
        <div class="pubhtml-empty-state">
          <p class="pubhtml-empty-title">Ch\u01B0a c\xF3 m\u1EE5c HTML c\xF4ng khai n\xE0o</p>
          <p class="pubhtml-empty-desc">C\xF4 Mai h\xE3y t\u1EA3i file .html / .zip \u1EDF bi\u1EC3u m\u1EABu ph\xEDa tr\xEAn \u0111\u1EC3 \u0111\u0103ng l\xEAn Trang ch\u1EE7.</p>
        </div>
      `:a.length===0?`
        <div class="pubhtml-empty-state">
          <p class="pubhtml-empty-title">Kh\xF4ng t\xECm th\u1EA5y m\u1EE5c ph\xF9 h\u1EE3p</p>
          <p class="pubhtml-empty-desc">Th\u1EED \u0111\u1ED5i t\u1EEB kh\xF3a t\xECm ki\u1EBFm ho\u1EB7c ch\u1ECDn b\u1ED9 l\u1ECDc T\u1EA5t c\u1EA3.</p>
        </div>
      `:a.map(s=>{const c=String(s.id||""),o=I(s.category)||"doc",b=o==="doc",v=o==="game",f=ue(we(t,o,s.categoryLabel))||ne(o),d=b?"is-doc":v?"is-game":"is-custom",k=z(s.cover)||(b?"/assets/card-sky-emerald-pattern.svg":"/assets/card-html-game.svg"),w=String(s.file||""),L=s.fileName||(w?w.split("/").pop():"")||"index.html",P=s.fileSize||"",E=Array.isArray(s.tags)?s.tags.slice(0,5):[],A=["crimson","cobalt","emerald"].includes(s.tone)?s.tone:"crimson";return`
          <article class="pubhtml-item-card ${n.editingId&&n.editingId===c?"is-editing":""}" data-pubhtml-id="${l(t,c)}">
            <div class="pubhtml-item-cover-wrap is-tone-${l(t,A)}">
              <img src="${l(t,ce(k)||k)}" alt="${l(t,s.title||"")}" class="pubhtml-item-cover" loading="lazy" />
            </div>
            <div class="pubhtml-item-body">
              <div class="pubhtml-item-meta">
                <span class="pubhtml-cat-pill ${d}">${l(t,f)}</span>
                <span class="pubhtml-tone-pill is-${l(t,A)}">${A==="cobalt"?"Cobalt":A==="emerald"?"Emerald":"Crimson"}</span>
                ${s.createdAt?`<span class="pubhtml-item-date">${l(t,s.createdAt)}</span>`:""}
              </div>
              <h3 class="pubhtml-item-title">${l(t,s.title||"Kh\xF4ng ti\xEAu \u0111\u1EC1")}</h3>
              <div class="pubhtml-item-file">
                <span>${l(t,L)}</span>
                ${P?`<span>\xB7 ${l(t,P)}</span>`:""}
              </div>
              ${s.summary?`<p class="pubhtml-item-summary">${l(t,s.summary)}</p>`:""}
              ${E.length>0?`<div class="pubhtml-item-tags">${E.map(m=>`<span class="pubhtml-tag">${l(t,Oe(m))}</span>`).join("")}</div>`:""}
              ${xe(t,c)}
            </div>
            <div class="pubhtml-item-actions">
              ${w?`<a href="${l(t,w)}" target="_blank" rel="noopener" class="pubhtml-action-btn is-preview">Xem th\u1EED \u2197</a>`:""}
              <button type="button" data-pubhtml-edit="${l(t,c)}" class="pubhtml-action-btn is-edit">S\u1EEDa</button>
              <button type="button" data-pubhtml-delete="${l(t,c)}" class="pubhtml-action-btn is-delete">X\xF3a</button>
            </div>
          </article>
        `}).join("")}function Ge(t){const e=ee(t),n=x(t),a=U(t),s=Ne(n),c=n.length,o=a[0]||de[0],b=s.get(o.id)||0,v=t?.ICONS?.upload||"",f=t?.ICONS?.codeTag||"",d=t?.ICONS?.globe||"",k=t?.ICONS?.search||"",w=!!(e.pendingBundle&&!e.pendingBundle.error),L=w?e.pendingFileName||e.pendingBundle.fileName||"index.html":e.editingId&&e.existingFile?`\u0110ang d\xF9ng: ${e.pendingFileName||e.existingFile}`:"Ch\u1ECDn ho\u1EB7c k\xE9o th\u1EA3 file .html, .htm ho\u1EB7c .zip",P=w?`${e.pendingFileSize||_(t,e.pendingBundle.totalBytes)} \xB7 ${e.pendingBundle.files?.length||1} t\u1EC7p \xB7 Nh\u1EA5n \u0111\u1EC3 \u0111\u1ED5i file kh\xE1c`:e.editingId&&e.existingFile?`${e.pendingFileSize?`${e.pendingFileSize} \xB7 `:""}Ch\u1ECDn file m\u1EDBi n\u1EBFu mu\u1ED1n thay th\u1EBF`:"H\u1ED7 tr\u1EE3 1 file HTML t\u1EF1 ch\u1EE9a ho\u1EB7c g\xF3i ZIP c\xF3 CSS/JS/\u1EA3nh/\xE2m thanh \u0111i k\xE8m",E=w&&Array.isArray(e.pendingBundle.htmlEntries)?e.pendingBundle.htmlEntries:[],A=e.uploadMode==="file"&&E.length>1?`
          <div class="pubhtml-field">
            <label for="pubhtml-entry-select" class="pubhtml-label">Trang m\u1EDF \u0111\u1EA7u trong g\xF3i ZIP</label>
            <select id="pubhtml-entry-select" class="pubhtml-select">
              ${E.map(p=>`<option value="${l(t,p)}" ${p===e.pendingBundle.entryFile?"selected":""}>${l(t,p)}</option>`).join("")}
            </select>
          </div>
        `:"",H=e.editingId?e.step==="code"?"code":2:e.step||1,m=e.uploadMode==="code"&&String(e.codeInput||"").trim()?`\u2713 M\xE3 HTML \u0111\xE3 s\u1EB5n s\xE0ng \xB7 ${_(t,new Blob([e.codeInput]).size)}`:w?`\u2713 ${e.pendingFileName||e.pendingBundle.fileName||"index.html"} \xB7 ${e.pendingFileSize||_(t,e.pendingBundle.totalBytes)}`:e.editingId&&e.existingFile?`\u0110ang d\xF9ng: ${e.pendingFileName||e.existingFile}${e.pendingFileSize?` \xB7 ${e.pendingFileSize}`:""}`:"",u=H===1?`
          <input id="pubhtml-file-input" type="file" accept=".html,.htm,.zip" class="sr-only" />
          <div class="pubhtml-big-grid">
            <label for="pubhtml-file-input" id="pubhtml-dropzone" class="pubhtml-big-card is-file">
              <span class="pubhtml-big-icon" aria-hidden="true">${v}</span>
              <span>
                <span class="pubhtml-big-title">T\u1EA3i file .html / .zip</span>
                <span class="pubhtml-big-sub">Ch\u1ECDn ho\u1EB7c k\xE9o th\u1EA3 file .html, .htm ho\u1EB7c g\xF3i .zip t\u1EEB m\xE1y</span>
              </span>
            </label>
          </div>
          ${e.pendingBundle&&e.pendingBundle.error?`<div class="pubhtml-error-banner" role="alert">${l(t,e.pendingBundle.error)}</div>`:""}
          ${e.statusText?`<div id="pubhtml-status-text" class="pubhtml-status-text" role="status" aria-live="polite">${l(t,e.statusText)}</div>`:""}
        `:H==="code"?`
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
            <div class="pubhtml-ready-badge">${l(t,m)}</div>
            <div class="pubhtml-ready-actions">
              <label for="pubhtml-file-input" id="pubhtml-change-file" class="pubhtml-ready-btn">\u0110\u1ED5i file</label>
              ${e.editingId?"":'<button type="button" id="pubhtml-reset-step1" class="pubhtml-ready-btn">\u2190 Ch\u1ECDn l\u1EA1i</button>'}
            </div>
          </div>
          ${e.pendingBundle&&e.pendingBundle.error?`<div class="pubhtml-error-banner" role="alert">${l(t,e.pendingBundle.error)}</div>`:""}
          ${A}

          <div class="pubhtml-fields-grid">
            <div class="pubhtml-field pubhtml-field-span2">
              <label for="pubhtml-title" class="pubhtml-label">Ti\xEAu \u0111\u1EC1 hi\u1EC3n th\u1ECB <span class="text-rose-600">*</span></label>
              <input id="pubhtml-title" type="text" required maxlength="160" class="pubhtml-input" placeholder="V\xED d\u1EE5: Game L\u1EADt Th\u1EBB T\u1EEB V\u1EF1ng Unit 5" value="${l(t,e.title)}" />
            </div>

            <div class="pubhtml-field">
              <label for="pubhtml-category" class="pubhtml-label">Ph\xE2n lo\u1EA1i</label>
              <div class="pubhtml-cat-select-row">
                <select id="pubhtml-category" class="pubhtml-select">
                  ${a.map(p=>`<option value="${l(t,p.id)}" ${e.category===p.id?"selected":""}>${l(t,p.label)}</option>`).join("")}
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
                ${ve.map(p=>`
                    <button type="button" data-pubhtml-cover="${l(t,p.path)}" class="pubhtml-cover-option ${e.cover===p.path?"is-selected":""}" aria-pressed="${e.cover===p.path?"true":"false"}">
                      <img src="${l(t,p.path)}" alt="${l(t,p.label)}" class="pubhtml-cover-thumb" />
                      <span class="pubhtml-cover-label">${l(t,p.label)}</span>
                    </button>
                  `).join("")}
                ${J(e.customCoverUrl)||e.customCoverPreview?`
                      <button type="button" data-pubhtml-cover="${l(t,e.customCoverUrl||"")}" class="pubhtml-cover-option ${e.uploadingCover||e.customCoverUrl&&e.cover===e.customCoverUrl?"is-selected":""}" aria-pressed="${e.uploadingCover||e.customCoverUrl&&e.cover===e.customCoverUrl?"true":"false"}" ${e.uploadingCover&&!e.customCoverUrl?"disabled":""}>
                        <img src="${l(t,e.customCoverPreview||ce(e.customCoverUrl))}" alt="\u1EA2nh b\xECa ri\xEAng" class="pubhtml-cover-thumb" />
                        <span class="pubhtml-cover-label">${e.uploadingCover?"\u0110ang l\u01B0u \u1EA3nh...":"\u1EA2nh ri\xEAng"}</span>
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
        `,y=`
      <div class="pubdocs-switcher" role="tablist" aria-label="Ch\u1ECDn kho c\xF4ng khai">
        <button type="button" role="tab" aria-selected="${e.activeSection==="html"?"true":"false"}" data-pubhtml-section="html" class="pubdocs-switch-btn${e.activeSection==="html"?" is-active":""}">
          <span>T\u1EF1 h\u1ECDc (.html / .zip)</span>
          <span class="pubdocs-switch-cnt">${c}</span>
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
            ${y}
          </section>
          ${Xe(t,e)}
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
          ${y}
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
            <div class="text-lg sm:text-2xl font-black text-brand-red font-display tabular-nums mt-1">${a.length}</div>
          </div>
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted truncate">${l(t,o.label)}</div>
            <div class="text-lg sm:text-2xl font-black text-emerald-700 font-display tabular-nums mt-1">${b}</div>
          </div>
        </section>

        <section class="pubhtml-form-card surface-panel" aria-label="Bi\u1EC3u m\u1EABu \u0111\u0103ng HTML Trang ch\u1EE7">
          <div class="pubhtml-form-head">
            <div>
              <h2 class="pubhtml-form-title">
                ${e.editingId?`Ch\u1EC9nh s\u1EEDa m\u1EE5c: ${l(t,e.title||e.editingId)}`:H===1?"\u0110\u0103ng m\u1EE5c HTML m\u1EDBi l\xEAn Trang ch\u1EE7":H==="code"?"D\xE1n m\xE3 ngu\u1ED3n HTML5":"Th\xF4ng tin hi\u1EC3n th\u1ECB tr\xEAn Trang ch\u1EE7"}
              </h2>
              ${e.editingId?'<p class="pubhtml-form-desc">C\xF3 th\u1EC3 s\u1EEDa th\xF4ng tin hi\u1EC3n th\u1ECB m\xE0 kh\xF4ng c\u1EA7n t\u1EA3i l\u1EA1i file, ho\u1EB7c ch\u1ECDn file/m\xE3 m\u1EDBi \u0111\u1EC3 thay th\u1EBF.</p>':H===2?'<p class="pubhtml-form-desc">Ho\xE0n thi\u1EC7n ti\xEAu \u0111\u1EC1, ph\xE2n lo\u1EA1i v\xE0 \u1EA3nh b\xECa r\u1ED3i nh\u1EA5n \u0110\u0103ng l\xEAn Trang ch\u1EE7.</p>':""}
            </div>
            ${e.editingId?'<span class="pubhtml-edit-badge">\u0110ang s\u1EEDa</span>':""}
          </div>
          ${u}
        </section>

        ${Re(t,a,s,e)}

        <section class="pubhtml-list-section surface-panel" aria-label="Danh s\xE1ch HTML \u0111ang c\xF4ng khai">
          <div class="pubhtml-list-header">
            <div>
              <h2 class="pubhtml-list-title">\u0110ang hi\u1EC3n th\u1ECB tr\xEAn Trang ch\u1EE7 (${c})</h2>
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
                    <button type="button" data-pubhtml-filter="all" class="pubhtml-filter-pill ${e.filterCat==="all"?"is-active":""}">T\u1EA5t c\u1EA3 (${c})</button>
                    ${a.map(C=>{const q=s.get(C.id)||0;return`<button type="button" data-pubhtml-filter="${l(t,C.id)}" class="pubhtml-filter-pill ${e.filterCat===C.id?"is-active":""}">${l(t,C.label)} (${q})</button>`}).join("")}
                  </div>
                `;const p=a.slice(0,4),G=new Set(p.map(C=>C.id)),V=a.find(C=>C.id===e.filterCat)||null,K=!!(V&&!G.has(V.id)),ie=K?`${V.label} (${s.get(V.id)||0})`:`T\u1EA5t c\u1EA3 ph\xE2n lo\u1EA1i (${a.length})`,W=N(e.filterPickerSearch||""),X=[{id:"all",label:"T\u1EA5t c\u1EA3 ph\xE2n lo\u1EA1i",cnt:c},...a.map(C=>({id:C.id,label:C.label,cnt:s.get(C.id)||0}))];return`
                <div class="pubhtml-filter-compact" role="group" aria-label="L\u1ECDc theo ph\xE2n lo\u1EA1i A\u2013Z">
                  <button type="button" data-pubhtml-filter="all" class="pubhtml-filter-pill ${e.filterCat==="all"?"is-active":""}">T\u1EA5t c\u1EA3 (${c})</button>
                  <div class="pubhtml-cat-picker ${e.filterPickerOpen?"is-open":""}">
                    <button type="button" id="pubhtml-filter-picker-toggle" class="pubhtml-cat-trigger ${K?"is-active":""}" aria-haspopup="listbox" aria-expanded="${e.filterPickerOpen?"true":"false"}">
                      <span aria-hidden="true">\u{1F4C2}</span>
                      <span>${l(t,ie)}</span>
                      <span class="pubhtml-cat-caret" aria-hidden="true">\u25BE</span>
                    </button>
                    <div class="pubhtml-cat-menu" role="dialog" aria-label="Ch\u1ECDn ph\xE2n lo\u1EA1i A\u2013Z">
                      <input id="pubhtml-filter-picker-search" type="search" class="pubhtml-input pubhtml-cat-search" placeholder="T\xECm ph\xE2n lo\u1EA1i A\u2013Z..." value="${l(t,e.filterPickerSearch||"")}" autocomplete="off" />
                      <div class="pubhtml-cat-grid" role="listbox">
                        ${X.map(C=>{const q=W&&!N(C.label).includes(W)?" hidden":"";return`
                              <button type="button" data-pubhtml-filter="${l(t,C.id)}" data-pubhtml-opt-label="${l(t,C.label)}" class="pubhtml-cat-opt ${e.filterCat===C.id?"is-active":""}"${q}>
                                <span class="pubhtml-cat-opt-text">${l(t,C.label)}</span>
                                <span class="pubhtml-cat-opt-cnt">${C.cnt}</span>
                              </button>
                            `}).join("")}
                        <p id="pubhtml-filter-picker-empty" class="pubhtml-cat-empty" hidden>Kh\xF4ng t\xECm th\u1EA5y ph\xE2n lo\u1EA1i ph\xF9 h\u1EE3p.</p>
                      </div>
                    </div>
                  </div>
                  <div class="pubhtml-quick-rail" role="tablist" aria-label="Ph\xE2n lo\u1EA1i A\u2013Z">
                    ${p.map(C=>{const q=s.get(C.id)||0;return`<button type="button" data-pubhtml-filter="${l(t,C.id)}" class="pubhtml-filter-pill ${e.filterCat===C.id?"is-active":""}">${l(t,C.label)} (${q})</button>`}).join("")}
                  </div>
                </div>
              `})()}
          </div>

          <div id="pubhtml-item-list" class="pubhtml-item-list">
            ${Ae(t,n,e)}
          </div>
        </section>
      </div>
    `}function Fe(t,e){if(!e)return;const n=ee(t),a=x(t);e.querySelectorAll("[data-pubhtml-edit]").forEach(s=>{s.onclick=()=>{const c=s.getAttribute("data-pubhtml-edit")||"",o=a.find(v=>String(v?.id||"")===c);if(!o)return;n.editingId=c,n.step=2,n.uploadMode="file",n.title=o.title||"",n.category=I(o.category)||Y(U(t)),n.quickCatOpen=!1,n.quickCatLabel="",n.tone=["crimson","cobalt","emerald"].includes(o.tone)?o.tone:"crimson";const b=z(o.cover)||te;n.cover=b,n.customCoverUrl=J(b)?b:"",n.customCoverPreview="",n.uploadingCover=!1,n.summary=o.summary||"",n.tagsText=Array.isArray(o.tags)?o.tags.join(", "):"",n.codeInput="",n.pendingBundle=null,n.existingFile=o.file||"",n.existingAppKey=o.appKey||Ee(o.file),n.pendingFileName=o.fileName||(o.file?String(o.file).split("/").pop():"")||"",n.pendingFileSize=o.fileSize||"",n.statusText="",t.render(),setTimeout(()=>{const v=document.querySelector(".pubhtml-form-card");v&&typeof v.scrollIntoView=="function"&&v.scrollIntoView({behavior:"smooth",block:"start"}),document.getElementById("pubhtml-title")?.focus()},20)}}),e.querySelectorAll("[data-pubhtml-delete]").forEach(s=>{s.onclick=()=>{const c=s.getAttribute("data-pubhtml-delete")||"",b=a.find(f=>String(f?.id||"")===c)?.title||c,v=async()=>{const f=await t.apiFetch("/api/public-html/delete",{method:"POST",body:{id:c}});if(!f||!f.ok){t.showToast(f?.error||"Kh\xF4ng th\u1EC3 x\xF3a m\u1EE5c HTML n\xE0y.","error");return}t.appState.data||(t.appState.data={}),Array.isArray(f.categories)&&(t.appState.data.publicHtmlCategories=f.categories),t.appState.data.publicHtmlItems=Array.isArray(f.items)?f.items:x(t).filter(d=>String(d?.id||"")!==c),n.editingId===c&&ae(n,t),t.showToast("\u0110\xE3 x\xF3a m\u1EE5c HTML kh\u1ECFi Trang ch\u1EE7.","success"),t.render()};typeof t.openConfirmModal=="function"?t.openConfirmModal({title:"X\xE1c nh\u1EADn x\xF3a kh\u1ECFi Trang ch\u1EE7",message:`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a "${b}" kh\u1ECFi G\xF3c h\u1ECDc m\u1EDF tr\xEAn Trang ch\u1EE7 kh\xF4ng?`,confirmLabel:"X\xF3a v\u0129nh vi\u1EC5n",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:v}):typeof t.confirmAction=="function"?Promise.resolve(t.confirmAction(`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a "${b}" kh\u1ECFi Trang ch\u1EE7?`)).then(f=>{f&&v()}):O.confirm(`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a "${b}" kh\u1ECFi Trang ch\u1EE7?`)&&v()}})}function Ve(t){const e=ee(t);je(t);const n=()=>{const i=document.getElementById("pubhtml-title"),r=document.getElementById("pubhtml-category"),h=document.getElementById("pubhtml-tone"),g=document.getElementById("pubhtml-tags"),$=document.getElementById("pubhtml-summary"),T=document.getElementById("pubhtml-code-input"),F=document.getElementById("pubhtml-entry-select"),B=document.getElementById("pubhtml-new-cat-input"),j=document.getElementById("pubhtml-edit-cat-input"),R=document.getElementById("pubhtml-quick-cat-input");if(i&&(e.title=i.value),r){const S=I(r.value);S&&(e.category=S)}h&&["crimson","cobalt","emerald"].includes(h.value)&&(e.tone=h.value),g&&(e.tagsText=g.value),$&&(e.summary=$.value),T&&(e.codeInput=T.value),F&&e.pendingBundle&&!e.pendingBundle.error&&(e.pendingBundle.entryFile=F.value),B&&(e.newCatInput=B.value),j&&(e.editingCatLabel=j.value),R&&(e.quickCatLabel=R.value)},a=async i=>{const r=await t.apiFetch("/api/public-html/categories/save",{method:"POST",body:i});if(!r||!r.ok)throw new Error(r?.error||"Kh\xF4ng th\u1EC3 l\u01B0u ph\xE2n lo\u1EA1i.");if(Le(t,r),r.category&&r.category.id&&(!Array.isArray(t.appState.data.publicHtmlCategories)||!t.appState.data.publicHtmlCategories.some(h=>h.id===r.category.id))){const h=U(t).filter(g=>g.id!==r.category.id);t.appState.data.publicHtmlCategories=[...h,r.category]}return r},s=async i=>{if(!i)return;n();const r=typeof t.getFileExtLower=="function"?t.getFileExtLower(i.name):(i.name.match(/\.[^.]+$/)?.[0]||"").toLowerCase();if(Se.has(r)){e.activeSection="docs",t.render(),setTimeout(()=>fe(t,i),0);return}if(![".html",".htm",".zip"].includes(r)){const h="H\u1ED7 tr\u1EE3 .html/.htm/.zip (cho T\u1EF1 h\u1ECDc) ho\u1EB7c .pdf/.doc/.docx/\u1EA3nh (cho T\xE0i li\u1EC7u).";e.pendingBundle={error:h,fileName:i.name},e.pendingFileName=i.name,e.pendingFileSize="",t.showToast(h,"error"),t.render();return}e.statusText="\u0110ang ki\u1EC3m tra g\xF3i HTML...",t.render();try{const h=await t.prepareHtmlAppBundle(i);e.pendingBundle=h,e.pendingFileName=i.name,e.pendingFileSize=_(t,h.totalBytes||i.size),e.uploadMode="file",e.step=2,e.statusText="",String(e.title||"").trim()||(e.title=Be(t,i.name)),t.render()}catch(h){const g=h?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ECDc file HTML/ZIP.";e.pendingBundle={error:g,fileName:i.name},e.pendingFileName=i.name,e.pendingFileSize="",e.statusText="",t.showToast(g,"error"),t.render()}},c=document.getElementById("pubhtml-choose-code");c&&(c.onclick=()=>{n(),e.uploadMode="code",e.step="code",e.pendingBundle=null,e.statusText="",t.render(),setTimeout(()=>document.getElementById("pubhtml-code-input")?.focus(),0)});const o=document.getElementById("pubhtml-back-step1");o&&(o.onclick=()=>{n(),e.editingId?(e.uploadMode="file",e.step=2):e.step=1,t.render()});const b=document.getElementById("pubhtml-code-continue");b&&(b.onclick=()=>{if(n(),!String(e.codeInput||"").trim()){if(e.editingId&&e.existingFile){e.uploadMode="file",e.step=2,t.render();return}t.showToast("Vui l\xF2ng d\xE1n m\xE3 HTML tr\u01B0\u1EDBc khi ti\u1EBFp t\u1EE5c.","warning"),document.getElementById("pubhtml-code-input")?.focus();return}e.uploadMode="code",e.step=2,t.render(),setTimeout(()=>document.getElementById("pubhtml-title")?.focus(),0)});const v=document.getElementById("pubhtml-edit-code");v&&(v.onclick=()=>{n(),e.uploadMode="code",e.step="code",t.render(),setTimeout(()=>document.getElementById("pubhtml-code-input")?.focus(),0)});const f=document.getElementById("pubhtml-reset-step1");f&&(f.onclick=()=>{ae(e,t),t.render()});const d=document.getElementById("pubhtml-file-input");d&&(d.onchange=()=>{const i=d.files?.[0]||null;i&&s(i)});const k=document.getElementById("pubhtml-dropzone");k&&(k.addEventListener("dragenter",i=>{i.preventDefault(),k.classList.add("is-dragover")}),k.addEventListener("dragover",i=>{i.preventDefault(),k.classList.add("is-dragover")}),k.addEventListener("dragleave",i=>{k.contains(i.relatedTarget)||k.classList.remove("is-dragover")}),k.addEventListener("drop",i=>{i.preventDefault(),k.classList.remove("is-dragover");const r=i.dataTransfer?.files?.[0]||null;r&&s(r)}));const w=document.getElementById("pubhtml-title");w&&(w.oninput=()=>e.title=w.value);const L=document.getElementById("pubhtml-category");L&&(L.onchange=()=>{const i=e.category,r=I(L.value);r&&(e.category=r)});const P=document.getElementById("pubhtml-quick-add-cat");P&&(P.onclick=()=>{n(),e.quickCatOpen=!e.quickCatOpen,e.quickCatOpen&&(e.quickCatLabel=""),t.render(),e.quickCatOpen&&setTimeout(()=>document.getElementById("pubhtml-quick-cat-input")?.focus(),0)});const E=document.getElementById("pubhtml-quick-cat-input");E&&(E.oninput=()=>{e.quickCatLabel=E.value},E.onkeydown=i=>{i.key==="Enter"?(i.preventDefault(),document.getElementById("pubhtml-quick-cat-save")?.click()):i.key==="Escape"&&(i.preventDefault(),document.getElementById("pubhtml-quick-cat-cancel")?.click())});const A=document.getElementById("pubhtml-quick-cat-save");A&&(A.onclick=async()=>{if(e.quickCatSaving)return;n();const i=String(e.quickCatLabel||"").trim();if(!i){t.showToast("Vui l\xF2ng nh\u1EADp t\xEAn ph\xE2n lo\u1EA1i m\u1EDBi.","warning"),document.getElementById("pubhtml-quick-cat-input")?.focus();return}if(i.length>60){t.showToast("T\xEAn ph\xE2n lo\u1EA1i t\u1ED1i \u0111a 60 k\xFD t\u1EF1.","warning"),document.getElementById("pubhtml-quick-cat-input")?.focus();return}e.quickCatSaving=!0,t.render();try{const r=await a({label:i}),h=I(r.category?.id);h&&(e.category=h),e.quickCatOpen=!1,e.quickCatLabel="",e.quickCatSaving=!1,t.showToast(`\u0110\xE3 t\u1EA1o ph\xE2n lo\u1EA1i "${r.category?.label||i}".`,"success"),t.render()}catch(r){e.quickCatSaving=!1,t.showToast(r?.message||"Kh\xF4ng th\u1EC3 t\u1EA1o ph\xE2n lo\u1EA1i m\u1EDBi.","error"),t.render()}});const H=document.getElementById("pubhtml-quick-cat-cancel");H&&(H.onclick=()=>{n(),e.quickCatOpen=!1,e.quickCatLabel="",t.render()});const m=document.getElementById("pubhtml-tone");m&&(m.onchange=()=>{["crimson","cobalt","emerald"].includes(m.value)&&(e.tone=m.value)});const u=document.getElementById("pubhtml-tags");u&&(u.oninput=()=>e.tagsText=u.value);const y=document.getElementById("pubhtml-summary");y&&(y.oninput=()=>e.summary=y.value);const p=document.getElementById("pubhtml-code-input");p&&(p.oninput=()=>e.codeInput=p.value);const G=document.getElementById("pubhtml-entry-select");G&&(G.onchange=()=>{e.pendingBundle&&!e.pendingBundle.error&&(e.pendingBundle.entryFile=G.value)}),document.querySelectorAll("[data-pubhtml-cover]").forEach(i=>{i.onclick=()=>{const r=z(i.getAttribute("data-pubhtml-cover")||"");r&&(n(),e.cover=r,t.render())}});const V=document.getElementById("pubhtml-cover-upload-btn"),K=document.getElementById("pubhtml-cover-file-input");V&&K&&(V.onclick=()=>{e.uploadingCover||e.saving||(K.value="",K.click())},K.onchange=async()=>{const i=K.files&&K.files[0];if(!i)return;const r=String(i.type||"").toLowerCase(),h=String(i.name||"").toLowerCase();if(!/^image\/(png|jpeg|webp|gif)$/.test(r)&&!/\.(png|jpe?g|webp|gif)$/.test(h)){t.showToast("Vui l\xF2ng ch\u1ECDn file \u1EA3nh PNG, JPG, WebP ho\u1EB7c GIF.","warning");return}if(i.size>10*1024*1024){t.showToast("\u1EA2nh b\xECa t\u1ED1i \u0111a 10 MB.","warning");return}n(),e.uploadingCover=!0;let g="";try{typeof URL<"u"&&typeof URL.createObjectURL=="function"&&(g=URL.createObjectURL(i),e.customCoverPreview=g)}catch{}t.render();try{const{dataUrl:$,filename:T}=await De(i);if(g){try{URL.revokeObjectURL(g)}catch{}g=""}e.customCoverPreview=$,t.render();const F=await t.apiFetch("/api/upload",{method:"POST",body:{filename:T,dataUrl:$}}),B=z(F?.url);if(!F||!F.ok||!B)throw new Error(F?.error||"Kh\xF4ng th\u1EC3 t\u1EA3i \u1EA3nh b\xECa l\xEAn.");re.set(B,$),e.customCoverUrl=J(B)?B:"",e.cover=B,e.customCoverPreview=$,e.uploadingCover=!1,t.showToast("\u0110\xE3 t\u1EA3i \u1EA3nh b\xECa ri\xEAng th\xE0nh c\xF4ng!","success"),t.render()}catch($){if(g)try{URL.revokeObjectURL(g)}catch{}e.customCoverPreview=e.customCoverUrl?ce(e.customCoverUrl):"",e.uploadingCover=!1,t.showToast($?.message||"Kh\xF4ng th\u1EC3 t\u1EA3i \u1EA3nh b\xECa l\xEAn.","error"),t.render()}});const ie=document.getElementById("pubhtml-cancel-edit");ie&&(ie.onclick=()=>{ae(e,t),t.render()});const W=document.getElementById("pubhtml-submit-btn");W&&(W.onclick=async()=>{if(e.saving)return;if(e.uploadingCover){t.showToast("\u1EA2nh b\xECa \u0111ang \u0111\u01B0\u1EE3c l\u01B0u l\xEAn m\xE1y ch\u1EE7, vui l\xF2ng \u0111\u1EE3i th\xEAm gi\xE2y l\xE1t.","warning");return}n();const i=String(e.title||"").trim();if(!i){t.showToast("Vui l\xF2ng nh\u1EADp ti\xEAu \u0111\u1EC1 hi\u1EC3n th\u1ECB tr\xEAn Trang ch\u1EE7.","warning"),document.getElementById("pubhtml-title")?.focus();return}if(i.length>160){t.showToast("Ti\xEAu \u0111\u1EC1 t\u1ED1i \u0111a 160 k\xFD t\u1EF1.","warning"),document.getElementById("pubhtml-title")?.focus();return}const r=$=>{e.statusText=$;const T=document.getElementById("pubhtml-status-text");T?T.textContent=$:t.render()};e.saving=!0,W.disabled=!0;const h=W.querySelector("span");h&&(h.textContent="\u0110ang l\u01B0u...");let g="";try{let $="",T="",F="",B="";const j=(M,Q,Z,Je)=>{r(`\u0110ang t\u1EA3i g\xF3i HTML (${Z}/${Je} t\u1EC7p \xB7 \u0111\u1EE3t ${M}/${Q})...`)};if(e.uploadMode==="file"&&e.pendingBundle&&!e.pendingBundle.error){r("\u0110ang t\u1EA3i file HTML l\xEAn m\xE1y ch\u1EE7...");const M=await t.uploadHtmlAppBundle(e.pendingBundle,j);$=M.url,T=M.appKey,g=M.appKey,F=e.pendingFileName||e.pendingBundle.fileName||`${Ie(i)}.html`,B=e.pendingFileSize||_(t,M.totalBytes||e.pendingBundle.totalBytes)}else if(e.uploadMode==="code"&&String(e.codeInput||"").trim()){r("\u0110ang \u0111\xF3ng g\xF3i v\xE0 t\u1EA3i m\xE3 HTML l\xEAn m\xE1y ch\u1EE7...");const M=`${Ie(i)}.html`,Q=new File([e.codeInput],M,{type:"text/html"}),Z=await t.prepareAndUploadHtmlFile(Q,j);$=Z.url,T=Z.appKey,g=Z.appKey,F=M,B=Z.fileSize||_(t,Q.size)}else if(e.editingId&&e.existingFile)$=e.existingFile,T=e.existingAppKey||Ee(e.existingFile),F=e.pendingFileName||String(e.existingFile).split("/").pop()||"index.html",B=e.pendingFileSize||"";else{const M=e.uploadMode==="code"?"Vui l\xF2ng d\xE1n m\xE3 HTML tr\u01B0\u1EDBc khi \u0111\u0103ng.":e.pendingBundle?.error||"Vui l\xF2ng ch\u1ECDn file .html, .htm ho\u1EB7c .zip tr\u01B0\u1EDBc khi \u0111\u0103ng.";t.showToast(M,"warning"),e.saving=!1,e.statusText="",t.render();return}if(!$||!$.startsWith("/html-apps/")&&!$.startsWith("/html-docs/"))throw new Error("\u0110\u01B0\u1EDDng d\u1EABn file HTML sau khi t\u1EA3i l\xEAn kh\xF4ng h\u1EE3p l\u1EC7.");r("\u0110ang l\u01B0u v\xE0o Th\u01B0 vi\u1EC7n Trang ch\u1EE7...");const R=I(e.category)||Y(U(t)),S={title:i,category:R,categoryLabel:we(t,R),tone:["crimson","cobalt","emerald"].includes(e.tone)?e.tone:"crimson",cover:z(e.cover)||te,summary:String(e.summary||"").trim().slice(0,320),tags:Ue(e.tagsText),file:$,appKey:T,fileName:F,fileSize:B};e.editingId&&(S.id=e.editingId);const D=await t.apiFetch("/api/public-html/save",{method:"POST",body:S});if(!D||!D.ok)throw g&&typeof t.deleteHtmlAppBundle=="function"&&t.deleteHtmlAppBundle({appKey:g}).catch(()=>{}),new Error(D?.error||"Kh\xF4ng th\u1EC3 l\u01B0u m\u1EE5c HTML v\xE0o th\u01B0 vi\u1EC7n Trang ch\u1EE7.");const Ze=!!e.editingId;if(t.appState.data||(t.appState.data={}),Array.isArray(D.categories)&&(t.appState.data.publicHtmlCategories=D.categories),Array.isArray(D.items))t.appState.data.publicHtmlItems=D.items;else if(D.item){const M=x(t).filter(Q=>String(Q?.id||"")!==String(D.item.id||""));t.appState.data.publicHtmlItems=[D.item,...M]}ae(e,t),t.showToast(Ze?"\u0110\xE3 c\u1EADp nh\u1EADt m\u1EE5c HTML tr\xEAn Trang ch\u1EE7!":"\u0110\xE3 \u0111\u0103ng m\u1EE5c HTML l\xEAn Trang ch\u1EE7!","success"),t.render()}catch($){g&&typeof t.deleteHtmlAppBundle=="function"&&t.deleteHtmlAppBundle({appKey:g}).catch(()=>{}),e.saving=!1,e.statusText="",t.showToast($?.message||"C\xF3 l\u1ED7i x\u1EA3y ra khi l\u01B0u m\u1EE5c HTML.","error"),t.render()}});const X=document.getElementById("pubhtml-new-cat-input");X&&(X.oninput=()=>{e.newCatInput=X.value},X.onkeydown=i=>{i.key==="Enter"&&(i.preventDefault(),document.getElementById("pubhtml-add-cat-btn")?.click())});const C=document.getElementById("pubhtml-add-cat-btn");C&&(C.onclick=async()=>{if(e.catSaving)return;n();const i=String(e.newCatInput||"").trim();if(!i){t.showToast("Vui l\xF2ng nh\u1EADp t\xEAn ph\xE2n lo\u1EA1i m\u1EDBi.","warning"),document.getElementById("pubhtml-new-cat-input")?.focus();return}if(i.length>60){t.showToast("T\xEAn ph\xE2n lo\u1EA1i t\u1ED1i \u0111a 60 k\xFD t\u1EF1.","warning"),document.getElementById("pubhtml-new-cat-input")?.focus();return}e.catSaving=!0,t.render();try{const r=await a({label:i});e.newCatInput="",e.catSaving=!1,t.showToast(`\u0110\xE3 th\xEAm ph\xE2n lo\u1EA1i "${r.category?.label||i}".`,"success"),t.render()}catch(r){e.catSaving=!1,t.showToast(r?.message||"Kh\xF4ng th\u1EC3 th\xEAm ph\xE2n lo\u1EA1i m\u1EDBi.","error"),t.render()}}),document.querySelectorAll("[data-pubhtml-edit-cat]").forEach(i=>{i.onclick=()=>{if(e.catSaving)return;const r=I(i.getAttribute("data-pubhtml-edit-cat")),h=U(t).find(g=>g.id===r);h&&(n(),e.editingCatId=h.id,e.editingCatLabel=h.label,t.render(),setTimeout(()=>{const g=document.getElementById("pubhtml-edit-cat-input");g&&(g.focus(),typeof g.select=="function"&&g.select())},0))}});const q=document.getElementById("pubhtml-edit-cat-input");q&&(q.oninput=()=>{e.editingCatLabel=q.value},q.onkeydown=i=>{if(i.key==="Enter"){i.preventDefault();const r=q.getAttribute("data-pubhtml-edit-input")||e.editingCatId;document.querySelector(`[data-pubhtml-save-cat="${r}"]`)?.click()}else if(i.key==="Escape"){i.preventDefault();const r=q.getAttribute("data-pubhtml-edit-input")||e.editingCatId;document.querySelector(`[data-pubhtml-cancel-cat="${r}"]`)?.click()}}),document.querySelectorAll("[data-pubhtml-save-cat]").forEach(i=>{i.onclick=async()=>{if(e.catSaving)return;const r=I(i.getAttribute("data-pubhtml-save-cat"));if(!r)return;n();const h=String(e.editingCatLabel||"").trim();if(!h){t.showToast("T\xEAn ph\xE2n lo\u1EA1i kh\xF4ng \u0111\u01B0\u1EE3c \u0111\u1EC3 tr\u1ED1ng.","warning"),document.getElementById("pubhtml-edit-cat-input")?.focus();return}if(h.length>60){t.showToast("T\xEAn ph\xE2n lo\u1EA1i t\u1ED1i \u0111a 60 k\xFD t\u1EF1.","warning"),document.getElementById("pubhtml-edit-cat-input")?.focus();return}e.catSaving=!0,t.render();try{const g=await a({id:r,label:h});e.editingCatId="",e.editingCatLabel="",e.catSaving=!1,t.showToast(`\u0110\xE3 \u0111\u1ED5i t\xEAn th\xE0nh "${g.category?.label||h}".`,"success"),t.render()}catch(g){e.catSaving=!1,t.showToast(g?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ED5i t\xEAn ph\xE2n lo\u1EA1i.","error"),t.render()}}}),document.querySelectorAll("[data-pubhtml-cancel-cat]").forEach(i=>{i.onclick=()=>{n(),e.editingCatId="",e.editingCatLabel="",t.render()}}),document.querySelectorAll("[data-pubhtml-del-cat]").forEach(i=>{i.onclick=()=>{if(e.catSaving)return;const r=I(i.getAttribute("data-pubhtml-del-cat")),h=U(t);if(h.length<=1){t.showToast("C\u1EA7n gi\u1EEF l\u1EA1i \xEDt nh\u1EA5t 1 m\u1EE5c ph\xE2n lo\u1EA1i.","warning");return}const g=h.find(S=>S.id===r);if(!g)return;const T=h.filter(S=>S.id!==r)[0],B=x(t).filter(S=>I(S?.category)===r).length,j=B>0&&T?`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a ph\xE2n lo\u1EA1i "${g.label}"? ${B} m\u1EE5c hi\u1EC7n t\u1EA1i s\u1EBD t\u1EF1 \u0111\u1ED9ng chuy\u1EC3n sang "${T.label}".`:`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a ph\xE2n lo\u1EA1i "${g.label}" kh\xF4ng?`,R=async()=>{n(),e.catSaving=!0,t.render();try{const S=await t.apiFetch("/api/public-html/categories/delete",{method:"POST",body:{id:r}});if(!S||!S.ok)throw new Error(S?.error||"Kh\xF4ng th\u1EC3 x\xF3a ph\xE2n lo\u1EA1i n\xE0y.");Le(t,S);const D=U(t);e.category===r&&(e.category=Y(D)),e.filterCat===r&&(e.filterCat="all"),e.editingCatId===r&&(e.editingCatId="",e.editingCatLabel=""),e.catSaving=!1,t.showToast(`\u0110\xE3 x\xF3a ph\xE2n lo\u1EA1i "${g.label}".`,"success"),t.render()}catch(S){e.catSaving=!1,t.showToast(S?.message||"Kh\xF4ng th\u1EC3 x\xF3a ph\xE2n lo\u1EA1i n\xE0y.","error"),t.render()}};typeof t.openConfirmModal=="function"?t.openConfirmModal({title:"X\xE1c nh\u1EADn x\xF3a ph\xE2n lo\u1EA1i",message:j,confirmLabel:"X\xF3a ph\xE2n lo\u1EA1i",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:R}):typeof t.confirmAction=="function"?Promise.resolve(t.confirmAction(j)).then(S=>{S&&R()}):O.confirm(j)&&R()}});const ye=document.getElementById("pubhtml-search");ye&&(ye.oninput=()=>{e.searchQuery=ye.value;const i=document.getElementById("pubhtml-item-list");i&&(i.innerHTML=Ae(t,x(t),e),Fe(t,i))});const He=document.getElementById("pubhtml-toggle-cat-mgr");He&&(He.onclick=()=>{n(),e.catMgrExpanded=!e.catMgrExpanded,t.render()});const le=document.getElementById("pubhtml-cat-mgr-search");le&&(le.oninput=()=>{e.catMgrSearch=le.value;const i=N(le.value);document.querySelectorAll(".pubhtml-cat-chips .pubhtml-cat-chip").forEach(r=>{if(r.classList.contains("is-editing")){r.hidden=!1;return}const h=r.getAttribute("data-cat-chip-label")||r.textContent||"";r.hidden=!!(i&&!N(h).includes(i))})});const se=document.getElementById("pubhtml-filter-picker-toggle");se&&(se.onclick=i=>{i.stopPropagation(),e.filterPickerOpen=!e.filterPickerOpen;const r=se.closest(".pubhtml-cat-picker");if(r&&(r.classList.toggle("is-open",e.filterPickerOpen),se.setAttribute("aria-expanded",e.filterPickerOpen?"true":"false"),e.filterPickerOpen)){const h=document.getElementById("pubhtml-filter-picker-search");h&&setTimeout(()=>h.focus(),20)}});const oe=document.getElementById("pubhtml-filter-picker-search");oe&&(oe.oninput=()=>{e.filterPickerSearch=oe.value;const i=N(oe.value);let r=0;document.querySelectorAll(".pubhtml-cat-grid .pubhtml-cat-opt").forEach(g=>{const $=g.getAttribute("data-pubhtml-opt-label")||g.textContent||"",T=!i||N($).includes(i);g.hidden=!T,T&&(r+=1)});const h=document.getElementById("pubhtml-filter-picker-empty");h&&(h.hidden=r>0)}),document.querySelectorAll("[data-pubhtml-filter]").forEach(i=>{i.onclick=()=>{const r=i.getAttribute("data-pubhtml-filter")||"";if(new Set(["all",...U(t).map(g=>g.id)]).has(r)){if(e.filterPickerOpen=!1,e.filterCat===r){const g=document.querySelector(".pubhtml-cat-picker");g&&g.classList.remove("is-open");return}n(),e.filterCat=r,t.render()}}});const qe=i=>{const r=document.querySelector(".pubhtml-cat-picker.is-open");if(r&&(!i.target||!i.target.closest(".pubhtml-cat-picker"))){e.filterPickerOpen=!1,r.classList.remove("is-open");const h=document.getElementById("pubhtml-filter-picker-toggle");h&&h.setAttribute("aria-expanded","false")}};document.removeEventListener("click",O.__msMaiPubHtmlOutsidePicker),O.__msMaiPubHtmlOutsidePicker=qe,document.addEventListener("click",qe),Fe(t,document.getElementById("pubhtml-item-list")),document.querySelectorAll("[data-pubhtml-section]").forEach(i=>{i.onclick=()=>{const r=i.getAttribute("data-pubhtml-section");(r==="html"||r==="docs")&&(e.activeSection=r,t.render())}}),e.activeSection==="docs"&&Qe(t,e)}function Me(t){return String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").trim()}function be(t){t.editingId="",t.title="",t.category=t.categories[0]?.id||"tai-lieu-hoc-tap",t.summary="",t.fileUrl="",t.fileName="",t.fileSize="",t.fileType=""}async function Pe(t,e=!1){const a=ee(t).docs;if(a.loading&&!e)return;const s=++he;a.loading=!0,a.error="",t.render();try{const c=await t.apiFetch("/api/public/docs",{method:"GET"});if(s!==he)return;if(!c||!c.ok)throw new Error(c?.error||"Kh\xF4ng th\u1EC3 t\u1EA3i danh s\xE1ch t\xE0i li\u1EC7u.");a.categories=Array.isArray(c.categories)&&c.categories.length?c.categories:me.map(o=>({...o})),a.items=Array.isArray(c.items)?c.items:[],a.reactions=c.reactions&&typeof c.reactions=="object"?c.reactions:{},!a.categories.some(o=>o.id===a.category)&&a.categories[0]&&(a.category=a.categories[0].id),a.loadedOnce=!0,a.loading=!1,a.error=""}catch(c){if(s!==he)return;a.loading=!1,a.loadedOnce=!0,a.error=c?.message||"L\u1ED7i t\u1EA3i d\u1EEF li\u1EC7u t\xE0i li\u1EC7u."}t.render()}function We(t){return new Promise((e,n)=>{const a=new FileReader;a.onerror=()=>n(new Error("Kh\xF4ng th\u1EC3 \u0111\u1ECDc t\u1EC7p \u0111\xE3 ch\u1ECDn.")),a.onload=()=>e(String(a.result||"")),a.readAsDataURL(t)})}async function fe(t,e){const a=ee(t).docs;if(!e)return;const s=(e.name.match(/\.[^.]+$/)?.[0]||"").toLowerCase();if(!Se.has(s)){t.showToast("Ch\u1EC9 h\u1ED7 tr\u1EE3 file PDF, Word (.doc, .docx), h\xECnh \u1EA3nh (PNG, JPG, WEBP, GIF) ho\u1EB7c PPT/Excel.","error");return}if(e.size>15*1024*1024){t.showToast("Dung l\u01B0\u1EE3ng t\u1EC7p v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 15 MB.","error");return}a.uploadingFile=!0,t.render();try{const c=await We(e),o=await t.apiFetch("/api/upload",{method:"POST",body:{filename:e.name,dataUrl:c}});if(!o||!o.ok||!o.url)throw new Error(o?.error||"Kh\xF4ng th\u1EC3 t\u1EA3i t\u1EC7p l\xEAn m\xE1y ch\u1EE7.");a.fileUrl=String(o.url).trim(),a.fileName=e.name,a.fileSize=_(t,e.size),a.fileType=s===".pdf"?"PDF":s===".doc"||s===".docx"?"WORD":[".png",".jpg",".jpeg",".webp",".gif"].includes(s)?"IMAGE":"OTHER",String(a.title||"").trim()||(a.title=Be(t,e.name)),t.showToast(`\u0110\xE3 t\u1EA3i "${e.name}" l\xEAn! H\xE3y b\u1EA5m \u0110\u0103ng l\xEAn m\u1EE5c T\xE0i li\u1EC7u.`,"success")}catch(c){t.showToast(c?.message||"L\u1ED7i khi t\u1EA3i t\u1EC7p l\xEAn.","error")}finally{a.uploadingFile=!1,t.render()}}function Xe(t,e){const n=e.docs;!n.loadedOnce&&!n.loading&&setTimeout(()=>Pe(t,!1),0);const a=n.items.length,s=n.categories.length;let c=0;for(const d of n.items){const k=n.reactions[d.id];k&&Number(k.total)>0&&(c+=Number(k.total))}const o=Me(n.searchQuery),b=n.items.filter(d=>n.filterCat!=="all"&&d.category!==n.filterCat?!1:o?Me([d.title,d.fileName,d.categoryLabel,d.summary,d.fileType].join(" ")).includes(o):!0),v=!!n.editingId,f=n.fileType==="PDF"?"PDF":n.fileType==="WORD"?"WORD":n.fileType==="IMAGE"?"\u1EA2NH":"FILE";return`
      <div class="pubdocs-wrap space-y-4">
        <section class="mob-kpi-strip mob-kpi-3 pubhtml-kpi-strip grid grid-cols-3 gap-3" aria-label="Th\u1ED1ng k\xEA T\xE0i li\u1EC7u">
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted truncate">T\u1ED5ng file t\xE0i li\u1EC7u</div>
            <div class="text-lg sm:text-2xl font-black text-ink-navy font-display tabular-nums mt-1">${a}</div>
          </div>
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted truncate">Ph\xE2n lo\u1EA1i t\xE0i li\u1EC7u</div>
            <div class="text-lg sm:text-2xl font-black text-brand-red font-display tabular-nums mt-1">${s}</div>
          </div>
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted truncate">L\u01B0\u1EE3t th\u1EA3 c\u1EA3m x\xFAc</div>
            <div class="text-lg sm:text-2xl font-black text-emerald-700 font-display tabular-nums mt-1">${c}</div>
          </div>
        </section>

        <div id="pubdocs-editor-card" class="surface-panel p-5 sm:p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="text-base sm:text-lg font-extrabold text-ink-navy">
                ${v?"Ch\u1EC9nh s\u1EEDa T\xE0i li\u1EC7u c\xF4ng khai":"\u0110\u0103ng file PDF, Word, H\xECnh \u1EA3nh l\xEAn m\u1EE5c T\xE0i li\u1EC7u"}
              </h2>
              <p class="text-xs text-ink-muted mt-0.5">M\u1ECDi t\u1EC7p c\xF4 \u0111\u0103ng t\u1EA1i \u0111\xE2y s\u1EBD hi\u1EC3n th\u1ECB ngay tr\xEAn trang T\xE0i li\u1EC7u c\xF4ng khai \u0111\u1EC3 h\u1ECDc sinh xem ho\u1EB7c t\u1EA3i v\u1EC1.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <a href="/tu-hoc" target="_blank" rel="noopener" class="mat-secondary-pill-btn">Xem trang T\xE0i li\u1EC7u \u2197</a>
              <button type="button" id="btn-pubdocs-refresh" class="mat-secondary-pill-btn cursor-pointer" ${n.loading?"disabled":""}>
                ${n.loading?"\u0110ang t\u1EA3i...":"L\xE0m m\u1EDBi"}
              </button>
              ${v?'<button type="button" id="btn-pubdocs-cancel-edit" class="mat-secondary-pill-btn cursor-pointer">H\u1EE7y s\u1EEDa</button>':""}
            </div>
          </div>

          <input id="pubdocs-file-input" type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.png,.jpg,.jpeg,.webp,.gif" class="sr-only" />
          <label for="pubdocs-file-input" id="pubdocs-dropzone" class="coladmin-dropzone block cursor-pointer">
            ${n.uploadingFile?'<div class="coladmin-drop-empty"><strong class="text-sm text-ink-navy">\u0110ang t\u1EA3i file l\xEAn m\xE1y ch\u1EE7...</strong></div>':n.fileUrl?`
                  <div class="flex flex-wrap items-center justify-between gap-3">
                    <div class="flex items-center gap-3 min-w-0">
                      ${n.fileType==="IMAGE"?`<img src="${l(t,n.fileUrl)}" alt="" class="w-16 h-12 rounded-lg object-cover border border-slate-200 shrink-0" />`:`<span class="pubdocs-badge pubdocs-badge--${n.fileType.toLowerCase()}">${l(t,f)}</span>`}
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
              ${n.saving?"\u0110ang l\u01B0u...":v?"L\u01B0u thay \u0111\u1ED5i":"\u0110\u0103ng l\xEAn m\u1EE5c T\xE0i li\u1EC7u"}
            </button>
          </div>
        </div>

        <div class="surface-panel p-5 sm:p-6 space-y-3">
          <h3 class="text-sm sm:text-base font-extrabold text-ink-navy">Qu\u1EA3n l\xFD ph\xE2n lo\u1EA1i T\xE0i li\u1EC7u (${s})</h3>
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

          ${b.length===0?`
                <div class="p-6 text-center rounded-2xl border border-dashed border-slate-200 text-xs sm:text-sm text-ink-muted">
                  ${a===0?"Ch\u01B0a c\xF3 file PDF, Word ho\u1EB7c h\xECnh \u1EA3nh n\xE0o \u0111\u01B0\u1EE3c \u0111\u0103ng. C\xF4 ch\u1ECDn t\u1EC7p ph\xEDa tr\xEAn \u0111\u1EC3 \u0111\u0103ng l\xEAn m\u1EE5c T\xE0i li\u1EC7u nh\xE9!":"Kh\xF4ng t\xECm th\u1EA5y t\xE0i li\u1EC7u kh\u1EDBp v\u1EDBi b\u1ED9 l\u1ECDc."}
                </div>
              `:`
                <div class="space-y-3">
                  ${b.map(d=>{const k=String(d.fileType||"other").toLowerCase();return`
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
    `}function Qe(t,e){const n=e.docs,a=document.getElementById("btn-pubdocs-refresh");a&&(a.onclick=()=>Pe(t,!0));const s=document.getElementById("btn-pubdocs-cancel-edit");s&&(s.onclick=()=>{be(n),t.render()});const c=document.getElementById("pubdocs-file-input");c&&(c.onchange=()=>{const m=c.files?.[0];m&&fe(t,m),c.value=""});const o=document.getElementById("pubdocs-dropzone");o&&(o.ondragover=m=>{m.preventDefault(),o.classList.add("is-dragover")},o.ondragleave=()=>o.classList.remove("is-dragover"),o.ondrop=m=>{m.preventDefault(),o.classList.remove("is-dragover");const u=m.dataTransfer?.files?.[0];u&&fe(t,u)});const b=(m,u)=>{const y=document.getElementById(m);y&&(y.oninput=p=>{n[u]=p.target.value})};b("pubdocs-title-input","title"),b("pubdocs-summary-input","summary"),b("pubdocs-new-cat-input","newCatLabel");const v=document.getElementById("pubdocs-cat-select");v&&(v.onchange=m=>{n.category=m.target.value});const f=document.getElementById("btn-pubdocs-save");f&&(f.onclick=async()=>{const m=String(n.title||"").trim();if(!m){t.showToast("Vui l\xF2ng nh\u1EADp t\xEAn t\xE0i li\u1EC7u hi\u1EC3n th\u1ECB.","warning"),document.getElementById("pubdocs-title-input")?.focus();return}if(!n.fileUrl){t.showToast("Vui l\xF2ng t\u1EA3i file PDF, Word ho\u1EB7c h\xECnh \u1EA3nh tr\u01B0\u1EDBc khi \u0111\u0103ng.","warning");return}n.saving=!0,t.render();try{const u=n.categories.find(G=>G.id===n.category)||n.categories[0],y=await t.apiFetch("/api/public-docs/save",{method:"POST",body:{id:n.editingId||"",title:m,category:u?.id||"tai-lieu-hoc-tap",categoryLabel:u?.label||"T\xE0i li\u1EC7u h\u1ECDc t\u1EADp",summary:n.summary,fileUrl:n.fileUrl,fileName:n.fileName,fileSize:n.fileSize}});if(!y||!y.ok)throw new Error(y?.error||"Kh\xF4ng th\u1EC3 l\u01B0u t\xE0i li\u1EC7u.");Array.isArray(y.categories)&&(n.categories=y.categories),Array.isArray(y.items)&&(n.items=y.items);const p=!!n.editingId;be(n),t.showToast(p?"\u0110\xE3 c\u1EADp nh\u1EADt t\xE0i li\u1EC7u!":"\u0110\xE3 \u0111\u0103ng l\xEAn m\u1EE5c T\xE0i li\u1EC7u!","success")}catch(u){t.showToast(u?.message||"L\u1ED7i khi l\u01B0u t\xE0i li\u1EC7u.","error")}finally{n.saving=!1,t.render()}});const d=document.getElementById("btn-pubdocs-add-cat"),k=document.getElementById("pubdocs-new-cat-input"),w=async()=>{const m=String(n.newCatLabel||"").trim();if(!m){t.showToast("Vui l\xF2ng nh\u1EADp t\xEAn ph\xE2n lo\u1EA1i m\u1EDBi.","warning"),k?.focus();return}n.savingCat=!0,t.render();try{const u=await t.apiFetch("/api/public-docs/categories/save",{method:"POST",body:{label:m}});if(!u||!u.ok)throw new Error(u?.error||"Kh\xF4ng th\u1EC3 th\xEAm ph\xE2n lo\u1EA1i.");Array.isArray(u.categories)&&(n.categories=u.categories),Array.isArray(u.items)&&(n.items=u.items),u.category?.id&&(n.category=u.category.id),n.newCatLabel="",t.showToast(`\u0110\xE3 th\xEAm ph\xE2n lo\u1EA1i "${m}"!`,"success")}catch(u){t.showToast(u?.message||"Kh\xF4ng th\u1EC3 th\xEAm ph\xE2n lo\u1EA1i.","error")}finally{n.savingCat=!1,t.render()}};d&&(d.onclick=w),k&&(k.onkeydown=m=>{m.key==="Enter"&&(m.preventDefault(),w())}),document.querySelectorAll("[data-pubdocs-rename-cat]").forEach(m=>{m.onclick=()=>{const u=m.getAttribute("data-pubdocs-rename-cat")||"",y=n.categories.find(p=>p.id===u);y&&(n.renamingCatId=y.id,n.renamingCatLabel=y.label,t.render(),setTimeout(()=>document.getElementById("pubdocs-rename-cat-input")?.focus(),0))}});const L=document.getElementById("pubdocs-rename-cat-input");L&&(L.oninput=m=>{n.renamingCatLabel=m.target.value});const P=document.getElementById("btn-pubdocs-cancel-rename-cat");P&&(P.onclick=()=>{n.renamingCatId="",n.renamingCatLabel="",t.render()});const E=document.getElementById("btn-pubdocs-save-rename-cat");E&&(E.onclick=async()=>{const m=String(n.renamingCatLabel||"").trim();if(!(!m||!n.renamingCatId)){n.savingCat=!0,t.render();try{const u=await t.apiFetch("/api/public-docs/categories/save",{method:"POST",body:{id:n.renamingCatId,label:m}});if(!u||!u.ok)throw new Error(u?.error||"Kh\xF4ng th\u1EC3 \u0111\u1ED5i t\xEAn ph\xE2n lo\u1EA1i.");Array.isArray(u.categories)&&(n.categories=u.categories),Array.isArray(u.items)&&(n.items=u.items),n.renamingCatId="",n.renamingCatLabel="",t.showToast("\u0110\xE3 c\u1EADp nh\u1EADt t\xEAn ph\xE2n lo\u1EA1i.","success")}catch(u){t.showToast(u?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ED5i t\xEAn ph\xE2n lo\u1EA1i.","error")}finally{n.savingCat=!1,t.render()}}}),document.querySelectorAll("[data-pubdocs-delete-cat]").forEach(m=>{m.onclick=async()=>{const u=m.getAttribute("data-pubdocs-delete-cat")||"",y=n.categories.find(p=>p.id===u);if(y&&O.confirm(`X\xF3a ph\xE2n lo\u1EA1i "${y.label}"? C\xE1c t\xE0i li\u1EC7u thu\u1ED9c ph\xE2n lo\u1EA1i n\xE0y s\u1EBD chuy\u1EC3n sang ph\xE2n lo\u1EA1i kh\xE1c.`))try{const p=await t.apiFetch("/api/public-docs/categories/delete",{method:"POST",body:{id:u}});if(!p||!p.ok)throw new Error(p?.error||"Kh\xF4ng th\u1EC3 x\xF3a ph\xE2n lo\u1EA1i.");Array.isArray(p.categories)&&(n.categories=p.categories),Array.isArray(p.items)&&(n.items=p.items),n.filterCat===u&&(n.filterCat="all"),n.category===u&&n.categories[0]&&(n.category=n.categories[0].id),t.showToast("\u0110\xE3 x\xF3a ph\xE2n lo\u1EA1i.","info"),t.render()}catch(p){t.showToast(p?.message||"Kh\xF4ng th\u1EC3 x\xF3a ph\xE2n lo\u1EA1i.","error")}}});const A=document.getElementById("pubdocs-filter-cat");A&&(A.onchange=m=>{n.filterCat=m.target.value||"all",t.render()});const H=document.getElementById("pubdocs-search");H&&(H.oninput=m=>{n.searchQuery=m.target.value,t.render(),setTimeout(()=>{const u=document.getElementById("pubdocs-search");if(u){u.focus();const y=u.value.length;try{u.setSelectionRange(y,y)}catch{}}},0)}),document.querySelectorAll("[data-pubdocs-edit]").forEach(m=>{m.onclick=()=>{const u=m.getAttribute("data-pubdocs-edit"),y=n.items.find(p=>p.id===u);y&&(n.editingId=y.id,n.title=y.title||"",n.category=y.category||n.categories[0]?.id||"tai-lieu-hoc-tap",n.summary=y.summary||"",n.fileUrl=y.fileUrl||"",n.fileName=y.fileName||"",n.fileSize=y.fileSize||"",n.fileType=y.fileType||"",t.render(),setTimeout(()=>{document.getElementById("pubdocs-editor-card")?.scrollIntoView({behavior:"smooth",block:"start"})},20))}}),document.querySelectorAll("[data-pubdocs-delete]").forEach(m=>{m.onclick=async()=>{const u=m.getAttribute("data-pubdocs-delete"),y=n.items.find(p=>p.id===u);if(y&&O.confirm(`X\xF3a t\xE0i li\u1EC7u "${y.title}"?`))try{const p=await t.apiFetch("/api/public-docs/delete",{method:"POST",body:{id:u}});if(!p||!p.ok)throw new Error(p?.error||"Kh\xF4ng th\u1EC3 x\xF3a t\xE0i li\u1EC7u.");Array.isArray(p.categories)&&(n.categories=p.categories),Array.isArray(p.items)&&(n.items=p.items),n.editingId===u&&be(n),t.showToast("\u0110\xE3 x\xF3a t\xE0i li\u1EC7u.","info"),t.render()}catch(p){t.showToast(p?.message||"L\u1ED7i khi x\xF3a t\xE0i li\u1EC7u.","error")}}})}O.MS_MAI_PUBLIC_HTML_STUDIO={createInitialState:ge,render:Ge,bindEvents:Ve,normalizeCoverUrl:z}})(window);
