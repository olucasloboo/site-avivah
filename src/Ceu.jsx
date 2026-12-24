import { useEffect, useRef } from 'react';
import { ANIMA } from './base.jsx';

const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FRAG = `precision highp float;
uniform vec2 uTela, uDesl; uniform float uNoite, uCheia, uBase;
const vec3 AGUA=vec3(.557,.804,.796), CREME=vec3(.976,.902,.804), LARANJA=vec3(.996,.325,.078), VINHO=vec3(.518,.145,.106), BREU=vec3(.15,.03,.022), AMARELO=vec3(1.,.76,.26);
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/uTela, p=vec2((uv.x-.5)*uTela.x/uTela.y,uv.y);
  vec2 q=p*mix(vec2(1.7,2.7),vec2(2.7,1.35),uNoite)+uDesl;
  vec2 w=vec2(fbm(q),fbm(q+vec2(5.2,1.3)));
  float f=fbm(q+1.7*w+uDesl*.35);
  // De dia: a nuvem repousa logo acima da tenda
  float faixa=exp(-pow((uv.y-uBase-.12)/.26,2.));
  // e deixa o céu limpo atrás do logo
  float acima=smoothstep(uBase-.16,uBase+.12,uv.y);
  float nuvem=smoothstep(.42,.72,f+faixa*.24-.1)*mix(.12,1.,acima);
  vec3 dia=mix(mix(AGUA,AGUA*.9,uv.y),CREME,nuvem);
  dia=mix(dia,vec3(1.,.96,.9),smoothstep(.62,.95,f+faixa*.12)*.6*acima);
  // De noite: a mesma nuvem vira fogo e sobe
  float calor=f*1.25+.62-(uv.y/(uBase+.42))*.78-abs(p.x)*.1;
  vec3 noite=mix(BREU,VINHO,smoothstep(.18,.55,calor));
  noite=mix(noite,LARANJA,smoothstep(.5,.78,calor));
  noite=mix(noite,AMARELO,smoothstep(.92,1.22,calor)*.75);
  // O fogo começa pela parte mais densa da nuvem
  float virou=smoothstep(-.12,.12,uNoite*1.5-.25-(1.-f)*.9+(1.-uv.y)*.25*uNoite);
  virou=mix(virou,1.,smoothstep(.8,1.,uNoite))*step(.001,uNoite);
  vec3 c=mix(dia,noite,virou);
  c=mix(c,LARANJA,uCheia);
  c+=(h(gl_FragCoord.xy+fract(uDesl.x*7.))-.5)*.085*(1.-uCheia);
  gl_FragColor=vec4(c,1.);
}`;

/** Céu em WebGL. `estado.current` = { noite, cheia, base }, lido a cada quadro. */
export default function Ceu({ estado }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return; // sem WebGL fica o degradê do CSS
    const pr = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
      const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); gl.attachShader(pr, sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(sh));
    }
    gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = Object.fromEntries(['uTela', 'uDesl', 'uNoite', 'uCheia', 'uBase'].map(k => [k, gl.getUniformLocation(pr, k)]));
    const desl = [3.1, 1.7];
    let raf = 0, antes = 0;
    const pinta = () => {
      const e = estado.current;
      gl.uniform2f(u.uTela, cv.width, cv.height); gl.uniform2f(u.uDesl, ...desl);
      gl.uniform1f(u.uNoite, e.noite); gl.uniform1f(u.uCheia, e.cheia); gl.uniform1f(u.uBase, e.base);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const quadro = t => {
      raf = requestAnimationFrame(quadro);
      const dt = Math.min(t - antes, 60) / 1000; antes = t;
      const k = estado.current.noite;
      desl[0] += dt * .028 * (1 - k); desl[1] -= dt * (.006 + .3 * k);
      pinta();
    };
    const medir = () => {
      // Nuvem e fogo não precisam de resolução cheia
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
  return <canvas className="ceu" ref={ref} aria-hidden="true" />;
}
