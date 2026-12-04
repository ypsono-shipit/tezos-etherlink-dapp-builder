const CW = 440
const CH = 536
const C = {
  bg: '#05060c',
  card: '#0a1020',
  panel: '#101a35',
  panel2: '#1a2750',
  line: '#1f2d5c',
  line2: '#2f4488',
  dim: '#7385bb',
  mute: '#a3b2de',
  white: '#ffffff',
  blue: '#0D61FF',
  blueD: '#0A4FD1',
  blueP: '#0842B3',
  soft: '#8EB6FF',
}

const MARKD = 'M 44.88,21.75 L 44.25,22.50 L 44.12,32.12 L 44.38,33.00 L 45.62,33.50 L 49.50,33.38 L 53.38,34.00 L 56.75,35.12 L 58.88,36.25 L 61.12,37.88 L 63.75,40.62 L 65.88,44.88 L 66.88,49.88 L 66.75,92.38 L 66.12,92.88 L 8.25,92.88 L 7.00,94.00 L 6.62,95.38 L 6.62,120.50 L 7.38,121.25 L 66.25,121.12 L 66.88,121.62 L 67.00,268.38 L 68.12,278.25 L 70.00,287.38 L 72.88,295.50 L 75.12,300.50 L 79.12,307.25 L 82.88,312.25 L 89.38,318.88 L 96.50,324.25 L 103.00,327.88 L 110.00,330.88 L 113.75,332.00 L 122.12,333.88 L 126.62,334.25 L 128.38,334.75 L 142.25,335.00 L 151.00,334.00 L 156.25,332.75 L 162.00,330.88 L 168.12,328.00 L 173.50,324.88 L 177.88,321.25 L 179.88,318.00 L 180.62,315.00 L 180.75,299.75 L 180.38,299.25 L 179.12,299.62 L 176.12,301.62 L 169.50,304.88 L 161.50,307.62 L 158.50,308.00 L 155.50,308.88 L 145.62,308.88 L 140.75,307.62 L 136.50,305.75 L 133.50,303.75 L 130.50,301.00 L 128.00,298.12 L 126.12,295.25 L 124.00,291.25 L 122.50,287.12 L 120.00,276.62 L 119.50,269.38 L 119.62,121.75 L 120.38,121.25 L 264.00,121.25 L 264.38,121.50 L 264.25,122.25 L 160.88,226.62 L 160.25,227.62 L 159.88,252.38 L 160.62,253.12 L 162.50,253.38 L 163.50,253.88 L 165.75,254.00 L 169.38,255.00 L 170.88,255.00 L 173.00,255.75 L 180.25,257.25 L 196.25,262.12 L 209.00,267.12 L 223.25,274.12 L 236.25,282.25 L 244.25,288.25 L 248.62,292.00 L 257.50,300.50 L 266.75,311.62 L 273.75,322.38 L 278.75,332.50 L 279.00,333.88 L 279.62,334.75 L 280.62,337.75 L 282.88,346.88 L 282.88,350.75 L 283.38,355.25 L 283.38,362.38 L 282.88,370.62 L 281.75,378.00 L 279.50,388.12 L 278.88,389.38 L 278.88,390.38 L 274.75,401.25 L 274.00,402.12 L 272.75,405.12 L 269.62,410.50 L 265.75,416.00 L 261.75,420.62 L 255.12,426.88 L 248.38,431.75 L 243.25,434.75 L 231.25,439.88 L 229.88,440.00 L 228.75,440.62 L 220.00,442.75 L 216.62,443.12 L 214.25,443.88 L 201.75,444.88 L 193.50,444.75 L 180.62,443.88 L 163.62,440.88 L 153.88,437.75 L 149.50,435.75 L 146.12,433.75 L 141.00,429.50 L 139.12,427.25 L 137.00,423.62 L 137.75,422.25 L 142.38,419.75 L 147.12,415.75 L 150.62,411.25 L 152.88,406.38 L 154.00,401.88 L 154.00,392.25 L 152.88,386.88 L 150.75,381.38 L 147.88,377.12 L 144.00,373.12 L 140.88,370.88 L 135.25,368.12 L 127.25,366.38 L 124.25,366.12 L 117.25,366.38 L 110.38,368.00 L 104.50,370.88 L 101.00,373.38 L 95.12,379.50 L 93.00,382.88 L 91.12,386.88 L 89.88,391.38 L 89.38,395.25 L 89.25,402.62 L 89.75,408.38 L 90.88,414.12 L 91.75,416.12 L 92.12,418.12 L 96.12,427.38 L 101.12,435.25 L 104.00,438.75 L 109.00,443.88 L 116.62,450.00 L 122.75,453.88 L 127.50,456.12 L 128.12,456.75 L 136.38,460.00 L 137.50,460.75 L 147.88,464.00 L 149.25,464.12 L 150.88,464.88 L 153.00,465.00 L 155.50,465.88 L 162.88,467.25 L 164.75,467.25 L 166.38,467.75 L 171.88,468.25 L 174.50,468.88 L 188.62,469.88 L 211.00,469.88 L 216.50,469.25 L 225.12,468.88 L 227.38,468.25 L 233.25,467.75 L 234.50,467.25 L 236.38,467.25 L 243.88,465.88 L 245.88,465.12 L 248.50,464.88 L 262.00,460.88 L 272.25,456.88 L 282.25,451.88 L 289.00,447.75 L 298.38,440.88 L 302.75,437.00 L 309.12,430.50 L 315.88,422.38 L 319.88,416.38 L 323.00,410.62 L 323.75,409.88 L 327.88,401.25 L 331.00,393.12 L 333.75,384.12 L 336.88,368.88 L 337.25,362.50 L 337.75,359.62 L 337.62,345.00 L 336.88,338.00 L 336.25,336.38 L 336.00,333.62 L 335.25,331.50 L 334.38,326.88 L 331.88,318.88 L 327.88,309.38 L 323.75,301.50 L 319.88,295.25 L 315.75,289.38 L 309.00,281.00 L 303.75,275.25 L 294.12,266.00 L 286.00,259.12 L 277.88,253.00 L 261.38,242.12 L 247.25,234.25 L 238.75,230.00 L 237.88,229.88 L 236.38,228.88 L 228.12,225.12 L 219.12,221.75 L 218.00,221.00 L 216.75,220.88 L 216.12,220.38 L 215.88,219.50 L 325.38,109.12 L 325.88,108.38 L 325.75,95.38 L 324.12,93.50 L 322.25,92.88 L 120.12,92.88 L 119.38,92.25 L 119.38,7.12 L 118.88,6.38 L 114.50,7.00 L 113.12,7.62 L 100.38,10.00 L 98.12,10.75 L 95.25,11.00 L 89.38,12.62 L 83.75,13.50 L 79.00,14.75 L 76.12,15.00 L 74.25,15.75 L 71.75,16.00 L 70.00,16.62 L 57.12,19.00 L 55.12,19.75 L 52.62,20.00 L 50.62,20.75 Z'

