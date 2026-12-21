import{D as e,S as t,_ as n,a as r,d as i,h as a,i as o,o as s,r as c,t as l}from"./Stage-Bx_55vEk.js";import{S as u,T as d,_ as f,f as p}from"./index-yIwWhV73.js";import{i as m,n as h}from"./motion-C7Waxjri.js";import{r as g,t as _}from"./Instances-CL974exx.js";import{t as v}from"./Shader-ClZoCo6K.js";var y=d(u(),1),b=f(),x=(e,t,n)=>.07*Math.sin(e*.9+n*.9)+.05*Math.sin(t*1.5-n*1.1+e*.4)+.025*Math.sin(e*2.7+t*2.1+n*1.6),S=`
  uniform float uTime; varying vec3 vP; varying vec3 vN;
  void main() {
    vec3 p = position; float x = p.x, z = p.z, t = uTime;
    float a = x * .9 + t * .9, b = z * 1.5 - t * 1.1 + x * .4, c = x * 2.7 + z * 2.1 + t * 1.6;
    p.y += .07 * sin(a) + .05 * sin(b) + .025 * sin(c);
    float dx = .063 * cos(a) + .02 * cos(b) + .0675 * cos(c);
    float dz = .075 * cos(b) + .0525 * cos(c);
    vN = normalize(mat3(modelMatrix) * vec3(-dx, 1., -dz));
    vec4 w = modelMatrix * vec4(p, 1.); vP = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }`,C=`
  uniform float uTime; varying vec3 vP; varying vec3 vN;
  void main() {
    vec2 q = vP.xz;
    vec3 n = normalize(vN + .16 * vec3(sin(q.x * 9. + uTime * 1.3 + sin(q.y * 5.)), 0., cos(q.y * 11. - uTime * 1.1 + sin(q.x * 6.))));
    vec3 v = normalize(cameraPosition - vP);
    float f = pow(1. - max(dot(n, v), 0.), 3.);
    vec3 warm = normalize(vec3(.55, .42, -.75)), cool = normalize(vec3(-.6, .5, -.5));
    float s1 = pow(max(dot(reflect(-warm, n), v), 0.), 26.), s2 = pow(max(dot(reflect(-cool, n), v), 0.), 20.);
    vec3 col = mix(vec3(.028, .035, .04), vec3(.15, .17, .185), f) + vec3(.91, .42, .17) * s1 * .6 + vec3(.8, .78, .74) * s2 * .2;
    float d = length(vP.xz - vec2(0., 1.));
    gl_FragColor = vec4(col, smoothstep(13., 6., d));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function w({detail:e}){let n=y.useMemo(()=>({uTime:{value:0}}),[]),i=p(),a=y.useMemo(()=>new t(30,30,e,e).rotateX(-Math.PI/2),[e]);return r(({clock:e})=>{n.uTime.value=i?0:e.elapsedTime}),b.jsx(`mesh`,{geometry:a,children:b.jsx(v,{vertexShader:S,fragmentShader:C,uniforms:n,transparent:!0})})}function T(){let{m:e,c:t}=y.useMemo(()=>{let e=g(13),t=[],r=[],a=.44,o=new i(`#33383c`),s=new i(`#9a745c`);for(let i=-5.6;i<=5.6;i+=a)for(let c=-7.5;c<=7.5;c+=a){let l=1.45+(i/2.7)**2*1.5+Math.sin(i*2.2+(c>0?1:4))*.22,u=Math.abs(c)-l;if(u<0)continue;let d=.22+Math.min(1.5,u*.5)*(.45+e()*.75);t.push(new n().makeScale(a*.93,d,a*.93).setPosition(i,d/2-.12,c)),r.push(o.clone().lerp(s,Math.min(1,d*.62)))}return{m:t,c:r}},[]);return b.jsxs(_,{matrices:e,colors:t,children:[b.jsx(`boxGeometry`,{}),b.jsx(`meshStandardMaterial`,{metalness:.6,roughness:.42})]})}var E=[`#e87942`,`#c58b68`,`#f3efe8`,`#92999e`,`#9c4f2b`];function D({seed:t}){let{hull:r,boxes:o,colors:s}=y.useMemo(()=>{let r=g(t),o=new e;o.moveTo(-1,-.2),o.lineTo(.62,-.2),o.quadraticCurveTo(.95,-.14,1.12,0),o.quadraticCurveTo(.95,.14,.62,.2),o.lineTo(-1,.2),o.closePath();let s=new a(o,{depth:.2,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:2,curveSegments:8}).rotateX(-Math.PI/2),c=[],l=[];for(let e=0;e<6;e++)for(let t=0;t<4;t++){let a=1+Math.floor(r()*3);for(let o=0;o<a;o++)c.push(new n().makeScale(.2,.076,.08).setPosition(-.52+e*.214,.26+o*.08,(t-1.5)*.088)),l.push(new i(E[Math.floor(r()*E.length)]))}return{hull:s,boxes:c,colors:l}},[t]);return b.jsxs(b.Fragment,{children:[b.jsx(`mesh`,{geometry:r,children:b.jsx(`meshStandardMaterial`,{...c,color:`#5b6167`})}),b.jsxs(_,{matrices:o,colors:s,children:[b.jsx(`boxGeometry`,{}),b.jsx(`meshStandardMaterial`,{metalness:.25,roughness:.5})]}),b.jsxs(`mesh`,{position:[-.82,.44,0],children:[b.jsx(`boxGeometry`,{args:[.16,.46,.34]}),b.jsx(`meshStandardMaterial`,{color:`#f3efe8`,roughness:.45})]}),b.jsxs(`mesh`,{position:[-.82,.6,0],children:[b.jsx(`boxGeometry`,{args:[.18,.06,.42]}),b.jsx(`meshStandardMaterial`,{...l,color:`#25292d`})]}),b.jsxs(`mesh`,{position:[-.94,.5,0],children:[b.jsx(`cylinderGeometry`,{args:[.04,.05,.4,12]}),b.jsx(`meshStandardMaterial`,{color:`#e87942`,roughness:.5})]})]})}var O=`
  varying vec2 vUv;
  void main() {
    float back = 1. - vUv.x, y = abs(vUv.y - .5) * 2., arm = .12 + back * .8;
    float a = smoothstep(.16, 0., abs(y - arm)) * .5 + smoothstep(.22, 0., y) * .3;
    gl_FragColor = vec4(.86, .84, .8, a * pow(1. - back, 1.6) * .6);
  }`,k=`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,A=17;function j({count:e}){let t=y.useRef(null),n=p();return r(({clock:r})=>{let i=n?0:r.elapsedTime;t.current.children.forEach((t,n)=>{let r=n%2?-1:1,a=(Math.floor(n/2)/Math.ceil(e/2)+n%2*.07+.13+i*.016)%1,o=(a-.5)*A*r,s=r*(.55+.6*(1-Math.exp(-((o/4.2)**2))));t.position.set(o,x(o,s,i)-.07,s),t.rotation.set(Math.sin(i*.9+n)*.035,r<0?Math.PI:0,Math.sin(i*.8+n*2)*.025),t.scale.setScalar(Math.min(1,Math.min(a,1-a)*14))})}),b.jsx(`group`,{ref:t,children:Array.from({length:e},(e,t)=>b.jsxs(`group`,{children:[b.jsx(D,{seed:t*7+3}),b.jsxs(`mesh`,{"rotation-x":-Math.PI/2,position:[-1.75,.13,0],children:[b.jsx(`planeGeometry`,{args:[2.3,1.1]}),b.jsx(`shaderMaterial`,{vertexShader:k,fragmentShader:O,transparent:!0,depthWrite:!1})]})]},t))})}function M({mode:e}){let{camera:t,viewport:n}=s(),i=p(),a=n.aspect<.9;return r((e,n)=>{let r=i?0:m.x,o=i?0:m.y,s=i?1e3:2.2;t.position.set(h(t.position.x,r*.7,s,n),h(t.position.y,5.4+o*.35,s,n),a?10.5:8.6),t.lookAt(0,a?3.9:2.5,0)}),b.jsxs(`group`,{"rotation-y":a?.95:.42,children:[b.jsx(w,{detail:e===`full`?150:80}),b.jsx(T,{}),b.jsx(j,{count:e===`full`?8:6})]})}function N({mode:e}){return b.jsxs(o,{mode:e,camera:{position:[0,5.4,8.6],fov:42},fog:[9,17],children:[b.jsx(`ambientLight`,{intensity:.35}),b.jsx(`directionalLight`,{position:[-4,7,4],intensity:2.6,color:`#f3efe8`}),b.jsx(`directionalLight`,{position:[6,3,-5],intensity:2.2,color:`#e87942`}),b.jsx(M,{mode:e})]})}export{N as default};