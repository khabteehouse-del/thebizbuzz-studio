"use client";

import { useEffect, useRef } from "react";

const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

/* Thick, glossy salsa running down the screen. u_p goes from 0 (none) to 1 (covered). */
const FRAG = `
precision highp float;
uniform vec2 u_r; uniform float u_p; uniform float u_t;
float h1(float n){return fract(sin(n*91.7)*4375.5);}
float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.,1.)),f.x),f.y);}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float field(vec2 q,float asp){
 float n=floor(asp*5.)+3.;
 float w=asp/n;
 float lead=u_p*2.1-.55;
 float d=q.y-lead+.10+.035*sin(q.x*7.+1.)+.02*sin(q.x*17.);
 float c=floor(q.x/w);
 for(int j=-2;j<=2;j++){
  float k=c+float(j);
  float r=h1(k+3.),s=h1(k+17.);
  float x=(k+.5+(s-.5)*.5)*w+.008*sin(q.y*9.+k);
  float rad=w*(.20+.20*r);
  float len=lead+.02+(.10+.42*r*s+.12*r)*smoothstep(0.,.35,u_p);
  float yy=clamp(q.y,-1.5,len);
  float bulge=rad*(1.+.35*smoothstep(len-.12,len,q.y));
  float cap=length(vec2(q.x-x,q.y-yy))-bulge;
  d=smin(d,cap,.05);
 }
 return d;
}
float height(vec2 q,float asp){
 float d=field(q,asp);
 float e=clamp(-d/.05,0.,1.);
 float calm=1.-smoothstep(.72,.98,u_p);
 return sqrt(1.-(1.-e)*(1.-e))*.048+calm*e*(ns(q*11.+vec2(0.,-u_p*23.1))*.016+ns(q*34.+vec2(0.,-u_p*71.4))*.004);
}
void main(){
 vec2 q=vec2(gl_FragCoord.x,u_r.y-gl_FragCoord.y)/u_r.y;
 float asp=u_r.x/u_r.y;
 float d=field(q,asp);
 float px=1.5/u_r.y;
 float a=smoothstep(px,-px,d);
 float sh=smoothstep(.026,0.,field(q-vec2(.006,.014),asp))*.34*(1.-a);
 if(a+sh<.002){gl_FragColor=vec4(0.);return;}
 float e=.0022;
 float h=height(q,asp);
 vec3 nrm=normalize(vec3(h-height(q+vec2(e,0.),asp),h-height(q+vec2(0.,e),asp),e*1.15));
 vec3 L=normalize(vec3(-.45,-.65,.62));
 float flatD=L.z;
 float dif=clamp(dot(nrm,L),0.,1.);
 vec3 base=vec3(.851,.043,.106);
 vec3 col=base*(1.+(dif-flatD)*.85);
 vec3 H=normalize(L+vec3(0.,0.,1.));
 float sp=pow(clamp(dot(nrm,H),0.,1.),46.)-pow(H.z,46.);
 float rim=pow(1.-nrm.z,2.5);
 col+=vec3(1.,.93,.82)*max(sp,0.)*1.25;
 col=mix(col,vec3(.52,.0,.05),rim*.45);
 float calm=1.-smoothstep(.72,.98,u_p);
 float seed=smoothstep(.84,.90,ns(q*vec2(74.,58.)+vec2(3.,-u_p*58.*2.1)))*smoothstep(-.02,-.05,d)*calm;
 col=mix(col,vec3(1.,.55,.16),seed*.42);
 float leaf=smoothstep(.88,.93,ns(q*vec2(38.,52.)+vec2(40.,-u_p*52.*2.1)))*smoothstep(-.02,-.05,d)*calm;
 col=mix(col,vec3(.25,.42,.05),leaf*.55);
 col=mix(col,base,smoothstep(.93,1.,u_p));
 gl_FragColor=vec4(col*a,a+sh);
}`;

/* Reads --p from its own update function so the hero owns the scroll logic. */
export function Salsa({ bind }: { bind: (draw: (p: number) => void) => void }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const gl = cv.getContext("webgl", { premultipliedAlpha: true, antialias: false });
    const plain = (p: number) => {
      cv.style.background = "#d90b1b";
      cv.style.transform = `translateY(${(p - 1) * 100}%)`;
    };
    if (!gl) {
      plain(0);
      bind(plain);
      return;
    }
    const sh = (t: number, s: string) => {
      const o = gl.createShader(t)!;
      gl.shaderSource(o, s);
      gl.compileShader(o);
      return o;
    };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) {
      plain(0);
      bind(plain);
      return;
    }
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(pr, "u_r");
    const uP = gl.getUniformLocation(pr, "u_p");
    let last = 0;
    const draw = (p: number) => {
      last = p;
      cv.style.visibility = p <= 0.001 ? "hidden" : "visible";
      if (p <= 0.001) return;
      gl.uniform2f(uR, cv.width, cv.height);
      gl.uniform1f(uP, p);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const size = () => {
      const r = cv.getBoundingClientRect();
      const k = Math.min(window.devicePixelRatio || 1, 1.5, 1600 / Math.max(r.width, r.height, 1));
      cv.width = Math.max(1, Math.round(r.width * k));
      cv.height = Math.max(1, Math.round(r.height * k));
      gl.viewport(0, 0, cv.width, cv.height);
      draw(last);
    };
    size();
    bind(draw);
    window.addEventListener("resize", size);
    return () => window.removeEventListener("resize", size);
  }, [bind]);

  return <canvas ref={ref} className="dc-salsa" aria-hidden />;
}