const F_UI = '"Inter Tight Variable", "Inter Tight", ui-sans-serif, system-ui, sans-serif'
const F_MO = '"Geist Mono Variable", "Geist Mono", ui-monospace, monospace'

const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'
const FS = [
  'precision highp float;',
  'uniform sampler2D uA,uB;uniform vec2 uRes;uniform vec4 uCard;uniform float uRad,uCS,uT,uTime,uPx,uPeak,uDur;',
  'const vec3 G0=vec3(.055,.165,.40);const vec3 G1=vec3(.04,.31,.84);const vec3 G2=vec3(.051,.38,1.);',
  'const vec3 G3=vec3(.557,.714,1.);const vec3 G4=vec3(.96,.975,1.);const vec3 FIRE=vec3(.30,.56,1.);',
  'float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}',
  'float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);',
  ' return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x),f.y);}',
  'float fbm(vec2 p){return .55*vn(p)+.3*vn(p*2.03+7.1)+.15*vn(p*4.1+3.3);}',
  'float sdRB(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}',
  'vec3 ramp(float g){',
  ' if(g<.28)return mix(G0,G1,g/.28);',
  ' if(g<.55)return mix(G1,G2,(g-.28)/.27);',
  ' if(g<.82)return mix(G2,G3,(g-.55)/.27);',
  ' return mix(G3,G4,(g-.82)/.18);}',
  'void main(){',
  ' vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);',
  ' vec2 o=uCard.xy;vec2 hf=uCard.zw*.5;vec2 ctr=o+hf;',
  ' vec2 idx=floor((p-o)/uCS);vec2 cc=o+(idx+.5)*uCS;',
  ' float nz=fbm(idx*.045+vec2(3.,5.));',
  ' float yb=clamp((cc.y-o.y)/uCard.w,0.,1.);',
  ' float arrive=clamp((uT-(1.-yb)*.32-nz*.16)/.2,0.,1.);',
  ' float sd0=sdRB(cc-ctr,hf,uRad);',
  ' float r=length(cc-ctr);',
  ' float rMax=length(hf);',
  ' float tc=clamp((uT-uPeak)/max(uDur,.001),0.,1.);',
  ' float te=.5-.5*cos(3.14159265*tc);',
  ' float mist=fbm(idx*.014+vec2(4.1,9.3));',
  ' float mist2=fbm(idx*.038+vec2(-uTime*.035,uTime*.025)+11.);',
  ' float seed=h21(idx+7.2);',
  ' float tLoc=clamp(.38*r/(rMax*1.28)+.62*(.52*mist+.35*mist2+.13*seed),0.,1.);',
  ' float start=tLoc*.10;',
  ' float fade=1.-smoothstep(start,start+.90,te);',
  ' fade=pow(max(fade,0.),.6);',
  ' float cov=mix(arrive,arrive*fade,step(uPeak,uT));',
  ' cov*=1.-smoothstep(.1*uCS,1.7*uCS,sd0);',
  ' float sw=uT>=2.?1.:step(.62+.34*h21(idx+.5),uT);',
  ' float rowb=floor(p.y/(uCS*2.));',
  ' float disp=(h21(vec2(rowb,floor(uTime*14.)))-.5)*cov*cov*uCS*2.6*(1.-.75*smoothstep(uPeak,uPeak+.35,uT));',
  ' vec2 uv=vec2((p.x+disp)/uRes.x,1.-p.y/uRes.y);',
  ' vec3 crisp=mix(texture2D(uA,uv).rgb,texture2D(uB,uv).rgb,sw);',
  ' vec3 col=crisp;',
  ' if(cov>.004){',
  '  float d1=uCS*.3;vec3 s=vec3(0.);',
  '  for(int i=0;i<4;i++){vec2 off=vec2(i==0||i==2?-d1:d1,i<2?-d1:d1);',
  '   vec2 tuv=vec2((cc.x+off.x)/uRes.x,1.-(cc.y+off.y)/uRes.y);',
  '   s+=mix(texture2D(uA,tuv).rgb,texture2D(uB,tuv).rgb,sw);}',
  '  s*=.25;float L=dot(s,vec3(.3,.59,.11));',
  '  float amp=1.-smoothstep(uPeak,uPeak+uDur,uT)*.70;',
  '  float n=fbm(idx*.034+vec2(uTime*.32,-uTime*.55));',
  '  n=.5+(n-.5)*2.1*amp;',
  '  n+=(h21(idx+floor(uTime*18.))-.5)*.26*amp;',
  '  n=clamp(n,0.,1.);',
  '  float v=clamp(.58*n+.5*L+.1,0.,1.);',
  '  float rr=cov*(.07+.62*v);',
  '  float rad=rr*uCS;',
  '  float dist=length(p-cc);',
  '  float a=smoothstep(rad+.7,rad-.7,dist)*smoothstep(.15,.7,rad);',
  '  a*=mix(1.,fade,.9);',
  '  float g=clamp(.1+.66*n+.42*L,0.,1.);',
  '  vec3 dc=ramp(g);',
  '  float hn=fbm(idx*.02+vec2(-uTime*.18,uTime*.27)+17.);',
  '  float uHot=min(uT,.85);',
  '  vec2 ac=ctr+vec2(0.,(.9-uHot*.55)*hf.y);',
  '  float ar=1.-length((cc-ac)/(hf*vec2(1.05,.8)));',
  '  float hot=smoothstep(.56,.84,.3*hn+.8*ar+.16*n)*smoothstep(.3,.58,rr);',
  '  hot*=1.-smoothstep(uPeak-.28,uPeak,uT);',
  '  dc=mix(dc,FIRE*(.62+.38*g),hot);',
  '  col=mix(crisp,dc,a*.97);',
  ' }',
  ' float veil=mix(1.,fade,step(uPeak,uT));',
  ' gl_FragColor=vec4(col*veil,veil);',
  '}',
].join('\n')

