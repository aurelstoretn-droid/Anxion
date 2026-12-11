import{W as He,S as Fe,P as Ne,A as ze,a as We,D as oe,b as Me,G as Le,I as re,M as ce,c as A,d as qe,e as Ye,T as le,f as Ve,O as Xe,C as Se,B as Ue,g as $e,h as Ke,i as _e,j as Ze,k as Je,l as Qe}from"./three-D4lw37hl.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const i of l.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function e(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function n(o){if(o.ep)return;o.ep=!0;const l=e(o);fetch(o.href,l)}})();function et(){const s=document.createElement("canvas");s.width=64,s.height=64;const r=s.getContext("2d"),e=r.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255, 255, 255, 1)"),e.addColorStop(.28,"rgba(255, 255, 255, 0.72)"),e.addColorStop(.65,"rgba(255, 255, 255, 0.16)"),e.addColorStop(1,"rgba(255, 255, 255, 0)"),r.fillStyle=e,r.fillRect(0,0,64,64);const n=new Je(s);return n.needsUpdate=!0,n}function tt(s,r){if(!s)return null;let e;try{e=new He({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return s.classList.add("webgl-fallback"),null}const n=window.matchMedia("(prefers-reduced-motion: reduce)").matches,o=new Fe,l=s.clientWidth||window.innerWidth,i=s.clientHeight||window.innerHeight,c=new Ne(42,l/i,.1,100);c.position.set(0,.1,l<768?9.2:7.4),e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.setSize(l,i),e.toneMapping=ze,e.toneMappingExposure=1.28,s.innerHTML="",s.appendChild(e.domElement);const p=new We(1777193,1.35);o.add(p);const a=new oe(16773606,2.4);a.position.set(5,6,6),o.add(a);const g=new oe(16735258,3.2);g.position.set(-5.5,-2.5,3.5),o.add(g);const v=new oe(7179263,.9);v.position.set(4,-5,-4),o.add(v);const b=new Me(16739115,5.5,14,1.6);b.position.set(2,1.5,4),o.add(b);const u=new Me(16735258,4.2,8,1.8);u.position.set(0,0,0),o.add(u);const t=new Le,f=d=>{t.position.x=d>=1024?1.55:0,t.position.y=d>=1024?.05:.45;const m=d<640?.78:d<1024?.9:1.04;t.scale.setScalar(m)};f(l),o.add(t);const h=new re(.72,2),y=new ce({color:16735258,emissive:16729344,emissiveIntensity:2.1,roughness:.25,metalness:.3,wireframe:!0}),w=new A(h,y);t.add(w);const x=new re(1.36,1),E=new qe({color:723984,metalness:.92,roughness:.2,clearcoat:1,clearcoatRoughness:.14,flatShading:!0,transparent:!0,opacity:.94}),R=new A(x,E);t.add(R);const Z=new re(1.44,1),O=new Ye({color:16735258,wireframe:!0,transparent:!0,opacity:.24}),S=new A(Z,O);t.add(S);const W=new ce({color:1777192,metalness:.96,roughness:.18}),B=new ce({color:16735258,emissive:16735258,emissiveIntensity:.85,metalness:.8,roughness:.25}),M=new A(new le(2.15,.022,16,128),W);M.rotation.set(Math.PI*.36,Math.PI*.12,0),t.add(M);const $=new A(new le(2.55,.015,16,128),W);$.rotation.set(-Math.PI*.28,Math.PI*.42,0),t.add($);const j=new A(new le(2.92,.01,12,140),B);j.rotation.set(Math.PI*.12,-Math.PI*.34,.4),t.add(j);const me=new Le,Te=new Ve(.036,10,10);for(let d=0;d<12;d++){const m=d/12*Math.PI*2,k=d%3===0,T=new A(Te,k?B:W);T.position.set(Math.cos(m)*2.15,Math.sin(m)*2.15,0),me.add(T)}M.add(me);const pe=[],Ae=new Xe(.11,0);for(let d=0;d<3;d++){const m=new A(Ae,d===0?B:E);pe.push({mesh:m,radius:2.3+d*.45,speed:.42+d*.18,phase:d*(Math.PI*2/3),tilt:(d-1)*.55}),t.add(m)}const J=950,q=new Float32Array(J*3),Y=new Float32Array(J*3),Be=new Se(10264749),Pe=new Se(16735258);for(let d=0;d<J;d++){const m=d*3,k=3.2+Math.random()*9.5,T=Math.random()*Math.PI*2,D=Math.acos(2*Math.random()-1);q[m]=k*Math.sin(D)*Math.cos(T),q[m+1]=k*Math.sin(D)*Math.sin(T)*.72,q[m+2]=k*Math.cos(D)-1.5;const G=Math.random()<.18?Pe:Be;Y[m]=G.r,Y[m+1]=G.g,Y[m+2]=G.b}const Q=new Ue;Q.setAttribute("position",new $e(q,3)),Q.setAttribute("color",new $e(Y,3));const De=new Ke({size:.065,map:et(),vertexColors:!0,transparent:!0,opacity:.72,depthWrite:!1,blending:_e}),ee=new Ze(Q,De);o.add(ee);let L="monolith",C=0,ge=!0,V=!1,te=0,ie=0,se=.18,X=-.32,H=se,P=X,U=0,K=0;const Ge=d=>{L=d,C=Math.max(C,.75)},Re=()=>{C=1},he=d=>{const m=s.getBoundingClientRect(),k=(d.clientX-m.left)/m.width*2-1,T=-((d.clientY-m.top)/m.height*2-1);if(U=Math.max(-1,Math.min(1,k)),K=Math.max(-1,Math.min(1,T)),V){const D=d.clientX-te,G=d.clientY-ie;X+=D*.0075,se+=G*.0075,te=d.clientX,ie=d.clientY}},fe=d=>{V=!0,te=d.clientX,ie=d.clientY,s.style.cursor="grabbing"},ve=()=>{V=!1,s.style.cursor="grab"};s.style.cursor="grab",s.addEventListener("pointermove",he),s.addEventListener("pointerdown",fe),window.addEventListener("pointerup",ve);const ye=new IntersectionObserver(d=>{var m;ge=((m=d[0])==null?void 0:m.isIntersecting)??!0},{threshold:.02});ye.observe(s);const be=()=>{const d=s.clientWidth||window.innerWidth,m=s.clientHeight||window.innerHeight;c.aspect=d/m,c.position.z=d<768?9.2:7.4,c.updateProjectionMatrix(),e.setSize(d,m),e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),f(d)};window.addEventListener("resize",be);const we=new Qe;let ke=0,xe=0;const Ee=()=>{if(ke=requestAnimationFrame(Ee),!ge)return;const d=Math.min(we.getDelta(),.05),m=we.elapsedTime;C=Math.max(0,C-d*1.4);const k=n?.15:L==="pulse"?1.55:1;!V&&!n&&(X+=d*.16*k),H+=(se+K*.24-H)*.06,P+=(X+U*.34-P)*.06;const T=L==="lattice"?.34:.94,D=L==="lattice"?.72:L==="pulse"?.42:.24,G=L==="lattice"?1.18:1.04+C*.12;E.opacity+=(T-E.opacity)*.08,O.opacity+=(D-O.opacity)*.08;const Oe=S.scale.x+(G-S.scale.x)*.08;S.scale.setScalar(Oe);const je=Math.sin(m*(L==="pulse"?3.2:1.7))*.06;w.scale.setScalar(1+je+C*.22),y.emissiveIntensity=(L==="pulse"?3.1:2)+C*2.4,u.intensity=(L==="pulse"?6.2:4)+C*4.5,R.rotation.set(H,P,Math.sin(m*.35)*.08),S.rotation.set(H*1.06,-P*.85,m*.08*k),w.rotation.set(-H,P*1.2,m*.24*k);const ae=L==="lattice"?1.14:1;M.scale.setScalar(M.scale.x+(ae-M.scale.x)*.08),$.scale.setScalar($.scale.x+(ae-$.scale.x)*.08),j.scale.setScalar(j.scale.x+(ae-j.scale.x)*.08),M.rotation.z=m*.28*k,M.rotation.x=Math.PI*.36+H*.35,$.rotation.z=-m*.21*k,$.rotation.y=Math.PI*.42+P*.35,j.rotation.z=m*.34*k,pe.forEach(I=>{const ne=m*I.speed*k+I.phase;I.mesh.position.set(Math.cos(ne)*I.radius,Math.sin(ne)*I.radius*Math.sin(I.tilt+.6),Math.sin(ne)*I.radius*Math.cos(I.tilt)),I.mesh.rotation.x+=d*1.2,I.mesh.rotation.y+=d*1.6}),b.position.x+=(U*4.2+1.2-b.position.x)*.08,b.position.y+=(K*3.2+.5-b.position.y)*.08,ee.rotation.y=m*.024*k+U*.08,ee.rotation.x=K*.05,e.render(o,c),r&&m-xe>.25&&(xe=m,r({azimuth:(P*180/Math.PI%360+360)%360,mode:L}))};return Ee(),{setMode:Ge,triggerBurst:Re,destroy:()=>{cancelAnimationFrame(ke),ye.disconnect(),window.removeEventListener("resize",be),s.removeEventListener("pointermove",he),s.removeEventListener("pointerdown",fe),window.removeEventListener("pointerup",ve),e.dispose()}}}function Ce(s){s&&s.querySelectorAll("[data-reveal]").forEach(r=>{r.style.transitionDelay="0ms",r.classList.add("is-visible")})}function it(){const s=document.querySelectorAll("[data-reveal]");if(!s.length)return;const r=new IntersectionObserver(e=>{e.forEach(n=>{if(n.isIntersecting){const o=n.target.getAttribute("data-delay")||"0";n.target.style.transitionDelay=`${o}ms`,n.target.classList.add("is-visible"),r.unobserve(n.target)}})},{threshold:.04,rootMargin:"0px 0px 100px 0px"});s.forEach(e=>r.observe(e))}function st(){const s=document.getElementById("custom-cursor");if(!s)return;const r=window.matchMedia("(hover: hover) and (pointer: fine)").matches,e=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(!r||e)return;let n=-100,o=-100,l=-100,i=-100;window.addEventListener("pointermove",a=>{n=a.clientX,o=a.clientY,s.classList.add("is-active")}),document.addEventListener("mouseleave",()=>{s.classList.remove("is-active")});const c="a, button, .project-card, .service-tab, .choice-chip, input, textarea";document.addEventListener("mouseover",a=>{a.target.closest(c)&&s.classList.add("is-hovering")}),document.addEventListener("mouseout",a=>{a.target.closest(c)&&s.classList.remove("is-hovering")});const p=()=>{l+=(n-l)*.18,i+=(o-i)*.18,s.style.left=`${l}px`,s.style.top=`${i}px`,requestAnimationFrame(p)};p()}function at(){const s=document.querySelectorAll("[data-count-target]");if(!s.length)return;const r=new IntersectionObserver(e=>{e.forEach(n=>{if(!n.isIntersecting)return;const o=n.target,l=parseFloat(o.dataset.countTarget||"0"),i=o.dataset.countSuffix||"",c=1200,p=performance.now(),a=g=>{const v=Math.min((g-p)/c,1),b=1-Math.pow(1-v,3),u=Math.round(l*b);o.innerHTML=`${u}<span>${i}</span>`,v<1&&requestAnimationFrame(a)};requestAnimationFrame(a),r.unobserve(o)})},{threshold:.45});s.forEach(e=>r.observe(e))}function nt(s){s&&s.addEventListener("pointermove",r=>{const e=r.target.closest(".project-card");if(!e)return;const n=e.getBoundingClientRect(),o=(r.clientX-n.left)/n.width*100,l=(r.clientY-n.top)/n.height*100;e.style.setProperty("--mouse-x",`${o}%`),e.style.setProperty("--mouse-y",`${l}%`)})}function F(s){const r=document.getElementById("toast-container");if(!r)return;const e=document.createElement("div");e.className="toast",e.setAttribute("role","status"),e.innerHTML=`<span class="toast-dot" aria-hidden="true"></span><span>${s}</span>`,r.appendChild(e),setTimeout(()=>{e.style.opacity="0",e.style.transform="translateY(8px)",e.style.transition="opacity 240ms ease, transform 240ms ease",setTimeout(()=>e.remove(),260)},3400)}function ot(){const s=document.getElementById("site-header"),r=document.getElementById("scroll-progress"),e=document.getElementById("menu-toggle"),n=document.getElementById("mobile-drawer"),o=document.querySelectorAll(".nav-link[data-section]"),l=document.querySelectorAll(".mobile-nav-link"),i=document.querySelectorAll("main section[id]"),c=a=>{!e||!n||(e.setAttribute("aria-expanded",String(a)),n.setAttribute("aria-hidden",String(!a)),n.classList.toggle("is-open",a),document.body.classList.toggle("menu-open",a))};e&&n&&(e.addEventListener("click",()=>{const a=e.getAttribute("aria-expanded")==="true";c(!a)}),l.forEach(a=>{a.addEventListener("click",()=>c(!1))}),document.addEventListener("keydown",a=>{a.key==="Escape"&&n.classList.contains("is-open")&&(c(!1),e.focus())}));const p=()=>{const a=window.scrollY;if(s&&s.classList.toggle("is-scrolled",a>24),r){const g=document.documentElement.scrollHeight-window.innerHeight,v=g>0?Math.min(a/g*100,100):0;r.style.width=`${v.toFixed(2)}%`}};if(window.addEventListener("scroll",p,{passive:!0}),p(),document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener("click",()=>{var v;const g=(v=a.getAttribute("href"))==null?void 0:v.slice(1);g&&Ce(document.getElementById(g))})}),i.length&&o.length){const a=new IntersectionObserver(g=>{g.forEach(v=>{if(v.isIntersecting){const b=v.target.id;o.forEach(u=>{u.classList.toggle("is-active",u.dataset.section===b)})}})},{rootMargin:"-38% 0px -52% 0px"});i.forEach(g=>a.observe(g))}}const N=[{id:"spatial-webgl",index:"01",name:"Spatial 3D & WebGL Architecture",tagline:"Real-time photoreal environments engineered for browser velocity.",duration:"6 – 12 Weeks",startingRate:"$48,000",budgetTier:"tier-2",summary:"We craft bespoke Three.js, WebGPU, and custom GLSL shader experiences that turn flagship digital touchpoints into tactile luxury exhibitions without compromising 60fps performance.",deliverables:["Custom GLSL Shaders & Lighting Rig","Interactive Product Configurators","KTX2 / Draco Asset Compression Pipeline","Mobile-First Adaptive LOD & Fallbacks"],metrics:[{label:"Frame Target",value:"60 FPS"},{label:"Avg. Dwell Lift",value:"+240%"},{label:"Asset Footprint",value:"< 3.2 MB"}]},{id:"brand-flagships",index:"02",name:"Flagship Brand Platforms",tagline:"Editorial precision meets uncompromising conversion engineering.",duration:"8 – 14 Weeks",startingRate:"$65,000",budgetTier:"tier-3",summary:"End-to-end digital flagships for haute horology, automotive, architecture, and cultural houses—combining kinetic typography, bespoke design systems, and headless global commerce.",deliverables:["Multi-Brand Design Token Architecture","Editorial Motion & Scroll Choreography","Headless Commerce & Private Client Portals","Global Edge Caching & WCAG AA Compliance"],metrics:[{label:"Lighthouse Score",value:"99 / 100"},{label:"Conversion Delta",value:"+64%"},{label:"Global Markets",value:"24+"}]},{id:"ai-interfaces",index:"03",name:"Autonomous & AI Interfaces",tagline:"Human-centered intelligence wrapped in quiet, sculptural clarity.",duration:"5 – 10 Weeks",startingRate:"$52,000",budgetTier:"tier-2",summary:"We design and engineer next-generation spatial copilots, generative brand studios, and telemetry dashboards where complex machine intelligence feels effortless and calm.",deliverables:["Conversational & Canvas UI Systems","Real-Time Telemetry & Data Visualization","Streaming Multimodal Interaction Patterns","Enterprise Design Governance & SDKs"],metrics:[{label:"Latency Budget",value:"< 90 ms"},{label:"Task Completion",value:"96.4%"},{label:"Active Seats",value:"1.2M+"}]},{id:"kinetic-identity",index:"04",name:"Kinetic Identity & Sonic Systems",tagline:"Living visual languages built for screens, exhibitions, and spatial OS.",duration:"4 – 8 Weeks",startingRate:"$36,000",budgetTier:"tier-1",summary:"Static brand guidelines no longer command attention. We build algorithmic identities, procedural 3D art direction, and micro-interaction libraries that scale across every surface.",deliverables:["Procedural Brand Visualizers","Bespoke Display Typography Pairing","Motion Principles & Physics Curves","Interactive Brand Book & Asset Vault"],metrics:[{label:"Touchpoints",value:"Omnichannel"},{label:"Design Awards",value:"19x"},{label:"Recall Lift",value:"3.1x"}]}],_=[{id:"veloce-hypercar",title:"VELOCE MONOLITH",client:"Veloce Automobili · Modena",year:"2026",category:"Spatial 3D",serviceId:"spatial-webgl",accentNote:"Real-Time Raymarched Configurator",summary:"A bespoke WebGL carbon-weave configurator enabling private collectors to inspect aerodynamic telemetry and bespoke interior trims in real time.",challenge:"Private collectors demanded studio-grade reflections and physical paint depth directly in mobile Safari without waiting for heavy cloud-streamed video.",solution:"Engineered a custom physically-based clearcoat shader with procedural studio lightboxes and progressive Draco mesh streaming under 2.8 MB.",impact:[{label:"Private Reservations",value:"100% Sold"},{label:"Avg. Session Time",value:"7m 42s"},{label:"Mobile FPS",value:"60 fps"}],stack:["Three.js","Custom GLSL","WebAudio","Edge CDN"],visualTheme:"obsidian-turbine"},{id:"kronos-horology",title:"MAISON KRONOS",client:"Kronos Manufacture · Geneva",year:"2026",category:"Flagship Commerce",serviceId:"brand-flagships",accentNote:"Exploded Tourbillon Flagship",summary:"An interactive 184-component mechanical caliber showcase paired with an invitation-only collector vault and concierge booking flow.",challenge:"Translate centuries-old Swiss guilloché craftsmanship into an ultra-modern digital maison without relying on generic e-commerce templates.",solution:"Created a scroll-orchestrated exploded watch assembly synchronized with editorial serif storytelling and private encrypted provenance verification.",impact:[{label:"Boutique Appointments",value:"+188%"},{label:"Collector Signups",value:"14,200"},{label:"Page Load (LCP)",value:"0.78 s"}],stack:["WebGL","Headless Commerce","Motion Engine","TypeScript"],visualTheme:"horology-rings"},{id:"aether-os",title:"AETHER NEURAL OS",client:"Aether Robotics · Tokyo",year:"2025",category:"AI Interfaces",serviceId:"ai-interfaces",accentNote:"Spatial Robotics Telemetry UI",summary:"A dark-room command interface for autonomous architectural drones, uniting spatial point-clouds with predictive mission planning.",challenge:"Operators needed zero-glare visual hierarchy capable of surfacing critical trajectory anomalies across 40 concurrent autonomous units.",solution:"Designed an obsidian cockpit system with restrained burnt-orange alert semantics, instanced 3D lidar clouds, and keyboard-first workflows.",impact:[{label:"Operator Response",value:"-43% Time"},{label:"Error Reduction",value:"91%"},{label:"Uptime SLA",value:"99.99%"}],stack:["Instanced Three.js","WebSockets","Canvas 2D","Design System"],visualTheme:"neural-lattice"},{id:"solis-architecture",title:"SOLIS PAVILION",client:"Studio Solis · Zurich",year:"2025",category:"Brand Systems",serviceId:"kinetic-identity",accentNote:"Algorithmic Identity & Exhibition",summary:"A kinetic architectural monograph and generative light-study portal celebrating monolithic brutalist residences across the Swiss Alps.",challenge:"Convey physical stone mass, natural daylight transitions, and architectural silence across desktop and handheld screens.",solution:"Built an interactive solar-azimuth simulator that shifts architectural shadow geometry and typographic contrast across the 24-hour cycle.",impact:[{label:"Site of the Month",value:"Awwwards"},{label:"Press Features",value:"38 Global"},{label:"Inbound Briefs",value:"+215%"}],stack:["Procedural SVG","CSS Grid Art","GLSL Lighting","Vanilla ES"],visualTheme:"brutalist-prism"},{id:"nocturne-audio",title:"NOCTURNE ACOUSTICS",client:"Nocturne Labs · Berlin",year:"2026",category:"Spatial 3D",serviceId:"spatial-webgl",accentNote:"Interactive Soundwave Sculpture",summary:"Direct-to-audiophile flagship for a machined-titanium electrostatic speaker system, driven by real-time FFT harmonic visualization.",challenge:"Allow discerning listeners to feel acoustic dispersion and room resonance before stepping into a physical listening room.",solution:"Developed an interactive frequency-sculpted 3D soundstage where cursor proximity modulates acoustic wave interference patterns.",impact:[{label:"Pre-Order Revenue",value:"$4.8M"},{label:"Return Rate",value:"< 0.8%"},{label:"Bounce Rate",value:"18%"}],stack:["Three.js","Web Audio API","Vertex Shaders","Stripe Edge"],visualTheme:"acoustic-waves"},{id:"maison-verre",title:"MAISON VERRE",client:"Verre Parfums · Paris",year:"2025",category:"Flagship Commerce",serviceId:"brand-flagships",accentNote:"Bespoke Scent & Flacon Studio",summary:"An intimate digital atelier where clients compose custom botanical extracts while watching refracted amber flacons assemble live.",challenge:"Evoke olfactory warmth and Parisian heritage inside a minimalist dark-mode editorial interface.",solution:"Paired refractive glass material studies with tactile scent-note sliders and personalized engraved packaging previews.",impact:[{label:"Average Order Value",value:"$620"},{label:"Bespoke Orders",value:"+142%"},{label:"Repeat Clients",value:"68%"}],stack:["WebGL Refraction","Editorial CMS","Custom Checkout","Motion"],visualTheme:"amber-refraction"}],z=[{id:"geneva",city:"Geneva",country:"Switzerland",timezone:"Europe/Zurich",coords:"46.2044° N · 6.1432° E",focus:"Horology Flagships, Precision Design Systems & Executive Strategy",address:"Rue du Rhône 42, 1204 Genève"},{id:"tokyo",city:"Tokyo",country:"Japan",timezone:"Asia/Tokyo",coords:"35.6620° N · 139.7125° E",focus:"Spatial WebGL R&D, Robotics Interfaces & Interactive Installations",address:"Minami-Aoyama 5-Chome, Minato-ku"},{id:"new-york",city:"New York",country:"United States",timezone:"America/New_York",coords:"40.7233° N · 74.0030° W",focus:"Global Luxury Commerce, Kinetic Brand Systems & Venture Launches",address:"112 Mercer Street, SoHo, NY 10012"}],de=[{id:"tier-1",label:"$30k – $50k",min:30,max:50,note:"Focused sprint or kinetic identity"},{id:"tier-2",label:"$50k – $95k",min:50,max:95,note:"Interactive 3D flagship or AI product"},{id:"tier-3",label:"$95k – $160k+",min:95,max:160,note:"Full multi-market luxury ecosystem"}],ue=[{id:"accelerated",label:"6 – 8 Weeks (Accelerated)",multiplier:1.15},{id:"standard",label:"10 – 14 Weeks (Standard)",multiplier:1},{id:"flagship",label:"16+ Weeks (Multi-Phase)",multiplier:.95}];function rt(s){const r=document.getElementById("services-list"),e=document.getElementById("service-detail-panel");if(!r||!e)return;let n=N[0].id;const o=i=>{e.classList.add("is-switching"),setTimeout(()=>{e.innerHTML=`
        <div class="detail-meta-row">
          <span>Discipline ${i.index} // ${i.duration}</span>
          <span class="detail-rate">Engagements from ${i.startingRate}</span>
        </div>
        <h3 class="detail-title">${i.name}</h3>
        <p class="detail-summary">${i.summary}</p>
        <div class="deliverables-grid">
          ${i.deliverables.map(p=>`<div class="deliverable-item">${p}</div>`).join("")}
        </div>
        <div class="detail-metrics">
          ${i.metrics.map(p=>`
            <div>
              <div class="detail-metric-val">${p.value}</div>
              <div class="detail-metric-lbl">${p.label}</div>
            </div>
          `).join("")}
        </div>
        <button type="button" class="btn btn-primary" data-configure-service="${i.id}">
          Configure This Discipline
          <svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M7 17L17 7M17 7H8M17 7V16"/>
          </svg>
        </button>
      `,e.classList.remove("is-switching");const c=e.querySelector("[data-configure-service]");c&&s&&c.addEventListener("click",()=>{s(i.id,i.budgetTier)})},110)},l=()=>{r.innerHTML=N.map(i=>`
      <button
        type="button"
        class="service-tab ${i.id===n?"is-active":""}"
        data-service-id="${i.id}"
        aria-pressed="${i.id===n}"
      >
        <span class="service-idx">${i.index}</span>
        <div>
          <div class="service-tab-title">${i.name}</div>
          <div class="service-tab-sub">${i.tagline}</div>
        </div>
        <span class="service-arrow" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </span>
      </button>
    `).join("")};r.addEventListener("click",i=>{const c=i.target.closest("[data-service-id]");if(!c)return;const p=c.dataset.serviceId;if(p===n)return;n=p,l();const a=N.find(g=>g.id===n);a&&o(a)}),l(),o(N[0])}function Ie(s,r="card"){const e=`grad-${s}-${r}`,n=`glow-${s}-${r}`,o={"obsidian-turbine":`
      <defs>
        <radialGradient id="${e}" cx="65%" cy="45%" r="65%">
          <stop offset="0%" stop-color="#ff5c1a" stop-opacity="0.34"/>
          <stop offset="55%" stop-color="#14161e" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="#06070a" stop-opacity="1"/>
        </radialGradient>
      </defs>
      <rect width="640" height="400" fill="url(#${e})"/>
      <g stroke="rgba(255,255,255,0.08)" fill="none">
        <circle cx="380" cy="200" r="150"/>
        <circle cx="380" cy="200" r="112" stroke="#ff5c1a" stroke-opacity="0.45" stroke-dasharray="6 8"/>
        <circle cx="380" cy="200" r="74"/>
        <path d="M80 310 Q 260 120 560 175" stroke="#ff5c1a" stroke-width="1.6" stroke-opacity="0.7"/>
        <path d="M60 335 Q 270 155 585 205" stroke="rgba(244,242,237,0.22)"/>
      </g>
      <polygon points="380,115 445,200 380,285 315,200" fill="rgba(16,18,24,0.8)" stroke="rgba(255,92,26,0.6)"/>
      <circle cx="380" cy="200" r="10" fill="#ff5c1a"/>
    `,"horology-rings":`
      <defs>
        <radialGradient id="${e}" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stop-color="#ff7a42" stop-opacity="0.22"/>
          <stop offset="70%" stop-color="#0b0c10" stop-opacity="1"/>
        </radialGradient>
      </defs>
      <rect width="640" height="400" fill="url(#${e})"/>
      <g transform="translate(320 200)" fill="none">
        <circle r="138" stroke="rgba(244,242,237,0.14)" stroke-width="1"/>
        <circle r="114" stroke="#ff5c1a" stroke-opacity="0.55" stroke-width="1.5" stroke-dasharray="2 10"/>
        <circle r="86" stroke="rgba(244,242,237,0.2)" stroke-width="1"/>
        <circle r="48" stroke="#ff5c1a" stroke-opacity="0.8" stroke-width="1.2"/>
        <line x1="-155" y1="0" x2="155" y2="0" stroke="rgba(255,255,255,0.08)"/>
        <line x1="0" y1="-155" x2="0" y2="155" stroke="rgba(255,255,255,0.08)"/>
        <line x1="0" y1="0" x2="72" y2="-58" stroke="#ff5c1a" stroke-width="2"/>
        <circle r="6" fill="#ff5c1a"/>
      </g>
    `,"neural-lattice":`
      <defs>
        <linearGradient id="${e}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#08090d"/>
          <stop offset="100%" stop-color="#131620"/>
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="url(#${e})"/>
      <g stroke="rgba(255,255,255,0.08)" stroke-width="1">
        <path d="M70 80 L210 150 L350 95 L510 175 L570 110" fill="none" stroke="#ff5c1a" stroke-opacity="0.55"/>
        <path d="M90 280 L220 215 L360 295 L490 220 L560 310" fill="none" stroke="rgba(244,242,237,0.22)"/>
        <line x1="210" y1="150" x2="220" y2="215"/>
        <line x1="350" y1="95" x2="360" y2="295" stroke="#ff5c1a" stroke-opacity="0.35"/>
        <line x1="510" y1="175" x2="490" y2="220"/>
      </g>
      <g fill="#f4f2ed">
        <circle cx="210" cy="150" r="4"/>
        <circle cx="350" cy="95" r="6" fill="#ff5c1a"/>
        <circle cx="510" cy="175" r="4"/>
        <circle cx="220" cy="215" r="4"/>
        <circle cx="360" cy="295" r="5" fill="#ff5c1a"/>
        <circle cx="490" cy="220" r="4"/>
      </g>
    `,"brutalist-prism":`
      <defs>
        <linearGradient id="${e}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#15171e"/>
          <stop offset="100%" stop-color="#060709"/>
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="url(#${e})"/>
      <polygon points="180,320 320,75 460,320" fill="rgba(255,255,255,0.025)" stroke="rgba(244,242,237,0.24)" stroke-width="1.2"/>
      <polygon points="240,320 320,130 400,320" fill="rgba(255,92,26,0.09)" stroke="#ff5c1a" stroke-opacity="0.7"/>
      <line x1="90" y1="320" x2="550" y2="320" stroke="rgba(255,255,255,0.14)"/>
      <circle cx="435" cy="110" r="24" fill="rgba(255,92,26,0.22)" stroke="#ff5c1a" stroke-opacity="0.6"/>
    `,"acoustic-waves":`
      <rect width="640" height="400" fill="#08090c"/>
      <g fill="none" stroke-width="1.4">
        <path d="M40 200 C 120 90, 200 310, 320 200 C 440 90, 520 310, 600 200" stroke="#ff5c1a" stroke-opacity="0.85"/>
        <path d="M40 200 C 130 125, 210 275, 320 200 C 430 125, 510 275, 600 200" stroke="rgba(244,242,237,0.34)"/>
        <path d="M40 200 C 140 160, 220 240, 320 200 C 420 160, 500 240, 600 200" stroke="rgba(244,242,237,0.16)"/>
      </g>
      <line x1="40" y1="200" x2="600" y2="200" stroke="rgba(255,255,255,0.08)" stroke-dasharray="4 6"/>
    `,"amber-refraction":`
      <defs>
        <radialGradient id="${e}" cx="50%" cy="48%" r="55%">
          <stop offset="0%" stop-color="#ff6b2b" stop-opacity="0.38"/>
          <stop offset="55%" stop-color="#171210" stop-opacity="0.85"/>
          <stop offset="100%" stop-color="#060709" stop-opacity="1"/>
        </radialGradient>
        <filter id="${n}">
          <feGaussianBlur stdDeviation="8" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <rect width="640" height="400" fill="url(#${e})"/>
      <rect x="245" y="105" width="150" height="190" rx="18" fill="rgba(255,255,255,0.03)" stroke="rgba(244,242,237,0.28)"/>
      <rect x="275" y="75" width="90" height="30" rx="4" fill="rgba(255,92,26,0.2)" stroke="#ff5c1a" stroke-opacity="0.7"/>
      <circle cx="320" cy="200" r="38" fill="rgba(255,92,26,0.3)" filter="url(#${n})"/>
    `};return`
    <svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      ${o[s]||o["obsidian-turbine"]}
    </svg>
  `}function ct(s){const r=document.getElementById("project-filters"),e=document.getElementById("projects-grid"),n=document.getElementById("project-modal"),o=document.getElementById("project-modal-content"),l=document.getElementById("project-modal-close");if(!r||!e||!n||!o)return;const i=["All",...new Set(_.map(u=>u.category))];let c="All",p=null;const a=()=>{r.innerHTML=i.map(u=>`
        <button
          type="button"
          class="filter-pill ${u===c?"is-active":""}"
          data-category="${u}"
          aria-pressed="${u===c}"
        >
          ${u}
        </button>
      `).join("")},g=()=>{const u=c==="All"?_:_.filter(t=>t.category===c);e.innerHTML=u.map(t=>`
        <article class="project-card" data-project-id="${t.id}" tabindex="0" role="button" aria-label="Open case study for ${t.title}">
          <div class="project-visual">
            ${Ie(t.visualTheme,t.id)}
            <span class="project-badge">${t.category}</span>
            <span class="project-year">${t.year}</span>
          </div>
          <div class="project-body">
            <div class="project-client">${t.client}</div>
            <h3 class="project-title">${t.title}</h3>
            <p class="project-summary">${t.summary}</p>
            <div class="project-footer">
              <span>${t.accentNote}</span>
              <span class="project-open-cta">
                Case Study
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M7 17L17 7M17 7H8M17 7V16"/>
                </svg>
              </span>
            </div>
          </div>
        </article>
      `).join("")},v=()=>{n.classList.remove("is-open"),n.setAttribute("aria-hidden","true"),document.body.classList.remove("modal-open"),p&&p.focus()},b=u=>{const t=_.find(h=>h.id===u);if(!t)return;p=document.activeElement,o.innerHTML=`
      <div class="modal-hero-visual">
        ${Ie(t.visualTheme,`${t.id}-modal`)}
      </div>
      <div class="modal-body">
        <div class="project-client" style="margin-bottom: 0.45rem;">${t.client} · ${t.year}</div>
        <h3 class="detail-title" style="margin-bottom: 0.75rem;">${t.title}</h3>
        <p class="detail-summary">${t.summary}</p>

        <div class="modal-metrics">
          ${t.impact.map(h=>`
              <div>
                <div class="detail-metric-val">${h.value}</div>
                <div class="detail-metric-lbl">${h.label}</div>
              </div>
            `).join("")}
        </div>

        <div class="modal-two-col">
          <div class="modal-block">
            <h4>The Architectural Challenge</h4>
            <p>${t.challenge}</p>
          </div>
          <div class="modal-block">
            <h4>The Engineered Solution</h4>
            <p>${t.solution}</p>
          </div>
        </div>

        <div class="stack-tags">
          ${t.stack.map(h=>`<span class="stack-tag">${h}</span>`).join("")}
        </div>

        <button type="button" class="btn btn-primary" data-commission-project="${t.serviceId}">
          Commission a Similar Flagship
          <svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M7 17L17 7M17 7H8M17 7V16"/>
          </svg>
        </button>
      </div>
    `;const f=o.querySelector("[data-commission-project]");f&&s&&f.addEventListener("click",()=>{v(),s(t.serviceId,t.title)}),n.classList.add("is-open"),n.setAttribute("aria-hidden","false"),document.body.classList.add("modal-open"),l&&l.focus()};r.addEventListener("click",u=>{const t=u.target.closest("[data-category]");t&&(c=t.dataset.category,a(),g())}),e.addEventListener("click",u=>{const t=u.target.closest("[data-project-id]");t&&b(t.dataset.projectId)}),e.addEventListener("keydown",u=>{if(u.key==="Enter"||u.key===" "){const t=u.target.closest("[data-project-id]");t&&(u.preventDefault(),b(t.dataset.projectId))}}),l&&l.addEventListener("click",v),n.addEventListener("click",u=>{u.target===n&&v()}),document.addEventListener("keydown",u=>{u.key==="Escape"&&n.classList.contains("is-open")&&v()}),nt(e),a(),g()}function lt(){const s=document.getElementById("hub-tabs"),r=document.getElementById("hub-panel");if(!s||!r)return;let e=z[0].id;const n=i=>{try{return new Intl.DateTimeFormat("en-GB",{timeZone:i,hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}).format(new Date)}catch{return"--:--:--"}},o=()=>{const i=z.find(c=>c.id===e)||z[0];r.innerHTML=`
      <div class="hub-clock-row">
        <div>
          <div style="font-family: var(--font-display); font-weight: 700; font-size: 1.1rem;">${i.city}, ${i.country}</div>
          <div class="hub-coords">${i.coords}</div>
        </div>
        <div class="hub-time" id="hub-live-clock">${n(i.timezone)}</div>
      </div>
      <div class="hub-focus">${i.focus}</div>
      <div class="hub-address">${i.address}</div>
    `},l=()=>{s.innerHTML=z.map(i=>`
      <button
        type="button"
        class="hub-tab ${i.id===e?"is-active":""}"
        data-hub-id="${i.id}"
        aria-pressed="${i.id===e}"
      >
        ${i.city}
      </button>
    `).join("")};s.addEventListener("click",i=>{const c=i.target.closest("[data-hub-id]");c&&(e=c.dataset.hubId,l(),o())}),setInterval(()=>{const i=document.getElementById("hub-live-clock"),c=z.find(p=>p.id===e);i&&c&&(i.textContent=n(c.timezone))},1e3),l(),o()}function dt(){const s=document.getElementById("brief-service-chips"),r=document.getElementById("brief-budget-chips"),e=document.getElementById("brief-timeline"),n=document.getElementById("estimate-value"),o=document.getElementById("estimate-sub"),l=document.getElementById("selected-scope-summary"),i=document.getElementById("contact-form"),c=document.getElementById("form-receipt"),p=document.getElementById("copy-email-btn");if(!i||!s||!r)return;const a={services:["spatial-webgl"],budgetTier:"tier-2",timeline:"standard"},g=()=>{const t=de.find(x=>x.id===a.budgetTier)||de[1],f=ue.find(x=>x.id===a.timeline)||ue[1],h=1+Math.max(0,a.services.length-1)*.24,y=Math.round(t.min*f.multiplier*h),w=Math.round(t.max*f.multiplier*h);if(n&&(n.textContent=`$${y}k – $${w}k USD`),o&&(o.textContent=`${a.services.length} discipline${a.services.length>1?"s":""} · ${f.label}`),l){const x=N.filter(E=>a.services.includes(E.id)).map(E=>E.name);l.textContent=x.length?x.join(" + "):"Custom Advisory Scope"}},v=()=>{s.innerHTML=N.map(t=>`
      <button
        type="button"
        class="choice-chip ${a.services.includes(t.id)?"is-selected":""}"
        data-brief-service="${t.id}"
        aria-pressed="${a.services.includes(t.id)}"
      >
        ${t.name}
      </button>
    `).join("")},b=()=>{r.innerHTML=de.map(t=>`
      <button
        type="button"
        class="choice-chip ${a.budgetTier===t.id?"is-selected":""}"
        data-brief-budget="${t.id}"
        aria-pressed="${a.budgetTier===t.id}"
      >
        ${t.label}
      </button>
    `).join("")};e&&(e.innerHTML=ue.map(t=>`<option value="${t.id}" ${t.id===a.timeline?"selected":""}>${t.label}</option>`).join(""),e.addEventListener("change",t=>{a.timeline=t.target.value,g()})),s.addEventListener("click",t=>{const f=t.target.closest("[data-brief-service]");if(!f)return;const h=f.dataset.briefService;if(a.services.includes(h))if(a.services.length>1)a.services=a.services.filter(y=>y!==h);else{F("At least one primary discipline is required.");return}else a.services.push(h);v(),g()}),r.addEventListener("click",t=>{const f=t.target.closest("[data-brief-budget]");f&&(a.budgetTier=f.dataset.briefBudget,b(),g())}),p&&p.addEventListener("click",async()=>{const t="atelier@axion.studio";try{await navigator.clipboard.writeText(t),F(`Copied ${t} to clipboard.`)}catch{F(`Direct line: ${t}`)}});const u=(t,f,h)=>{const y=document.getElementById(t),w=document.getElementById(f);y&&y.classList.toggle("has-error",!!h),w&&(w.textContent=h||"")};return i.addEventListener("submit",t=>{t.preventDefault();const f=document.getElementById("client-name"),h=document.getElementById("client-email"),y=document.getElementById("client-company"),w=document.getElementById("client-notes"),x=document.getElementById("submit-brief-btn"),E=(f==null?void 0:f.value.trim())||"",R=(h==null?void 0:h.value.trim())||"",Z=(y==null?void 0:y.value.trim())||"",O=(w==null?void 0:w.value.trim())||"";let S=!0;if(E.length<2?(u("client-name","error-name","Please enter your full name."),S=!1):u("client-name","error-name",""),/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(R)?u("client-email","error-email",""):(u("client-email","error-email","Please enter a valid work email."),S=!1),O.length<15?(u("client-notes","error-notes","Share at least a brief sentence (15+ chars) about your vision."),S=!1):u("client-notes","error-notes",""),!S){F("Please check the highlighted fields.");return}x&&(x.disabled=!0,x.textContent="Encrypting & Dispatching..."),setTimeout(()=>{const B=`AXN-${Math.floor(1e5+Math.random()*9e5)}`,M={reference:B,name:E,email:R,company:Z||"Private Client",services:a.services,budgetTier:a.budgetTier,timeline:a.timeline,estimate:(n==null?void 0:n.textContent)||"",notes:O,submittedAt:new Date().toISOString()};try{localStorage.setItem("axion_last_brief",JSON.stringify(M))}catch{}if(i.style.display="none",c){c.innerHTML=`
          <div class="eyebrow" style="margin-bottom: 0;">
            <span class="eyebrow-dot"></span>
            Dossier Transmitted · ${B}
          </div>
          <h3 class="detail-title" style="margin-bottom: 0.25rem;">Thank you, ${E}.</h3>
          <p class="section-lead" style="font-size: 0.95rem;">
            Your executive brief for <strong>${M.company}</strong> (${M.estimate}) has been routed to our Geneva &amp; New York partners. Expect a private response at <strong>${R}</strong> within 24 hours.
          </p>
          <div>
            <button type="button" class="btn btn-secondary" id="reset-brief-btn">Submit Another Inquiry</button>
          </div>
        `,c.classList.add("is-visible");const $=document.getElementById("reset-brief-btn");$&&$.addEventListener("click",()=>{i.reset(),i.style.display="block",c.classList.remove("is-visible"),x&&(x.disabled=!1,x.innerHTML=`Transmit Project Dossier
                <svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M7 17L17 7M17 7H8M17 7V16"/>
                </svg>`)})}F(`Brief ${B} dispatched to AXION Partners.`)},650)}),v(),b(),g(),{preselectService:(t,f,h)=>{if(t&&!a.services.includes(t)?a.services=[t]:t&&(a.services=[t]),f&&(a.budgetTier=f),h){const w=document.getElementById("client-notes");w&&!w.value.trim()&&(w.value=`Interested in a flagship experience inspired by ${h}.`)}i.style.display="block",c&&c.classList.remove("is-visible"),v(),b(),g();const y=document.getElementById("contact");Ce(y),y==null||y.scrollIntoView({behavior:"smooth"}),F("Discipline pre-loaded into your Project Brief.")}}}document.addEventListener("DOMContentLoaded",()=>{const s=document.getElementById("hero-3d-canvas"),r=document.getElementById("hud-azimuth"),e=document.querySelectorAll("[data-hero-mode]"),n=document.getElementById("hud-burst-btn"),o=tt(s,i=>{if(r){const c=String(Math.round(i.azimuth)).padStart(3,"0");r.textContent=`AZM ${c}°`}});o&&(e.forEach(i=>{i.addEventListener("click",()=>{const c=i.dataset.heroMode;o.setMode(c),e.forEach(p=>p.classList.toggle("is-active",p===i))})}),n&&n.addEventListener("click",()=>{o.triggerBurst()})),ot();const l=dt();rt((i,c)=>{l==null||l.preselectService(i,c)}),ct((i,c)=>{l==null||l.preselectService(i,void 0,c)}),lt(),it(),st(),at()});
