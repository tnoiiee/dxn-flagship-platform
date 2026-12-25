(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,52260,a=>{var b=a.i(90072);function c(a){let c,d,e,f=-1,g=0;for(let b=0;b<a.length;++b){let h=a[b];if(void 0===c&&(c=h.array.constructor),c!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(void 0===d&&(d=h.itemSize),d!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(void 0===e&&(e=h.normalized),e!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(-1===f&&(f=h.gpuType),f!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;g+=h.count*d}let h=new c(g),i=new b.f5(h,d,e),j=0;for(let b=0;b<a.length;++b){let c=a[b];if(c.isInterleavedBufferAttribute){let a=j/d;for(let b=0,e=c.count;b<e;b++)for(let e=0;e<d;e++){let d=c.getComponent(b,e);i.setComponent(b+a,e,d)}}else h.set(c.array,j);j+=c.count*d}return void 0!==f&&(i.gpuType=f),i}a.s(["f",0,function(a,d=!1){let e=null!==a[0].index,f=new Set(Object.keys(a[0].attributes)),g=new Set(Object.keys(a[0].morphAttributes)),h={},i={},j=a[0].morphTargetsRelative,k=new b.ld;k.morphTargetsRelative=j;let l=0;for(let b=0;b<a.length;++b){let c=a[b],m=0,n=0;if(e!==(null!==c.index))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let a in c.attributes){if(!f.has(a))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+'. All geometries must have compatible attributes; make sure "'+a+'" attribute exists among all geometries, or in none of them.'),null;void 0===h[a]&&(h[a]=[]),h[a].push(c.attributes[a]),m++}if(m!==f.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+". Make sure all geometries have the same number of attributes."),null;if(j!==c.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in c.morphAttributes){if(!g.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+".  .morphAttributes must be consistent throughout all geometries."),null;if(c.morphAttributes[d].length!==a[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;void 0===i[d]&&(i[d]=[]),i[d].push(c.morphAttributes[d]),n++}if(n!==g.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+". Make sure all geometries have the same number of morph attributes."),null;if(d){let a;if(e)a=c.index.count;else{if(void 0===c.attributes.position)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+". The geometry must have either an index or a position attribute"),null;a=c.attributes.position.count}k.addGroup(l,a,b),l+=a}}if(e){let b=0,c=[];for(let d=0;d<a.length;++d){let e=a[d].index;for(let a=0;a<e.count;++a)c.push(e.getX(a)+b);b+=a[d].attributes.position.count}k.setIndex(c)}for(let a in h){let b=c(h[a]);if(!b)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+a+" attribute."),null;k.setAttribute(a,b)}for(let a in i){let b=i[a][0].length;if(0!==b){k.morphAttributes=k.morphAttributes||{},k.morphAttributes[a]=[];for(let d=0;d<b;++d){let b=[];for(let c=0;c<i[a].length;++c)b.push(i[a][c][d]);let e=c(b);if(!e)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+a+" morphAttribute."),null;k.morphAttributes[a].push(e)}}}return k}])},28753,a=>{var b=a.i(90072),c=a.i(23024),d=a.i(45748),e=a.i(16872);let f=(a,c=a)=>new b.wq(a,c),g=(0,d.q)(function*(){let a=c._?128:256,d=(0,e.y)([(0,e.Q)(a,5,5,1),.5],[(0,e.Q)(a,13,13,2),.32],[(0,e.Q)(a,41,41,3),.18]);yield;let g=(0,e.y)([(0,e.Q)(a,6,a,4),.5],[(0,e.Q)(a,18,a/2,5),.32],[(0,e.Q)(a,3,a/4,6),.18]);yield;let h=(0,e.y)([(0,e.Q)(a,1,a,7),.6],[(0,e.Q)(a,1,90,8),.4]);yield;let i=(0,e.y)([(0,e.Q)(a,60,60,9),.6],[(0,e.Q)(a,120,120,10),.4]);yield;let j=(0,e.y)([(0,e.Q)(a,90,90,11),.5],[(0,e.Q)(a,128,128,12),.5]);yield;let k=(0,e.L)(g,a,1.1,1.5),l=(0,e.L)(h,a,.8,2.4),m=(0,e.L)(i,a,1.4,4);yield;let n=(0,e.L)(j,a,3,3),o=(0,e.m)(d,a,.76,1,1.6),p=(0,e.m)(g,a,.7,1,2);yield;let q=(a,c={})=>new b.Ox({color:a,metalness:0,roughness:.52,roughnessMap:o,normalMap:m,normalScale:f(.1),...c}),r=(a,c,d={})=>new b.Ox({color:a,metalness:1,roughness:c,roughnessMap:o,...d}),s=(a,c)=>new b.Ox({color:a,metalness:.95,roughness:.05,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.5,sheen:.35,sheenRoughness:.25,sheenColor:new b.Es(c)});return{black:r("#1b1d21",.5,{metalness:.7,normalMap:m,normalScale:f(.12)}),plastic:q("#131417",{roughness:.6}),gloss:q("#0c0d0f",{roughness:.24,clearcoat:.6,clearcoatRoughness:.12}),silver:r("#b4b8bd",.4,{metalness:.92,roughnessMap:p,normalMap:k,normalScale:f(.07)}),satin:r("#c3c6ca",.5,{metalness:.75,normalMap:m,normalScale:f(.14)}),steel:r("#b7bbc0",.3,{normalMap:l,normalScale:f(.1),anisotropy:.6,anisotropyRotation:Math.PI/2}),plate:r("#a6aaaf",.38,{normalMap:k,normalScale:f(.06)}),nickel:r("#d3d5d8",.24),gold:r("#cda24d",.3),grey:q("#3a3e45",{roughness:.46,metalness:.2}),red:q("#a90f18",{roughness:.4,clearcoat:.35,clearcoatRoughness:.22}),white:q("#dfe2e5",{roughness:.5}),light:q("#aeb4ba",{roughness:.5}),azure:q("#0a63cf",{roughness:.3,clearcoat:.5,clearcoatRoughness:.16}),blue:q("#143f9e",{roughness:.42,clearcoat:.3,clearcoatRoughness:.25}),rubber:q("#0b0c0d",{roughness:.92}),foam:q("#141517",{roughness:1,normalMap:n,normalScale:f(.7)}),hole:new b.aV({color:"#040506",roughness:.95}),tube:q("#57483c",{metalness:.35,roughness:.8,normalMap:n,normalScale:f(.5)}),brick:q("#7a6653",{roughness:.98,normalMap:n,normalScale:f(1.1)}),pipe:q("#5f666e",{roughness:.55,metalness:.35}),coal:q("#191a1c",{roughness:.85}),board:q("#0d5a3c",{roughness:.42,clearcoat:.4,clearcoatRoughness:.25}),nir:s("#4a1c5c","#b458f0"),germanium:s("#4a3426","#ff9e5e"),midwave:s("#1c4a3c","#6fe0a8"),clear:s("#101a26","#7fc8ff"),lampOn:new b.p$({color:"#7dffb0",toneMapped:!1}),lampBlue:new b.p$({color:"#56c8ff",toneMapped:!1}),lampRed:new b.p$({color:"#ff5a48",toneMapped:!1}),lampWhite:new b.p$({color:"#fff3d8",toneMapped:!1})}});a.s(["f",0,g])},47996,a=>{var b=a.i(90072),c=a.i(23787);let d=(0,c.L)(),e=`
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
`;a.s(["L",0,()=>({uPal:{value:Array.from({length:5},()=>new c.Es)},uAccent:{value:new c.Es}}),"c",0,function({uPal:a,uAccent:c},d,e){(0,b.useEffect)(()=>{let b=()=>{if(!d.current)return;let b=getComputedStyle(d.current);a.value.forEach((a,c)=>a.set(b.getPropertyValue(`--thermal-${c}`).trim())),c.value.set(b.getPropertyValue("--accent").trim()),e?.()};return b(),window.addEventListener("dxn:theme",b),()=>window.removeEventListener("dxn:theme",b)},[a,c,d,e])},"t",0,d])},16872,a=>{var b=a.i(90072);function c(a){let b=a>>>0;return()=>{let a=Math.imul((b=b+0x6d2b79f5>>>0)^b>>>15,1|b);return(((a=a+Math.imul(a^a>>>7,61|a)^a)^a>>>14)>>>0)/0x100000000}}function d(a,c){return a.wrapS=a.wrapT=b.FP,a.repeat.set(c,c),a.magFilter=b.VV,a.minFilter=b.Q4,a.generateMipmaps=!0,a.anisotropy=8,a.colorSpace=b.Ik,a.needsUpdate=!0,a}a.s(["E",0,c,"L",0,function(a,c,e,f){let g=new Uint8Array(c*c*4);for(let b=0;b<c;b++)for(let d=0;d<c;d++){let f=b*c+d,h=(a[b*c+(d+1)%c]-a[b*c+(d+c-1)%c])*e,i=(a[(b+1)%c*c+d]-a[(b+c-1)%c*c+d])*e,j=1/Math.hypot(h,i,1);g[4*f]=(-h*j*.5+.5)*255,g[4*f+1]=(-i*j*.5+.5)*255,g[4*f+2]=(.5*j+.5)*255,g[4*f+3]=255}return d(new b.U7(g,c,c),f)},"Q",0,function(a,b,d,e){let f=c(e),g=Float32Array.from({length:b*d},()=>f()),h=new Float32Array(a*a),i=a=>a*a*(3-2*a),j=new Float32Array(d*a);for(let c=0;c<a;c++){let e=c/a*b,f=Math.floor(e),h=i(e-f),k=f%b,l=(f+1)%b;for(let e=0;e<d;e++)j[e*a+c]=g[e*b+k]*(1-h)+g[e*b+l]*h}for(let b=0;b<a;b++){let c=b/a*d,e=Math.floor(c),f=i(c-e),g=e%d*a,k=(e+1)%d*a;for(let c=0;c<a;c++)h[b*a+c]=j[g+c]*(1-f)+j[k+c]*f}return h},"m",0,function(a,c,e,f,g){let h=new Uint8Array(c*c*4);for(let d=0;d<c*c;d++){let c=255*b.rB.clamp(e+(f-e)*a[d],0,1);h[4*d]=h[4*d+1]=h[4*d+2]=c,h[4*d+3]=255}return d(new b.U7(h,c,c),g)},"y",0,(...a)=>{let b=new Float32Array(a[0][0].length);for(let[c,d]of a)for(let a=0;a<b.length;a++)b[a]+=c[a]*d;return b}])},68883,47368,a=>{var b=a.i(90072),c=a.i(52260),d=a.i(23024);function e(a,b=.005){let c=a.getAttribute("uv");if(!c)return a;for(let a=0;a<c.count;a++)c.setXY(a,c.getX(a)*b,c.getY(a)*b);return c.needsUpdate=!0,a}a.s(["V",0,e,"l",0,class{geometry;seg;rad;r;pts;T;N;B;constructor(a,c,d){this.seg=a,this.rad=c,this.r=d;let e=a+1,f=c+1,g=new Float32Array(e*f*3),h=new Float32Array(e*f*3),i=new Float32Array(e*f*2),j=[];for(let b=0;b<e;b++)for(let d=0;d<f;d++)i[(b*f+d)*2]=d/c,i[(b*f+d)*2+1]=b/a*12;for(let b=0;b<a;b++)for(let a=0;a<c;a++){let c=b*f+a,d=(b+1)*f+a;j.push(c,c+1,d,d,c+1,d+1)}this.geometry=new b.ld,this.geometry.setAttribute("position",new b.f5(g,3).setUsage(b.DT)),this.geometry.setAttribute("normal",new b.f5(h,3).setUsage(b.DT)),this.geometry.setAttribute("uv",new b.f5(i,2)),this.geometry.setIndex(j),this.pts=Array.from({length:e},()=>new b.cE),this.T=Array.from({length:e},()=>new b.cE),this.N=Array.from({length:e},()=>new b.cE),this.B=Array.from({length:e},()=>new b.cE)}update(a){let{seg:c,rad:d,r:e,pts:f,T:g,N:h,B:i}=this;for(let b=0;b<=c;b++){let d=b/c;a.getPointAt(d,f[b]),a.getTangentAt(d,g[b]).normalize()}let j=g[0],k=.9>Math.abs(j.y)?new b.cE(0,1,0):new b.cE(1,0,0);h[0].crossVectors(j,k).normalize(),i[0].crossVectors(j,h[0]).normalize();let l=new b.cE;for(let a=1;a<=c;a++){h[a].copy(h[a-1]),l.crossVectors(g[a-1],g[a]);let c=l.length();if(c>1e-6){l.divideScalar(c);let d=Math.acos(b.rB.clamp(g[a-1].dot(g[a]),-1,1));h[a].applyAxisAngle(l,d)}i[a].crossVectors(g[a],h[a]).normalize()}let m=this.geometry.getAttribute("position"),n=this.geometry.getAttribute("normal"),o=d+1;for(let a=0;a<=c;a++)for(let b=0;b<=d;b++){let c=b/d*Math.PI*2,g=Math.cos(c),j=Math.sin(c),k=g*h[a].x+j*i[a].x,l=g*h[a].y+j*i[a].y,p=g*h[a].z+j*i[a].z,q=a*o+b;n.setXYZ(q,k,l,p),m.setXYZ(q,f[a].x+k*e,f[a].y+l*e,f[a].z+p*e)}m.needsUpdate=!0,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}}],47368);let f=b.rB.degToRad(50),g=(a,b,c)=>(Math.round(50*a)+65536)*0x400000000+(Math.round(50*b)+65536)*131072+Math.round(50*c)+65536;function h(a,c=f){let d=a.index?a.toNonIndexed():a;d!==a&&a.dispose();let e=d.getAttribute("position"),i=e.count,j=new Float32Array(i),k=new Float32Array(i),l=new Float32Array(i/3),m=1024;for(;m<2*i;)m*=2;let n=new Float64Array(m),o=new Int32Array(m).fill(-1),p=new Int32Array(i),q=new Int32Array(i),r=new b.cE,s=new b.cE,t=new b.cE;for(let a=0;a<i/3;a++){r.fromBufferAttribute(e,3*a),s.fromBufferAttribute(e,3*a+1).sub(r),t.fromBufferAttribute(e,3*a+2).sub(r),s.cross(t);let b=s.length()||1,c=3*a;j[c]=s.x,j[c+1]=s.y,j[c+2]=s.z,k[c]=s.x/b,k[c+1]=s.y/b,k[c+2]=s.z/b,l[a]=s.length();for(let b=0;b<3;b++){let c=3*a+b,d=g(e.getX(c),e.getY(c),e.getZ(c)),f=Math.imul(d%0x2000000,0x9e3779b1)^Math.imul(d/0x2000000,0x85ebca6b),h=(f^=f>>>15)&m-1;for(;o[h]>=0&&n[h]!==d;)h=h+1&m-1;n[h]=d,p[c]=o[h],o[h]=c,q[c]=h}}let u=new Float32Array(3*i),v=Math.cos(c);for(let a=0;a<i;a++){let b=3*Math.floor(a/3),c=0,d=0,e=0,f=0,g=0;for(let h=o[q[a]];h>=0;h=p[h]){let a=h-h%3,i=k[b]*k[a]+k[b+1]*k[a+1]+k[b+2]*k[a+2];if(i<v)continue;c+=j[a],d+=j[a+1],e+=j[a+2];let m=l[a/3];g+=m,i>.99999&&(f+=m)}f>.75*g&&(c=k[b],d=k[b+1],e=k[b+2]);let h=Math.sqrt(c*c+d*d+e*e)||1;u[3*a]=c/h,u[3*a+1]=d/h,u[3*a+2]=e/h}return d.setAttribute("normal",new b.f5(u,3)),d}let i=a=>{let b=a.map(a=>{let b=a.index?a.toNonIndexed():a;return b.getAttribute("normal")||b.computeVertexNormals(),b}),d=(0,c.f)(b,!1);return a.forEach(a=>a.dispose()),d};function j(a,c,d,e,f){let g=new b.Ow;return g.moveTo(a+f,d),g.lineTo(c-f,d),g.absarc(c-f,d+f,f,-Math.PI/2,0,!1),g.lineTo(c,e-f),g.absarc(c-f,e-f,f,0,Math.PI/2,!1),g.lineTo(a+f,e),g.absarc(a+f,e-f,f,Math.PI/2,Math.PI,!1),g.lineTo(a,d+f),g.absarc(a+f,d+f,f,Math.PI,1.5*Math.PI,!1),g}function k(a,c,f=.8,g=2,i=18){let j=new b.Jy(a,{depth:Math.max(.05,c-2*f),bevelEnabled:f>0,bevelSize:f,bevelOffset:-f,bevelThickness:f,bevelSegments:g,curveSegments:d._?Math.max(4,Math.round(.6*i)):i});return j.translate(0,0,f),e(h(j))}function l(a,c,e=72,g=f,i=!1){let j;j=e;let k=(e=d._?j%24==0?j/2:Math.max(8,8*Math.round(.55*j/8)):j)+1,m=[],n=[],o=[],p=0;a.forEach((b,d)=>{d&&(p+=Math.max(Math.abs(b-a[d-1]),Math.abs(c(0,b,d)-c(0,a[d-1],d-1))));for(let a=0;a<=e;a++){let f=a/e*Math.PI*2,g=c(f,b,d);m.push(b,Math.cos(f)*g,Math.sin(f)*g),n.push(a/e*2,p/200)}});for(let b=0;b<a.length-1;b++)for(let a=0;a<e;a++){let c=b*k+a,d=c+k;i?o.push(c,d,c+1,d,d+1,c+1):o.push(c,c+1,d,d,c+1,d+1)}let q=new b.ld;return q.setAttribute("position",new b.ki(m,3)),q.setAttribute("uv",new b.ki(n,2)),q.setIndex(o),h(q,g)}function m(a,c=.6,d=72,e=!1){let f=n(a,c,3);return l(f.map(a=>a[1]),(a,b,c)=>f[c][0],d,b.rB.degToRad(32),e)}function n(a,c,d=4){let e=[a[0]];for(let f=1;f<a.length-1;f++){let[g,h]=a[f-1],[i,j]=a[f],[k,l]=a[f+1],m=Math.hypot(g-i,h-j),n=Math.hypot(k-i,l-j),o=[(g-i)/m,(h-j)/m],p=[(k-i)/n,(l-j)/n],q=Math.acos(b.rB.clamp(o[0]*p[0]+o[1]*p[1],-1,1))/2;if(q>1.5){e.push(a[f]);continue}let r=Math.min(c/Math.tan(q),.45*m,.45*n),s=[i+o[0]*r,j+o[1]*r],t=[i+p[0]*r,j+p[1]*r];for(let a=0;a<=d;a++){let b=a/d,c=1-b;e.push([c*c*s[0]+2*c*b*i+b*b*t[0],c*c*s[1]+2*c*b*j+b*b*t[1]])}}return e.push(a[a.length-1]),e}let o=Math.PI/3;a.s(["B",0,h,"C",0,j,"D",0,i,"E",0,function(a,c){let d=new b.as;return i(a.map((a,e)=>{d.setFromUnitVectors(new b.cE(0,0,1),new b.cE(...a.n));let f=new b.cE(...a.p).addScaledVector(new b.cE(...a.n),.12);return new b.x5(Array.isArray(c)?c[e]:c,20).applyMatrix4(new b.nd().compose(f,d,new b.cE(1,1,1)))}))},"I",0,function(a){let c=a.getAttribute("position"),d=a.getAttribute("normal"),e=new Float32Array(4*c.count);for(let a=0;a<c.count;a++){let b=Math.hypot(d.getY(a),d.getZ(a))>.3,f=b&&d.getY(a)*c.getY(a)+d.getZ(a)*c.getZ(a)<0?-1:1,g=(b?d.getY(a):c.getY(a))*f,h=(b?d.getZ(a):c.getZ(a))*f,i=Math.hypot(g,h)||1;e.set([0,-h/i,g/i,1],4*a)}return a.setAttribute("tangent",new b.f5(e,4)),a},"K",0,l,"L",0,function(a,b,c,e,f,g=72,h=!1){let i=Math.max(4,Math.round((b-a)/f*(d._?4:8))),j=Array.from({length:i+1},(c,d)=>a+(b-a)*d/i),k=c=>Math.min(1,(c-a)/f,(b-c)/f);return l(j,(b,d)=>{let g=Math.abs(2*((((d-a)/f-b/(2*Math.PI))%1+1)%1)-1);return h?c+e*(1-g)*k(d):c-e+e*(1-g)*k(d)},g,.9,h)},"P",0,function(a,b,c=0){let d=.066*a,e=[];for(let a=0;a<=5;a++)e.push(d*a/5);for(let a=5;a>=0;a--)e.push(b-d*a/5);let f=[l(e,(c,d)=>Math.min(a/2/Math.cos((c%o+o)%o-o/2),.475*a+1.73*Math.min(d,b-d)),72,.42),m([[.475*a,b],[c?c+.8:.01,b]],.2,72),m([[c||.01,0],[.475*a,0]],.2,72)];return c&&f.push(m([[c+.8,b],[c,b-.8],[c,0]],.1,48)),i(f)},"W",0,function(a,c,e){let f=new b.cE(...a),g=new b.cE(...c).sub(f),h=g.length(),i=2*Math.max(3,Math.round(h/(e*(d._?2.6:1.5)))),j=l(Array.from({length:i+1},(a,b)=>h*b/i),(a,b,c)=>0===c||c===i?.45*e:e*(c%2?1.01:.94),8,1.2);return j.applyQuaternion(new b.as().setFromUnitVectors(new b.cE(1,0,0),g.normalize())),j.translate(f.x,f.y,f.z)},"Z",0,m,"g",0,function(a,c){let d=new b.as,e=new b.cE(1,1,1),f=i(c.map((c,f)=>{d.setFromUnitVectors(new b.cE(1,0,0),new b.cE(...c.n));let g=new b.nd().compose(new b.cE(...c.p),d,e);return a.clone().applyMatrix4(new b.nd().makeRotationX(.7*f)).applyMatrix4(g)}));return a.dispose(),f},"i",0,(a,c=10)=>new b.pB(a.getPoints(c).reverse()),"k",0,function(a,c,d,e,f=.7){let g=n(a,d,8),h=[],i=[];return g.forEach((a,b)=>{let d=g[Math.max(0,b-1)],e=g[Math.min(g.length-1,b+1)],f=Math.hypot(e[0]-d[0],e[1]-d[1]),j=[-(e[1]-d[1])/f,(e[0]-d[0])/f];h.push([a[0]+j[0]*c/2,a[1]+j[1]*c/2]),i.push([a[0]-j[0]*c/2,a[1]-j[1]*c/2])}),k(new b.Ow([...h,...i.reverse()].map(a=>new b.wq(...a))),e,f,2)},"m",0,function(a,c,d,e=0){let f=new b.Ow;f.absarc(0,0,c,0,2*Math.PI,!1),f.holes.push((a=>{let c=new b.pB;for(let b=0;b<=6;b++){let d=-(b*Math.PI)/3;b?c.lineTo(Math.cos(d)*a,Math.sin(d)*a):c.moveTo(a,0)}return c})(.52*c));let g=[k(f,d,Math.min(.9,.18*c),2,12)];if(e){let a=new b.Ow;a.absarc(0,0,c*e,0,2*Math.PI,!1);let d=k(a,1.3,.35,1,14);g[0].translate(0,0,1.3),g.push(d)}let h=i(g),j=new b.x5(.56*c,6);j.translate(0,0,.35*d+1.3*!!e);let l=new b.as,m=new b.cE(0,0,1),n=c=>i(a.map((a,d)=>{l.setFromUnitVectors(m,new b.cE(...a.n));let e=new b.nd().compose(new b.cE(...a.p),l,new b.cE(1,1,1));return c.clone().applyMatrix4(new b.nd().makeRotationZ(1.7*d)).applyMatrix4(e)})),o={head:n(h),floor:n(j)};return h.dispose(),j.dispose(),o},"n",0,(a,c,d)=>{let e=new b.pB;return e.absarc(a,c,d,0,2*Math.PI,!0),e},"r",0,function(a,c,d,e,f=28){let g=[],i=(a,b,c,d)=>{let e=g[g.length-1];g.push({x:a,y:b,nx:c,ny:d,s:e?e.s+Math.hypot(a-e.x,b-e.y):0})};for(let b=0;b<=8;b++)i(-a+2*a*b/8,c,0,1);for(let b=1;b<=f;b++){let d=Math.PI/2-Math.PI*b/f;i(a+Math.cos(d)*c,Math.sin(d)*c,Math.cos(d),Math.sin(d))}for(let b=1;b<=8;b++)i(a-2*a*b/8,-c,0,-1);for(let b=1;b<=f;b++){let d=-Math.PI/2-Math.PI*b/f;i(-a+Math.cos(d)*c,Math.sin(d)*c,Math.cos(d),Math.sin(d))}let j=[[-d/2,-e],[-d/2,-.7],[-d/2+.7,0],[d/2-.7,0],[d/2,-.7],[d/2,-e]],k=[],l=[],m=[];for(let a of g)for(let[b,c]of j)k.push(a.x+a.nx*c,a.y+a.ny*c,b),l.push(a.s/200,b/200);let n=j.length;for(let a=0;a<g.length-1;a++)for(let b=0;b<n-1;b++){let c=a*n+b;m.push(c,c+1,c+n,c+1,c+n+1,c+n)}let o=new b.ld;return o.setAttribute("position",new b.ki(k,3)),o.setAttribute("uv",new b.ki(l,2)),o.setIndex(m),h(o,.5)},"s",0,function(a,b,c,d=1.2,e=d){let f=k(j(-a/2,a/2,-b/2,b/2,e),c,d,3,6);return f.translate(0,0,-c/2),f},"t",0,function(a,b,c,d=.6,e=18){let f=k(a,c,d,2,e);return f.rotateX(-Math.PI/2),f.translate(0,b,0),f},"x",0,k,"y",0,(a,c,d,e=[0,0,0])=>new b.nd().makeBasis(new b.cE(...a),new b.cE(...c),new b.cE(...d)).setPosition(...e)],68883)}]);})()