export type CardState = 'idle' | 'proc' | 'done'
export type GateMode = 'gl' | 'flat'

type GL = WebGLRenderingContext

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function txt(ctx: CanvasRenderingContext2D, s: string, x: number, y: number, font: string, color: string, align: CanvasTextAlign = 'left', ls?: string) {
  ctx.font = font
  ctx.fillStyle = color
  ctx.textAlign = align
  ctx.textBaseline = 'middle'
  const styled = ctx as CanvasRenderingContext2D & { letterSpacing?: string }
  if (styled.letterSpacing !== undefined) styled.letterSpacing = ls || '0px'
  ctx.fillText(s, x, y)
  if (styled.letterSpacing !== undefined) styled.letterSpacing = '0px'
}

function drawMark(ctx: CanvasRenderingContext2D, mark: Path2D, x: number, y: number, h: number, col: string) {
  const s = h / 463.5
  ctx.save()
  ctx.translate(x - 6.6 * s, y - 6.4 * s)
  ctx.scale(s, s)
  ctx.fillStyle = col
  ctx.fill(mark, 'evenodd')
  ctx.restore()
}

function panel(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, fill: string, stroke: string) {
  rr(ctx, x, y, w, h, r)
  ctx.fillStyle = fill
  ctx.fill()
  ctx.lineWidth = 1
  ctx.strokeStyle = stroke
  rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r - 0.5)
  ctx.stroke()
}

