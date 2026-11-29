import{a as N,b as K,c as W}from"./chunk-PTJADXOM.js";import{b as y}from"./chunk-SQE76S5B.js";var O=y(N()),V=y(K());var i=y(N()),F=y(W()),j=()=>typeof window<"u"&&!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,J="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20800%22%20width%3D%22800%22%20height%3D%22800%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%0A%3Cdefs%3E%3ClinearGradient%20id%3D%22s%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22rgb%28236%2C236%2C238%29%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22rgb%28178%2C178%2C180%29%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%0A%3Crect%20width%3D%22800%22%20height%3D%22800%22%20fill%3D%22url%28%23s%29%22%2F%3E%0A%3Ccircle%20cx%3D%22268%22%20cy%3D%22216%22%20r%3D%2272%22%20fill%3D%22rgb%28246%2C246%2C248%29%22%2F%3E%0A%3Cpath%20d%3D%22M0%2C800%20L0%2C503.7%20L100%2C461.7%20L200%2C424.0%20L300%2C461.1%20L400%2C503.6%20L500%2C472.1%20L600%2C425.4%20L700%2C450.8%20L800%2C500.8%20L800%2C800%20Z%22%20fill%3D%22rgb%28156%2C156%2C158%29%22%2F%3E%0A%3Cpath%20d%3D%22M0%2C800%20L0%2C606.1%20L100%2C599.8%20L200%2C568.5%20L300%2C545.1%20L400%2C554.1%20L500%2C586.1%20L600%2C607.5%20L700%2C595.8%20L800%2C563.4%20L800%2C800%20Z%22%20fill%3D%22rgb%28116%2C116%2C118%29%22%2F%3E%0A%3Cpath%20d%3D%22M0%2C800%20L0%2C694.1%20L100%2C711.8%20L200%2C688.4%20L300%2C664.3%20L400%2C681.2%20L500%2C709.9%20L600%2C700.7%20L700%2C669.6%20L800%2C670.3%20L800%2C800%20Z%22%20fill%3D%22rgb%2879%2C79%2C81%29%22%2F%3E%0A%3C%2Fsvg%3E",B=440,H=90,f=B+H*2,T=f,Q=20,$=`
attribute vec2 pos;
varying vec2 vUv;
void main() {
  vUv = vec2(pos.x * 0.5 + 0.5, 0.5 - pos.y * 0.5);
  gl_Position = vec4(pos, 0.0, 1.0);
}`,tt=`
precision highp float;
uniform sampler2D tex;
uniform vec2 res;
uniform vec2 c;
uniform vec2 b;
uniform float r;
uniform float bend;
uniform float fringe;
uniform float dark;
varying vec2 vUv;

float sdf(vec2 p) {
  vec2 q = abs(p - c) - b + vec2(r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

/* premultiplied: the margin round the picture is transparent,
   so the real card shows through it and the glass over it bends
   nothing \u2014 only its light and its shadow are left */
vec4 read(vec2 p) {
  return texture2D(tex, clamp(p / res, 0.0, 1.0));
}

void main() {
  vec2 p = vUv * res;
  float d = sdf(p);
  vec4 col = read(p);

  /* what it casts: soft, a little below. It darkens the picture
     where there is one and is a shadow of its own where there
     is not. */
  float ds = sdf(p - vec2(0.0, 9.0));
  float sh = (1.0 - smoothstep(-8.0, 26.0, ds)) * mix(0.14, 0.3, dark);
  if (d > 0.0) col = vec4(col.rgb * (1.0 - sh), col.a) + vec4(0.0, 0.0, 0.0, sh * (1.0 - col.a));

  if (d < 1.0) {
    float e = 1.5;
    vec2 n = normalize(vec2(
      sdf(p + vec2(e, 0.0)) - sdf(p - vec2(e, 0.0)),
      sdf(p + vec2(0.0, e)) - sdf(p - vec2(0.0, e))
    ) + 1e-5);
    /* the bending band scales with the ball, so a big one is
       still a lens and a small one is not all rim */
    float bevel = min(b.y, max(22.0, b.y * 0.36));
    /* 0 at the rim, 1 once past the bevel */
    float t = clamp(-d / bevel, 0.0, 1.0);
    float edge = pow(1.0 - t, 2.4);

    vec2 mag = c + (p - c) / 1.1;
    vec2 off = n * edge * bevel * 1.1 * bend;
    vec2 q = mag + off;
    vec4 mid = read(q);
    vec4 g = vec4(read(q + off * fringe).r, mid.g, read(q - off * fringe).b, mid.a);

    /* the light: a thin lit band just inside the edge, bright
       where it faces up-left, a weaker catch on the far side
       where light has come through and out again */
    vec2 L = normalize(vec2(-0.55, -0.85));
    float rim = smoothstep(0.0, 1.6, -d) * (1.0 - smoothstep(1.6, 4.5, -d));
    float lit = max(dot(n, L), 0.0);
    float far = max(dot(n, -L), 0.0);
    g.rgb *= mix(1.03, 1.08, dark);
    /* light is added as light: colour and coverage together, so
       it shows on the card as well as on the picture */
    float light = rim * (0.18 + 0.75 * lit) + rim * far * 0.22 + edge * mix(0.05, 0.08, dark);
    g += vec4(vec3(light), light);
    g = clamp(g, 0.0, 1.0);

    float a = 1.0 - smoothstep(-0.6, 0.6, d);
    col = mix(col, g, a);
  }
  gl_FragColor = col;
}`,g=(o,u,c)=>Math.min(c,Math.max(u,o));function et(){let o=()=>document.documentElement.dataset.theme==="dark",[u,c]=(0,i.useState)(o);return(0,i.useEffect)(()=>{let h=new MutationObserver(()=>c(o()));return h.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),()=>h.disconnect()},[]),u}function rt(o){let u=(h,v)=>{let b=o.createShader(h);return o.shaderSource(b,v),o.compileShader(b),b},c=o.createProgram();return o.attachShader(c,u(o.VERTEX_SHADER,$)),o.attachShader(c,u(o.FRAGMENT_SHADER,tt)),o.linkProgram(c),o.getProgramParameter(c,o.LINK_STATUS)?c:null}function Y({size:o=180,bend:u=60,fringe:c=30,corner:h=Q}={}){let v=et(),b=j(),D=(0,i.useRef)(null),A=(0,i.useRef)(null),k=(0,i.useRef)(null),L=(0,i.useRef)(0),w=(0,i.useRef)({x:f*.6,y:T*.42,vx:0,vy:0,tx:f*.6,ty:T*.42}),x=(0,i.useRef)(null),G=(0,i.useRef)({size:o,bend:u,fringe:c,dark:v});G.current={size:o,bend:u,fringe:c,dark:v};let P=()=>{let r=A.current,n=D.current;if(!r||!n)return;let{g:t,prog:a}=r,e=n.width/f,s=w.current,{size:m,bend:d,fringe:M,dark:_}=G.current,C=Math.hypot(s.vx,s.vy),l=b?0:Math.min(.14,C*.012),E=C>.01?Math.abs(s.vx)/C:1,I=g(m,100,280)/2,S=I*(1+l*E-l*.5*(1-E)),X=I*(1+l*(1-E)-l*.5*E);t.viewport(0,0,n.width,n.height),t.useProgram(a);let p=z=>t.getUniformLocation(a,z);t.uniform2f(p("res"),n.width,n.height),t.uniform2f(p("c"),s.x*e,s.y*e),t.uniform2f(p("b"),S*e,X*e),t.uniform1f(p("r"),Math.min(S,X)*e),t.uniform1f(p("bend"),g(d,0,100)/100),t.uniform1f(p("fringe"),g(M,0,40)/100),t.uniform1f(p("dark"),_?1:0),t.drawArrays(t.TRIANGLE_STRIP,0,4)},R=()=>{if(L.current)return;let r=0,n=t=>{let a=r?g((t-r)/16.67,0,2.5):1;r=t;let e=w.current;if(b)e.x=e.tx,e.y=e.ty,e.vx=0,e.vy=0;else{let d=Math.pow(.66,a);e.vx=(e.vx+(e.tx-e.x)*.22*a)*d,e.vy=(e.vy+(e.ty-e.y)*.22*a)*d,e.x+=e.vx*a,e.y+=e.vy*a}P();let s=Math.abs(e.tx-e.x)>.05||Math.abs(e.ty-e.y)>.05||Math.abs(e.vx)>.05||Math.abs(e.vy)>.05||x.current;L.current=s?requestAnimationFrame(n):0};L.current=requestAnimationFrame(n)},Z=async()=>{let r=D.current,n=A.current;if(!r||!n)return;let t=k.current??(k.current=document.createElement("canvas"));t.width=r.width,t.height=r.height;let a=t.getContext("2d"),e=r.width/f;a.clearRect(0,0,t.width,t.height);let s=new Image;s.src=J,await s.decode().catch(()=>{});let m=H*e,d=B*e,M=Math.max(d/s.width,d/s.height),_=s.width*M,C=s.height*M;a.save(),a.beginPath(),a.roundRect(m,m,d,d,g(h,0,60)*e),a.clip(),a.drawImage(s,m+(d-_)/2,m+(d-C)/2,_,C),a.restore();let{g:l,tex:E}=n;l.bindTexture(l.TEXTURE_2D,E),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,t),P()};(0,i.useEffect)(()=>{let r=D.current;if(!r)return;let n=Math.min(2,window.devicePixelRatio||1);r.width=Math.round(f*n),r.height=Math.round(T*n);let t=r.getContext("webgl",{antialias:!0,premultipliedAlpha:!0,alpha:!0});if(!t)return;let a=rt(t);if(!a)return;let e=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,e),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);let s=t.getAttribLocation(a,"pos");t.enableVertexAttribArray(s),t.vertexAttribPointer(s,2,t.FLOAT,!1,0,0);let m=t.createTexture();return t.bindTexture(t.TEXTURE_2D,m),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),A.current={g:t,prog:a,tex:m},()=>{cancelAnimationFrame(L.current),L.current=0,A.current=null}},[]),(0,i.useEffect)(()=>{Z()},[v,h]),(0,i.useEffect)(()=>{P()},[o,u,c]);let U=r=>{let n=r.currentTarget.getBoundingClientRect(),t=n.width/f;return{x:(r.clientX-n.left)/t,y:(r.clientY-n.top)/t}},q=r=>{let n=w.current;return Math.hypot(r.x-n.x,r.y-n.y)<=g(o,100,280)/2+4};return(0,F.jsx)("div",{className:"lqg",children:(0,F.jsx)("canvas",{ref:D,className:"lqg-canvas",style:{width:f,height:T},"aria-label":"A ball of glass over a photograph. Drag it.",role:"img",onPointerDown:r=>{let n=U(r);if(!q(n))return;let t=w.current;x.current={dx:n.x-t.x,dy:n.y-t.y};try{r.currentTarget.setPointerCapture(r.pointerId)}catch{}R()},onPointerMove:r=>{let n=U(r),t=x.current;if(r.currentTarget.dataset.over=q(n)||t?"true":"false",!t)return;let a=w.current;a.tx=g(n.x-t.dx,0,f),a.ty=g(n.y-t.dy,0,T),R()},onPointerUp:()=>{x.current&&(x.current=null,R())},onPointerCancel:()=>{x.current=null,R()}})})}function it(o,u){let c=(0,V.createRoot)(o),h=v=>c.render((0,O.createElement)(Y,v||{}));return h(u),{update:h,unmount:()=>c.unmount()}}export{it as mount};
