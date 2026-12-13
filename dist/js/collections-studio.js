(function($){"use strict";const C=[{id:"dong-ho-co",label:"Đồng hồ cổ",count:0}],O=[["like","👍"],["love","❤️"],["haha","😂"],["wow","😮"],["sad","😢"],["angry","😡"],["dislike","👎"]];let A=0;function E(){return{loading:!1,loadedOnce:!1,error:"",saving:!1,uploadingPhotos:!1,uploadProgressText:"",categories:C.map(e=>({...e})),items:[],reactions:{},editingId:"",titleDraft:"",categoryDraft:"dong-ho-co",originDraft:"",eraDraft:"",materialDraft:"",summaryDraft:"",storyDraft:"",imagesDraft:[],featuredDraft:!1,newCategoryLabel:"",renamingCategoryId:"",renamingCategoryLabel:"",savingCategory:!1,filterCategory:"all",searchQuery:""}}function D(e){(!e.appState.collectionsStudio||typeof e.appState.collectionsStudio!="object")&&(e.appState.collectionsStudio=E());const t=e.appState.collectionsStudio;return(!Array.isArray(t.categories)||t.categories.length===0)&&(t.categories=C.map(i=>({...i}))),Array.isArray(t.items)||(t.items=[]),Array.isArray(t.imagesDraft)||(t.imagesDraft=[]),(!t.reactions||typeof t.reactions!="object")&&(t.reactions={}),!t.categoryDraft&&t.categories.length>0&&(t.categoryDraft=t.categories[0].id),t}function d(e,t){return e&&typeof e.escapeHtml=="function"?e.escapeHtml(t):String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function S(e){return String(e||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").trim()}function I(e){e.editingId="",e.titleDraft="",e.categoryDraft=e.categories.some(t=>t.id==="dong-ho-co")?"dong-ho-co":e.categories[0]?.id||"dong-ho-co",e.originDraft="",e.eraDraft="",e.materialDraft="",e.summaryDraft="",e.storyDraft="",e.imagesDraft=[],e.featuredDraft=!1}function K(e){return new Promise((t,i)=>{const u=new FileReader;u.onerror=()=>i(new Error("Không thể đọc file ảnh đã chọn.")),u.onload=()=>{const l=String(u.result||""),m=new Image;m.onerror=()=>i(new Error("File ảnh không hợp lệ hoặc bị hỏng.")),m.onload=()=>{try{const p=m.naturalWidth||1600,n=m.naturalHeight||1600,c=Math.min(1,1600/p,1600/n),h=Math.max(1,Math.round(p*c)),y=Math.max(1,Math.round(n*c)),f=document.createElement("canvas");f.width=h,f.height=y;const b=f.getContext("2d");if(!b){t({dataUrl:l,filename:e.name||"collection.jpg"});return}b.drawImage(m,0,0,h,y);const v=f.toDataURL("image/webp",.86);if(v.startsWith("data:image/webp")){t({dataUrl:v,filename:"collection-photo.webp"});return}const k=f.toDataURL("image/jpeg",.88);t({dataUrl:k,filename:"collection-photo.jpg"})}catch{t({dataUrl:l,filename:e.name||"collection.jpg"})}},m.src=l},u.readAsDataURL(e)})}async function B(e,t=!1){const i=D(e);if(i.loading&&!t)return;const u=++A;i.loading=!0,i.error="",e.render();try{const l=await e.apiFetch("/api/public/collections",{method:"GET"});if(u!==A)return;if(!l||!l.ok)throw new Error(l?.error||"Không thể tải dữ liệu bộ sưu tập.");i.categories=Array.isArray(l.categories)&&l.categories.length?l.categories:C.map(m=>({...m})),i.items=Array.isArray(l.items)?l.items:[],i.reactions=l.reactions&&typeof l.reactions=="object"?l.reactions:{},i.categories.some(m=>m.id===i.categoryDraft)||(i.categoryDraft=i.categories[0].id),i.loadedOnce=!0,i.loading=!1,i.error=""}catch(l){if(u!==A)return;i.loading=!1,i.loadedOnce=!0,i.error=l?.message||"Lỗi tải dữ liệu bộ sưu tập."}e.render()}function F(e){if(!e||typeof e!="object"||!e.total)return'<span class="coladmin-react-muted">Chưa có cảm xúc</span>';const t=[];for(const[i,u]of O){const l=Number(e[i]||0);l>0&&t.push(`<span class="coladmin-react-chip">${u} ${l}</span>`)}return t.join("")}function R(e){const t=D(e);!t.loadedOnce&&!t.loading&&setTimeout(()=>B(e,!1),0);const i=t.items.length,u=t.categories.length;let l=0;for(const n of t.items){const c=t.reactions[n.id];c&&Number(c.total)>0&&(l+=Number(c.total))}const m=S(t.searchQuery),g=t.items.filter(n=>t.filterCategory!=="all"&&n.category!==t.filterCategory?!1:m?S([n.title,n.categoryLabel,n.origin,n.era,n.material,n.summary,n.story].join(" ")).includes(m):!0),p=!!t.editingId;return`
      <div class="coladmin-wrap space-y-5">
        <div class="surface-panel p-5 sm:p-6">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 class="text-lg sm:text-xl font-extrabold text-ink-navy">Bộ sưu tập ưa thích</h2>
              <p class="text-xs sm:text-sm text-ink-muted mt-1">Đăng ảnh đồng hồ cổ &amp; kỷ vật kèm xuất xứ, niên đại và câu chuyện nguồn gốc lên trang công khai.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <a href="/bo-suu-tap" target="_blank" rel="noopener" class="mat-secondary-pill-btn">Xem trang Bộ sưu tập ↗</a>
              <button type="button" id="btn-col-refresh" class="mat-secondary-pill-btn cursor-pointer" ${t.loading?"disabled":""}>
                ${t.loading?"Đang tải...":"Làm mới"}
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
            <div class="coladmin-kpi">
              <span class="coladmin-kpi-label">Tổng hiện vật đã đăng</span>
              <strong class="coladmin-kpi-value">${i}</strong>
            </div>
            <div class="coladmin-kpi">
              <span class="coladmin-kpi-label">Chủ đề sưu tập</span>
              <strong class="coladmin-kpi-value">${u}</strong>
            </div>
            <div class="coladmin-kpi">
              <span class="coladmin-kpi-label">Tổng lượt thả cảm xúc</span>
              <strong class="coladmin-kpi-value">${l}</strong>
            </div>
          </div>
        </div>

        <div id="coladmin-editor-panel" class="surface-panel p-5 sm:p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 class="text-base sm:text-lg font-extrabold text-ink-navy">
                ${p?"Chỉnh sửa món đồ sưu tập":"Đăng món đồ sưu tập mới (VD: Đồng hồ cổ)"}
              </h3>
              <p class="text-xs text-ink-muted mt-0.5">Tải từ 1 đến 6 ảnh sắc nét, ảnh đầu tiên làm ảnh bìa trưng bày.</p>
            </div>
            ${p?'<button type="button" id="btn-col-cancel-edit" class="mat-secondary-pill-btn cursor-pointer">Hủy sửa &amp; Tạo mới</button>':""}
          </div>

          <div class="space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <label class="text-xs sm:text-sm font-bold text-ink-navy">
                Hình ảnh hiện vật (${t.imagesDraft.length}/6 ảnh) *
              </label>
              <button type="button" id="btn-col-pick-photos" class="btn-cobalt px-4 py-2 min-h-[40px] rounded-full text-xs font-bold cursor-pointer" ${t.uploadingPhotos||t.imagesDraft.length>=6?"disabled":""}>
                ${t.uploadingPhotos?d(e,t.uploadProgressText||"Đang tải ảnh..."):"+ Chọn ảnh từ máy / điện thoại"}
              </button>
              <input id="col-photo-input" type="file" accept="image/png,image/jpeg,image/webp,image/gif" multiple class="hidden" />
            </div>

            <div id="col-photo-dropzone" class="coladmin-dropzone">
              ${t.imagesDraft.length===0?`
                    <div class="coladmin-drop-empty">
                      <span class="text-2xl" aria-hidden="true">🕰️</span>
                      <div class="text-xs sm:text-sm font-bold text-ink-navy">Chưa có ảnh nào — bấm "+ Chọn ảnh" hoặc kéo thả ảnh vào đây</div>
                      <div class="text-xs text-ink-muted">Hỗ trợ PNG, JPG, WEBP (tối đa 6 ảnh mỗi hiện vật; hệ thống tự nén gọn cho nhanh).</div>
                    </div>
                  `:`
                    <div class="coladmin-photo-grid">
                      ${t.imagesDraft.map((n,c)=>`
                            <div class="coladmin-photo-tile${c===0?" is-cover":""}">
                              <img src="${d(e,n)}" alt="" class="coladmin-photo-img" />
                              ${c===0?'<span class="coladmin-cover-tag">Ảnh bìa</span>':""}
                              <div class="coladmin-photo-actions">
                                ${c>0?`<button type="button" data-col-set-cover="${c}" class="coladmin-photo-btn" title="Đặt làm ảnh bìa">Bìa</button>`:""}
                                ${c>0?`<button type="button" data-col-move-img="${c}:-1" class="coladmin-photo-btn" title="Đưa sang trái">←</button>`:""}
                                ${c<t.imagesDraft.length-1?`<button type="button" data-col-move-img="${c}:1" class="coladmin-photo-btn" title="Đưa sang phải">→</button>`:""}
                                <button type="button" data-col-remove-img="${c}" class="coladmin-photo-btn is-danger" title="Xóa ảnh này">✕</button>
                              </div>
                            </div>
                          `).join("")}
                    </div>
                  `}
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <label class="space-y-1">
              <span class="text-xs font-bold text-ink-navy block">Tên món đồ sưu tập *</span>
              <input id="col-title-input" type="text" value="${d(e,t.titleDraft)}" maxlength="160" placeholder="VD: Đồng hồ quả lắc ODO 36/8 Pháp" class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm" />
            </label>

            <label class="space-y-1">
              <span class="text-xs font-bold text-ink-navy block">Chủ đề bộ sưu tập</span>
              <select id="col-cat-select" class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm">
                ${t.categories.map(n=>`<option value="${d(e,n.id)}" ${t.categoryDraft===n.id?"selected":""}>${d(e,n.label)}</option>`).join("")}
              </select>
            </label>

            <label class="space-y-1">
              <span class="text-xs font-bold text-ink-navy block">Xuất xứ / Quốc gia</span>
              <input id="col-origin-input" type="text" value="${d(e,t.originDraft)}" maxlength="120" placeholder="VD: Pháp (vùng Morez) / Đức / Thụy Sĩ" class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm" />
            </label>

            <label class="space-y-1">
              <span class="text-xs font-bold text-ink-navy block">Niên đại / Năm sản xuất</span>
              <input id="col-era-input" type="text" value="${d(e,t.eraDraft)}" maxlength="80" placeholder="VD: Thập niên 1930 · Khoảng năm 1955" class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm" />
            </label>
          </div>

          <label class="space-y-1 block">
            <span class="text-xs font-bold text-ink-navy block">Chất liệu / Bộ máy / Đặc điểm nổi bật</span>
            <input id="col-material-input" type="text" value="${d(e,t.materialDraft)}" maxlength="160" placeholder="VD: Vỏ gỗ sồi chạm khắc thủ công, máy cơ 8 gông đồng đánh chuông Westminster" class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm" />
          </label>

          <label class="space-y-1 block">
            <span class="text-xs font-bold text-ink-navy block">Giới thiệu ngắn trên thẻ trưng bày</span>
            <input id="col-summary-input" type="text" value="${d(e,t.summaryDraft)}" maxlength="320" placeholder="1–2 câu tóm tắt điểm đặc biệt của món đồ (không bắt buộc)..." class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm" />
          </label>

          <label class="space-y-1 block">
            <span class="text-xs font-bold text-ink-navy block">Câu chuyện &amp; Nguồn gốc chi tiết</span>
            <textarea id="col-story-input" rows="5" maxlength="8000" placeholder="Kể về nguồn gốc lịch sử, hãng chế tác, âm thanh hoặc kỷ niệm khi cô sưu tầm được hiện vật này..." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm leading-relaxed">${d(e,t.storyDraft)}</textarea>
          </label>

          <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
            <label class="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-ink-navy cursor-pointer">
              <input id="col-featured-check" type="checkbox" ${t.featuredDraft?"checked":""} class="w-4 h-4 rounded" />
              <span>★ Ghim lên vị trí nổi bật đầu bộ sưu tập</span>
            </label>

            <div class="flex flex-wrap items-center gap-2">
              <button type="button" id="btn-col-save-item" class="btn-cobalt px-6 py-2.5 min-h-[44px] rounded-full text-xs sm:text-sm font-bold cursor-pointer" ${t.saving||t.uploadingPhotos?"disabled":""}>
                ${t.saving?"Đang lưu...":p?"Lưu thay đổi":"Đăng lên Bộ sưu tập"}
              </button>
            </div>
          </div>
        </div>

        <div class="surface-panel p-5 sm:p-6 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-sm sm:text-base font-extrabold text-ink-navy">Quản lý chủ đề sưu tập (${u})</h3>
              <p class="text-xs text-ink-muted">Ngoài "Đồng hồ cổ", cô có thể tạo thêm chủ đề khác (VD: Gốm sứ, Sách cổ, Tem thư...).</p>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row gap-2">
            <input id="col-new-cat-input" type="text" value="${d(e,t.newCategoryLabel)}" maxlength="60" placeholder="Tên chủ đề mới (VD: Đồ gốm xưa)..." class="flex-1 px-3.5 py-2 min-h-[42px] rounded-xl border border-slate-200 bg-white text-sm" />
            <button type="button" id="btn-col-add-cat" class="btn-cobalt px-5 py-2 min-h-[42px] rounded-full text-xs font-bold shrink-0 cursor-pointer" ${t.savingCategory?"disabled":""}>
              + Thêm chủ đề
            </button>
          </div>

          <div class="flex flex-wrap gap-2 pt-1">
            ${t.categories.map(n=>t.renamingCategoryId===n.id?`
                    <div class="coladmin-cat-chip is-editing">
                      <input id="col-rename-cat-input" type="text" value="${d(e,t.renamingCategoryLabel)}" maxlength="60" class="px-2 py-1 text-xs rounded-lg border border-slate-300 bg-white" />
                      <button type="button" id="btn-col-save-rename-cat" class="text-xs font-bold text-cobalt cursor-pointer">Lưu</button>
                      <button type="button" id="btn-col-cancel-rename-cat" class="text-xs font-semibold text-ink-muted cursor-pointer">Hủy</button>
                    </div>
                  `:`
                  <div class="coladmin-cat-chip">
                    <span class="font-bold text-ink-navy">${d(e,n.label)}</span>
                    <span class="coladmin-cat-count">${Number(n.count||0)}</span>
                    <button type="button" data-col-rename-cat="${d(e,n.id)}" class="coladmin-cat-act cursor-pointer">Sửa</button>
                    ${t.categories.length>1?`<button type="button" data-col-delete-cat="${d(e,n.id)}" class="coladmin-cat-act is-danger cursor-pointer">Xóa</button>`:""}
                  </div>
                `).join("")}
          </div>
        </div>

        <div class="surface-panel p-5 sm:p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <h3 class="text-sm sm:text-base font-extrabold text-ink-navy">Danh sách hiện vật đã đăng (${i})</h3>
            <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <select id="col-list-filter-cat" class="px-3 py-2 min-h-[40px] rounded-xl border border-slate-200 bg-white text-xs sm:text-sm">
                <option value="all" ${t.filterCategory==="all"?"selected":""}>Tất cả chủ đề (${i})</option>
                ${t.categories.map(n=>`<option value="${d(e,n.id)}" ${t.filterCategory===n.id?"selected":""}>${d(e,n.label)} (${Number(n.count||0)})</option>`).join("")}
              </select>
              <input id="col-list-search" type="search" value="${d(e,t.searchQuery)}" placeholder="Tìm món đồ, xuất xứ..." class="flex-1 sm:w-52 px-3 py-2 min-h-[40px] rounded-xl border border-slate-200 bg-white text-xs sm:text-sm" />
            </div>
          </div>

          ${t.error?`<div class="p-3.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-800 text-xs font-semibold">${d(e,t.error)}</div>`:""}

          ${g.length===0?`
                <div class="p-6 text-center rounded-2xl border border-dashed border-slate-200 text-xs sm:text-sm text-ink-muted">
                  ${i===0?"Chưa có hiện vật nào. Cô hãy dùng khung phía trên để tải ảnh và viết nguồn gốc cho chiếc đồng hồ cổ đầu tiên nhé!":"Không tìm thấy hiện vật khớp với bộ lọc."}
                </div>
              `:`
                <div class="space-y-3">
                  ${g.map(n=>{const c=n.cover||Array.isArray(n.images)&&n.images[0]||"/assets/cover-speak-english.webp",h=Array.isArray(n.images)?n.images.length:1,y=F(t.reactions[n.id]);return`
                        <div class="coladmin-item-row">
                          <img src="${d(e,c)}" alt="" class="coladmin-item-thumb" />
                          <div class="coladmin-item-main">
                            <div class="flex flex-wrap items-center gap-2">
                              <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900">${d(e,n.categoryLabel||"Bộ sưu tập")}</span>
                              ${n.featured?'<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800">★ Tâm đắc</span>':""}
                              <span class="text-[11px] font-semibold text-ink-muted">📷 ${h} ảnh</span>
                              ${n.origin?`<span class="text-[11px] font-semibold text-ink-muted">· 🌍 ${d(e,n.origin)}</span>`:""}
                              ${n.era?`<span class="text-[11px] font-semibold text-ink-muted">· ⏳ ${d(e,n.era)}</span>`:""}
                            </div>
                            <div class="text-sm sm:text-base font-extrabold text-ink-navy mt-1">${d(e,n.title)}</div>
                            ${n.summary||n.story?`<p class="text-xs text-ink-muted line-clamp-2 mt-0.5">${d(e,n.summary||n.story.slice(0,160))}</p>`:""}
                            <div class="flex flex-wrap items-center gap-1.5 mt-2">${y}</div>
                          </div>
                          <div class="coladmin-item-actions">
                            <button type="button" data-col-edit-item="${d(e,n.id)}" class="mat-secondary-pill-btn cursor-pointer">Sửa</button>
                            <button type="button" data-col-delete-item="${d(e,n.id)}" class="mat-secondary-pill-btn is-danger cursor-pointer">Xóa</button>
                          </div>
                        </div>
                      `}).join("")}
                </div>
              `}
        </div>
      </div>
    `}async function L(e,t){const i=D(e),u=Array.from(t||[]).filter(g=>g&&g.type&&g.type.startsWith("image/"));if(u.length===0){e.showToast("Vui lòng chọn file ảnh (PNG, JPG, WEBP).","warning");return}const l=Math.max(0,6-i.imagesDraft.length);if(l<=0){e.showToast("Mỗi hiện vật tối đa 6 ảnh.","warning");return}const m=u.slice(0,l);u.length>l&&e.showToast(`Chỉ nhận thêm ${l} ảnh (tối đa 6 ảnh/món).`,"info"),i.uploadingPhotos=!0;for(let g=0;g<m.length;g+=1){i.uploadProgressText=`Đang tải ảnh ${g+1}/${m.length}...`,e.render();try{const{dataUrl:p,filename:n}=await K(m[g]),c=await e.apiFetch("/api/upload",{method:"POST",body:{filename:n,dataUrl:p}}),h=String(c?.url||"").trim();if(!c||!c.ok||!h)throw new Error(c?.error||"Không thể tải ảnh lên máy chủ.");i.imagesDraft.includes(h)||i.imagesDraft.push(h)}catch(p){e.showToast(p?.message||`Lỗi khi tải ảnh thứ ${g+1}.`,"error")}}i.uploadingPhotos=!1,i.uploadProgressText="",e.render()}function V(e){const t=D(e),i=document.getElementById("btn-col-refresh");i&&(i.onclick=()=>B(e,!0));const u=document.getElementById("btn-col-cancel-edit");u&&(u.onclick=()=>{I(t),e.render()});const l=document.getElementById("btn-col-pick-photos"),m=document.getElementById("col-photo-input");l&&m&&(l.onclick=()=>m.click(),m.onchange=()=>{m.files&&m.files.length>0&&(L(e,m.files),m.value="")});const g=document.getElementById("col-photo-dropzone");g&&(g.ondragover=r=>{r.preventDefault(),g.classList.add("is-dragover")},g.ondragleave=()=>g.classList.remove("is-dragover"),g.ondrop=r=>{r.preventDefault(),g.classList.remove("is-dragover"),r.dataTransfer?.files?.length&&L(e,r.dataTransfer.files)}),document.querySelectorAll("[data-col-set-cover]").forEach(r=>{r.onclick=()=>{const a=Number(r.getAttribute("data-col-set-cover"));if(Number.isInteger(a)&&a>0&&a<t.imagesDraft.length){const o=t.imagesDraft.splice(a,1)[0];t.imagesDraft.unshift(o),e.render()}}}),document.querySelectorAll("[data-col-move-img]").forEach(r=>{r.onclick=()=>{const[a,o]=String(r.getAttribute("data-col-move-img")||"").split(":"),s=Number(a),T=Number(o),x=s+T;if(Number.isInteger(s)&&Number.isInteger(x)&&s>=0&&x>=0&&s<t.imagesDraft.length&&x<t.imagesDraft.length){const w=[...t.imagesDraft],U=w[s];w[s]=w[x],w[x]=U,t.imagesDraft=w,e.render()}}}),document.querySelectorAll("[data-col-remove-img]").forEach(r=>{r.onclick=()=>{const a=Number(r.getAttribute("data-col-remove-img"));Number.isInteger(a)&&a>=0&&a<t.imagesDraft.length&&(t.imagesDraft.splice(a,1),e.render())}});const p=(r,a)=>{const o=document.getElementById(r);o&&(o.oninput=s=>{t[a]=s.target.value})};p("col-title-input","titleDraft"),p("col-origin-input","originDraft"),p("col-era-input","eraDraft"),p("col-material-input","materialDraft"),p("col-summary-input","summaryDraft"),p("col-story-input","storyDraft"),p("col-new-cat-input","newCategoryLabel");const n=document.getElementById("col-cat-select");n&&(n.onchange=r=>{t.categoryDraft=r.target.value});const c=document.getElementById("col-featured-check");c&&(c.onchange=r=>{t.featuredDraft=!!r.target.checked});const h=document.getElementById("btn-col-save-item");h&&(h.onclick=async()=>{const r=String(t.titleDraft||"").trim();if(!r){e.showToast("Vui lòng nhập tên món đồ sưu tập.","warning"),document.getElementById("col-title-input")?.focus();return}if(!Array.isArray(t.imagesDraft)||t.imagesDraft.length===0){e.showToast("Vui lòng tải ít nhất 1 ảnh hiện vật trước khi đăng.","warning");return}t.saving=!0,e.render();try{const a=t.categories.find(T=>T.id===t.categoryDraft)||t.categories[0],o=await e.apiFetch("/api/collections/save",{method:"POST",body:{id:t.editingId||"",title:r,category:a?.id||"dong-ho-co",categoryLabel:a?.label||"Đồng hồ cổ",origin:t.originDraft,era:t.eraDraft,material:t.materialDraft,summary:t.summaryDraft,story:t.storyDraft,images:t.imagesDraft,featured:t.featuredDraft}});if(!o||!o.ok)throw new Error(o?.error||"Không thể lưu món đồ sưu tập.");Array.isArray(o.categories)&&o.categories.length&&(t.categories=o.categories),Array.isArray(o.items)&&(t.items=o.items);const s=!!t.editingId;I(t),e.showToast(s?"Đã cập nhật món đồ sưu tập!":"Đã đăng lên Bộ sưu tập ưa thích!","success")}catch(a){e.showToast(a?.message||"Lỗi khi lưu bộ sưu tập.","error")}finally{t.saving=!1,e.render()}});const y=document.getElementById("btn-col-add-cat"),f=document.getElementById("col-new-cat-input"),b=async()=>{const r=String(t.newCategoryLabel||"").trim();if(!r){e.showToast("Vui lòng nhập tên chủ đề mới.","warning"),f?.focus();return}t.savingCategory=!0,e.render();try{const a=await e.apiFetch("/api/collections/categories/save",{method:"POST",body:{label:r}});if(!a||!a.ok)throw new Error(a?.error||"Không thể thêm chủ đề.");Array.isArray(a.categories)&&(t.categories=a.categories),Array.isArray(a.items)&&(t.items=a.items),a.category?.id&&(t.categoryDraft=a.category.id),t.newCategoryLabel="",e.showToast(`Đã thêm chủ đề "${r}"!`,"success")}catch(a){e.showToast(a?.message||"Không thể thêm chủ đề.","error")}finally{t.savingCategory=!1,e.render()}};y&&(y.onclick=b),f&&(f.onkeydown=r=>{r.key==="Enter"&&(r.preventDefault(),b())}),document.querySelectorAll("[data-col-rename-cat]").forEach(r=>{r.onclick=()=>{const a=r.getAttribute("data-col-rename-cat")||"",o=t.categories.find(s=>s.id===a);o&&(t.renamingCategoryId=o.id,t.renamingCategoryLabel=o.label,e.render(),setTimeout(()=>document.getElementById("col-rename-cat-input")?.focus(),0))}});const v=document.getElementById("col-rename-cat-input");v&&(v.oninput=r=>{t.renamingCategoryLabel=r.target.value});const k=document.getElementById("btn-col-cancel-rename-cat");k&&(k.onclick=()=>{t.renamingCategoryId="",t.renamingCategoryLabel="",e.render()});const P=document.getElementById("btn-col-save-rename-cat");P&&(P.onclick=async()=>{const r=String(t.renamingCategoryLabel||"").trim();if(!(!r||!t.renamingCategoryId)){t.savingCategory=!0,e.render();try{const a=await e.apiFetch("/api/collections/categories/save",{method:"POST",body:{id:t.renamingCategoryId,label:r}});if(!a||!a.ok)throw new Error(a?.error||"Không thể đổi tên chủ đề.");Array.isArray(a.categories)&&(t.categories=a.categories),Array.isArray(a.items)&&(t.items=a.items),t.renamingCategoryId="",t.renamingCategoryLabel="",e.showToast("Đã cập nhật tên chủ đề.","success")}catch(a){e.showToast(a?.message||"Không thể đổi tên chủ đề.","error")}finally{t.savingCategory=!1,e.render()}}}),document.querySelectorAll("[data-col-delete-cat]").forEach(r=>{r.onclick=async()=>{const a=r.getAttribute("data-col-delete-cat")||"",o=t.categories.find(s=>s.id===a);if(o&&$.confirm(`Xóa chủ đề "${o.label}"? Các hiện vật thuộc chủ đề này sẽ chuyển sang chủ đề còn lại.`))try{const s=await e.apiFetch("/api/collections/categories/delete",{method:"POST",body:{id:a}});if(!s||!s.ok)throw new Error(s?.error||"Không thể xóa chủ đề.");Array.isArray(s.categories)&&(t.categories=s.categories),Array.isArray(s.items)&&(t.items=s.items),t.filterCategory===a&&(t.filterCategory="all"),t.categoryDraft===a&&t.categories[0]&&(t.categoryDraft=t.categories[0].id),e.showToast("Đã xóa chủ đề.","info"),e.render()}catch(s){e.showToast(s?.message||"Không thể xóa chủ đề.","error")}}});const N=document.getElementById("col-list-filter-cat");N&&(N.onchange=r=>{t.filterCategory=r.target.value||"all",e.render()});const j=document.getElementById("col-list-search");j&&(j.oninput=r=>{t.searchQuery=r.target.value,e.render(),setTimeout(()=>{const a=document.getElementById("col-list-search");if(a){a.focus();const o=a.value.length;try{a.setSelectionRange(o,o)}catch{}}},0)}),document.querySelectorAll("[data-col-edit-item]").forEach(r=>{r.onclick=()=>{const a=r.getAttribute("data-col-edit-item"),o=t.items.find(s=>s.id===a);o&&(t.editingId=o.id,t.titleDraft=o.title||"",t.categoryDraft=o.category||t.categories[0]?.id||"dong-ho-co",t.originDraft=o.origin||"",t.eraDraft=o.era||"",t.materialDraft=o.material||"",t.summaryDraft=o.summary||"",t.storyDraft=o.story||"",t.imagesDraft=Array.isArray(o.images)?[...o.images]:o.cover?[o.cover]:[],t.featuredDraft=!!o.featured,e.render(),setTimeout(()=>{document.getElementById("coladmin-editor-panel")?.scrollIntoView({behavior:"smooth",block:"start"})},20))}}),document.querySelectorAll("[data-col-delete-item]").forEach(r=>{r.onclick=async()=>{const a=r.getAttribute("data-col-delete-item"),o=t.items.find(s=>s.id===a);if(o&&$.confirm(`Xóa hiện vật "${o.title}" khỏi Bộ sưu tập ưa thích?`))try{const s=await e.apiFetch("/api/collections/delete",{method:"POST",body:{id:a}});if(!s||!s.ok)throw new Error(s?.error||"Không thể xóa hiện vật.");Array.isArray(s.categories)&&(t.categories=s.categories),Array.isArray(s.items)&&(t.items=s.items),t.editingId===a&&I(t),e.showToast("Đã xóa hiện vật khỏi bộ sưu tập.","info"),e.render()}catch(s){e.showToast(s?.message||"Lỗi khi xóa hiện vật.","error")}}})}$.MS_MAI_COLLECTIONS_STUDIO={createInitialState:E,render:R,bind:V}})(window);
