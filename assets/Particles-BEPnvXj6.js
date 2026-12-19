import{A as e,a as t,o as n}from"./Stage-CL5eV84f.js";import{S as r,T as i,_ as a}from"./index-E3Uf-tCo.js";import{i as o,n as s}from"./motion-C7Waxjri.js";import{r as c}from"./Instances-NuxCiLER.js";var l=i(r(),1),u=a(),d=`
  uniform float uTime, uSize; uniform vec2 uMouse; uniform float uAspect;
  attribute float aSeed; varying float vA;
  void main() {
    vec3 p = position;
    p += 0.18 * vec3(sin(uTime * .31 + aSeed * 40.), cos(uTime * .27 + aSeed * 71.), sin(uTime * .23 + aSeed * 13.));
    vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.);
    vec2 d = clip.xy / clip.w - uMouse; d.x *= uAspect;
    float push = smoothstep(.42, 0., length(d));
    vec2 dir = normalize(d + 1e-4); dir.x /= uAspect;
    clip.xy += dir * push * .13 * clip.w;
    gl_Position = clip;
    gl_PointSize = uSize * (.4 + aSeed) * (1. + push) / clip.w;
    vA = (.25 + .75 * aSeed) * (.65 + .35 * sin(uTime * .9 + aSeed * 60.)) * smoothstep(1., 3., clip.w);
  }`,f=`
  varying float vA;
  void main() {
    float d = length(gl_PointCoord - .5);
    gl_FragColor = vec4(mix(vec3(.91,.474,.259), vec3(.773,.545,.408), vA), smoothstep(.5, .1, d) * vA);
  }`;function p({count:r,inner:i=2.4,outer:a=7,size:p=34}){let m=l.useRef(null),{size:h,gl:g}=n(),[_,v]=l.useMemo(()=>{let e=c(11),t=new Float32Array(r*3),n=new Float32Array(r);for(let o=0;o<r;o++){let r=e()*Math.PI*2,s=e()*2-1,c=i+(a-i)*e(),l=Math.sqrt(1-s*s);t.set([Math.cos(r)*l*c,s*c*.75,Math.sin(r)*l*c],o*3),n[o]=e()}return[t,n]},[r,i,a]),y=l.useMemo(()=>({uTime:{value:0},uMouse:{value:new e(9,9)},uAspect:{value:1},uSize:{value:p}}),[p]);return t((e,t)=>{let n=m.current?.uniforms;n&&(n.uTime.value+=Math.min(t,.1),n.uAspect.value=h.width/h.height,n.uSize.value=p*g.getPixelRatio(),n.uMouse.value.set(s(n.uMouse.value.x,o.x,6,t),s(n.uMouse.value.y,o.y,6,t)))}),u.jsxs(`points`,{frustumCulled:!1,children:[u.jsxs(`bufferGeometry`,{children:[u.jsx(`bufferAttribute`,{attach:`attributes-position`,args:[_,3]}),u.jsx(`bufferAttribute`,{attach:`attributes-aSeed`,args:[v,1]})]}),u.jsx(`shaderMaterial`,{ref:m,vertexShader:d,fragmentShader:f,uniforms:y,transparent:!0,depthWrite:!1})]})}export{p as t};