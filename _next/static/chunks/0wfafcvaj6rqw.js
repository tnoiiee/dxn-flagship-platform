(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,47996,a=>{var b=a.i(90072),c=a.i(23787);let d=(0,c.L)(),e=`
uniform float uTime;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 4; i++) { s += a * vn(p); p = p * 2.03 + 17.0; a *= 0.5; }
  return s;
}
float bx(vec2 p, vec2 b, float r) { vec2 d = abs(p) - b + r; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r; }
float fill(float d, float soft) { return 1.0 - smoothstep(-soft, soft, d); }
`,f={slab:`
float heat(vec2 p) {
  float run = p.x - uTime * 0.09;
  float roll = fill(abs(fract(p.x * 2.6) - 0.5) - 0.16, 0.05);
  float h = 0.07 + 0.05 * fbm(p * 5.0) + roll * (0.12 + 0.1 * smoothstep(0.45, 0.1, abs(p.y)));
  float gap = abs(fract(run / 2.3 + 0.42) - 0.5) * 2.3;
  float body = bx(vec2(gap - 1.02, p.y + 0.02), vec2(1.0, 0.235), 0.03);
  float inside = fill(body, 0.006);
  float scale = smoothstep(0.52, 0.66, fbm(vec2(run * 5.0, p.y * 9.0)));
  float hot = 0.93 - 0.3 * smoothstep(-0.11, 0.0, body) - 0.2 * scale + 0.05 * sin(run * 9.0);
  return mix(h + 0.2 * exp(-max(body, 0.0) * 14.0), hot, inside);
}`,strip:`
float heat(vec2 p) {
  float run = p.x - uTime * 0.22;
  float edge = abs(p.y) - 0.4;
  float streak = 0.1 * smoothstep(0.55, 0.75, vn(vec2(run * 0.9, p.y * 26.0)));
  float spot = 0.22 * smoothstep(0.6, 0.78, fbm(vec2(run * 3.0, p.y * 5.0 + 4.0)));
  float hot = 0.9 - 0.34 * smoothstep(-0.12, 0.0, edge) - streak - spot;
  return mix(0.06, hot, fill(edge, 0.006));
}`,switchgear:`
float heat(vec2 p) {
  float h = 0.16 + 0.05 * fbm(p * 3.0) + 0.05 * p.y;
  for (int i = 0; i < 3; i++) {
    float x = (float(i) - 1.0) * 0.3;
    vec2 q = p - vec2(x, 0.0);
    h = mix(h, 0.29, fill(bx(q, vec2(0.105, 0.2), 0.02), 0.005));
    h = mix(h, 0.2, fill(bx(q - vec2(0.0, 0.02), vec2(0.035, 0.07), 0.01), 0.005));
    float wire = fill(abs(q.x + 0.012 * sin(q.y * 20.0)) - 0.021, 0.005) * step(0.2, abs(q.y));
    float warm = i == 1 ? 0.52 * exp(-max(abs(q.y - 0.2) - 0.02, 0.0) * 5.0) * step(0.0, q.y) : 0.0;
    h = mix(h, 0.33 + warm, wire);
    vec2 s = q - vec2(0.0, 0.165);
    h = mix(h, i == 1 ? 0.98 : 0.36, fill(length(s) - 0.035, 0.008));
    if (i == 1) h += 0.5 * exp(-dot(s, s) * 90.0) * (0.92 + 0.08 * sin(uTime * 3.0));
  }
  return h;
}`,tubes:`
float heat(vec2 p) {
  float u = p.x * 11.0;
  float round_ = sqrt(max(0.0, 1.0 - pow(abs(fract(u) - 0.5) * 2.0, 2.0)));
  float slag = smoothstep(0.47, 0.62, fbm(p * 4.2 + vec2(3.0, 1.0)));
  float h = 0.3 + 0.16 * round_ + 0.06 * fbm(p * 9.0);
  h = mix(h, 0.72 + 0.26 * fbm(p * 13.0 + 4.0), slag);
  return h - 0.05 * p.y;
}`,furnace:`
float heat(vec2 p) {
  vec2 q = p - vec2(0.0, 0.1);
  float wall = 0.62 + 0.12 * fbm(p * 3.0 + uTime * 0.1) - 0.16 * exp(-dot(q, q) * 9.0);
  float depth = 0.16 / max(0.02, -q.y);
  float z = depth * 3.0 + uTime * 0.22;
  float floor_ = step(q.y, -0.055) * step(abs(q.x), 0.055 + -q.y * 1.35);
  float bar = fill(abs(fract(z) - 0.5) - 0.3, 0.05);
  float billet = 0.95 - 0.12 * smoothstep(0.25, 1.0, abs(q.x) / (0.055 - q.y * 1.35)) - 0.1 * vn(vec2(q.x * 12.0, floor(z) * 7.0));
  float far = fill(bx(q, vec2(0.17, 0.075), 0.01), 0.006);
  float h = mix(wall, mix(0.5, billet, bar), floor_);
  h = mix(h, 0.44, far * (1.0 - floor_));
  float flame = smoothstep(0.55, 0.95, fbm(vec2(p.x * 3.0 - uTime * 0.9, p.y * 7.0))) * smoothstep(0.1, 0.5, p.y);
  return h + flame * 0.35;
}`,board:`
float heat(vec2 p) {
  float h = 0.17 + 0.04 * fbm(p * 6.0);
  vec2 t = abs(fract(p * vec2(13.0, 15.0)) - 0.5);
  h += 0.045 * fill(min(t.x, t.y) - 0.05, 0.03) * step(0.45, vn(floor(p * vec2(13.0, 15.0)) * 0.7));
  vec2 c = p - vec2(-0.16, 0.05);
  float beat = 0.88 + 0.1 * sin(uTime * 1.6);
  h += 0.34 * exp(-dot(c, c) * 16.0);
  h = mix(h, beat, fill(bx(c, vec2(0.125), 0.008), 0.004));
  h = mix(h, beat + 0.08, fill(bx(c, vec2(0.05), 0.004), 0.004));
  for (int i = 0; i < 6; i++) {
    float f = float(i);
    vec2 q = p - vec2(0.2 + 0.17 * mod(f, 2.0), 0.3 - 0.2 * floor(f / 2.0));
    h = mix(h, 0.3 + 0.32 * hash(vec2(f, 3.0)) + 0.06 * sin(uTime * 2.0 + f), fill(bx(q, vec2(0.062, 0.036), 0.004), 0.004));
  }
  for (int i = 0; i < 7; i++) {
    vec2 q = p - vec2(-0.5 + 0.12 * float(i), -0.33);
    h = mix(h, 0.33 + 0.25 * hash(vec2(float(i), 9.0)), fill(length(q) - 0.036, 0.004));
  }
  return h;
}`,disc:`
float heat(vec2 p) {
  float r = length(p), step_ = floor(uTime * 14.0);
  float a = atan(p.y, p.x) + step_ * 0.83;
  float h = 0.09 + 0.05 * fbm(p * 4.0);
  float ring = fill(abs(r - 0.32) - 0.115, 0.004);
  float hot = 0.62 + 0.3 * pow(0.5 + 0.5 * sin(a * 7.0 + 2.0 * sin(r * 20.0)), 2.0) - 0.5 * pow(abs(r - 0.33) * 6.0, 2.0);
  float hole = fill(length(vec2(fract(a / 6.2832 * 18.0) - 0.5, (r - 0.27 - 0.09 * step(0.5, fract(a / 6.2832 * 9.0))) * 6.0)) - 0.16, 0.04);
  h = mix(h, hot - hole * 0.4, ring);
  h = mix(h, 0.3, fill(abs(r - 0.13) - 0.055, 0.004));
  float pad = fill(bx(p - vec2(0.33, 0.0), vec2(0.13, 0.17), 0.03), 0.006);
  return mix(h, 0.42 + 0.3 * exp(-pow((p.x - 0.25) * 9.0, 2.0)), pad);
}`,chip:`
float heat(vec2 p) {
  float h = 0.12 + 0.03 * vn(p * 40.0);
  vec2 q = abs(p);
  float die = bx(p, vec2(0.36, 0.33), 0.004);
  float wires = fill(abs(fract((q.x > q.y ? p.y : p.x) * 17.0) - 0.5) - 0.12, 0.04) * step(0.0, die) * fill(max(q.x - 0.52, q.y - 0.45), 0.004);
  h = mix(h, 0.36, wires * 0.7);
  float d = fill(die, 0.003);
  vec2 cell = floor((p + 0.5) * vec2(9.0, 8.0));
  float block = 0.32 + 0.3 * hash(cell + 2.0) + 0.05 * step(0.5, fract(p.x * 90.0)) * hash(cell);
  vec2 g = abs(fract((p + 0.5) * vec2(9.0, 8.0)) - 0.5);
  block -= 0.1 * smoothstep(0.44, 0.5, max(g.x, g.y));
  vec2 c = p - vec2(0.1, 0.07);
  block += 0.62 * exp(-dot(c, c) * 60.0) * (0.85 + 0.15 * sin(uTime * 4.0));
  return mix(h, block, d);
}`,goods:`
float heat(vec2 p) {
  float run = p.x - uTime * 0.07;
  float h = 0.14 + 0.03 * fbm(p * 8.0);
  float id = floor(run / 0.42);
  vec2 q = vec2(fract(run / 0.42) * 0.42 - 0.21, p.y);
  float odd = step(0.72, hash(vec2(id, 5.0)));
  float tray = bx(q, vec2(0.155, 0.27), 0.04);
  float food = 0.7 - 0.55 * odd + 0.18 * fbm(q * 12.0 + id) - 0.2 * smoothstep(-0.08, 0.0, tray);
  h = mix(h + 0.2 * exp(-max(tray, 0.0) * 20.0), food, fill(tray, 0.005));
  return h;
}`,glass:`
float heat(vec2 p) {
  float run = p.x - uTime * 0.05;
  float edge = abs(p.y + 0.015 * sin(run * 2.0)) - 0.36;
  float along = 0.84 - 0.2 * smoothstep(-0.7, 0.8, p.x);
  float wave = 0.045 * sin(p.y * 17.0 + 2.0 * vn(vec2(run * 1.5, 2.0))) + 0.05 * fbm(vec2(run * 2.0, p.y * 6.0));
  float h = along + wave - 0.24 * smoothstep(-0.13, 0.0, edge);
  float x = fract(run / 2.1) * 2.1 - 1.05;
  float path = p.y - 0.12 - 0.16 * x - 0.02 * sin(x * 21.0);
  float crack = fill(abs(path) - 0.004, 0.006) * step(abs(x), 0.24);
  h -= crack * 0.34 + 0.1 * exp(-abs(path) * 30.0) * smoothstep(0.32, 0.18, abs(x));
  return mix(0.08 + 0.04 * step(0.9, fract(p.x * 5.0)), h, fill(edge, 0.006));
}`,flame:`
float heat(vec2 p) {
  float h = 0.24 + 0.05 * sqrt(max(0.0, 1.0 - pow(abs(fract(p.x * 14.0) - 0.5) * 2.0, 2.0))) + 0.08 * fbm(p * 5.0);
  for (int i = 0; i < 3; i++) {
    float f = float(i);
    vec2 q = p - vec2((f - 1.0) * 0.56, -0.46);
    float up = clamp(q.y / 0.85, 0.0, 1.0);
    float sway = (fbm(vec2(f * 5.0 + q.y * 3.0 - uTime * 0.9, uTime * 0.35)) - 0.47) * 0.5 * up;
    float wide = 0.05 + 0.2 * sqrt(up) * (1.0 - 0.55 * up);
    float lick = fbm(vec2(q.x * 9.0 + f * 3.0, q.y * 5.0 - uTime * 2.4));
    float body = 1.0 - smoothstep(0.35, 1.05, abs(q.x - sway) / wide + 0.9 * (lick - 0.42) + up * up * 0.55);
    h = max(h, body * step(0.0, q.y) * (0.98 - 0.28 * up + 0.14 * (lick - 0.45)));
    h = max(h, 0.55 * exp(-length(q * vec2(0.8, 0.5)) * 3.2) + 0.1);
  }
  return h;
}`,bead:`
float heat(vec2 p) {
  float torch = -0.62 + fract(uTime * 0.045) * 1.35;
  float h = 0.1 + 0.04 * fbm(p * 6.0) + 0.03 * step(0.0, p.y);
  float back = torch - p.x;
  float weave = 0.012 * sin(p.x * 70.0);
  float behind = step(0.0, back);
  float cool = exp(-max(back, 0.0) * 1.5);
  float bead = fill(abs(p.y + weave) - 0.04, 0.008) * behind;
  float ripple = 0.05 * sin(back * 160.0);
  float zone = exp(-abs(p.y) * (7.0 + 9.0 * exp(-max(back, 0.0) * 3.0))) * mix(exp(back * 18.0), cool, behind);
  h += 0.52 * zone;
  h = mix(h, 0.22 + (0.66 + ripple) * cool, bead);
  float pool = length((p - vec2(torch, 0.0)) * vec2(0.8, 1.0));
  return max(h, 1.02 - smoothstep(0.015, 0.075, pool) * 0.95);
}`,weld:`
float heat(vec2 p) {
  vec2 q = p - vec2(-0.42, 0.44);
  float r = length(q), a = atan(q.x, -q.y);
  float seen = fill(abs(a - 0.62) - 0.52, 0.006) * step(0.06, r) * fill(r - 0.98, 0.004);
  float grain = 0.1 * vn(vec2(a * 90.0, r * 160.0)) + 0.06 * vn(vec2(a * 40.0, r * 60.0));
  float h = 0.1 + grain;
  float floor_ = fill(abs(q.y + 0.78) - 0.006, 0.012) * (0.3 + 0.5 * vn(vec2(a * 30.0, 3.0)));
  h += floor_ * 0.8;
  float ping = 0.86 + 0.1 * sin(uTime * 3.0);
  vec2 f = q - vec2(0.44, -0.52);
  float flaw = fill(length(vec2(dot(f, normalize(q)) * 2.6, dot(f, normalize(vec2(-q.y, q.x))) * 0.9)) - 0.045, 0.03);
  vec2 g = q - vec2(0.36, -0.75);
  h = max(h, max(flaw * ping, 0.72 * fill(length(g * vec2(1.0, 2.4)) - 0.03, 0.03)));
  float beam = exp(-abs(a - 0.62 - 0.52 * sin(uTime * 1.3)) * 60.0) * 0.12;
  return mix(0.03, h + beam, seen);
}`},g=`
varying vec2 vUv;
varying float vRise;
uniform float uAspect;
uniform float uRelief;
uniform float uOn;
void main() {
  vUv = uv;
  float h = uRelief > 0.0 ? heat((uv - 0.5) * vec2(uAspect, 1.0)) : 0.0;
  vRise = h;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position + normal * h * uRelief * uOn, 1.0);
}`,h=`
varying vec2 vUv;
varying float vRise;
uniform float uAspect;
uniform vec2 uGrid;
uniform float uOn;
uniform float uVeil;
void main() {
  if (uOn < 0.004) discard;
  vec2 cell = vUv * uGrid;
  vec2 q = ((floor(cell) + 0.5) / uGrid - 0.5) * vec2(uAspect, 1.0);
  float h = heat(q);
  // flames in front of the subject, for eyes that cannot look through them
  float fire = fbm(vec2(q.x * 4.0 + sin(q.y * 5.0 + uTime) * 0.4, q.y * 2.6 - uTime * 2.1));
  h = mix(h, clamp(0.35 + fire * 1.05, 0.0, 1.0), uVeil);
  vec3 c = palette(h);
  // the picture comes on from the middle outwards, with a bright front
  float away = max(abs(vUv.x - 0.5), abs(vUv.y - 0.5)) * 2.0;
  float front = uOn * 1.15;
  float shown = 1.0 - smoothstep(front - 0.02, front, away);
  c += uAccent * smoothstep(front - 0.12, front, away) * shown * step(uOn, 0.995) * 0.8;
  vec2 rim = min(vUv, 1.0 - vUv) / fwidth(vUv);
  float edge = 1.0 - smoothstep(1.0, 2.2, min(rim.x, rim.y));
  // single pixels show once they are large enough on the screen
  vec2 size = 1.0 / fwidth(cell);
  vec2 line = min(fract(cell), 1.0 - fract(cell)) * size;
  c *= 1.0 - 0.35 * (1.0 - smoothstep(0.4, 1.2, min(line.x, line.y))) * smoothstep(5.0, 9.0, min(size.x, size.y));
  c = mix(c, uAccent, edge);
  gl_FragColor = linearToOutputTexel(vec4(c, shown));
}`;a.s(["B",0,function(a){let b=()=>{let b=getComputedStyle(document.documentElement);d.uPal.value.forEach((a,c)=>a.set(b.getPropertyValue(`--thermal-${c}`).trim())),d.uAccent.value.set(b.getPropertyValue("--accent").trim()),a?.()};return b(),window.addEventListener("dxn:theme",b),()=>window.removeEventListener("dxn:theme",b)},"F",0,function(a,i,j,k,{relief:l=0,on:m=0}={}){return new b.Zg({uniforms:{...d,uTime:k,uAspect:{value:i/j},uGrid:{value:new b.wq(i,j)},uRelief:{value:l},uOn:{value:m},uVeil:{value:0}},vertexShader:e+f[a]+g,fragmentShader:c.t+e+f[a]+h,transparent:!0,side:b.Vs})},"G",0,d,"Q",0,e,"c",0,(a,f,g,h,i={})=>new b.Zg({uniforms:{...d,uTime:a,...f},vertexShader:e+g,fragmentShader:`${c.t}${e}void finish(vec3 c, float a) { gl_FragColor = linearToOutputTexel(vec4(c, a)); }
${h}`,transparent:!0,depthWrite:!1,side:b.Vs,...i}),"s",0,f])},23024,38408,45748,a=>{var b=a.i(30353);a.s(["f",()=>b.D],38408);var b=b,c=a.i(71645),d=a.i(76163);let e=()=>new Promise(a=>setTimeout(a));async function f(a){let b=performance.now();for(;;){let{done:c,value:d}=a.next();if(c)return d;performance.now()-b<12||(await e(),b=performance.now())}}a.s(["G",0,f,"Y",0,function(...a){let[b,d]=(0,c.useState)(!1);return(0,c.useEffect)(()=>{let b=!1;return(async()=>{for(let b of a)await b.prepare();b||d(!0)})(),()=>{b=!0}},[]),b},"Z",0,e,"q",0,function(a){let b,c;return{prepare:()=>c??=f(a()).then(a=>b??=a),get:()=>{if(void 0!==b)return b;let c=a();for(;;){let{done:a,value:d}=c.next();if(a)return b=d}}}}],45748);let g=.75,h=!d.s&&(0,d.Q)(),i=d.s||h,j=h?30:60,k=h?13e5:d.s?14e5:26e5,l={value:1,late:0,fine:0,before:0,over:!1};function m(a,e=k){let{width:f,height:g}=(0,b.D)(a=>a.size),h=(0,b.D)(a=>a.setDpr),i=(0,b.D)(a=>a.gl),j=(0,c.useCallback)(()=>{let b;return h(a.write((b=Math.min(window.devicePixelRatio,2,Math.sqrt(e*l.value/Math.max(1,f*g))),d.s?Math.max(Math.min(1.4,window.devicePixelRatio),b):b)))},[f,g,e,a,h]);return(0,c.useLayoutEffect)(j,[j]),(0,c.useLayoutEffect)(()=>{let{debug:a}=i;a.checkShaderErrors=!1},[i]),j}let n=1e3/60,o=!1,p=a=>a.sort((a,b)=>a-b)[a.length>>1];a.s(["I",0,function(){let a=1;return{read:()=>a,write:b=>a=b}},"_",0,i,"i",0,function(a){let d=(0,b.D)(a=>a.advance),f=(0,b.D)(a=>a.gl),h=(0,b.D)(a=>a.setDpr),i=m(a.sharp,a.most),k=(0,c.useRef)({fit:i,options:a});(0,c.useLayoutEffect)(()=>{k.current={fit:i,options:a}});let q=(0,c.useRef)({request:0,last:0,count:0,time:0,drawn:0,gaps:[],took:[],since:0,asleep:0}),r=(0,c.useCallback)((a=g)=>!!k.current.options.soften?.()||!!function(a,b=g){return!(a.value<=.35)&&(a.value=Math.max(.35,a.value*b),!0)}(l,a)&&(k.current.fit(),!0),[]),s=(0,c.useCallback)(a=>{let b=q.current;if(a===b.request>0)return;if(clearTimeout(b.asleep),!a){cancelAnimationFrame(b.request),b.request=0,b.asleep=setTimeout(()=>{h(.01),k.current.options.rest?.()},1500);return}k.current.fit(),Object.assign(l,{late:0,fine:0}),Object.assign(b,{last:0,drawn:0,since:0,gaps:[],took:[]});let c=a=>{if(b.request=requestAnimationFrame(c),b.last&&b.gaps.push(a-b.last),b.last=a,24===b.gaps.length){let a=Math.max(3,p(b.gaps));n=o?Math.min(n,a):a,o=!0,b.gaps=[]}let e=Math.max(1,Math.floor(1e3/j/n+.3)),i=e*n;if(b.count+=1,b.drawn&&b.count<e&&a-b.drawn<.9*i)return;if(b.count=0,b.drawn&&b.took.push(a-b.drawn),a-b.since>500&&b.took.length>3){var m,q,s;let c=p(b.took)>1.3*i;b.took=[],b.since=a,m=l,q=c,s=r,((m.late=q?m.late+1:0,m.fine=q?0:m.fine+1,2===m.late)?(m.late=0,m.before)?(m.value=m.before,m.before=0,m.over=!0,0):(s(),1):m.fine<20||(m.fine=0,m.before=0,m.over||m.value>=1||(m.before=m.value,m.value=Math.min(1,m.value/g),0)))||k.current.fit()}b.time+=b.drawn?Math.min(.25,(a-b.drawn)/1e3):1/j,b.drawn=a;let{sharp:t}=k.current.options;f.getPixelRatio()!==t.read()&&h(t.read()),d(b.time)};b.request=requestAnimationFrame(c)},[d,f,h,r]);return(0,c.useEffect)(()=>{let a=q.current;return()=>{s(!1),clearTimeout(a.asleep)}},[s]),{run:s,settle:(0,c.useCallback)(async a=>{let b=q.current,c=a.getContext(),{port1:f,port2:g}=new MessageChannel,h=()=>new Promise(a=>{f.onmessage=()=>a(),g.postMessage(0)}),i=async()=>{let a=performance.now();d(b.time+=1/j);let e=c.fenceSync(c.SYNC_GPU_COMMANDS_COMPLETE,0);for(c.flush();e&&c.getSyncParameter(e,c.SYNC_STATUS)===c.UNSIGNALED&&performance.now()-a<1e3;)await h();return c.deleteSync(e),performance.now()-a};k.current.fit();for(let a=0;a<2;a++)await i(),await e();let l=1e3/j*.65;for(let a=0;a<6;a++){let a=[];for(let b=0;b<3;b++)a.push(await i()),await e();let b=Math.min(...a);if(b<l||!r(Math.max(.5,Math.min(.85,l/b*.95))))return}},[d,r])}},"o",0,h,"r",0,m],23024)},23787,a=>{var b=a.i(71645),c=a.i(90072);let d=`
uniform vec3 uPal[5];
uniform vec3 uAccent;
vec3 palette(float t) {
  t = clamp(t, 0.0, 1.0) * 4.0;
  vec3 c = mix(uPal[0], uPal[1], clamp(t, 0.0, 1.0));
  c = mix(c, uPal[2], clamp(t - 1.0, 0.0, 1.0));
  c = mix(c, uPal[3], clamp(t - 2.0, 0.0, 1.0));
  return mix(c, uPal[4], clamp(t - 3.0, 0.0, 1.0));
}
`;a.s(["L",0,()=>({uPal:{value:Array.from({length:5},()=>new c.Es)},uAccent:{value:new c.Es}}),"c",0,function({uPal:a,uAccent:c},d,e){(0,b.useEffect)(()=>{let b=()=>{if(!d.current)return;let b=getComputedStyle(d.current);a.value.forEach((a,c)=>a.set(b.getPropertyValue(`--thermal-${c}`).trim())),c.value.set(b.getPropertyValue("--accent").trim()),e?.()};return b(),window.addEventListener("dxn:theme",b),()=>window.removeEventListener("dxn:theme",b)},[a,c,d,e])},"t",0,d])},28754,a=>{var b=a.i(8560),c=a.i(90072),d=a.i(23787),e=a.i(47996),f=a.i(23024);a.s(["createSpotView",0,function(a,g,h,i){let j=new b.T({canvas:a,antialias:!1,powerPreference:"high-performance"}),k={...e.G,uTime:{value:6},uAspect:{value:1.6},uLimit:{value:-1},uGain:{value:1},uSpot:{value:new c.wq(.5,.5)},uMode:{value:0}},l=new Map,m=new c.kE(new c.CQ(2,2));m.frustumCulled=!1;let n=new c.P6().add(m),o=new c.VT,p=new c.qL(72,40,{depthBuffer:!1,minFilter:c.r8,magFilter:c.r8}),q=new Uint8Array(11520),r=!1,s=!1,t=g,u=!1,v=0,w=0,x=-1e3,y=!1,z=async a=>{t=a;let b=(a=>{let b=l.get(a);if(b)return b;let f=new c.Zg({uniforms:k,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`${d.t}${e.Q}${e.s[a]}
varying vec2 vUv;
uniform float uAspect;
uniform float uLimit;
uniform float uGain;
uniform vec2 uSpot;
uniform float uMode;
float at(vec2 uv) {
  vec2 grid = vec2(floor(300.0 * uAspect), 300.0);
  vec2 cell = (floor(uv * grid) + 0.5) / grid;
  return clamp(heat((cell - 0.5) * vec2(uAspect, 1.0)), 0.0, 1.0);
}
void main() {
  if (uMode > 0.5) {
    // the heat in two bytes; the very first point is the one under the pointer
    float h = at(gl_FragCoord.x < 1.0 && gl_FragCoord.y < 1.0 ? uSpot : vUv) * 255.0;
    gl_FragColor = vec4(floor(h) / 255.0, fract(h), 0.0, 1.0);
    return;
  }
  float h = at(vUv);
  vec3 c = palette(h * uGain);
  if (uLimit >= 0.0) {
    float grey = 0.05 + 0.4 * h;
    float over = step(uLimit, h);
    float front = clamp((h - uLimit) / fwidth(h + 0.0001), 0.0, 1.0);
    c = mix(vec3(grey * 0.85, grey * 0.95, grey), c, over * max(front, 0.6));
  }
  gl_FragColor = linearToOutputTexel(vec4(c, 1.0));
}`,depthTest:!1,depthWrite:!1});return l.set(a,f),f})(a);await j.compileAsync(new c.kE(m.geometry,b),o).catch(()=>{}),r||t!==a||(m.material=b,s=!0,C())},A=async()=>{if(y||r||!s)return;y=!0,k.uMode.value=1,j.setRenderTarget(p),j.render(n,o),j.setRenderTarget(null),k.uMode.value=0;try{await j.readRenderTargetPixelsAsync(p,0,0,72,40,q)}catch{return}finally{y=!1}if(r)return;let a=a=>(q[4*a]+q[4*a+1]/255)/255,b=1,c=0;for(let d=1;d<2880;d++)a(d)>a(b)&&(b=d),a(d)>=k.uLimit.value&&(c+=1);i({spot:a(0),hottest:{x:(b%72+.5)/72,y:1-(Math.floor(b/72)+.5)/40,heat:a(b)},above:c/2879})},B=()=>{j.render(n,o)},C=()=>{!r&&s&&(h||!u)&&(B(),A())},D=a=>{v=requestAnimationFrame(D),a-w<(f.o?48:30)||(k.uTime.value+=Math.min(.1,(a-w)/1e3),w=a,s&&(B(),a-x>90&&(x=a,A())))},E=()=>{let{clientWidth:b,clientHeight:c}=a;if(!b||!c)return;k.uAspect.value=b/c;let d=Math.min(c*devicePixelRatio,f.o?600:900);j.setSize(Math.round(d*b/c),Math.round(d),!1),C()},F=new ResizeObserver(E);F.observe(a);let G=new IntersectionObserver(([a])=>{u=a.isIntersecting&&!document.hidden,cancelAnimationFrame(v),u&&!h&&(w=performance.now(),v=requestAnimationFrame(D))});G.observe(a);let H=(0,e.B)(C);return E(),z(g),{show(a){a!==t&&z(a)},aim(a,b){k.uSpot.value.set(a,1-b),h&&A()},limit(a){k.uLimit.value=a??-1,C()},gain(a){k.uGain.value=a,C()},dispose(){r=!0,cancelAnimationFrame(v),F.disconnect(),G.disconnect(),H(),l.forEach(a=>a.dispose()),m.geometry.dispose(),p.dispose(),j.dispose(),j.forceContextLoss()}}}])}]);})()