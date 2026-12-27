// trip.js: a poster that melts. Flat colours that fight, thick outlines, bands that run round every shape, letters that fill any space, and a lens of water over all of it. Units: a 720 x 1280 picture.
import { GLYPHS, CAP } from './glyphs.js';
const { sin, cos, PI, max, min, floor, ceil, hypot, atan2, abs } = Math; let G = null, S = 1, g = null, gl = null, GLC = null, prog = null, bent = {};
export const INK = '#160a24', PINK = '#ff2f7e', ORANGE = '#ff7a1a', YELLOW = '#ffd21c', LIME = '#a6e22e', GREEN = '#12b886', TEAL = '#0fc6c2', BLUE = '#2b5bff', VIOLET = '#8a2be2', CREAM = '#fff1cf', RED = '#f0302b', ACID = [PINK, ORANGE, YELLOW, LIME, TEAL, BLUE, VIOLET], SUN = [RED, ORANGE, YELLOW, PINK], SEA = [BLUE, TEAL, VIOLET, GREEN];
const VS = `#version 300 es
in vec2 q;out vec2 u;void main(){u=vec2(q.x*.5+.5,.5-q.y*.5);gl_Position=vec4(q,0.,1.);}`, FS = `#version 300 es
precision highp float;in vec2 u;out vec4 O;uniform sampler2D A;uniform float T,wave,melt,swirl,shift,grain;uniform vec2 eye;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(vec2(i,3.)),h1(vec2(i+1.,3.)),f);}
void main(){vec2 p=u*vec2(720.,1280.);vec2 d=p-eye;float r=length(d),a=swirl*exp(-r/330.);d=mat2(cos(a),-sin(a),sin(a),cos(a))*d;p=eye+d;
p+=wave*vec2(sin(p.y*.012+T*2.1)+.5*sin(p.y*.027-T*3.),cos(p.x*.013+T*1.7)+.5*sin((p.x+p.y)*.018+T*2.4));
if(melt>0.){float k=n1(p.x*.021)*.6+n1(p.x*.052+9.)*.4;p.y-=melt*(k*k*1.9)*smoothstep(-200.,1280.,p.y)*1.4;p.x+=melt*.05*sin(p.y*.02);}
vec2 q=p/vec2(720.,1280.);q=1.-abs(1.-mod(q,2.));vec2 e=vec2(shift,shift*.4)/vec2(720.,1280.);vec3 c=vec3(texture(A,q+e).r,texture(A,q).g,texture(A,q-e).b);
float z=h1(floor(u*vec2(720.,1280.)*1.4));c+=(z-.5)*.09*grain;c*=1.-.10*grain*step(.985,h1(floor(u*vec2(720.,1280.)*.8)+7.));O=vec4(c,1.);}`;
export const prepare = (target, scale) => { G = target; S = scale; const c = document.createElement('canvas'); c.width = 720 * S; c.height = 1280 * S; g = c.getContext('2d'); GLC = document.createElement('canvas'); GLC.width = c.width; GLC.height = c.height; gl = GLC.getContext('webgl2', { preserveDrawingBuffer: true }); prog = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const h = gl.createShader(k); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(prog, h); } gl.linkProgram(prog); gl.useProgram(prog); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR); };
export const clean = () => { bent = { wave: 0, melt: 0, swirl: 0, shift: 0, grain: 1, eye: [360, 640] }; g.setTransform(S, 0, 0, S, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = g.lineJoin = 'round'; };
/** The lens. wave: 0 to 20, water. melt: 0 to 600, everything drips. swirl: radians round eye [x, y]. shift: colours that separate. grain: ink on paper */
export const lens = (o) => Object.assign(bent, o);
export const finish = (t = 0) => { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, g.canvas); const f = (n, v) => gl.uniform1f(gl.getUniformLocation(prog, n), v); f('T', t); for (const k of ['wave', 'melt', 'swirl', 'shift', 'grain']) f(k, bent[k]); gl.uniform2f(gl.getUniformLocation(prog, 'eye'), ...bent.eye); gl.viewport(0, 0, GLC.width, GLC.height); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); G.setTransform(1, 0, 0, 1, 0, 0); G.drawImage(GLC, 0, 0); };

