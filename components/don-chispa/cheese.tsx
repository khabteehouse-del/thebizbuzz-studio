"use client";

import { useEffect, useRef } from "react";

/*
  Double Smash: melted cheese runs from the slices in the photo, over the bun, spreads on the card and
  drips down past its bottom edge. It rests, dims away, and starts again.
  The cheese is a height map worked out for every screen pixel, so its edge is sharp at any size.
  Lengths in the shader are CSS pixels.
*/
const RUNS = 9;
const FLOW = 6.2;
const REST = 8.2;
const DIM = 9.9;
const LOOP = 10.7;

const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FRAG = `
precision highp float;
uniform vec2 size; uniform float px, flow, show, unit; uniform vec4 pool;
uniform vec4 a[${RUNS}]; uniform vec2 b[${RUNS}];
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
float join(float x,float y,float k){ float h=max(k-abs(x-y),0.)/k; return max(x,y)+h*h*k*.25; }
/* how far inside the cheese a point is; negative is outside */
float body(vec2 q){
  float d=-1e3;
  if(pool.z>1.){
    vec2 c=vec2(pool.x,pool.y);
    float sag=6.*unit*sin(q.x*.045/unit+1.)+4.*unit*sin(q.x*.083/unit);
    vec2 e=abs(q-c-vec2(0.,sag*.6))-vec2(pool.z,pool.w)+pool.w;
    d=pool.w-length(max(e,0.))-min(max(e.x,e.y),0.);
  }
  for(int i=0;i<${RUNS};i++){
    vec4 r=a[i]; float w1=b[i].x, tip=b[i].y;
    if(tip<=r.y) continue;
    float gone=tip-q.y;
    float w=mix(r.z,w1,smoothstep(0.,90.*unit,q.y-r.y))*(.72+.28*smoothstep(0.,150.*unit,gone));
    float head=w1*(1.05+.12*sin(r.w));
    w=mix(w,head,exp(-pow(max(gone-head,0.)/(26.*unit),2.)));
    w*=smoothstep(0.,46.*unit,tip-r.y)*.62+.38;
    w*=1.+.13*sin(q.y*.034/unit+r.w*3.)*smoothstep(20.*unit,120.*unit,q.y-r.y);
    float end=max(tip-w,r.y);
    float x=r.x+(sin(q.y*.021/unit+r.w)*3.2+sin(q.y*.009/unit+r.w*2.)*4.)*unit*smoothstep(0.,60.*unit,q.y-r.y);
    float v=max(q.y-end,0.)+min(q.y-r.y,0.);
    d=join(d,w-length(vec2(q.x-x,v)),20.*unit);
  }
  return d;
}
float high(float d,vec2 q){
  float r=15.*unit; float t=clamp(d/r,0.,1.);
  float h=sqrt(max(1.-(1.-t)*(1.-t),0.))*9.*unit;
  h+=smoothstep(8.*unit,34.*unit,d)*3.*unit;
  vec2 s=vec2(q.x/(30.*unit),(q.y-flow)/(74.*unit));
  h+=t*unit*(5.6*noise(s)+2.2*noise(s*2.3+7.)-2.);
  return h;
}
float top(vec2 q){ return high(body(q),q); }
void main(){
  vec2 q=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y)/px;
  float d=body(q);
  float s=body(q-vec2(3.,8.)*unit);
  float shade=smoothstep(-13.*unit,7.*unit,s)*.36;
  float in_=clamp(d*px+.5,0.,1.);
  vec3 col=vec3(0.);
  if(in_>0.){
    float e=.8; float h=high(d,q);
    vec3 n=normalize(vec3((h-top(q+vec2(e,0.)))/e,(h-top(q+vec2(0.,e)))/e,1.));
    n=normalize(vec3(n.xy,n.z*1.05));
    vec3 l=normalize(vec3(-.42,-.62,.66));
    float dif=dot(n,l);
    float t=clamp(d/(18.*unit),0.,1.);
    vec3 base=mix(vec3(.97,.56,.02),vec3(1.,.745,.13),smoothstep(0.,.8,t));
    col=base*(.70+.42*max(dif*.8+.2,0.));
    col+=vec3(.20,.07,0.)*pow(1.-n.z,1.5);
    col=mix(col,col*vec3(.90,.70,.42),smoothstep(.2,.9,n.y)*.8);
    vec3 r=reflect(vec3(0.,0.,-1.),n);
    float win=pow(max(dot(r,normalize(vec3(-.40,-.66,.64))),0.),26.);
    float key=pow(max(dot(r,normalize(vec3(-.30,-.80,.52))),0.),150.);
    float wet=smoothstep(.55,.95,noise(vec2(q.x/(16.*unit),(q.y-flow)/(58.*unit))+3.)*clamp(-n.y*3.+.55,0.,1.)*1.7)*t;
    float rim=pow(max(dot(r,normalize(vec3(.75,-.25,.6))),0.),40.);
    col+=vec3(1.,.90,.62)*(win*.60+rim*.16+wet*.20)+vec3(1.,.98,.90)*key*.95;
    col*=.985+.03*noise(q*2.2/unit);
  }
  float al=in_+shade*(1.-in_);
  col*=mix(.62,1.,show);
  gl_FragColor=vec4(col*in_+vec3(.16,.09,0.)*shade*(1.-in_),al)*smoothstep(0.,.7,show);
}`;

