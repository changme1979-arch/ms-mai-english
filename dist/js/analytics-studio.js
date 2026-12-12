(function(_){"use strict";const U=[{key:"today",label:"H\xF4m nay"},{key:"7d",label:"7 ng\xE0y"},{key:"30d",label:"30 ng\xE0y"}],W=[{key:"all",label:"T\u1EA5t c\u1EA3"},{key:"student",label:"H\u1ECDc sinh"},{key:"guest",label:"Kh\xE1ch"}],m={refresh:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="vstats-ic" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"/></svg>',pulse:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="vstats-ic" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12h3.5l2.25-6 4.5 12 2.25-6H21"/></svg>',calendar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="vstats-ic" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"/></svg>',chartBar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="vstats-ic" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"/></svg>',sparkles:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="vstats-ic" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z"/></svg>',mobile:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="vstats-ic-sm" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"/></svg>',desktop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="vstats-ic-sm" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0V12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 12V5.25"/></svg>',tablet:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="vstats-ic-sm" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5h3m-6.75 2.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-15a2.25 2.25 0 0 0-2.25-2.25H6.75A2.25 2.25 0 0 0 4.5 4.5v15a2.25 2.25 0 0 0 2.25 2.25Z"/></svg>',globe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="vstats-ic-sm" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918"/></svg>',pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="vstats-ic-sm" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"/></svg>',alert:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="vstats-ic-lg" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"/></svg>'};let B=0;function j(){return{range:"7d",includeTeacher:!1,roleFilter:"all",loading:!1,loadedOnce:!1,error:"",data:null}}function F(s){(!s.appState.analyticsStudio||typeof s.appState.analyticsStudio!="object")&&(s.appState.analyticsStudio=j());const t=s.appState.analyticsStudio;return["today","7d","30d"].includes(t.range)||(t.range="7d"),t.includeTeacher=!!t.includeTeacher,["all","student","guest"].includes(t.roleFilter)||(t.roleFilter="all"),t.loading=!!t.loading,t.loadedOnce=!!t.loadedOnce,typeof t.error!="string"&&(t.error=""),t}function d(s,t){return s&&typeof s.escapeHtml=="function"?s.escapeHtml(t):String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function u(s){const t=Number(s);return Number.isFinite(t)&&t>=0?Math.round(t):0}function l(s){try{return u(s).toLocaleString("vi-VN")}catch{return String(u(s))}}function H(s){return s==="today"?"H\xF4m nay":s==="30d"?"30 ng\xE0y":"7 ng\xE0y"}function q(s){const t=String(s||"").trim();if(!t||t==="/"||t==="/index.html")return"Trang ch\u1EE7";const a=t.replace(/\/+$/,"");return a==="/lop-hoc"?"C\u1ED5ng l\u1EDBp h\u1ECDc":a==="/goc-hoc-mo"||a==="/html-hub"||a==="/thu-vien"?"Th\u01B0 vi\u1EC7n HTML m\u1EDF":a==="/chinh-sach-bao-mat"?"Ch\xEDnh s\xE1ch b\u1EA3o m\u1EADt":a==="/dieu-khoan"?"\u0110i\u1EC1u kho\u1EA3n s\u1EED d\u1EE5ng":t}function G(s){const t=String(s||"").toLowerCase();return t==="mobile"?"\u0110i\u1EC7n tho\u1EA1i":t==="tablet"?"M\xE1y t\xEDnh b\u1EA3ng":t==="desktop"?"M\xE1y t\xEDnh":"Thi\u1EBFt b\u1ECB kh\xE1c"}function X(s){if(!s)return"";const t=new Date(s);if(Number.isNaN(t.getTime()))return String(s);const a=e=>String(e).padStart(2,"0");return`${a(t.getHours())}:${a(t.getMinutes())} ${a(t.getDate())}/${a(t.getMonth()+1)}`}function z(s){if(!s)return"";const t=new Date(s);if(Number.isNaN(t.getTime()))return"";const a=e=>String(e).padStart(2,"0");return`${a(t.getHours())}:${a(t.getMinutes())}:${a(t.getSeconds())}`}function Y(s){if(!s)return"";const t=new Date(s);if(Number.isNaN(t.getTime()))return"";const a=Math.floor((Date.now()-t.getTime())/1e3);if(a<0)return"";if(a<60)return"v\u1EEBa xong";const e=Math.floor(a/60);if(e<60)return`${e} ph\xFAt tr\u01B0\u1EDBc`;const i=Math.floor(e/60);return i<24?`${i} gi\u1EDD tr\u01B0\u1EDBc`:""}function J(s){const t=Math.max(1,u(s));if(t<=4)return 4;const a=Math.pow(10,Math.floor(Math.log10(t))),e=t/a;let i=10;e<=1.2?i=1.2:e<=1.5?i=1.5:e<=2?i=2:e<=2.5?i=2.5:e<=3?i=3:e<=4?i=4:e<=5?i=5:e<=6?i=6:e<=8&&(i=8);const n=Math.ceil(i*a);return Math.max(n,t)}async function x(s,t={}){const a=F(s),e=++B;a.loading=!0,a.error="",t.silentRender||s.render();const i=`range=${encodeURIComponent(a.range)}&includeTeacher=${a.includeTeacher?"1":"0"}`;try{const n=await s.apiFetch(`/api/analytics/summary?${i}`);if(e!==B)return;a.loading=!1,a.loadedOnce=!0,!n||n.ok===!1?a.error=n&&n.error||"Kh\xF4ng th\u1EC3 t\u1EA3i d\u1EEF li\u1EC7u th\u1ED1ng k\xEA l\u01B0\u1EE3t truy c\u1EADp.":(a.error="",a.data=n)}catch(n){if(e!==B)return;a.loading=!1,a.loadedOnce=!0,a.error=n&&n.message||"M\u1EA5t k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7 khi t\u1EA3i th\u1ED1ng k\xEA."}s.appState.screen==="teacher"&&s.appState.teacherTab==="analytics"&&s.render()}function Q(){return`
      <div class="vstats-kpi-grid" aria-busy="true" aria-label="\u0110ang t\u1EA3i s\u1ED1 li\u1EC7u th\u1ED1ng k\xEA">
        <div class="vstats-kpi-card vstats-skeleton-card"><div class="vstats-skel vstats-skel-sm"></div><div class="vstats-skel vstats-skel-lg"></div><div class="vstats-skel vstats-skel-md"></div></div>
        <div class="vstats-kpi-card vstats-skeleton-card"><div class="vstats-skel vstats-skel-sm"></div><div class="vstats-skel vstats-skel-lg"></div><div class="vstats-skel vstats-skel-md"></div></div>
        <div class="vstats-kpi-card vstats-skeleton-card"><div class="vstats-skel vstats-skel-sm"></div><div class="vstats-skel vstats-skel-lg"></div><div class="vstats-skel vstats-skel-md"></div></div>
        <div class="vstats-kpi-card vstats-skeleton-card"><div class="vstats-skel vstats-skel-sm"></div><div class="vstats-skel vstats-skel-lg"></div><div class="vstats-skel vstats-skel-md"></div></div>
      </div>
      <div class="vstats-card vstats-skeleton-block">
        <div class="vstats-skel vstats-skel-md"></div>
        <div class="vstats-skel vstats-skel-chart"></div>
      </div>
      <div class="vstats-insights-grid">
        <div class="vstats-card vstats-skeleton-block">
          <div class="vstats-skel vstats-skel-md"></div>
          <div class="vstats-skel vstats-skel-row"></div>
          <div class="vstats-skel vstats-skel-row"></div>
          <div class="vstats-skel vstats-skel-row"></div>
        </div>
        <div class="vstats-card vstats-skeleton-block">
          <div class="vstats-skel vstats-skel-md"></div>
          <div class="vstats-skel vstats-skel-row"></div>
          <div class="vstats-skel vstats-skel-row"></div>
          <div class="vstats-skel vstats-skel-row"></div>
        </div>
      </div>
    `}function I(s,t){return`
      <section class="vstats-card vstats-error-card" role="alert">
        <div class="vstats-error-icon">${m.alert}</div>
        <div class="vstats-error-body">
          <h3 class="vstats-error-title">Kh\xF4ng th\u1EC3 t\u1EA3i th\u1ED1ng k\xEA l\u01B0\u1EE3t truy c\u1EADp</h3>
          <p class="vstats-error-desc">${d(s,t||"\u0110\xE3 x\u1EA3y ra l\u1ED7i kh\xF4ng x\xE1c \u0111\u1ECBnh.")}</p>
        </div>
        <button type="button" id="vstats-retry-btn" class="vstats-btn-primary">
          ${m.refresh}
          <span>Th\u1EED l\u1EA1i</span>
        </button>
      </section>
    `}function tt(s,t){const a=s||{},e=u(a.onlineNow),i=u(a.todayViews),n=u(a.todayUnique),c=u(a.rangeViews),r=u(a.rangeUnique),v=u(a.totalViews),p=u(a.itemOpens),h=u(a.studentViews),y=u(a.guestViews);return`
      <section class="vstats-kpi-grid" aria-label="T\u1ED5ng quan l\u01B0\u1EE3t truy c\u1EADp">
        <article class="vstats-kpi-card vstats-kpi-live">
          <div class="vstats-kpi-top">
            <span class="vstats-kpi-label">\u0110ang xem (5 ph\xFAt)</span>
            <span class="vstats-kpi-ic vstats-kpi-ic-live">${m.pulse}</span>
          </div>
          <div class="vstats-kpi-val">${l(e)}</div>
          <div class="vstats-kpi-sub">${e>0?"Phi\xEAn \u0111ang ho\u1EA1t \u0111\u1ED9ng tr\u1EF1c ti\u1EBFp":"Ch\u01B0a c\xF3 phi\xEAn ho\u1EA1t \u0111\u1ED9ng ngay l\xFAc n\xE0y"}</div>
        </article>

        <article class="vstats-kpi-card vstats-kpi-today">
          <div class="vstats-kpi-top">
            <span class="vstats-kpi-label">H\xF4m nay</span>
            <span class="vstats-kpi-ic vstats-kpi-ic-primary">${m.calendar}</span>
          </div>
          <div class="vstats-kpi-val">${l(i)}</div>
          <div class="vstats-kpi-sub">${l(i)} l\u01B0\u1EE3t \xB7 ${l(n)} ng\u01B0\u1EDDi</div>
        </article>

        <article class="vstats-kpi-card vstats-kpi-range">
          <div class="vstats-kpi-top">
            <span class="vstats-kpi-label">Trong k\u1EF3 (${H(t)})</span>
            <span class="vstats-kpi-ic vstats-kpi-ic-sky">${m.chartBar}</span>
          </div>
          <div class="vstats-kpi-val">${l(c)}</div>
          <div class="vstats-kpi-sub">${l(r)} ng\u01B0\u1EDDi \xB7 T\u1ED5ng c\u1ED9ng: ${l(v)} l\u01B0\u1EE3t</div>
        </article>

        <article class="vstats-kpi-card vstats-kpi-items">
          <div class="vstats-kpi-top">
            <span class="vstats-kpi-label">M\u1EDF t\xE0i li\u1EC7u &amp; tr\xF2 ch\u01A1i</span>
            <span class="vstats-kpi-ic vstats-kpi-ic-amber">${m.sparkles}</span>
          </div>
          <div class="vstats-kpi-val">${l(p)}</div>
          <div class="vstats-kpi-sub">${l(p)} l\u01B0\u1EE3t m\u1EDF \xB7 ${l(h)} l\u01B0\u1EE3t HS / ${l(y)} l\u01B0\u1EE3t kh\xE1ch</div>
        </article>
      </section>
    `}function st(s,t,a){const e=Array.isArray(t)?t:[],i=e.reduce((w,$)=>Math.max(w,u($?.views),u($?.unique)),0);if(!(e.length>0&&i>0))return`
        <section class="vstats-card vstats-chart-card">
          <div class="vstats-card-head">
            <div>
              <h3 class="vstats-card-title">Xu h\u01B0\u1EDBng l\u01B0\u1EE3t xem theo ng\xE0y</h3>
              <p class="vstats-card-sub">Bi\u1EC3u \u0111\u1ED3 l\u01B0\u1EE3t xem v\xE0 ng\u01B0\u1EDDi truy c\u1EADp duy nh\u1EA5t (${H(a)})</p>
            </div>
          </div>
          <div class="vstats-empty-chart">
            <div class="vstats-empty-ic">${m.chartBar}</div>
            <p class="vstats-empty-text">Ch\u01B0a c\xF3 l\u01B0\u1EE3t truy c\u1EADp n\xE0o \u0111\u01B0\u1EE3c ghi nh\u1EADn trong kho\u1EA3ng th\u1EDDi gian n\xE0y.</p>
          </div>
        </section>
      `;const c=760,r=236,v=44,p=16,h=22,y=34,C=c-v-p,g=r-h-y,f=J(i),M=[0,Math.round(f/2),f],k=e.length,o=C/Math.max(1,k),b=Math.max(6,Math.min(34,o*(k>16?.62:.48))),A=Math.max(4,Math.round(b*.56)),ct=k<=10,D=k<=8?1:k<=15?2:Math.ceil(k/6),ot=M.map(w=>{const $=h+g-w/f*g,T=Math.round($*10)/10;return`
          <line x1="${v}" y1="${T}" x2="${c-p}" y2="${T}" class="vstats-svg-grid" />
          <text x="${v-8}" y="${T+4}" text-anchor="end" class="vstats-svg-ylabel">${d(s,l(w))}</text>
        `}).join(""),dt=e.map((w,$)=>{const T=u(w?.views),N=u(w?.unique),O=String(w?.label||w?.day||"").trim(),V=v+o*$+o/2,P=V-b/2,L=T>0?Math.max(3,T/f*g):0,E=h+g-L,R=N>0?Math.max(3,Math.min(L||g,N/f*g)):0,vt=h+g-R,ut=V-A/2,K=$===k-1,ht=!K&&k>10&&k-1-$<Math.max(2,Math.floor(D*.7)),pt=k<=8||$===0||K||$%D===0&&!ht,gt=`${O}: ${l(T)} l\u01B0\u1EE3t xem \xB7 ${l(N)} ng\u01B0\u1EDDi duy nh\u1EA5t`,Z=Math.min(5,Math.floor(b/3));return`
          <g class="vstats-bar-group">
            <title>${d(s,gt)}</title>
            <rect x="${(v+o*$).toFixed(1)}" y="${h}" width="${o.toFixed(1)}" height="${g}" class="vstats-bar-hit" />
            ${L>0?`<rect x="${P.toFixed(1)}" y="${E.toFixed(1)}" width="${b.toFixed(1)}" height="${L.toFixed(1)}" rx="${Z}" class="vstats-bar-views" />`:`<rect x="${P.toFixed(1)}" y="${(h+g-2).toFixed(1)}" width="${b.toFixed(1)}" height="2" rx="1" class="vstats-bar-zero" />`}
            ${R>0?`<rect x="${ut.toFixed(1)}" y="${vt.toFixed(1)}" width="${A.toFixed(1)}" height="${R.toFixed(1)}" rx="${Math.max(2,Z-1)}" class="vstats-bar-unique" />`:""}
            ${ct&&T>0?`<text x="${V.toFixed(1)}" y="${Math.max(12,E-6).toFixed(1)}" text-anchor="middle" class="vstats-svg-val">${d(s,l(T))}</text>`:""}
            ${pt?`<text x="${V.toFixed(1)}" y="${r-10}" text-anchor="middle" class="vstats-svg-xlabel">${d(s,O)}</text>`:""}
          </g>
        `}).join("");return`
      <section class="vstats-card vstats-chart-card">
        <div class="vstats-card-head">
          <div>
            <h3 class="vstats-card-title">Xu h\u01B0\u1EDBng l\u01B0\u1EE3t xem theo ng\xE0y</h3>
            <p class="vstats-card-sub">Di chu\u1ED9t l\xEAn t\u1EEBng c\u1ED9t \u0111\u1EC3 xem chi ti\u1EBFt ng\xE0y (${H(a)})</p>
          </div>
          <div class="vstats-chart-legend" aria-hidden="true">
            <span class="vstats-legend-item"><i class="vstats-legend-dot vstats-legend-views"></i>L\u01B0\u1EE3t xem</span>
            <span class="vstats-legend-item"><i class="vstats-legend-dot vstats-legend-unique"></i>Ng\u01B0\u1EDDi duy nh\u1EA5t</span>
          </div>
        </div>
        <div class="vstats-chart-wrap">
          <svg viewBox="0 0 ${c} ${r}" class="vstats-chart-svg" role="img" aria-label="Bi\u1EC3u \u0111\u1ED3 l\u01B0\u1EE3t truy c\u1EADp theo ng\xE0y">
            ${ot}
            ${dt}
          </svg>
        </div>
      </section>
    `}function S(s,t,a={}){if(!Array.isArray(t)||t.length===0)return`<div class="vstats-empty-inline">${d(s,a.emptyText||"Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u.")}</div>`;const e=t.reduce((n,c)=>Math.max(n,u(c.value)),0),i=a.totalDenom&&a.totalDenom>0?a.totalDenom:Math.max(1,e);return`
      <div class="vstats-rank-list">
        ${t.map((n,c)=>{const r=u(n.value),v=Math.max(r>0?4:0,Math.min(100,Math.round(r/i*100))),p=n.tone?` vstats-bar-fill-${n.tone}`:"";return`
              <div class="vstats-rank-row">
                <div class="vstats-rank-head">
                  <div class="vstats-rank-name-wrap">
                    ${a.ranked?`<span class="vstats-rank-idx">${c+1}</span>`:""}
                    ${n.icon?`<span class="vstats-rank-ic">${n.icon}</span>`:""}
                    <div class="vstats-rank-copy">
                      <div class="vstats-rank-name" title="${d(s,n.label)}">${d(s,n.label)}</div>
                      ${n.sub?`<div class="vstats-rank-sub" title="${d(s,n.sub)}">${d(s,n.sub)}</div>`:""}
                    </div>
                  </div>
                  <div class="vstats-rank-metric">
                    <span class="vstats-rank-count">${d(s,n.metricText||l(r))}</span>
                    ${n.metaText?`<span class="vstats-rank-meta">${d(s,n.metaText)}</span>`:""}
                  </div>
                </div>
                <div class="vstats-bar-track" aria-hidden="true">
                  <div class="vstats-bar-fill${p}" style="width:${v}%"></div>
                </div>
              </div>
            `}).join("")}
      </div>
    `}function at(s,t){const a=Array.isArray(t?.topPages)?t.topPages:[],e=a.slice(0,8).map(o=>{const b=String(o?.path||"/"),A=String(o?.label||"").trim()||q(b);return{label:A,sub:A!==b?b:"",value:u(o?.views),metricText:`${l(o?.views)} l\u01B0\u1EE3t`,metaText:`${l(o?.unique)} ng\u01B0\u1EDDi`,tone:"primary"}}),i=Array.isArray(t?.topItems)?t.topItems:[],n=i.slice(0,8).map(o=>({label:String(o?.title||o?.itemId||"T\xE0i li\u1EC7u kh\xF4ng t\xEAn").trim(),value:u(o?.opens),metricText:`${l(o?.opens)} m\u1EDF`,metaText:`${l(o?.unique)} ng\u01B0\u1EDDi`,tone:"amber"})),c=t?.devices||{},r=u(c.mobile),v=u(c.desktop),p=u(c.tablet),h=r+v+p,y=o=>h>0?`${Math.round(o/h*100)}%`:"0%",C=[{label:"\u0110i\u1EC7n tho\u1EA1i",icon:m.mobile,value:r,metricText:l(r),metaText:y(r),tone:"primary"},{label:"M\xE1y t\xEDnh",icon:m.desktop,value:v,metricText:l(v),metaText:y(v),tone:"ok"},{label:"M\xE1y t\xEDnh b\u1EA3ng",icon:m.tablet,value:p,metricText:l(p),metaText:y(p),tone:"amber"}],g=Array.isArray(t?.referrers)?t.referrers:[],f=g.slice(0,6).map(o=>({label:String(o?.source||"Tr\u1EF1c ti\u1EBFp").trim()||"Tr\u1EF1c ti\u1EBFp",icon:m.globe,value:u(o?.views),metricText:`${l(o?.views)} l\u01B0\u1EE3t`,tone:"primary"})),M=Array.isArray(t?.locations)?t.locations:[],k=M.slice(0,6).map(o=>({label:String(o?.label||"Kh\xF4ng x\xE1c \u0111\u1ECBnh").trim()||"Kh\xF4ng x\xE1c \u0111\u1ECBnh",icon:m.pin,value:u(o?.views),metricText:`${l(o?.views)} l\u01B0\u1EE3t`,tone:"ok"}));return`
      <section class="vstats-insights-grid">
        <div class="vstats-card vstats-insight-card">
          <div class="vstats-subblock">
            <div class="vstats-card-head vstats-card-head-tight">
              <h3 class="vstats-card-title">Trang \u0111\u01B0\u1EE3c xem nhi\u1EC1u nh\u1EA5t</h3>
              <span class="vstats-count-pill">${l(a.length)}</span>
            </div>
            ${S(s,e,{ranked:!0,emptyText:"Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u trang \u0111\u01B0\u1EE3c xem."})}
          </div>

          <div class="vstats-divider"></div>

          <div class="vstats-subblock">
            <div class="vstats-card-head vstats-card-head-tight">
              <h3 class="vstats-card-title">T\xE0i li\u1EC7u / Tr\xF2 ch\u01A1i m\u1EDF nhi\u1EC1u nh\u1EA5t</h3>
              <span class="vstats-count-pill">${l(i.length)}</span>
            </div>
            ${S(s,n,{ranked:!0,emptyText:"Ch\u01B0a c\xF3 l\u01B0\u1EE3t m\u1EDF t\xE0i li\u1EC7u ho\u1EB7c tr\xF2 ch\u01A1i n\xE0o."})}
          </div>
        </div>

        <div class="vstats-card vstats-insight-card">
          <div class="vstats-subblock">
            <div class="vstats-card-head vstats-card-head-tight">
              <h3 class="vstats-card-title">Thi\u1EBFt b\u1ECB</h3>
              <span class="vstats-count-pill">${l(h)} l\u01B0\u1EE3t</span>
            </div>
            ${S(s,C,{totalDenom:h||1,emptyText:"Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u thi\u1EBFt b\u1ECB."})}
          </div>

          <div class="vstats-divider"></div>

          <div class="vstats-subblock">
            <div class="vstats-card-head vstats-card-head-tight">
              <h3 class="vstats-card-title">Ngu\u1ED3n truy c\u1EADp</h3>
              <span class="vstats-count-pill">${l(g.length)}</span>
            </div>
            ${S(s,f,{emptyText:"Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u ngu\u1ED3n truy c\u1EADp."})}
          </div>

          <div class="vstats-divider"></div>

          <div class="vstats-subblock">
            <div class="vstats-card-head vstats-card-head-tight">
              <h3 class="vstats-card-title">Khu v\u1EF1c</h3>
              <span class="vstats-count-pill">${l(M.length)}</span>
            </div>
            ${S(s,k,{emptyText:"Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u khu v\u1EF1c."})}
          </div>
        </div>
      </section>
    `}function et(s,t){const a=String(t?.userRole||"").toLowerCase(),e=String(t?.userName||"").trim(),i=String(t?.userClass||"").trim();return a==="student"?`
        <div class="vstats-who">
          <span class="vstats-role-badge vstats-role-student">${d(s,e||"H\u1ECDc sinh")}</span>
          ${i?`<span class="vstats-class-pill">${d(s,i)}</span>`:""}
        </div>
      `:a==="teacher"?`
        <div class="vstats-who">
          <span class="vstats-role-badge vstats-role-teacher">Gi\xE1o vi\xEAn${e?` \xB7 ${d(s,e)}`:""}</span>
        </div>
      `:`
      <div class="vstats-who">
        <span class="vstats-role-badge vstats-role-guest">Kh\xE1ch v\xE3ng lai</span>
      </div>
    `}function it(s,t){if(String(t?.eventType||"pageview").toLowerCase()==="item_open"){const c=String(t?.itemTitle||t?.itemId||"T\xE0i li\u1EC7u / Tr\xF2 ch\u01A1i").trim();return`
        <div class="vstats-action">
          <span class="vstats-event-tag vstats-event-open">M\u1EDF</span>
          <span class="vstats-action-text" title="M\u1EDF: ${d(s,c)}">M\u1EDF: ${d(s,c)}</span>
        </div>
      `}const e=String(t?.path||"/").trim()||"/",i=String(t?.pageTitle||"").trim()||q(e),n=i!==e;return`
      <div class="vstats-action">
        <span class="vstats-event-tag vstats-event-page">Xem</span>
        <div class="vstats-action-copy">
          <span class="vstats-action-text" title="${d(s,i)}">${d(s,i)}</span>
          ${n?`<span class="vstats-action-path" title="${d(s,e)}">${d(s,e)}</span>`:""}
        </div>
      </div>
    `}function nt(s,t,a){const i=(Array.isArray(a?.recentVisits)?a.recentVisits:[]).filter(r=>{const v=String(r?.userRole||"").toLowerCase();return t.roleFilter==="student"?v==="student":t.roleFilter==="guest"?v!=="student"&&v!=="teacher":!0}),n=W.map(r=>{const v=t.roleFilter===r.key;return`
        <button
          type="button"
          class="vstats-pill-btn${v?" is-active":""}"
          data-vstats-role="${r.key}"
          aria-pressed="${v?"true":"false"}"
        >${r.label}</button>
      `}).join(""),c=i.length===0?'<div class="vstats-empty-inline vstats-empty-log">Ch\u01B0a c\xF3 l\u01B0\u1EE3t truy c\u1EADp n\xE0o kh\u1EDBp v\u1EDBi b\u1ED9 l\u1ECDc hi\u1EC7n t\u1EA1i.</div>':`
          <div class="vstats-log-list" role="list">
            ${i.map(r=>{const v=X(r?.visitedAt),p=Y(r?.visitedAt),h=G(r?.deviceType),y=String(r?.browser||"").trim(),C=y?`${h} \xB7 ${y}`:h,g=String(r?.referrer||"").trim(),f=String(r?.city||"").trim(),M=String(r?.country||"").trim(),o=[f,M].filter(Boolean).join(", ");return`
                  <article class="vstats-log-row" role="listitem">
                    <div class="vstats-log-main">
                      ${et(s,r)}
                      ${it(s,r)}
                    </div>
                    <div class="vstats-log-meta">
                      <span class="vstats-meta-chip vstats-meta-time" title="${d(s,v)}">
                        ${d(s,v||r?.dayKey||"\u2014")}${p?` <em>(${d(s,p)})</em>`:""}
                      </span>
                      <span class="vstats-meta-chip">${d(s,C)}</span>
                      ${g?`<span class="vstats-meta-chip">Ngu\u1ED3n: ${d(s,g)}</span>`:""}
                      ${o?`<span class="vstats-meta-chip">${d(s,o)}</span>`:""}
                    </div>
                  </article>
                `}).join("")}
          </div>
        `;return`
      <section class="vstats-card vstats-log-card">
        <div class="vstats-card-head vstats-log-head">
          <div class="vstats-log-title-wrap">
            <h3 class="vstats-card-title">L\u01B0\u1EE3t truy c\u1EADp g\u1EA7n \u0111\xE2y</h3>
            <span class="vstats-count-pill">${l(i.length)}</span>
          </div>
          <div class="vstats-pill-group" role="group" aria-label="L\u1ECDc theo \u0111\u1ED1i t\u01B0\u1EE3ng truy c\u1EADp">
            ${n}
          </div>
        </div>
        ${c}
      </section>
    `}function rt(s){const t=F(s),a=t.data,e=u(a?.summary?.onlineNow),i=z(a?.generatedAt),n=U.map(r=>{const v=t.range===r.key;return`
        <button
          type="button"
          class="vstats-pill-btn${v?" is-active":""}"
          data-vstats-range="${r.key}"
          aria-pressed="${v?"true":"false"}"
          ${t.loading?"disabled":""}
        >${r.label}</button>
      `}).join("");let c="";return!a&&(t.loading||!t.loadedOnce)?c=Q():!a&&t.error?c=I(s,t.error):c=`
        ${t.error?I(s,t.error):""}
        <div class="vstats-content-wrap${t.loading?" is-refreshing":""}">
          ${tt(a?.summary,t.range)}
          ${st(s,a?.dailySeries,t.range)}
          ${at(s,a)}
          ${nt(s,t,a)}
        </div>
      `,`
      <div class="accadmin-shell vstats-shell" data-vstats-root="1">
        <header class="vstats-header">
          <div class="vstats-header-left">
            <div class="vstats-title-row">
              <h2 class="vstats-title">Th\u1ED1ng k\xEA l\u01B0\u1EE3t truy c\u1EADp</h2>
              <span class="vstats-live-pill" aria-live="polite">
                <span class="vstats-live-dot" aria-hidden="true"></span>
                <span>${l(e)} \u0111ang xem</span>
              </span>
            </div>
            <p class="vstats-subtitle">
              Theo d\xF5i l\u01B0\u1EE3t xem trang, h\u1ECDc sinh \u0111ang ho\u1EA1t \u0111\u1ED9ng v\xE0 t\xE0i li\u1EC7u \u0111\u01B0\u1EE3c m\u1EDF nhi\u1EC1u nh\u1EA5t.${i?` <span class="vstats-updated-at">C\u1EADp nh\u1EADt l\xFAc ${d(s,i)}</span>`:""}
            </p>
          </div>

          <div class="vstats-controls">
            <div class="vstats-pill-group" role="group" aria-label="Kho\u1EA3ng th\u1EDDi gian th\u1ED1ng k\xEA">
              ${n}
            </div>

            <label class="vstats-toggle-label" for="vstats-include-teacher">
              <input
                type="checkbox"
                id="vstats-include-teacher"
                class="vstats-toggle-input"
                ${t.includeTeacher?"checked":""}
                ${t.loading?"disabled":""}
              />
              <span class="vstats-toggle-track" aria-hidden="true"></span>
              <span class="vstats-toggle-text">T\xEDnh c\u1EA3 l\u01B0\u1EE3t c\u1EE7a c\xF4</span>
            </label>

            <button
              type="button"
              id="vstats-refresh-btn"
              class="vstats-btn-secondary${t.loading?" is-spinning":""}"
              ${t.loading?"disabled":""}
            >
              ${m.refresh}
              <span>${t.loading?"\u0110ang t\u1EA3i...":"L\xE0m m\u1EDBi"}</span>
            </button>
          </div>
        </header>

        ${c}
      </div>
    `}function lt(s){const t=F(s);!t.loadedOnce&&!t.loading&&x(s,{silentRender:!0}),document.querySelectorAll("[data-vstats-range]").forEach(n=>{n.onclick=()=>{const c=n.getAttribute("data-vstats-range");!["today","7d","30d"].includes(c)||c===t.range||(t.range=c,x(s))}});const a=document.getElementById("vstats-include-teacher");a&&(a.onchange=()=>{t.includeTeacher=!!a.checked,x(s)});const e=document.getElementById("vstats-refresh-btn");e&&(e.onclick=()=>{t.loading||x(s)});const i=document.getElementById("vstats-retry-btn");i&&(i.onclick=()=>{t.loading||x(s)}),document.querySelectorAll("[data-vstats-role]").forEach(n=>{n.onclick=()=>{const c=n.getAttribute("data-vstats-role");!["all","student","guest"].includes(c)||c===t.roleFilter||(t.roleFilter=c,s.render())}})}_.MS_MAI_ANALYTICS_STUDIO={createInitialState:j,render:rt,bind:lt}})(window);
