(function(D){"use strict";const te="/assets/cover-speak-english.webp",fe=[{path:"/assets/cover-speak-english.webp",label:"Giao tiếp English"},{path:"/assets/cover-french.webp",label:"Tiếng Pháp"},{path:"/assets/cover-cambridge-cefr.webp",label:"Cambridge A1–C2"},{path:"/assets/cover-deutsch.webp",label:"Tiếng Đức"},{path:"/assets/cover-ielts.webp",label:"Luyện thi IELTS"},{path:"/assets/cover-toeic.webp",label:"Luyện thi TOEIC"},{path:"/assets/cover-global-success.webp",label:"Global Success"},{path:"/assets/cover-students-class.webp",label:"Lớp học sinh động"},{path:"/assets/card-html-game.svg",label:"Game tương tác"},{path:"/assets/card-vocab-flashcard.svg",label:"Từ vựng"},{path:"/assets/card-grammar-notebook.svg",label:"Ngữ pháp"},{path:"/assets/card-listening-audio.svg",label:"Luyện nghe"},{path:"/assets/card-exam-reading.svg",label:"Luyện đề"},{path:"/assets/card-sky-emerald-pattern.svg",label:"Xanh ngọc"},{path:"/assets/card-gold-orange-pattern.svg",label:"Vàng cam"},{path:"/assets/card-pink-plum-pattern.svg",label:"Hồng mận"}],ye=new Set(fe.map(t=>t.path)),ve=/^\/uploads\/[a-zA-Z0-9._-]+\.(?:png|jpe?g|webp|gif)$/i;function N(t){let e=String(t||"").trim();if(!e||e.includes("\\")||e.includes("..")||/[\x00-\x1f]/.test(e))return"";const n=D&&D.location&&typeof D.location.origin=="string"?D.location.origin:"";if(n&&n!=="null"&&e.startsWith(n+"/")&&(e=e.slice(n.length)),/^\/\//.test(e)||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(e))return"";const a=e.split(/[?#]/)[0].trim();if(!a)return"";const s="/"+a.replace(/^\/+/,"");return ye.has(s)||ve.test(s)?s:""}function Ze(t){return!!N(t)}function J(t){const e=N(t);return!!(e&&!ye.has(e)&&ve.test(e))}function qe(t){return new Promise((e,n)=>{const a=new FileReader;a.onerror=()=>n(new Error("Không thể đọc file ảnh đã chọn.")),a.onload=()=>{const s=String(a.result||""),c=new Image;c.onerror=()=>n(new Error("File ảnh không hợp lệ hoặc bị hỏng.")),c.onload=()=>{try{let v=c.naturalWidth||1200,f=c.naturalHeight||750;const d=Math.min(1,1200/v,750/f),k=Math.max(1,Math.round(v*d)),$=Math.max(1,Math.round(f*d)),B=document.createElement("canvas");B.width=k,B.height=$;const M=B.getContext("2d");if(!M){e({dataUrl:s,filename:t.name||"cover.png"});return}M.drawImage(c,0,0,k,$);const E=B.toDataURL("image/webp",.86);if(E.startsWith("data:image/webp")){e({dataUrl:E,filename:"cover.webp"});return}const A=B.toDataURL("image/jpeg",.88);e({dataUrl:A,filename:"cover.jpg"})}catch{e({dataUrl:s,filename:t.name||"cover.png"})}},c.src=s},a.readAsDataURL(t)})}const re=[{id:"game",label:"Game vui"},{id:"doc",label:"Tài liệu"}];function ce(t){const e=String(t||"").trim().slice(0,60);return/^game\s+vui\s+html5?$/i.test(e)?"Game vui":/^tài\s+liệu\s+html5?$/i.test(e)?"Tài liệu":e}function Pe(t){const e=String(t||"").trim().slice(0,40);return/^html5?\s+tương\s+tác$/i.test(e)?"Tương tác":e}const De=/^[a-z0-9][a-z0-9_-]{0,47}$/;let de=null,ke=0;function I(t){const e=String(t||"").trim().toLowerCase().replace(/[^a-z0-9_-]/g,"");return!e||e==="all"||e==="soon"||!De.test(e)?"":e}function ne(t){return t==="game"?"Game vui":t==="doc"?"Tài liệu":t||"Tài liệu"}function z(t){const e=t?.appState?.data?.publicHtmlCategories,n=Array.isArray(e)&&e.length>0?e:re,a=[],s=new Set;return n.forEach(o=>{if(!o||typeof o!="object")return;const g=I(o.id);if(!g||s.has(g))return;s.add(g);const v=ce(o.label)||ne(g);a.push({id:g,label:v})}),a.length===0&&re.forEach(o=>{s.add(o.id),a.push({...o})}),G(t).forEach(o=>{if(!o||typeof o!="object")return;const g=I(o.category);if(!g||s.has(g))return;s.add(g);const v=ce(o.categoryLabel)||ne(g);a.push({id:g,label:v})}),a.sort((o,g)=>String(o.label||"").localeCompare(String(g.label||""),"vi",{sensitivity:"base",numeric:!0})),a}function Ce(t,e,n){const a=I(e),c=z(t).find(g=>g.id===a);if(c&&c.label)return c.label;const o=String(n||"").trim().slice(0,60);return o||ne(a||"doc")}function Y(t){if(!Array.isArray(t)||t.length===0)return"game";const e=t.find(n=>n.id==="game");return e?e.id:t[0].id}const ue=[{id:"tai-lieu-hoc-tap",label:"Tài liệu học tập",count:0},{id:"de-on-tap",label:"Đề ôn tập",count:0},{id:"ngu-phap-tu-vung",label:"Ngữ pháp & Từ vựng",count:0}],$e=new Set([".pdf",".doc",".docx",".ppt",".pptx",".xls",".xlsx",".png",".jpg",".jpeg",".webp",".gif"]);let pe=0;function we(){return{loading:!1,loadedOnce:!1,error:"",categories:ue.map(t=>({...t})),items:[],reactions:{},editingId:"",title:"",category:"tai-lieu-hoc-tap",summary:"",fileUrl:"",fileName:"",fileSize:"",fileType:"",uploadingFile:!1,saving:!1,newCatLabel:"",renamingCatId:"",renamingCatLabel:"",savingCat:!1,filterCat:"all",searchQuery:""}}function me(){return{activeSection:"html",docs:we(),step:1,uploadMode:"file",editingId:"",title:"",category:"game",tone:"crimson",cover:te,customCoverUrl:"",uploadingCover:!1,summary:"",tagsText:"Tương tác, Miễn phí",codeInput:"",pendingBundle:null,pendingFileName:"",pendingFileSize:"",existingFile:"",existingAppKey:"",saving:!1,statusText:"",searchQuery:"",filterCat:"all",newCatInput:"",editingCatId:"",editingCatLabel:"",catSaving:!1,catMgrExpanded:!1,catMgrSearch:"",filterPickerOpen:!1,filterPickerSearch:"",quickCatOpen:!1,quickCatLabel:"",quickCatSaving:!1}}function ee(t){(!t.appState.publicHtmlStudio||typeof t.appState.publicHtmlStudio!="object")&&(t.appState.publicHtmlStudio=me());const e=t.appState.publicHtmlStudio;e.uploadMode="file",e.step!==1&&e.step!==2&&(e.step=1),e.editingId?e.step=2:e.step===2&&(e.pendingBundle&&!e.pendingBundle.error||(e.step=1));const n=z(t),a=new Set(n.map(o=>o.id)),s=I(e.category);!s||!a.has(s)?e.category=Y(n):e.category=s,["crimson","cobalt","emerald"].includes(e.tone)||(e.tone="crimson"),e.activeSection!=="html"&&e.activeSection!=="docs"&&(e.activeSection="html"),!e.docs||typeof e.docs!="object"?e.docs=we():((!Array.isArray(e.docs.categories)||e.docs.categories.length===0)&&(e.docs.categories=ue.map(o=>({...o}))),Array.isArray(e.docs.items)||(e.docs.items=[]),(!e.docs.reactions||typeof e.docs.reactions!="object")&&(e.docs.reactions={}),!e.docs.category&&e.docs.categories[0]&&(e.docs.category=e.docs.categories[0].id)),e.customCoverUrl=J(e.customCoverUrl)?N(e.customCoverUrl):"",e.cover=N(e.cover)||te,!e.customCoverUrl&&J(e.cover)&&(e.customCoverUrl=e.cover),e.uploadingCover=!!e.uploadingCover,e.catMgrExpanded=!!e.catMgrExpanded,typeof e.catMgrSearch!="string"&&(e.catMgrSearch=""),e.filterPickerOpen=!!e.filterPickerOpen,typeof e.filterPickerSearch!="string"&&(e.filterPickerSearch="");const c=e.filterCat==="all"?"all":I(e.filterCat);return c!=="all"&&!a.has(c)?e.filterCat="all":e.filterCat=c||"all",typeof e.newCatInput!="string"&&(e.newCatInput=""),typeof e.editingCatId!="string"&&(e.editingCatId=""),typeof e.editingCatLabel!="string"&&(e.editingCatLabel=""),typeof e.quickCatLabel!="string"&&(e.quickCatLabel=""),e.quickCatOpen=!!e.quickCatOpen,e.catSaving=!!e.catSaving,e.quickCatSaving=!!e.quickCatSaving,e}function ae(t,e){const n=t.searchQuery||"",a=t.filterCat||"all",s=t.newCatInput||"",c=t.editingCatId||"",o=t.editingCatLabel||"",g=Y(z(e));Object.assign(t,me(),{category:g,searchQuery:n,filterCat:a,newCatInput:s,editingCatId:c,editingCatLabel:o})}function l(t,e){return t&&typeof t.escapeHtml=="function"?t.escapeHtml(e):String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function O(t){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase().trim()}function Se(t){return O(t).replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60)||"index"}function Te(t){const e=String(t||"").trim().match(/^\/html-apps\/([a-zA-Z0-9_-]{4,100})(?:\/|$)/);return e?e[1]:""}function x(t,e){if(t&&typeof t.formatAppBundleSize=="function")return t.formatAppBundleSize(e);const n=Number(e||0);return n>=1024*1024?`${(n/(1024*1024)).toFixed(2).replace(/\.?0+$/,"")} MB`:`${Math.max(1,Math.round(n/1024))} KB`}function Ie(t,e){return t&&typeof t.suggestTitleFromFilename=="function"?t.suggestTitleFromFilename(e):String(e||"").replace(/\.[^.]+$/,"").replace(/[-_]+/g," ").replace(/\s+/g," ").trim()}function ze(t){return String(t||"").split(",").map(e=>e.trim()).filter(Boolean).slice(0,5).map(e=>e.slice(0,40))}function G(t){const e=t?.appState?.data?.publicHtmlItems;return Array.isArray(e)?e:[]}function Oe(t){const e=new Map;return t.forEach(n=>{if(!n||typeof n!="object")return;const a=I(n.category)||"doc";e.set(a,(e.get(a)||0)+1)}),e}function Ee(t,e){t.appState.data||(t.appState.data={}),Array.isArray(e?.categories)&&(t.appState.data.publicHtmlCategories=e.categories),Array.isArray(e?.items)&&(t.appState.data.publicHtmlItems=e.items)}function Ne(t){if(!t||typeof t.apiFetch!="function")return;const e=t?.appState?.data?.publicHtmlCategories;Array.isArray(e)&&e.length>0||de||Date.now()-ke<3e3||(de=Promise.resolve().then(()=>t.apiFetch("/api/public/html-library")).then(n=>{if(!n||!n.ok)return;t.appState.data||(t.appState.data={});let a=!1;Array.isArray(n.categories)&&n.categories.length>0&&(t.appState.data.publicHtmlCategories=n.categories,a=!0),Array.isArray(n.items)&&(!Array.isArray(t.appState.data.publicHtmlItems)||t.appState.data.publicHtmlItems.length===0)&&(t.appState.data.publicHtmlItems=n.items,a=!0),a&&t.appState?.screen==="teacher"&&t.appState?.teacherTab==="publicHtml"&&typeof t.render=="function"&&t.render()}).catch(()=>{}).finally(()=>{de=null,ke=Date.now()}))}function je(t,e){const n=O(e.searchQuery),a=e.filterCat||"all";return t.filter(s=>{if(!s||typeof s!="object")return!1;const c=I(s.category)||"doc";return a!=="all"&&c!==a?!1:n?O([s.title,s.fileName,s.summary,s.categoryLabel,...Array.isArray(s.tags)?s.tags:[]].join(" ")).includes(n):!0})}function Ue(t,e,n,a){const s=e.length>1,c=e.length>8,o=!c||a.catMgrExpanded||!!a.editingCatId,g=O(a.catMgrSearch||""),v=e.map(f=>{const d=n.get(f.id)||0,k=a.editingCatId===f.id,$=g&&!k&&!O(f.label).includes(g)?" hidden":"";return k?`
            <div class="pubhtml-cat-chip is-editing" data-pubhtml-cat-chip="${l(t,f.id)}">
              <input id="pubhtml-edit-cat-input" data-pubhtml-edit-input="${l(t,f.id)}" type="text" maxlength="60" class="pubhtml-cat-edit-input" value="${l(t,a.editingCatLabel)}" placeholder="Tên phân loại..." ${a.catSaving?"disabled":""} />
              <div class="pubhtml-cat-chip-actions">
                <button type="button" data-pubhtml-save-cat="${l(t,f.id)}" class="pubhtml-cat-chip-btn is-save" ${a.catSaving?"disabled":""}>${a.catSaving?"Đang lưu...":"Lưu"}</button>
                <button type="button" data-pubhtml-cancel-cat="${l(t,f.id)}" class="pubhtml-cat-chip-btn is-cancel" ${a.catSaving?"disabled":""}>Hủy</button>
              </div>
            </div>
          `:`
          <div class="pubhtml-cat-chip" data-pubhtml-cat-chip="${l(t,f.id)}" data-cat-chip-label="${l(t,f.label)}"${$}>
            <span class="pubhtml-cat-chip-label">${l(t,f.label)}</span>
            <span class="pubhtml-cat-chip-count">${d}</span>
            <div class="pubhtml-cat-chip-actions">
              <button type="button" data-pubhtml-edit-cat="${l(t,f.id)}" class="pubhtml-cat-chip-btn is-edit" aria-label="Đổi tên phân loại ${l(t,f.label)}" title="Đổi tên" ${a.catSaving?"disabled":""}>Sửa</button>
              <button type="button" data-pubhtml-del-cat="${l(t,f.id)}" class="pubhtml-cat-chip-btn is-del" aria-label="Xóa phân loại ${l(t,f.label)}" title="${s?"Xóa phân loại":"Cần giữ lại ít nhất 1 phân loại"}" ${!s||a.catSaving?"disabled":""}>Xóa</button>
            </div>
          </div>
        `}).join("");return`
      <section class="pubhtml-cat-mgr surface-panel" aria-label="Quản lý phân loại Thư viện mở">
        <div class="pubhtml-cat-mgr-head">
          <div>
            <h2 class="pubhtml-cat-mgr-title">Quản lý phân loại (${e.length}) · A–Z</h2>
            <p class="pubhtml-cat-mgr-desc">Sắp xếp theo thứ tự chữ cái A–Z; bấm để mở danh sách sửa/xóa khi cần.</p>
          </div>
          ${c?`<button type="button" id="pubhtml-toggle-cat-mgr" class="pubhtml-cat-mgr-toggle" aria-expanded="${o?"true":"false"}">${o?"Thu gọn ▴":`Mở danh sách (${e.length}) ▾`}</button>`:""}
        </div>
        ${o?`
              <div class="pubhtml-cat-mgr-body">
                ${c?`<input id="pubhtml-cat-mgr-search" type="search" class="pubhtml-input pubhtml-cat-mgr-search" placeholder="Tìm nhanh phân loại theo tên A–Z..." value="${l(t,a.catMgrSearch||"")}" />`:""}
                <div class="pubhtml-cat-chips">${v}</div>
              </div>
            `:""}
        <div class="pubhtml-cat-mgr-add">
          <input id="pubhtml-new-cat-input" type="text" maxlength="60" class="pubhtml-input pubhtml-cat-add-input" placeholder="Nhập tên phân loại mới (ví dụ: Từ vựng lớp 12)..." value="${l(t,a.newCatInput)}" ${a.catSaving?"disabled":""} />
          <button type="button" id="pubhtml-add-cat-btn" class="pubhtml-cat-add-btn" ${a.catSaving?"disabled":""}>+ Thêm phân loại</button>
        </div>
      </section>
    `}const Ke=[{key:"like",emoji:"👍",label:"Thích"},{key:"love",emoji:"❤️",label:"Yêu thích"},{key:"haha",emoji:"😂",label:"Haha"},{key:"wow",emoji:"😮",label:"Wow"},{key:"sad",emoji:"😢",label:"Buồn"},{key:"angry",emoji:"😡",label:"Phẫn nộ"},{key:"dislike",emoji:"👎",label:"Không thích"}];function _e(t,e){const n=t.appState?.data?.publicHtmlReactions,a=n&&typeof n=="object"?n[e]:null;if(!a||Number(a.total||0)<=0)return"";const s=Ke.filter(c=>Number(a[c.key]||0)>0).map(c=>`<span class="pubhtml-react-pill" title="${l(t,c.label)}">${c.emoji} ${Number(a[c.key])}</span>`).join("");return s?`
      <div class="pubhtml-react-row" aria-label="Cảm xúc học sinh và khách">
        ${s}
        <span class="pubhtml-react-total">Tổng: ${Number(a.total||0)}</span>
      </div>
    `:""}function Be(t,e,n){const a=je(e,n);return e.length===0?`
        <div class="pubhtml-empty-state">
          <p class="pubhtml-empty-title">Chưa có mục HTML công khai nào</p>
          <p class="pubhtml-empty-desc">Cô Mai hãy tải file .html / .zip ở biểu mẫu phía trên để đăng lên Trang chủ.</p>
        </div>
      `:a.length===0?`
        <div class="pubhtml-empty-state">
          <p class="pubhtml-empty-title">Không tìm thấy mục phù hợp</p>
          <p class="pubhtml-empty-desc">Thử đổi từ khóa tìm kiếm hoặc chọn bộ lọc Tất cả.</p>
        </div>
      `:a.map(s=>{const c=String(s.id||""),o=I(s.category)||"doc",g=o==="doc",v=o==="game",f=ce(Ce(t,o,s.categoryLabel))||ne(o),d=g?"is-doc":v?"is-game":"is-custom",k=N(s.cover)||(g?"/assets/card-sky-emerald-pattern.svg":"/assets/card-html-game.svg"),$=String(s.file||""),B=s.fileName||($?$.split("/").pop():"")||"index.html",M=s.fileSize||"",E=Array.isArray(s.tags)?s.tags.slice(0,5):[],A=["crimson","cobalt","emerald"].includes(s.tone)?s.tone:"crimson";return`
          <article class="pubhtml-item-card ${n.editingId&&n.editingId===c?"is-editing":""}" data-pubhtml-id="${l(t,c)}">
            <div class="pubhtml-item-cover-wrap is-tone-${l(t,A)}">
              <img src="${l(t,k)}" alt="${l(t,s.title||"")}" class="pubhtml-item-cover" loading="lazy" />
            </div>
            <div class="pubhtml-item-body">
              <div class="pubhtml-item-meta">
                <span class="pubhtml-cat-pill ${d}">${l(t,f)}</span>
                <span class="pubhtml-tone-pill is-${l(t,A)}">${A==="cobalt"?"Cobalt":A==="emerald"?"Emerald":"Crimson"}</span>
                ${s.createdAt?`<span class="pubhtml-item-date">${l(t,s.createdAt)}</span>`:""}
              </div>
              <h3 class="pubhtml-item-title">${l(t,s.title||"Không tiêu đề")}</h3>
              <div class="pubhtml-item-file">
                <span>${l(t,B)}</span>
                ${M?`<span>· ${l(t,M)}</span>`:""}
              </div>
              ${s.summary?`<p class="pubhtml-item-summary">${l(t,s.summary)}</p>`:""}
              ${E.length>0?`<div class="pubhtml-item-tags">${E.map(m=>`<span class="pubhtml-tag">${l(t,Pe(m))}</span>`).join("")}</div>`:""}
              ${_e(t,c)}
            </div>
            <div class="pubhtml-item-actions">
              ${$?`<a href="${l(t,$)}" target="_blank" rel="noopener" class="pubhtml-action-btn is-preview">Xem thử ↗</a>`:""}
              <button type="button" data-pubhtml-edit="${l(t,c)}" class="pubhtml-action-btn is-edit">Sửa</button>
              <button type="button" data-pubhtml-delete="${l(t,c)}" class="pubhtml-action-btn is-delete">Xóa</button>
            </div>
          </article>
        `}).join("")}function xe(t){const e=ee(t),n=G(t),a=z(t),s=Oe(n),c=n.length,o=a[0]||re[0],g=s.get(o.id)||0,v=t?.ICONS?.upload||"",f=t?.ICONS?.codeTag||"",d=t?.ICONS?.globe||"",k=t?.ICONS?.search||"",$=!!(e.pendingBundle&&!e.pendingBundle.error),B=$?e.pendingFileName||e.pendingBundle.fileName||"index.html":e.editingId&&e.existingFile?`Đang dùng: ${e.pendingFileName||e.existingFile}`:"Chọn hoặc kéo thả file .html, .htm hoặc .zip",M=$?`${e.pendingFileSize||x(t,e.pendingBundle.totalBytes)} · ${e.pendingBundle.files?.length||1} tệp · Nhấn để đổi file khác`:e.editingId&&e.existingFile?`${e.pendingFileSize?`${e.pendingFileSize} · `:""}Chọn file mới nếu muốn thay thế`:"Hỗ trợ 1 file HTML tự chứa hoặc gói ZIP có CSS/JS/ảnh/âm thanh đi kèm",E=$&&Array.isArray(e.pendingBundle.htmlEntries)?e.pendingBundle.htmlEntries:[],A=e.uploadMode==="file"&&E.length>1?`
          <div class="pubhtml-field">
            <label for="pubhtml-entry-select" class="pubhtml-label">Trang mở đầu trong gói ZIP</label>
            <select id="pubhtml-entry-select" class="pubhtml-select">
              ${E.map(p=>`<option value="${l(t,p)}" ${p===e.pendingBundle.entryFile?"selected":""}>${l(t,p)}</option>`).join("")}
            </select>
          </div>
        `:"",H=e.editingId?e.step==="code"?"code":2:e.step||1,m=e.uploadMode==="code"&&String(e.codeInput||"").trim()?`✓ Mã HTML đã sẵn sàng · ${x(t,new Blob([e.codeInput]).size)}`:$?`✓ ${e.pendingFileName||e.pendingBundle.fileName||"index.html"} · ${e.pendingFileSize||x(t,e.pendingBundle.totalBytes)}`:e.editingId&&e.existingFile?`Đang dùng: ${e.pendingFileName||e.existingFile}${e.pendingFileSize?` · ${e.pendingFileSize}`:""}`:"",u=H===1?`
          <input id="pubhtml-file-input" type="file" accept=".html,.htm,.zip" class="sr-only" />
          <div class="pubhtml-big-grid">
            <label for="pubhtml-file-input" id="pubhtml-dropzone" class="pubhtml-big-card is-file">
              <span class="pubhtml-big-icon" aria-hidden="true">${v}</span>
              <span>
                <span class="pubhtml-big-title">Tải file .html / .zip</span>
                <span class="pubhtml-big-sub">Chọn hoặc kéo thả file .html, .htm hoặc gói .zip từ máy</span>
              </span>
            </label>
          </div>
          ${e.pendingBundle&&e.pendingBundle.error?`<div class="pubhtml-error-banner" role="alert">${l(t,e.pendingBundle.error)}</div>`:""}
          ${e.statusText?`<div id="pubhtml-status-text" class="pubhtml-status-text" role="status" aria-live="polite">${l(t,e.statusText)}</div>`:""}
        `:H==="code"?`
          <div class="pubhtml-source-block">
            <div class="pubhtml-code-step-head">
              <label for="pubhtml-code-input" class="pubhtml-label">Mã nguồn HTML5</label>
              <button type="button" id="pubhtml-back-step1" class="pubhtml-ready-btn">${e.editingId?"← Quay lại cấu hình":"← Chọn cách khác"}</button>
            </div>
            <textarea id="pubhtml-code-input" class="pubhtml-code-textarea" rows="8" placeholder="Dán toàn bộ mã &lt;!DOCTYPE html&gt;...&lt;/html&gt; vào đây...">${l(t,e.codeInput)}</textarea>
            ${e.editingId&&e.existingFile?`<p class="pubhtml-field-hint">Để trống ô này nếu muốn giữ nguyên file hiện tại (${l(t,e.pendingFileName||e.existingFile)}).</p>`:""}
            <div class="pubhtml-form-actions">
              <button type="button" id="pubhtml-code-continue" class="pubhtml-btn-primary">
                <span>Tiếp tục cấu hình →</span>
              </button>
            </div>
          </div>
        `:`
          <div class="pubhtml-ready-bar">
            <input id="pubhtml-file-input" type="file" accept=".html,.htm,.zip" class="sr-only" />
            <div class="pubhtml-ready-badge">${l(t,m)}</div>
            <div class="pubhtml-ready-actions">
              <label for="pubhtml-file-input" id="pubhtml-change-file" class="pubhtml-ready-btn">Đổi file</label>
              ${e.editingId?"":'<button type="button" id="pubhtml-reset-step1" class="pubhtml-ready-btn">← Chọn lại</button>'}
            </div>
          </div>
          ${e.pendingBundle&&e.pendingBundle.error?`<div class="pubhtml-error-banner" role="alert">${l(t,e.pendingBundle.error)}</div>`:""}
          ${A}

          <div class="pubhtml-fields-grid">
            <div class="pubhtml-field pubhtml-field-span2">
              <label for="pubhtml-title" class="pubhtml-label">Tiêu đề hiển thị <span class="text-rose-600">*</span></label>
              <input id="pubhtml-title" type="text" required maxlength="160" class="pubhtml-input" placeholder="Ví dụ: Game Lật Thẻ Từ Vựng Unit 5" value="${l(t,e.title)}" />
            </div>

            <div class="pubhtml-field">
              <label for="pubhtml-category" class="pubhtml-label">Phân loại</label>
              <div class="pubhtml-cat-select-row">
                <select id="pubhtml-category" class="pubhtml-select">
                  ${a.map(p=>`<option value="${l(t,p.id)}" ${e.category===p.id?"selected":""}>${l(t,p.label)}</option>`).join("")}
                </select>
                <button type="button" id="pubhtml-quick-add-cat" class="pubhtml-quick-cat-btn" aria-expanded="${e.quickCatOpen?"true":"false"}">+ Tạo mới</button>
              </div>
              ${e.quickCatOpen?`
                    <div class="pubhtml-quick-cat-box">
                      <input id="pubhtml-quick-cat-input" type="text" maxlength="60" class="pubhtml-input pubhtml-quick-cat-input" placeholder="Tên phân loại mới..." value="${l(t,e.quickCatLabel)}" ${e.quickCatSaving?"disabled":""} />
                      <div class="pubhtml-quick-cat-actions">
                        <button type="button" id="pubhtml-quick-cat-save" class="pubhtml-quick-cat-save" ${e.quickCatSaving?"disabled":""}>${e.quickCatSaving?"Đang lưu...":"Lưu"}</button>
                        <button type="button" id="pubhtml-quick-cat-cancel" class="pubhtml-quick-cat-cancel" ${e.quickCatSaving?"disabled":""}>Hủy</button>
                      </div>
                    </div>
                  `:""}
            </div>

            <div class="pubhtml-field">
              <label for="pubhtml-tone" class="pubhtml-label">Tông màu thẻ</label>
              <select id="pubhtml-tone" class="pubhtml-select">
                <option value="crimson" ${e.tone==="crimson"?"selected":""}>Đỏ Hồng Ngọc (Crimson)</option>
                <option value="cobalt" ${e.tone==="cobalt"?"selected":""}>Xanh Đại Dương (Cobalt)</option>
                <option value="emerald" ${e.tone==="emerald"?"selected":""}>Xanh Ngọc Lục (Emerald)</option>
              </select>
            </div>

            <div class="pubhtml-field pubhtml-field-span2">
              <label for="pubhtml-tags" class="pubhtml-label">Nhãn gắn trên thẻ (ngăn cách bằng dấu phẩy)</label>
              <input id="pubhtml-tags" type="text" maxlength="200" class="pubhtml-input" placeholder="Tương tác, Miễn phí" value="${l(t,e.tagsText)}" />
            </div>

            <div class="pubhtml-field pubhtml-field-span2">
              <label for="pubhtml-summary" class="pubhtml-label">Mô tả ngắn</label>
              <textarea id="pubhtml-summary" class="pubhtml-textarea" rows="2" maxlength="320" placeholder="Mô tả 1–2 câu để học sinh và phụ huynh biết nội dung bên trong...">${l(t,e.summary)}</textarea>
            </div>

            <div class="pubhtml-field pubhtml-field-span2">
              <span class="pubhtml-label">Ảnh bìa thẻ trên Trang chủ</span>
              <input id="pubhtml-cover-file-input" type="file" accept="image/png,image/jpeg,image/webp,image/gif" hidden />
              <div class="pubhtml-cover-grid">
                ${fe.map(p=>`
                    <button type="button" data-pubhtml-cover="${l(t,p.path)}" class="pubhtml-cover-option ${e.cover===p.path?"is-selected":""}" aria-pressed="${e.cover===p.path?"true":"false"}">
                      <img src="${l(t,p.path)}" alt="${l(t,p.label)}" class="pubhtml-cover-thumb" />
                      <span class="pubhtml-cover-label">${l(t,p.label)}</span>
                    </button>
                  `).join("")}
                ${J(e.customCoverUrl)?`
                      <button type="button" data-pubhtml-cover="${l(t,e.customCoverUrl)}" class="pubhtml-cover-option ${e.cover===e.customCoverUrl?"is-selected":""}" aria-pressed="${e.cover===e.customCoverUrl?"true":"false"}">
                        <img src="${l(t,e.customCoverUrl)}" alt="Ảnh bìa riêng" class="pubhtml-cover-thumb" />
                        <span class="pubhtml-cover-label">Ảnh riêng</span>
                      </button>
                    `:""}
                <button type="button" id="pubhtml-cover-upload-btn" class="pubhtml-cover-upload-btn" ${e.uploadingCover?"disabled":""}>
                  <span class="pubhtml-cover-upload-icon" aria-hidden="true">${e.uploadingCover?"⏳":'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>'}</span>
                  <span class="pubhtml-cover-upload-title">${e.uploadingCover?"Đang tải ảnh...":e.customCoverUrl?"Đổi ảnh riêng":"+ Thêm ảnh riêng"}</span>
                  <span class="pubhtml-cover-upload-hint">PNG, JPG, WebP</span>
                </button>
              </div>
            </div>
          </div>

          ${e.statusText?`<div id="pubhtml-status-text" class="pubhtml-status-text" role="status" aria-live="polite">${l(t,e.statusText)}</div>`:""}

          <div class="pubhtml-form-actions">
            ${e.editingId?`<button type="button" id="pubhtml-cancel-edit" class="pubhtml-btn-secondary" ${e.saving?"disabled":""}>Hủy sửa</button>`:""}
            <button type="button" id="pubhtml-submit-btn" class="pubhtml-btn-primary" ${e.saving?"disabled":""}>
              <span>${e.saving?"Đang lưu...":e.editingId?"Lưu thay đổi lên Trang chủ":"Đăng lên Trang chủ"}</span>
            </button>
          </div>
        `,y=`
      <div class="pubdocs-switcher" role="tablist" aria-label="Chọn kho công khai">
        <button type="button" role="tab" aria-selected="${e.activeSection==="html"?"true":"false"}" data-pubhtml-section="html" class="pubdocs-switch-btn${e.activeSection==="html"?" is-active":""}">
          <span>Tự học (.html / .zip)</span>
          <span class="pubdocs-switch-cnt">${c}</span>
        </button>
        <button type="button" role="tab" aria-selected="${e.activeSection==="docs"?"true":"false"}" data-pubhtml-section="docs" class="pubdocs-switch-btn${e.activeSection==="docs"?" is-active":""}">
          <span>Tài liệu (PDF, Word, Ảnh)</span>
          <span class="pubdocs-switch-cnt">${(e.docs?.items||[]).length}</span>
        </button>
      </div>
    `;return e.activeSection==="docs"?`
        <div class="pubhtml-shell">
          <section class="pubhtml-header-card surface-panel">
            <div class="pubhtml-header-copy">
              <div class="pubhtml-header-badge">
                ${d}
                <span>Công khai · Góc học mở Trang chủ</span>
              </div>
              <h1 class="pubhtml-title">Thư viện công khai · Tự học &amp; Tài liệu</h1>
            </div>
            ${y}
          </section>
          ${Ve(t,e)}
        </div>
      `:`
      <div class="pubhtml-shell">
        <section class="pubhtml-header-card surface-panel">
          <div class="pubhtml-header-copy">
            <div class="pubhtml-header-badge">
              ${d}
              <span>Công khai · Góc học mở Trang chủ</span>
            </div>
            <h1 class="pubhtml-title">Thư viện công khai · Tự học &amp; Tài liệu</h1>
          </div>
          ${y}
        </section>

        <section class="mob-kpi-strip mob-kpi-3 pubhtml-kpi-strip grid grid-cols-3 gap-3" aria-label="Thống kê Thư viện mở">
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted">
              <span class="mob-hide">Tổng mục công khai</span>
              <span class="mob-only">Tổng mục</span>
            </div>
            <div class="text-lg sm:text-2xl font-black text-ink-navy font-display tabular-nums mt-1">${c}</div>
          </div>
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted">
              <span class="mob-hide">Số phân loại</span>
              <span class="mob-only">Phân loại</span>
            </div>
            <div class="text-lg sm:text-2xl font-black text-brand-red font-display tabular-nums mt-1">${a.length}</div>
          </div>
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted truncate">${l(t,o.label)}</div>
            <div class="text-lg sm:text-2xl font-black text-emerald-700 font-display tabular-nums mt-1">${g}</div>
          </div>
        </section>

        <section class="pubhtml-form-card surface-panel" aria-label="Biểu mẫu đăng HTML Trang chủ">
          <div class="pubhtml-form-head">
            <div>
              <h2 class="pubhtml-form-title">
                ${e.editingId?`Chỉnh sửa mục: ${l(t,e.title||e.editingId)}`:H===1?"Đăng mục HTML mới lên Trang chủ":H==="code"?"Dán mã nguồn HTML5":"Thông tin hiển thị trên Trang chủ"}
              </h2>
              ${e.editingId?'<p class="pubhtml-form-desc">Có thể sửa thông tin hiển thị mà không cần tải lại file, hoặc chọn file/mã mới để thay thế.</p>':H===2?'<p class="pubhtml-form-desc">Hoàn thiện tiêu đề, phân loại và ảnh bìa rồi nhấn Đăng lên Trang chủ.</p>':""}
            </div>
            ${e.editingId?'<span class="pubhtml-edit-badge">Đang sửa</span>':""}
          </div>
          ${u}
        </section>

        ${Ue(t,a,s,e)}

        <section class="pubhtml-list-section surface-panel" aria-label="Danh sách HTML đang công khai">
          <div class="pubhtml-list-header">
            <div>
              <h2 class="pubhtml-list-title">Đang hiển thị trên Trang chủ (${c})</h2>
              <p class="pubhtml-list-desc">Mục mới nhất luôn nằm đầu danh sách Góc học mở.</p>
            </div>
          </div>

          <div class="pubhtml-list-toolbar">
            <div class="pubhtml-search-wrap">
              <span class="pubhtml-search-icon" aria-hidden="true">${k}</span>
              <input id="pubhtml-search" type="search" class="pubhtml-search-input" placeholder="Tìm theo tiêu đề, tên file, mô tả..." value="${l(t,e.searchQuery)}" />
            </div>
            ${(()=>{if(a.length<=6)return`
                  <div class="pubhtml-filter-pills mob-chip-rail" role="tablist" aria-label="Lọc theo loại">
                    <button type="button" data-pubhtml-filter="all" class="pubhtml-filter-pill ${e.filterCat==="all"?"is-active":""}">Tất cả (${c})</button>
                    ${a.map(C=>{const q=s.get(C.id)||0;return`<button type="button" data-pubhtml-filter="${l(t,C.id)}" class="pubhtml-filter-pill ${e.filterCat===C.id?"is-active":""}">${l(t,C.label)} (${q})</button>`}).join("")}
                  </div>
                `;const p=a.slice(0,4),R=new Set(p.map(C=>C.id)),V=a.find(C=>C.id===e.filterCat)||null,U=!!(V&&!R.has(V.id)),ie=U?`${V.label} (${s.get(V.id)||0})`:`Tất cả phân loại (${a.length})`,W=O(e.filterPickerSearch||""),X=[{id:"all",label:"Tất cả phân loại",cnt:c},...a.map(C=>({id:C.id,label:C.label,cnt:s.get(C.id)||0}))];return`
                <div class="pubhtml-filter-compact" role="group" aria-label="Lọc theo phân loại A–Z">
                  <button type="button" data-pubhtml-filter="all" class="pubhtml-filter-pill ${e.filterCat==="all"?"is-active":""}">Tất cả (${c})</button>
                  <div class="pubhtml-cat-picker ${e.filterPickerOpen?"is-open":""}">
                    <button type="button" id="pubhtml-filter-picker-toggle" class="pubhtml-cat-trigger ${U?"is-active":""}" aria-haspopup="listbox" aria-expanded="${e.filterPickerOpen?"true":"false"}">
                      <span aria-hidden="true">📂</span>
                      <span>${l(t,ie)}</span>
                      <span class="pubhtml-cat-caret" aria-hidden="true">▾</span>
                    </button>
                    <div class="pubhtml-cat-menu" role="dialog" aria-label="Chọn phân loại A–Z">
                      <input id="pubhtml-filter-picker-search" type="search" class="pubhtml-input pubhtml-cat-search" placeholder="Tìm phân loại A–Z..." value="${l(t,e.filterPickerSearch||"")}" autocomplete="off" />
                      <div class="pubhtml-cat-grid" role="listbox">
                        ${X.map(C=>{const q=W&&!O(C.label).includes(W)?" hidden":"";return`
                              <button type="button" data-pubhtml-filter="${l(t,C.id)}" data-pubhtml-opt-label="${l(t,C.label)}" class="pubhtml-cat-opt ${e.filterCat===C.id?"is-active":""}"${q}>
                                <span class="pubhtml-cat-opt-text">${l(t,C.label)}</span>
                                <span class="pubhtml-cat-opt-cnt">${C.cnt}</span>
                              </button>
                            `}).join("")}
                        <p id="pubhtml-filter-picker-empty" class="pubhtml-cat-empty" hidden>Không tìm thấy phân loại phù hợp.</p>
                      </div>
                    </div>
                  </div>
                  <div class="pubhtml-quick-rail" role="tablist" aria-label="Phân loại A–Z">
                    ${p.map(C=>{const q=s.get(C.id)||0;return`<button type="button" data-pubhtml-filter="${l(t,C.id)}" class="pubhtml-filter-pill ${e.filterCat===C.id?"is-active":""}">${l(t,C.label)} (${q})</button>`}).join("")}
                  </div>
                </div>
              `})()}
          </div>

          <div id="pubhtml-item-list" class="pubhtml-item-list">
            ${Be(t,n,e)}
          </div>
        </section>
      </div>
    `}function Ae(t,e){if(!e)return;const n=ee(t),a=G(t);e.querySelectorAll("[data-pubhtml-edit]").forEach(s=>{s.onclick=()=>{const c=s.getAttribute("data-pubhtml-edit")||"",o=a.find(v=>String(v?.id||"")===c);if(!o)return;n.editingId=c,n.step=2,n.uploadMode="file",n.title=o.title||"",n.category=I(o.category)||Y(z(t)),n.quickCatOpen=!1,n.quickCatLabel="",n.tone=["crimson","cobalt","emerald"].includes(o.tone)?o.tone:"crimson";const g=N(o.cover)||te;n.cover=g,n.customCoverUrl=J(g)?g:"",n.uploadingCover=!1,n.summary=o.summary||"",n.tagsText=Array.isArray(o.tags)?o.tags.join(", "):"",n.codeInput="",n.pendingBundle=null,n.existingFile=o.file||"",n.existingAppKey=o.appKey||Te(o.file),n.pendingFileName=o.fileName||(o.file?String(o.file).split("/").pop():"")||"",n.pendingFileSize=o.fileSize||"",n.statusText="",t.render(),setTimeout(()=>{const v=document.querySelector(".pubhtml-form-card");v&&typeof v.scrollIntoView=="function"&&v.scrollIntoView({behavior:"smooth",block:"start"}),document.getElementById("pubhtml-title")?.focus()},20)}}),e.querySelectorAll("[data-pubhtml-delete]").forEach(s=>{s.onclick=()=>{const c=s.getAttribute("data-pubhtml-delete")||"",g=a.find(f=>String(f?.id||"")===c)?.title||c,v=async()=>{const f=await t.apiFetch("/api/public-html/delete",{method:"POST",body:{id:c}});if(!f||!f.ok){t.showToast(f?.error||"Không thể xóa mục HTML này.","error");return}t.appState.data||(t.appState.data={}),Array.isArray(f.categories)&&(t.appState.data.publicHtmlCategories=f.categories),t.appState.data.publicHtmlItems=Array.isArray(f.items)?f.items:G(t).filter(d=>String(d?.id||"")!==c),n.editingId===c&&ae(n,t),t.showToast("Đã xóa mục HTML khỏi Trang chủ.","success"),t.render()};typeof t.openConfirmModal=="function"?t.openConfirmModal({title:"Xác nhận xóa khỏi Trang chủ",message:`Bạn có chắc chắn muốn xóa "${g}" khỏi Góc học mở trên Trang chủ không?`,confirmLabel:"Xóa vĩnh viễn",cancelLabel:"Hủy",danger:!0,onConfirm:v}):typeof t.confirmAction=="function"?Promise.resolve(t.confirmAction(`Bạn có chắc chắn muốn xóa "${g}" khỏi Trang chủ?`)).then(f=>{f&&v()}):D.confirm(`Bạn có chắc chắn muốn xóa "${g}" khỏi Trang chủ?`)&&v()}})}function Ge(t){const e=ee(t);Ne(t);const n=()=>{const i=document.getElementById("pubhtml-title"),r=document.getElementById("pubhtml-category"),h=document.getElementById("pubhtml-tone"),b=document.getElementById("pubhtml-tags"),S=document.getElementById("pubhtml-summary"),w=document.getElementById("pubhtml-code-input"),L=document.getElementById("pubhtml-entry-select"),j=document.getElementById("pubhtml-new-cat-input"),K=document.getElementById("pubhtml-edit-cat-input"),_=document.getElementById("pubhtml-quick-cat-input");if(i&&(e.title=i.value),r){const T=I(r.value);T&&(e.category=T)}h&&["crimson","cobalt","emerald"].includes(h.value)&&(e.tone=h.value),b&&(e.tagsText=b.value),S&&(e.summary=S.value),w&&(e.codeInput=w.value),L&&e.pendingBundle&&!e.pendingBundle.error&&(e.pendingBundle.entryFile=L.value),j&&(e.newCatInput=j.value),K&&(e.editingCatLabel=K.value),_&&(e.quickCatLabel=_.value)},a=async i=>{const r=await t.apiFetch("/api/public-html/categories/save",{method:"POST",body:i});if(!r||!r.ok)throw new Error(r?.error||"Không thể lưu phân loại.");if(Ee(t,r),r.category&&r.category.id&&(!Array.isArray(t.appState.data.publicHtmlCategories)||!t.appState.data.publicHtmlCategories.some(h=>h.id===r.category.id))){const h=z(t).filter(b=>b.id!==r.category.id);t.appState.data.publicHtmlCategories=[...h,r.category]}return r},s=async i=>{if(!i)return;n();const r=typeof t.getFileExtLower=="function"?t.getFileExtLower(i.name):(i.name.match(/\.[^.]+$/)?.[0]||"").toLowerCase();if($e.has(r)){e.activeSection="docs",t.render(),setTimeout(()=>ge(t,i),0);return}if(![".html",".htm",".zip"].includes(r)){const h="Hỗ trợ .html/.htm/.zip (cho Tự học) hoặc .pdf/.doc/.docx/ảnh (cho Tài liệu).";e.pendingBundle={error:h,fileName:i.name},e.pendingFileName=i.name,e.pendingFileSize="",t.showToast(h,"error"),t.render();return}e.statusText="Đang kiểm tra gói HTML...",t.render();try{const h=await t.prepareHtmlAppBundle(i);e.pendingBundle=h,e.pendingFileName=i.name,e.pendingFileSize=x(t,h.totalBytes||i.size),e.uploadMode="file",e.step=2,e.statusText="",String(e.title||"").trim()||(e.title=Ie(t,i.name)),t.render()}catch(h){const b=h?.message||"Không thể đọc file HTML/ZIP.";e.pendingBundle={error:b,fileName:i.name},e.pendingFileName=i.name,e.pendingFileSize="",e.statusText="",t.showToast(b,"error"),t.render()}},c=document.getElementById("pubhtml-choose-code");c&&(c.onclick=()=>{n(),e.uploadMode="code",e.step="code",e.pendingBundle=null,e.statusText="",t.render(),setTimeout(()=>document.getElementById("pubhtml-code-input")?.focus(),0)});const o=document.getElementById("pubhtml-back-step1");o&&(o.onclick=()=>{n(),e.editingId?(e.uploadMode="file",e.step=2):e.step=1,t.render()});const g=document.getElementById("pubhtml-code-continue");g&&(g.onclick=()=>{if(n(),!String(e.codeInput||"").trim()){if(e.editingId&&e.existingFile){e.uploadMode="file",e.step=2,t.render();return}t.showToast("Vui lòng dán mã HTML trước khi tiếp tục.","warning"),document.getElementById("pubhtml-code-input")?.focus();return}e.uploadMode="code",e.step=2,t.render(),setTimeout(()=>document.getElementById("pubhtml-title")?.focus(),0)});const v=document.getElementById("pubhtml-edit-code");v&&(v.onclick=()=>{n(),e.uploadMode="code",e.step="code",t.render(),setTimeout(()=>document.getElementById("pubhtml-code-input")?.focus(),0)});const f=document.getElementById("pubhtml-reset-step1");f&&(f.onclick=()=>{ae(e,t),t.render()});const d=document.getElementById("pubhtml-file-input");d&&(d.onchange=()=>{const i=d.files?.[0]||null;i&&s(i)});const k=document.getElementById("pubhtml-dropzone");k&&(k.addEventListener("dragenter",i=>{i.preventDefault(),k.classList.add("is-dragover")}),k.addEventListener("dragover",i=>{i.preventDefault(),k.classList.add("is-dragover")}),k.addEventListener("dragleave",i=>{k.contains(i.relatedTarget)||k.classList.remove("is-dragover")}),k.addEventListener("drop",i=>{i.preventDefault(),k.classList.remove("is-dragover");const r=i.dataTransfer?.files?.[0]||null;r&&s(r)}));const $=document.getElementById("pubhtml-title");$&&($.oninput=()=>e.title=$.value);const B=document.getElementById("pubhtml-category");B&&(B.onchange=()=>{const i=e.category,r=I(B.value);r&&(e.category=r)});const M=document.getElementById("pubhtml-quick-add-cat");M&&(M.onclick=()=>{n(),e.quickCatOpen=!e.quickCatOpen,e.quickCatOpen&&(e.quickCatLabel=""),t.render(),e.quickCatOpen&&setTimeout(()=>document.getElementById("pubhtml-quick-cat-input")?.focus(),0)});const E=document.getElementById("pubhtml-quick-cat-input");E&&(E.oninput=()=>{e.quickCatLabel=E.value},E.onkeydown=i=>{i.key==="Enter"?(i.preventDefault(),document.getElementById("pubhtml-quick-cat-save")?.click()):i.key==="Escape"&&(i.preventDefault(),document.getElementById("pubhtml-quick-cat-cancel")?.click())});const A=document.getElementById("pubhtml-quick-cat-save");A&&(A.onclick=async()=>{if(e.quickCatSaving)return;n();const i=String(e.quickCatLabel||"").trim();if(!i){t.showToast("Vui lòng nhập tên phân loại mới.","warning"),document.getElementById("pubhtml-quick-cat-input")?.focus();return}if(i.length>60){t.showToast("Tên phân loại tối đa 60 ký tự.","warning"),document.getElementById("pubhtml-quick-cat-input")?.focus();return}e.quickCatSaving=!0,t.render();try{const r=await a({label:i}),h=I(r.category?.id);h&&(e.category=h),e.quickCatOpen=!1,e.quickCatLabel="",e.quickCatSaving=!1,t.showToast(`Đã tạo phân loại "${r.category?.label||i}".`,"success"),t.render()}catch(r){e.quickCatSaving=!1,t.showToast(r?.message||"Không thể tạo phân loại mới.","error"),t.render()}});const H=document.getElementById("pubhtml-quick-cat-cancel");H&&(H.onclick=()=>{n(),e.quickCatOpen=!1,e.quickCatLabel="",t.render()});const m=document.getElementById("pubhtml-tone");m&&(m.onchange=()=>{["crimson","cobalt","emerald"].includes(m.value)&&(e.tone=m.value)});const u=document.getElementById("pubhtml-tags");u&&(u.oninput=()=>e.tagsText=u.value);const y=document.getElementById("pubhtml-summary");y&&(y.oninput=()=>e.summary=y.value);const p=document.getElementById("pubhtml-code-input");p&&(p.oninput=()=>e.codeInput=p.value);const R=document.getElementById("pubhtml-entry-select");R&&(R.onchange=()=>{e.pendingBundle&&!e.pendingBundle.error&&(e.pendingBundle.entryFile=R.value)}),document.querySelectorAll("[data-pubhtml-cover]").forEach(i=>{i.onclick=()=>{const r=N(i.getAttribute("data-pubhtml-cover")||"");r&&(n(),e.cover=r,t.render())}});const V=document.getElementById("pubhtml-cover-upload-btn"),U=document.getElementById("pubhtml-cover-file-input");V&&U&&(V.onclick=()=>{e.uploadingCover||e.saving||(U.value="",U.click())},U.onchange=async()=>{const i=U.files&&U.files[0];if(!i)return;const r=String(i.type||"").toLowerCase(),h=String(i.name||"").toLowerCase();if(!/^image\/(png|jpeg|webp|gif)$/.test(r)&&!/\.(png|jpe?g|webp|gif)$/.test(h)){t.showToast("Vui lòng chọn file ảnh PNG, JPG, WebP hoặc GIF.","warning");return}if(i.size>10*1024*1024){t.showToast("Ảnh bìa tối đa 10 MB.","warning");return}n(),e.uploadingCover=!0,t.render();try{const{dataUrl:b,filename:S}=await qe(i),w=await t.apiFetch("/api/upload",{method:"POST",body:{filename:S,dataUrl:b}}),L=N(w?.url);if(!w||!w.ok||!L)throw new Error(w?.error||"Không thể tải ảnh bìa lên.");e.customCoverUrl=J(L)?L:"",e.cover=L,e.uploadingCover=!1,t.showToast("Đã tải ảnh bìa riêng thành công!","success"),t.render()}catch(b){e.uploadingCover=!1,t.showToast(b?.message||"Không thể tải ảnh bìa lên.","error"),t.render()}});const ie=document.getElementById("pubhtml-cancel-edit");ie&&(ie.onclick=()=>{ae(e,t),t.render()});const W=document.getElementById("pubhtml-submit-btn");W&&(W.onclick=async()=>{if(e.saving)return;n();const i=String(e.title||"").trim();if(!i){t.showToast("Vui lòng nhập tiêu đề hiển thị trên Trang chủ.","warning"),document.getElementById("pubhtml-title")?.focus();return}if(i.length>160){t.showToast("Tiêu đề tối đa 160 ký tự.","warning"),document.getElementById("pubhtml-title")?.focus();return}const r=S=>{e.statusText=S;const w=document.getElementById("pubhtml-status-text");w?w.textContent=S:t.render()};e.saving=!0,W.disabled=!0;const h=W.querySelector("span");h&&(h.textContent="Đang lưu...");let b="";try{let S="",w="",L="",j="";const K=(F,Q,Z,Qe)=>{r(`Đang tải gói HTML (${Z}/${Qe} tệp · đợt ${F}/${Q})...`)};if(e.uploadMode==="file"&&e.pendingBundle&&!e.pendingBundle.error){r("Đang tải file HTML lên máy chủ...");const F=await t.uploadHtmlAppBundle(e.pendingBundle,K);S=F.url,w=F.appKey,b=F.appKey,L=e.pendingFileName||e.pendingBundle.fileName||`${Se(i)}.html`,j=e.pendingFileSize||x(t,F.totalBytes||e.pendingBundle.totalBytes)}else if(e.uploadMode==="code"&&String(e.codeInput||"").trim()){r("Đang đóng gói và tải mã HTML lên máy chủ...");const F=`${Se(i)}.html`,Q=new File([e.codeInput],F,{type:"text/html"}),Z=await t.prepareAndUploadHtmlFile(Q,K);S=Z.url,w=Z.appKey,b=Z.appKey,L=F,j=Z.fileSize||x(t,Q.size)}else if(e.editingId&&e.existingFile)S=e.existingFile,w=e.existingAppKey||Te(e.existingFile),L=e.pendingFileName||String(e.existingFile).split("/").pop()||"index.html",j=e.pendingFileSize||"";else{const F=e.uploadMode==="code"?"Vui lòng dán mã HTML trước khi đăng.":e.pendingBundle?.error||"Vui lòng chọn file .html, .htm hoặc .zip trước khi đăng.";t.showToast(F,"warning"),e.saving=!1,e.statusText="",t.render();return}if(!S||!S.startsWith("/html-apps/")&&!S.startsWith("/html-docs/"))throw new Error("Đường dẫn file HTML sau khi tải lên không hợp lệ.");r("Đang lưu vào Thư viện Trang chủ...");const _=I(e.category)||Y(z(t)),T={title:i,category:_,categoryLabel:Ce(t,_),tone:["crimson","cobalt","emerald"].includes(e.tone)?e.tone:"crimson",cover:N(e.cover)||te,summary:String(e.summary||"").trim().slice(0,320),tags:ze(e.tagsText),file:S,appKey:w,fileName:L,fileSize:j};e.editingId&&(T.id=e.editingId);const P=await t.apiFetch("/api/public-html/save",{method:"POST",body:T});if(!P||!P.ok)throw b&&typeof t.deleteHtmlAppBundle=="function"&&t.deleteHtmlAppBundle({appKey:b}).catch(()=>{}),new Error(P?.error||"Không thể lưu mục HTML vào thư viện Trang chủ.");const Xe=!!e.editingId;if(t.appState.data||(t.appState.data={}),Array.isArray(P.categories)&&(t.appState.data.publicHtmlCategories=P.categories),Array.isArray(P.items))t.appState.data.publicHtmlItems=P.items;else if(P.item){const F=G(t).filter(Q=>String(Q?.id||"")!==String(P.item.id||""));t.appState.data.publicHtmlItems=[P.item,...F]}ae(e,t),t.showToast(Xe?"Đã cập nhật mục HTML trên Trang chủ!":"Đã đăng mục HTML lên Trang chủ!","success"),t.render()}catch(S){b&&typeof t.deleteHtmlAppBundle=="function"&&t.deleteHtmlAppBundle({appKey:b}).catch(()=>{}),e.saving=!1,e.statusText="",t.showToast(S?.message||"Có lỗi xảy ra khi lưu mục HTML.","error"),t.render()}});const X=document.getElementById("pubhtml-new-cat-input");X&&(X.oninput=()=>{e.newCatInput=X.value},X.onkeydown=i=>{i.key==="Enter"&&(i.preventDefault(),document.getElementById("pubhtml-add-cat-btn")?.click())});const C=document.getElementById("pubhtml-add-cat-btn");C&&(C.onclick=async()=>{if(e.catSaving)return;n();const i=String(e.newCatInput||"").trim();if(!i){t.showToast("Vui lòng nhập tên phân loại mới.","warning"),document.getElementById("pubhtml-new-cat-input")?.focus();return}if(i.length>60){t.showToast("Tên phân loại tối đa 60 ký tự.","warning"),document.getElementById("pubhtml-new-cat-input")?.focus();return}e.catSaving=!0,t.render();try{const r=await a({label:i});e.newCatInput="",e.catSaving=!1,t.showToast(`Đã thêm phân loại "${r.category?.label||i}".`,"success"),t.render()}catch(r){e.catSaving=!1,t.showToast(r?.message||"Không thể thêm phân loại mới.","error"),t.render()}}),document.querySelectorAll("[data-pubhtml-edit-cat]").forEach(i=>{i.onclick=()=>{if(e.catSaving)return;const r=I(i.getAttribute("data-pubhtml-edit-cat")),h=z(t).find(b=>b.id===r);h&&(n(),e.editingCatId=h.id,e.editingCatLabel=h.label,t.render(),setTimeout(()=>{const b=document.getElementById("pubhtml-edit-cat-input");b&&(b.focus(),typeof b.select=="function"&&b.select())},0))}});const q=document.getElementById("pubhtml-edit-cat-input");q&&(q.oninput=()=>{e.editingCatLabel=q.value},q.onkeydown=i=>{if(i.key==="Enter"){i.preventDefault();const r=q.getAttribute("data-pubhtml-edit-input")||e.editingCatId;document.querySelector(`[data-pubhtml-save-cat="${r}"]`)?.click()}else if(i.key==="Escape"){i.preventDefault();const r=q.getAttribute("data-pubhtml-edit-input")||e.editingCatId;document.querySelector(`[data-pubhtml-cancel-cat="${r}"]`)?.click()}}),document.querySelectorAll("[data-pubhtml-save-cat]").forEach(i=>{i.onclick=async()=>{if(e.catSaving)return;const r=I(i.getAttribute("data-pubhtml-save-cat"));if(!r)return;n();const h=String(e.editingCatLabel||"").trim();if(!h){t.showToast("Tên phân loại không được để trống.","warning"),document.getElementById("pubhtml-edit-cat-input")?.focus();return}if(h.length>60){t.showToast("Tên phân loại tối đa 60 ký tự.","warning"),document.getElementById("pubhtml-edit-cat-input")?.focus();return}e.catSaving=!0,t.render();try{const b=await a({id:r,label:h});e.editingCatId="",e.editingCatLabel="",e.catSaving=!1,t.showToast(`Đã đổi tên thành "${b.category?.label||h}".`,"success"),t.render()}catch(b){e.catSaving=!1,t.showToast(b?.message||"Không thể đổi tên phân loại.","error"),t.render()}}}),document.querySelectorAll("[data-pubhtml-cancel-cat]").forEach(i=>{i.onclick=()=>{n(),e.editingCatId="",e.editingCatLabel="",t.render()}}),document.querySelectorAll("[data-pubhtml-del-cat]").forEach(i=>{i.onclick=()=>{if(e.catSaving)return;const r=I(i.getAttribute("data-pubhtml-del-cat")),h=z(t);if(h.length<=1){t.showToast("Cần giữ lại ít nhất 1 mục phân loại.","warning");return}const b=h.find(T=>T.id===r);if(!b)return;const w=h.filter(T=>T.id!==r)[0],j=G(t).filter(T=>I(T?.category)===r).length,K=j>0&&w?`Bạn có chắc chắn muốn xóa phân loại "${b.label}"? ${j} mục hiện tại sẽ tự động chuyển sang "${w.label}".`:`Bạn có chắc chắn muốn xóa phân loại "${b.label}" không?`,_=async()=>{n(),e.catSaving=!0,t.render();try{const T=await t.apiFetch("/api/public-html/categories/delete",{method:"POST",body:{id:r}});if(!T||!T.ok)throw new Error(T?.error||"Không thể xóa phân loại này.");Ee(t,T);const P=z(t);e.category===r&&(e.category=Y(P)),e.filterCat===r&&(e.filterCat="all"),e.editingCatId===r&&(e.editingCatId="",e.editingCatLabel=""),e.catSaving=!1,t.showToast(`Đã xóa phân loại "${b.label}".`,"success"),t.render()}catch(T){e.catSaving=!1,t.showToast(T?.message||"Không thể xóa phân loại này.","error"),t.render()}};typeof t.openConfirmModal=="function"?t.openConfirmModal({title:"Xác nhận xóa phân loại",message:K,confirmLabel:"Xóa phân loại",cancelLabel:"Hủy",danger:!0,onConfirm:_}):typeof t.confirmAction=="function"?Promise.resolve(t.confirmAction(K)).then(T=>{T&&_()}):D.confirm(K)&&_()}});const be=document.getElementById("pubhtml-search");be&&(be.oninput=()=>{e.searchQuery=be.value;const i=document.getElementById("pubhtml-item-list");i&&(i.innerHTML=Be(t,G(t),e),Ae(t,i))});const Me=document.getElementById("pubhtml-toggle-cat-mgr");Me&&(Me.onclick=()=>{n(),e.catMgrExpanded=!e.catMgrExpanded,t.render()});const le=document.getElementById("pubhtml-cat-mgr-search");le&&(le.oninput=()=>{e.catMgrSearch=le.value;const i=O(le.value);document.querySelectorAll(".pubhtml-cat-chips .pubhtml-cat-chip").forEach(r=>{if(r.classList.contains("is-editing")){r.hidden=!1;return}const h=r.getAttribute("data-cat-chip-label")||r.textContent||"";r.hidden=!!(i&&!O(h).includes(i))})});const se=document.getElementById("pubhtml-filter-picker-toggle");se&&(se.onclick=i=>{i.stopPropagation(),e.filterPickerOpen=!e.filterPickerOpen;const r=se.closest(".pubhtml-cat-picker");if(r&&(r.classList.toggle("is-open",e.filterPickerOpen),se.setAttribute("aria-expanded",e.filterPickerOpen?"true":"false"),e.filterPickerOpen)){const h=document.getElementById("pubhtml-filter-picker-search");h&&setTimeout(()=>h.focus(),20)}});const oe=document.getElementById("pubhtml-filter-picker-search");oe&&(oe.oninput=()=>{e.filterPickerSearch=oe.value;const i=O(oe.value);let r=0;document.querySelectorAll(".pubhtml-cat-grid .pubhtml-cat-opt").forEach(b=>{const S=b.getAttribute("data-pubhtml-opt-label")||b.textContent||"",w=!i||O(S).includes(i);b.hidden=!w,w&&(r+=1)});const h=document.getElementById("pubhtml-filter-picker-empty");h&&(h.hidden=r>0)}),document.querySelectorAll("[data-pubhtml-filter]").forEach(i=>{i.onclick=()=>{const r=i.getAttribute("data-pubhtml-filter")||"";if(new Set(["all",...z(t).map(b=>b.id)]).has(r)){if(e.filterPickerOpen=!1,e.filterCat===r){const b=document.querySelector(".pubhtml-cat-picker");b&&b.classList.remove("is-open");return}n(),e.filterCat=r,t.render()}}});const He=i=>{const r=document.querySelector(".pubhtml-cat-picker.is-open");if(r&&(!i.target||!i.target.closest(".pubhtml-cat-picker"))){e.filterPickerOpen=!1,r.classList.remove("is-open");const h=document.getElementById("pubhtml-filter-picker-toggle");h&&h.setAttribute("aria-expanded","false")}};document.removeEventListener("click",D.__msMaiPubHtmlOutsidePicker),D.__msMaiPubHtmlOutsidePicker=He,document.addEventListener("click",He),Ae(t,document.getElementById("pubhtml-item-list")),document.querySelectorAll("[data-pubhtml-section]").forEach(i=>{i.onclick=()=>{const r=i.getAttribute("data-pubhtml-section");(r==="html"||r==="docs")&&(e.activeSection=r,t.render())}}),e.activeSection==="docs"&&We(t,e)}function Le(t){return String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").trim()}function he(t){t.editingId="",t.title="",t.category=t.categories[0]?.id||"tai-lieu-hoc-tap",t.summary="",t.fileUrl="",t.fileName="",t.fileSize="",t.fileType=""}async function Fe(t,e=!1){const a=ee(t).docs;if(a.loading&&!e)return;const s=++pe;a.loading=!0,a.error="",t.render();try{const c=await t.apiFetch("/api/public/docs",{method:"GET"});if(s!==pe)return;if(!c||!c.ok)throw new Error(c?.error||"Không thể tải danh sách tài liệu.");a.categories=Array.isArray(c.categories)&&c.categories.length?c.categories:ue.map(o=>({...o})),a.items=Array.isArray(c.items)?c.items:[],a.reactions=c.reactions&&typeof c.reactions=="object"?c.reactions:{},!a.categories.some(o=>o.id===a.category)&&a.categories[0]&&(a.category=a.categories[0].id),a.loadedOnce=!0,a.loading=!1,a.error=""}catch(c){if(s!==pe)return;a.loading=!1,a.loadedOnce=!0,a.error=c?.message||"Lỗi tải dữ liệu tài liệu."}t.render()}function Re(t){return new Promise((e,n)=>{const a=new FileReader;a.onerror=()=>n(new Error("Không thể đọc tệp đã chọn.")),a.onload=()=>e(String(a.result||"")),a.readAsDataURL(t)})}async function ge(t,e){const a=ee(t).docs;if(!e)return;const s=(e.name.match(/\.[^.]+$/)?.[0]||"").toLowerCase();if(!$e.has(s)){t.showToast("Chỉ hỗ trợ file PDF, Word (.doc, .docx), hình ảnh (PNG, JPG, WEBP, GIF) hoặc PPT/Excel.","error");return}if(e.size>15*1024*1024){t.showToast("Dung lượng tệp vượt quá giới hạn 15 MB.","error");return}a.uploadingFile=!0,t.render();try{const c=await Re(e),o=await t.apiFetch("/api/upload",{method:"POST",body:{filename:e.name,dataUrl:c}});if(!o||!o.ok||!o.url)throw new Error(o?.error||"Không thể tải tệp lên máy chủ.");a.fileUrl=String(o.url).trim(),a.fileName=e.name,a.fileSize=x(t,e.size),a.fileType=s===".pdf"?"PDF":s===".doc"||s===".docx"?"WORD":[".png",".jpg",".jpeg",".webp",".gif"].includes(s)?"IMAGE":"OTHER",String(a.title||"").trim()||(a.title=Ie(t,e.name)),t.showToast(`Đã tải "${e.name}" lên! Hãy bấm Đăng lên mục Tài liệu.`,"success")}catch(c){t.showToast(c?.message||"Lỗi khi tải tệp lên.","error")}finally{a.uploadingFile=!1,t.render()}}function Ve(t,e){const n=e.docs;!n.loadedOnce&&!n.loading&&setTimeout(()=>Fe(t,!1),0);const a=n.items.length,s=n.categories.length;let c=0;for(const d of n.items){const k=n.reactions[d.id];k&&Number(k.total)>0&&(c+=Number(k.total))}const o=Le(n.searchQuery),g=n.items.filter(d=>n.filterCat!=="all"&&d.category!==n.filterCat?!1:o?Le([d.title,d.fileName,d.categoryLabel,d.summary,d.fileType].join(" ")).includes(o):!0),v=!!n.editingId,f=n.fileType==="PDF"?"PDF":n.fileType==="WORD"?"WORD":n.fileType==="IMAGE"?"ẢNH":"FILE";return`
      <div class="pubdocs-wrap space-y-4">
        <section class="mob-kpi-strip mob-kpi-3 pubhtml-kpi-strip grid grid-cols-3 gap-3" aria-label="Thống kê Tài liệu">
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted truncate">Tổng file tài liệu</div>
            <div class="text-lg sm:text-2xl font-black text-ink-navy font-display tabular-nums mt-1">${a}</div>
          </div>
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted truncate">Phân loại tài liệu</div>
            <div class="text-lg sm:text-2xl font-black text-brand-red font-display tabular-nums mt-1">${s}</div>
          </div>
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted truncate">Lượt thả cảm xúc</div>
            <div class="text-lg sm:text-2xl font-black text-emerald-700 font-display tabular-nums mt-1">${c}</div>
          </div>
        </section>

        <div id="pubdocs-editor-card" class="surface-panel p-5 sm:p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="text-base sm:text-lg font-extrabold text-ink-navy">
                ${v?"Chỉnh sửa Tài liệu công khai":"Đăng file PDF, Word, Hình ảnh lên mục Tài liệu"}
              </h2>
              <p class="text-xs text-ink-muted mt-0.5">Mọi tệp cô đăng tại đây sẽ hiển thị ngay trên trang Tài liệu công khai để học sinh xem hoặc tải về.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <a href="/tu-hoc" target="_blank" rel="noopener" class="mat-secondary-pill-btn">Xem trang Tài liệu ↗</a>
              <button type="button" id="btn-pubdocs-refresh" class="mat-secondary-pill-btn cursor-pointer" ${n.loading?"disabled":""}>
                ${n.loading?"Đang tải...":"Làm mới"}
              </button>
              ${v?'<button type="button" id="btn-pubdocs-cancel-edit" class="mat-secondary-pill-btn cursor-pointer">Hủy sửa</button>':""}
            </div>
          </div>

          <input id="pubdocs-file-input" type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.png,.jpg,.jpeg,.webp,.gif" class="sr-only" />
          <label for="pubdocs-file-input" id="pubdocs-dropzone" class="coladmin-dropzone block cursor-pointer">
            ${n.uploadingFile?'<div class="coladmin-drop-empty"><strong class="text-sm text-ink-navy">Đang tải file lên máy chủ...</strong></div>':n.fileUrl?`
                  <div class="flex flex-wrap items-center justify-between gap-3">
                    <div class="flex items-center gap-3 min-w-0">
                      ${n.fileType==="IMAGE"?`<img src="${l(t,n.fileUrl)}" alt="" class="w-16 h-12 rounded-lg object-cover border border-slate-200 shrink-0" />`:`<span class="pubdocs-badge pubdocs-badge--${n.fileType.toLowerCase()}">${l(t,f)}</span>`}
                      <div class="min-w-0">
                        <div class="text-sm font-extrabold text-ink-navy truncate">${l(t,n.fileName||"Tệp đã tải")}</div>
                        <div class="text-xs text-ink-muted">${n.fileSize?`${l(t,n.fileSize)} · `:""}Đã sẵn sàng ✓ · Bấm vào khung để đổi file khác</div>
                      </div>
                    </div>
                    <a href="${l(t,n.fileUrl)}" target="_blank" rel="noopener" class="mat-secondary-pill-btn" onclick="event.stopPropagation()">Mở thử ↗</a>
                  </div>
                `:`
                  <div class="coladmin-drop-empty">
                    <span class="text-2xl" aria-hidden="true">📄</span>
                    <div class="text-xs sm:text-sm font-bold text-ink-navy">Chọn hoặc kéo thả file PDF, Word (.doc/.docx), Hình ảnh (.jpg, .png, .webp)</div>
                    <div class="text-xs text-ink-muted">Dung lượng tối đa 15 MB mỗi tệp.</div>
                  </div>
                `}
          </label>

          <div class="coladmin-form-grid">
            <label class="space-y-1">
              <span class="text-xs font-bold text-ink-navy block">Tên tài liệu hiển thị *</span>
              <input id="pubdocs-title-input" type="text" value="${l(t,n.title)}" maxlength="160" placeholder="VD: Đề cương ôn tập Học kỳ 1 (PDF)" class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm" />
            </label>

            <label class="space-y-1">
              <span class="text-xs font-bold text-ink-navy block">Phân loại</span>
              <select id="pubdocs-cat-select" class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm">
                ${n.categories.map(d=>`<option value="${l(t,d.id)}" ${n.category===d.id?"selected":""}>${l(t,d.label)}</option>`).join("")}
              </select>
            </label>
          </div>

          <label class="space-y-1 block">
            <span class="text-xs font-bold text-ink-navy block">Mô tả ngắn (không bắt buộc)</span>
            <input id="pubdocs-summary-input" type="text" value="${l(t,n.summary)}" maxlength="320" placeholder="Ghi chú ngắn cho học sinh (VD: File PDF gồm 20 trang kèm đáp án)..." class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm" />
          </label>

          <div class="flex justify-end">
            <button type="button" id="btn-pubdocs-save" class="btn-cobalt px-6 py-2.5 min-h-[44px] rounded-full text-xs sm:text-sm font-bold cursor-pointer" ${n.saving||n.uploadingFile?"disabled":""}>
              ${n.saving?"Đang lưu...":v?"Lưu thay đổi":"Đăng lên mục Tài liệu"}
            </button>
          </div>
        </div>

        <div class="surface-panel p-5 sm:p-6 space-y-3">
          <h3 class="text-sm sm:text-base font-extrabold text-ink-navy">Quản lý phân loại Tài liệu (${s})</h3>
          <div class="flex flex-col sm:flex-row gap-2">
            <input id="pubdocs-new-cat-input" type="text" value="${l(t,n.newCatLabel)}" maxlength="60" placeholder="Tên phân loại mới (VD: Sơ đồ tư duy)..." class="flex-1 px-3.5 py-2 min-h-[42px] rounded-xl border border-slate-200 bg-white text-sm" />
            <button type="button" id="btn-pubdocs-add-cat" class="btn-cobalt px-5 py-2 min-h-[42px] rounded-full text-xs font-bold shrink-0 cursor-pointer" ${n.savingCat?"disabled":""}>+ Thêm phân loại</button>
          </div>
          <div class="flex flex-wrap gap-2 pt-1">
            ${n.categories.map(d=>n.renamingCatId===d.id?`
                    <div class="coladmin-cat-chip is-editing">
                      <input id="pubdocs-rename-cat-input" type="text" value="${l(t,n.renamingCatLabel)}" maxlength="60" class="px-2 py-1 text-xs rounded-lg border border-slate-300 bg-white" />
                      <button type="button" id="btn-pubdocs-save-rename-cat" class="text-xs font-bold text-cobalt cursor-pointer">Lưu</button>
                      <button type="button" id="btn-pubdocs-cancel-rename-cat" class="text-xs font-semibold text-ink-muted cursor-pointer">Hủy</button>
                    </div>
                  `:`
                  <div class="coladmin-cat-chip">
                    <span class="font-bold text-ink-navy">${l(t,d.label)}</span>
                    <span class="coladmin-cat-count">${Number(d.count||0)}</span>
                    <button type="button" data-pubdocs-rename-cat="${l(t,d.id)}" class="coladmin-cat-act cursor-pointer">Sửa</button>
                    ${n.categories.length>1?`<button type="button" data-pubdocs-delete-cat="${l(t,d.id)}" class="coladmin-cat-act is-danger cursor-pointer">Xóa</button>`:""}
                  </div>
                `).join("")}
          </div>
        </div>

        <div class="surface-panel p-5 sm:p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <h3 class="text-sm sm:text-base font-extrabold text-ink-navy">Đang hiển thị trên mục Tài liệu (${a})</h3>
            <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <select id="pubdocs-filter-cat" class="px-3 py-2 min-h-[40px] rounded-xl border border-slate-200 bg-white text-xs sm:text-sm">
                <option value="all" ${n.filterCat==="all"?"selected":""}>Tất cả (${a})</option>
                ${n.categories.map(d=>`<option value="${l(t,d.id)}" ${n.filterCat===d.id?"selected":""}>${l(t,d.label)} (${Number(d.count||0)})</option>`).join("")}
              </select>
              <input id="pubdocs-search" type="search" value="${l(t,n.searchQuery)}" placeholder="Tìm tên tài liệu, file..." class="flex-1 sm:w-52 px-3 py-2 min-h-[40px] rounded-xl border border-slate-200 bg-white text-xs sm:text-sm" />
            </div>
          </div>

          ${n.error?`<div class="p-3.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-800 text-xs font-semibold">${l(t,n.error)}</div>`:""}

          ${g.length===0?`
                <div class="p-6 text-center rounded-2xl border border-dashed border-slate-200 text-xs sm:text-sm text-ink-muted">
                  ${a===0?"Chưa có file PDF, Word hoặc hình ảnh nào được đăng. Cô chọn tệp phía trên để đăng lên mục Tài liệu nhé!":"Không tìm thấy tài liệu khớp với bộ lọc."}
                </div>
              `:`
                <div class="space-y-3">
                  ${g.map(d=>{const k=String(d.fileType||"other").toLowerCase();return`
                        <div class="coladmin-item-row">
                          ${d.fileType==="IMAGE"?`<img src="${l(t,d.fileUrl)}" alt="" class="coladmin-item-thumb" />`:`<div class="pubdocs-item-type-box is-${k}">${l(t,d.fileType||"FILE")}</div>`}
                          <div class="coladmin-item-main">
                            <div class="flex flex-wrap items-center gap-2">
                              <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-sky-100 text-sky-900">${l(t,d.categoryLabel||"Tài liệu")}</span>
                              <span class="text-[11px] font-semibold text-ink-muted">${l(t,d.fileName||"")}${d.fileSize?` · ${l(t,d.fileSize)}`:""}</span>
                            </div>
                            <div class="text-sm sm:text-base font-extrabold text-ink-navy mt-1">${l(t,d.title)}</div>
                            ${d.summary?`<p class="text-xs text-ink-muted mt-0.5">${l(t,d.summary)}</p>`:""}
                          </div>
                          <div class="coladmin-item-actions">
                            <a href="${l(t,d.fileUrl)}" target="_blank" rel="noopener" class="mat-secondary-pill-btn">Xem ↗</a>
                            <button type="button" data-pubdocs-edit="${l(t,d.id)}" class="mat-secondary-pill-btn cursor-pointer">Sửa</button>
                            <button type="button" data-pubdocs-delete="${l(t,d.id)}" class="mat-secondary-pill-btn is-danger cursor-pointer">Xóa</button>
                          </div>
                        </div>
                      `}).join("")}
                </div>
              `}
        </div>
      </div>
    `}function We(t,e){const n=e.docs,a=document.getElementById("btn-pubdocs-refresh");a&&(a.onclick=()=>Fe(t,!0));const s=document.getElementById("btn-pubdocs-cancel-edit");s&&(s.onclick=()=>{he(n),t.render()});const c=document.getElementById("pubdocs-file-input");c&&(c.onchange=()=>{const m=c.files?.[0];m&&ge(t,m),c.value=""});const o=document.getElementById("pubdocs-dropzone");o&&(o.ondragover=m=>{m.preventDefault(),o.classList.add("is-dragover")},o.ondragleave=()=>o.classList.remove("is-dragover"),o.ondrop=m=>{m.preventDefault(),o.classList.remove("is-dragover");const u=m.dataTransfer?.files?.[0];u&&ge(t,u)});const g=(m,u)=>{const y=document.getElementById(m);y&&(y.oninput=p=>{n[u]=p.target.value})};g("pubdocs-title-input","title"),g("pubdocs-summary-input","summary"),g("pubdocs-new-cat-input","newCatLabel");const v=document.getElementById("pubdocs-cat-select");v&&(v.onchange=m=>{n.category=m.target.value});const f=document.getElementById("btn-pubdocs-save");f&&(f.onclick=async()=>{const m=String(n.title||"").trim();if(!m){t.showToast("Vui lòng nhập tên tài liệu hiển thị.","warning"),document.getElementById("pubdocs-title-input")?.focus();return}if(!n.fileUrl){t.showToast("Vui lòng tải file PDF, Word hoặc hình ảnh trước khi đăng.","warning");return}n.saving=!0,t.render();try{const u=n.categories.find(R=>R.id===n.category)||n.categories[0],y=await t.apiFetch("/api/public-docs/save",{method:"POST",body:{id:n.editingId||"",title:m,category:u?.id||"tai-lieu-hoc-tap",categoryLabel:u?.label||"Tài liệu học tập",summary:n.summary,fileUrl:n.fileUrl,fileName:n.fileName,fileSize:n.fileSize}});if(!y||!y.ok)throw new Error(y?.error||"Không thể lưu tài liệu.");Array.isArray(y.categories)&&(n.categories=y.categories),Array.isArray(y.items)&&(n.items=y.items);const p=!!n.editingId;he(n),t.showToast(p?"Đã cập nhật tài liệu!":"Đã đăng lên mục Tài liệu!","success")}catch(u){t.showToast(u?.message||"Lỗi khi lưu tài liệu.","error")}finally{n.saving=!1,t.render()}});const d=document.getElementById("btn-pubdocs-add-cat"),k=document.getElementById("pubdocs-new-cat-input"),$=async()=>{const m=String(n.newCatLabel||"").trim();if(!m){t.showToast("Vui lòng nhập tên phân loại mới.","warning"),k?.focus();return}n.savingCat=!0,t.render();try{const u=await t.apiFetch("/api/public-docs/categories/save",{method:"POST",body:{label:m}});if(!u||!u.ok)throw new Error(u?.error||"Không thể thêm phân loại.");Array.isArray(u.categories)&&(n.categories=u.categories),Array.isArray(u.items)&&(n.items=u.items),u.category?.id&&(n.category=u.category.id),n.newCatLabel="",t.showToast(`Đã thêm phân loại "${m}"!`,"success")}catch(u){t.showToast(u?.message||"Không thể thêm phân loại.","error")}finally{n.savingCat=!1,t.render()}};d&&(d.onclick=$),k&&(k.onkeydown=m=>{m.key==="Enter"&&(m.preventDefault(),$())}),document.querySelectorAll("[data-pubdocs-rename-cat]").forEach(m=>{m.onclick=()=>{const u=m.getAttribute("data-pubdocs-rename-cat")||"",y=n.categories.find(p=>p.id===u);y&&(n.renamingCatId=y.id,n.renamingCatLabel=y.label,t.render(),setTimeout(()=>document.getElementById("pubdocs-rename-cat-input")?.focus(),0))}});const B=document.getElementById("pubdocs-rename-cat-input");B&&(B.oninput=m=>{n.renamingCatLabel=m.target.value});const M=document.getElementById("btn-pubdocs-cancel-rename-cat");M&&(M.onclick=()=>{n.renamingCatId="",n.renamingCatLabel="",t.render()});const E=document.getElementById("btn-pubdocs-save-rename-cat");E&&(E.onclick=async()=>{const m=String(n.renamingCatLabel||"").trim();if(!(!m||!n.renamingCatId)){n.savingCat=!0,t.render();try{const u=await t.apiFetch("/api/public-docs/categories/save",{method:"POST",body:{id:n.renamingCatId,label:m}});if(!u||!u.ok)throw new Error(u?.error||"Không thể đổi tên phân loại.");Array.isArray(u.categories)&&(n.categories=u.categories),Array.isArray(u.items)&&(n.items=u.items),n.renamingCatId="",n.renamingCatLabel="",t.showToast("Đã cập nhật tên phân loại.","success")}catch(u){t.showToast(u?.message||"Không thể đổi tên phân loại.","error")}finally{n.savingCat=!1,t.render()}}}),document.querySelectorAll("[data-pubdocs-delete-cat]").forEach(m=>{m.onclick=async()=>{const u=m.getAttribute("data-pubdocs-delete-cat")||"",y=n.categories.find(p=>p.id===u);if(y&&D.confirm(`Xóa phân loại "${y.label}"? Các tài liệu thuộc phân loại này sẽ chuyển sang phân loại khác.`))try{const p=await t.apiFetch("/api/public-docs/categories/delete",{method:"POST",body:{id:u}});if(!p||!p.ok)throw new Error(p?.error||"Không thể xóa phân loại.");Array.isArray(p.categories)&&(n.categories=p.categories),Array.isArray(p.items)&&(n.items=p.items),n.filterCat===u&&(n.filterCat="all"),n.category===u&&n.categories[0]&&(n.category=n.categories[0].id),t.showToast("Đã xóa phân loại.","info"),t.render()}catch(p){t.showToast(p?.message||"Không thể xóa phân loại.","error")}}});const A=document.getElementById("pubdocs-filter-cat");A&&(A.onchange=m=>{n.filterCat=m.target.value||"all",t.render()});const H=document.getElementById("pubdocs-search");H&&(H.oninput=m=>{n.searchQuery=m.target.value,t.render(),setTimeout(()=>{const u=document.getElementById("pubdocs-search");if(u){u.focus();const y=u.value.length;try{u.setSelectionRange(y,y)}catch{}}},0)}),document.querySelectorAll("[data-pubdocs-edit]").forEach(m=>{m.onclick=()=>{const u=m.getAttribute("data-pubdocs-edit"),y=n.items.find(p=>p.id===u);y&&(n.editingId=y.id,n.title=y.title||"",n.category=y.category||n.categories[0]?.id||"tai-lieu-hoc-tap",n.summary=y.summary||"",n.fileUrl=y.fileUrl||"",n.fileName=y.fileName||"",n.fileSize=y.fileSize||"",n.fileType=y.fileType||"",t.render(),setTimeout(()=>{document.getElementById("pubdocs-editor-card")?.scrollIntoView({behavior:"smooth",block:"start"})},20))}}),document.querySelectorAll("[data-pubdocs-delete]").forEach(m=>{m.onclick=async()=>{const u=m.getAttribute("data-pubdocs-delete"),y=n.items.find(p=>p.id===u);if(y&&D.confirm(`Xóa tài liệu "${y.title}"?`))try{const p=await t.apiFetch("/api/public-docs/delete",{method:"POST",body:{id:u}});if(!p||!p.ok)throw new Error(p?.error||"Không thể xóa tài liệu.");Array.isArray(p.categories)&&(n.categories=p.categories),Array.isArray(p.items)&&(n.items=p.items),n.editingId===u&&he(n),t.showToast("Đã xóa tài liệu.","info"),t.render()}catch(p){t.showToast(p?.message||"Lỗi khi xóa tài liệu.","error")}}})}D.MS_MAI_PUBLIC_HTML_STUDIO={createInitialState:me,render:xe,bindEvents:Ge,normalizeCoverUrl:N}})(window);