/* Starts are in the burger photo (997 x 974); the rest spring from the pool under the bun.
   x: photo px or share of the card, w: start and end half width, to: where it stops (1 = card bottom), at/for: seconds */
const SLICE = [
  { x: 272, y: 758, w0: 20, w: 58, at: 0, dur: 1.5 },
  { x: 776, y: 748, w0: 20, w: 52, at: 0.25, dur: 1.6 },
  { x: 505, y: 634, w0: 12, w: 34, at: 0.5, dur: 1.9 },
];
const DRIP = [
  { x: 0.085, w: 16, to: 0.74, at: 2.7, dur: 3.4 },
  { x: 0.24, w: 29, to: 1.07, at: 1.35, dur: 4.6 },
  { x: 0.43, w: 19, to: 0.8, at: 1.9, dur: 3.9 },
  { x: 0.585, w: 24, to: 1.03, at: 1.6, dur: 4.5 },
  { x: 0.765, w: 31, to: 1.09, at: 1.5, dur: 4.3 },
  { x: 0.925, w: 16, to: 0.87, at: 2.6, dur: 3.5 },
];
const clamp = (v: number) => Math.min(1, Math.max(0, v));
/* thick liquid: hangs, gives way, then slows down */
const ooze = (u: number) => {
  const k = clamp(u);
  return 0.55 * k * k * (3 - 2 * k) + 0.45 * (1 - Math.pow(1 - k, 2.4));
};

