(function(Z){"use strict";const z=[{key:"today",label:"H\xF4m nay"},{key:"7d",label:"7 ng\xE0y"},{key:"30d",label:"30 ng\xE0y"}],X=[{key:"all",label:"T\u1EA5t c\u1EA3"},{key:"student",label:"H\u1ECDc sinh"},{key:"guest",label:"Kh\xE1ch"}],B={refresh:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"/></svg>',alert:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" width="22" height="22" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"/></svg>'};let A=0;function I(){return{range:"7d",includeTeacher:!1,roleFilter:"all",logLimit:10,loading:!1,loadedOnce:!1,error:"",data:null}}function H(e){(!e.appState.analyticsStudio||typeof e.appState.analyticsStudio!="object")&&(e.appState.analyticsStudio=I());const t=e.appState.analyticsStudio;return["today","7d","30d"].includes(t.range)||(t.range="7d"),t.includeTeacher=!!t.includeTeacher,["all","student","guest"].includes(t.roleFilter)||(t.roleFilter="all"),(!Number.isFinite(t.logLimit)||t.logLimit<10)&&(t.logLimit=10),t.loading=!!t.loading,t.loadedOnce=!!t.loadedOnce,typeof t.error!="string"&&(t.error=""),t}function f(e,t){return e&&typeof e.escapeHtml=="function"?e.escapeHtml(t):String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function d(e){const t=Number(e);return Number.isFinite(t)&&t>=0?Math.round(t):0}function c(e){try{return d(e).toLocaleString("vi-VN")}catch{return String(d(e))}}function Y(e){return e==="today"?"Trong ng\xE0y h\xF4m nay":e==="30d"?"30 ng\xE0y qua":"7 ng\xE0y qua"}function j(e){const t=String(e||"").trim();if(!t||t==="/"||t==="/index.html")return"Trang ch\u1EE7";const s=t.replace(/\/+$/,"").replace(/\.html$/i,"");return s==="/lop-hoc"?"C\u1ED5ng l\u1EDBp h\u1ECDc":s==="/tai-lieu"?"T\u1EF1 h\u1ECDc \xB7 Kho Tr\xF2 ch\u01A1i":s==="/khoa-hoc"?"Kh\xF3a h\u1ECDc":s==="/bo-suu-tap"?"B\u1ED9 s\u01B0u t\u1EADp \u01B0a th\xEDch":s==="/kham-pha"?"Kh\xE1m ph\xE1":s==="/tu-hoc"?"T\xE0i li\u1EC7u (PDF \xB7 Word \xB7 \u1EA2nh)":s==="/goc-hoc-mo"||s==="/html-hub"||s==="/thu-vien"?"Th\u01B0 vi\u1EC7n HTML m\u1EDF":s==="/chinh-sach-bao-mat"?"Ch\xEDnh s\xE1ch b\u1EA3o m\u1EADt":s==="/dieu-khoan"?"\u0110i\u1EC1u kho\u1EA3n s\u1EED d\u1EE5ng":t}function J(e){const t=String(e||"").toLowerCase();return t==="mobile"?"\u0110i\u1EC7n tho\u1EA1i":t==="tablet"?"M\xE1y t\xEDnh b\u1EA3ng":t==="desktop"?"M\xE1y t\xEDnh":"Thi\u1EBFt b\u1ECB kh\xE1c"}function O(e){if(!e)return"";const t=new Date(e);if(Number.isNaN(t.getTime()))return"";const s=r=>String(r).padStart(2,"0");return`${s(t.getHours())}:${s(t.getMinutes())}`}function Q(e){if(!e)return"";const t=new Date(e);if(Number.isNaN(t.getTime()))return"";const s=Math.floor((Date.now()-t.getTime())/1e3);if(s<0)return"";if(s<60)return"V\u1EEBa xong";const r=Math.floor(s/60);if(r<60)return`${r} ph\xFAt tr\u01B0\u1EDBc`;const i=Math.floor(r/60);return i<24?`${i} gi\u1EDD tr\u01B0\u1EDBc`:`${Math.floor(i/24)} ng\xE0y tr\u01B0\u1EDBc`}function tt(e){const t=Math.max(1,d(e));if(t<=4)return 4;if(t<=10)return 10;if(t<=20)return 20;if(t<=30)return 30;const s=Math.pow(10,Math.floor(Math.log10(t))),r=t/s;let i=10;return r<=1.2?i=1.2:r<=1.5?i=1.5:r<=2?i=2:r<=3?i=3:r<=4?i=4:r<=5?i=5:r<=6?i=6:r<=8&&(i=8),Math.max(Math.ceil(i*s),t)}async function F(e,t={}){const s=H(e),r=++A;s.loading=!0,s.error="",t.silentRender||e.render();const i=`range=${encodeURIComponent(s.range)}&includeTeacher=${s.includeTeacher?"1":"0"}`;try{const n=await e.apiFetch(`/api/analytics/summary?${i}`);if(r!==A)return;s.loading=!1,s.loadedOnce=!0,!n||n.ok===!1?s.error=n&&n.error||"Kh\xF4ng th\u1EC3 t\u1EA3i d\u1EEF li\u1EC7u th\u1ED1ng k\xEA l\u01B0\u1EE3t truy c\u1EADp.":(s.error="",s.data=n)}catch(n){if(r!==A)return;s.loading=!1,s.loadedOnce=!0,s.error=n&&n.message||"M\u1EA5t k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7 khi t\u1EA3i th\u1ED1ng k\xEA."}e.appState.screen==="teacher"&&e.appState.teacherTab==="analytics"&&e.render()}function et(){return`
      <div class="trf-kpi-grid" aria-busy="true" aria-label="\u0110ang t\u1EA3i s\u1ED1 li\u1EC7u th\u1ED1ng k\xEA">
        <div class="trf-card trf-skel-card"><div class="vstats-skel vstats-skel-sm"></div><div class="vstats-skel vstats-skel-lg"></div><div class="vstats-skel vstats-skel-md"></div></div>
        <div class="trf-card trf-skel-card"><div class="vstats-skel vstats-skel-sm"></div><div class="vstats-skel vstats-skel-lg"></div><div class="vstats-skel vstats-skel-md"></div></div>
        <div class="trf-card trf-skel-card"><div class="vstats-skel vstats-skel-sm"></div><div class="vstats-skel vstats-skel-lg"></div><div class="vstats-skel vstats-skel-md"></div></div>
      </div>
      <div class="trf-card trf-skel-card">
        <div class="vstats-skel vstats-skel-md"></div>
        <div class="vstats-skel vstats-skel-chart"></div>
      </div>
    `}function E(e,t){return`
      <section class="trf-card trf-error-card" role="alert">
        <div class="trf-error-ic">${B.alert}</div>
        <div class="trf-error-body">
          <strong>Kh\xF4ng th\u1EC3 t\u1EA3i th\u1ED1ng k\xEA l\u01B0\u1EE3t truy c\u1EADp</strong>
          <p>${f(e,t||"\u0110\xE3 x\u1EA3y ra l\u1ED7i kh\xF4ng x\xE1c \u0111\u1ECBnh.")}</p>
        </div>
        <button type="button" id="vstats-retry-btn" class="trf-btn-crimson">Th\u1EED l\u1EA1i</button>
      </section>
    `}function st(e,t){const s=e||{},r=d(s.todayViews),i=d(s.todayUnique),n=d(s.rangeViews),u=d(s.rangeUnique),l=d(s.totalViews),b=d(s.itemOpens),a=d(s.studentViews),g=d(s.guestViews);return`
      <section class="trf-kpi-grid" aria-label="T\u1ED5ng quan l\u01B0\u1EE3t truy c\u1EADp">
        <article class="trf-kpi-card">
          <div class="trf-kpi-label">H\xF4m nay</div>
          <div class="trf-kpi-val-row">
            <strong class="trf-kpi-num">${c(r)}</strong>
            <span class="trf-kpi-unit">l\u01B0\u1EE3t xem</span>
          </div>
          <div class="trf-kpi-sub">${c(i)} ng\u01B0\u1EDDi</div>
        </article>

        <article class="trf-kpi-card">
          <div class="trf-kpi-label">${Y(t)}</div>
          <div class="trf-kpi-val-row">
            <strong class="trf-kpi-num">${c(n)}</strong>
            <span class="trf-kpi-unit">l\u01B0\u1EE3t xem</span>
          </div>
          <div class="trf-kpi-sub">${c(u)} ng\u01B0\u1EDDi \xB7 t\u1ED5ng t\u1EEB tr\u01B0\u1EDBc ${c(l)} l\u01B0\u1EE3t</div>
        </article>

        <article class="trf-kpi-card">
          <div class="trf-kpi-label">M\u1EDF t\xE0i li\u1EC7u &amp; tr\xF2 ch\u01A1i</div>
          <div class="trf-kpi-val-row">
            <strong class="trf-kpi-num">${c(b)}</strong>
            <span class="trf-kpi-unit">l\u01B0\u1EE3t m\u1EDF</span>
          </div>
          <div class="trf-kpi-sub">${c(a)} h\u1ECDc sinh \xB7 ${c(g)} kh\xE1ch</div>
        </article>
      </section>
    `}function rt(e,t){const s=Array.isArray(t)?t:[],r=s.reduce((p,y)=>Math.max(p,d(y?.views),d(y?.unique)),0);if(!(s.length>0&&r>0))return`
        <section class="trf-card trf-chart-card">
          <div class="trf-card-head">
            <h3 class="trf-card-title">L\u01B0\u1EE3t xem theo ng\xE0y</h3>
            <div class="trf-legend" aria-hidden="true">
              <span class="trf-legend-item"><i class="trf-legend-sq is-views"></i>L\u01B0\u1EE3t xem</span>
              <span class="trf-legend-item"><i class="trf-legend-sq is-users"></i>Ng\u01B0\u1EDDi xem</span>
            </div>
          </div>
          <div class="trf-empty-box">Ch\u01B0a c\xF3 l\u01B0\u1EE3t truy c\u1EADp n\xE0o trong kho\u1EA3ng th\u1EDDi gian n\xE0y.</div>
        </section>
      `;const n=1040,u=228,l=42,b=20,a=26,g=34,M=n-l-b,v=u-a-g,$=tt(r),S=[0,Math.round($/2),$],h=s.length,x=M/Math.max(1,h),w=h>18?2:5,m=Math.max(5,Math.min(18,(x*(h>18?.62:.34)-w)/2)),L=h<=10,o=h<=10?1:h<=16?2:Math.ceil(h/8),k=S.map(p=>{const y=a+v-p/$*v,T=Math.round(y*10)/10;return`
          <line x1="${l}" y1="${T}" x2="${n-b}" y2="${T}" class="trf-svg-grid${p===0?" is-base":""}" />
          <text x="${l-10}" y="${T+4}" text-anchor="end" class="trf-svg-ylabel">${f(e,c(p))}</text>
        `}).join(""),C=s.map((p,y)=>{const T=d(p?.views),N=d(p?.unique),K=String(p?.label||p?.day||"").trim(),q=l+x*y+x/2,D=q-w/2-m,P=q+w/2,R=T>0?Math.max(4,T/$*v):0,V=N>0?Math.max(4,N/$*v):0,_=a+v-R,U=a+v-V,W=y===h-1,ot=h<=10||y===0||W||y%o===0,ct=`${K}: ${c(T)} l\u01B0\u1EE3t xem \xB7 ${c(N)} ng\u01B0\u1EDDi xem`,G=Math.min(4,Math.floor(m/2));return`
          <g class="trf-bar-group">
            <title>${f(e,ct)}</title>
            ${R>0?`<rect x="${D.toFixed(1)}" y="${_.toFixed(1)}" width="${m.toFixed(1)}" height="${R.toFixed(1)}" rx="${G}" class="trf-bar-views" />`:""}
            ${V>0?`<rect x="${P.toFixed(1)}" y="${U.toFixed(1)}" width="${m.toFixed(1)}" height="${V.toFixed(1)}" rx="${G}" class="trf-bar-users" />`:""}
            ${L&&T>0?`<text x="${(D+m/2).toFixed(1)}" y="${Math.max(12,_-6).toFixed(1)}" text-anchor="middle" class="trf-svg-val">${f(e,c(T))}</text>`:""}
            ${L&&N>0?`<text x="${(P+m/2).toFixed(1)}" y="${Math.max(12,U-6).toFixed(1)}" text-anchor="middle" class="trf-svg-val is-user">${f(e,c(N))}</text>`:""}
            ${ot?`<text x="${q.toFixed(1)}" y="${u-10}" text-anchor="middle" class="trf-svg-xlabel${W?" is-today":""}">${f(e,K)}</text>`:""}
          </g>
        `}).join("");return`
      <section class="trf-card trf-chart-card">
        <div class="trf-card-head">
          <h3 class="trf-card-title">L\u01B0\u1EE3t xem theo ng\xE0y</h3>
          <div class="trf-legend" aria-hidden="true">
            <span class="trf-legend-item"><i class="trf-legend-sq is-views"></i>L\u01B0\u1EE3t xem</span>
            <span class="trf-legend-item"><i class="trf-legend-sq is-users"></i>Ng\u01B0\u1EDDi xem</span>
          </div>
        </div>
        <div class="trf-chart-wrap">
          <svg viewBox="0 0 ${n} ${u}" class="trf-chart-svg" role="img" aria-label="Bi\u1EC3u \u0111\u1ED3 l\u01B0\u1EE3t xem v\xE0 ng\u01B0\u1EDDi xem theo ng\xE0y">
            ${k}
            ${C}
          </svg>
        </div>
      </section>
    `}function it(e,t){const s=Array.isArray(t?.topPages)?t.topPages:[],r=s.reduce((o,k)=>Math.max(o,d(k?.views)),0)||1,i=s.length===0?'<tr><td colspan="3" class="trf-empty-cell">Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u trang \u0111\u01B0\u1EE3c xem.</td></tr>':s.slice(0,10).map(o=>{const k=String(o?.path||"/"),C=String(o?.label||"").trim()||j(k),p=d(o?.views),y=Math.max(p>0?4:0,Math.min(100,Math.round(p/r*100)));return`
                <tr>
                  <td class="trf-td-page">
                    <strong class="trf-page-name">${f(e,C)}</strong>
                    <span class="trf-page-path">${f(e,k)}</span>
                  </td>
                  <td class="trf-td-bar">
                    <div class="trf-inline-bar-wrap">
                      <span class="trf-inline-bar" style="width:${y}%"></span>
                      <strong class="trf-inline-num">${c(p)}</strong>
                    </div>
                  </td>
                  <td class="trf-td-num">${c(o?.unique)}</td>
                </tr>
              `}).join(""),n=Array.isArray(t?.topItems)?t.topItems:[],u=n.length===0?'<div class="trf-muted-note">Ch\u01B0a c\xF3 l\u01B0\u1EE3t m\u1EDF t\xE0i li\u1EC7u ho\u1EB7c tr\xF2 ch\u01A1i n\xE0o.</div>':n.slice(0,8).map(o=>{const k=String(o?.title||o?.itemId||"T\xE0i li\u1EC7u").trim(),C=/\.zip$/i.test(k);return`
                <div class="trf-item-row">
                  <span class="trf-type-badge ${C?"is-zip":"is-html"}">${C?"ZIP":"HTML"}</span>
                  <div class="trf-item-info">
                    <strong title="${f(e,k)}">${f(e,k)}</strong>
                  </div>
                  <span class="trf-item-stat"><b>${c(o?.opens)}</b> m\u1EDF \xB7 ${c(o?.unique)} ng\u01B0\u1EDDi</span>
                </div>
              `}).join(""),l=t?.devices||{},b=d(l.desktop),a=d(l.mobile),g=d(l.tablet),M=b+a+g,v=o=>M>0?Math.round(o/M*100):0,$=v(b),S=v(a),h=v(g),x=Array.isArray(t?.referrers)?t.referrers:[],w=x.length===0?'<span class="trf-muted-note">Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u</span>':x.slice(0,4).map(o=>`<span>${f(e,String(o?.source||"Tr\u1EF1c ti\u1EBFp").trim()||"Tr\u1EF1c ti\u1EBFp")} \xB7 <b>${c(o?.views)} l\u01B0\u1EE3t</b></span>`).join(""),m=Array.isArray(t?.locations)?t.locations:[],L=m.length===0?'<span class="trf-muted-note">Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u</span>':m.slice(0,4).map(o=>`<span>${f(e,String(o?.label||"Kh\xF4ng x\xE1c \u0111\u1ECBnh").trim())} \xB7 <b>${c(o?.views)}</b></span>`).join("");return`
      <section class="trf-insights-grid">
        <div class="trf-card trf-pages-card">
          <h3 class="trf-card-title trf-pad-title">Trang \u0111\u01B0\u1EE3c xem nhi\u1EC1u nh\u1EA5t</h3>
          <div class="trf-table-wrap">
            <table class="trf-table">
              <thead>
                <tr>
                  <th>Trang</th>
                  <th>L\u01B0\u1EE3t xem</th>
                  <th class="trf-th-right">Ng\u01B0\u1EDDi</th>
                </tr>
              </thead>
              <tbody>${i}</tbody>
            </table>
          </div>
        </div>

        <aside class="trf-side-stack">
          <section class="trf-card trf-side-card">
            <h3 class="trf-card-title">T\xE0i li\u1EC7u / tr\xF2 ch\u01A1i m\u1EDF nhi\u1EC1u nh\u1EA5t</h3>
            <div class="trf-items-list">${u}</div>
          </section>

          <section class="trf-card trf-side-card">
            <h3 class="trf-card-title">Ng\u01B0\u1EDDi xem d\xF9ng g\xEC \xB7 \u0111\u1EBFn t\u1EEB \u0111\xE2u</h3>

            <div class="trf-dev-block">
              <div class="trf-kv-head">
                <strong>Thi\u1EBFt b\u1ECB</strong>
                <span>${c(M)} l\u01B0\u1EE3t</span>
              </div>
              <div class="trf-stacked-bar" aria-hidden="true">
                ${$>0?`<span class="trf-sb-desk" style="width:${$}%"></span>`:""}
                ${S>0?`<span class="trf-sb-mob" style="width:${S}%"></span>`:""}
                ${h>0?`<span class="trf-sb-tab" style="width:${h}%"></span>`:""}
              </div>
              <div class="trf-dev-legend">
                <span>M\xE1y t\xEDnh <b>${$}%</b></span>
                <span>\u0110i\u1EC7n tho\u1EA1i <b>${S}%</b></span>
                <span>M\xE1y t\xEDnh b\u1EA3ng <b>${h}%</b></span>
              </div>
            </div>

            <div class="trf-divider"></div>

            <div class="trf-kv-row">
              <strong>Ngu\u1ED3n</strong>
              <div class="trf-kv-vals">${w}</div>
            </div>

            <div class="trf-divider"></div>

            <div class="trf-kv-row">
              <strong>Khu v\u1EF1c</strong>
              <div class="trf-kv-vals">${L}</div>
            </div>
          </section>
        </aside>
      </section>
    `}function at(e,t,s){const i=(Array.isArray(s?.recentVisits)?s.recentVisits:[]).filter(a=>{const g=String(a?.userRole||"").toLowerCase();return t.roleFilter==="student"?g==="student":t.roleFilter==="guest"?g!=="student"&&g!=="teacher":!0}),n=i.slice(0,t.logLimit),u=Math.max(0,i.length-n.length),l=X.map(a=>{const g=t.roleFilter===a.key;return`
        <button
          type="button"
          class="trf-seg-btn${g?" is-active":""}"
          data-vstats-role="${a.key}"
          aria-pressed="${g?"true":"false"}"
        >${a.label}</button>
      `}).join(""),b=n.length===0?'<tr><td colspan="4" class="trf-empty-cell">Ch\u01B0a c\xF3 l\u01B0\u1EE3t truy c\u1EADp n\xE0o kh\u1EDBp v\u1EDBi b\u1ED9 l\u1ECDc hi\u1EC7n t\u1EA1i.</td></tr>':n.map(a=>{const g=O(a?.visitedAt)||"\u2014",M=Q(a?.visitedAt),v=String(a?.userRole||"").toLowerCase(),$=String(a?.userName||"").trim(),S=String(a?.userClass||"").trim();let h='<span class="trf-role-pill is-guest">Kh\xE1ch</span>';v==="student"?h=`<span class="trf-role-pill is-student">${f(e,$||"H\u1ECDc sinh")}${S?` \xB7 ${f(e,S)}`:""}</span>`:v==="teacher"&&(h='<span class="trf-role-pill is-teacher">Gi\xE1o vi\xEAn</span>');const x=String(a?.eventType||"pageview").toLowerCase();let w="",m="";if(x==="item_open")w=`M\u1EDF: ${String(a?.itemTitle||a?.itemId||"T\xE0i li\u1EC7u / Tr\xF2 ch\u01A1i").trim()}`,m="T\u01B0\u01A1ng t\xE1c";else{const o=String(a?.path||"/").trim()||"/";w=String(a?.pageTitle||"").trim()||j(o),m=o}const L=[J(a?.deviceType),String(a?.browser||"").trim(),String(a?.referrer||"Tr\u1EF1c ti\u1EBFp").trim()||"Tr\u1EF1c ti\u1EBFp"].filter(Boolean).join(" \xB7 ");return`
                <tr>
                  <td class="trf-td-time">
                    <strong>${f(e,g)}</strong>
                    ${M?`<span>${f(e,M)}</span>`:""}
                  </td>
                  <td class="trf-td-who">${h}</td>
                  <td class="trf-td-visit-page">
                    <strong>${f(e,w)}</strong>
                    <span>${f(e,m)}</span>
                  </td>
                  <td class="trf-td-dev">${f(e,L)}</td>
                </tr>
              `}).join("");return`
      <section class="trf-card trf-log-card">
        <div class="trf-card-head trf-log-head">
          <h3 class="trf-card-title">L\u01B0\u1EE3t truy c\u1EADp g\u1EA7n \u0111\xE2y</h3>
          <div class="trf-seg" role="group" aria-label="L\u1ECDc theo \u0111\u1ED1i t\u01B0\u1EE3ng truy c\u1EADp">
            ${l}
          </div>
        </div>

        <div class="trf-table-wrap">
          <table class="trf-table trf-log-table">
            <thead>
              <tr>
                <th>Th\u1EDDi gian</th>
                <th>Ng\u01B0\u1EDDi xem</th>
                <th>Trang</th>
                <th>Thi\u1EBFt b\u1ECB \xB7 ngu\u1ED3n</th>
              </tr>
            </thead>
            <tbody>${b}</tbody>
          </table>
        </div>

        ${u>0?`
              <div class="trf-more-wrap">
                <button type="button" id="btn-trf-load-more" class="trf-more-btn">Xem th\xEAm ${c(u)} l\u01B0\u1EE3t</button>
              </div>
            `:""}
      </section>
    `}function nt(e){const t=H(e),s=t.data,r=d(s?.summary?.onlineNow),i=O(s?.generatedAt),n=z.map(l=>{const b=t.range===l.key;return`
        <button
          type="button"
          class="trf-seg-btn${b?" is-active":""}"
          data-vstats-range="${l.key}"
          aria-pressed="${b?"true":"false"}"
          ${t.loading?"disabled":""}
        >${l.label}</button>
      `}).join("");let u="";return!s&&(t.loading||!t.loadedOnce)?u=et():!s&&t.error?u=E(e,t.error):u=`
        ${t.error?E(e,t.error):""}
        <div class="trf-content${t.loading?" is-refreshing":""}">
          ${st(s?.summary,t.range)}
          ${rt(e,s?.dailySeries)}
          ${it(e,s)}
          ${at(e,t,s)}
        </div>
      `,`
      <div class="trf-shell" data-vstats-root="1">
        <header class="trf-header">
          <div class="trf-header-left">
            <div class="trf-title-row">
              <h1 class="trf-title">L\u01B0\u1EE3t truy c\u1EADp</h1>
              <span class="trf-live-pill" aria-live="polite">
                <span class="trf-live-dot" aria-hidden="true"></span>
                <span>${c(r)} ng\u01B0\u1EDDi \u0111ang xem</span>
              </span>
            </div>
            <p class="trf-sub">${i?`C\u1EADp nh\u1EADt l\xFAc ${f(e,i)} \xB7 `:""}${t.includeTeacher?"\u0111\xE3 t\xEDnh l\u01B0\u1EE3t c\u1EE7a c\xF4":"kh\xF4ng t\xEDnh l\u01B0\u1EE3t c\u1EE7a c\xF4"}</p>
          </div>

          <div class="trf-controls">
            <div class="trf-seg" role="group" aria-label="Kho\u1EA3ng th\u1EDDi gian th\u1ED1ng k\xEA">
              ${n}
            </div>

            <label class="trf-toggle-pill" for="vstats-include-teacher">
              <input
                type="checkbox"
                id="vstats-include-teacher"
                class="trf-toggle-inp"
                ${t.includeTeacher?"checked":""}
                ${t.loading?"disabled":""}
              />
              <span class="trf-switch" aria-hidden="true"><span class="trf-switch-thumb"></span></span>
              <span class="trf-toggle-text">T\xEDnh l\u01B0\u1EE3t c\u1EE7a c\xF4</span>
            </label>

            <button
              type="button"
              id="vstats-refresh-btn"
              class="trf-icon-refresh${t.loading?" is-spinning":""}"
              aria-label="L\xE0m m\u1EDBi th\u1ED1ng k\xEA"
              title="L\xE0m m\u1EDBi"
              ${t.loading?"disabled":""}
            >${B.refresh}</button>
          </div>
        </header>

        ${u}
      </div>
    `}function lt(e){const t=H(e);!t.loadedOnce&&!t.loading&&F(e,{silentRender:!0}),document.querySelectorAll("[data-vstats-range]").forEach(u=>{u.onclick=()=>{const l=u.getAttribute("data-vstats-range");!["today","7d","30d"].includes(l)||l===t.range||(t.range=l,t.logLimit=10,F(e))}});const s=document.getElementById("vstats-include-teacher");s&&(s.onchange=()=>{t.includeTeacher=!!s.checked,F(e)});const r=document.getElementById("vstats-refresh-btn");r&&(r.onclick=()=>{t.loading||F(e)});const i=document.getElementById("vstats-retry-btn");i&&(i.onclick=()=>{t.loading||F(e)}),document.querySelectorAll("[data-vstats-role]").forEach(u=>{u.onclick=()=>{const l=u.getAttribute("data-vstats-role");!["all","student","guest"].includes(l)||l===t.roleFilter||(t.roleFilter=l,t.logLimit=10,e.render())}});const n=document.getElementById("btn-trf-load-more");n&&(n.onclick=()=>{t.logLimit=(Number(t.logLimit)||10)+25,e.render()})}Z.MS_MAI_ANALYTICS_STUDIO={createInitialState:I,render:nt,bind:lt}})(window);
