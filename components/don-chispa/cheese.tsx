"use client";

import { useEffect, useRef } from "react";
import { lift, spot } from "./spot";

/*
  Melted cheese for the Double Smash and the queso fries: slim drips leave the cheese in the photo and run part of
  the way down the card. They rest, dim away, and start again. Colours are measured from each photo.
  The cheese is a height map worked out for every screen pixel, so its edge is sharp at any size.
  Lengths in the shader are CSS pixels.
*/
const RUNS = 3;
const FLOW = 6.2;
const REST = 8.2;
const DIM = 9.9;
const LOOP = 10.7;

const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FRAG = `
precision highp float;
uniform vec2 size; uniform float px, flow, show, unit, zoom;
uniform vec3 lit, dim; uniform vec4 a[${RUNS}]; uniform vec4 b[${RUNS}];
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
float join(float x,float y,float k){ float h=max(k-abs(x-y),0.)/k; return max(x,y)+h*h*k*.25; }
/* how far inside the cheese a point is; negative is outside */
float body(vec2 q){
  float d=-1e3;
  for(int i=0;i<${RUNS};i++){
    vec4 r=a[i]; float w1=b[i].x, tip=b[i].y, lean=b[i].z, down=q.y-r.y;
    if(tip<=r.y||down<-32.*zoom) continue;
    float gone=tip-q.y;
    /* the neck carries on from the outline of the slice: same width, same angle, then narrows */
    float young=smoothstep(0.,40.*unit,tip-r.y);
    float thin=w1*.74*(.55+.45*young);
    float w=down<0. ? r.z-down*lean : thin+(r.z-thin)*exp(-down*max(lean,.02)/max(r.z-thin,.01));
    float head=w1*(1.12+.08*sin(r.w))*(.6+.4*young);
    w=mix(w,max(head,min(w,head*1.4)),exp(-pow(max(gone-head,0.)/(15.*unit),2.))*smoothstep(0.,30.*unit,down));
    w*=1.+.08*sin(q.y*.05/unit+r.w*3.)*smoothstep(20.*unit,90.*unit,down);
    float end=max(tip-w,r.y);
    float x=r.x+b[i].w*26.*zoom*(1.-exp(-max(down,0.)/(26.*zoom)))+min(down,0.)*b[i].w;
    x+=(sin(q.y*.021/unit+r.w)*.8+sin(q.y*.009/unit+r.w*2.)*1.2)*unit*smoothstep(20.*unit,110.*unit,down);
    float v=max(q.y-end,0.);
    d=join(d,w-length(vec2(q.x-x,v)),6.*unit);
  }
  return d;
}
float high(float d,vec2 q){
  float r=8.*unit; float t=clamp((d+unit)/(r+unit),0.,1.);
  float h=sqrt(max(1.-(1.-t)*(1.-t),0.))*5.4*unit;
  vec2 s=vec2(q.x/(15.*unit),(q.y-flow)/(40.*unit));
  h+=t*unit*(2.1*noise(s)+.7*noise(s*2.3+7.)-1.);
  return h;
}
float top(vec2 q){ return high(body(q),q); }
/* melts out of the slice instead of starting with an edge */
float born(vec2 q){
  float g=1.;
  for(int i=0;i<${RUNS};i++) if(abs(q.x-a[i].x)<75.*zoom) g=smoothstep(-26.*zoom,0.,q.y-a[i].y);
  return g;
}
void main(){
  vec2 q=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y)/px;
  float d=body(q);
  float s=body(q-vec2(2.,4.5)*unit);
  float shade=smoothstep(-7.*unit,4.*unit,s)*.26;
  float in_=clamp(d*px+.5,0.,1.);
  vec3 col=vec3(0.);
  if(in_>0.){
    float e=.8; float h=high(d,q);
    vec3 n=normalize(vec3((h-top(q+vec2(e,0.)))/e,(h-top(q+vec2(0.,e)))/e,1.));
    n=normalize(vec3(n.xy,n.z*1.05));
    vec3 l=normalize(vec3(-.42,-.62,.66));
    float dif=dot(n,l);
    float t=clamp(d/(6.5*unit),0.,1.);
    vec3 base=mix(dim,lit,smoothstep(0.,.75,t));
    col=base*(.70+.42*max(dif*.8+.2,0.));
    col+=vec3(.05,.015,0.)*pow(1.-n.z,1.5);
    col=mix(col,col*vec3(.93,.76,.45),smoothstep(.2,.9,n.y)*.8);
    vec3 r=reflect(vec3(0.,0.,-1.),n);
    float win=pow(max(dot(r,normalize(vec3(-.40,-.66,.64))),0.),26.);
    float key=pow(max(dot(r,normalize(vec3(-.30,-.80,.52))),0.),150.);
    float wet=smoothstep(.55,.95,noise(vec2(q.x/(10.*unit),(q.y-flow)/(34.*unit))+3.)*clamp(-n.y*3.+.55,0.,1.)*1.7)*t;
    float rim=pow(max(dot(r,normalize(vec3(.75,-.25,.6))),0.),40.);
    col+=vec3(.35,.62,.62)*(win*.60+rim*.10+wet*.22)+vec3(.6,.8,.85)*key*.8;
    col*=.985+.03*noise(q*2.2/unit);
  }
  float al=in_+shade*(1.-in_);
  col*=mix(.62,1.,show);
  gl_FragColor=vec4(col*in_+vec3(.16,.09,0.)*shade*(1.-in_),al)*smoothstep(0.,.7,show)*born(q);
}`;