function paintScene(ctx: CanvasRenderingContext2D, mark: Path2D, state: CardState, pulse: number, press: boolean) {
  const w = ctx.canvas.width
  const h = ctx.canvas.height
  const dpr = w / Math.max(window.innerWidth, 1)
  const k = Math.min(1.5, (window.innerWidth - 24) / CW, (window.innerHeight - 24) / CH)
  const s = k * dpr
  const ox = Math.round(((window.innerWidth - CW * k) / 2) * dpr)
  const oy = Math.round(((window.innerHeight - CH * k) / 2) * dpr)
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  const sky = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.hypot(w, h) * 0.55)
  sky.addColorStop(0, '#0b1a45')
  sky.addColorStop(0.55, '#070c1f')
  sky.addColorStop(1, C.bg)
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, w, h)
  ctx.setTransform(s, 0, 0, s, ox, oy)
  const done = state === 'done'
  rr(ctx, 0, 0, CW, CH, 24)
  ctx.fillStyle = C.card
  ctx.fill()
  rr(ctx, 0.5, 0.5, CW - 1, CH - 1, 23.5)
  ctx.lineWidth = 1
  ctx.strokeStyle = C.line
  ctx.stroke()
  rr(ctx, 28, 26, 40, 40, 12)
  ctx.fillStyle = C.blue
  ctx.fill()
  drawMark(ctx, mark, 38.2, 32, 28, '#ffffff')
  rr(ctx, CW - 28 - 72, 35, 72, 22, 11)
  ctx.lineWidth = 1
  ctx.strokeStyle = C.line2
  ctx.stroke()
  txt(ctx, 'TEZOS X', CW - 28 - 36, 46.5, `600 10.5px ${F_UI}`, C.mute, 'center', '1.4px')
  if (done) {
    ctx.beginPath()
    ctx.arc(48, 118, 20, 0, 6.2832)
    ctx.fillStyle = C.blue
    ctx.fill()
    ctx.strokeStyle = '#fff'
    ctx.lineWidth = 3
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.beginPath()
    ctx.moveTo(39.5, 118.5)
    ctx.lineTo(45.5, 124.5)
    ctx.lineTo(57, 111.5)
    ctx.stroke()
    txt(ctx, 'You’re in.', 28, 176, `700 50px ${F_UI}`, C.white, 'left', '-1.6px')
    txt(ctx, 'Welcome to the Tezos X Builders’ Club.', 28, 222, `500 15px ${F_UI}`, C.mute)
  } else {
    txt(ctx, 'Tezos X', 28, 124, `700 50px ${F_UI}`, C.white, 'left', '-1.6px')
    txt(ctx, 'Builders’ Club', 28, 176, `700 50px ${F_UI}`, C.white, 'left', '-1.6px')
    txt(ctx, state === 'proc' ? 'Joining…' : 'A club for builders on Tezos X.', 28, 222, `500 15px ${F_UI}`, C.mute)
  }
  const beat = state === 'proc' ? 0.5 + 0.5 * Math.sin(pulse * 7) : 0
  panel(ctx, 28, 258, CW - 56, 108, 16, C.panel, state === 'proc' ? (beat > 0.5 ? C.line2 : C.panel2) : C.panel2)
  const rows = done
    ? [['Status', 'Member'], ['Club', 'Tezos X Builders’ Club'], ['Site', 'tezosdappbuilder.xyz']]
    : [['Network', 'Tezos X'], ['Who', 'Builders'], ['Site', 'tezosdappbuilder.xyz']]
  for (let r = 0; r < 3; r++) {
    const cy = 258 + 18 + r * 36
    if (r > 0) {
      ctx.fillStyle = C.panel2
      ctx.fillRect(44, 258 + r * 36, CW - 88, 1)
    }
    txt(ctx, rows[r][0], 46, cy, `500 13px ${F_UI}`, C.dim)
    const mono = r === 2
    const isStat = done && r === 0
    const vf = mono ? `500 12.5px ${F_MO}` : `500 14px ${F_UI}`
    if (isStat) {
      ctx.font = vf
      const tw = ctx.measureText(rows[r][1]).width
      ctx.beginPath()
      ctx.arc(CW - 46 - tw - 12, cy, 3.4, 0, 6.2832)
      ctx.fillStyle = C.soft
      ctx.fill()
    }
    txt(ctx, rows[r][1], CW - 46, cy, vf, C.white, 'right')
  }
  const bx = 28
  const by = 410
  const bw = CW - 56
  const bh = 56
  let fill = C.blue
  if (press) fill = C.blueP
  else if (state === 'proc') fill = C.blueD
  ctx.save()
  if (press && state === 'idle') {
    ctx.translate(CW / 2, by + bh / 2)
    ctx.scale(0.985, 0.985)
    ctx.translate(-CW / 2, -(by + bh / 2))
  }
  rr(ctx, bx, by, bw, bh, 28)
  ctx.fillStyle = fill
  ctx.fill()
  if (state === 'proc') {
    const cx = CW / 2 - 46
    const cy2 = by + bh / 2
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * 6.2832
      const ph = ((i - pulse * 9) % 8 + 8) % 8
      const al = 0.18 + 0.82 * (1 - ph / 8)
      ctx.beginPath()
      ctx.arc(cx + Math.cos(ang) * 8, cy2 + Math.sin(ang) * 8, 1.9, 0, 6.2832)
      ctx.fillStyle = `rgba(255,255,255,${al.toFixed(3)})`
      ctx.fill()
    }
    txt(ctx, 'Joining…', CW / 2 - 24, by + bh / 2 + 0.5, `600 16px ${F_UI}`, '#fff', 'left')
  } else {
    const label = done ? 'Visit tezosdappbuilder.xyz' : 'Join'
    txt(ctx, label, CW / 2, by + bh / 2 + 0.5, `600 17px ${F_UI}`, '#fff', 'center')
  }
  ctx.restore()
  txt(ctx, 'tezosdappbuilder.xyz', CW / 2, 502, `500 12px ${F_MO}`, C.dim, 'center', '0.3px')
}

