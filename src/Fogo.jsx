import { useEffect, useRef } from 'react';
import { ANIMA } from './base.jsx';

const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FRAG = `precision highp float;
uniform vec2 uTela, uDesl, uFoco; uniform float uFogo, uCheia, uBase, uChama;
const vec3 LARANJA=vec3(.996,.325,.078), VINHO=vec3(.518,.145,.106), BREU=vec3(.15,.03,.022), AMARELO=vec3(1.,.76,.26);
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/uTela, p=vec2((uv.x-.5)*uTela.x/uTela.y,uv.y);
  vec2 q=p*vec2(2.7,1.35)+uDesl;
  vec2 w=vec2(fbm(q),fbm(q+vec2(5.2,1.3)));
  float f=fbm(q+1.7*w+uDesl*.35);
  // O fogo nasce na chama da letra A e se espalha até tomar a tela
  vec2 foco=vec2((uFoco.x-.5)*uTela.x/uTela.y,uFoco.y);
  float longe=length((p-foco)*vec2(mix(1.9,1.,uFogo),1.))-(f-.45)*.9*smoothstep(0.,.25,uFogo);
  float raio=uChama+uFogo*uFogo*3.2+uFogo*.35;
  float falta=smoothstep(raio*.72,raio+uChama*1.1+uFogo*.5,longe);
  float calor=f*1.25+.62-(uv.y/(uBase+.42))*.78-abs(p.x)*.1*uFogo;
  // Em volta da primeira chama fica só o clarão dela
  float clarao=exp(-longe*.28/uChama)*(1.-uFogo)*(.36+f*.3);
  calor=max(calor-falta*1.6,clarao);
  vec3 c=mix(BREU,VINHO,smoothstep(.12,.55,calor));
  c=mix(c,LARANJA,smoothstep(.5,.78,calor));
  c=mix(c,AMARELO,smoothstep(.92,1.22,calor)*.75);
  c=mix(c,LARANJA,uCheia);
  c+=(h(gl_FragCoord.xy+fract(uDesl.x*7.))-.5)*.085*(1.-uCheia);
  gl_FragColor=vec4(c,1.);
}`;

/** Fogo em WebGL. `estado.current` = { fogo, cheia, base, foco, chama }, lido a cada quadro. */
export default function Fogo({ estado }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return; // sem WebGL fica a cor do CSS
    const pr = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
      const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); gl.attachShader(pr, sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(sh));
    }
    gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = Object.fromEntries(['uTela', 'uDesl', 'uFoco', 'uFogo', 'uCheia', 'uBase', 'uChama'].map(k => [k, gl.getUniformLocation(pr, k)]));
    const desl = [3.1, 1.7];
    let raf = 0, antes = 0;
    const pinta = () => {
      const e = estado.current;
      gl.uniform2f(u.uTela, cv.width, cv.height); gl.uniform2f(u.uDesl, ...desl);
      gl.uniform1f(u.uFogo, e.fogo); gl.uniform2f(u.uFoco, ...(e.foco || [.5, 0])); gl.uniform1f(u.uChama, e.chama || .2); gl.uniform1f(u.uCheia, e.cheia); gl.uniform1f(u.uBase, e.base);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const quadro = t => {
      raf = requestAnimationFrame(quadro);
      const dt = Math.min(t - antes, 60) / 1000; antes = t;
      desl[1] -= dt * (.16 + .14 * estado.current.fogo);
      pinta();
    };
    const medir = () => {
      // O fogo não precisa de resolução cheia
      const k = Math.min(.75, 1100 / cv.clientWidth);
      cv.width = Math.max(1, cv.clientWidth * k); cv.height = Math.max(1, cv.clientHeight * k);
      gl.viewport(0, 0, cv.width, cv.height); pinta();
      requestAnimationFrame(pinta); // o logo se reposiciona no mesmo instante; pinta de novo já com a medida certa
    };
    const ro = new ResizeObserver(medir); ro.observe(cv);
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting && ANIMA) raf = requestAnimationFrame(quadro); });
    io.observe(cv);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);
  return <canvas className="fogo" ref={ref} aria-hidden="true" />;
}