// ---- colour. A list of colours is a wheel that turns ----
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
/** The colour number i of a list, moved by t. soft: they mix, and do not jump */
export const turn = (list, i, t = 0, soft = false) => { const n = list.length, p = ((i + t) % n + n) % n, a = floor(p), k = p - a; if (!soft) return list[a]; const x = hex(list[a]), y = hex(list[(a + 1) % n]); return `rgb(${x.map((v, j) => Math.round(v + (y[j] - v) * k)).join()})`; };
/** The same picture without colour, or half way. k: 0 grey, 1 all the colour */
export const wake = (c, k) => { const p = c[0] === '#' ? hex(c) : c.match(/\d+/g).map(Number), v = p[0] * 0.35 + p[1] * 0.5 + p[2] * 0.15, q = 70 + v * 0.62; return `rgb(${p.map((x, i) => Math.round((q * [1.02, 0.98, 0.9][i]) * (1 - k) + x * k)).join()})`; };

// ---- shapes ----
const P = (d) => typeof d === 'string' ? new Path2D(d) : d;
/** A flat shape with its black outline */
export const shape = (d, color, line = 8, ink = INK) => { const p = P(d); if (color) { g.fillStyle = color; g.fill(p); } if (line) { g.strokeStyle = ink; g.lineWidth = line; g.stroke(p); } };
export const line = (d, color, w = 8) => { g.strokeStyle = color; g.lineWidth = w; g.stroke(P(d)); };
/** Bands of colour that run round a shape, out of it. t moves them. wide: of each band */
export const echo = (d, list, t = 0, { n = 8, wide = 22, ink = 3 } = {}) => { const p = P(d), f = t - floor(t); for (let i = n; i >= 0; i--) { const w = (i + f) * wide * 2; if (w <= 0) continue; if (ink) { g.strokeStyle = INK; g.lineWidth = w + ink * 2; g.stroke(p); } g.strokeStyle = turn(list, i - floor(t)); g.lineWidth = w; g.stroke(p); } };
export const disc = (x, y, r, q = r) => { const p = new Path2D(); p.ellipse(x, y, max(0, r), max(0, q), 0, 0, 7); return p; }, box = (x, y, w, h, q = 0) => { const p = new Path2D(); p.roundRect(x, y, w, h, q); return p; };
/** Rays from a point. bend: how much they turn on their way */
export const rays = (x, y, list, { n = 24, turn: a = 0, bend = 0, far = 1500, t = 0, ink = 0 } = {}) => { for (let i = 0; i < n; i++) { const p = new Path2D(), m = 26; for (const s of [0, 1]) for (let j = 0; j <= m; j++) { const k = s ? m - j : j, r = far * (k / m) ** 1.3, q = a + (i + s) / n * PI * 2 + bend * (r / 700); p.lineTo(x + r * cos(q), y + r * sin(q)); } g.fillStyle = turn(list, i, t); g.fill(p); if (ink) { g.strokeStyle = INK; g.lineWidth = ink; g.stroke(p); } } };
/** A tunnel of slabs that turn as they go away. go: how far we are */
export const tunnel = (x, y, list, { go = 0, n = 14, arms = 11, turn: a = 0, twist = 0.35, ink = 5 } = {}) => { g.fillStyle = INK; g.fillRect(-800, -800, 2400, 3000); const f = go - floor(go); for (let j = 0; j < n; j++) { const e = j + f, r0 = 9 * 1.5 ** e, r1 = 9 * 1.5 ** (e + 0.86); if (r0 > 1500) break; for (let i = 0; i < arms; i++) { const q = a + i / arms * PI * 2 + (e - go) * twist * 0 + (j - floor(go)) * twist, w = PI / arms * 0.92, p = new Path2D(); [[r0, -w / 2], [r1, -w * 0.72 + 0.12], [r1, w * 0.72 + 0.12], [r0, w / 2]].forEach(([r, z]) => p.lineTo(x + r * cos(q + z), y + r * sin(q + z))); p.closePath(); shape(p, turn(list, j - floor(go) + (i % 2 ? 0 : 1)), ink * min(1, r0 / 160)); } } };
/** Everything inside fn goes around (x, y), turned (r) and sized */
export const at = (x, y, fn, { r = 0, s = 1, sx = 1, sy = 1, a = 1 } = {}) => { if (!s || !sx || !sy) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(r); g.scale(s * sx, s * sy); fn(); g.restore(); };
/** Draws only inside a shape */
export const inside = (d, fn) => { g.save(); g.clip(P(d)); fn(); g.restore(); };
/** Mirrors. fn draws one slice, round (0, 0) and to the right. n: how many */
export const mirrors = (x, y, n, fn, { turn: a = 0, far = 1100 } = {}) => { for (let i = 0; i < n * 2; i++) at(x, y, () => { const w = PI / n / 2 + 0.004, p = new Path2D(); p.moveTo(0, 0); p.arc(0, 0, far, -w, w); p.closePath(); inside(p, fn); }, { r: a + i / n * PI, sy: i % 2 ? -1 : 1 }); };