export function Cheese() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const card = cv?.parentElement;
    const pic = card?.querySelector<HTMLImageElement>(".dc-pic img");
    const words = card?.querySelector<HTMLElement>(".dc-card-b");
    if (!cv || !card || !pic || !words) return;
    const gl = cv.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return;
    const part = (type: number, code: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, code);
      gl.compileShader(s);
      return s;
    };
    const pg = gl.createProgram()!;
    gl.attachShader(pg, part(gl.VERTEX_SHADER, VERT));
    gl.attachShader(pg, part(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(pg);
    if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) return;
    gl.useProgram(pg);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(pg, 0, "p");
    gl.vertexAttribPointer(gl.getAttribLocation(pg, "p"), 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(pg, n);
    const at = { size: u("size"), px: u("px"), flow: u("flow"), show: u("show"), unit: u("unit"), pool: u("pool"), a: u("a[0]"), b: u("b[0]") };

    let raf = 0;
    let last = 0;
    let t = 0;
    let flow = 0;
    let seen = false;
    let g = { w: 0, h: 0, ix: 0, iy: 0, iw: 0, ih: 0, up: 0, unit: 1, foot: 0 };

    const fit = () => {
      const w = card.clientWidth;
      const h = card.clientHeight;
      if (!w || !pic.offsetWidth) return;
      const box = pic.offsetParent === card ? { x: 0, y: 0 } : { x: (pic.offsetParent as HTMLElement).offsetLeft, y: (pic.offsetParent as HTMLElement).offsetTop };
      const ix = pic.offsetLeft + box.x;
      const iy = pic.offsetTop + box.y;
      const up = Math.max(0, -(iy + pic.offsetHeight * 0.55));
      const below = 60;
      const dpr = Math.min(2.5, Math.max(2, window.devicePixelRatio || 1));
      cv.style.top = `${-up}px`;
      cv.style.height = `${h + up + below}px`;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round((h + up + below) * dpr);
      gl.viewport(0, 0, cv.width, cv.height);
      /* the words float just above the cheese but keep their size and place */
      words.style.transformOrigin = `50% ${h / 2 - words.offsetTop}px`;
      g = { w, h, ix, iy: iy + up, iw: pic.offsetWidth, ih: pic.offsetHeight, up, unit: Math.min(1.35, Math.max(0.55, w / 369)), foot: h / 2 + h / 2 / 1.0436 + up };
    };

    const paint = () => {
      const { w, unit } = g;
      const k = g.iw / 997;
      const bun = g.iy + g.ih * 0.985;
      const a: number[] = [];
      const b: number[] = [];
      SLICE.forEach((s, i) => {
        const y = g.iy + s.y * k;
        a.push(g.ix + s.x * k, y, s.w0 * k, i * 2.1 + 0.6);
        b.push(s.w * k, y + (bun + 14 * unit - y) * ooze((t - s.at) / s.dur));
      });
      const spread = ooze((t - 1.05) / 2.7);
      DRIP.forEach((s, i) => {
        a.push(s.x * w, bun + 6 * unit, s.w * 1.15 * unit, i * 1.7 + 2.2);
        /* a run only starts once the pool has reached it */
        const go = ooze((t - s.at) / s.dur);
        b.push(s.w * unit, go > 0 ? bun + 6 * unit + (g.foot - bun) * s.to * go : 0);
      });
      const speed = t < FLOW ? 1 - Math.pow(t / FLOW, 2) * 0.86 : 0.14 * clamp((REST - t) / (REST - FLOW));
      flow += speed * 46 * unit * dtNow;
      const show = t < REST ? 1 : 1 - clamp((t - REST) / (DIM - REST));
      gl.uniform2f(at.size, cv.width, cv.height);
      gl.uniform1f(at.px, cv.width / w);
      gl.uniform1f(at.flow, flow);
      gl.uniform1f(at.show, show * show * (3 - 2 * show));
      gl.uniform1f(at.unit, unit);
      gl.uniform4f(at.pool, g.ix + g.iw * (0.46 + 0.04 * spread), bun + (6 + 22 * spread) * unit, spread > 0 ? w * 0.47 * spread : 0, (8 + 24 * spread) * unit);
      gl.uniform4fv(at.a, a);
      gl.uniform2fv(at.b, b);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    let dtNow = 0;
    const loop = (now: number) => {
      raf = 0;
      if (!seen) return;
      dtNow = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      if (g.w && pic.complete) {
        t += dtNow;
        if (t > LOOP) {
          t = 0;
          flow = 0;
        }
        paint();
      }
      raf = requestAnimationFrame(loop);
    };
    const eye = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      last = 0;
      if (seen && !raf) raf = requestAnimationFrame(loop);
    }, { threshold: 0.1 });
    const ruler = new ResizeObserver(fit);
    pic.addEventListener("load", fit);
    fit();
    eye.observe(card);
    ruler.observe(card);
    ruler.observe(pic);
    return () => {
      cancelAnimationFrame(raf);
      eye.disconnect();
      ruler.disconnect();
      pic.removeEventListener("load", fit);
    };
  }, []);

  return <canvas ref={ref} className="dc-cheese" aria-hidden />;
}
