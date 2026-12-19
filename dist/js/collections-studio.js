(function(b){"use strict";const C=[{id:"dong-ho-co",label:"\u0110\u1ED3ng h\u1ED3 c\u1ED5",count:0}],f={clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" width="32" height="32" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="4"/><circle cx="12" cy="9.5" r="3.2"/><path d="M12 8v1.6l1.1.8"/><path d="M12 12.7v4.3"/><circle cx="12" cy="17.8" r="1.2"/></svg>',search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',edit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" width="15" height="15" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>',trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" width="15" height="15" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>',upload:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18" aria-hidden="true"><path d="M12 15V4"/><path d="m7 9 5-5 5 5"/><path d="M5 17v2a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2"/></svg>',close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" width="18" height="18" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15" aria-hidden="true"><path d="M12 5v14"/><path d="M5 12h14"/></svg>'};let E=0;function B(){return{loading:!1,loadedOnce:!1,error:"",saving:!1,uploadingPhotos:!1,uploadProgressText:"",categories:C.map(e=>({...e})),items:[],reactions:{},drawerOpen:!1,editingId:"",titleDraft:"",categoryDraft:"dong-ho-co",originDraft:"",eraDraft:"",materialDraft:"",summaryDraft:"",storyDraft:"",imagesDraft:[],featuredDraft:!1,newCategoryLabel:"",renamingCategoryId:"",renamingCategoryLabel:"",savingCategory:!1,filterCategory:"all",searchQuery:""}}function $(e){(!e.appState.collectionsStudio||typeof e.appState.collectionsStudio!="object")&&(e.appState.collectionsStudio=B());const t=e.appState.collectionsStudio;return(!Array.isArray(t.categories)||t.categories.length===0)&&(t.categories=C.map(i=>({...i}))),Array.isArray(t.items)||(t.items=[]),Array.isArray(t.imagesDraft)||(t.imagesDraft=[]),(!t.reactions||typeof t.reactions!="object")&&(t.reactions={}),t.drawerOpen=!!t.drawerOpen,!t.categoryDraft&&t.categories.length>0&&(t.categoryDraft=t.categories[0].id),t}function c(e,t){return e&&typeof e.escapeHtml=="function"?e.escapeHtml(t):String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function T(e){return String(e||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").trim()}function I(e){e.editingId="",e.titleDraft="",e.categoryDraft=e.categories.some(t=>t.id==="dong-ho-co")?"dong-ho-co":e.categories[0]?.id||"dong-ho-co",e.originDraft="",e.eraDraft="",e.materialDraft="",e.summaryDraft="",e.storyDraft="",e.imagesDraft=[],e.featuredDraft=!1}function F(e){return new Promise((t,i)=>{const s=new FileReader;s.onerror=()=>i(new Error("Kh\xF4ng th\u1EC3 \u0111\u1ECDc file \u1EA3nh \u0111\xE3 ch\u1ECDn.")),s.onload=()=>{const n=String(s.result||""),a=new Image;a.onerror=()=>i(new Error("File \u1EA3nh kh\xF4ng h\u1EE3p l\u1EC7 ho\u1EB7c b\u1ECB h\u1ECFng.")),a.onload=()=>{try{const d=a.naturalWidth||1600,u=a.naturalHeight||1600,m=Math.min(1,1600/d,1600/u),p=Math.max(1,Math.round(d*m)),v=Math.max(1,Math.round(u*m)),y=document.createElement("canvas");y.width=p,y.height=v;const w=y.getContext("2d");if(!w){t({dataUrl:n,filename:e.name||"collection.jpg"});return}w.drawImage(a,0,0,p,v);const D=y.toDataURL("image/webp",.86);if(D.startsWith("data:image/webp")){t({dataUrl:D,filename:"collection-photo.webp"});return}const k=y.toDataURL("image/jpeg",.88);t({dataUrl:k,filename:"collection-photo.jpg"})}catch{t({dataUrl:n,filename:e.name||"collection.jpg"})}},a.src=n},s.readAsDataURL(e)})}async function K(e,t=!1){const i=$(e);if(i.loading&&!t)return;const s=++E;i.loading=!0,i.error="",e.render();try{const n=await e.apiFetch("/api/public/collections",{method:"GET"});if(s!==E)return;if(!n||!n.ok)throw new Error(n?.error||"Kh\xF4ng th\u1EC3 t\u1EA3i d\u1EEF li\u1EC7u b\u1ED9 s\u01B0u t\u1EADp.");i.categories=Array.isArray(n.categories)&&n.categories.length?n.categories:C.map(a=>({...a})),i.items=Array.isArray(n.items)?n.items:[],i.reactions=n.reactions&&typeof n.reactions=="object"?n.reactions:{},i.categories.some(a=>a.id===i.categoryDraft)||(i.categoryDraft=i.categories[0].id),i.loadedOnce=!0,i.loading=!1,i.error=""}catch(n){if(s!==E)return;i.loading=!1,i.loadedOnce=!0,i.error=n?.message||"L\u1ED7i t\u1EA3i d\u1EEF li\u1EC7u b\u1ED9 s\u01B0u t\u1EADp."}e.render()}function L(e,t){const i=t.items.length,s=T(t.searchQuery),n=t.items.filter(a=>t.filterCategory!=="all"&&a.category!==t.filterCategory?!1:s?T([a.title,a.categoryLabel,a.origin,a.era,a.material,a.summary,a.story].join(" ")).includes(s):!0);return i===0?`
        <div class="colstu-empty">
          <div class="colstu-empty-ic">${f.clock}</div>
          <strong>Ch\u01B0a c\xF3 hi\u1EC7n v\u1EADt n\xE0o</strong>
          <span>B\u1EA5m <b>+ \u0110\u0103ng hi\u1EC7n v\u1EADt</b> \u1EDF g\xF3c tr\xEAn ph\u1EA3i \u0111\u1EC3 th\xEAm m\xF3n \u0111\u1ED3 s\u01B0u t\u1EADp \u0111\u1EA7u ti\xEAn nh\xE9!</span>
        </div>
      `:n.length===0?`
        <div class="colstu-empty">
          <strong>Kh\xF4ng t\xECm th\u1EA5y hi\u1EC7n v\u1EADt ph\xF9 h\u1EE3p</strong>
          <span>Th\u1EED \u0111\u1ED5i t\u1EEB kh\xF3a t\xECm ki\u1EBFm ho\u1EB7c ch\u1ECDn l\u1EA1i ch\u1EE7 \u0111\u1EC1.</span>
        </div>
      `:n.map(a=>{const l=a.cover||Array.isArray(a.images)&&a.images[0]||"",d=Array.isArray(a.images)&&a.images.length>0?a.images.length:l?1:0,u=[a.origin,a.era].filter(Boolean).join(" \xB7 ")||a.categoryLabel||"B\u1ED9 s\u01B0u t\u1EADp";return`
          <article class="colstu-card">
            <div class="colstu-card-media">
              ${l?`<img src="${c(e,l)}" alt="${c(e,a.title)}" class="colstu-card-img" loading="lazy" />`:`<div class="colstu-card-ph">${f.clock}</div>`}
              ${a.featured?'<span class="colstu-badge-featured">\u2605 N\u1ED5i b\u1EADt</span>':""}
              ${d>0?`<span class="colstu-badge-count">${d} \u1EA3nh</span>`:""}
            </div>
            <div class="colstu-card-body">
              <h3 class="colstu-card-title" title="${c(e,a.title)}">${c(e,a.title)}</h3>
              <p class="colstu-card-meta" title="${c(e,u)}">${c(e,u)}</p>
              <div class="colstu-card-actions">
                <button type="button" data-col-edit-item="${c(e,a.id)}" class="colstu-btn-card-edit">S\u1EEDa</button>
                <button type="button" data-col-delete-item="${c(e,a.id)}" class="colstu-btn-card-del" aria-label="X\xF3a ${c(e,a.title)}" title="X\xF3a">${f.trash}</button>
              </div>
            </div>
          </article>
        `}).join("")}function U(e,t){const i=[];for(let s=0;s<6;s+=1){const n=t.imagesDraft[s];n?i.push(`
          <div class="colstu-slot is-filled${s===0?" is-cover":""}">
            <img src="${c(e,n)}" alt="" class="colstu-slot-img" />
            ${s===0?'<span class="colstu-slot-tag">\u1EA2nh b\xECa</span>':""}
            <div class="colstu-slot-actions">
              ${s>0?`<button type="button" data-col-set-cover="${s}" class="colstu-slot-btn" title="\u0110\u1EB7t l\xE0m \u1EA3nh b\xECa">B\xECa</button>`:""}
              <button type="button" data-col-remove-img="${s}" class="colstu-slot-btn is-del" title="X\xF3a \u1EA3nh">\u2715</button>
            </div>
          </div>
        `):s===t.imagesDraft.length?i.push(`
          <button type="button" class="colstu-slot is-empty is-next" data-col-pick-slot="1" ${t.uploadingPhotos?"disabled":""} aria-label="T\u1EA3i \u1EA3nh l\xEAn">
            <span class="colstu-slot-up">${f.upload}</span>
            <span class="colstu-slot-lbl">${s===0?"\u1EA2nh b\xECa":"Th\xEAm \u1EA3nh"}</span>
          </button>
        `):i.push(`
          <button type="button" class="colstu-slot is-empty" data-col-pick-slot="1" ${t.uploadingPhotos?"disabled":""} aria-label="T\u1EA3i th\xEAm \u1EA3nh">
            <span class="colstu-slot-plus">+</span>
          </button>
        `)}return i.join("")}function _(e,t){if(!t.drawerOpen)return"";const i=!!t.editingId,s=t.categories.find(u=>u.id===t.categoryDraft)||t.categories[0],n=t.imagesDraft[0]||"",a=String(t.titleDraft||"").trim()||"T\xEAn m\xF3n \u0111\u1ED3",l=[String(t.originDraft||"").trim()||"Xu\u1EA5t x\u1EE9",String(t.eraDraft||"").trim()||"Ni\xEAn \u0111\u1EA1i"].join(" \xB7 "),d=String(t.summaryDraft||"").trim()||"L\u1EDDi gi\u1EDBi thi\u1EC7u ng\u1EAFn s\u1EBD hi\u1EC7n \u1EDF \u0111\xE2y.";return`
      <div id="colstu-drawer-backdrop" class="colstu-backdrop">
        <div id="colstu-drawer" class="colstu-drawer" role="dialog" aria-modal="true" aria-labelledby="colstu-drawer-title">
          <header class="colstu-drawer-head">
            <div>
              <h2 id="colstu-drawer-title" class="colstu-drawer-title">${i?"Ch\u1EC9nh s\u1EEDa hi\u1EC7n v\u1EADt":"\u0110\u0103ng hi\u1EC7n v\u1EADt m\u1EDBi"}</h2>
              <p class="colstu-drawer-sub">\u1EA2nh \u0111\u1EA7u ti\xEAn l\xE0m \u1EA3nh b\xECa tr\u01B0ng b\xE0y</p>
            </div>
            <button type="button" id="btn-col-close-drawer" class="colstu-close-btn" aria-label="\u0110\xF3ng">${f.close}</button>
          </header>

          <div class="colstu-drawer-body">
            <section class="colstu-sec">
              <div class="colstu-sec-head">
                <h3 class="colstu-sec-title">1 \xB7 H\xECnh \u1EA3nh <span class="colstu-req">*</span></h3>
                <span class="colstu-sec-meta">${t.imagesDraft.length}/6 \xB7 PNG, JPG, WEBP</span>
              </div>
              <input id="col-photo-input" type="file" accept="image/png,image/jpeg,image/webp,image/gif" multiple class="sr-only" />
              <div id="col-photo-dropzone" class="colstu-photo-slots">
                ${U(e,t)}
              </div>
              <p class="colstu-sec-hint">${t.uploadingPhotos?c(e,t.uploadProgressText||"\u0110ang t\u1EA3i \u1EA3nh l\xEAn m\xE1y ch\u1EE7..."):"K\xE9o th\u1EA3 nhi\u1EC1u \u1EA3nh c\xF9ng l\xFAc \xB7 h\u1EC7 th\u1ED1ng t\u1EF1 n\xE9n g\u1ECDn cho nhanh"}</p>
            </section>

            <section class="colstu-sec">
              <h3 class="colstu-sec-title">2 \xB7 Th\xF4ng tin hi\u1EC7n v\u1EADt</h3>
              <label class="colstu-field">
                <span class="colstu-label">T\xEAn m\xF3n \u0111\u1ED3</span>
                <input id="col-title-input" type="text" value="${c(e,t.titleDraft)}" maxlength="160" placeholder="VD: \u0110\u1ED3ng h\u1ED3 qu\u1EA3 l\u1EAFc ODO 36/8" class="colstu-input" />
              </label>

              <div class="colstu-row-2">
                <label class="colstu-field">
                  <span class="colstu-label">Ch\u1EE7 \u0111\u1EC1</span>
                  <select id="col-cat-select" class="colstu-select">
                    ${t.categories.map(u=>`<option value="${c(e,u.id)}" ${t.categoryDraft===u.id?"selected":""}>${c(e,u.label)}</option>`).join("")}
                  </select>
                </label>

                <label class="colstu-field">
                  <span class="colstu-label">Ni\xEAn \u0111\u1EA1i</span>
                  <input id="col-era-input" type="text" value="${c(e,t.eraDraft)}" maxlength="80" placeholder="VD: Th\u1EADp ni\xEAn 1930" class="colstu-input" />
                </label>
              </div>

              <div class="colstu-row-2">
                <label class="colstu-field">
                  <span class="colstu-label">Xu\u1EA5t x\u1EE9</span>
                  <input id="col-origin-input" type="text" value="${c(e,t.originDraft)}" maxlength="120" placeholder="VD: Ph\xE1p (v\xF9ng Morez)" class="colstu-input" />
                </label>

                <label class="colstu-field">
                  <span class="colstu-label">Ch\u1EA5t li\u1EC7u / b\u1ED9 m\xE1y</span>
                  <input id="col-material-input" type="text" value="${c(e,t.materialDraft)}" maxlength="160" placeholder="VD: G\u1ED7 s\u1ED3i, m\xE1y 8 g\xF4ng" class="colstu-input" />
                </label>
              </div>
            </section>

            <section class="colstu-sec">
              <h3 class="colstu-sec-title">3 \xB7 L\u1EDDi gi\u1EDBi thi\u1EC7u</h3>
              <label class="colstu-field">
                <span class="colstu-label-row">
                  <span class="colstu-label">Gi\u1EDBi thi\u1EC7u ng\u1EAFn tr\xEAn th\u1EBB</span>
                  <span id="col-summary-count" class="colstu-sec-meta">${String(t.summaryDraft||"").length}/160</span>
                </span>
                <input id="col-summary-input" type="text" value="${c(e,t.summaryDraft)}" maxlength="160" placeholder="1\u20132 c\xE2u t\xF3m t\u1EAFt \u0111i\u1EC3m \u0111\u1EB7c bi\u1EC7t" class="colstu-input" />
              </label>

              <label class="colstu-field">
                <span class="colstu-label">C\xE2u chuy\u1EC7n &amp; ngu\u1ED3n g\u1ED1c</span>
                <textarea id="col-story-input" rows="4" maxlength="8000" placeholder="Ngu\u1ED3n g\u1ED1c l\u1ECBch s\u1EED, h\xE3ng ch\u1EBF t\xE1c, k\u1EF7 ni\u1EC7m khi s\u01B0u t\u1EA7m..." class="colstu-textarea">${c(e,t.storyDraft)}</textarea>
              </label>
            </section>

            <section class="colstu-sec">
              <h3 class="colstu-sec-title">Xem tr\u01B0\u1EDBc th\u1EBB tr\u01B0ng b\xE0y</h3>
              <div class="colstu-preview-card">
                <div class="colstu-preview-thumb">
                  ${n?`<img src="${c(e,n)}" alt="" class="colstu-slot-img" />`:f.clock}
                </div>
                <div class="colstu-preview-body">
                  <span id="col-prev-cat" class="colstu-preview-cat">${c(e,s?.label||"B\u1ED9 s\u01B0u t\u1EADp")}</span>
                  <strong id="col-prev-title" class="colstu-preview-title">${c(e,a)}</strong>
                  <span id="col-prev-meta" class="colstu-preview-meta">${c(e,l)}</span>
                  <p id="col-prev-summary" class="colstu-preview-summary">${c(e,d)}</p>
                </div>
              </div>
            </section>
          </div>

          <footer class="colstu-drawer-foot">
            <div class="colstu-foot-row">
              <button type="button" id="col-featured-switch" role="switch" aria-checked="${t.featuredDraft?"true":"false"}" class="colstu-toggle-wrap">
                <span class="colstu-switch${t.featuredDraft?" is-on":""}">
                  <span class="colstu-switch-thumb" aria-hidden="true"></span>
                </span>
                <span class="colstu-toggle-lbl">Ghim n\u1ED5i b\u1EADt \u0111\u1EA7u b\u1ED9 s\u01B0u t\u1EADp</span>
              </button>
              <button type="button" id="btn-col-cancel-drawer" class="colstu-btn-ghost">H\u1EE7y</button>
            </div>
            <button type="button" id="btn-col-save-item" class="colstu-btn-crimson colstu-btn-save" ${t.saving||t.uploadingPhotos?"disabled":""}>
              ${t.saving?"\u0110ang l\u01B0u...":i?"L\u01B0u thay \u0111\u1ED5i":"\u0110\u0103ng l\xEAn B\u1ED9 s\u01B0u t\u1EADp"}
            </button>
          </footer>
        </div>
      </div>
    `}function G(e){const t=$(e);!t.loadedOnce&&!t.loading&&setTimeout(()=>K(e,!1),0);const i=t.items.length,s=t.categories.length;let n=0;for(const d of t.items){const u=t.reactions[d.id];u&&Number(u.total)>0&&(n+=Number(u.total))}const a=t.filterCategory!=="all"?t.categories.find(d=>d.id===t.filterCategory):null,l=t.categories.map(d=>{const u=t.renamingCategoryId===d.id,m=t.filterCategory===d.id;return u?`
            <div class="colstu-cat-row is-editing">
              <input id="col-rename-cat-input" type="text" value="${c(e,t.renamingCategoryLabel)}" maxlength="60" class="colstu-input colstu-cat-edit-inp" />
              <div class="colstu-cat-acts">
                <button type="button" id="btn-col-save-rename-cat" class="colstu-mini-btn is-save">L\u01B0u</button>
                <button type="button" id="btn-col-cancel-rename-cat" class="colstu-mini-btn">H\u1EE7y</button>
              </div>
            </div>
          `:`
          <div class="colstu-cat-row${m?" is-active":""}">
            <button type="button" data-col-filter-cat="${c(e,d.id)}" class="colstu-cat-name-btn" title="L\u1ECDc theo ${c(e,d.label)}">${c(e,d.label)}</button>
            <span class="colstu-cat-count">${Number(d.count||0)}</span>
            <div class="colstu-cat-acts">
              <button type="button" data-col-rename-cat="${c(e,d.id)}" class="colstu-icon-btn" aria-label="\u0110\u1ED5i t\xEAn ${c(e,d.label)}" title="\u0110\u1ED5i t\xEAn">${f.edit}</button>
              ${t.categories.length>1?`<button type="button" data-col-delete-cat="${c(e,d.id)}" class="colstu-icon-btn is-danger" aria-label="X\xF3a ${c(e,d.label)}" title="X\xF3a">${f.trash}</button>`:""}
            </div>
          </div>
        `}).join("");return`
      <div class="colstu-shell">
        <header class="colstu-header">
          <div class="colstu-header-left">
            <h1 class="colstu-title">B\u1ED9 s\u01B0u t\u1EADp \u01B0a th\xEDch</h1>
            <p class="colstu-summary">${i} hi\u1EC7n v\u1EADt \u0111\xE3 \u0111\u0103ng \xB7 ${s} ch\u1EE7 \u0111\u1EC1 \xB7 ${n} l\u01B0\u1EE3t th\u1EA3 c\u1EA3m x\xFAc</p>
          </div>
          <div class="colstu-header-right">
            <a href="/bo-suu-tap" target="_blank" rel="noopener" class="colstu-ext-btn">Xem trang B\u1ED9 s\u01B0u t\u1EADp \u2197</a>
            <button type="button" id="btn-col-open-drawer" class="colstu-btn-crimson">${f.plus}<span>\u0110\u0103ng hi\u1EC7n v\u1EADt</span></button>
          </div>
        </header>

        <div class="colstu-grid">
          <section class="colstu-gallery-card" aria-label="Hi\u1EC7n v\u1EADt \u0111\xE3 \u0111\u0103ng">
            <div class="colstu-gallery-toolbar">
              <div class="colstu-gallery-head-left">
                <h2 class="colstu-section-heading">Hi\u1EC7n v\u1EADt \u0111\xE3 \u0111\u0103ng</h2>
                ${a?`<button type="button" data-col-filter-cat="all" class="colstu-filter-chip" title="B\u1ECF l\u1ECDc">${c(e,a.label)} \u2715</button>`:""}
              </div>
              <div class="colstu-search-wrap">
                <span class="colstu-search-icon" aria-hidden="true">${f.search}</span>
                <input id="col-list-search" type="search" value="${c(e,t.searchQuery)}" placeholder="T\xECm m\xF3n \u0111\u1ED3, xu\u1EA5t x\u1EE9..." class="colstu-search-input" />
              </div>
            </div>

            ${t.error?`<div class="colstu-error-bar">${c(e,t.error)}</div>`:""}

            <div id="colstu-cards-grid" class="colstu-cards-grid">
              ${L(e,t)}
            </div>
          </section>

          <aside class="colstu-side">
            <section class="colstu-side-card" aria-label="Ch\u1EE7 \u0111\u1EC1 s\u01B0u t\u1EADp">
              <h2 class="colstu-section-heading">Ch\u1EE7 \u0111\u1EC1 s\u01B0u t\u1EADp</h2>
              <div class="colstu-cat-list">${l}</div>
              <div class="colstu-cat-add">
                <input id="col-new-cat-input" type="text" value="${c(e,t.newCategoryLabel)}" maxlength="60" placeholder="VD: G\u1ED1m s\u1EE9, S\xE1ch c\u1ED5..." class="colstu-input" ${t.savingCategory?"disabled":""} />
                <button type="button" id="btn-col-add-cat" class="colstu-btn-crimson colstu-btn-add" ${t.savingCategory?"disabled":""}>Th\xEAm</button>
              </div>
            </section>
          </aside>
        </div>

        ${_(e,t)}
      </div>
    `}async function O(e,t){const i=$(e),s=Array.from(t||[]).filter(l=>l&&l.type&&l.type.startsWith("image/"));if(s.length===0){e.showToast("Vui l\xF2ng ch\u1ECDn file \u1EA3nh (PNG, JPG, WEBP).","warning");return}const n=Math.max(0,6-i.imagesDraft.length);if(n<=0){e.showToast("M\u1ED7i hi\u1EC7n v\u1EADt t\u1ED1i \u0111a 6 \u1EA3nh.","warning");return}const a=s.slice(0,n);s.length>n&&e.showToast(`Ch\u1EC9 nh\u1EADn th\xEAm ${n} \u1EA3nh (t\u1ED1i \u0111a 6 \u1EA3nh/m\xF3n).`,"info"),i.uploadingPhotos=!0;for(let l=0;l<a.length;l+=1){i.uploadProgressText=`\u0110ang t\u1EA3i \u1EA3nh ${l+1}/${a.length}...`,e.render();try{const{dataUrl:d,filename:u}=await F(a[l]),m=await e.apiFetch("/api/upload",{method:"POST",body:{filename:u,dataUrl:d}}),p=String(m?.url||"").trim();if(!m||!m.ok||!p)throw new Error(m?.error||"Kh\xF4ng th\u1EC3 t\u1EA3i \u1EA3nh l\xEAn m\xE1y ch\u1EE7.");i.imagesDraft.includes(p)||i.imagesDraft.push(p)}catch(d){e.showToast(d?.message||`L\u1ED7i khi t\u1EA3i \u1EA3nh th\u1EE9 ${l+1}.`,"error")}}i.uploadingPhotos=!1,i.uploadProgressText="",e.render()}function M(e){const t=document.getElementById("col-prev-cat"),i=document.getElementById("col-prev-title"),s=document.getElementById("col-prev-meta"),n=document.getElementById("col-prev-summary"),a=document.getElementById("col-summary-count");if(t){const l=e.categories.find(d=>d.id===e.categoryDraft)||e.categories[0];t.textContent=l?.label||"B\u1ED9 s\u01B0u t\u1EADp"}i&&(i.textContent=String(e.titleDraft||"").trim()||"T\xEAn m\xF3n \u0111\u1ED3"),s&&(s.textContent=[String(e.originDraft||"").trim()||"Xu\u1EA5t x\u1EE9",String(e.eraDraft||"").trim()||"Ni\xEAn \u0111\u1EA1i"].join(" \xB7 ")),n&&(n.textContent=String(e.summaryDraft||"").trim()||"L\u1EDDi gi\u1EDBi thi\u1EC7u ng\u1EAFn s\u1EBD hi\u1EC7n \u1EDF \u0111\xE2y."),a&&(a.textContent=`${String(e.summaryDraft||"").length}/160`)}function P(e,t,i){i&&(i.querySelectorAll("[data-col-edit-item]").forEach(s=>{s.onclick=()=>{const n=s.getAttribute("data-col-edit-item"),a=t.items.find(l=>l.id===n);a&&(t.editingId=a.id,t.titleDraft=a.title||"",t.categoryDraft=a.category||t.categories[0]?.id||"dong-ho-co",t.originDraft=a.origin||"",t.eraDraft=a.era||"",t.materialDraft=a.material||"",t.summaryDraft=a.summary||"",t.storyDraft=a.story||"",t.imagesDraft=Array.isArray(a.images)?[...a.images]:a.cover?[a.cover]:[],t.featuredDraft=!!a.featured,t.drawerOpen=!0,e.render())}}),i.querySelectorAll("[data-col-delete-item]").forEach(s=>{s.onclick=async()=>{const n=s.getAttribute("data-col-delete-item"),a=t.items.find(l=>l.id===n);if(a&&b.confirm(`X\xF3a hi\u1EC7n v\u1EADt "${a.title}" kh\u1ECFi B\u1ED9 s\u01B0u t\u1EADp \u01B0a th\xEDch?`))try{const l=await e.apiFetch("/api/collections/delete",{method:"POST",body:{id:n}});if(!l||!l.ok)throw new Error(l?.error||"Kh\xF4ng th\u1EC3 x\xF3a hi\u1EC7n v\u1EADt.");Array.isArray(l.categories)&&(t.categories=l.categories),Array.isArray(l.items)&&(t.items=l.items),t.editingId===n&&(I(t),t.drawerOpen=!1),e.showToast("\u0110\xE3 x\xF3a hi\u1EC7n v\u1EADt kh\u1ECFi b\u1ED9 s\u01B0u t\u1EADp.","info"),e.render()}catch(l){e.showToast(l?.message||"L\u1ED7i khi x\xF3a hi\u1EC7n v\u1EADt.","error")}}}))}function X(e){const t=$(e),i=document.getElementById("btn-col-open-drawer");i&&(i.onclick=()=>{I(t),t.drawerOpen=!0,e.render(),setTimeout(()=>document.getElementById("col-title-input")?.focus(),40)});const s=()=>{t.drawerOpen&&(t.drawerOpen=!1,e.render())},n=document.getElementById("btn-col-close-drawer"),a=document.getElementById("btn-col-cancel-drawer"),l=document.getElementById("colstu-drawer-backdrop");n&&(n.onclick=s),a&&(a.onclick=s),l&&(l.onclick=r=>{r.target===l&&s()});const d=r=>{r.key==="Escape"&&t.drawerOpen&&s()};b.__msMaiColStuEsc&&document.removeEventListener("keydown",b.__msMaiColStuEsc),b.__msMaiColStuEsc=d,document.addEventListener("keydown",d);const u=document.getElementById("col-photo-input");u&&(u.onchange=()=>{u.files&&u.files.length>0&&(O(e,u.files),u.value="")}),document.querySelectorAll("[data-col-pick-slot]").forEach(r=>{r.onclick=()=>u?.click()});const m=document.getElementById("col-photo-dropzone");m&&(m.ondragover=r=>{r.preventDefault(),m.classList.add("is-dragover")},m.ondragleave=()=>m.classList.remove("is-dragover"),m.ondrop=r=>{r.preventDefault(),m.classList.remove("is-dragover"),r.dataTransfer?.files?.length&&O(e,r.dataTransfer.files)}),document.querySelectorAll("[data-col-set-cover]").forEach(r=>{r.onclick=()=>{const o=Number(r.getAttribute("data-col-set-cover"));if(Number.isInteger(o)&&o>0&&o<t.imagesDraft.length){const g=t.imagesDraft.splice(o,1)[0];t.imagesDraft.unshift(g),e.render()}}}),document.querySelectorAll("[data-col-remove-img]").forEach(r=>{r.onclick=()=>{const o=Number(r.getAttribute("data-col-remove-img"));Number.isInteger(o)&&o>=0&&o<t.imagesDraft.length&&(t.imagesDraft.splice(o,1),e.render())}});const p=(r,o,g=!1)=>{const h=document.getElementById(r);h&&(h.oninput=A=>{t[o]=A.target.value,g&&M(t)})};p("col-title-input","titleDraft",!0),p("col-origin-input","originDraft",!0),p("col-era-input","eraDraft",!0),p("col-material-input","materialDraft",!1),p("col-summary-input","summaryDraft",!0),p("col-story-input","storyDraft",!1),p("col-new-cat-input","newCategoryLabel",!1);const v=document.getElementById("col-cat-select");v&&(v.onchange=r=>{t.categoryDraft=r.target.value,M(t)});const y=document.getElementById("col-featured-switch");y&&(y.onclick=()=>{t.featuredDraft=!t.featuredDraft,y.setAttribute("aria-checked",t.featuredDraft?"true":"false");const r=y.querySelector(".colstu-switch");r&&r.classList.toggle("is-on",t.featuredDraft)});const w=document.getElementById("btn-col-save-item");w&&(w.onclick=async()=>{const r=String(t.titleDraft||"").trim();if(!r){e.showToast("Vui l\xF2ng nh\u1EADp t\xEAn m\xF3n \u0111\u1ED3 s\u01B0u t\u1EADp.","warning"),document.getElementById("col-title-input")?.focus();return}if(!Array.isArray(t.imagesDraft)||t.imagesDraft.length===0){e.showToast("Vui l\xF2ng t\u1EA3i \xEDt nh\u1EA5t 1 \u1EA3nh hi\u1EC7n v\u1EADt tr\u01B0\u1EDBc khi \u0111\u0103ng.","warning");return}t.saving=!0,e.render();try{const o=t.categories.find(A=>A.id===t.categoryDraft)||t.categories[0],g=await e.apiFetch("/api/collections/save",{method:"POST",body:{id:t.editingId||"",title:r,category:o?.id||"dong-ho-co",categoryLabel:o?.label||"\u0110\u1ED3ng h\u1ED3 c\u1ED5",origin:t.originDraft,era:t.eraDraft,material:t.materialDraft,summary:t.summaryDraft,story:t.storyDraft,images:t.imagesDraft,featured:t.featuredDraft}});if(!g||!g.ok)throw new Error(g?.error||"Kh\xF4ng th\u1EC3 l\u01B0u m\xF3n \u0111\u1ED3 s\u01B0u t\u1EADp.");Array.isArray(g.categories)&&g.categories.length&&(t.categories=g.categories),Array.isArray(g.items)&&(t.items=g.items);const h=!!t.editingId;I(t),t.drawerOpen=!1,e.showToast(h?"\u0110\xE3 c\u1EADp nh\u1EADt m\xF3n \u0111\u1ED3 s\u01B0u t\u1EADp!":"\u0110\xE3 \u0111\u0103ng l\xEAn B\u1ED9 s\u01B0u t\u1EADp \u01B0a th\xEDch!","success")}catch(o){e.showToast(o?.message||"L\u1ED7i khi l\u01B0u b\u1ED9 s\u01B0u t\u1EADp.","error")}finally{t.saving=!1,e.render()}});const D=document.getElementById("btn-col-add-cat"),k=document.getElementById("col-new-cat-input"),j=async()=>{const r=String(t.newCategoryLabel||"").trim();if(!r){e.showToast("Vui l\xF2ng nh\u1EADp t\xEAn ch\u1EE7 \u0111\u1EC1 m\u1EDBi.","warning"),k?.focus();return}t.savingCategory=!0,e.render();try{const o=await e.apiFetch("/api/collections/categories/save",{method:"POST",body:{label:r}});if(!o||!o.ok)throw new Error(o?.error||"Kh\xF4ng th\u1EC3 th\xEAm ch\u1EE7 \u0111\u1EC1.");Array.isArray(o.categories)&&(t.categories=o.categories),Array.isArray(o.items)&&(t.items=o.items),o.category?.id&&(t.categoryDraft=o.category.id),t.newCategoryLabel="",e.showToast(`\u0110\xE3 th\xEAm ch\u1EE7 \u0111\u1EC1 "${r}"!`,"success")}catch(o){e.showToast(o?.message||"Kh\xF4ng th\u1EC3 th\xEAm ch\u1EE7 \u0111\u1EC1.","error")}finally{t.savingCategory=!1,e.render()}};D&&(D.onclick=j),k&&(k.onkeydown=r=>{r.key==="Enter"&&(r.preventDefault(),j())}),document.querySelectorAll("[data-col-filter-cat]").forEach(r=>{r.onclick=()=>{const o=r.getAttribute("data-col-filter-cat")||"all";t.filterCategory=t.filterCategory===o&&o!=="all"?"all":o,e.render()}}),document.querySelectorAll("[data-col-rename-cat]").forEach(r=>{r.onclick=()=>{const o=r.getAttribute("data-col-rename-cat")||"",g=t.categories.find(h=>h.id===o);g&&(t.renamingCategoryId=g.id,t.renamingCategoryLabel=g.label,e.render(),setTimeout(()=>document.getElementById("col-rename-cat-input")?.focus(),0))}});const S=document.getElementById("col-rename-cat-input");S&&(S.oninput=r=>{t.renamingCategoryLabel=r.target.value},S.onkeydown=r=>{r.key==="Enter"?(r.preventDefault(),document.getElementById("btn-col-save-rename-cat")?.click()):r.key==="Escape"&&(r.preventDefault(),document.getElementById("btn-col-cancel-rename-cat")?.click())});const N=document.getElementById("btn-col-cancel-rename-cat");N&&(N.onclick=()=>{t.renamingCategoryId="",t.renamingCategoryLabel="",e.render()});const H=document.getElementById("btn-col-save-rename-cat");H&&(H.onclick=async()=>{const r=String(t.renamingCategoryLabel||"").trim();if(!(!r||!t.renamingCategoryId)){t.savingCategory=!0,e.render();try{const o=await e.apiFetch("/api/collections/categories/save",{method:"POST",body:{id:t.renamingCategoryId,label:r}});if(!o||!o.ok)throw new Error(o?.error||"Kh\xF4ng th\u1EC3 \u0111\u1ED5i t\xEAn ch\u1EE7 \u0111\u1EC1.");Array.isArray(o.categories)&&(t.categories=o.categories),Array.isArray(o.items)&&(t.items=o.items),t.renamingCategoryId="",t.renamingCategoryLabel="",e.showToast("\u0110\xE3 c\u1EADp nh\u1EADt t\xEAn ch\u1EE7 \u0111\u1EC1.","success")}catch(o){e.showToast(o?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ED5i t\xEAn ch\u1EE7 \u0111\u1EC1.","error")}finally{t.savingCategory=!1,e.render()}}}),document.querySelectorAll("[data-col-delete-cat]").forEach(r=>{r.onclick=async()=>{const o=r.getAttribute("data-col-delete-cat")||"",g=t.categories.find(h=>h.id===o);if(g&&b.confirm(`X\xF3a ch\u1EE7 \u0111\u1EC1 "${g.label}"? C\xE1c hi\u1EC7n v\u1EADt thu\u1ED9c ch\u1EE7 \u0111\u1EC1 n\xE0y s\u1EBD chuy\u1EC3n sang ch\u1EE7 \u0111\u1EC1 c\xF2n l\u1EA1i.`))try{const h=await e.apiFetch("/api/collections/categories/delete",{method:"POST",body:{id:o}});if(!h||!h.ok)throw new Error(h?.error||"Kh\xF4ng th\u1EC3 x\xF3a ch\u1EE7 \u0111\u1EC1.");Array.isArray(h.categories)&&(t.categories=h.categories),Array.isArray(h.items)&&(t.items=h.items),t.filterCategory===o&&(t.filterCategory="all"),t.categoryDraft===o&&t.categories[0]&&(t.categoryDraft=t.categories[0].id),e.showToast("\u0110\xE3 x\xF3a ch\u1EE7 \u0111\u1EC1.","info"),e.render()}catch(h){e.showToast(h?.message||"Kh\xF4ng th\u1EC3 x\xF3a ch\u1EE7 \u0111\u1EC1.","error")}}});const q=document.getElementById("col-list-search");q&&(q.oninput=r=>{t.searchQuery=r.target.value;const o=document.getElementById("colstu-cards-grid");o&&(o.innerHTML=L(e,t),P(e,t,o))}),P(e,t,document.getElementById("colstu-cards-grid"))}b.MS_MAI_COLLECTIONS_STUDIO={createInitialState:B,render:G,bind:X}})(window);