function compile(gl: GL, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) throw new Error('shader')
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader) || 'shader'
    gl.deleteShader(shader)
    throw new Error(log)
  }
  return shader
}

export class JoinSession {
  readonly mode: GateMode
  private gl: GL | null = null
  private texA: WebGLTexture | null = null
  private texB: WebGLTexture | null = null
  private uniforms: Record<string, WebGLUniformLocation | null> = {}
  private off: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private mark: Path2D
  private dpr = 1
  private k = 1
  private s = 1
  private ox = 0
  private oy = 0
  private cs = 6

  constructor(private glCanvas: HTMLCanvasElement, private flatCanvas: HTMLCanvasElement) {
    this.mark = new Path2D(MARKD)
    this.off = document.createElement('canvas')
    const offCtx = this.off.getContext('2d')
    if (!offCtx) throw new Error('canvas')
    this.ctx = offCtx
    try {
      this.initGL()
      this.mode = 'gl'
      this.flatCanvas.style.display = 'none'
    } catch {
      this.mode = 'flat'
      this.glCanvas.style.display = 'none'
      const flat = this.flatCanvas.getContext('2d')
      if (!flat) throw new Error('canvas')
      this.ctx = flat
      this.off = this.flatCanvas
    }
  }

  buttonBox() {
    return {
      left: this.ox + 28 * this.k,
      top: this.oy + 410 * this.k,
      width: (CW - 56) * this.k,
      height: 56 * this.k,
    }
  }

