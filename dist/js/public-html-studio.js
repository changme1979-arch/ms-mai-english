(function(N){"use strict";const ee="/assets/cover-speak-english.webp",we=[{path:"/assets/cover-speak-english.webp",label:"Giao ti\u1EBFp English"},{path:"/assets/cover-french.webp",label:"Ti\u1EBFng Ph\xE1p"},{path:"/assets/cover-cambridge-cefr.webp",label:"Cambridge A1\u2013C2"},{path:"/assets/cover-deutsch.webp",label:"Ti\u1EBFng \u0110\u1EE9c"},{path:"/assets/cover-ielts.webp",label:"Luy\u1EC7n thi IELTS"},{path:"/assets/cover-toeic.webp",label:"Luy\u1EC7n thi TOEIC"},{path:"/assets/cover-global-success.webp",label:"Global Success"},{path:"/assets/cover-students-class.webp",label:"L\u1EDBp h\u1ECDc sinh \u0111\u1ED9ng"},{path:"/assets/card-html-game.svg",label:"Game t\u01B0\u01A1ng t\xE1c"},{path:"/assets/card-vocab-flashcard.svg",label:"T\u1EEB v\u1EF1ng"},{path:"/assets/card-grammar-notebook.svg",label:"Ng\u1EEF ph\xE1p"},{path:"/assets/card-listening-audio.svg",label:"Luy\u1EC7n nghe"},{path:"/assets/card-exam-reading.svg",label:"Luy\u1EC7n \u0111\u1EC1"},{path:"/assets/card-sky-emerald-pattern.svg",label:"Xanh ng\u1ECDc"},{path:"/assets/card-gold-orange-pattern.svg",label:"V\xE0ng cam"},{path:"/assets/card-pink-plum-pattern.svg",label:"H\u1ED3ng m\u1EADn"}],Se=new Set(we.map(t=>t.path)),$e=/^\/uploads\/[a-zA-Z0-9._-]+\.(?:png|jpe?g|webp|gif)$/i,de=new Map;function Te(t){const e=O(t);return e&&de.has(e)?de.get(e):e||""}function O(t){let e=String(t||"").trim();if(!e||e.includes("\\")||e.includes("..")||/[\x00-\x1f]/.test(e))return"";const i=N&&N.location&&typeof N.location.origin=="string"?N.location.origin:"";if(i&&i!=="null"&&e.startsWith(i+"/")&&(e=e.slice(i.length)),/^\/\//.test(e)||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(e))return"";const a=e.split(/[?#]/)[0].trim();if(!a)return"";const l="/"+a.replace(/^\/+/,"");return Se.has(l)||$e.test(l)?l:""}function nt(t){return!!O(t)}function te(t){const e=O(t);return!!(e&&!Se.has(e)&&$e.test(e))}function _e(t){return new Promise((e,i)=>{const a=(s,n,d)=>{const k=Math.min(1,800/(n||800),500/(d||500)),v=Math.max(1,Math.round((n||800)*k)),I=Math.max(1,Math.round((d||500)*k)),w=document.createElement("canvas");w.width=v,w.height=I;const F=w.getContext("2d");if(!F)return null;F.drawImage(s,0,0,v,I);const A=w.toDataURL("image/webp",.82);return A.startsWith("data:image/webp")?{dataUrl:A,filename:"cover.webp"}:{dataUrl:w.toDataURL("image/jpeg",.85),filename:"cover.jpg"}},l=()=>{const s=new FileReader;s.onerror=()=>i(new Error("Kh\xF4ng th\u1EC3 \u0111\u1ECDc file \u1EA3nh \u0111\xE3 ch\u1ECDn.")),s.onload=()=>{const n=String(s.result||""),d=new Image;d.onerror=()=>i(new Error("File \u1EA3nh kh\xF4ng h\u1EE3p l\u1EC7 ho\u1EB7c b\u1ECB h\u1ECFng.")),d.onload=()=>{try{const u=a(d,d.naturalWidth,d.naturalHeight);e(u||{dataUrl:n,filename:t.name||"cover.png"})}catch{e({dataUrl:n,filename:t.name||"cover.png"})}},d.src=n},s.readAsDataURL(t)};typeof createImageBitmap=="function"?createImageBitmap(t).then(s=>{try{const n=a(s,s.width,s.height);if(typeof s.close=="function"&&s.close(),n){e(n);return}l()}catch{try{typeof s.close=="function"&&s.close()}catch{}l()}}).catch(l):l()})}const ne=[{id:"game",label:"Game vui"},{id:"doc",label:"T\xE0i li\u1EC7u"}];function ue(t){const e=String(t||"").trim().slice(0,60);return/^game\s+vui\s+html5?$/i.test(e)?"Game vui":/^tài\s+liệu\s+html5?$/i.test(e)?"T\xE0i li\u1EC7u":e}function lt(t){const e=String(t||"").trim().slice(0,40);return/^html5?\s+tương\s+tác$/i.test(e)?"T\u01B0\u01A1ng t\xE1c":e}const Ve=/^[a-z0-9][a-z0-9_-]{0,47}$/;let pe=null,Ie=0;function L(t){const e=String(t||"").trim().toLowerCase().replace(/[^a-z0-9_-]/g,"");return!e||e==="all"||e==="soon"||!Ve.test(e)?"":e}function le(t){return t==="game"?"Game vui":t==="doc"?"T\xE0i li\u1EC7u":t||"T\xE0i li\u1EC7u"}function D(t){const e=t?.appState?.data?.publicHtmlCategories,i=Array.isArray(e)&&e.length>0?e:ne,a=[],l=new Set;return i.forEach(n=>{if(!n||typeof n!="object")return;const d=L(n.id);if(!d||l.has(d))return;l.add(d);const u=ue(n.label)||le(d);a.push({id:d,label:u})}),a.length===0&&ne.forEach(n=>{l.add(n.id),a.push({...n})}),G(t).forEach(n=>{if(!n||typeof n!="object")return;const d=L(n.category);if(!d||l.has(d))return;l.add(d);const u=ue(n.categoryLabel)||le(d);a.push({id:d,label:u})}),a.sort((n,d)=>String(n.label||"").localeCompare(String(d.label||""),"vi",{sensitivity:"base",numeric:!0})),a}function he(t,e,i){const a=L(e),s=D(t).find(d=>d.id===a);if(s&&s.label)return s.label;const n=String(i||"").trim().slice(0,60);return n||le(a||"doc")}function Y(t){if(!Array.isArray(t)||t.length===0)return"game";const e=t.find(i=>i.id==="game");return e?e.id:t[0].id}const be=[{id:"tai-lieu-hoc-tap",label:"T\xE0i li\u1EC7u h\u1ECDc t\u1EADp",count:0},{id:"de-on-tap",label:"\u0110\u1EC1 \xF4n t\u1EADp",count:0},{id:"ngu-phap-tu-vung",label:"Ng\u1EEF ph\xE1p & T\u1EEB v\u1EF1ng",count:0}],Ee=new Set([".pdf",".doc",".docx",".ppt",".pptx",".xls",".xlsx",".png",".jpg",".jpeg",".webp",".gif"]);let me=0;function Be(){return{loading:!1,loadedOnce:!1,error:"",categories:be.map(t=>({...t})),items:[],reactions:{},editingId:"",title:"",category:"tai-lieu-hoc-tap",summary:"",fileUrl:"",fileName:"",fileSize:"",fileType:"",uploadingFile:!1,saving:!1,newCatLabel:"",renamingCatId:"",renamingCatLabel:"",savingCat:!1,filterCat:"all",searchQuery:""}}function ge(){return{activeSection:"html",docs:Be(),step:1,uploadMode:"file",editingId:"",title:"",category:"game",tone:"crimson",cover:ee,customCoverUrl:"",customCoverPreview:"",uploadingCover:!1,summary:"",tagsText:"T\u01B0\u01A1ng t\xE1c, Mi\u1EC5n ph\xED",codeInput:"",pendingBundle:null,pendingFileName:"",pendingFileSize:"",existingFile:"",existingAppKey:"",saving:!1,statusText:"",searchQuery:"",filterCat:"all",newCatInput:"",editingCatId:"",editingCatLabel:"",catSaving:!1,catMgrExpanded:!1,catMgrSearch:"",filterPickerOpen:!1,filterPickerSearch:"",quickCatOpen:!1,quickCatLabel:"",quickCatSaving:!1}}function ie(t){(!t.appState.publicHtmlStudio||typeof t.appState.publicHtmlStudio!="object")&&(t.appState.publicHtmlStudio=ge());const e=t.appState.publicHtmlStudio;e.uploadMode="file",e.step!==1&&e.step!==2&&(e.step=1),e.editingId?e.step=2:e.step===2&&(e.pendingBundle&&!e.pendingBundle.error||(e.step=1));const i=D(t),a=new Set(i.map(n=>n.id)),l=L(e.category);!l||!a.has(l)?e.category=Y(i):e.category=l,["crimson","cobalt","emerald"].includes(e.tone)||(e.tone="crimson"),e.activeSection!=="html"&&e.activeSection!=="docs"&&(e.activeSection="html"),!e.docs||typeof e.docs!="object"?e.docs=Be():((!Array.isArray(e.docs.categories)||e.docs.categories.length===0)&&(e.docs.categories=be.map(n=>({...n}))),Array.isArray(e.docs.items)||(e.docs.items=[]),(!e.docs.reactions||typeof e.docs.reactions!="object")&&(e.docs.reactions={}),!e.docs.category&&e.docs.categories[0]&&(e.docs.category=e.docs.categories[0].id)),e.customCoverUrl=te(e.customCoverUrl)?O(e.customCoverUrl):"",e.cover=O(e.cover)||ee,!e.customCoverUrl&&te(e.cover)&&(e.customCoverUrl=e.cover),typeof e.customCoverPreview!="string"&&(e.customCoverPreview=""),e.uploadingCover=!!e.uploadingCover,e.catMgrExpanded=!!e.catMgrExpanded,typeof e.catMgrSearch!="string"&&(e.catMgrSearch=""),e.filterPickerOpen=!!e.filterPickerOpen,typeof e.filterPickerSearch!="string"&&(e.filterPickerSearch="");const s=e.filterCat==="all"?"all":L(e.filterCat);return s!=="all"&&!a.has(s)?e.filterCat="all":e.filterCat=s||"all",typeof e.newCatInput!="string"&&(e.newCatInput=""),typeof e.editingCatId!="string"&&(e.editingCatId=""),typeof e.editingCatLabel!="string"&&(e.editingCatLabel=""),typeof e.quickCatLabel!="string"&&(e.quickCatLabel=""),e.quickCatOpen=!!e.quickCatOpen,e.catSaving=!!e.catSaving,e.quickCatSaving=!!e.quickCatSaving,e}function se(t,e){const i=t.searchQuery||"",a=t.filterCat||"all",l=t.newCatInput||"",s=t.editingCatId||"",n=t.editingCatLabel||"",d=Y(D(e));Object.assign(t,ge(),{category:d,searchQuery:i,filterCat:a,newCatInput:l,editingCatId:s,editingCatLabel:n})}function r(t,e){return t&&typeof t.escapeHtml=="function"?t.escapeHtml(e):String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function R(t){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase().trim()}function Le(t){return R(t).replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60)||"index"}function fe(t){const e=String(t||"").trim().match(/^\/html-apps\/([a-zA-Z0-9_-]{4,100})(?:\/|$)/);return e?e[1]:""}function J(t,e){if(t&&typeof t.formatAppBundleSize=="function")return t.formatAppBundleSize(e);const i=Number(e||0);return i>=1024*1024?`${(i/(1024*1024)).toFixed(2).replace(/\.?0+$/,"")} MB`:`${Math.max(1,Math.round(i/1024))} KB`}function Ae(t,e){return t&&typeof t.suggestTitleFromFilename=="function"?t.suggestTitleFromFilename(e):String(e||"").replace(/\.[^.]+$/,"").replace(/[-_]+/g," ").replace(/\s+/g," ").trim()}function Ge(t){return String(t||"").split(",").map(e=>e.trim()).filter(Boolean).slice(0,5).map(e=>e.slice(0,40))}function G(t){const e=t?.appState?.data?.publicHtmlItems;return Array.isArray(e)?e:[]}function Fe(t){const e=new Map;return t.forEach(i=>{if(!i||typeof i!="object")return;const a=L(i.category)||"doc";e.set(a,(e.get(a)||0)+1)}),e}function He(t,e){t.appState.data||(t.appState.data={}),Array.isArray(e?.categories)&&(t.appState.data.publicHtmlCategories=e.categories),Array.isArray(e?.items)&&(t.appState.data.publicHtmlItems=e.items)}function We(t){if(!t||typeof t.apiFetch!="function")return;const e=t?.appState?.data?.publicHtmlCategories;Array.isArray(e)&&e.length>0||pe||Date.now()-Ie<3e3||(pe=Promise.resolve().then(()=>t.apiFetch("/api/public/html-library")).then(i=>{if(!i||!i.ok)return;t.appState.data||(t.appState.data={});let a=!1;Array.isArray(i.categories)&&i.categories.length>0&&(t.appState.data.publicHtmlCategories=i.categories,a=!0),Array.isArray(i.items)&&(!Array.isArray(t.appState.data.publicHtmlItems)||t.appState.data.publicHtmlItems.length===0)&&(t.appState.data.publicHtmlItems=i.items,a=!0),a&&t.appState?.screen==="teacher"&&t.appState?.teacherTab==="publicHtml"&&typeof t.render=="function"&&t.render()}).catch(()=>{}).finally(()=>{pe=null,Ie=Date.now()}))}function Xe(t,e){const i=R(e.searchQuery),a=e.filterCat||"all";return t.filter(l=>{if(!l||typeof l!="object")return!1;const s=L(l.category)||"doc";return a!=="all"&&s!==a?!1:i?R([l.title,l.fileName,l.summary,l.categoryLabel,...Array.isArray(l.tags)?l.tags:[]].join(" ")).includes(i):!0})}const z={upload:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="19" height="19" aria-hidden="true"><path d="M12 15V4"/><path d="m7 9 5-5 5 5"/><path d="M5 17v2a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2"/></svg>',search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',edit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" width="15" height="15" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>',trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" width="15" height="15" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>'};function Ze(t){return(Array.isArray(t)?t:[]).slice().sort((e,i)=>String(e?.label||"").localeCompare(String(i?.label||""),"vi",{sensitivity:"base",numeric:!0}))}function Pe(t){const e=String(t||"").trim();if(!e)return"\u2014";const i=e.match(/(\d{1,2}\/\d{1,2}\/\d{4})/);return i?i[1]:e}function Me(t){const e=String(t?.fileExt||"").replace(/^\./,"").trim(),i=String(t?.fileName||"").match(/\.([a-zA-Z0-9]{1,5})$/)?.[1]||"",a=(e||i).toUpperCase(),l=String(t?.fileType||"").toUpperCase();return l==="PDF"||a==="PDF"?{label:"PDF",cls:"is-pdf"}:l==="WORD"||a==="DOCX"||a==="DOC"?{label:a==="DOC"?"DOC":"DOCX",cls:"is-word"}:l==="IMAGE"||["PNG","JPG","JPEG","WEBP","GIF"].includes(a)?{label:a?a.slice(0,4):"\u1EA2NH",cls:"is-image"}:{label:a?a.slice(0,4):"FILE",cls:"is-other"}}function Qe(t,e,i,a){const l=e.length>1,s=e.length>8,n=R(a.catMgrSearch||""),d=e.map(u=>{const p=i.get(u.id)||0,k=a.editingCatId===u.id,v=n&&!k&&!R(u.label).includes(n)?" hidden":"";return k?`
            <div class="publib-cat-row is-editing" data-pubhtml-cat-chip="${r(t,u.id)}">
              <input id="pubhtml-edit-cat-input" data-pubhtml-edit-input="${r(t,u.id)}" type="text" maxlength="60" class="publib-input publib-cat-edit-input" value="${r(t,a.editingCatLabel)}" placeholder="T\xEAn ph\xE2n lo\u1EA1i..." ${a.catSaving?"disabled":""} />
              <div class="publib-cat-actions">
                <button type="button" data-pubhtml-save-cat="${r(t,u.id)}" class="publib-cat-mini-btn is-save" ${a.catSaving?"disabled":""}>${a.catSaving?"...":"L\u01B0u"}</button>
                <button type="button" data-pubhtml-cancel-cat="${r(t,u.id)}" class="publib-cat-mini-btn" ${a.catSaving?"disabled":""}>H\u1EE7y</button>
              </div>
            </div>
          `:`
          <div class="publib-cat-row" data-pubhtml-cat-chip="${r(t,u.id)}" data-cat-chip-label="${r(t,u.label)}"${v}>
            <span class="publib-cat-name" title="${r(t,u.label)}">${r(t,u.label)}</span>
            <span class="publib-cat-count">${p}</span>
            <div class="publib-cat-actions">
              <button type="button" data-pubhtml-edit-cat="${r(t,u.id)}" class="publib-icon-btn" aria-label="\u0110\u1ED5i t\xEAn ph\xE2n lo\u1EA1i ${r(t,u.label)}" title="\u0110\u1ED5i t\xEAn" ${a.catSaving?"disabled":""}>${z.edit}</button>
              <button type="button" data-pubhtml-del-cat="${r(t,u.id)}" class="publib-icon-btn is-danger" aria-label="X\xF3a ph\xE2n lo\u1EA1i ${r(t,u.label)}" title="${l?"X\xF3a ph\xE2n lo\u1EA1i":"C\u1EA7n gi\u1EEF l\u1EA1i \xEDt nh\u1EA5t 1 ph\xE2n lo\u1EA1i"}" ${!l||a.catSaving?"disabled":""}>${z.trash}</button>
            </div>
          </div>
        `}).join("");return`
      <section class="publib-side-card" aria-label="Ph\xE2n lo\u1EA1i T\u1EF1 h\u1ECDc">
        <div class="publib-side-head">
          <h2 class="publib-side-title">Ph\xE2n lo\u1EA1i T\u1EF1 h\u1ECDc</h2>
          <span class="publib-az-badge">A\u2013Z</span>
        </div>
        ${s?`<input id="pubhtml-cat-mgr-search" type="search" class="publib-input publib-cat-search" placeholder="T\xECm ph\xE2n lo\u1EA1i..." value="${r(t,a.catMgrSearch||"")}" />`:""}
        <div class="publib-cat-list pubhtml-cat-chips">${d}</div>
        <div class="publib-cat-add">
          <input id="pubhtml-new-cat-input" type="text" maxlength="60" class="publib-input" placeholder="Th\xEAm ph\xE2n lo\u1EA1i..." value="${r(t,a.newCatInput)}" ${a.catSaving?"disabled":""} />
          <button type="button" id="pubhtml-add-cat-btn" class="publib-btn-crimson publib-btn-add" ${a.catSaving?"disabled":""}>Th\xEAm</button>
        </div>
      </section>
    `}const st=[{key:"like",icon:"/assets/reactions/thich.svg",label:"Th\xEDch"},{key:"love",icon:"/assets/reactions/yeu-thich.svg",label:"Y\xEAu th\xEDch"},{key:"haha",icon:"/assets/reactions/haha.svg",label:"Haha"},{key:"wow",icon:"/assets/reactions/wow.svg",label:"Wow"},{key:"sad",icon:"/assets/reactions/buon.svg",label:"Bu\u1ED3n"},{key:"angry",icon:"/assets/reactions/phan-no.svg",label:"Ph\u1EABn n\u1ED9"},{key:"dislike",icon:"/assets/reactions/khong-thich.svg",label:"Kh\xF4ng th\xEDch"}];function Je(t,e){const i=t.appState?.data?.publicHtmlReactions,a=i&&typeof i=="object"?i[e]:null;return!a||Number(a.total||0)<=0?"":`<span class="publib-item-react">\xB7 ${Number(a.total)} c\u1EA3m x\xFAc</span>`}function qe(t,e,i){const a=Xe(e,i);return e.length===0?`
        <tr>
          <td colspan="5" class="publib-empty-cell">
            <strong>Ch\u01B0a c\xF3 m\u1EE5c HTML c\xF4ng khai n\xE0o</strong>
            <span>C\xF4 Mai h\xE3y t\u1EA3i file .html / .zip \u1EDF khung b\xEAn ph\u1EA3i \u0111\u1EC3 \u0111\u0103ng l\xEAn Trang ch\u1EE7.</span>
          </td>
        </tr>
      `:a.length===0?`
        <tr>
          <td colspan="5" class="publib-empty-cell">
            <strong>Kh\xF4ng t\xECm th\u1EA5y m\u1EE5c ph\xF9 h\u1EE3p</strong>
            <span>Th\u1EED \u0111\u1ED5i t\u1EEB kh\xF3a t\xECm ki\u1EBFm ho\u1EB7c ch\u1ECDn "T\u1EA5t c\u1EA3 ph\xE2n lo\u1EA1i".</span>
          </td>
        </tr>
      `:a.map(l=>{const s=String(l.id||""),n=L(l.category)||"doc",d=ue(he(t,n,l.categoryLabel))||le(n),u=String(l.file||""),p=l.fileName||(u?u.split("/").pop():"")||"index.html",k=/\.zip$/i.test(p),v=k?"ZIP":"HTML",I=k?"is-zip":"is-html",w=!l.hidden,F=i.editingId&&i.editingId===s,A=Pe(l.createdAt);return`
          <tr class="publib-tr${F?" is-editing":""}${w?"":" is-hidden-item"}" data-pubhtml-id="${r(t,s)}">
            <td class="publib-td-title">
              <div class="publib-item-cell">
                <span class="publib-type-badge ${I}">${v}</span>
                <div class="publib-item-meta">
                  ${u?`<a href="${r(t,u)}" target="_blank" rel="noopener" class="publib-item-link" title="${r(t,l.title||"Kh\xF4ng ti\xEAu \u0111\u1EC1")}">${r(t,l.title||"Kh\xF4ng ti\xEAu \u0111\u1EC1")}</a>`:`<span class="publib-item-link">${r(t,l.title||"Kh\xF4ng ti\xEAu \u0111\u1EC1")}</span>`}
                  <div class="publib-item-sub">
                    <span class="publib-item-fname">${r(t,p)}</span>
                    ${Je(t,s)}
                  </div>
                </div>
              </div>
            </td>
            <td class="publib-td-cat" data-label="Ph\xE2n lo\u1EA1i">
              <span class="publib-cat-badge">${r(t,d)}</span>
            </td>
            <td class="publib-td-date" data-label="Ng\xE0y \u0111\u0103ng">${r(t,A)}</td>
            <td class="publib-td-toggle" data-label="Hi\u1EC3n th\u1ECB">
              <button type="button" role="switch" aria-checked="${w?"true":"false"}" aria-label="${w?"\u1EA8n kh\u1ECFi Trang ch\u1EE7":"Hi\u1EC7n l\xEAn Trang ch\u1EE7"}: ${r(t,l.title||"")}" data-pubhtml-toggle="${r(t,s)}" class="publib-switch${w?" is-on":""}" title="${w?"\u0110ang hi\u1EC3n th\u1ECB \u2014 b\u1EA5m \u0111\u1EC3 \u1EA9n":"\u0110ang \u1EA9n \u2014 b\u1EA5m \u0111\u1EC3 hi\u1EC3n th\u1ECB"}">
                <span class="publib-switch-thumb" aria-hidden="true"></span>
              </button>
            </td>
            <td class="publib-td-actions" data-label="Thao t\xE1c">
              <div class="publib-row-actions">
                <button type="button" data-pubhtml-edit="${r(t,s)}" class="publib-icon-btn" aria-label="S\u1EEDa ${r(t,l.title||"")}" title="S\u1EEDa">${z.edit}</button>
                <button type="button" data-pubhtml-delete="${r(t,s)}" class="publib-icon-btn is-danger" aria-label="X\xF3a ${r(t,l.title||"")}" title="X\xF3a">${z.trash}</button>
              </div>
            </td>
          </tr>
        `}).join("")}function Ye(t){const e=ie(t),i=G(t),a=D(t),l=Fe(i),s=i.length,n=a[0]||ne[0],d=l.get(n.id)||0,u=t?.ICONS?.upload||"",p=t?.ICONS?.codeTag||"",k=t?.ICONS?.globe||"",v=t?.ICONS?.search||"",I=!!(e.pendingBundle&&!e.pendingBundle.error),w=I?e.pendingFileName||e.pendingBundle.fileName||"index.html":e.editingId&&e.existingFile?`\u0110ang d\xF9ng: ${e.pendingFileName||e.existingFile}`:"Ch\u1ECDn ho\u1EB7c k\xE9o th\u1EA3 file .html, .htm ho\u1EB7c .zip",F=I?`${e.pendingFileSize||J(t,e.pendingBundle.totalBytes)} \xB7 ${e.pendingBundle.files?.length||1} t\u1EC7p \xB7 Nh\u1EA5n \u0111\u1EC3 \u0111\u1ED5i file kh\xE1c`:e.editingId&&e.existingFile?`${e.pendingFileSize?`${e.pendingFileSize} \xB7 `:""}Ch\u1ECDn file m\u1EDBi n\u1EBFu mu\u1ED1n thay th\u1EBF`:"H\u1ED7 tr\u1EE3 1 file HTML t\u1EF1 ch\u1EE9a ho\u1EB7c g\xF3i ZIP c\xF3 CSS/JS/\u1EA3nh/\xE2m thanh \u0111i k\xE8m",A=I&&Array.isArray(e.pendingBundle.htmlEntries)?e.pendingBundle.htmlEntries:[],K=e.uploadMode==="file"&&A.length>1?`
          <div class="pubhtml-field">
            <label for="pubhtml-entry-select" class="pubhtml-label">Trang m\u1EDF \u0111\u1EA7u trong g\xF3i ZIP</label>
            <select id="pubhtml-entry-select" class="pubhtml-select">
              ${A.map(y=>`<option value="${r(t,y)}" ${y===e.pendingBundle.entryFile?"selected":""}>${r(t,y)}</option>`).join("")}
            </select>
          </div>
        `:"",U=e.editingId?e.step==="code"?"code":2:e.step||1,m=e.uploadMode==="code"&&String(e.codeInput||"").trim()?`\u2713 M\xE3 HTML \u0111\xE3 s\u1EB5n s\xE0ng \xB7 ${J(t,new Blob([e.codeInput]).size)}`:I?`\u2713 ${e.pendingFileName||e.pendingBundle.fileName||"index.html"} \xB7 ${e.pendingFileSize||J(t,e.pendingBundle.totalBytes)}`:e.editingId&&e.existingFile?`\u0110ang d\xF9ng: ${e.pendingFileName||e.existingFile}${e.pendingFileSize?` \xB7 ${e.pendingFileSize}`:""}`:"",h=U===1?`
          <input id="pubhtml-file-input" type="file" accept=".html,.htm,.zip" class="sr-only" />
          <label for="pubhtml-file-input" id="pubhtml-dropzone" class="publib-dropzone">
            <span class="publib-drop-icon" aria-hidden="true">${z.upload}</span>
            <span class="publib-drop-title">T\u1EA3i file .html, .htm ho\u1EB7c .zip</span>
            <span class="publib-drop-sub">K\xE9o th\u1EA3 ho\u1EB7c b\u1EA5m \u0111\u1EC3 ch\u1ECDn file</span>
          </label>
          ${e.pendingBundle&&e.pendingBundle.error?`<div class="pubhtml-error-banner" role="alert">${r(t,e.pendingBundle.error)}</div>`:""}
          ${e.statusText?`<div id="pubhtml-status-text" class="pubhtml-status-text" role="status" aria-live="polite">${r(t,e.statusText)}</div>`:""}
        `:U==="code"?`
          <div class="pubhtml-source-block">
            <div class="pubhtml-code-step-head">
              <label for="pubhtml-code-input" class="pubhtml-label">M\xE3 ngu\u1ED3n HTML5</label>
              <button type="button" id="pubhtml-back-step1" class="pubhtml-ready-btn">${e.editingId?"\u2190 Quay l\u1EA1i c\u1EA5u h\xECnh":"\u2190 Ch\u1ECDn c\xE1ch kh\xE1c"}</button>
            </div>
            <textarea id="pubhtml-code-input" class="pubhtml-code-textarea" rows="8" placeholder="D\xE1n to\xE0n b\u1ED9 m\xE3 &lt;!DOCTYPE html&gt;...&lt;/html&gt; v\xE0o \u0111\xE2y...">${r(t,e.codeInput)}</textarea>
            ${e.editingId&&e.existingFile?`<p class="pubhtml-field-hint">\u0110\u1EC3 tr\u1ED1ng \xF4 n\xE0y n\u1EBFu mu\u1ED1n gi\u1EEF nguy\xEAn file hi\u1EC7n t\u1EA1i (${r(t,e.pendingFileName||e.existingFile)}).</p>`:""}
            <div class="pubhtml-form-actions">
              <button type="button" id="pubhtml-code-continue" class="pubhtml-btn-primary">
                <span>Ti\u1EBFp t\u1EE5c c\u1EA5u h\xECnh \u2192</span>
              </button>
            </div>
          </div>
        `:`
          <div class="pubhtml-ready-bar">
            <input id="pubhtml-file-input" type="file" accept=".html,.htm,.zip" class="sr-only" />
            <div class="pubhtml-ready-badge">${r(t,m)}</div>
            <div class="pubhtml-ready-actions">
              <label for="pubhtml-file-input" id="pubhtml-change-file" class="pubhtml-ready-btn">\u0110\u1ED5i file</label>
              ${e.editingId?"":'<button type="button" id="pubhtml-reset-step1" class="pubhtml-ready-btn">\u2190 Ch\u1ECDn l\u1EA1i</button>'}
            </div>
          </div>
          ${e.pendingBundle&&e.pendingBundle.error?`<div class="pubhtml-error-banner" role="alert">${r(t,e.pendingBundle.error)}</div>`:""}
          ${K}

          <div class="pubhtml-fields-grid">
            <div class="pubhtml-field pubhtml-field-span2">
              <label for="pubhtml-title" class="pubhtml-label">Ti\xEAu \u0111\u1EC1 hi\u1EC3n th\u1ECB <span class="text-rose-600">*</span></label>
              <input id="pubhtml-title" type="text" required maxlength="160" class="pubhtml-input" placeholder="V\xED d\u1EE5: Game L\u1EADt Th\u1EBB T\u1EEB V\u1EF1ng Unit 5" value="${r(t,e.title)}" />
            </div>

            <div class="pubhtml-field">
              <label for="pubhtml-category" class="pubhtml-label">Ph\xE2n lo\u1EA1i</label>
              <div class="pubhtml-cat-select-row">
                <select id="pubhtml-category" class="pubhtml-select">
                  ${a.map(y=>`<option value="${r(t,y.id)}" ${e.category===y.id?"selected":""}>${r(t,y.label)}</option>`).join("")}
                </select>
                <button type="button" id="pubhtml-quick-add-cat" class="pubhtml-quick-cat-btn" aria-expanded="${e.quickCatOpen?"true":"false"}">+ T\u1EA1o m\u1EDBi</button>
              </div>
              ${e.quickCatOpen?`
                    <div class="pubhtml-quick-cat-box">
                      <input id="pubhtml-quick-cat-input" type="text" maxlength="60" class="pubhtml-input pubhtml-quick-cat-input" placeholder="T\xEAn ph\xE2n lo\u1EA1i m\u1EDBi..." value="${r(t,e.quickCatLabel)}" ${e.quickCatSaving?"disabled":""} />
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
              <input id="pubhtml-tags" type="text" maxlength="200" class="pubhtml-input" placeholder="T\u01B0\u01A1ng t\xE1c, Mi\u1EC5n ph\xED" value="${r(t,e.tagsText)}" />
            </div>

            <div class="pubhtml-field pubhtml-field-span2">
              <label for="pubhtml-summary" class="pubhtml-label">M\xF4 t\u1EA3 ng\u1EAFn</label>
              <textarea id="pubhtml-summary" class="pubhtml-textarea" rows="2" maxlength="320" placeholder="M\xF4 t\u1EA3 1\u20132 c\xE2u \u0111\u1EC3 h\u1ECDc sinh v\xE0 ph\u1EE5 huynh bi\u1EBFt n\u1ED9i dung b\xEAn trong...">${r(t,e.summary)}</textarea>
            </div>

            <div class="pubhtml-field pubhtml-field-span2">
              <span class="pubhtml-label">\u1EA2nh b\xECa th\u1EBB tr\xEAn Trang ch\u1EE7</span>
              <input id="pubhtml-cover-file-input" type="file" accept="image/png,image/jpeg,image/webp,image/gif" hidden />
              <div class="pubhtml-cover-grid">
                ${we.map(y=>`
                    <button type="button" data-pubhtml-cover="${r(t,y.path)}" class="pubhtml-cover-option ${e.cover===y.path?"is-selected":""}" aria-pressed="${e.cover===y.path?"true":"false"}">
                      <img src="${r(t,y.path)}" alt="${r(t,y.label)}" class="pubhtml-cover-thumb" />
                      <span class="pubhtml-cover-label">${r(t,y.label)}</span>
                    </button>
                  `).join("")}
                ${te(e.customCoverUrl)||e.customCoverPreview?`
                      <button type="button" id="pubhtml-cover-custom-btn" data-pubhtml-cover="${r(t,e.customCoverUrl||"")}" class="pubhtml-cover-option ${e.uploadingCover||e.customCoverUrl&&e.cover===e.customCoverUrl?"is-selected":""}" aria-pressed="${e.uploadingCover||e.customCoverUrl&&e.cover===e.customCoverUrl?"true":"false"}" ${e.uploadingCover&&!e.customCoverUrl?"disabled":""}>
                        <img id="pubhtml-cover-custom-img" src="${r(t,e.customCoverPreview||Te(e.customCoverUrl))}" alt="\u1EA2nh b\xECa ri\xEAng" class="pubhtml-cover-thumb" />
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

          ${e.statusText?`<div id="pubhtml-status-text" class="pubhtml-status-text" role="status" aria-live="polite">${r(t,e.statusText)}</div>`:""}

          <div class="pubhtml-form-actions">
            ${e.editingId?`<button type="button" id="pubhtml-cancel-edit" class="pubhtml-btn-secondary" ${e.saving?"disabled":""}>H\u1EE7y s\u1EEDa</button>`:""}
            <button type="button" id="pubhtml-submit-btn" class="pubhtml-btn-primary" ${e.saving?"disabled":""}>
              <span>${e.saving?"\u0110ang l\u01B0u...":e.editingId?"L\u01B0u thay \u0111\u1ED5i l\xEAn Trang ch\u1EE7":"\u0110\u0103ng l\xEAn Trang ch\u1EE7"}</span>
            </button>
          </div>
        `,$=`
      <div class="publib-tabs" role="tablist" aria-label="Ch\u1ECDn kho c\xF4ng khai">
        <button type="button" role="tab" aria-selected="${e.activeSection==="html"?"true":"false"}" data-pubhtml-section="html" class="publib-tab-btn${e.activeSection==="html"?" is-active":""}">
          <strong>T\u1EF1 h\u1ECDc</strong>
          <span>.html / .zip</span>
        </button>
        <button type="button" role="tab" aria-selected="${e.activeSection==="docs"?"true":"false"}" data-pubhtml-section="docs" class="publib-tab-btn${e.activeSection==="docs"?" is-active":""}">
          <strong>T\xE0i li\u1EC7u</strong>
          <span>PDF \xB7 Word \xB7 \u1EA2nh</span>
        </button>
      </div>
    `,T=i.filter(y=>y&&!y.hidden).length;if(e.activeSection==="docs"){const y=e.docs,W=(y?.items||[]).filter(_=>_&&!_.hidden).length,X=(y?.categories||[]).length;let ae=0;for(const _ of y?.items||[]){const Z=y.reactions?.[_.id];Z&&Number(Z.total)>0&&(ae+=Number(Z.total))}return`
        <div class="publib-shell">
          <header class="publib-header">
            <div class="publib-header-left">
              <div class="publib-eyebrow">
                <span class="publib-dot" aria-hidden="true"></span>
                <span>C\xF4ng khai tr\xEAn G\xF3c h\u1ECDc m\u1EDF</span>
              </div>
              <h1 class="publib-title">Th\u01B0 vi\u1EC7n c\xF4ng khai</h1>
              <p class="publib-summary">${W} file \u0111ang c\xF4ng khai \xB7 ${X} ph\xE2n lo\u1EA1i \xB7 ${ae} l\u01B0\u1EE3t th\u1EA3 c\u1EA3m x\xFAc</p>
            </div>
            <div class="publib-header-right">
              <a href="/tu-hoc" target="_blank" rel="noopener" class="publib-ext-btn">Xem trang T\xE0i li\u1EC7u \u2197</a>
              ${$}
            </div>
          </header>
          ${tt(t,e)}
        </div>
      `}return`
      <div class="publib-shell">
        <header class="publib-header">
          <div class="publib-header-left">
            <div class="publib-eyebrow">
              <span class="publib-dot" aria-hidden="true"></span>
              <span>C\xF4ng khai tr\xEAn G\xF3c h\u1ECDc m\u1EDF</span>
            </div>
            <h1 class="publib-title">Th\u01B0 vi\u1EC7n c\xF4ng khai</h1>
            <p class="publib-summary">${T} m\u1EE5c \u0111ang c\xF4ng khai \xB7 ${a.length} ph\xE2n lo\u1EA1i \xB7 ${d} ${r(t,String(n.label||"").toLowerCase())}</p>
          </div>
          <div class="publib-header-right">
            ${$}
          </div>
        </header>

        <div class="publib-grid">
          <section class="publib-table-card" aria-label="Danh s\xE1ch HTML \u0111ang c\xF4ng khai">
            <div class="publib-table-toolbar">
              <h2 class="publib-table-heading">\u0110ang hi\u1EC3n th\u1ECB tr\xEAn Trang ch\u1EE7</h2>
              <div class="publib-toolbar-controls">
                <div class="publib-search-wrap">
                  <span class="publib-search-icon" aria-hidden="true">${z.search}</span>
                  <input id="pubhtml-search" type="search" class="publib-search-input" placeholder="T\xECm ti\xEAu \u0111\u1EC1, t\xEAn file..." value="${r(t,e.searchQuery)}" />
                </div>
                <select id="pubhtml-filter-cat" class="publib-filter-select" aria-label="L\u1ECDc theo ph\xE2n lo\u1EA1i">
                  <option value="all" ${e.filterCat==="all"?"selected":""}>T\u1EA5t c\u1EA3 ph\xE2n lo\u1EA1i</option>
                  ${a.map(y=>`<option value="${r(t,y.id)}" ${e.filterCat===y.id?"selected":""}>${r(t,y.label)} (${l.get(y.id)||0})</option>`).join("")}
                </select>
              </div>
            </div>

            <div class="publib-table-wrap">
              <table class="publib-table">
                <thead>
                  <tr>
                    <th class="publib-th-title">Ti\xEAu \u0111\u1EC1</th>
                    <th class="publib-th-cat">Ph\xE2n lo\u1EA1i</th>
                    <th class="publib-th-date">Ng\xE0y \u0111\u0103ng</th>
                    <th class="publib-th-toggle">Hi\u1EC3n th\u1ECB</th>
                    <th class="publib-th-actions">Thao t\xE1c</th>
                  </tr>
                </thead>
                <tbody id="pubhtml-table-body">
                  ${qe(t,i,e)}
                </tbody>
              </table>
            </div>
          </section>

          <aside class="publib-side">
            <section class="publib-side-card pubhtml-form-card" aria-label="\u0110\u0103ng m\u1EE5c HTML m\u1EDBi">
              <div class="publib-side-head">
                <h2 class="publib-side-title">${e.editingId?"Ch\u1EC9nh s\u1EEDa m\u1EE5c":U===1?"\u0110\u0103ng m\u1EE5c HTML m\u1EDBi":"Th\xF4ng tin hi\u1EC3n th\u1ECB"}</h2>
                ${e.editingId?'<span class="publib-edit-badge">\u0110ang s\u1EEDa</span>':""}
              </div>
              ${h}
            </section>

            ${Qe(t,a,l,e)}
          </aside>
        </div>
      </div>
    `}function De(t,e){if(!e)return;const i=ie(t),a=G(t);e.querySelectorAll("[data-pubhtml-toggle]").forEach(l=>{l.onclick=async()=>{const s=l.getAttribute("data-pubhtml-toggle")||"",n=a.find(k=>String(k?.id||"")===s);if(!n||l.disabled)return;const d=!!n.hidden,u=!d;l.disabled=!0,n.hidden=u;const p=l.closest("tr");l.classList.toggle("is-on",!u),l.setAttribute("aria-checked",u?"false":"true"),p&&p.classList.toggle("is-hidden-item",u);try{const k=L(n.category)||Y(D(t)),v=await t.apiFetch("/api/public-html/save",{method:"POST",body:{id:s,title:n.title||"",category:k,categoryLabel:he(t,k,n.categoryLabel),tone:["crimson","cobalt","emerald"].includes(n.tone)?n.tone:"crimson",cover:O(n.cover)||ee,summary:String(n.summary||"").trim().slice(0,320),tags:Array.isArray(n.tags)?n.tags:[],file:String(n.file||""),appKey:n.appKey||fe(n.file),fileName:n.fileName||"",fileSize:n.fileSize||"",hidden:u}});if(!v||!v.ok)throw new Error(v?.error||"Kh\xF4ng th\u1EC3 c\u1EADp nh\u1EADt tr\u1EA1ng th\xE1i hi\u1EC3n th\u1ECB.");t.appState.data||(t.appState.data={}),Array.isArray(v.categories)&&(t.appState.data.publicHtmlCategories=v.categories),Array.isArray(v.items)&&(t.appState.data.publicHtmlItems=v.items),t.showToast(u?`\u0110\xE3 \u1EA9n "${n.title}" kh\u1ECFi Trang ch\u1EE7.`:`\u0110\xE3 hi\u1EC3n th\u1ECB "${n.title}" tr\xEAn Trang ch\u1EE7.`,"success");const I=document.querySelector(".publib-summary");if(I){const w=G(t),F=w.filter(m=>m&&!m.hidden).length,A=D(t),K=A[0]||ne[0],U=Fe(w).get(K.id)||0;I.textContent=`${F} m\u1EE5c \u0111ang c\xF4ng khai \xB7 ${A.length} ph\xE2n lo\u1EA1i \xB7 ${U} ${String(K.label||"").toLowerCase()}`}}catch(k){n.hidden=d,l.classList.toggle("is-on",!d),l.setAttribute("aria-checked",d?"false":"true"),p&&p.classList.toggle("is-hidden-item",d),t.showToast(k?.message||"Kh\xF4ng th\u1EC3 c\u1EADp nh\u1EADt tr\u1EA1ng th\xE1i hi\u1EC3n th\u1ECB.","error")}finally{l.disabled=!1}}}),e.querySelectorAll("[data-pubhtml-edit]").forEach(l=>{l.onclick=()=>{const s=l.getAttribute("data-pubhtml-edit")||"",n=a.find(u=>String(u?.id||"")===s);if(!n)return;i.editingId=s,i.step=2,i.uploadMode="file",i.title=n.title||"",i.category=L(n.category)||Y(D(t)),i.quickCatOpen=!1,i.quickCatLabel="",i.tone=["crimson","cobalt","emerald"].includes(n.tone)?n.tone:"crimson";const d=O(n.cover)||ee;i.cover=d,i.customCoverUrl=te(d)?d:"",i.customCoverPreview="",i.uploadingCover=!1,i.summary=n.summary||"",i.tagsText=Array.isArray(n.tags)?n.tags.join(", "):"",i.codeInput="",i.pendingBundle=null,i.existingFile=n.file||"",i.existingAppKey=n.appKey||fe(n.file),i.pendingFileName=n.fileName||(n.file?String(n.file).split("/").pop():"")||"",i.pendingFileSize=n.fileSize||"",i.statusText="",t.render(),setTimeout(()=>{const u=document.querySelector(".pubhtml-form-card");u&&typeof u.scrollIntoView=="function"&&u.scrollIntoView({behavior:"smooth",block:"start"}),document.getElementById("pubhtml-title")?.focus()},20)}}),e.querySelectorAll("[data-pubhtml-delete]").forEach(l=>{l.onclick=()=>{const s=l.getAttribute("data-pubhtml-delete")||"",d=a.find(p=>String(p?.id||"")===s)?.title||s,u=async()=>{const p=await t.apiFetch("/api/public-html/delete",{method:"POST",body:{id:s}});if(!p||!p.ok){t.showToast(p?.error||"Kh\xF4ng th\u1EC3 x\xF3a m\u1EE5c HTML n\xE0y.","error");return}t.appState.data||(t.appState.data={}),Array.isArray(p.categories)&&(t.appState.data.publicHtmlCategories=p.categories),t.appState.data.publicHtmlItems=Array.isArray(p.items)?p.items:G(t).filter(k=>String(k?.id||"")!==s),i.editingId===s&&se(i,t),t.showToast("\u0110\xE3 x\xF3a m\u1EE5c HTML kh\u1ECFi Trang ch\u1EE7.","success"),t.render()};typeof t.openConfirmModal=="function"?t.openConfirmModal({title:"X\xE1c nh\u1EADn x\xF3a kh\u1ECFi Trang ch\u1EE7",message:`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a "${d}" kh\u1ECFi G\xF3c h\u1ECDc m\u1EDF tr\xEAn Trang ch\u1EE7 kh\xF4ng?`,confirmLabel:"X\xF3a v\u0129nh vi\u1EC5n",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:u}):typeof t.confirmAction=="function"?Promise.resolve(t.confirmAction(`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a "${d}" kh\u1ECFi Trang ch\u1EE7?`)).then(p=>{p&&u()}):N.confirm(`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a "${d}" kh\u1ECFi Trang ch\u1EE7?`)&&u()}})}function xe(t){const e=ie(t);We(t);const i=()=>{const o=document.getElementById("pubhtml-title"),c=document.getElementById("pubhtml-category"),b=document.getElementById("pubhtml-tone"),g=document.getElementById("pubhtml-tags"),S=document.getElementById("pubhtml-summary"),C=document.getElementById("pubhtml-code-input"),M=document.getElementById("pubhtml-entry-select"),E=document.getElementById("pubhtml-new-cat-input"),B=document.getElementById("pubhtml-edit-cat-input"),H=document.getElementById("pubhtml-quick-cat-input");if(o&&(e.title=o.value),c){const f=L(c.value);f&&(e.category=f)}b&&["crimson","cobalt","emerald"].includes(b.value)&&(e.tone=b.value),g&&(e.tagsText=g.value),S&&(e.summary=S.value),C&&(e.codeInput=C.value),M&&e.pendingBundle&&!e.pendingBundle.error&&(e.pendingBundle.entryFile=M.value),E&&(e.newCatInput=E.value),B&&(e.editingCatLabel=B.value),H&&(e.quickCatLabel=H.value)},a=async o=>{const c=await t.apiFetch("/api/public-html/categories/save",{method:"POST",body:o});if(!c||!c.ok)throw new Error(c?.error||"Kh\xF4ng th\u1EC3 l\u01B0u ph\xE2n lo\u1EA1i.");if(He(t,c),c.category&&c.category.id&&(!Array.isArray(t.appState.data.publicHtmlCategories)||!t.appState.data.publicHtmlCategories.some(b=>b.id===c.category.id))){const b=D(t).filter(g=>g.id!==c.category.id);t.appState.data.publicHtmlCategories=[...b,c.category]}return c},l=async o=>{if(!o)return;i();const c=typeof t.getFileExtLower=="function"?t.getFileExtLower(o.name):(o.name.match(/\.[^.]+$/)?.[0]||"").toLowerCase();if(Ee.has(c)){e.activeSection="docs",t.render(),setTimeout(()=>ve(t,o),0);return}if(![".html",".htm",".zip"].includes(c)){const b="H\u1ED7 tr\u1EE3 .html/.htm/.zip (cho T\u1EF1 h\u1ECDc) ho\u1EB7c .pdf/.doc/.docx/\u1EA3nh (cho T\xE0i li\u1EC7u).";e.pendingBundle={error:b,fileName:o.name},e.pendingFileName=o.name,e.pendingFileSize="",t.showToast(b,"error"),t.render();return}e.statusText="\u0110ang ki\u1EC3m tra g\xF3i HTML...",t.render();try{const b=await t.prepareHtmlAppBundle(o);e.pendingBundle=b,e.pendingFileName=o.name,e.pendingFileSize=J(t,b.totalBytes||o.size),e.uploadMode="file",e.step=2,e.statusText="",String(e.title||"").trim()||(e.title=Ae(t,o.name)),t.render()}catch(b){const g=b?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ECDc file HTML/ZIP.";e.pendingBundle={error:g,fileName:o.name},e.pendingFileName=o.name,e.pendingFileSize="",e.statusText="",t.showToast(g,"error"),t.render()}},s=document.getElementById("pubhtml-choose-code");s&&(s.onclick=()=>{i(),e.uploadMode="code",e.step="code",e.pendingBundle=null,e.statusText="",t.render(),setTimeout(()=>document.getElementById("pubhtml-code-input")?.focus(),0)});const n=document.getElementById("pubhtml-back-step1");n&&(n.onclick=()=>{i(),e.editingId?(e.uploadMode="file",e.step=2):e.step=1,t.render()});const d=document.getElementById("pubhtml-code-continue");d&&(d.onclick=()=>{if(i(),!String(e.codeInput||"").trim()){if(e.editingId&&e.existingFile){e.uploadMode="file",e.step=2,t.render();return}t.showToast("Vui l\xF2ng d\xE1n m\xE3 HTML tr\u01B0\u1EDBc khi ti\u1EBFp t\u1EE5c.","warning"),document.getElementById("pubhtml-code-input")?.focus();return}e.uploadMode="code",e.step=2,t.render(),setTimeout(()=>document.getElementById("pubhtml-title")?.focus(),0)});const u=document.getElementById("pubhtml-edit-code");u&&(u.onclick=()=>{i(),e.uploadMode="code",e.step="code",t.render(),setTimeout(()=>document.getElementById("pubhtml-code-input")?.focus(),0)});const p=document.getElementById("pubhtml-reset-step1");p&&(p.onclick=()=>{se(e,t),t.render()});const k=document.getElementById("pubhtml-file-input");k&&(k.onchange=()=>{const o=k.files?.[0]||null;o&&l(o)});const v=document.getElementById("pubhtml-dropzone");v&&(v.addEventListener("dragenter",o=>{o.preventDefault(),v.classList.add("is-dragover")}),v.addEventListener("dragover",o=>{o.preventDefault(),v.classList.add("is-dragover")}),v.addEventListener("dragleave",o=>{v.contains(o.relatedTarget)||v.classList.remove("is-dragover")}),v.addEventListener("drop",o=>{o.preventDefault(),v.classList.remove("is-dragover");const c=o.dataTransfer?.files?.[0]||null;c&&l(c)}));const I=document.getElementById("pubhtml-title");I&&(I.oninput=()=>e.title=I.value);const w=document.getElementById("pubhtml-category");w&&(w.onchange=()=>{const o=e.category,c=L(w.value);c&&(e.category=c)});const F=document.getElementById("pubhtml-quick-add-cat");F&&(F.onclick=()=>{i(),e.quickCatOpen=!e.quickCatOpen,e.quickCatOpen&&(e.quickCatLabel=""),t.render(),e.quickCatOpen&&setTimeout(()=>document.getElementById("pubhtml-quick-cat-input")?.focus(),0)});const A=document.getElementById("pubhtml-quick-cat-input");A&&(A.oninput=()=>{e.quickCatLabel=A.value},A.onkeydown=o=>{o.key==="Enter"?(o.preventDefault(),document.getElementById("pubhtml-quick-cat-save")?.click()):o.key==="Escape"&&(o.preventDefault(),document.getElementById("pubhtml-quick-cat-cancel")?.click())});const K=document.getElementById("pubhtml-quick-cat-save");K&&(K.onclick=async()=>{if(e.quickCatSaving)return;i();const o=String(e.quickCatLabel||"").trim();if(!o){t.showToast("Vui l\xF2ng nh\u1EADp t\xEAn ph\xE2n lo\u1EA1i m\u1EDBi.","warning"),document.getElementById("pubhtml-quick-cat-input")?.focus();return}if(o.length>60){t.showToast("T\xEAn ph\xE2n lo\u1EA1i t\u1ED1i \u0111a 60 k\xFD t\u1EF1.","warning"),document.getElementById("pubhtml-quick-cat-input")?.focus();return}e.quickCatSaving=!0,t.render();try{const c=await a({label:o}),b=L(c.category?.id);b&&(e.category=b),e.quickCatOpen=!1,e.quickCatLabel="",e.quickCatSaving=!1,t.showToast(`\u0110\xE3 t\u1EA1o ph\xE2n lo\u1EA1i "${c.category?.label||o}".`,"success"),t.render()}catch(c){e.quickCatSaving=!1,t.showToast(c?.message||"Kh\xF4ng th\u1EC3 t\u1EA1o ph\xE2n lo\u1EA1i m\u1EDBi.","error"),t.render()}});const U=document.getElementById("pubhtml-quick-cat-cancel");U&&(U.onclick=()=>{i(),e.quickCatOpen=!1,e.quickCatLabel="",t.render()});const m=document.getElementById("pubhtml-tone");m&&(m.onchange=()=>{["crimson","cobalt","emerald"].includes(m.value)&&(e.tone=m.value)});const h=document.getElementById("pubhtml-tags");h&&(h.oninput=()=>e.tagsText=h.value);const $=document.getElementById("pubhtml-summary");$&&($.oninput=()=>e.summary=$.value);const T=document.getElementById("pubhtml-code-input");T&&(T.oninput=()=>e.codeInput=T.value);const y=document.getElementById("pubhtml-entry-select");y&&(y.onchange=()=>{e.pendingBundle&&!e.pendingBundle.error&&(e.pendingBundle.entryFile=y.value)}),document.querySelectorAll("[data-pubhtml-cover]").forEach(o=>{o.onclick=()=>{const c=O(o.getAttribute("data-pubhtml-cover")||"");c&&(i(),e.cover=c,t.render())}});const W=document.getElementById("pubhtml-cover-upload-btn"),X=document.getElementById("pubhtml-cover-file-input");W&&X&&(W.onclick=()=>{e.uploadingCover||e.saving||(X.value="",X.click())},X.onchange=async()=>{const o=X.files&&X.files[0];if(!o)return;const c=String(o.type||"").toLowerCase(),b=String(o.name||"").toLowerCase();if(!/^image\/(png|jpeg|webp|gif)$/.test(c)&&!/\.(png|jpe?g|webp|gif)$/.test(b)){t.showToast("Vui l\xF2ng ch\u1ECDn file \u1EA3nh PNG, JPG, WebP ho\u1EB7c GIF.","warning");return}if(o.size>10*1024*1024){t.showToast("\u1EA2nh b\xECa t\u1ED1i \u0111a 10 MB.","warning");return}i(),e.uploadingCover=!0;const g=(C,M,E,B)=>{const H=W.closest(".pubhtml-cover-grid");let f=document.getElementById("pubhtml-cover-custom-btn");if(!C)f&&f.remove();else if(!f&&H&&(f=document.createElement("button"),f.type="button",f.id="pubhtml-cover-custom-btn",f.className="pubhtml-cover-option is-selected",f.innerHTML='<img id="pubhtml-cover-custom-img" alt="\u1EA2nh b\xECa ri\xEAng" class="pubhtml-cover-thumb" /><span id="pubhtml-cover-custom-label" class="pubhtml-cover-label"></span>',f.onclick=()=>{const Q=O(f.getAttribute("data-pubhtml-cover")||"");Q&&(i(),e.cover=Q,t.render())},H.insertBefore(f,W)),f){f.setAttribute("data-pubhtml-cover",B||""),f.disabled=!!(E&&!B),H&&H.querySelectorAll(".pubhtml-cover-option").forEach(j=>{const V=j===f;j.classList.toggle("is-selected",V),j.setAttribute("aria-pressed",V?"true":"false")});const Q=document.getElementById("pubhtml-cover-custom-img");Q&&Q.getAttribute("src")!==C&&(Q.src=C);const P=document.getElementById("pubhtml-cover-custom-label");P&&(P.textContent=M)}W.disabled=!!E;const q=W.querySelector(".pubhtml-cover-upload-title");q&&(q.textContent=E?"\u0110ang l\u01B0u \u1EA3nh...":e.customCoverUrl?"\u0110\u1ED5i \u1EA3nh ri\xEAng":"+ Th\xEAm \u1EA3nh ri\xEAng")};let S="";try{typeof URL<"u"&&typeof URL.createObjectURL=="function"&&(S=URL.createObjectURL(o),e.customCoverPreview=S)}catch{}e.customCoverPreview&&g(e.customCoverPreview,"\u0110ang l\u01B0u \u1EA3nh...",!0,e.customCoverUrl);try{const{dataUrl:C,filename:M}=await _e(o);if(e.customCoverPreview=C,g(C,"\u0110ang l\u01B0u \u1EA3nh...",!0,e.customCoverUrl),S){const H=S;S="",setTimeout(()=>{try{URL.revokeObjectURL(H)}catch{}},300)}const E=await t.apiFetch("/api/upload",{method:"POST",body:{filename:M,dataUrl:C}}),B=O(E?.url);if(!E||!E.ok||!B)throw new Error(E?.error||"Kh\xF4ng th\u1EC3 t\u1EA3i \u1EA3nh b\xECa l\xEAn.");de.set(B,C),e.customCoverUrl=te(B)?B:"",e.cover=B,e.customCoverPreview=C,e.uploadingCover=!1,g(C,"\u1EA2nh ri\xEAng",!1,B),t.showToast("\u0110\xE3 t\u1EA3i \u1EA3nh b\xECa ri\xEAng th\xE0nh c\xF4ng!","success")}catch(C){if(S)try{URL.revokeObjectURL(S)}catch{}const M=e.customCoverUrl?Te(e.customCoverUrl):"";e.customCoverPreview=M,e.uploadingCover=!1,g(M,"\u1EA2nh ri\xEAng",!1,e.customCoverUrl),t.showToast(C?.message||"Kh\xF4ng th\u1EC3 t\u1EA3i \u1EA3nh b\xECa l\xEAn.","error")}});const ae=document.getElementById("pubhtml-cancel-edit");ae&&(ae.onclick=()=>{se(e,t),t.render()});const _=document.getElementById("pubhtml-submit-btn");_&&(_.onclick=async()=>{if(e.saving)return;if(e.uploadingCover){t.showToast("\u1EA2nh b\xECa \u0111ang \u0111\u01B0\u1EE3c l\u01B0u l\xEAn m\xE1y ch\u1EE7, vui l\xF2ng \u0111\u1EE3i th\xEAm gi\xE2y l\xE1t.","warning");return}i();const o=String(e.title||"").trim();if(!o){t.showToast("Vui l\xF2ng nh\u1EADp ti\xEAu \u0111\u1EC1 hi\u1EC3n th\u1ECB tr\xEAn Trang ch\u1EE7.","warning"),document.getElementById("pubhtml-title")?.focus();return}if(o.length>160){t.showToast("Ti\xEAu \u0111\u1EC1 t\u1ED1i \u0111a 160 k\xFD t\u1EF1.","warning"),document.getElementById("pubhtml-title")?.focus();return}const c=S=>{e.statusText=S;const C=document.getElementById("pubhtml-status-text");C?C.textContent=S:t.render()};e.saving=!0,_.disabled=!0;const b=_.querySelector("span");b&&(b.textContent="\u0110ang l\u01B0u...");let g="";try{let S="",C="",M="",E="";const B=(P,j,V,at)=>{c(`\u0110ang t\u1EA3i g\xF3i HTML (${V}/${at} t\u1EC7p \xB7 \u0111\u1EE3t ${P}/${j})...`)};if(e.uploadMode==="file"&&e.pendingBundle&&!e.pendingBundle.error){c("\u0110ang t\u1EA3i file HTML l\xEAn m\xE1y ch\u1EE7...");const P=await t.uploadHtmlAppBundle(e.pendingBundle,B);S=P.url,C=P.appKey,g=P.appKey,M=e.pendingFileName||e.pendingBundle.fileName||`${Le(o)}.html`,E=e.pendingFileSize||J(t,P.totalBytes||e.pendingBundle.totalBytes)}else if(e.uploadMode==="code"&&String(e.codeInput||"").trim()){c("\u0110ang \u0111\xF3ng g\xF3i v\xE0 t\u1EA3i m\xE3 HTML l\xEAn m\xE1y ch\u1EE7...");const P=`${Le(o)}.html`,j=new File([e.codeInput],P,{type:"text/html"}),V=await t.prepareAndUploadHtmlFile(j,B);S=V.url,C=V.appKey,g=V.appKey,M=P,E=V.fileSize||J(t,j.size)}else if(e.editingId&&e.existingFile)S=e.existingFile,C=e.existingAppKey||fe(e.existingFile),M=e.pendingFileName||String(e.existingFile).split("/").pop()||"index.html",E=e.pendingFileSize||"";else{const P=e.uploadMode==="code"?"Vui l\xF2ng d\xE1n m\xE3 HTML tr\u01B0\u1EDBc khi \u0111\u0103ng.":e.pendingBundle?.error||"Vui l\xF2ng ch\u1ECDn file .html, .htm ho\u1EB7c .zip tr\u01B0\u1EDBc khi \u0111\u0103ng.";t.showToast(P,"warning"),e.saving=!1,e.statusText="",t.render();return}if(!S||!S.startsWith("/html-apps/")&&!S.startsWith("/html-docs/"))throw new Error("\u0110\u01B0\u1EDDng d\u1EABn file HTML sau khi t\u1EA3i l\xEAn kh\xF4ng h\u1EE3p l\u1EC7.");c("\u0110ang l\u01B0u v\xE0o Th\u01B0 vi\u1EC7n Trang ch\u1EE7...");const H=L(e.category)||Y(D(t)),f={title:o,category:H,categoryLabel:he(t,H),tone:["crimson","cobalt","emerald"].includes(e.tone)?e.tone:"crimson",cover:O(e.cover)||ee,summary:String(e.summary||"").trim().slice(0,320),tags:Ge(e.tagsText),file:S,appKey:C,fileName:M,fileSize:E};e.editingId&&(f.id=e.editingId);const q=await t.apiFetch("/api/public-html/save",{method:"POST",body:f});if(!q||!q.ok)throw g&&typeof t.deleteHtmlAppBundle=="function"&&t.deleteHtmlAppBundle({appKey:g}).catch(()=>{}),new Error(q?.error||"Kh\xF4ng th\u1EC3 l\u01B0u m\u1EE5c HTML v\xE0o th\u01B0 vi\u1EC7n Trang ch\u1EE7.");const Q=!!e.editingId;if(t.appState.data||(t.appState.data={}),Array.isArray(q.categories)&&(t.appState.data.publicHtmlCategories=q.categories),Array.isArray(q.items))t.appState.data.publicHtmlItems=q.items;else if(q.item){const P=G(t).filter(j=>String(j?.id||"")!==String(q.item.id||""));t.appState.data.publicHtmlItems=[q.item,...P]}se(e,t),t.showToast(Q?"\u0110\xE3 c\u1EADp nh\u1EADt m\u1EE5c HTML tr\xEAn Trang ch\u1EE7!":"\u0110\xE3 \u0111\u0103ng m\u1EE5c HTML l\xEAn Trang ch\u1EE7!","success"),t.render()}catch(S){g&&typeof t.deleteHtmlAppBundle=="function"&&t.deleteHtmlAppBundle({appKey:g}).catch(()=>{}),e.saving=!1,e.statusText="",t.showToast(S?.message||"C\xF3 l\u1ED7i x\u1EA3y ra khi l\u01B0u m\u1EE5c HTML.","error"),t.render()}});const Z=document.getElementById("pubhtml-new-cat-input");Z&&(Z.oninput=()=>{e.newCatInput=Z.value},Z.onkeydown=o=>{o.key==="Enter"&&(o.preventDefault(),document.getElementById("pubhtml-add-cat-btn")?.click())});const Ke=document.getElementById("pubhtml-add-cat-btn");Ke&&(Ke.onclick=async()=>{if(e.catSaving)return;i();const o=String(e.newCatInput||"").trim();if(!o){t.showToast("Vui l\xF2ng nh\u1EADp t\xEAn ph\xE2n lo\u1EA1i m\u1EDBi.","warning"),document.getElementById("pubhtml-new-cat-input")?.focus();return}if(o.length>60){t.showToast("T\xEAn ph\xE2n lo\u1EA1i t\u1ED1i \u0111a 60 k\xFD t\u1EF1.","warning"),document.getElementById("pubhtml-new-cat-input")?.focus();return}e.catSaving=!0,t.render();try{const c=await a({label:o});e.newCatInput="",e.catSaving=!1,t.showToast(`\u0110\xE3 th\xEAm ph\xE2n lo\u1EA1i "${c.category?.label||o}".`,"success"),t.render()}catch(c){e.catSaving=!1,t.showToast(c?.message||"Kh\xF4ng th\u1EC3 th\xEAm ph\xE2n lo\u1EA1i m\u1EDBi.","error"),t.render()}}),document.querySelectorAll("[data-pubhtml-edit-cat]").forEach(o=>{o.onclick=()=>{if(e.catSaving)return;const c=L(o.getAttribute("data-pubhtml-edit-cat")),b=D(t).find(g=>g.id===c);b&&(i(),e.editingCatId=b.id,e.editingCatLabel=b.label,t.render(),setTimeout(()=>{const g=document.getElementById("pubhtml-edit-cat-input");g&&(g.focus(),typeof g.select=="function"&&g.select())},0))}});const x=document.getElementById("pubhtml-edit-cat-input");x&&(x.oninput=()=>{e.editingCatLabel=x.value},x.onkeydown=o=>{if(o.key==="Enter"){o.preventDefault();const c=x.getAttribute("data-pubhtml-edit-input")||e.editingCatId;document.querySelector(`[data-pubhtml-save-cat="${c}"]`)?.click()}else if(o.key==="Escape"){o.preventDefault();const c=x.getAttribute("data-pubhtml-edit-input")||e.editingCatId;document.querySelector(`[data-pubhtml-cancel-cat="${c}"]`)?.click()}}),document.querySelectorAll("[data-pubhtml-save-cat]").forEach(o=>{o.onclick=async()=>{if(e.catSaving)return;const c=L(o.getAttribute("data-pubhtml-save-cat"));if(!c)return;i();const b=String(e.editingCatLabel||"").trim();if(!b){t.showToast("T\xEAn ph\xE2n lo\u1EA1i kh\xF4ng \u0111\u01B0\u1EE3c \u0111\u1EC3 tr\u1ED1ng.","warning"),document.getElementById("pubhtml-edit-cat-input")?.focus();return}if(b.length>60){t.showToast("T\xEAn ph\xE2n lo\u1EA1i t\u1ED1i \u0111a 60 k\xFD t\u1EF1.","warning"),document.getElementById("pubhtml-edit-cat-input")?.focus();return}e.catSaving=!0,t.render();try{const g=await a({id:c,label:b});e.editingCatId="",e.editingCatLabel="",e.catSaving=!1,t.showToast(`\u0110\xE3 \u0111\u1ED5i t\xEAn th\xE0nh "${g.category?.label||b}".`,"success"),t.render()}catch(g){e.catSaving=!1,t.showToast(g?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ED5i t\xEAn ph\xE2n lo\u1EA1i.","error"),t.render()}}}),document.querySelectorAll("[data-pubhtml-cancel-cat]").forEach(o=>{o.onclick=()=>{i(),e.editingCatId="",e.editingCatLabel="",t.render()}}),document.querySelectorAll("[data-pubhtml-del-cat]").forEach(o=>{o.onclick=()=>{if(e.catSaving)return;const c=L(o.getAttribute("data-pubhtml-del-cat")),b=D(t);if(b.length<=1){t.showToast("C\u1EA7n gi\u1EEF l\u1EA1i \xEDt nh\u1EA5t 1 m\u1EE5c ph\xE2n lo\u1EA1i.","warning");return}const g=b.find(f=>f.id===c);if(!g)return;const C=b.filter(f=>f.id!==c)[0],E=G(t).filter(f=>L(f?.category)===c).length,B=E>0&&C?`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a ph\xE2n lo\u1EA1i "${g.label}"? ${E} m\u1EE5c hi\u1EC7n t\u1EA1i s\u1EBD t\u1EF1 \u0111\u1ED9ng chuy\u1EC3n sang "${C.label}".`:`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a ph\xE2n lo\u1EA1i "${g.label}" kh\xF4ng?`,H=async()=>{i(),e.catSaving=!0,t.render();try{const f=await t.apiFetch("/api/public-html/categories/delete",{method:"POST",body:{id:c}});if(!f||!f.ok)throw new Error(f?.error||"Kh\xF4ng th\u1EC3 x\xF3a ph\xE2n lo\u1EA1i n\xE0y.");He(t,f);const q=D(t);e.category===c&&(e.category=Y(q)),e.filterCat===c&&(e.filterCat="all"),e.editingCatId===c&&(e.editingCatId="",e.editingCatLabel=""),e.catSaving=!1,t.showToast(`\u0110\xE3 x\xF3a ph\xE2n lo\u1EA1i "${g.label}".`,"success"),t.render()}catch(f){e.catSaving=!1,t.showToast(f?.message||"Kh\xF4ng th\u1EC3 x\xF3a ph\xE2n lo\u1EA1i n\xE0y.","error"),t.render()}};typeof t.openConfirmModal=="function"?t.openConfirmModal({title:"X\xE1c nh\u1EADn x\xF3a ph\xE2n lo\u1EA1i",message:B,confirmLabel:"X\xF3a ph\xE2n lo\u1EA1i",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:H}):typeof t.confirmAction=="function"?Promise.resolve(t.confirmAction(B)).then(f=>{f&&H()}):N.confirm(B)&&H()}});const Ce=document.getElementById("pubhtml-search");Ce&&(Ce.oninput=()=>{e.searchQuery=Ce.value;const o=document.getElementById("pubhtml-table-body");o&&(o.innerHTML=qe(t,G(t),e),De(t,o))});const ke=document.getElementById("pubhtml-filter-cat");ke&&(ke.onchange=()=>{i(),e.filterCat=ke.value||"all",t.render()});const je=document.getElementById("pubhtml-toggle-cat-mgr");je&&(je.onclick=()=>{i(),e.catMgrExpanded=!e.catMgrExpanded,t.render()});const oe=document.getElementById("pubhtml-cat-mgr-search");oe&&(oe.oninput=()=>{e.catMgrSearch=oe.value;const o=R(oe.value);document.querySelectorAll(".pubhtml-cat-chips .pubhtml-cat-chip").forEach(c=>{if(c.classList.contains("is-editing")){c.hidden=!1;return}const b=c.getAttribute("data-cat-chip-label")||c.textContent||"";c.hidden=!!(o&&!R(b).includes(o))})});const re=document.getElementById("pubhtml-filter-picker-toggle");re&&(re.onclick=o=>{o.stopPropagation(),e.filterPickerOpen=!e.filterPickerOpen;const c=re.closest(".pubhtml-cat-picker");if(c&&(c.classList.toggle("is-open",e.filterPickerOpen),re.setAttribute("aria-expanded",e.filterPickerOpen?"true":"false"),e.filterPickerOpen)){const b=document.getElementById("pubhtml-filter-picker-search");b&&setTimeout(()=>b.focus(),20)}});const ce=document.getElementById("pubhtml-filter-picker-search");ce&&(ce.oninput=()=>{e.filterPickerSearch=ce.value;const o=R(ce.value);let c=0;document.querySelectorAll(".pubhtml-cat-grid .pubhtml-cat-opt").forEach(g=>{const S=g.getAttribute("data-pubhtml-opt-label")||g.textContent||"",C=!o||R(S).includes(o);g.hidden=!C,C&&(c+=1)});const b=document.getElementById("pubhtml-filter-picker-empty");b&&(b.hidden=c>0)}),document.querySelectorAll("[data-pubhtml-filter]").forEach(o=>{o.onclick=()=>{const c=o.getAttribute("data-pubhtml-filter")||"";if(new Set(["all",...D(t).map(g=>g.id)]).has(c)){if(e.filterPickerOpen=!1,e.filterCat===c){const g=document.querySelector(".pubhtml-cat-picker");g&&g.classList.remove("is-open");return}i(),e.filterCat=c,t.render()}}});const Re=o=>{const c=document.querySelector(".pubhtml-cat-picker.is-open");if(c&&(!o.target||!o.target.closest(".pubhtml-cat-picker"))){e.filterPickerOpen=!1,c.classList.remove("is-open");const b=document.getElementById("pubhtml-filter-picker-toggle");b&&b.setAttribute("aria-expanded","false")}};document.removeEventListener("click",N.__msMaiPubHtmlOutsidePicker),N.__msMaiPubHtmlOutsidePicker=Re,document.addEventListener("click",Re),De(t,document.getElementById("pubhtml-table-body")),document.querySelectorAll("[data-pubhtml-section]").forEach(o=>{o.onclick=()=>{const c=o.getAttribute("data-pubhtml-section");(c==="html"||c==="docs")&&(e.activeSection=c,t.render())}}),e.activeSection==="docs"&&it(t,e)}function Oe(t){return String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").trim()}function ye(t){t.editingId="",t.title="",t.category=t.categories[0]?.id||"tai-lieu-hoc-tap",t.summary="",t.fileUrl="",t.fileName="",t.fileSize="",t.fileType=""}async function ze(t,e=!1){const a=ie(t).docs;if(a.loading&&!e)return;const l=++me;a.loading=!0,a.error="",t.render();try{const s=await t.apiFetch("/api/public/docs?includeHidden=1",{method:"GET"});if(l!==me)return;if(!s||!s.ok)throw new Error(s?.error||"Kh\xF4ng th\u1EC3 t\u1EA3i danh s\xE1ch t\xE0i li\u1EC7u.");a.categories=Array.isArray(s.categories)&&s.categories.length?s.categories:be.map(n=>({...n})),a.items=Array.isArray(s.items)?s.items:[],a.reactions=s.reactions&&typeof s.reactions=="object"?s.reactions:{},!a.categories.some(n=>n.id===a.category)&&a.categories[0]&&(a.category=a.categories[0].id),a.loadedOnce=!0,a.loading=!1,a.error=""}catch(s){if(l!==me)return;a.loading=!1,a.loadedOnce=!0,a.error=s?.message||"L\u1ED7i t\u1EA3i d\u1EEF li\u1EC7u t\xE0i li\u1EC7u."}t.render()}function et(t){return new Promise((e,i)=>{const a=new FileReader;a.onerror=()=>i(new Error("Kh\xF4ng th\u1EC3 \u0111\u1ECDc t\u1EC7p \u0111\xE3 ch\u1ECDn.")),a.onload=()=>e(String(a.result||"")),a.readAsDataURL(t)})}async function ve(t,e){const a=ie(t).docs;if(!e)return;const l=(e.name.match(/\.[^.]+$/)?.[0]||"").toLowerCase();if(!Ee.has(l)){t.showToast("Ch\u1EC9 h\u1ED7 tr\u1EE3 file PDF, Word (.doc, .docx), h\xECnh \u1EA3nh (PNG, JPG, WEBP, GIF) ho\u1EB7c PPT/Excel.","error");return}if(e.size>15*1024*1024){t.showToast("Dung l\u01B0\u1EE3ng t\u1EC7p v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 15 MB.","error");return}a.uploadingFile=!0,t.render();try{const s=await et(e),n=await t.apiFetch("/api/upload",{method:"POST",body:{filename:e.name,dataUrl:s}});if(!n||!n.ok||!n.url)throw new Error(n?.error||"Kh\xF4ng th\u1EC3 t\u1EA3i t\u1EC7p l\xEAn m\xE1y ch\u1EE7.");a.fileUrl=String(n.url).trim(),a.fileName=e.name,a.fileSize=J(t,e.size),a.fileType=l===".pdf"?"PDF":l===".doc"||l===".docx"?"WORD":[".png",".jpg",".jpeg",".webp",".gif"].includes(l)?"IMAGE":"OTHER",String(a.title||"").trim()||(a.title=Ae(t,e.name)),t.showToast(`\u0110\xE3 t\u1EA3i "${e.name}" l\xEAn! H\xE3y b\u1EA5m \u0110\u0103ng l\xEAn m\u1EE5c T\xE0i li\u1EC7u.`,"success")}catch(s){t.showToast(s?.message||"L\u1ED7i khi t\u1EA3i t\u1EC7p l\xEAn.","error")}finally{a.uploadingFile=!1,t.render()}}function Ne(t,e){const i=Oe(e.searchQuery),a=e.items.filter(l=>e.filterCat!=="all"&&l.category!==e.filterCat?!1:i?Oe([l.title,l.fileName,l.categoryLabel,l.summary,l.fileType].join(" ")).includes(i):!0);return e.items.length===0?`
        <tr>
          <td colspan="5" class="publib-empty-cell">
            <strong>Ch\u01B0a c\xF3 file PDF, Word ho\u1EB7c h\xECnh \u1EA3nh n\xE0o \u0111\u01B0\u1EE3c \u0111\u0103ng</strong>
            <span>C\xF4 ch\u1ECDn t\u1EC7p \u1EDF khung b\xEAn ph\u1EA3i \u0111\u1EC3 \u0111\u0103ng l\xEAn m\u1EE5c T\xE0i li\u1EC7u nh\xE9!</span>
          </td>
        </tr>
      `:a.length===0?`
        <tr>
          <td colspan="5" class="publib-empty-cell">
            <strong>Kh\xF4ng t\xECm th\u1EA5y t\xE0i li\u1EC7u kh\u1EDBp v\u1EDBi b\u1ED9 l\u1ECDc</strong>
            <span>Th\u1EED \u0111\u1ED5i t\u1EEB kh\xF3a t\xECm ki\u1EBFm ho\u1EB7c ch\u1ECDn "T\u1EA5t c\u1EA3 ph\xE2n lo\u1EA1i".</span>
          </td>
        </tr>
      `:a.map(l=>{const s=Me(l),n=!l.hidden,d=e.editingId&&e.editingId===l.id,u=Pe(l.createdAt),p=[l.fileName||"",l.fileSize||""].filter(Boolean).join(" \xB7 ");return`
          <tr class="publib-tr${d?" is-editing":""}${n?"":" is-hidden-item"}" data-pubdocs-id="${r(t,l.id)}">
            <td class="publib-td-title">
              <div class="publib-item-cell">
                <span class="publib-type-badge ${s.cls}">${r(t,s.label)}</span>
                <div class="publib-item-meta">
                  <a href="${r(t,l.fileUrl)}" target="_blank" rel="noopener" class="publib-item-link" title="${r(t,l.title)}">${r(t,l.title)}</a>
                  <div class="publib-item-sub">
                    <span class="publib-item-fname">${r(t,p||l.fileType||"FILE")}</span>
                  </div>
                </div>
              </div>
            </td>
            <td class="publib-td-cat" data-label="Ph\xE2n lo\u1EA1i">
              <span class="publib-cat-badge">${r(t,l.categoryLabel||"T\xE0i li\u1EC7u")}</span>
            </td>
            <td class="publib-td-date" data-label="Ng\xE0y \u0111\u0103ng">${r(t,u)}</td>
            <td class="publib-td-toggle" data-label="Hi\u1EC3n th\u1ECB">
              <button type="button" role="switch" aria-checked="${n?"true":"false"}" aria-label="${n?"\u1EA8n kh\u1ECFi trang T\xE0i li\u1EC7u":"Hi\u1EC7n l\xEAn trang T\xE0i li\u1EC7u"}: ${r(t,l.title)}" data-pubdocs-toggle="${r(t,l.id)}" class="publib-switch${n?" is-on":""}" title="${n?"\u0110ang hi\u1EC3n th\u1ECB \u2014 b\u1EA5m \u0111\u1EC3 \u1EA9n":"\u0110ang \u1EA9n \u2014 b\u1EA5m \u0111\u1EC3 hi\u1EC3n th\u1ECB"}">
                <span class="publib-switch-thumb" aria-hidden="true"></span>
              </button>
            </td>
            <td class="publib-td-actions" data-label="Thao t\xE1c">
              <div class="publib-row-actions">
                <button type="button" data-pubdocs-edit="${r(t,l.id)}" class="publib-icon-btn" aria-label="S\u1EEDa ${r(t,l.title)}" title="S\u1EEDa">${z.edit}</button>
                <button type="button" data-pubdocs-delete="${r(t,l.id)}" class="publib-icon-btn is-danger" aria-label="X\xF3a ${r(t,l.title)}" title="X\xF3a">${z.trash}</button>
              </div>
            </td>
          </tr>
        `}).join("")}function tt(t,e){const i=e.docs;!i.loadedOnce&&!i.loading&&setTimeout(()=>ze(t,!1),0);const a=Ze(i.categories),l=i.items.length,s=!!i.editingId,n=i.fileType==="PDF"?"PDF":i.fileType==="WORD"?"WORD":i.fileType==="IMAGE"?"\u1EA2NH":"FILE",d=a.length>1,u=a.map(p=>i.renamingCatId===p.id?`
            <div class="publib-cat-row is-editing">
              <input id="pubdocs-rename-cat-input" type="text" value="${r(t,i.renamingCatLabel)}" maxlength="60" class="publib-input publib-cat-edit-input" ${i.savingCat?"disabled":""} />
              <div class="publib-cat-actions">
                <button type="button" id="btn-pubdocs-save-rename-cat" class="publib-cat-mini-btn is-save" ${i.savingCat?"disabled":""}>L\u01B0u</button>
                <button type="button" id="btn-pubdocs-cancel-rename-cat" class="publib-cat-mini-btn" ${i.savingCat?"disabled":""}>H\u1EE7y</button>
              </div>
            </div>
          `:`
          <div class="publib-cat-row">
            <span class="publib-cat-name" title="${r(t,p.label)}">${r(t,p.label)}</span>
            <span class="publib-cat-count">${Number(p.count||0)}</span>
            <div class="publib-cat-actions">
              <button type="button" data-pubdocs-rename-cat="${r(t,p.id)}" class="publib-icon-btn" aria-label="\u0110\u1ED5i t\xEAn ${r(t,p.label)}" title="\u0110\u1ED5i t\xEAn" ${i.savingCat?"disabled":""}>${z.edit}</button>
              <button type="button" data-pubdocs-delete-cat="${r(t,p.id)}" class="publib-icon-btn is-danger" aria-label="X\xF3a ${r(t,p.label)}" title="${d?"X\xF3a ph\xE2n lo\u1EA1i":"C\u1EA7n gi\u1EEF l\u1EA1i \xEDt nh\u1EA5t 1 ph\xE2n lo\u1EA1i"}" ${!d||i.savingCat?"disabled":""}>${z.trash}</button>
            </div>
          </div>
        `).join("");return`
      <div class="publib-grid">
        <section class="publib-table-card" aria-label="Danh s\xE1ch T\xE0i li\u1EC7u c\xF4ng khai">
          <div class="publib-table-toolbar">
            <h2 class="publib-table-heading">\u0110ang hi\u1EC3n th\u1ECB tr\xEAn Trang ch\u1EE7</h2>
            <div class="publib-toolbar-controls">
              <div class="publib-search-wrap">
                <span class="publib-search-icon" aria-hidden="true">${z.search}</span>
                <input id="pubdocs-search" type="search" value="${r(t,i.searchQuery)}" placeholder="T\xECm ti\xEAu \u0111\u1EC1, t\xEAn file..." class="publib-search-input" />
              </div>
              <select id="pubdocs-filter-cat" class="publib-filter-select" aria-label="L\u1ECDc theo ph\xE2n lo\u1EA1i">
                <option value="all" ${i.filterCat==="all"?"selected":""}>T\u1EA5t c\u1EA3 ph\xE2n lo\u1EA1i</option>
                ${a.map(p=>`<option value="${r(t,p.id)}" ${i.filterCat===p.id?"selected":""}>${r(t,p.label)} (${Number(p.count||0)})</option>`).join("")}
              </select>
            </div>
          </div>

          ${i.error?`<div class="publib-error-bar">${r(t,i.error)}</div>`:""}

          <div class="publib-table-wrap">
            <table class="publib-table">
              <thead>
                <tr>
                  <th class="publib-th-title">Ti\xEAu \u0111\u1EC1</th>
                  <th class="publib-th-cat">Ph\xE2n lo\u1EA1i</th>
                  <th class="publib-th-date">Ng\xE0y \u0111\u0103ng</th>
                  <th class="publib-th-toggle">Hi\u1EC3n th\u1ECB</th>
                  <th class="publib-th-actions">Thao t\xE1c</th>
                </tr>
              </thead>
              <tbody id="pubdocs-table-body">
                ${Ne(t,i)}
              </tbody>
            </table>
          </div>
        </section>

        <aside class="publib-side">
          <section id="pubdocs-editor-card" class="publib-side-card" aria-label="\u0110\u0103ng file l\xEAn m\u1EE5c T\xE0i li\u1EC7u">
            <div class="publib-side-head">
              <h2 class="publib-side-title">${s?"Ch\u1EC9nh s\u1EEDa T\xE0i li\u1EC7u":"\u0110\u0103ng file l\xEAn m\u1EE5c T\xE0i li\u1EC7u"}</h2>
              ${s?'<button type="button" id="btn-pubdocs-cancel-edit" class="publib-cat-mini-btn">H\u1EE7y</button>':""}
            </div>

            <input id="pubdocs-file-input" type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.png,.jpg,.jpeg,.webp,.gif" class="sr-only" />
            <label for="pubdocs-file-input" id="pubdocs-dropzone" class="publib-dropzone">
              ${i.uploadingFile?'<span class="publib-drop-title">\u0110ang t\u1EA3i file l\xEAn m\xE1y ch\u1EE7...</span>':i.fileUrl?`
                    <span class="publib-drop-ready">
                      <span class="publib-type-badge ${Me(i).cls}">${r(t,n)}</span>
                      <span class="publib-drop-ready-info">
                        <strong>${r(t,i.fileName||"T\u1EC7p \u0111\xE3 t\u1EA3i")}</strong>
                        <small>${i.fileSize?`${r(t,i.fileSize)} \xB7 `:""}B\u1EA5m \u0111\u1EC3 \u0111\u1ED5i file kh\xE1c</small>
                      </span>
                    </span>
                  `:`
                    <span class="publib-drop-icon" aria-hidden="true">${z.upload}</span>
                    <span class="publib-drop-title">Ch\u1ECDn ho\u1EB7c k\xE9o th\u1EA3 PDF, Word, \u1EA3nh</span>
                    <span class="publib-drop-sub">.pdf \xB7 .doc/.docx \xB7 .jpg/.png/.webp \u2014 t\u1ED1i \u0111a 15 MB m\u1ED7i t\u1EC7p</span>
                  `}
            </label>

            <div class="publib-form-stack">
              <label class="publib-field">
                <span class="publib-label">T\xEAn t\xE0i li\u1EC7u hi\u1EC3n th\u1ECB</span>
                <input id="pubdocs-title-input" type="text" value="${r(t,i.title)}" maxlength="160" placeholder="VD: \u0110\u1EC1 c\u01B0\u01A1ng \xF4n t\u1EADp H\u1ECDc k\u1EF3 1" class="publib-input" />
              </label>

              <label class="publib-field">
                <span class="publib-label">Ph\xE2n lo\u1EA1i</span>
                <select id="pubdocs-cat-select" class="publib-select">
                  ${a.map(p=>`<option value="${r(t,p.id)}" ${i.category===p.id?"selected":""}>${r(t,p.label)}</option>`).join("")}
                </select>
              </label>

              <label class="publib-field">
                <span class="publib-label">M\xF4 t\u1EA3 ng\u1EAFn <span class="publib-label-opt">\xB7 kh\xF4ng b\u1EAFt bu\u1ED9c</span></span>
                <textarea id="pubdocs-summary-input" rows="2" maxlength="320" placeholder="VD: 20 trang, c\xF3 \u0111\xE1p \xE1n \u1EDF cu\u1ED1i" class="publib-textarea">${r(t,i.summary)}</textarea>
              </label>

              <button type="button" id="btn-pubdocs-save" class="publib-btn-crimson publib-btn-full" ${i.saving||i.uploadingFile?"disabled":""}>
                ${i.saving?"\u0110ang l\u01B0u...":s?"L\u01B0u thay \u0111\u1ED5i":"\u0110\u0103ng l\xEAn m\u1EE5c T\xE0i li\u1EC7u"}
              </button>
            </div>
          </section>

          <section class="publib-side-card" aria-label="Ph\xE2n lo\u1EA1i T\xE0i li\u1EC7u">
            <div class="publib-side-head">
              <h2 class="publib-side-title">Ph\xE2n lo\u1EA1i T\xE0i li\u1EC7u</h2>
              <span class="publib-az-badge">A\u2013Z</span>
            </div>
            <div class="publib-cat-list">${u}</div>
            <div class="publib-cat-add">
              <input id="pubdocs-new-cat-input" type="text" value="${r(t,i.newCatLabel)}" maxlength="60" placeholder="Th\xEAm ph\xE2n lo\u1EA1i..." class="publib-input" ${i.savingCat?"disabled":""} />
              <button type="button" id="btn-pubdocs-add-cat" class="publib-btn-crimson publib-btn-add" ${i.savingCat?"disabled":""}>Th\xEAm</button>
            </div>
          </section>
        </aside>
      </div>
    `}function Ue(t,e,i){i&&(i.querySelectorAll("[data-pubdocs-toggle]").forEach(a=>{a.onclick=async()=>{const l=a.getAttribute("data-pubdocs-toggle")||"",s=e.items.find(p=>p.id===l);if(!s||a.disabled)return;const n=!!s.hidden,d=!n;a.disabled=!0,s.hidden=d;const u=a.closest("tr");a.classList.toggle("is-on",!d),a.setAttribute("aria-checked",d?"false":"true"),u&&u.classList.toggle("is-hidden-item",d);try{const p=await t.apiFetch("/api/public-docs/save",{method:"POST",body:{id:s.id,title:s.title||"",category:s.category||e.categories[0]?.id||"tai-lieu-hoc-tap",categoryLabel:s.categoryLabel||"",summary:s.summary||"",fileUrl:s.fileUrl||"",fileName:s.fileName||"",fileSize:s.fileSize||"",hidden:d}});if(!p||!p.ok)throw new Error(p?.error||"Kh\xF4ng th\u1EC3 c\u1EADp nh\u1EADt tr\u1EA1ng th\xE1i hi\u1EC3n th\u1ECB.");Array.isArray(p.categories)&&(e.categories=p.categories),Array.isArray(p.items)&&(e.items=p.items),t.showToast(d?`\u0110\xE3 \u1EA9n "${s.title}" kh\u1ECFi trang T\xE0i li\u1EC7u.`:`\u0110\xE3 hi\u1EC3n th\u1ECB "${s.title}" tr\xEAn trang T\xE0i li\u1EC7u.`,"success");const k=document.querySelector(".publib-summary");if(k){const v=e.items.filter(w=>w&&!w.hidden).length;let I=0;for(const w of e.items){const F=e.reactions?.[w.id];F&&Number(F.total)>0&&(I+=Number(F.total))}k.textContent=`${v} file \u0111ang c\xF4ng khai \xB7 ${e.categories.length} ph\xE2n lo\u1EA1i \xB7 ${I} l\u01B0\u1EE3t th\u1EA3 c\u1EA3m x\xFAc`}}catch(p){s.hidden=n,a.classList.toggle("is-on",!n),a.setAttribute("aria-checked",n?"false":"true"),u&&u.classList.toggle("is-hidden-item",n),t.showToast(p?.message||"L\u1ED7i khi c\u1EADp nh\u1EADt hi\u1EC3n th\u1ECB.","error")}finally{a.disabled=!1}}}),i.querySelectorAll("[data-pubdocs-edit]").forEach(a=>{a.onclick=()=>{const l=a.getAttribute("data-pubdocs-edit"),s=e.items.find(n=>n.id===l);s&&(e.editingId=s.id,e.title=s.title||"",e.category=s.category||e.categories[0]?.id||"tai-lieu-hoc-tap",e.summary=s.summary||"",e.fileUrl=s.fileUrl||"",e.fileName=s.fileName||"",e.fileSize=s.fileSize||"",e.fileType=s.fileType||"",t.render(),setTimeout(()=>{document.getElementById("pubdocs-editor-card")?.scrollIntoView({behavior:"smooth",block:"start"})},20))}}),i.querySelectorAll("[data-pubdocs-delete]").forEach(a=>{a.onclick=async()=>{const l=a.getAttribute("data-pubdocs-delete"),s=e.items.find(n=>n.id===l);if(s&&N.confirm(`X\xF3a t\xE0i li\u1EC7u "${s.title}"?`))try{const n=await t.apiFetch("/api/public-docs/delete",{method:"POST",body:{id:l}});if(!n||!n.ok)throw new Error(n?.error||"Kh\xF4ng th\u1EC3 x\xF3a t\xE0i li\u1EC7u.");Array.isArray(n.categories)&&(e.categories=n.categories),Array.isArray(n.items)&&(e.items=n.items),e.editingId===l&&ye(e),t.showToast("\u0110\xE3 x\xF3a t\xE0i li\u1EC7u.","info"),t.render()}catch(n){t.showToast(n?.message||"L\u1ED7i khi x\xF3a t\xE0i li\u1EC7u.","error")}}}))}function it(t,e){const i=e.docs,a=document.getElementById("btn-pubdocs-refresh");a&&(a.onclick=()=>ze(t,!0));const l=document.getElementById("btn-pubdocs-cancel-edit");l&&(l.onclick=()=>{ye(i),t.render()});const s=document.getElementById("pubdocs-file-input");s&&(s.onchange=()=>{const m=s.files?.[0];m&&ve(t,m),s.value=""});const n=document.getElementById("pubdocs-dropzone");n&&(n.ondragover=m=>{m.preventDefault(),n.classList.add("is-dragover")},n.ondragleave=()=>n.classList.remove("is-dragover"),n.ondrop=m=>{m.preventDefault(),n.classList.remove("is-dragover");const h=m.dataTransfer?.files?.[0];h&&ve(t,h)});const d=(m,h)=>{const $=document.getElementById(m);$&&($.oninput=T=>{i[h]=T.target.value})};d("pubdocs-title-input","title"),d("pubdocs-summary-input","summary"),d("pubdocs-new-cat-input","newCatLabel");const u=document.getElementById("pubdocs-cat-select");u&&(u.onchange=m=>{i.category=m.target.value});const p=document.getElementById("btn-pubdocs-save");p&&(p.onclick=async()=>{const m=String(i.title||"").trim();if(!m){t.showToast("Vui l\xF2ng nh\u1EADp t\xEAn t\xE0i li\u1EC7u hi\u1EC3n th\u1ECB.","warning"),document.getElementById("pubdocs-title-input")?.focus();return}if(!i.fileUrl){t.showToast("Vui l\xF2ng t\u1EA3i file PDF, Word ho\u1EB7c h\xECnh \u1EA3nh tr\u01B0\u1EDBc khi \u0111\u0103ng.","warning");return}i.saving=!0,t.render();try{const h=i.categories.find(y=>y.id===i.category)||i.categories[0],$=await t.apiFetch("/api/public-docs/save",{method:"POST",body:{id:i.editingId||"",title:m,category:h?.id||"tai-lieu-hoc-tap",categoryLabel:h?.label||"T\xE0i li\u1EC7u h\u1ECDc t\u1EADp",summary:i.summary,fileUrl:i.fileUrl,fileName:i.fileName,fileSize:i.fileSize}});if(!$||!$.ok)throw new Error($?.error||"Kh\xF4ng th\u1EC3 l\u01B0u t\xE0i li\u1EC7u.");Array.isArray($.categories)&&(i.categories=$.categories),Array.isArray($.items)&&(i.items=$.items);const T=!!i.editingId;ye(i),t.showToast(T?"\u0110\xE3 c\u1EADp nh\u1EADt t\xE0i li\u1EC7u!":"\u0110\xE3 \u0111\u0103ng l\xEAn m\u1EE5c T\xE0i li\u1EC7u!","success")}catch(h){t.showToast(h?.message||"L\u1ED7i khi l\u01B0u t\xE0i li\u1EC7u.","error")}finally{i.saving=!1,t.render()}});const k=document.getElementById("btn-pubdocs-add-cat"),v=document.getElementById("pubdocs-new-cat-input"),I=async()=>{const m=String(i.newCatLabel||"").trim();if(!m){t.showToast("Vui l\xF2ng nh\u1EADp t\xEAn ph\xE2n lo\u1EA1i m\u1EDBi.","warning"),v?.focus();return}i.savingCat=!0,t.render();try{const h=await t.apiFetch("/api/public-docs/categories/save",{method:"POST",body:{label:m}});if(!h||!h.ok)throw new Error(h?.error||"Kh\xF4ng th\u1EC3 th\xEAm ph\xE2n lo\u1EA1i.");Array.isArray(h.categories)&&(i.categories=h.categories),Array.isArray(h.items)&&(i.items=h.items),h.category?.id&&(i.category=h.category.id),i.newCatLabel="",t.showToast(`\u0110\xE3 th\xEAm ph\xE2n lo\u1EA1i "${m}"!`,"success")}catch(h){t.showToast(h?.message||"Kh\xF4ng th\u1EC3 th\xEAm ph\xE2n lo\u1EA1i.","error")}finally{i.savingCat=!1,t.render()}};k&&(k.onclick=I),v&&(v.onkeydown=m=>{m.key==="Enter"&&(m.preventDefault(),I())}),document.querySelectorAll("[data-pubdocs-rename-cat]").forEach(m=>{m.onclick=()=>{const h=m.getAttribute("data-pubdocs-rename-cat")||"",$=i.categories.find(T=>T.id===h);$&&(i.renamingCatId=$.id,i.renamingCatLabel=$.label,t.render(),setTimeout(()=>document.getElementById("pubdocs-rename-cat-input")?.focus(),0))}});const w=document.getElementById("pubdocs-rename-cat-input");w&&(w.oninput=m=>{i.renamingCatLabel=m.target.value});const F=document.getElementById("btn-pubdocs-cancel-rename-cat");F&&(F.onclick=()=>{i.renamingCatId="",i.renamingCatLabel="",t.render()});const A=document.getElementById("btn-pubdocs-save-rename-cat");A&&(A.onclick=async()=>{const m=String(i.renamingCatLabel||"").trim();if(!(!m||!i.renamingCatId)){i.savingCat=!0,t.render();try{const h=await t.apiFetch("/api/public-docs/categories/save",{method:"POST",body:{id:i.renamingCatId,label:m}});if(!h||!h.ok)throw new Error(h?.error||"Kh\xF4ng th\u1EC3 \u0111\u1ED5i t\xEAn ph\xE2n lo\u1EA1i.");Array.isArray(h.categories)&&(i.categories=h.categories),Array.isArray(h.items)&&(i.items=h.items),i.renamingCatId="",i.renamingCatLabel="",t.showToast("\u0110\xE3 c\u1EADp nh\u1EADt t\xEAn ph\xE2n lo\u1EA1i.","success")}catch(h){t.showToast(h?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ED5i t\xEAn ph\xE2n lo\u1EA1i.","error")}finally{i.savingCat=!1,t.render()}}}),document.querySelectorAll("[data-pubdocs-delete-cat]").forEach(m=>{m.onclick=async()=>{const h=m.getAttribute("data-pubdocs-delete-cat")||"",$=i.categories.find(T=>T.id===h);if($&&N.confirm(`X\xF3a ph\xE2n lo\u1EA1i "${$.label}"? C\xE1c t\xE0i li\u1EC7u thu\u1ED9c ph\xE2n lo\u1EA1i n\xE0y s\u1EBD chuy\u1EC3n sang ph\xE2n lo\u1EA1i kh\xE1c.`))try{const T=await t.apiFetch("/api/public-docs/categories/delete",{method:"POST",body:{id:h}});if(!T||!T.ok)throw new Error(T?.error||"Kh\xF4ng th\u1EC3 x\xF3a ph\xE2n lo\u1EA1i.");Array.isArray(T.categories)&&(i.categories=T.categories),Array.isArray(T.items)&&(i.items=T.items),i.filterCat===h&&(i.filterCat="all"),i.category===h&&i.categories[0]&&(i.category=i.categories[0].id),t.showToast("\u0110\xE3 x\xF3a ph\xE2n lo\u1EA1i.","info"),t.render()}catch(T){t.showToast(T?.message||"Kh\xF4ng th\u1EC3 x\xF3a ph\xE2n lo\u1EA1i.","error")}}});const K=document.getElementById("pubdocs-filter-cat");K&&(K.onchange=m=>{i.filterCat=m.target.value||"all",t.render()});const U=document.getElementById("pubdocs-search");U&&(U.oninput=m=>{i.searchQuery=m.target.value;const h=document.getElementById("pubdocs-table-body");h&&(h.innerHTML=Ne(t,i),Ue(t,i,h))}),Ue(t,i,document.getElementById("pubdocs-table-body"))}N.MS_MAI_PUBLIC_HTML_STUDIO={createInitialState:ge,render:Ye,bindEvents:xe,normalizeCoverUrl:O}})(window);
