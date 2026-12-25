(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,98903,75961,a=>{var b=a.i(30353);a.s(["f",()=>b.F],98903);var c=a.i(43476),d=a.i(38408),e=a.i(71645),f=a.i(90072),g=a.i(8560);let h=[{at:[0,5.5,.6],size:[5.5,1.6],light:1.5},{at:[-5.5,.8,1.6],size:[.75,8],light:4.2},{at:[5.5,.5,-1.2],size:[.45,8],light:2.2},{at:[0,.9,-6.5],size:[10,.35],light:3.2},{at:[3,2.2,5.5],size:[2.4,2.4],light:1.1,colour:"#ffe8cf"},{at:[0,-6,0],size:[9,9],light:.5,colour:"#d8d4cc"},{at:[7,2.5,2.5],size:[3.5,7],light:.35},{at:[1.5,3.5,8],size:[7,3],light:.3}];function i(a,b=h){let c=new f.P6;for(let{at:a,size:d,light:e,colour:g="#ffffff"}of b){let b=new f.p$({side:f.Vs,toneMapped:!1});b.color.set(g).multiplyScalar(e);let h=new f.kE(new f.CQ(...d),b);h.position.set(...a),h.lookAt(0,0,0),c.add(h)}let d=new g.c(a),e=d.fromScene(c);for(let a of(d.dispose(),c.children))a.geometry.dispose(),a.material.dispose();return e}a.s(["N",0,i,"O",0,function({shadowSize:a}){let b=(0,d.f)(a=>a.gl),f=(0,d.f)(a=>a.scene);return(0,e.useEffect)(()=>{let a=i(b);return f.environment=a.texture,f.environmentIntensity=1.13,f.environmentRotation.y=-.5,()=>{f.environment=null,a.dispose()}},[b,f]),(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("spotLight",{position:[2.6,7.4,6.6],intensity:150,angle:.5,penumbra:1,color:"#fff5ea",castShadow:!0,"shadow-mapSize":[a,a],"shadow-bias":-12e-5,"shadow-normalBias":.028,"shadow-camera-near":4,"shadow-camera-far":20}),(0,c.jsx)("directionalLight",{position:[-5.5,3.8,-4.5],intensity:5.8,color:"#eaf0ff"}),(0,c.jsx)("directionalLight",{position:[4.8,-1.2,-5.5],intensity:2.3,color:"#f4efe8"}),(0,c.jsx)("pointLight",{position:[0,.2,4.4],intensity:26,color:"#fff0de"})]})}],75961)},75056,a=>{var b=a.i(30353),c=a.i(71645),d=a.i(8560),e=a.i(90072);a.S([e,"ACESFilmicToneMapping,c2,AddEquation,qR,AddOperation,Kc,AdditiveAnimationBlendMode,Ti,AdditiveBlending,tq,AgXToneMapping,Li,AlphaFormat,jL,AlwaysCompare,IL,AlwaysDepth,Io,AlwaysStencilFunc,nS,AmbientLight,C3,AnimationAction,iB,AnimationClip,a7,AnimationLoader,bz,AnimationMixer,EV,AnimationObjectGroup,j_,AnimationUtils,Je,ArcCurve,lv,ArrayCamera,sm,ArrowHelper,lO,AttachedBindMode,CI,Audio,H,AudioAnalyser,He,AudioContext,g$,AudioListener,pl,AudioLoader,iw,AxesHelper,n8,BackSide,tw,BasicDepthPacking,Yx,BasicShadowMap,bS,BatchedMesh,Hl,BezierInterpolant,IF,Bone,So,BooleanKeyframeTrack,CA,Box2,Xl,Box3,VQ,Box3Helper,rp,BoxGeometry,kG,BoxHelper,av,BufferAttribute,f5,BufferGeometry,ld,BufferGeometryLoader,Kb,ByteType,tr,Cache,BO,Camera,VT,CameraHelper,gO,CanvasTexture,Nk,CapsuleGeometry,aQ,CatmullRomCurve3,$7,CineonToneMapping,d4,CircleGeometry,x5,ClampToEdgeWrapping,Jr,Clock,mR,Color,Es,ColorKeyframeTrack,Hw,ColorManagement,v0,Compatibility,zH,CompressedArrayTexture,wQ,CompressedCubeTexture,zn,CompressedTexture,ZR,CompressedTextureLoader,pt,ConeGeometry,e0,ConstantAlphaFactor,Zl,ConstantColorFactor,Zh,Controls,w1,CubeCamera,pg,CubeDepthTexture,Ag,CubeReflectionMapping,Zm,CubeRefractionMapping,oE,CubeTexture,z0,CubeTextureLoader,Mt,CubicBezierCurve,qc,CubicBezierCurve3,Kt,CubicInterpolant,Xv,CullFaceBack,b$,CullFaceFront,Xe,CullFaceFrontBack,pA,CullFaceNone,I5,Curve,c_,CurvePath,WE,CustomBlending,UM,CustomToneMapping,lG,CylinderGeometry,o1,Cylindrical,Vn,Data3DTexture,HY,DataArrayTexture,N,DataTexture,U7,DataTextureLoader,Iq,DataUtils,km,DecrementStencilOp,D$,DecrementWrapStencilOp,$G,DefaultLoadingManager,rA,DepthFormat,tF,DepthStencilFormat,nE,DepthTexture,ei,DetachedBindMode,OH,DirectionalLight,ya,DirectionalLightHelper,mZ,DiscreteInterpolant,sB,DodecahedronGeometry,Va,DoubleSide,Vs,DstAlphaFactor,bf,DstColorFactor,eq,DynamicCopyUsage,yF,DynamicDrawUsage,DT,DynamicReadUsage,Af,EdgesGeometry,nC,EllipseCurve,ig,EqualCompare,WG,EqualDepth,u4,EqualStencilFunc,CW,EquirectangularReflectionMapping,qM,EquirectangularRefractionMapping,fe,Euler,FS,EventDispatcher,q7,ExternalTexture,UN,ExtrudeGeometry,Jy,FileLoader,qJ,Float16BufferAttribute,OS,Float32BufferAttribute,ki,FloatType,h5,Fog,n5,FogExp2,IM,FramebufferTexture,v6,FrontSide,de,Frustum,eW,FrustumArray,ft,GLBufferAttribute,bj,GLSL1,oJ,GLSL3,n,GreaterCompare,UW,GreaterDepth,fu,GreaterEqualCompare,Yi,GreaterEqualDepth,mT,GreaterEqualStencilFunc,VC,GreaterStencilFunc,QX,GridHelper,TK,Group,C9,HTMLTexture,mU,HalfFloatType,HN,HemisphereLight,VF,HemisphereLightHelper,G$,IcosahedronGeometry,Pg,ImageBitmapLoader,li,ImageLoader,x1,ImageUtils,ph,IncrementStencilOp,vM,IncrementWrapStencilOp,n2,InstancedBufferAttribute,VZ,InstancedBufferGeometry,Kx,InstancedInterleavedBuffer,hC,InstancedMesh,YJ,Int16BufferAttribute,fs,Int32BufferAttribute,z7,Int8BufferAttribute,dn,IntType,_h,InterleavedBuffer,k4,InterleavedBufferAttribute,Zq,Interpolant,fN,InterpolateBezier,g3,InterpolateDiscrete,wu,InterpolateLinear,cf,InterpolateSmooth,hG,InterpolationSamplingMode,bJ,InterpolationSamplingType,gY,InvertStencilOp,d5,KeepStencilOp,HR,KeyframeTrack,DI,LOD,T4,LatheGeometry,rj,Layers,DV,LessCompare,BI,LessDepth,Ku,LessEqualCompare,Ey,LessEqualDepth,WO,LessEqualStencilFunc,A0,LessStencilFunc,v1,Light,Ms,LightProbe,Te,LightShadow,Ws,Line,DL,Line3,_i,LineBasicMaterial,NQ,LineCurve,n6,LineCurve3,CH,LineDashedMaterial,rd,LineLoop,XK,LineSegments,a1,LinearFilter,VV,LinearInterpolant,wC,LinearMipMapLinearFilter,Zw,LinearMipMapNearestFilter,Y1,LinearMipmapLinearFilter,Q4,LinearMipmapNearestFilter,_j,LinearSRGBColorSpace,Rg,LinearToneMapping,N9,LinearTransfer,R7,Loader,cD,LoaderUtils,kZ,LoadingManager,im,LoopOnce,ix,LoopPingPong,tn,LoopRepeat,H8,MOUSE,vN,Material,C2,MaterialBlending,sM,MaterialLoader,vr,MathUtils,rB,Matrix2,p9,Matrix3,hm,Matrix4,nd,MaxEquation,Fb,Mesh,kE,MeshBasicMaterial,p$,MeshDepthMaterial,QQ,MeshDistanceMaterial,JA,MeshLambertMaterial,ht,MeshMatcapMaterial,wi,MeshNormalMaterial,y6,MeshPhongMaterial,Z8,MeshPhysicalMaterial,Ox,MeshStandardMaterial,aV,MeshToonMaterial,bR,MinEquation,Tv,MirroredRepeatWrapping,p2,MixOperation,yG,MultiplyBlending,HU,MultiplyOperation,Dv,NearestFilter,r8,NearestMipMapLinearFilter,$h,NearestMipMapNearestFilter,Rh,NearestMipmapLinearFilter,Iy,NearestMipmapNearestFilter,o8,NeutralToneMapping,x8,NeverCompare,K5,NeverDepth,G3,NeverStencilFunc,T0,NoBlending,A1,NoColorSpace,Ik,NoNormalPacking,nN,NoToneMapping,rK,NormalAnimationBlendMode,Aq,NormalBlending,F_,NormalGAPacking,GW,NormalRGPacking,AK,NotEqualCompare,ej,NotEqualDepth,tt,NotEqualStencilFunc,nY,NumberKeyframeTrack,KC,Object3D,t,ObjectLoader,JD,ObjectSpaceNormalMap,dV,OctahedronGeometry,R6,OneFactor,Vt,OneMinusConstantAlphaFactor,Cn,OneMinusConstantColorFactor,LP,OneMinusDstAlphaFactor,PX,OneMinusDstColorFactor,_k,OneMinusSrcAlphaFactor,oL,OneMinusSrcColorFactor,b4,OrthographicCamera,Sc,PCFShadowMap,i8,PCFSoftShadowMap,up",0,d,"PMREMGenerator,c",0,e,"Path,pB,PerspectiveCamera,zm,Plane,_m,PlaneGeometry,CQ,PlaneHelper,WJ,PointLight,SN,PointLightHelper,zs,Points,sy,PointsMaterial,Nj,PolarGridHelper,bL,PolyhedronGeometry,Ko,PositionalAudio,n3,PropertyBinding,lx,PropertyMixer,NE,QuadraticBezierCurve,AG,QuadraticBezierCurve3,pN,Quaternion,as,QuaternionKeyframeTrack,eb,QuaternionLinearInterpolant,of,R11_EAC_Format,va,RED_GREEN_RGTC2_Format,an,RED_RGTC1_Format,jX,REVISION,Tu,RG11_EAC_Format,M7,RGBADepthPacking,Wq,RGBAFormat,W1,RGBAIntegerFormat,Hi,RGBA_ASTC_10x10_Format,h4,RGBA_ASTC_10x5_Format,lD,RGBA_ASTC_10x6_Format,sC,RGBA_ASTC_10x8_Format,$s,RGBA_ASTC_12x10_Format,Am,RGBA_ASTC_12x12_Format,pa,RGBA_ASTC_4x4_Format,Ap,RGBA_ASTC_5x4_Format,CY,RGBA_ASTC_5x5_Format,$c,RGBA_ASTC_6x5_Format,te,RGBA_ASTC_6x6_Format,GB,RGBA_ASTC_8x5_Format,eo,RGBA_ASTC_8x6_Format,GI,RGBA_ASTC_8x8_Format,NA,RGBA_BPTC_Format,Sh,RGBA_ETC2_EAC_Format,zJ,RGBA_PVRTC_2BPPV1_Format,bM,RGBA_PVRTC_4BPPV1_Format,kQ,RGBA_S3TC_DXT1_Format,UP,RGBA_S3TC_DXT3_Format,Cv,RGBA_S3TC_DXT5_Format,U8,RGBDepthPacking,U6,RGBFormat,rs,RGBIntegerFormat,Sa,RGB_BPTC_SIGNED_Format,jY,RGB_BPTC_UNSIGNED_Format,J2,RGB_ETC1_Format,Lx,RGB_ETC2_Format,PE,RGB_PVRTC_2BPPV1_Format,rH,RGB_PVRTC_4BPPV1_Format,BF,RGB_S3TC_DXT1_Format,Ba,RGDepthPacking,X4,RGFormat,V9,RGIntegerFormat,PB,RawShaderMaterial,or,Ray,Wk,Raycaster,zx,RectAreaLight,aU,RedFormat,Tr,RedIntegerFormat,at,ReinhardToneMapping,Gr,RenderObjectRefreshType,L,RenderTarget,k$,RenderTarget3D,C8,RepeatWrapping,FP,ReplaceStencilOp,zA,ReverseSubtractEquation,k,RingGeometry,qZ,SIGNED_R11_EAC_Format,QR,SIGNED_RED_GREEN_RGTC2_Format,r2,SIGNED_RED_RGTC1_Format,N3,SIGNED_RG11_EAC_Format,j6,SRGBColorSpace,nj,SRGBTransfer,W7,Scene,P6",0,d,"ShaderChunk,Y,ShaderLib,_",0,e,"ShaderMaterial,Zg,ShadowMaterial,r7,Shape,Ow,ShapeGeometry,pY,ShapePath,RC,ShapeUtils,DE,ShortType,Fh,Skeleton,S$,SkeletonHelper,xV,SkinnedMesh,mN,Source,j$,Sphere,L0,SphereGeometry,Gu,Spherical,tQ,SphericalHarmonics3,uk,SplineCurve,p,SpotLight,Ou,SpotLightHelper,VG,Sprite,r$,SpriteMaterial,xK,SrcAlphaFactor,tx,SrcAlphaSaturateFactor,AP,SrcColorFactor,Ch,StaticCopyUsage,P2,StaticDrawUsage,f8,StaticReadUsage,wL,StereoCamera,Av,StreamCopyUsage,GS,StreamDrawUsage,cq,StreamReadUsage,_K,StringKeyframeTrack,Sj,SubtractEquation,EI,SubtractiveBlending,DU,TOUCH,_l,TangentSpaceNormalMap,fw,TetrahedronGeometry,SW,Texture,Sk,TextureLoader,H5,TextureSource,dx,TextureUtils,K0,Timer,US,TimestampQuery,RG,TorusGeometry,fa,TorusKnotGeometry,eL,Triangle,x3,TriangleFanDrawMode,wD,TriangleStripDrawMode,ol,TrianglesDrawMode,pV,TubeGeometry,Dn,UVMapping,cl,Uint16BufferAttribute,_1,Uint32BufferAttribute,$3,Uint8BufferAttribute,Xf,Uint8ClampedBufferAttribute,wE,Uniform,MY,UniformsGroup,mY",0,d,"UniformsLib,O",0,e,"UniformsUtils,SP,UnsignedByteType,Zi,UnsignedInt101111Type,_L,UnsignedInt248Type,bH,UnsignedInt5999Type,CV,UnsignedIntType,MC,UnsignedShort4444Type,F9,UnsignedShort5551Type,Fi,UnsignedShortType,Za,VSMShadowMap,TR,Vector2,wq,Vector3,cE,Vector4,$i,VectorKeyframeTrack,EA,VideoFrameTexture,vw,VideoTexture,TS,WebGL3DRenderTarget,KR,WebGLArrayRenderTarget,VH,WebGLCoordinateSystem,wy",0,d,"WebGLCubeRenderTarget,P",0,e,"WebGLRenderTarget,qL",0,d,"WebGLRenderer,T,WebGLUtils,U",0,e,"WebGPUCoordinateSystem,Yf,WebXRController,_H,WireframeGeometry,nw,WrapAroundEnding,hs,ZeroCurvatureEnding,JX,ZeroFactor,DB,ZeroSlopeEnding,_n,ZeroStencilOp,R8,createCanvasElement,Nx,error,BQ,getConsoleFunction,ZF,log,W5,setConsoleFunction,Fl,warn,TO,warnOnce,DM"],32009);var f=a.i(32009);function g(a,b){let c;return(...d)=>{window.clearTimeout(c),c=window.setTimeout(()=>a(...d),b)}}let h=["x","y","top","bottom","left","right","width","height"];var i=a.i(46791),j=a.i(43476);function k({ref:a,children:d,fallback:e,resize:i,style:l,gl:m,events:n=b.f,eventSource:o,eventPrefix:p,shadows:q,linear:r,flat:s,legacy:t,orthographic:u,frameloop:v,dpr:w,performance:x,raycaster:y,camera:z,scene:A,onPointerMissed:B,onCreated:C,...D}){c.useMemo(()=>(0,b.e)(f),[]);let E=(0,b.u)(),[F,G]=function({debounce:a,scroll:b,polyfill:d,offsetSize:e}={debounce:0,scroll:!1,offsetSize:!1}){var f,i,j;let k=d||("u"<typeof window?class{}:window.ResizeObserver);if(!k)throw Error("This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills");let[l,m]=(0,c.useState)({left:0,top:0,width:0,height:0,bottom:0,right:0,x:0,y:0}),n=(0,c.useRef)({element:null,scrollContainers:null,resizeObserver:null,lastBounds:l,orientationHandler:null}),o=a?"number"==typeof a?a:a.scroll:null,p=a?"number"==typeof a?a:a.resize:null,q=(0,c.useRef)(!1);(0,c.useEffect)(()=>(q.current=!0,()=>void(q.current=!1)));let[r,s,t]=(0,c.useMemo)(()=>{let a=()=>{let a,b;if(!n.current.element)return;let{left:c,top:d,width:f,height:g,bottom:i,right:j,x:k,y:l}=n.current.element.getBoundingClientRect(),o={left:c,top:d,width:f,height:g,bottom:i,right:j,x:k,y:l};n.current.element instanceof HTMLElement&&e&&(o.height=n.current.element.offsetHeight,o.width=n.current.element.offsetWidth),Object.freeze(o),q.current&&(a=n.current.lastBounds,b=o,!h.every(c=>a[c]===b[c]))&&m(n.current.lastBounds=o)};return[a,p?g(a,p):a,o?g(a,o):a]},[m,e,o,p]);function u(){n.current.scrollContainers&&(n.current.scrollContainers.forEach(a=>a.removeEventListener("scroll",t,!0)),n.current.scrollContainers=null),n.current.resizeObserver&&(n.current.resizeObserver.disconnect(),n.current.resizeObserver=null),n.current.orientationHandler&&("orientation"in screen&&"removeEventListener"in screen.orientation?screen.orientation.removeEventListener("change",n.current.orientationHandler):"onorientationchange"in window&&window.removeEventListener("orientationchange",n.current.orientationHandler))}function v(){n.current.element&&(n.current.resizeObserver=new k(t),n.current.resizeObserver.observe(n.current.element),b&&n.current.scrollContainers&&n.current.scrollContainers.forEach(a=>a.addEventListener("scroll",t,{capture:!0,passive:!0})),n.current.orientationHandler=()=>{t()},"orientation"in screen&&"addEventListener"in screen.orientation?screen.orientation.addEventListener("change",n.current.orientationHandler):"onorientationchange"in window&&window.addEventListener("orientationchange",n.current.orientationHandler))}return f=t,i=!!b,(0,c.useEffect)(()=>{if(i)return window.addEventListener("scroll",f,{capture:!0,passive:!0}),()=>void window.removeEventListener("scroll",f,!0)},[f,i]),j=s,(0,c.useEffect)(()=>(window.addEventListener("resize",j),()=>void window.removeEventListener("resize",j)),[j]),(0,c.useEffect)(()=>{u(),v()},[b,t,s]),(0,c.useEffect)(()=>u,[]),[a=>{a&&a!==n.current.element&&(u(),n.current.element=a,n.current.scrollContainers=function a(b){let c=[];if(!b||b===document.body)return c;let{overflow:d,overflowX:e,overflowY:f}=window.getComputedStyle(b);return[d,e,f].some(a=>"auto"===a||"scroll"===a)&&c.push(b),[...c,...a(b.parentElement)]}(a),v())},l,r]}({scroll:!0,debounce:{scroll:50,resize:0},...i}),H=c.useRef(null),I=c.useRef(null);c.useImperativeHandle(a,()=>H.current);let J=(0,b.a)(B),K=c.useCallback(a=>null==J.current?void 0:J.current(a),[J]),[L,M]=c.useState(!1),[N,O]=c.useState(!1);if(L)throw L;if(N)throw N;let P=c.useRef(null),[Q,R]=(0,b.b)(),S=c.useRef(null),T=()=>o?(0,b.i)(o)?o.current:o:I.current;c.useInsertionEffect(()=>()=>{let a=P.current;P.current=null,null==a||a.unmount()},[]),(0,b.c)(()=>{let a=H.current;G.width>0&&G.height>0&&a&&(P.current||(P.current=(0,b.d)(a)),P.current.configure({gl:m,scene:A,events:n,shadows:q,linear:r,flat:s,legacy:t,orthographic:u,frameloop:v,dpr:w,performance:x,raycaster:y,camera:z,size:G,onPointerMissed:K,onCreated:a=>{var b;S.current=a,null==a.events.connect||a.events.connect(null!=(b=T())?b:I.current),p&&a.setEvents({compute:(a,b)=>{let c=a[p+"X"],d=a[p+"Y"];b.pointer.set(c/b.size.width*2-1,-(2*(d/b.size.height))+1),b.raycaster.setFromCamera(b.pointer,b.camera)}}),null==C||C(a)}}).catch(O),"fulfilled"===P.current.ready.status?P.current.render((0,j.jsx)(E,{children:(0,j.jsx)(b.E,{set:O,children:(0,j.jsx)(c.Suspense,{fallback:(0,j.jsx)(b.B,{set:M}),children:null!=d?d:null})})})):"pending"===P.current.ready.status&&R(P.current.ready))}),c.useEffect(()=>{var a;let b=null==(a=S.current)?void 0:a.get(),c=T();b&&c&&b.events.connected!==c&&(null==b.events.connect||b.events.connect(c))}),c.useEffect(()=>{let a=H.current;return()=>{var b;a.isConnected||null==(b=P.current)||b.unmount()}},[]);let U=o?"none":"auto";return(0,j.jsxs)("div",{ref:I,style:{position:"relative",width:"100%",height:"100%",overflow:"hidden",pointerEvents:U,...l},...D,children:[(0,j.jsx)("div",{ref:F,style:{width:"100%",height:"100%"},children:(0,j.jsx)("canvas",{ref:H,style:{display:"block"},children:e})}),Q]})}a.i(89499),a.s(["f",0,function(a){return(0,j.jsx)(i.Z,{children:(0,j.jsx)(k,{...a})})}],75056)},28753,a=>{var b=a.i(90072),c=a.i(23024),d=a.i(45748),e=a.i(16872);let f=(a,c=a)=>new b.wq(a,c),g=(0,d.q)(function*(){let a=c._?128:256,d=(0,e.y)([(0,e.Q)(a,5,5,1),.5],[(0,e.Q)(a,13,13,2),.32],[(0,e.Q)(a,41,41,3),.18]);yield;let g=(0,e.y)([(0,e.Q)(a,6,a,4),.5],[(0,e.Q)(a,18,a/2,5),.32],[(0,e.Q)(a,3,a/4,6),.18]);yield;let h=(0,e.y)([(0,e.Q)(a,1,a,7),.6],[(0,e.Q)(a,1,90,8),.4]);yield;let i=(0,e.y)([(0,e.Q)(a,60,60,9),.6],[(0,e.Q)(a,120,120,10),.4]);yield;let j=(0,e.y)([(0,e.Q)(a,90,90,11),.5],[(0,e.Q)(a,128,128,12),.5]);yield;let k=(0,e.L)(g,a,1.1,1.5),l=(0,e.L)(h,a,.8,2.4),m=(0,e.L)(i,a,1.4,4);yield;let n=(0,e.L)(j,a,3,3),o=(0,e.m)(d,a,.76,1,1.6),p=(0,e.m)(g,a,.7,1,2);yield;let q=(a,c={})=>new b.Ox({color:a,metalness:0,roughness:.52,roughnessMap:o,normalMap:m,normalScale:f(.1),...c}),r=(a,c,d={})=>new b.Ox({color:a,metalness:1,roughness:c,roughnessMap:o,...d}),s=(a,c)=>new b.Ox({color:a,metalness:.95,roughness:.05,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.5,sheen:.35,sheenRoughness:.25,sheenColor:new b.Es(c)});return{black:r("#1b1d21",.5,{metalness:.7,normalMap:m,normalScale:f(.12)}),plastic:q("#131417",{roughness:.6}),gloss:q("#0c0d0f",{roughness:.24,clearcoat:.6,clearcoatRoughness:.12}),silver:r("#b4b8bd",.4,{metalness:.92,roughnessMap:p,normalMap:k,normalScale:f(.07)}),satin:r("#c3c6ca",.5,{metalness:.75,normalMap:m,normalScale:f(.14)}),steel:r("#b7bbc0",.3,{normalMap:l,normalScale:f(.1),anisotropy:.6,anisotropyRotation:Math.PI/2}),plate:r("#a6aaaf",.38,{normalMap:k,normalScale:f(.06)}),nickel:r("#d3d5d8",.24),gold:r("#cda24d",.3),grey:q("#3a3e45",{roughness:.46,metalness:.2}),red:q("#a90f18",{roughness:.4,clearcoat:.35,clearcoatRoughness:.22}),white:q("#dfe2e5",{roughness:.5}),light:q("#aeb4ba",{roughness:.5}),azure:q("#0a63cf",{roughness:.3,clearcoat:.5,clearcoatRoughness:.16}),blue:q("#143f9e",{roughness:.42,clearcoat:.3,clearcoatRoughness:.25}),rubber:q("#0b0c0d",{roughness:.92}),foam:q("#141517",{roughness:1,normalMap:n,normalScale:f(.7)}),hole:new b.aV({color:"#040506",roughness:.95}),tube:q("#57483c",{metalness:.35,roughness:.8,normalMap:n,normalScale:f(.5)}),brick:q("#7a6653",{roughness:.98,normalMap:n,normalScale:f(1.1)}),pipe:q("#5f666e",{roughness:.55,metalness:.35}),coal:q("#191a1c",{roughness:.85}),board:q("#0d5a3c",{roughness:.42,clearcoat:.4,clearcoatRoughness:.25}),nir:s("#4a1c5c","#b458f0"),germanium:s("#4a3426","#ff9e5e"),midwave:s("#1c4a3c","#6fe0a8"),clear:s("#101a26","#7fc8ff"),lampOn:new b.p$({color:"#7dffb0",toneMapped:!1}),lampBlue:new b.p$({color:"#56c8ff",toneMapped:!1}),lampRed:new b.p$({color:"#ff5a48",toneMapped:!1}),lampWhite:new b.p$({color:"#fff3d8",toneMapped:!1})}});a.s(["f",0,g])},47996,a=>{var b=a.i(90072),c=a.i(23787);let d=(0,c.L)(),e=`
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
${h}`,transparent:!0,depthWrite:!1,side:b.Vs,...i}),"s",0,f])},50418,a=>{var b=a.i(43476),c=a.i(98903),d=a.i(38408),e=a.i(71645),f=a.i(76163),g=a.i(96207),h=a.i(47996),i=a.i(90072),j=a.i(45748),k=a.i(28753);let l=()=>a.A(34792).then(a=>a.dias),m=()=>a.A(72263).then(a=>a.infratec),n=()=>a.A(86675).then(a=>a.eutech),o=()=>a.A(4951).then(a=>a.tpac),p={"pyroview-768n":l,"pyroview-640l":l,"pyroview-640f":l,"pyroinc-768n":l,"pyroline-512n":l,"variocam-hd-head-800":m,"imageir-8300-hp":m,"imageir-9400-hp":m,"variocam-hdx":m,"e-lit":m,"euvis-insitu":n,euflame:n,eucoalsizer:n,eucoalflow:n,explorer:o,"explorer-128-max":o,pioneer:o,"pilot-plus":o},q=new Map;function r(a){let[b,c]=(0,e.useState)(null);return(0,e.useEffect)(()=>{if(!a)return;let b=!1;return(function(a){let b=q.get(a)??(async()=>{await k.f.prepare();let b=(await p[a]())[a];if(!b)throw Error(`no model for ${a}`);return(0,j.G)(b())})();for(let[c,d]of(q.delete(a),q.set(a,b),q)){if(q.size<=5)break;c!==a&&(q.delete(c),d.then(a=>null===a.root.parent&&function({root:a}){a.traverse(a=>{if(!(a instanceof i.kE))return;a.geometry.dispose();let b=a.material;b instanceof i.Zg?b.dispose():"lettering"===a.name&&(b.map?.dispose(),b.dispose())})}(a),()=>{}))}return b})(a).then(d=>!b&&c({id:a,model:d}),()=>{}),()=>{b=!0}},[a]),b?.id===a?b.model:null}function s({made:a,count:i}){let j=(0,d.f)(a=>a.gl),k=(0,d.f)(a=>a.invalidate),l=(0,e.useRef)(-g.K.wait);return(0,e.useEffect)(()=>((0,f.w)()&&(l.current=a.seconds),a.pose(0),j.shadowMap.needsUpdate=!0,(0,h.B)(k)),[a,j,k]),(0,e.useEffect)(()=>{0!==i&&(l.current=0,k())},[i,k]),(0,c.f)((b,c)=>{if(l.current>=a.seconds)return;let d=Math.min(c,.05);l.current=Math.min(a.seconds,l.current+d),a.time.value+=d,a.pose(Math.max(0,l.current)),j.shadowMap.needsUpdate=!0,k()}),(0,b.jsx)("primitive",{object:a.root})}a.s(["default",0,function({id:a,runs:c,...d}){let e=r(a);return e&&(0,b.jsx)(g.A,{distance:6.4,...d,children:(0,b.jsx)(s,{made:e,count:c})})},"useModel",0,r],50418)},23024,38408,45748,a=>{var b=a.i(30353);a.s(["f",()=>b.D],38408);var b=b,c=a.i(71645),d=a.i(76163);let e=()=>new Promise(a=>setTimeout(a));async function f(a){let b=performance.now();for(;;){let{done:c,value:d}=a.next();if(c)return d;performance.now()-b<12||(await e(),b=performance.now())}}a.s(["G",0,f,"Y",0,function(...a){let[b,d]=(0,c.useState)(!1);return(0,c.useEffect)(()=>{let b=!1;return(async()=>{for(let b of a)await b.prepare();b||d(!0)})(),()=>{b=!0}},[]),b},"Z",0,e,"q",0,function(a){let b,c;return{prepare:()=>c??=f(a()).then(a=>b??=a),get:()=>{if(void 0!==b)return b;let c=a();for(;;){let{done:a,value:d}=c.next();if(a)return b=d}}}}],45748);let g=.75,h=!d.s&&(0,d.Q)(),i=d.s||h,j=h?30:60,k=h?13e5:d.s?14e5:26e5,l={value:1,late:0,fine:0,before:0,over:!1};function m(a,e=k){let{width:f,height:g}=(0,b.D)(a=>a.size),h=(0,b.D)(a=>a.setDpr),i=(0,b.D)(a=>a.gl),j=(0,c.useCallback)(()=>{let b;return h(a.write((b=Math.min(window.devicePixelRatio,2,Math.sqrt(e*l.value/Math.max(1,f*g))),d.s?Math.max(Math.min(1.4,window.devicePixelRatio),b):b)))},[f,g,e,a,h]);return(0,c.useLayoutEffect)(j,[j]),(0,c.useLayoutEffect)(()=>{let{debug:a}=i;a.checkShaderErrors=!1},[i]),j}let n=1e3/60,o=!1,p=a=>a.sort((a,b)=>a-b)[a.length>>1];a.s(["I",0,function(){let a=1;return{read:()=>a,write:b=>a=b}},"_",0,i,"i",0,function(a){let d=(0,b.D)(a=>a.advance),f=(0,b.D)(a=>a.gl),h=(0,b.D)(a=>a.setDpr),i=m(a.sharp,a.most),k=(0,c.useRef)({fit:i,options:a});(0,c.useLayoutEffect)(()=>{k.current={fit:i,options:a}});let q=(0,c.useRef)({request:0,last:0,count:0,time:0,drawn:0,gaps:[],took:[],since:0,asleep:0}),r=(0,c.useCallback)((a=g)=>!!k.current.options.soften?.()||!!function(a,b=g){return!(a.value<=.35)&&(a.value=Math.max(.35,a.value*b),!0)}(l,a)&&(k.current.fit(),!0),[]),s=(0,c.useCallback)(a=>{let b=q.current;if(a===b.request>0)return;if(clearTimeout(b.asleep),!a){cancelAnimationFrame(b.request),b.request=0,b.asleep=setTimeout(()=>{h(.01),k.current.options.rest?.()},1500);return}k.current.fit(),Object.assign(l,{late:0,fine:0}),Object.assign(b,{last:0,drawn:0,since:0,gaps:[],took:[]});let c=a=>{if(b.request=requestAnimationFrame(c),b.last&&b.gaps.push(a-b.last),b.last=a,24===b.gaps.length){let a=Math.max(3,p(b.gaps));n=o?Math.min(n,a):a,o=!0,b.gaps=[]}let e=Math.max(1,Math.floor(1e3/j/n+.3)),i=e*n;if(b.count+=1,b.drawn&&b.count<e&&a-b.drawn<.9*i)return;if(b.count=0,b.drawn&&b.took.push(a-b.drawn),a-b.since>500&&b.took.length>3){var m,q,s;let c=p(b.took)>1.3*i;b.took=[],b.since=a,m=l,q=c,s=r,((m.late=q?m.late+1:0,m.fine=q?0:m.fine+1,2===m.late)?(m.late=0,m.before)?(m.value=m.before,m.before=0,m.over=!0,0):(s(),1):m.fine<20||(m.fine=0,m.before=0,m.over||m.value>=1||(m.before=m.value,m.value=Math.min(1,m.value/g),0)))||k.current.fit()}b.time+=b.drawn?Math.min(.25,(a-b.drawn)/1e3):1/j,b.drawn=a;let{sharp:t}=k.current.options;f.getPixelRatio()!==t.read()&&h(t.read()),d(b.time)};b.request=requestAnimationFrame(c)},[d,f,h,r]);return(0,c.useEffect)(()=>{let a=q.current;return()=>{s(!1),clearTimeout(a.asleep)}},[s]),{run:s,settle:(0,c.useCallback)(async a=>{let b=q.current,c=a.getContext(),{port1:f,port2:g}=new MessageChannel,h=()=>new Promise(a=>{f.onmessage=()=>a(),g.postMessage(0)}),i=async()=>{let a=performance.now();d(b.time+=1/j);let e=c.fenceSync(c.SYNC_GPU_COMMANDS_COMPLETE,0);for(c.flush();e&&c.getSyncParameter(e,c.SYNC_STATUS)===c.UNSIGNALED&&performance.now()-a<1e3;)await h();return c.deleteSync(e),performance.now()-a};k.current.fit();for(let a=0;a<2;a++)await i(),await e();let l=1e3/j*.65;for(let a=0;a<6;a++){let a=[];for(let b=0;b<3;b++)a.push(await i()),await e();let b=Math.min(...a);if(b<l||!r(Math.max(.5,Math.min(.85,l/b*.95))))return}},[d,r])}},"o",0,h,"r",0,m],23024)},23787,a=>{var b=a.i(71645),c=a.i(90072);let d=`
uniform vec3 uPal[5];
uniform vec3 uAccent;
vec3 palette(float t) {
  t = clamp(t, 0.0, 1.0) * 4.0;
  vec3 c = mix(uPal[0], uPal[1], clamp(t, 0.0, 1.0));
  c = mix(c, uPal[2], clamp(t - 1.0, 0.0, 1.0));
  c = mix(c, uPal[3], clamp(t - 2.0, 0.0, 1.0));
  return mix(c, uPal[4], clamp(t - 3.0, 0.0, 1.0));
}
`;a.s(["L",0,()=>({uPal:{value:Array.from({length:5},()=>new c.Es)},uAccent:{value:new c.Es}}),"c",0,function({uPal:a,uAccent:c},d,e){(0,b.useEffect)(()=>{let b=()=>{if(!d.current)return;let b=getComputedStyle(d.current);a.value.forEach((a,c)=>a.set(b.getPropertyValue(`--thermal-${c}`).trim())),c.value.set(b.getPropertyValue("--accent").trim()),e?.()};return b(),window.addEventListener("dxn:theme",b),()=>window.removeEventListener("dxn:theme",b)},[a,c,d,e])},"t",0,d])},96207,a=>{var b=a.i(43476),c=a.i(75056),d=a.i(98903),e=a.i(38408),f=a.i(71645),g=a.i(90072),h=a.i(76163),i=a.i(23024),j=a.i(75961);let k={turn:.42,rise:.16},l=Math.PI/8,m={wait:.6,seconds:7},n=g.rB.damp;function o({intro:a}){let b=g.rB.clamp((a-m.wait)/m.seconds,0,1);return Math.sin(b*Math.PI*2)*Math.sin(b*Math.PI)*.45}function p({view:a,distance:b}){return(0,d.f)(({camera:c,invalidate:d},e)=>{let f=Math.min(e,.05),g=a.intro<m.wait+m.seconds;g&&(a.intro+=f),a.turn=n(a.turn,a.toTurn,9,f),a.rise=n(a.rise,a.toRise,9,f);let h=a.turn+o(a);c.position.set(b*Math.sin(h)*Math.cos(a.rise),b*Math.sin(a.rise),b*Math.cos(h)*Math.cos(a.rise)),c.lookAt(0,0,0),(g||Math.abs(a.toTurn-a.turn)+Math.abs(a.toRise-a.rise)>5e-4)&&d()}),null}function q({children:a,sharp:b,onReady:c}){let{gl:g,scene:h,camera:j,set:k,advance:l}=(0,e.f)(),[m,n]=(0,f.useState)(!1),o=(0,f.useRef)(0);return(0,i.r)(b,16e5),(0,f.useEffect)(()=>(0,f.startTransition)(()=>n(!0)),[]),(0,f.useEffect)(()=>{if(!m)return;let a=!1,b=0,c=0,d=0,e=a=>{b=requestAnimationFrame(e),a-c<1e3/60-3||(cancelAnimationFrame(b),b=0,d+=Math.min(.05,(a-c)/1e3),c=a,l(d))},f=()=>{a||b||(b=requestAnimationFrame(e))},i=()=>{a||(k({invalidate:f}),f())};return g.compileAsync(h,j).then(i,i),()=>{a=!0,cancelAnimationFrame(b)}},[m,g,h,j,k,l]),(0,d.f)(({invalidate:a})=>{o.current+=1,2===o.current&&c(),o.current<2&&a()}),m?a:null}a.s(["A",0,function({children:a,distance:d,label:e,onReady:m,onLost:n,ref:r}){let s=(0,f.useMemo)(()=>(0,i.I)(),[]),t=(0,f.useMemo)(()=>({...k,toTurn:k.turn,toRise:k.rise,intro:(0,h.w)()?1/0:0}),[]),u=(0,f.useRef)(()=>{}),v=(0,f.useRef)(null),w=(a,b=0)=>{t.toTurn+=o(t)+a,t.turn+=o(t),t.intro=1/0,t.toRise=g.rB.clamp(t.toRise+b,-.25,1.2),u.current()};(0,f.useImperativeHandle)(r,()=>({turn:a=>w(a*l)}));let x=()=>{v.current=null};return(0,b.jsx)("div",{role:"application",tabIndex:0,"aria-label":e,className:"absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing",onPointerDown:a=>{0===a.button&&(a.currentTarget.setPointerCapture(a.pointerId),v.current={x:a.clientX,y:a.clientY})},onPointerMove:a=>{if(!v.current)return;let b=4/a.currentTarget.clientWidth;w((v.current.x-a.clientX)*b,(a.clientY-v.current.y)*b),v.current={x:a.clientX,y:a.clientY}},onPointerUp:x,onPointerCancel:x,onKeyDown:a=>{let b={ArrowLeft:[-l,0],ArrowRight:[l,0],ArrowUp:[0,l/2],ArrowDown:[0,-l/2]}[a.key];b&&(a.preventDefault(),w(b[0],b[1]))},children:(0,b.jsxs)(c.f,{frameloop:"never",shadows:"percentage",dpr:s.read(),gl:{antialias:!0,alpha:!0,powerPreference:"high-performance"},camera:{fov:30,near:.5,far:40},onCreated:({gl:a,get:b})=>{u.current=()=>b().invalidate(),a.shadowMap.autoUpdate=!1,a.domElement.addEventListener("webglcontextlost",n),a.domElement.addEventListener("webglcontextrestored",()=>{a.shadowMap.needsUpdate=!0,u.current(),m()})},children:[(0,b.jsx)(j.O,{shadowSize:i._?1024:2048}),(0,b.jsx)(p,{view:t,distance:d}),(0,b.jsx)(q,{sharp:s,onReady:m,children:a})]})})},"K",0,m])},16872,a=>{var b=a.i(90072);function c(a){let b=a>>>0;return()=>{let a=Math.imul((b=b+0x6d2b79f5>>>0)^b>>>15,1|b);return(((a=a+Math.imul(a^a>>>7,61|a)^a)^a>>>14)>>>0)/0x100000000}}function d(a,c){return a.wrapS=a.wrapT=b.FP,a.repeat.set(c,c),a.magFilter=b.VV,a.minFilter=b.Q4,a.generateMipmaps=!0,a.anisotropy=8,a.colorSpace=b.Ik,a.needsUpdate=!0,a}a.s(["E",0,c,"L",0,function(a,c,e,f){let g=new Uint8Array(c*c*4);for(let b=0;b<c;b++)for(let d=0;d<c;d++){let f=b*c+d,h=(a[b*c+(d+1)%c]-a[b*c+(d+c-1)%c])*e,i=(a[(b+1)%c*c+d]-a[(b+c-1)%c*c+d])*e,j=1/Math.hypot(h,i,1);g[4*f]=(-h*j*.5+.5)*255,g[4*f+1]=(-i*j*.5+.5)*255,g[4*f+2]=(.5*j+.5)*255,g[4*f+3]=255}return d(new b.U7(g,c,c),f)},"Q",0,function(a,b,d,e){let f=c(e),g=Float32Array.from({length:b*d},()=>f()),h=new Float32Array(a*a),i=a=>a*a*(3-2*a),j=new Float32Array(d*a);for(let c=0;c<a;c++){let e=c/a*b,f=Math.floor(e),h=i(e-f),k=f%b,l=(f+1)%b;for(let e=0;e<d;e++)j[e*a+c]=g[e*b+k]*(1-h)+g[e*b+l]*h}for(let b=0;b<a;b++){let c=b/a*d,e=Math.floor(c),f=i(c-e),g=e%d*a,k=(e+1)%d*a;for(let c=0;c<a;c++)h[b*a+c]=j[g+c]*(1-f)+j[k+c]*f}return h},"m",0,function(a,c,e,f,g){let h=new Uint8Array(c*c*4);for(let d=0;d<c*c;d++){let c=255*b.rB.clamp(e+(f-e)*a[d],0,1);h[4*d]=h[4*d+1]=h[4*d+2]=c,h[4*d+3]=255}return d(new b.U7(h,c,c),g)},"y",0,(...a)=>{let b=new Float32Array(a[0][0].length);for(let[c,d]of a)for(let a=0;a<b.length;a++)b[a]+=c[a]*d;return b}])}]);})()