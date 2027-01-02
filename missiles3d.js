/* Missiles en 3D posés sur la carte à plat : un calque WebGL transparent au-dessus de la carte.
   Projection oblique identique à celle de la carte : écran = (x, z - 0,62 y). */
window.Miss3D=(()=>{
const HAUT=.62,M={pret:!1,n:0};let T,R,S,C,cv,geos={},pool=[],charge=0,vide=!0;
const script=src=>new Promise((ok,ko)=>{const s=document.createElement("script");s.src=src,s.onload=ok,s.onerror=ko,document.body.append(s)});
function geo(b64){const b=Uint8Array.from(atob(b64),c=>c.charCodeAt(0)).buffer,d=new DataView(b),nv=d.getUint32(0,!0),ni=d.getUint32(4,!0);let o=8;
const p=new Int16Array(b,o,nv*3);o+=nv*6;const n=new Int8Array(b,o,nv*3);o+=nv*3;const c=new Uint8Array(b,o,nv*4);o+=nv*4,o+=o%2;
const g=new T.BufferGeometry,f=new Float32Array(nv*3);for(let i=0;i<f.length;i++)f[i]=p[i]/32767*1.6;
g.setAttribute("position",new T.BufferAttribute(f,3)),g.setAttribute("normal",new T.BufferAttribute(n,3,!0)),g.setAttribute("teinte",new T.BufferAttribute(c,4,!0)),g.setIndex(new T.BufferAttribute(new Uint16Array(b,o,ni),1));return g}
const VS=`attribute vec4 teinte;uniform mat4 uR;uniform vec3 uP;uniform vec2 uE;varying vec3 vN;varying vec4 vT;
void main(){vec3 v=(uR*vec4(position,1.)).xyz;vN=(uR*vec4(normal,0.)).xyz;vT=teinte;
vec2 e=uP.xy+uP.z*vec2(v.x,v.z-${HAUT}*v.y);
gl_Position=vec4(e.x/uE.x*2.-1.,1.-e.y/uE.y*2.,-(v.y+${HAUT}*v.z)*.4,1.);}`;
const FS=`uniform float uBord;varying vec3 vN;varying vec4 vT;
void main(){if(uBord>.5){gl_FragColor=vec4(.02,.03,.05,.9);return;}
vec3 n=normalize(vN),v=normalize(vec3(0.,1.,${HAUT}));if(dot(n,v)<0.)n=-n;
vec3 l=normalize(vec3(-.6,.7,-.35)),h=normalize(l+v);
float d=max(0.,dot(n,l)),s=pow(max(0.,dot(n,h)),mix(80.,10.,vT.a))*(1.-vT.a)*.9,r=pow(1.-max(0.,dot(n,v)),3.);
vec3 c=vT.rgb*(.42+.35*n.y+.75*d)+vec3(s)+vec3(.35,.45,.6)*r*.5;
gl_FragColor=vec4(min(c,vec3(1.)),1.);}`;
function init(){
T=window.THREE;const zone=document.getElementById("zone"),carte=document.getElementById("carte");
cv=document.createElement("canvas"),cv.id="missiles",cv.setAttribute("aria-hidden","true"),cv.setAttribute("style","position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none"),carte.insertAdjacentElement("afterend",cv);
R=new T.WebGLRenderer({canvas:cv,alpha:!0,antialias:!0,premultipliedAlpha:!1}),R.setClearColor(0,0),S=new T.Scene,C=new T.PerspectiveCamera;
cv.addEventListener("webglcontextlost",e=>{e.preventDefault(),M.pret=!1});
for(const k of["croi","bal","icbm","hyp","rv","etage"])geos[k]=geo(window.MODELES[k]);
M.pret=!0}
M.prepare=()=>{if(charge)return;charge=1;
(window.THREE?Promise.resolve():script("3d/three.js")).then(()=>window.MODELES?0:script("3d/modeles.js")).then(init).catch(()=>{charge=0})};
M.connait=k=>M.pret&&!!geos[k];
M.debut=()=>{M.n=0};
const objet=()=>{const u={uR:{value:new T.Matrix4},uP:{value:new T.Vector3},uE:{value:new T.Vector3},uBord:{value:0}};
const mat=bord=>new T.ShaderMaterial({uniforms:{...u,uE:u.uE,uBord:{value:bord}},vertexShader:VS.replace("uniform vec2 uE","uniform vec3 uE"),fragmentShader:FS,side:T.DoubleSide});
const a=new T.Mesh(geos.croi,mat(0)),bords=[[-1.3,0],[1.3,0],[0,-1.3],[0,1.3]].map(([x,y])=>{const m=new T.Mesh(geos.croi,mat(1));m.material.uniforms.uP={value:new T.Vector3},m.userData.d=[x,y],m.renderOrder=0,m.frustumCulled=!1,S.add(m);return m});
a.renderOrder=1,a.frustumCulled=!1,S.add(a);return{a,bords,u}};
/* px, py : centre à l'écran ; taille : longueur en pixels ; cap : direction sur la carte ; tang : montée */
M.pose=(k,px,py,taille,cap,tang,roulis)=>{
if(M.n>=48)return;const o=pool[M.n]||(pool[M.n]=objet());M.n++;
const E=new T.Euler(tang,-cap,roulis,"YXZ"),Q=(new T.Quaternion).setFromEuler(E);
o.u.uR.value.compose(new T.Vector3(0,0,0),Q,new T.Vector3(1,1,1)),o.u.uP.value.set(px,py,taille);
o.a.geometry=geos[k],o.a.visible=!0;
for(const m of o.bords)m.geometry=geos[k],m.visible=!0,m.material.uniforms.uP.value.set(px+m.userData.d[0],py+m.userData.d[1],taille)};
M.rendre=(w,h,d)=>{
if(!M.pret)return;if(!M.n&&vide)return;
const ratio=Math.min(2,d);cv.width!==Math.round(w*ratio)|0&&cv.width!==Math.floor(w*ratio)&&(R.setPixelRatio(ratio),R.setSize(w,h,!1));
for(let i=0;i<pool.length;i++){const vu=i<M.n;pool[i].a.visible=vu;for(const m of pool[i].bords)m.visible=vu;pool[i].u.uE.value.set(w,h,0)}
/* contour d'abord, puis le missile par-dessus */
R.autoClear=!1,R.clear();
for(const o of pool.slice(0,M.n))o.a.visible=!1;R.render(S,C),R.clearDepth();
for(const o of pool.slice(0,M.n)){o.a.visible=!0;for(const m of o.bords)m.visible=!1}R.render(S,C);
vide=!M.n};
return M})();
