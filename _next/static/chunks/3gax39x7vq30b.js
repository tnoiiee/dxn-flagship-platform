(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,62149,a=>{var b=a.i(43476),c=a.i(75056),d=a.i(30353),d=d,e=a.i(98903),f=a.i(38408),g=a.i(71645),h=a.i(90072),i=a.i(76163),j=a.i(23024),k=a.i(14003),l=a.i(2997),m=a.i(45748),n=a.i(29944),o=a.i(23787),p=a.i(75961),q=a.i(98981),r=a.i(22426);let s={"boiler-cleaning":{camera:[4.4,1.7,6.2],look:[1.1,-.42,0],fov:33,background:"#05080d"},"in-boiler-monitoring":{camera:[.6,.7,5.4],look:[.35,-.2,0],fov:41,background:"#06070a"},"infrared-thermography":{camera:[-1.5,2.2,8.6],look:[0,-.35,0],tall:-1.5,fov:34,background:"#05080c"},"ultrasonic-ndt":{camera:[2.1,1.9,5.2],look:[0,-.3,0],fov:39,background:"#05080d"}},t=`
varying vec3 vLocal;
varying vec3 vWorld;
varying vec3 vN;
varying vec2 vUv;
void main() {
  vLocal = position;
  vUv = uv;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,u=`
${o.t}
uniform float uTime;
uniform sampler2D uNoise;
varying vec3 vLocal;
varying vec3 vWorld;
varying vec3 vN;
varying vec2 vUv;
void finish(vec3 c, float a) { gl_FragColor = linearToOutputTexel(vec4(c, a)); }
`,v=(a,b,c,d={})=>new h.Zg({uniforms:{...a,...b},vertexShader:t,fragmentShader:u+c,...d});function w(a){(0,g.useEffect)(()=>()=>{for(let b of Object.values(a))(b instanceof h.C2||b instanceof h.ld)&&b.dispose()},[a])}let x={plane:new h._m(new h.cE(1,0,0),0),x:0},y=[[-.85,-.25],[.1,-.8],[.95,-.42]],z={"boiler-cleaning":function({shared:a,hand:c}){let d=(0,f.f)(a=>a.scene),i=(0,g.useMemo)(()=>({y:0,z:0}),[]),j=(0,g.useRef)(null),k=(0,g.useRef)(null),[l]=(0,g.useState)(()=>{let b={value:0};return{at:b,ghost:v(a,{uAt:b},`uniform float uAt;
        void main() {
          if (vWorld.x > uAt) discard;
          float edge = 1.0 - abs(dot(normalize(vN), normalize(cameraPosition - vWorld)));
          float line = exp(-abs(vWorld.x - uAt) * 26.0);
          finish(uAccent * (0.004 + 0.13 * pow(edge, 3.0) + 0.3 * line), 1.0);
        }`,{transparent:!0,depthTest:!1,depthWrite:!1,blending:h.tq,side:h.Vs}),sheet:v(a,{},`void main() {
          vec2 q = abs(vUv - 0.5) * 2.0;
          vec2 g = abs(fract(vUv * vec2(10.0, 12.0)) - 0.5);
          float grid = smoothstep(0.47, 0.5, max(g.x, g.y));
          float rim = smoothstep(0.985, 1.0, max(q.x, q.y));
          float fade = 1.0 - smoothstep(0.5, 1.0, length(q));
          finish(uAccent, (0.03 + 0.1 * grid) * fade + rim * 0.28);
        }`,{transparent:!0,depthWrite:!1,side:h.Vs})}});return w(l),(0,g.useEffect)(()=>{d.userData.ghost=l.ghost},[d,l]),(0,e.f)(()=>{let b=a.uTime.value,d=1.9*Math.sin(.42*b)+.9;x.x=h.rB.lerp(d,.9+2.6*c.x,c.on),x.plane.constant=-x.x,l.at.value=x.x,k.current&&(k.current.position.x=x.x),i.y=34*Math.sin(.7*b),i.z=40*Math.cos(.5*b)}),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("directionalLight",{position:[3,6,5],intensity:3.4,color:"#eaf2ff"}),(0,b.jsx)("directionalLight",{position:[-4,2,-5],intensity:3,color:"#8fc3ff"}),(0,b.jsx)("group",{ref:j,name:"machine",position:q.i.clone().multiplyScalar(r.T),children:(0,b.jsx)(q.F,{aim:i})}),(0,b.jsx)("mesh",{ref:k,name:"sheet",material:l.sheet,"rotation-y":Math.PI/2,position:[0,r.D.holder.top*r.T/4,0],children:(0,b.jsx)("planeGeometry",{args:[4.2,4.2]})})]})},"in-boiler-monitoring":function({shared:a,hand:c}){let d=(0,g.useRef)(null),[f]=(0,g.useState)(()=>{let b={value:new h.cE};return{eye:b,gas:v(a,{uEye:b},`uniform vec3 uEye;
        float n3(vec3 p) {
          return textureLod(uNoise, p.xy * 0.13 + p.z * vec2(0.11, 0.07), 1.5).g * 0.65 + textureLod(uNoise, p.zy * 0.14 + p.x * vec2(0.09, 0.12), 2.0).g * 0.35;
        }
        float flame(vec3 p) {
          float x = p.x + 2.1;
          if (x < 0.0) return 0.0;
          float a = atan(p.z, p.y) + x * 1.5 - uTime * 1.6;
          float r = length(p.yz - vec2(0.05 * x * x, 0.0));
          float wide = 0.5 + 0.36 * sqrt(x) + 0.09 * cos(a * 3.0);
          float rough = n3(vec3(p.x - uTime * 1.5, p.y, p.z) * 0.8) - 0.5;
          float body = 1.0 - r / wide + rough * (0.55 + x * 0.42);
          float root = smoothstep(0.0, 0.5, x);
          return clamp(body * 1.35, 0.0, 1.0) * root * smoothstep(4.7, 2.3, x);
        }
        void main() {
          vec3 dir = normalize(vLocal - uEye);
          vec3 inv = 1.0 / dir;
          vec3 a = (vec3(-2.2, -1.7, -1.7) - uEye) * inv, b = (vec3(2.8, 1.9, 1.7) - uEye) * inv;
          vec3 lo = min(a, b), hi = max(a, b);
          float near = max(max(lo.x, lo.y), max(lo.z, 0.0)), far = min(hi.x, min(hi.y, hi.z));
          if (far <= near) discard;
          const int STEPS = ${j._?30:52};
          float dt = (far - near) / float(STEPS);
          float t = near + dt * 0.5;
          vec3 sum = vec3(0.0); float through = 1.0; float peak = 0.0; float mass = 0.0;
          for (int i = 0; i < STEPS; i++) {
            float d = flame(uEye + dir * t);
            float a1 = d * d * dt * 2.1;
            sum += through * a1 * palette(0.28 + 0.76 * d);
            through *= 1.0 - min(a1, 1.0) * 0.8;
            mass += d * dt;
            peak = max(peak, d);
            t += dt;
          }
          float level = mass * 3.2;
          float w = fwidth(level);
          float iso = (1.0 - smoothstep(0.6, 1.7, abs(fract(level - 0.5) - 0.5) / max(w, 1e-4))) * smoothstep(0.35, 0.05, w) * smoothstep(0.15, 0.4, peak);
          sum += vec3(1.0) * iso * 0.42;
          finish(sum, clamp(max(1.0 - through, max(sum.r, max(sum.g, sum.b))), 0.0, 1.0));
        }`,{transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:h.tw}),steel:new h.aV({color:"#6f7a86",metalness:.95,roughness:.36,side:h.Vs}),box:new h.kG(5,3.6,3.4).translate(.3,.1,0),cone:new h.o1(.62,.42,.55,56,1,!0).rotateZ(-Math.PI/2),ring:new h.fa(.62,.06,18,64).rotateY(Math.PI/2),pipe:new h.o1(.2,.2,1.8,32).rotateZ(Math.PI/2),vane:new h.kG(.3,.32,.02)}});return w(f),(0,e.f)(({camera:b})=>{d.current&&(d.current.rotation.y=-.38+.12*Math.sin(.25*a.uTime.value)+c.x*c.on*.6,d.current.rotation.x=-(c.y*c.on*.25),d.current.updateMatrixWorld(),f.eye.value.copy(b.position),d.current.worldToLocal(f.eye.value))}),(0,b.jsxs)("group",{ref:d,children:[(0,b.jsx)("pointLight",{position:[-1.2,.2,1],intensity:9,color:"#ff7a2a"}),(0,b.jsx)("directionalLight",{position:[-3,4,4],intensity:1.8,color:"#bfd8ff"}),(0,b.jsx)("mesh",{geometry:f.cone,material:f.steel,position:[-2.35,0,0]}),(0,b.jsx)("mesh",{geometry:f.ring,material:f.steel,position:[-2.08,0,0]}),(0,b.jsx)("mesh",{geometry:f.pipe,material:f.steel,position:[-3.1,0,0]}),Array.from({length:10},(a,c)=>(0,b.jsx)("group",{"rotation-x":c/10*Math.PI*2,children:(0,b.jsx)("mesh",{geometry:f.vane,material:f.steel,position:[-2.35,.34,0],"rotation-y":.6})},c)),(0,b.jsx)("mesh",{geometry:f.box,material:f.gas,renderOrder:2})]})},"infrared-thermography":function({shared:a,hand:c}){let d=(0,g.useRef)(null),f=(0,g.useRef)(null),[i]=(0,g.useState)(()=>{let b={value:0};return{at:b,shell:v(a,{uAt:b},`uniform float uAt;
        void main() {
          float a = vUv.x * 6.28318;
          float x = vLocal.y;
          float n = texture2D(uNoise, vec2(x * 0.09, vUv.x)).r;
          float brick = texture2D(uNoise, vec2(x * 0.42, vUv.x * 4.0)).g;
          float heat = 0.3 + 0.2 * smoothstep(3.5, -3.0, x) + 0.26 * (n - 0.5) + 0.12 * (brick - 0.5);
          vec2 h = vec2(x - 0.7, sin((a - 1.7) * 0.5) * 2.4);
          heat += 0.68 * exp(-dot(h, h) * 2.6) ;
          h = vec2(x + 2.2, sin((a - 4.4) * 0.5) * 2.4);
          heat += 0.3 * exp(-dot(h, h) * 3.4);
          vec3 V = normalize(cameraPosition - vWorld);
          vec3 N = normalize(vN);
          vec3 L = normalize(vec3(-0.3, 1.0, 0.6));
          float seam = smoothstep(0.012, 0.0, abs(fract(x * 0.62) - 0.5) / 0.62);
          vec3 metal = vec3(0.13, 0.15, 0.17) * (0.55 + 0.7 * brick) * (1.0 - 0.45 * seam);
          vec3 eye = metal * (0.12 + 1.5 * max(dot(N, L), 0.0)) + vec3(0.5, 0.65, 0.8) * 0.4 * pow(max(dot(N, normalize(L + V)), 0.0), 18.0);
          vec3 warm = palette(heat) * (0.55 + 0.5 * max(dot(N, V), 0.0));
          float line = exp(-abs(vWorld.x - uAt) * 22.0);
          finish(mix(eye, warm, step(vWorld.x, uAt)) + uAccent * line * 0.9, 1.0);
        }`),sheet:v(a,{},"void main() { float d = vUv.y; float spread = abs(vUv.x - 0.5) * 2.0; finish(uAccent, step(spread, 1.0 - d) * (0.05 + 0.24 * d * d) + 0.3 * smoothstep(0.03, 0.0, abs(spread - 1.0 + d)) * d); }",{transparent:!0,depthWrite:!1,side:h.Vs}),steel:new h.aV({color:"#55616d",metalness:.9,roughness:.4}),dark:new h.aV({color:"#1a2027",metalness:.3,roughness:.7}),tube:new h.o1(1,1,9.4,96,1),tyre:new h.o1(1.13,1.13,.34,96,1),roller:new h.o1(.3,.3,.44,40).rotateZ(Math.PI/2),block:new h.kG(.62,.5,2.1),fan:new h.CQ(2.5,2.4),head:new h.kG(.34,.24,.24)}});return w(i),(0,e.f)(()=>{let b=a.uTime.value;d.current&&(d.current.rotation.y=-(.42*b)),i.at.value=h.rB.lerp(3.1*Math.sin(.38*b),3.7*c.x,c.on),f.current&&(f.current.position.x=i.at.value)}),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("directionalLight",{position:[-2,6,4],intensity:2.6,color:"#dbe9ff"}),(0,b.jsxs)("group",{"rotation-z":-.055,children:[(0,b.jsxs)("group",{"rotation-z":Math.PI/2,children:[(0,b.jsx)("group",{ref:d,children:(0,b.jsx)("mesh",{geometry:i.tube,material:i.shell})}),[-2.5,2.5].map(a=>(0,b.jsx)("mesh",{geometry:i.tyre,material:i.steel,position:[0,a,0]},a))]}),[-2.5,2.5].map(a=>(0,b.jsxs)("group",{position:[a,-1.3,0],children:[(0,b.jsx)("mesh",{geometry:i.block,material:i.dark,position:[0,-.42,0]}),[-.72,.72].map(a=>(0,b.jsx)("mesh",{geometry:i.roller,material:i.steel,position:[0,.08,a]},a))]},a))]}),(0,b.jsxs)("group",{ref:f,children:[(0,b.jsx)("mesh",{geometry:i.fan,material:i.sheet,position:[0,1.9,.62],rotation:[-.32,Math.PI/2,0],renderOrder:2}),(0,b.jsx)("mesh",{geometry:i.head,material:i.steel,position:[0,2.95,.95]})]})]})},"ultrasonic-ndt":function({shared:a,hand:c}){let d=(0,g.useRef)(null),f=(0,g.useRef)(null),i=(0,g.useRef)([]),[j]=(0,g.useState)(()=>{let b={value:0};return{from:b,fan:v(a,{uFrom:b},`uniform float uFrom;
        void main() {
          vec2 p = vec2(vLocal.x - uFrom, 0.5 - vLocal.y);
          float r = length(p), a = atan(p.x, p.y);
          float open = smoothstep(0.82, 0.8, abs(a));
          float beam = sin(uTime * 1.5) * 0.76;
          float ray = exp(-pow((a - beam) * 11.0, 2.0));
          float trail = 0.0;
          float wave = 0.5 + 0.5 * sin(r * 62.0 - uTime * 26.0);
          float echo = 0.0;
          vec2 h[3];
          ${y.map(([a,b],c)=>`h[${c}] = vec2(${a.toFixed(2)} - uFrom, 0.5 - (${b.toFixed(2)}));`).join("\n")}
          for (int i = 0; i < 3; i++) {
            float d = length(p - h[i]);
            float ha = atan(h[i].x, h[i].y);
            float hit = exp(-pow((ha - beam) * 7.0, 2.0));
            echo += exp(-pow((r - length(h[i]) + 0.1) * 26.0, 2.0)) * exp(-pow((a - ha) * 7.0, 2.0)) * (0.35 + hit);
            echo += hit * exp(-d * 5.0) * (0.5 + 0.5 * sin(d * 46.0 - uTime * 24.0)) * 0.7;
          }
          float fade = exp(-r * 0.55);
          float heat = clamp(0.2 + 0.12 * wave * fade + ray * (0.26 + 0.2 * wave) * fade + echo * 0.75, 0.0, 1.0);
          float edge = smoothstep(0.02, 0.0, abs(abs(a) - 0.79) * r) * 0.5;
          float alpha = open * clamp(0.16 + ray * 0.5 * fade + echo + trail, 0.0, 0.95) + edge * 0.5;
          finish(palette(heat) , alpha);
        }`,{transparent:!0,depthWrite:!1,side:h.Vs,blending:h.F_}),glass:v(a,{},`void main() {
          vec3 V = normalize(cameraPosition - vWorld);
          float edge = pow(1.0 - abs(dot(normalize(vN), V)), 2.0);
          float brush = texture2D(uNoise, vec2(vLocal.x * 0.2, vLocal.y * 5.0 + vLocal.z * 5.0)).b;
          finish(vec3(0.42, 0.55, 0.68) * (0.35 + 0.5 * brush), 0.1 + 0.24 * edge);
        }`,{transparent:!0,depthWrite:!1,side:h.Vs}),line:new h.NQ({color:"#9fc3e6",transparent:!0,opacity:.75}),hole:new h.aV({color:"#2a333d",metalness:.7,roughness:.35,emissive:"#ffffff",emissiveIntensity:0}),body:new h.aV({color:"#c6ced6",metalness:.92,roughness:.28}),shoe:new h.aV({color:"#23405a",metalness:.1,roughness:.35}),cable:new h.aV({color:"#15191e",roughness:.6}),block:new h.kG(3.6,1.7,1.5).translate(0,-.35,0),edges:new h.nC(new h.kG(3.6,1.7,1.5).translate(0,-.35,0)),sheet:new h.CQ(3.6,1.7).translate(0,-.35,0),drill:new h.o1(.07,.07,1.5,28).rotateX(Math.PI/2),wedge:new h.kG(.72,.16,.56),case1:new h.kG(.6,.3,.46),lead:new h.Dn(new h.$7([new h.cE(.1,.36,0),new h.cE(.25,.85,-.05),new h.cE(.9,1.35,-.3),new h.cE(2.4,1.6,-1.2)]),48,.05,12)}});w(j);let k=(0,g.useMemo)(()=>y.map(()=>j.hole.clone()),[j]);return(0,g.useEffect)(()=>()=>k.forEach(a=>a.dispose()),[k]),(0,e.f)(()=>{let b=a.uTime.value,e=h.rB.lerp(.75*Math.sin(.31*b),1.4*c.x,c.on);j.from.value=e,d.current&&(d.current.position.x=e),f.current&&(f.current.rotation.y=.14*Math.sin(.2*b)+c.y*c.on*.18);let g=.76*Math.sin(1.5*b);y.forEach(([b,c],d)=>{let f=Math.exp(-(((Math.atan2(b-e,.5-c)-g)*7)**2));k[d].emissive.copy(a.uPal.value[3]),k[d].emissiveIntensity=.15+2.6*f})}),(0,b.jsxs)("group",{ref:f,children:[(0,b.jsx)("directionalLight",{position:[-3,5,4],intensity:2.6,color:"#e4eeff"}),(0,b.jsx)("mesh",{geometry:j.block,material:j.glass}),(0,b.jsx)("lineSegments",{geometry:j.edges,material:j.line}),y.map(([a,c],d)=>(0,b.jsx)("mesh",{ref:a=>{i.current[d]=a},geometry:j.drill,material:k[d],position:[a,c,0]},a)),(0,b.jsx)("mesh",{geometry:j.sheet,material:j.fan,renderOrder:2}),(0,b.jsxs)("group",{ref:d,position:[0,.5,0],children:[(0,b.jsx)("mesh",{geometry:j.wedge,material:j.shoe,position:[0,.08,0]}),(0,b.jsx)("mesh",{geometry:j.case1,material:j.body,position:[0,.31,0]}),(0,b.jsx)("mesh",{geometry:j.lead,material:j.cable})]})]})}},A=[{at:[0,6,1],size:[7,1.2],light:2.4},{at:[-6,1.5,2.5],size:[.8,8],light:2.8,colour:"#cfe4ff"},{at:[6,.5,-2],size:[.6,8],light:2,colour:"#bcd8ff"},{at:[2,1,8],size:[6,2],light:.7},{at:[0,-6,0],size:[9,9],light:.3,colour:"#6f86a5"}],B=[],C=j._?13e5:3e6;function D({root:a,onReady:c,sharp:m}){let{gl:n}=(0,f.f)(),{run:q}=(0,j.i)({sharp:m,most:C}),r=(0,f.f)(a=>a.size),t=(0,g.useMemo)(()=>(0,i.w)(),[]),u=(0,g.useMemo)(()=>({...(0,o.L)(),uTime:{value:0},uNoise:{value:l.m.get()}}),[]),v=(0,g.useMemo)(()=>k.m.map(a=>{let b=new h.P6;return b.background=new h.Es(s[a].background),{id:a,scene:b,camera:new h.zm(s[a].fov,1,.3,40),hand:{x:0,y:0,on:0},to:{x:0,y:0,on:0}}}),[]),[w,y]=(0,g.useState)(!1),E=(0,g.useRef)(0);return((0,o.c)(u,a),(0,g.useEffect)(()=>(0,g.startTransition)(()=>y(!0)),[]),(0,g.useEffect)(()=>{let a=(0,p.N)(n,A);for(let{scene:b}of v)b.environment=a.texture;return()=>a.dispose()},[n,v]),(0,g.useEffect)(()=>{let b=a.current;if(!w||!b)return;let c=!1,d=!0,e=!1,f=()=>!c&&e&&q(d),g=new IntersectionObserver(([a])=>{d=a.isIntersecting,f()},{rootMargin:"-2px 0px"});g.observe(b),Promise.allSettled(v.map(({scene:a,camera:b})=>n.compileAsync(a,b))).then(()=>{e=!0,f()});let h=v.map(({id:a,to:c})=>{let d=b.querySelector(`[data-tile="${a}"]`);if(!d||t)return()=>{};let e=a=>{let b=d.getBoundingClientRect();c.x=(a.clientX-b.left)/b.width*2-1,c.y=1-(a.clientY-b.top)/b.height*2,c.on=1},f=()=>{c.on=0};return d.addEventListener("pointermove",e),d.addEventListener("pointerdown",e),d.addEventListener("pointerleave",f),d.addEventListener("pointercancel",f),()=>{d.removeEventListener("pointermove",e),d.removeEventListener("pointerdown",e),d.removeEventListener("pointerleave",f),d.removeEventListener("pointercancel",f)}});return()=>{c=!0,g.disconnect(),h.forEach(a=>a())}},[w,n,v,a,t,q]),(0,e.f)((a,b)=>{let c=Math.min(b,.05);for(let{hand:a,to:b}of(t?0===E.current&&(u.uTime.value=5):u.uTime.value+=c,v))a.x=h.rB.damp(a.x,b.x,7,c),a.y=h.rB.damp(a.y,b.y,7,c),a.on=h.rB.damp(a.on,b.on,5,c)},-1),(0,e.f)(()=>{let b=a.current;if(!b)return;let d=b.getBoundingClientRect();for(let{id:a,scene:c,camera:e}of(n.setScissorTest(!1),n.setClearColor(0,0),n.clear(),n.setScissorTest(!0),n.autoClear=!1,v)){let f=b.querySelector(`[data-tile="${a}"]`);if(!f)continue;let g=f.getBoundingClientRect();if(g.bottom<0||g.top>window.innerHeight)continue;let[h,i]=[g.left-d.left,r.height-(g.bottom-d.top)];n.setViewport(h,i,g.width,g.height),n.setScissor(h,i,g.width,g.height);let j=s[a];e.aspect=g.width/g.height;let k=Math.max(1,1.15/e.aspect);if(e.position.set(...j.camera).multiplyScalar(k),e.lookAt(j.look[0],e.aspect<.9?j.tall??j.look[1]:j.look[1],j.look[2]),e.updateProjectionMatrix(),e.updateMatrixWorld(),"boiler-cleaning"!==a){n.render(c,e);continue}let l=c.getObjectByName("machine"),m=c.getObjectByName("sheet");if(!l||!m||!c.userData.ghost)continue;m.visible=!1,n.clippingPlanes=[x.plane],n.render(c,e),n.clippingPlanes=B;let{background:o}=c;c.background=null,c.overrideMaterial=c.userData.ghost,n.render(c,e),c.overrideMaterial=null,l.visible=!1,m.visible=!0,n.render(c,e),l.visible=!0,c.background=o}n.autoClear=!0,n.setScissorTest(!1),E.current+=1,2===E.current&&c()},1),w)?v.map(({id:a,scene:c,hand:e})=>{let f=z[a];return(0,b.jsx)(g.Fragment,{children:(0,d.q)((0,b.jsx)(f,{shared:u,hand:e}),c,{scene:c})},a)}):null}a.s(["default",0,function(a){let d=(0,g.useMemo)(()=>(0,j.I)(),[]),e=(0,m.Y)(l.m,n.s);return(0,b.jsx)(c.f,{frameloop:"never",dpr:d.read(),gl:{antialias:!0,alpha:!0,powerPreference:"high-performance"},onCreated:({gl:b})=>b.domElement.addEventListener("webglcontextlost",a.onLost),children:e&&(0,b.jsx)(D,{...a,sharp:d})})}],62149)},2997,a=>{var b=a.i(90072),c=a.i(23024),d=a.i(23787),e=a.i(45748),f=a.i(22426);let g=215*f.T,h=f.D.x.wallIn*f.T,i=(f.D.x.wallOut-4)*f.T,j=16*Math.tan(b.rB.degToRad(f.D.aimMaxDeg)),k=f.D.nozzle.face*f.T;function l(a,b,c){let d=c,e=Float32Array.from({length:b*b},()=>(d=Math.imul(d,1664525)+0x3c6ef35f>>>0)/0x100000000),f=a=>a*a*(3-2*a);return(c,d)=>{let g=c/a*b,h=d/a*b,i=Math.floor(g),j=Math.floor(h),k=f(g-i),l=f(h-j),m=(a,c)=>e[c%b*b+a%b];return(m(i,j)*(1-k)+m(i+1,j)*k)*(1-l)+(m(i,j+1)*(1-k)+m(i+1,j+1)*k)*l}}let m=(0,e.q)(function*(){let a=new Uint8Array(262144),c=[l(256,8,3),l(256,16,5),l(256,32,7)],d=[l(256,16,11),l(256,32,13),l(256,64,17)],e=[l(256,48,19),l(256,96,23)],f=[l(256,10,29),l(256,24,31)];for(let b=0;b<256;b++){b%32==0&&(yield);for(let g=0;g<256;g++){let h=(256*b+g)*4;a[h]=255*(.55*c[0](g,b)+.3*c[1](g,b)+.15*c[2](g,b)),a[h+1]=255*(.5*d[0](g,b)+.32*d[1](g,b)+.18*d[2](g,b)),a[h+2]=255*(.6*e[0](g,b)+.4*e[1](g,b));let i=Math.abs(2*(.68*f[0](g,b)+.32*f[1](g,b))-1);a[h+3]=255*Math.max(0,1-2.2*i)}}let g=new b.U7(a,256,256);return g.wrapS=g.wrapT=b.FP,g.magFilter=b.VV,g.minFilter=b.Q4,g.generateMipmaps=!0,g.anisotropy=8,g.needsUpdate=!0,g}),n=(0,e.q)(function*(){let a=c._?32:64,d=(a,b)=>{let c=b;return{cells:a,grid:Float32Array.from({length:a**3},()=>(c=Math.imul(c,1664525)+0x3c6ef35f>>>0)/0x100000000)}},e=a=>a*a*(3-2*a),f=({cells:b,grid:c},d,f,g)=>{let[h,i,j]=[d/a*b,f/a*b,g/a*b],[k,l,m]=[0|h,0|i,0|j],[n,o,p]=[e(h-k),e(i-l),e(j-m)],[q,r,s]=[(k+1)%b,(l+1)%b,(m+1)%b],t=(a,d,e)=>c[(e*b+d)*b+a];return((t(k,l,m)*(1-n)+t(q,l,m)*n)*(1-o)+(t(k,r,m)*(1-n)+t(q,r,m)*n)*o)*(1-p)+((t(k,l,s)*(1-n)+t(q,l,s)*n)*(1-o)+(t(k,r,s)*(1-n)+t(q,r,s)*n)*o)*p},[g,h,i]=[d(4,41),d(8,43),d(16,47)],j=new Uint8Array(a*a*a*2),k=0;for(let b=0;b<a;b++){b%4==0&&(yield);for(let c=0;c<a;c++)for(let d=0;d<a;d++){let a=f(h,d,c,b),e=f(i,d,c,b);j[k++]=255*(.6*f(g,d,c,b)+.28*a+.12*e),j[k++]=255*(.45*a+.55*e)}}let l=new b.HY(j,a,a,a);return l.format=b.V9,l.unpackAlignment=1,l.wrapS=l.wrapT=l.wrapR=b.FP,l.magFilter=l.minFilter=b.VV,l.needsUpdate=!0,l}),o=`
${d.t}uniform float uTime;
uniform float uFlick;
uniform vec4 uLens;
uniform float uThermal;
uniform float uXray;
uniform float uRating;
uniform float uCut;
uniform vec3 uHit;
uniform float uWater;
uniform sampler2D uNoise;
/** 0 = what the eye sees, 1 = what the thermal camera sees */
float thermalAt(vec2 px) {
  return max(uThermal, uLens.w * (1.0 - smoothstep(uLens.z - 1.5, uLens.z, distance(px, uLens.xy))));
}
`;a.s(["R",0,j,"S",0,.35,"W",0,{time:0,valve:1,water:0,point:null,hit:{u:0,v:0},fall:0,far:1,aim:null,explode:0,pose:{build:9,service:0},air:1,force:1,clean:0,phase:"aim",sensor:352,still:!1},"X",0,k,"e",0,16,"h",0,h,"k",0,1e3,"m",0,m,"s",0,-13,"t",0,o,"u",0,g,"v",0,function(){return{uTime:{value:0},uFlick:{value:1},uLens:{value:new b.$i(0,0,1,0)},uThermal:{value:0},uXray:{value:0},uRating:{value:0},uCut:{value:1e3},uScale:{value:1},...(0,d.L)(),uHit:{value:new b.cE(-16,0,0)},uWater:{value:0},uNoise:{value:m.get()},uRelief:{value:null},uTex3:{value:n.get()}}},"w",0,i,"x",0,n,"z",0,1.55])}]);})()