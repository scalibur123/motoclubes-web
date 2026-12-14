let o=!1;function f(){if(o||typeof document>"u")return;o=!0;const e=document.createElement("style");e.setAttribute("data-mc-user-marker",""),e.textContent=`
    .mc-user-marker { position: relative; width: 40px; height: 40px; z-index: 5; pointer-events: none; }
    .mc-user-marker .mc-pulse {
      position: absolute; left: 50%; top: 50%; width: 24px; height: 24px;
      margin: -12px 0 0 -12px; border-radius: 9999px;
      background: #FF7A1A;
      animation: mc-user-pulse 1.8s ease-out infinite;
    }
    .mc-user-marker .mc-helmet {
      position: absolute; inset: 4px;
      filter: drop-shadow(0 1px 2px rgba(0,0,0,0.35));
    }
    /* CASCO-FLECHA-MOVIL-1 / CASCO-TAMANO-PANTALLA-1 (27-nov): solo el casco de navegar (con opciones). */
    .mc-user-marker .mc-casco-dentro { position: absolute; width: 40px; height: 40px; transform-origin: center; }
    .mc-user-marker .mc-flecha { position: absolute; left: 4px; top: 4px; width: 32px; height: 32px; display: none; overflow: visible;
      filter: drop-shadow(0 1px 2px rgba(0,0,0,0.35)); }
    .mc-user-marker.mc-con-flecha .mc-flecha { display: block; }
    /* 🆕 FLECHA-MOVIL-IGUAL-1 (5-dic): con «Flecha al navegar», la flecha de la pantalla de la moto en vez del casco (sin pulso ni flechita).
       La flecha, con \`mc-con-flecha\` (girada con \`--mc-giro\`); si no, un punto. FLECHA-SOLA-1: solo la flecha naranja, sin círculo, borde ni sombra. */
    .mc-user-marker .mc-flecha-nav { position: absolute; left: 4px; top: 4px; width: 32px; height: 32px; display: none; overflow: visible;
      transform: rotate(var(--mc-giro, 0deg)); transform-origin: 50% 50%; }
    .mc-user-marker.mc-modo-flecha .mc-flecha-nav { display: block; }
    .mc-user-marker.mc-modo-flecha .mc-helmet,
    .mc-user-marker.mc-modo-flecha .mc-pulse,
    .mc-user-marker.mc-modo-flecha .mc-flecha { display: none !important; }
    .mc-user-marker .mc-fn-flecha { display: none; }
    .mc-user-marker.mc-con-flecha .mc-fn-flecha { display: inline; }
    .mc-user-marker.mc-con-flecha .mc-fn-punto { display: none; }
    /* 🆕 CARRETERA-BAJO-CASCO-1 en el móvil (FLECHA-MOVIL-IGUAL-1): la carretera por la que vas, debajo, en blanco con borde oscuro. */
    .mc-user-marker .mc-via { position: absolute; left: 50%; transform: translateX(-50%); white-space: nowrap; display: none;
      font: 700 14px/1.15 -apple-system, "SF Pro Text", Roboto, "Helvetica Neue", Arial, sans-serif; color: #ffffff; letter-spacing: 0.2px;
      text-shadow: 0 0 2px #0b1220, 0 0 2px #0b1220, 0 0 3px #0b1220, 0 1px 2px #0b1220; }
    .mc-user-marker .mc-via.mc-via-si { display: block; }
    @keyframes mc-user-pulse {
      0%   { transform: scale(0.7); opacity: 0.9; }
      100% { transform: scale(2.1); opacity: 0; }
    }
  `,document.head.appendChild(e)}const h="M12 3.5c-4.7 0-8 3.5-8 8v3.2c0 1 .8 1.8 1.8 1.8H7v1.5c0 1 .8 1.8 1.8 1.8h6.4c1 0 1.8-.8 1.8-1.8V16.5h1.2c1 0 1.8-.8 1.8-1.8v-3.2c0-4.5-3.3-8-8-8z",p="M7 11.2c0-1.5 2.2-2.7 5-2.7s5 1.2 5 2.7v1.5c0 .4-.4.8-.9.8H7.9c-.5 0-.9-.4-.9-.8v-1.5z",u="M12 -4.86L18.6 2.22L12 -0.06L5.4 2.22Z",v=1.28,x="M12 1L20 22L12 17.4L4 22Z",A=1.25,g="#FF7A1A",y=4.5;function b(e,a,t=0){const c=a===null||a?"":' style="display:none"',s=a===null?"":a?' style="display:none"':"",n=Number.isFinite(t)?Math.round(t)%360:0,d=` transform="${n?`rotate(${n} 12 12) `:""}translate(12 12) scale(${A}) translate(-12 -12)"`;return`<path class="mc-fn-flecha" d="${x}" fill="${e}"${d}${c}/><circle class="mc-fn-punto" cx="12" cy="12" r="${y}" fill="${e}"${s}/>`}const k=18;function r(e){const a=Number.isFinite(e)&&e>0?e:1;return Math.round(14*Math.max(1,a/l)*10)/10}function i(e){const a=Number.isFinite(e)&&e>0?e:1;return Math.round(k*(32/24)*a*10)/10}const l=1.2;function L(e,a){return Math.min(m,Math.round(w(e,a)*l*100)/100)}const m=2.1;function w(e=typeof window<"u"?window.innerWidth:400,a=typeof window<"u"?window.innerHeight:800){const t=Math.min(e,a);return!Number.isFinite(t)||t<480?1:Math.min(1.75,Math.max(1,Math.round(t/400*100)/100))}function M(e){f();const a=document.createElement("div");a.className="mc-user-marker";const t=`<svg class="mc-flecha-nav" viewBox="0 0 24 24" width="32" height="32" aria-hidden="true">${b(g,null)}</svg>`;if(e?.modoFlecha&&a.classList.add("mc-modo-flecha","mc-con-flecha"),e&&(e.flecha!==void 0||e.escala!==void 0)){const c=Math.min(m,Math.max(1,Number(e.escala)||1)),s=40*c;a.style.width=`${s}px`,a.style.height=`${s}px`;const n=e.flecha?`<svg class="mc-flecha" viewBox="0 0 24 24" width="32" height="32" aria-hidden="true"><path
          class="mc-flecha-shape" d="${u}" fill="#FF7A1A" stroke="#ffffff" stroke-width="${v}" stroke-linejoin="round" /></svg>`:"";return a.innerHTML=`
    <div class="mc-casco-dentro" style="left:${(s-40)/2}px;top:${(s-40)/2}px;transform:scale(${c})">
      <div class="mc-pulse"></div>
      <svg class="mc-helmet" viewBox="0 0 24 24" width="32" height="32" aria-hidden="true">
        <path class="mc-helmet-shape" d="${h}" fill="#FF7A1A" stroke="#ffffff" stroke-width="1" />
        <path d="${p}" fill="rgba(15,23,42,0.78)" />
      </svg>
      ${n}
      ${t}
    </div>
    <div class="mc-via" style="top:${s/2+i(c)}px;font-size:${r(c)}px"></div>`,a}return a.innerHTML=`
    <div class="mc-pulse"></div>
    <svg class="mc-helmet" viewBox="0 0 24 24" width="32" height="32" aria-hidden="true">
      <path class="mc-helmet-shape"
        d="M12 3.5c-4.7 0-8 3.5-8 8v3.2c0 1 .8 1.8 1.8 1.8H7v1.5c0 1 .8 1.8 1.8 1.8h6.4c1 0 1.8-.8 1.8-1.8V16.5h1.2c1 0 1.8-.8 1.8-1.8v-3.2c0-4.5-3.3-8-8-8z"
        fill="#FF7A1A" stroke="#ffffff" stroke-width="1" />
      <path
        d="M7 11.2c0-1.5 2.2-2.7 5-2.7s5 1.2 5 2.7v1.5c0 .4-.4.8-.9.8H7.9c-.5 0-.9-.4-.9-.8v-1.5z"
        fill="rgba(15,23,42,0.78)" />
    </svg>
    ${t}
    <div class="mc-via" style="top:${20+i(1)}px;font-size:${r(1)}px"></div>
  `,a}function C(e,a){try{e?.classList.toggle("mc-modo-flecha",a),a&&e?.classList.add("mc-con-flecha")}catch{}}function F(e,a){try{const t=e?.querySelector(".mc-via");if(!t)return;const c=String(a??"");t.textContent!==c&&(t.textContent=c),t.classList.toggle("mc-via-si",c.length>0)}catch{}}function $(e,a){try{if(!e)return;const t=a!=null&&Number.isFinite(a);e.classList.toggle("mc-con-flecha",t);const c=e.querySelector(".mc-flecha-nav");c&&c.style.setProperty("--mc-giro",t?`${Math.round((a%360+360)%360)}deg`:"0deg")}catch{}}export{h as C,m as E,u as F,g as N,p as V,v as a,i as b,M as c,L as d,w as e,C as f,$ as g,r as l,F as p,b as t};