  layout() {
    const w = window.innerWidth
    const h = window.innerHeight
    this.dpr = Math.min(window.devicePixelRatio || 1, 2)
    this.k = Math.min(1.5, (w - 24) / CW, (h - 24) / CH)
    const pixelsW = Math.round(w * this.dpr)
    const pixelsH = Math.round(h * this.dpr)
    this.glCanvas.width = pixelsW
    this.glCanvas.height = pixelsH
    this.off.width = pixelsW
    this.off.height = pixelsH
    this.s = this.k * this.dpr
    this.ox = Math.round(((w - CW * this.k) / 2) * this.dpr) / this.dpr
    this.oy = Math.round(((h - CH * this.k) / 2) * this.dpr) / this.dpr
    this.cs = Math.max(4, Math.round(6 * this.s * 0.95))
    if (this.gl) this.gl.viewport(0, 0, pixelsW, pixelsH)
  }

  draw(state: CardState, pulse: number, press: boolean) {
    paintScene(this.ctx, this.mark, state, pulse, press)
    if (this.mode === 'gl' && this.gl && this.texA) this.upload(0, this.texA)
  }

  drawDone() {
    if (this.mode !== 'gl' || !this.gl || !this.texB) return
    paintScene(this.ctx, this.mark, 'done', 0, false)
    this.upload(1, this.texB)
  }

  present(uT: number, time: number) {
    const gl = this.gl
    if (!gl || this.mode !== 'gl') return
    gl.uniform2f(this.uniforms.uRes, this.glCanvas.width, this.glCanvas.height)
    gl.uniform4f(this.uniforms.uCard, this.ox * this.dpr, this.oy * this.dpr, CW * this.s, CH * this.s)
    gl.uniform1f(this.uniforms.uRad, 24 * this.s)
    gl.uniform1f(this.uniforms.uCS, this.cs)
    gl.uniform1f(this.uniforms.uT, uT)
    gl.uniform1f(this.uniforms.uTime, time)
    gl.uniform1f(this.uniforms.uPx, this.s)
    gl.uniform1f(this.uniforms.uPeak, 2.2)
    gl.uniform1f(this.uniforms.uDur, 3.5)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  destroy() {
    this.gl?.getExtension('WEBGL_lose_context')?.loseContext()
    this.gl = null
  }

  private initGL() {
    const gl = this.glCanvas.getContext('webgl', {
      antialias: false,
      alpha: true,
      premultipliedAlpha: true,
      preserveDrawingBuffer: true,
    })
    if (!gl) throw new Error('webgl')
    const prog = gl.createProgram()
    if (!prog) throw new Error('program')
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VS))
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FS))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) || 'link')
    gl.useProgram(prog)
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'a')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    for (const name of ['uA', 'uB', 'uRes', 'uCard', 'uRad', 'uCS', 'uT', 'uTime', 'uPx', 'uPeak', 'uDur']) {
      this.uniforms[name] = gl.getUniformLocation(prog, name)
    }
    this.texA = this.texture(gl)
    this.texB = this.texture(gl)
    gl.uniform1i(this.uniforms.uA, 0)
    gl.uniform1i(this.uniforms.uB, 1)
    this.gl = gl
  }

  private texture(gl: GL) {
    const tex = gl.createTexture()
    if (!tex) throw new Error('texture')
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    return tex
  }

  private upload(unit: number, tex: WebGLTexture) {
    const gl = this.gl
    if (!gl) return
    gl.activeTexture(gl.TEXTURE0 + unit)
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.off)
  }
}