// ---- letters ----
const wide = (c) => (GLYPHS[c] || GLYPHS['?'])[0];
const lay = (s, put, gap) => { const L = [...s], W = L.reduce((n, c) => n + wide(c) + gap, -gap), out = []; let X = 0; for (const c of L) { const p = new Path2D(); for (const q of (GLYPHS[c] || GLYPHS['?'])[1]) { for (let i = 0; i < q.length; i += 2) { const [x, y] = put((X + q[i]) / W, 1 + q[i + 1] / CAP); i ? p.lineTo(x, y) : p.moveTo(x, y); } p.closePath(); } out.push(p); X += wide(c) + gap; } return out; };
/** Letters that fill the space between two curves, as in the posters of 1967. top(k) and foot(k) give [x, y], with k from 0 to 1. color: one, or a list */
export const flood = (s, top, foot, color = CREAM, { ink = 8, gap = 20, t = 0 } = {}) => { const L = lay(s, (u, v) => { const a = top(u), b = foot(u); return [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v]; }, gap); L.forEach((p, i) => shape(p, Array.isArray(color) ? turn(color, i, t) : color, ink)); return L; };
/** A word on a line. bend(x, y) can move each point */
export const word = (s, x, y, h, color = CREAM, { ink = 8, gap = 20, bend, each, t = 0 } = {}) => { const W = [...s].reduce((n, c) => n + wide(c) + gap, -gap) / CAP * h, L = lay(s, (u, v) => { const X = (u - 0.5) * W, Y = (v - 1) * h, q = bend ? bend(X, Y) : [X, Y]; return [x + q[0], y + q[1]]; }, gap); L.forEach((p, i) => { const e = each ? each(i) : null, f = () => shape(p, Array.isArray(color) ? turn(color, i, t) : color, ink); e ? at(e.x || 0, e.y || 0, f) : f(); }); return W; };

// ---- things of the garden ----
/** A flower with an eye. k: how open */
export const flower = (x, y, r, list, t = 0, { k = 1, petals = 8, look = [0, 0], stem = 0, ink = 7 } = {}) => { if (k <= 0) return; if (stem) line(`M${x} ${y}Q${x + 30 * sin(t * 2 + x)} ${y + stem * 0.5} ${x + 4} ${y + stem}`, INK, r * 0.34); if (stem) line(`M${x} ${y}Q${x + 30 * sin(t * 2 + x)} ${y + stem * 0.5} ${x + 4} ${y + stem}`, GREEN, r * 0.2); at(x, y, () => { for (let i = 0; i < petals; i++) at(0, 0, () => { shape(`M0 0C${r * 0.7} ${-r * 0.5} ${r * 0.5} ${-r * 1.25} 0 ${-r * 1.2}C${-r * 0.5} ${-r * 1.25} ${-r * 0.7} ${-r * 0.5} 0 0Z`, turn(list, i % 2), ink); line(`M0 ${-r * 0.5}V${-r * 0.92}`, INK, ink * 0.6); }, { r: i / petals * PI * 2 + t * 0.5 }); shape(disc(0, 0, r * 0.5), CREAM, ink); shape(disc(look[0] * r * 0.16, look[1] * r * 0.16, r * 0.28), turn(list, 2), ink * 0.7); shape(disc(look[0] * r * 0.22, look[1] * r * 0.22, r * 0.12), INK, 0); shape(disc(look[0] * r * 0.22 - r * 0.05, look[1] * r * 0.22 - r * 0.06, r * 0.045), CREAM, 0); }, { s: k }); };
/** A bird made of three curves */
export const bird = (x, y, s, color, r = 0, flap = 0) => at(x, y, () => { shape(`M-70 8C-40 -8 -26 -14 0 -12C18 ${-40 - 34 * flap} 10 ${-66 - 40 * flap} -16 ${-92 - 40 * flap}C40 ${-76 - 30 * flap} 54 -44 48 -12C70 -14 84 -6 104 4C84 10 66 16 44 18C20 30 -10 28 -30 18L-78 34L-60 16Z`, color, 7); shape(disc(74, 0, 4), INK, 0); }, { r, s });
