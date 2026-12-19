(function($){"use strict";const C=[{id:"dong-ho-co",label:"\u0110\u1ED3ng h\u1ED3 c\u1ED5",count:0}],O=[["like","/assets/reactions/thich.svg","Th\xEDch"],["love","/assets/reactions/yeu-thich.svg","Y\xEAu th\xEDch"],["haha","/assets/reactions/haha.svg","Haha"],["wow","/assets/reactions/wow.svg","Wow"],["sad","/assets/reactions/buon.svg","Bu\u1ED3n"],["angry","/assets/reactions/phan-no.svg","Ph\u1EABn n\u1ED9"],["dislike","/assets/reactions/khong-thich.svg","Kh\xF4ng th\xEDch"]];let A=0;function E(){return{loading:!1,loadedOnce:!1,error:"",saving:!1,uploadingPhotos:!1,uploadProgressText:"",categories:C.map(e=>({...e})),items:[],reactions:{},editingId:"",titleDraft:"",categoryDraft:"dong-ho-co",originDraft:"",eraDraft:"",materialDraft:"",summaryDraft:"",storyDraft:"",imagesDraft:[],featuredDraft:!1,newCategoryLabel:"",renamingCategoryId:"",renamingCategoryLabel:"",savingCategory:!1,filterCategory:"all",searchQuery:""}}function D(e){(!e.appState.collectionsStudio||typeof e.appState.collectionsStudio!="object")&&(e.appState.collectionsStudio=E());const t=e.appState.collectionsStudio;return(!Array.isArray(t.categories)||t.categories.length===0)&&(t.categories=C.map(i=>({...i}))),Array.isArray(t.items)||(t.items=[]),Array.isArray(t.imagesDraft)||(t.imagesDraft=[]),(!t.reactions||typeof t.reactions!="object")&&(t.reactions={}),!t.categoryDraft&&t.categories.length>0&&(t.categoryDraft=t.categories[0].id),t}function m(e,t){return e&&typeof e.escapeHtml=="function"?e.escapeHtml(t):String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function S(e){return String(e||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").trim()}function I(e){e.editingId="",e.titleDraft="",e.categoryDraft=e.categories.some(t=>t.id==="dong-ho-co")?"dong-ho-co":e.categories[0]?.id||"dong-ho-co",e.originDraft="",e.eraDraft="",e.materialDraft="",e.summaryDraft="",e.storyDraft="",e.imagesDraft=[],e.featuredDraft=!1}function K(e){return new Promise((t,i)=>{const u=new FileReader;u.onerror=()=>i(new Error("Kh\xF4ng th\u1EC3 \u0111\u1ECDc file \u1EA3nh \u0111\xE3 ch\u1ECDn.")),u.onload=()=>{const l=String(u.result||""),c=new Image;c.onerror=()=>i(new Error("File \u1EA3nh kh\xF4ng h\u1EE3p l\u1EC7 ho\u1EB7c b\u1ECB h\u1ECFng.")),c.onload=()=>{try{const h=c.naturalWidth||1600,n=c.naturalHeight||1600,d=Math.min(1,1600/h,1600/n),p=Math.max(1,Math.round(h*d)),y=Math.max(1,Math.round(n*d)),f=document.createElement("canvas");f.width=p,f.height=y;const b=f.getContext("2d");if(!b){t({dataUrl:l,filename:e.name||"collection.jpg"});return}b.drawImage(c,0,0,p,y);const v=f.toDataURL("image/webp",.86);if(v.startsWith("data:image/webp")){t({dataUrl:v,filename:"collection-photo.webp"});return}const k=f.toDataURL("image/jpeg",.88);t({dataUrl:k,filename:"collection-photo.jpg"})}catch{t({dataUrl:l,filename:e.name||"collection.jpg"})}},c.src=l},u.readAsDataURL(e)})}async function B(e,t=!1){const i=D(e);if(i.loading&&!t)return;const u=++A;i.loading=!0,i.error="",e.render();try{const l=await e.apiFetch("/api/public/collections",{method:"GET"});if(u!==A)return;if(!l||!l.ok)throw new Error(l?.error||"Kh\xF4ng th\u1EC3 t\u1EA3i d\u1EEF li\u1EC7u b\u1ED9 s\u01B0u t\u1EADp.");i.categories=Array.isArray(l.categories)&&l.categories.length?l.categories:C.map(c=>({...c})),i.items=Array.isArray(l.items)?l.items:[],i.reactions=l.reactions&&typeof l.reactions=="object"?l.reactions:{},i.categories.some(c=>c.id===i.categoryDraft)||(i.categoryDraft=i.categories[0].id),i.loadedOnce=!0,i.loading=!1,i.error=""}catch(l){if(u!==A)return;i.loading=!1,i.loadedOnce=!0,i.error=l?.message||"L\u1ED7i t\u1EA3i d\u1EEF li\u1EC7u b\u1ED9 s\u01B0u t\u1EADp."}e.render()}function F(e){if(!e||typeof e!="object"||!e.total)return'<span class="coladmin-react-muted">Ch\u01B0a c\xF3 c\u1EA3m x\xFAc</span>';const t=[];for(const[i,u,l]of O){const c=Number(e[i]||0);c>0&&t.push(`<span class="coladmin-react-chip" title="${l}"><img class="hd-react-icon" src="${u}" alt="${l}" width="15" height="15" /> ${c}</span>`)}return t.join("")}function R(e){const t=D(e);!t.loadedOnce&&!t.loading&&setTimeout(()=>B(e,!1),0);const i=t.items.length,u=t.categories.length;let l=0;for(const n of t.items){const d=t.reactions[n.id];d&&Number(d.total)>0&&(l+=Number(d.total))}const c=S(t.searchQuery),g=t.items.filter(n=>t.filterCategory!=="all"&&n.category!==t.filterCategory?!1:c?S([n.title,n.categoryLabel,n.origin,n.era,n.material,n.summary,n.story].join(" ")).includes(c):!0),h=!!t.editingId;return`
      <div class="coladmin-wrap space-y-5">
        <div class="surface-panel p-5 sm:p-6">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 class="text-lg sm:text-xl font-extrabold text-ink-navy">B\u1ED9 s\u01B0u t\u1EADp \u01B0a th\xEDch</h2>
              <p class="text-xs sm:text-sm text-ink-muted mt-1">\u0110\u0103ng \u1EA3nh \u0111\u1ED3ng h\u1ED3 c\u1ED5 &amp; k\u1EF7 v\u1EADt k\xE8m xu\u1EA5t x\u1EE9, ni\xEAn \u0111\u1EA1i v\xE0 c\xE2u chuy\u1EC7n ngu\u1ED3n g\u1ED1c l\xEAn trang c\xF4ng khai.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <a href="/bo-suu-tap" target="_blank" rel="noopener" class="mat-secondary-pill-btn">Xem trang B\u1ED9 s\u01B0u t\u1EADp \u2197</a>
              <button type="button" id="btn-col-refresh" class="mat-secondary-pill-btn cursor-pointer" ${t.loading?"disabled":""}>
                ${t.loading?"\u0110ang t\u1EA3i...":"L\xE0m m\u1EDBi"}
              </button>
            </div>
          </div>

          <div class="coladmin-kpi-grid mt-4">
            <div class="coladmin-kpi">
              <span class="coladmin-kpi-label">T\u1ED5ng hi\u1EC7n v\u1EADt \u0111\xE3 \u0111\u0103ng</span>
              <strong class="coladmin-kpi-value">${i}</strong>
            </div>
            <div class="coladmin-kpi">
              <span class="coladmin-kpi-label">Ch\u1EE7 \u0111\u1EC1 s\u01B0u t\u1EADp</span>
              <strong class="coladmin-kpi-value">${u}</strong>
            </div>
            <div class="coladmin-kpi">
              <span class="coladmin-kpi-label">T\u1ED5ng l\u01B0\u1EE3t th\u1EA3 c\u1EA3m x\xFAc</span>
              <strong class="coladmin-kpi-value">${l}</strong>
            </div>
          </div>
        </div>

        <div id="coladmin-editor-panel" class="surface-panel p-5 sm:p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 class="text-base sm:text-lg font-extrabold text-ink-navy">
                ${h?"Ch\u1EC9nh s\u1EEDa m\xF3n \u0111\u1ED3 s\u01B0u t\u1EADp":"\u0110\u0103ng m\xF3n \u0111\u1ED3 s\u01B0u t\u1EADp m\u1EDBi (VD: \u0110\u1ED3ng h\u1ED3 c\u1ED5)"}
              </h3>
              <p class="text-xs text-ink-muted mt-0.5">T\u1EA3i t\u1EEB 1 \u0111\u1EBFn 6 \u1EA3nh s\u1EAFc n\xE9t, \u1EA3nh \u0111\u1EA7u ti\xEAn l\xE0m \u1EA3nh b\xECa tr\u01B0ng b\xE0y.</p>
            </div>
            ${h?'<button type="button" id="btn-col-cancel-edit" class="mat-secondary-pill-btn cursor-pointer">H\u1EE7y s\u1EEDa &amp; T\u1EA1o m\u1EDBi</button>':""}
          </div>

          <div class="space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <label class="text-xs sm:text-sm font-bold text-ink-navy">
                H\xECnh \u1EA3nh hi\u1EC7n v\u1EADt (${t.imagesDraft.length}/6 \u1EA3nh) *
              </label>
              <button type="button" id="btn-col-pick-photos" class="btn-cobalt px-4 py-2 min-h-[40px] rounded-full text-xs font-bold cursor-pointer" ${t.uploadingPhotos||t.imagesDraft.length>=6?"disabled":""}>
                ${t.uploadingPhotos?m(e,t.uploadProgressText||"\u0110ang t\u1EA3i \u1EA3nh..."):"+ Ch\u1ECDn \u1EA3nh t\u1EEB m\xE1y / \u0111i\u1EC7n tho\u1EA1i"}
              </button>
              <input id="col-photo-input" type="file" accept="image/png,image/jpeg,image/webp,image/gif" multiple class="hidden" />
            </div>

            <div id="col-photo-dropzone" class="coladmin-dropzone">
              ${t.imagesDraft.length===0?`
                    <div class="coladmin-drop-empty">
                      <span class="text-2xl" aria-hidden="true">\u{1F570}\uFE0F</span>
                      <div class="text-xs sm:text-sm font-bold text-ink-navy">Ch\u01B0a c\xF3 \u1EA3nh n\xE0o \u2014 b\u1EA5m "+ Ch\u1ECDn \u1EA3nh" ho\u1EB7c k\xE9o th\u1EA3 \u1EA3nh v\xE0o \u0111\xE2y</div>
                      <div class="text-xs text-ink-muted">H\u1ED7 tr\u1EE3 PNG, JPG, WEBP (t\u1ED1i \u0111a 6 \u1EA3nh m\u1ED7i hi\u1EC7n v\u1EADt; h\u1EC7 th\u1ED1ng t\u1EF1 n\xE9n g\u1ECDn cho nhanh).</div>
                    </div>
                  `:`
                    <div class="coladmin-photo-grid">
                      ${t.imagesDraft.map((n,d)=>`
                            <div class="coladmin-photo-tile${d===0?" is-cover":""}">
                              <img src="${m(e,n)}" alt="" class="coladmin-photo-img" />
                              ${d===0?'<span class="coladmin-cover-tag">\u1EA2nh b\xECa</span>':""}
                              <div class="coladmin-photo-actions">
                                ${d>0?`<button type="button" data-col-set-cover="${d}" class="coladmin-photo-btn" title="\u0110\u1EB7t l\xE0m \u1EA3nh b\xECa">B\xECa</button>`:""}
                                ${d>0?`<button type="button" data-col-move-img="${d}:-1" class="coladmin-photo-btn" title="\u0110\u01B0a sang tr\xE1i">\u2190</button>`:""}
                                ${d<t.imagesDraft.length-1?`<button type="button" data-col-move-img="${d}:1" class="coladmin-photo-btn" title="\u0110\u01B0a sang ph\u1EA3i">\u2192</button>`:""}
                                <button type="button" data-col-remove-img="${d}" class="coladmin-photo-btn is-danger" title="X\xF3a \u1EA3nh n\xE0y">\u2715</button>
                              </div>
                            </div>
                          `).join("")}
                    </div>
                  `}
            </div>
          </div>

          <div class="coladmin-form-grid">
            <label class="space-y-1">
              <span class="text-xs font-bold text-ink-navy block">T\xEAn m\xF3n \u0111\u1ED3 s\u01B0u t\u1EADp *</span>
              <input id="col-title-input" type="text" value="${m(e,t.titleDraft)}" maxlength="160" placeholder="VD: \u0110\u1ED3ng h\u1ED3 qu\u1EA3 l\u1EAFc ODO 36/8 Ph\xE1p" class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm" />
            </label>

            <label class="space-y-1">
              <span class="text-xs font-bold text-ink-navy block">Ch\u1EE7 \u0111\u1EC1 b\u1ED9 s\u01B0u t\u1EADp</span>
              <select id="col-cat-select" class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm">
                ${t.categories.map(n=>`<option value="${m(e,n.id)}" ${t.categoryDraft===n.id?"selected":""}>${m(e,n.label)}</option>`).join("")}
              </select>
            </label>

            <label class="space-y-1">
              <span class="text-xs font-bold text-ink-navy block">Xu\u1EA5t x\u1EE9 / Qu\u1ED1c gia</span>
              <input id="col-origin-input" type="text" value="${m(e,t.originDraft)}" maxlength="120" placeholder="VD: Ph\xE1p (v\xF9ng Morez) / \u0110\u1EE9c / Th\u1EE5y S\u0129" class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm" />
            </label>

            <label class="space-y-1">
              <span class="text-xs font-bold text-ink-navy block">Ni\xEAn \u0111\u1EA1i / N\u0103m s\u1EA3n xu\u1EA5t</span>
              <input id="col-era-input" type="text" value="${m(e,t.eraDraft)}" maxlength="80" placeholder="VD: Th\u1EADp ni\xEAn 1930 \xB7 Kho\u1EA3ng n\u0103m 1955" class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm" />
            </label>
          </div>

          <label class="space-y-1 block">
            <span class="text-xs font-bold text-ink-navy block">Ch\u1EA5t li\u1EC7u / B\u1ED9 m\xE1y / \u0110\u1EB7c \u0111i\u1EC3m n\u1ED5i b\u1EADt</span>
            <input id="col-material-input" type="text" value="${m(e,t.materialDraft)}" maxlength="160" placeholder="VD: V\u1ECF g\u1ED7 s\u1ED3i ch\u1EA1m kh\u1EAFc th\u1EE7 c\xF4ng, m\xE1y c\u01A1 8 g\xF4ng \u0111\u1ED3ng \u0111\xE1nh chu\xF4ng Westminster" class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm" />
          </label>

          <label class="space-y-1 block">
            <span class="text-xs font-bold text-ink-navy block">Gi\u1EDBi thi\u1EC7u ng\u1EAFn tr\xEAn th\u1EBB tr\u01B0ng b\xE0y</span>
            <input id="col-summary-input" type="text" value="${m(e,t.summaryDraft)}" maxlength="320" placeholder="1\u20132 c\xE2u t\xF3m t\u1EAFt \u0111i\u1EC3m \u0111\u1EB7c bi\u1EC7t c\u1EE7a m\xF3n \u0111\u1ED3 (kh\xF4ng b\u1EAFt bu\u1ED9c)..." class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm" />
          </label>

          <label class="space-y-1 block">
            <span class="text-xs font-bold text-ink-navy block">C\xE2u chuy\u1EC7n &amp; Ngu\u1ED3n g\u1ED1c chi ti\u1EBFt</span>
            <textarea id="col-story-input" rows="5" maxlength="8000" placeholder="K\u1EC3 v\u1EC1 ngu\u1ED3n g\u1ED1c l\u1ECBch s\u1EED, h\xE3ng ch\u1EBF t\xE1c, \xE2m thanh ho\u1EB7c k\u1EF7 ni\u1EC7m khi c\xF4 s\u01B0u t\u1EA7m \u0111\u01B0\u1EE3c hi\u1EC7n v\u1EADt n\xE0y..." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm leading-relaxed">${m(e,t.storyDraft)}</textarea>
          </label>

          <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
            <label class="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-ink-navy cursor-pointer">
              <input id="col-featured-check" type="checkbox" ${t.featuredDraft?"checked":""} class="w-4 h-4 rounded" />
              <span>\u2605 Ghim l\xEAn v\u1ECB tr\xED n\u1ED5i b\u1EADt \u0111\u1EA7u b\u1ED9 s\u01B0u t\u1EADp</span>
            </label>

            <div class="flex flex-wrap items-center gap-2">
              <button type="button" id="btn-col-save-item" class="btn-cobalt px-6 py-2.5 min-h-[44px] rounded-full text-xs sm:text-sm font-bold cursor-pointer" ${t.saving||t.uploadingPhotos?"disabled":""}>
                ${t.saving?"\u0110ang l\u01B0u...":h?"L\u01B0u thay \u0111\u1ED5i":"\u0110\u0103ng l\xEAn B\u1ED9 s\u01B0u t\u1EADp"}
              </button>
            </div>
          </div>
        </div>

        <div class="surface-panel p-5 sm:p-6 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-sm sm:text-base font-extrabold text-ink-navy">Qu\u1EA3n l\xFD ch\u1EE7 \u0111\u1EC1 s\u01B0u t\u1EADp (${u})</h3>
              <p class="text-xs text-ink-muted">Ngo\xE0i "\u0110\u1ED3ng h\u1ED3 c\u1ED5", c\xF4 c\xF3 th\u1EC3 t\u1EA1o th\xEAm ch\u1EE7 \u0111\u1EC1 kh\xE1c (VD: G\u1ED1m s\u1EE9, S\xE1ch c\u1ED5, Tem th\u01B0...).</p>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row gap-2">
            <input id="col-new-cat-input" type="text" value="${m(e,t.newCategoryLabel)}" maxlength="60" placeholder="T\xEAn ch\u1EE7 \u0111\u1EC1 m\u1EDBi (VD: \u0110\u1ED3 g\u1ED1m x\u01B0a)..." class="flex-1 px-3.5 py-2 min-h-[42px] rounded-xl border border-slate-200 bg-white text-sm" />
            <button type="button" id="btn-col-add-cat" class="btn-cobalt px-5 py-2 min-h-[42px] rounded-full text-xs font-bold shrink-0 cursor-pointer" ${t.savingCategory?"disabled":""}>
              + Th\xEAm ch\u1EE7 \u0111\u1EC1
            </button>
          </div>

          <div class="flex flex-wrap gap-2 pt-1">
            ${t.categories.map(n=>t.renamingCategoryId===n.id?`
                    <div class="coladmin-cat-chip is-editing">
                      <input id="col-rename-cat-input" type="text" value="${m(e,t.renamingCategoryLabel)}" maxlength="60" class="px-2 py-1 text-xs rounded-lg border border-slate-300 bg-white" />
                      <button type="button" id="btn-col-save-rename-cat" class="text-xs font-bold text-cobalt cursor-pointer">L\u01B0u</button>
                      <button type="button" id="btn-col-cancel-rename-cat" class="text-xs font-semibold text-ink-muted cursor-pointer">H\u1EE7y</button>
                    </div>
                  `:`
                  <div class="coladmin-cat-chip">
                    <span class="font-bold text-ink-navy">${m(e,n.label)}</span>
                    <span class="coladmin-cat-count">${Number(n.count||0)}</span>
                    <button type="button" data-col-rename-cat="${m(e,n.id)}" class="coladmin-cat-act cursor-pointer">S\u1EEDa</button>
                    ${t.categories.length>1?`<button type="button" data-col-delete-cat="${m(e,n.id)}" class="coladmin-cat-act is-danger cursor-pointer">X\xF3a</button>`:""}
                  </div>
                `).join("")}
          </div>
        </div>

        <div class="surface-panel p-5 sm:p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <h3 class="text-sm sm:text-base font-extrabold text-ink-navy">Danh s\xE1ch hi\u1EC7n v\u1EADt \u0111\xE3 \u0111\u0103ng (${i})</h3>
            <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <select id="col-list-filter-cat" class="px-3 py-2 min-h-[40px] rounded-xl border border-slate-200 bg-white text-xs sm:text-sm">
                <option value="all" ${t.filterCategory==="all"?"selected":""}>T\u1EA5t c\u1EA3 ch\u1EE7 \u0111\u1EC1 (${i})</option>
                ${t.categories.map(n=>`<option value="${m(e,n.id)}" ${t.filterCategory===n.id?"selected":""}>${m(e,n.label)} (${Number(n.count||0)})</option>`).join("")}
              </select>
              <input id="col-list-search" type="search" value="${m(e,t.searchQuery)}" placeholder="T\xECm m\xF3n \u0111\u1ED3, xu\u1EA5t x\u1EE9..." class="flex-1 sm:w-52 px-3 py-2 min-h-[40px] rounded-xl border border-slate-200 bg-white text-xs sm:text-sm" />
            </div>
          </div>

          ${t.error?`<div class="p-3.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-800 text-xs font-semibold">${m(e,t.error)}</div>`:""}

          ${g.length===0?`
                <div class="p-6 text-center rounded-2xl border border-dashed border-slate-200 text-xs sm:text-sm text-ink-muted">
                  ${i===0?"Ch\u01B0a c\xF3 hi\u1EC7n v\u1EADt n\xE0o. C\xF4 h\xE3y d\xF9ng khung ph\xEDa tr\xEAn \u0111\u1EC3 t\u1EA3i \u1EA3nh v\xE0 vi\u1EBFt ngu\u1ED3n g\u1ED1c cho chi\u1EBFc \u0111\u1ED3ng h\u1ED3 c\u1ED5 \u0111\u1EA7u ti\xEAn nh\xE9!":"Kh\xF4ng t\xECm th\u1EA5y hi\u1EC7n v\u1EADt kh\u1EDBp v\u1EDBi b\u1ED9 l\u1ECDc."}
                </div>
              `:`
                <div class="space-y-3">
                  ${g.map(n=>{const d=n.cover||Array.isArray(n.images)&&n.images[0]||"/assets/cover-speak-english.webp",p=Array.isArray(n.images)?n.images.length:1,y=F(t.reactions[n.id]);return`
                        <div class="coladmin-item-row">
                          <img src="${m(e,d)}" alt="" class="coladmin-item-thumb" />
                          <div class="coladmin-item-main">
                            <div class="flex flex-wrap items-center gap-2">
                              <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900">${m(e,n.categoryLabel||"B\u1ED9 s\u01B0u t\u1EADp")}</span>
                              ${n.featured?'<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800">\u2605 T\xE2m \u0111\u1EAFc</span>':""}
                              <span class="text-[11px] font-semibold text-ink-muted">\u{1F4F7} ${p} \u1EA3nh</span>
                              ${n.origin?`<span class="text-[11px] font-semibold text-ink-muted">\xB7 \u{1F30D} ${m(e,n.origin)}</span>`:""}
                              ${n.era?`<span class="text-[11px] font-semibold text-ink-muted">\xB7 \u23F3 ${m(e,n.era)}</span>`:""}
                            </div>
                            <div class="text-sm sm:text-base font-extrabold text-ink-navy mt-1">${m(e,n.title)}</div>
                            ${n.summary||n.story?`<p class="text-xs text-ink-muted line-clamp-2 mt-0.5">${m(e,n.summary||n.story.slice(0,160))}</p>`:""}
                            <div class="flex flex-wrap items-center gap-1.5 mt-2">${y}</div>
                          </div>
                          <div class="coladmin-item-actions">
                            <button type="button" data-col-edit-item="${m(e,n.id)}" class="mat-secondary-pill-btn cursor-pointer">S\u1EEDa</button>
                            <button type="button" data-col-delete-item="${m(e,n.id)}" class="mat-secondary-pill-btn is-danger cursor-pointer">X\xF3a</button>
                          </div>
                        </div>
                      `}).join("")}
                </div>
              `}
        </div>
      </div>
    `}async function L(e,t){const i=D(e),u=Array.from(t||[]).filter(g=>g&&g.type&&g.type.startsWith("image/"));if(u.length===0){e.showToast("Vui l\xF2ng ch\u1ECDn file \u1EA3nh (PNG, JPG, WEBP).","warning");return}const l=Math.max(0,6-i.imagesDraft.length);if(l<=0){e.showToast("M\u1ED7i hi\u1EC7n v\u1EADt t\u1ED1i \u0111a 6 \u1EA3nh.","warning");return}const c=u.slice(0,l);u.length>l&&e.showToast(`Ch\u1EC9 nh\u1EADn th\xEAm ${l} \u1EA3nh (t\u1ED1i \u0111a 6 \u1EA3nh/m\xF3n).`,"info"),i.uploadingPhotos=!0;for(let g=0;g<c.length;g+=1){i.uploadProgressText=`\u0110ang t\u1EA3i \u1EA3nh ${g+1}/${c.length}...`,e.render();try{const{dataUrl:h,filename:n}=await K(c[g]),d=await e.apiFetch("/api/upload",{method:"POST",body:{filename:n,dataUrl:h}}),p=String(d?.url||"").trim();if(!d||!d.ok||!p)throw new Error(d?.error||"Kh\xF4ng th\u1EC3 t\u1EA3i \u1EA3nh l\xEAn m\xE1y ch\u1EE7.");i.imagesDraft.includes(p)||i.imagesDraft.push(p)}catch(h){e.showToast(h?.message||`L\u1ED7i khi t\u1EA3i \u1EA3nh th\u1EE9 ${g+1}.`,"error")}}i.uploadingPhotos=!1,i.uploadProgressText="",e.render()}function V(e){const t=D(e),i=document.getElementById("btn-col-refresh");i&&(i.onclick=()=>B(e,!0));const u=document.getElementById("btn-col-cancel-edit");u&&(u.onclick=()=>{I(t),e.render()});const l=document.getElementById("btn-col-pick-photos"),c=document.getElementById("col-photo-input");l&&c&&(l.onclick=()=>c.click(),c.onchange=()=>{c.files&&c.files.length>0&&(L(e,c.files),c.value="")});const g=document.getElementById("col-photo-dropzone");g&&(g.ondragover=r=>{r.preventDefault(),g.classList.add("is-dragover")},g.ondragleave=()=>g.classList.remove("is-dragover"),g.ondrop=r=>{r.preventDefault(),g.classList.remove("is-dragover"),r.dataTransfer?.files?.length&&L(e,r.dataTransfer.files)}),document.querySelectorAll("[data-col-set-cover]").forEach(r=>{r.onclick=()=>{const a=Number(r.getAttribute("data-col-set-cover"));if(Number.isInteger(a)&&a>0&&a<t.imagesDraft.length){const o=t.imagesDraft.splice(a,1)[0];t.imagesDraft.unshift(o),e.render()}}}),document.querySelectorAll("[data-col-move-img]").forEach(r=>{r.onclick=()=>{const[a,o]=String(r.getAttribute("data-col-move-img")||"").split(":"),s=Number(a),T=Number(o),x=s+T;if(Number.isInteger(s)&&Number.isInteger(x)&&s>=0&&x>=0&&s<t.imagesDraft.length&&x<t.imagesDraft.length){const w=[...t.imagesDraft],U=w[s];w[s]=w[x],w[x]=U,t.imagesDraft=w,e.render()}}}),document.querySelectorAll("[data-col-remove-img]").forEach(r=>{r.onclick=()=>{const a=Number(r.getAttribute("data-col-remove-img"));Number.isInteger(a)&&a>=0&&a<t.imagesDraft.length&&(t.imagesDraft.splice(a,1),e.render())}});const h=(r,a)=>{const o=document.getElementById(r);o&&(o.oninput=s=>{t[a]=s.target.value})};h("col-title-input","titleDraft"),h("col-origin-input","originDraft"),h("col-era-input","eraDraft"),h("col-material-input","materialDraft"),h("col-summary-input","summaryDraft"),h("col-story-input","storyDraft"),h("col-new-cat-input","newCategoryLabel");const n=document.getElementById("col-cat-select");n&&(n.onchange=r=>{t.categoryDraft=r.target.value});const d=document.getElementById("col-featured-check");d&&(d.onchange=r=>{t.featuredDraft=!!r.target.checked});const p=document.getElementById("btn-col-save-item");p&&(p.onclick=async()=>{const r=String(t.titleDraft||"").trim();if(!r){e.showToast("Vui l\xF2ng nh\u1EADp t\xEAn m\xF3n \u0111\u1ED3 s\u01B0u t\u1EADp.","warning"),document.getElementById("col-title-input")?.focus();return}if(!Array.isArray(t.imagesDraft)||t.imagesDraft.length===0){e.showToast("Vui l\xF2ng t\u1EA3i \xEDt nh\u1EA5t 1 \u1EA3nh hi\u1EC7n v\u1EADt tr\u01B0\u1EDBc khi \u0111\u0103ng.","warning");return}t.saving=!0,e.render();try{const a=t.categories.find(T=>T.id===t.categoryDraft)||t.categories[0],o=await e.apiFetch("/api/collections/save",{method:"POST",body:{id:t.editingId||"",title:r,category:a?.id||"dong-ho-co",categoryLabel:a?.label||"\u0110\u1ED3ng h\u1ED3 c\u1ED5",origin:t.originDraft,era:t.eraDraft,material:t.materialDraft,summary:t.summaryDraft,story:t.storyDraft,images:t.imagesDraft,featured:t.featuredDraft}});if(!o||!o.ok)throw new Error(o?.error||"Kh\xF4ng th\u1EC3 l\u01B0u m\xF3n \u0111\u1ED3 s\u01B0u t\u1EADp.");Array.isArray(o.categories)&&o.categories.length&&(t.categories=o.categories),Array.isArray(o.items)&&(t.items=o.items);const s=!!t.editingId;I(t),e.showToast(s?"\u0110\xE3 c\u1EADp nh\u1EADt m\xF3n \u0111\u1ED3 s\u01B0u t\u1EADp!":"\u0110\xE3 \u0111\u0103ng l\xEAn B\u1ED9 s\u01B0u t\u1EADp \u01B0a th\xEDch!","success")}catch(a){e.showToast(a?.message||"L\u1ED7i khi l\u01B0u b\u1ED9 s\u01B0u t\u1EADp.","error")}finally{t.saving=!1,e.render()}});const y=document.getElementById("btn-col-add-cat"),f=document.getElementById("col-new-cat-input"),b=async()=>{const r=String(t.newCategoryLabel||"").trim();if(!r){e.showToast("Vui l\xF2ng nh\u1EADp t\xEAn ch\u1EE7 \u0111\u1EC1 m\u1EDBi.","warning"),f?.focus();return}t.savingCategory=!0,e.render();try{const a=await e.apiFetch("/api/collections/categories/save",{method:"POST",body:{label:r}});if(!a||!a.ok)throw new Error(a?.error||"Kh\xF4ng th\u1EC3 th\xEAm ch\u1EE7 \u0111\u1EC1.");Array.isArray(a.categories)&&(t.categories=a.categories),Array.isArray(a.items)&&(t.items=a.items),a.category?.id&&(t.categoryDraft=a.category.id),t.newCategoryLabel="",e.showToast(`\u0110\xE3 th\xEAm ch\u1EE7 \u0111\u1EC1 "${r}"!`,"success")}catch(a){e.showToast(a?.message||"Kh\xF4ng th\u1EC3 th\xEAm ch\u1EE7 \u0111\u1EC1.","error")}finally{t.savingCategory=!1,e.render()}};y&&(y.onclick=b),f&&(f.onkeydown=r=>{r.key==="Enter"&&(r.preventDefault(),b())}),document.querySelectorAll("[data-col-rename-cat]").forEach(r=>{r.onclick=()=>{const a=r.getAttribute("data-col-rename-cat")||"",o=t.categories.find(s=>s.id===a);o&&(t.renamingCategoryId=o.id,t.renamingCategoryLabel=o.label,e.render(),setTimeout(()=>document.getElementById("col-rename-cat-input")?.focus(),0))}});const v=document.getElementById("col-rename-cat-input");v&&(v.oninput=r=>{t.renamingCategoryLabel=r.target.value});const k=document.getElementById("btn-col-cancel-rename-cat");k&&(k.onclick=()=>{t.renamingCategoryId="",t.renamingCategoryLabel="",e.render()});const P=document.getElementById("btn-col-save-rename-cat");P&&(P.onclick=async()=>{const r=String(t.renamingCategoryLabel||"").trim();if(!(!r||!t.renamingCategoryId)){t.savingCategory=!0,e.render();try{const a=await e.apiFetch("/api/collections/categories/save",{method:"POST",body:{id:t.renamingCategoryId,label:r}});if(!a||!a.ok)throw new Error(a?.error||"Kh\xF4ng th\u1EC3 \u0111\u1ED5i t\xEAn ch\u1EE7 \u0111\u1EC1.");Array.isArray(a.categories)&&(t.categories=a.categories),Array.isArray(a.items)&&(t.items=a.items),t.renamingCategoryId="",t.renamingCategoryLabel="",e.showToast("\u0110\xE3 c\u1EADp nh\u1EADt t\xEAn ch\u1EE7 \u0111\u1EC1.","success")}catch(a){e.showToast(a?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ED5i t\xEAn ch\u1EE7 \u0111\u1EC1.","error")}finally{t.savingCategory=!1,e.render()}}}),document.querySelectorAll("[data-col-delete-cat]").forEach(r=>{r.onclick=async()=>{const a=r.getAttribute("data-col-delete-cat")||"",o=t.categories.find(s=>s.id===a);if(o&&$.confirm(`X\xF3a ch\u1EE7 \u0111\u1EC1 "${o.label}"? C\xE1c hi\u1EC7n v\u1EADt thu\u1ED9c ch\u1EE7 \u0111\u1EC1 n\xE0y s\u1EBD chuy\u1EC3n sang ch\u1EE7 \u0111\u1EC1 c\xF2n l\u1EA1i.`))try{const s=await e.apiFetch("/api/collections/categories/delete",{method:"POST",body:{id:a}});if(!s||!s.ok)throw new Error(s?.error||"Kh\xF4ng th\u1EC3 x\xF3a ch\u1EE7 \u0111\u1EC1.");Array.isArray(s.categories)&&(t.categories=s.categories),Array.isArray(s.items)&&(t.items=s.items),t.filterCategory===a&&(t.filterCategory="all"),t.categoryDraft===a&&t.categories[0]&&(t.categoryDraft=t.categories[0].id),e.showToast("\u0110\xE3 x\xF3a ch\u1EE7 \u0111\u1EC1.","info"),e.render()}catch(s){e.showToast(s?.message||"Kh\xF4ng th\u1EC3 x\xF3a ch\u1EE7 \u0111\u1EC1.","error")}}});const N=document.getElementById("col-list-filter-cat");N&&(N.onchange=r=>{t.filterCategory=r.target.value||"all",e.render()});const j=document.getElementById("col-list-search");j&&(j.oninput=r=>{t.searchQuery=r.target.value,e.render(),setTimeout(()=>{const a=document.getElementById("col-list-search");if(a){a.focus();const o=a.value.length;try{a.setSelectionRange(o,o)}catch{}}},0)}),document.querySelectorAll("[data-col-edit-item]").forEach(r=>{r.onclick=()=>{const a=r.getAttribute("data-col-edit-item"),o=t.items.find(s=>s.id===a);o&&(t.editingId=o.id,t.titleDraft=o.title||"",t.categoryDraft=o.category||t.categories[0]?.id||"dong-ho-co",t.originDraft=o.origin||"",t.eraDraft=o.era||"",t.materialDraft=o.material||"",t.summaryDraft=o.summary||"",t.storyDraft=o.story||"",t.imagesDraft=Array.isArray(o.images)?[...o.images]:o.cover?[o.cover]:[],t.featuredDraft=!!o.featured,e.render(),setTimeout(()=>{document.getElementById("coladmin-editor-panel")?.scrollIntoView({behavior:"smooth",block:"start"})},20))}}),document.querySelectorAll("[data-col-delete-item]").forEach(r=>{r.onclick=async()=>{const a=r.getAttribute("data-col-delete-item"),o=t.items.find(s=>s.id===a);if(o&&$.confirm(`X\xF3a hi\u1EC7n v\u1EADt "${o.title}" kh\u1ECFi B\u1ED9 s\u01B0u t\u1EADp \u01B0a th\xEDch?`))try{const s=await e.apiFetch("/api/collections/delete",{method:"POST",body:{id:a}});if(!s||!s.ok)throw new Error(s?.error||"Kh\xF4ng th\u1EC3 x\xF3a hi\u1EC7n v\u1EADt.");Array.isArray(s.categories)&&(t.categories=s.categories),Array.isArray(s.items)&&(t.items=s.items),t.editingId===a&&I(t),e.showToast("\u0110\xE3 x\xF3a hi\u1EC7n v\u1EADt kh\u1ECFi b\u1ED9 s\u01B0u t\u1EADp.","info"),e.render()}catch(s){e.showToast(s?.message||"L\u1ED7i khi x\xF3a hi\u1EC7n v\u1EADt.","error")}}})}$.MS_MAI_COLLECTIONS_STUDIO={createInitialState:E,render:R,bind:V}})(window);