/* Traced from the photos, in photo pixels. x, w0: middle and half width of the cheese at y,
   lean: how fast its two edges close in, drift: how its middle moves sideways.
   w: half width of the drop, to: where it stops (0 = food, 1 = card bottom), at/dur: seconds.
   lit, dim: the colour of the cheese in that photo, middle and edge (0 to 1) */
type Run = { x: number; y: number; w0: number; lean: number; drift: number; w: number; to: number; at: number; dur: number };
const MELT: Record<"burger" | "fries", { wide: number; lit: number[]; dim: number[]; runs: Run[] }> = {
  burger: {
    wide: 997, lit: [1, 0.735, 0.05], dim: [0.985, 0.625, 0.01],
    runs: [
      { x: 261.5, y: 750, w0: 40, lean: 0.72, drift: 0.05, w: 33, to: 0.47, at: 0, dur: 5.2 },
      { x: 769, y: 742, w0: 40.5, lean: 0.72, drift: 0.16, w: 28, to: 0.24, at: 0.7, dur: 4.6 },
      { x: 937.5, y: 694, w0: 10.5, lean: 0.06, drift: -0.03, w: 13, to: 0.06, at: 1.5, dur: 3.8 },
    ],
  },
  fries: {
    wide: 1200, lit: [1, 0.79, 0.25], dim: [0.955, 0.645, 0.11],
    runs: [{ x: 340, y: 906, w0: 69, lean: 0.36, drift: 0.02, w: 50, to: 0.42, at: 0.2, dur: 5.4 }],
  },
};
const clamp = (v: number) => Math.min(1, Math.max(0, v));
/* thick liquid: hangs, gives way, then slows down */
const ooze = (u: number) => {
  const k = clamp(u);
  return 0.55 * k * k * (3 - 2 * k) + 0.45 * (1 - Math.pow(1 - k, 2.4));
};

export function Cheese({ of }: { of: "burger" | "fries" }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const melt = MELT[of];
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
    const at = { size: u("size"), px: u("px"), flow: u("flow"), show: u("show"), unit: u("unit"), zoom: u("zoom"), a: u("a[0]"), b: u("b[0]") };

    gl.uniform3fv(u("lit"), melt.lit);
    gl.uniform3fv(u("dim"), melt.dim);

    let raf = 0;
    let last = 0;
    let t = 0;
    let flow = 0;
    let seen = false;
    let g = { w: 0, h: 0, ix: 0, iy: 0, iw: 0, ih: 0, up: 0, foot: 0 };

    const fit = () => {
      const w = card.clientWidth;
      const h = card.clientHeight;
      if (!w || !pic.offsetWidth) return;
      const { x: ix, y: iy } = spot(card, pic);
      const up = Math.max(0, -(iy + pic.offsetHeight * 0.55));
      const below = 60;
      const dpr = Math.min(2.5, Math.max(2, window.devicePixelRatio || 1));
      cv.style.top = `${-up}px`;
      cv.style.height = `${h + up + below}px`;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round((h + up + below) * dpr);
      gl.viewport(0, 0, cv.width, cv.height);
      lift(card, words);
      g = { w, h, ix, iy: iy + up, iw: pic.offsetWidth, ih: pic.offsetHeight, up, foot: h / 2 + h / 2 / 1.0436 + up };
    };

    const paint = () => {
      const { w } = g;
      const unit = g.iw / 268;
      const k = g.iw / melt.wide;
      const bun = g.iy + g.ih * 0.985;
      const a: number[] = [];
      const b: number[] = [];
      melt.runs.forEach((s, i) => {
        const y = g.iy + s.y * k;
        a.push(g.ix + s.x * k, y, s.w0 * k, i * 2.1 + 0.6);
        b.push(s.w * k, y + (bun + (g.foot - bun) * s.to - y) * ooze((t - s.at) / s.dur), s.lean, s.drift);
      });
      const speed = t < FLOW ? 1 - Math.pow(t / FLOW, 2) * 0.86 : 0.14 * clamp((REST - t) / (REST - FLOW));
      flow += speed * 24 * unit * dtNow;
      const show = t < REST ? 1 : 1 - clamp((t - REST) / (DIM - REST));
      gl.uniform2f(at.size, cv.width, cv.height);
      gl.uniform1f(at.px, cv.width / w);
      gl.uniform1f(at.flow, flow);
      gl.uniform1f(at.show, show * show * (3 - 2 * show));
      gl.uniform1f(at.unit, unit);
      gl.uniform1f(at.zoom, k);
      while (a.length < RUNS * 4) {
        a.push(0, 0, 0, 0);
        b.push(0, 0, 0, 0);
      }
      gl.uniform4fv(at.a, a);
      gl.uniform4fv(at.b, b);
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
  }, [of]);

  return <canvas ref={ref} className="dc-cheese" aria-hidden />;
}
