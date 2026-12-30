// The page half: a style sheet that only applies under body[data-al-theme], and a switch under Settings > General.
// Written by hand in the form DSH loads (window.__ModuleLoader__), so installing needs no build.
// DSH's class names change with every build, so the styles hold on to slot names (data-slot…), aria and data attributes only.
window.__ModuleLoader__.load({ id: '@autolecture/dsh-hand-drawn-theme', factory(require) {
  const { createElement: h, useState, useEffect, useRef, useSyncExternalStore } = require('react')
  const NS = 'autolecture-theme', KEPT = 'autolecture-theme', WORN = 'autolecture-theme-look'
  const zh = { title: '主题', sketch: '手绘', classic: '经典', action: '咔！开拍啦', sent: '收到啦！' }
  const en = { title: 'Theme', sketch: 'Hand-drawn', classic: 'Classic', action: 'And… action!', sent: 'Got it!' }

  const src = name => `/api/autolecture-theme?v=1&art=${name}`  // kept by the browser for a day: a new picture needs a new v
  const art = name => `url("${src(name)}")`
  // icons.webp is a row of eight: duck, puzzle piece, alarm clock, clapperboard, toolbox, flower, folder, peony
  const icon = i => `background:${art('icons')} ${(i / 7 * 100).toFixed(3)}% 50% / 800% 100% no-repeat`
  // sidebar entry, by the plugin that draws it (data-plugin) → which of the eight
  const NAV = { '@deepseek-ai/dsh-client-ui-plugin-manager': 1, '@deepseek-ai/dsh-client-ui-schedule': 2 }
  const HERO = '[data-slot="conversation.hero.brand.mark"]', TURN = '[data-chat-flow-kind="turn-process"]', ROOT = 'div:has(> * > [data-sidebar-scrollport]):has(> div > div > [data-slot="sidebar.settings"])', NEW = '[data-slot="sidebar.session.action"] button:has(svg + span)', HOME = '[data-content-phase="hero"] [data-composer-card]'
  const line = fill => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 12" preserveAspectRatio="none"><path d="M2 8.5C50 5 120 4.500 198 3.500C150 6.500 80 7 4 10.500Z" fill="${fill}"/></svg>`)}")`

  // DSH writes its colours into the inline style of body, hence !important
  const tint = (fill, hover, text, bubble, lit, on = '#fffdf6') => Object.entries({ 'alias-brand-primary': fill, 'alias-button-info-fill': fill, 'alias-button-info-hover': hover, 'alias-label-primary-foreground': on, 'alias-label-on-color': on, 'alias-state-business-primary': text, 'alias-state-business-tertiary': `${fill}38`, 'specific-bubble': bubble, 'specific-bubble-highlight': lit, 'specific-sidebar-nav-item-active': bubble })
    .map(([k, v]) => `--dsw-${k}:${v}!important;`).join('')
  const wears = look => `--al-art:${art(look)};--al-shut:${art(`${look}-shut`)};`
  const CSS = `
body[data-al-theme]{
  --dsw-alias-bg-base:#faf7f0!important;--dsw-specific-sidebar-fill:#f2eae0!important;--dsw-alias-bg-layer-1:#fffdf8!important;--dsw-alias-bg-layer-2:#f0e8dc!important;--dsw-alias-bg-layer-3:#eae0d2!important;
  --dsw-alias-bg-overlay:#fffcf7!important;--dsw-specific-input-major:#fffdf9!important;--dsw-alias-button-floating-fill:#fffdf9!important;--dsw-alias-button-elevated-fill:#fffdf9!important;
  --dsw-alias-label-primary:#24252e!important;--dsw-alias-label-secondary:#5f5b66!important;
  --al-line:#c3b09b;--al-edge:#9d9389;--al-lift:#e4dace;--al-navy:#26304a;--al-navy-hover:#323e5e;--al-stitch:#dee8f7a8;--al-stamp:#a3534a;
  ${wears('autolecture')}--al-on:#fffdf6;--al-under:${line('#f5c64f')};--al-flower:.2;--al-h:clamp(0px,100vh - 420px,360px);
}
body[data-al-theme][data-ds-dark-theme]{
  --dsw-alias-bg-base:#242428!important;--dsw-specific-sidebar-fill:#1d1d22!important;--dsw-alias-bg-layer-1:#303037!important;--dsw-alias-bg-layer-2:#3a393f!important;--dsw-alias-bg-layer-3:#46444b!important;
  --dsw-alias-bg-overlay:#303037!important;--dsw-specific-input-major:#303037!important;--dsw-alias-button-floating-fill:#303037!important;--dsw-alias-button-elevated-fill:#3a393f!important;
  --dsw-alias-label-primary:#f5efe6!important;--dsw-alias-label-secondary:#c4bab2!important;
  --al-line:#5b5557;--al-edge:#6b6562;--al-lift:#1b1b1f;--al-navy:#3a4a72;--al-navy-hover:#465886;--al-stamp:#e39a8e;--al-flower:.12;
}
body[data-al-theme="claude"]{${tint('#ad512e', '#934325', '#9d4828', '#f9e2d5', '#f3cbb5')}--dsw-alias-bg-base:#fcf8f2!important;--al-navy:#ad512e;--al-navy-hover:#934325;--al-stitch:#fffffda8;${wears('claude')}--al-under:${line('#d98a63')}}
body[data-al-theme="deepseek"]{${tint('#45668e', '#385475', '#405a7c', '#e2ebf6', '#c9d9ed')}--dsw-alias-bg-base:#fbf8f2!important;--al-navy:#45668e;--al-navy-hover:#385475;--al-stitch:#fffffda8;--al-stamp:#4c6a94;${wears('deepseek')}--al-under:${line('#8fb0db')}}
body[data-al-theme="chatgpt"]{${tint('#37363d', '#504e59', '#403d50', '#efedf3', '#cfcadd')}--al-navy:#37363d;--al-navy-hover:#504e59;--al-stitch:#fffffda8;--al-stamp:#57536a;${wears('chatgpt')}--al-under:${line('#bdb7cf')}}
body[data-al-theme="claude"][data-ds-dark-theme]{${tint('#b85a35', '#cb6a43', '#f0a886', '#54372b', '#6b4534')}--dsw-alias-bg-base:#242428!important;--al-navy:#ad512e;--al-navy-hover:#c2633c}
body[data-al-theme="deepseek"][data-ds-dark-theme]{${tint('#5479a8', '#648abb', '#a9c5e8', '#343d53', '#435070')}--dsw-alias-bg-base:#242428!important;--al-navy:#45668e;--al-navy-hover:#5479a8;--al-stamp:#a9c5e8}
body[data-al-theme="chatgpt"][data-ds-dark-theme]{${tint('#f7f6fa', '#dfdde7', '#f5f3fa', '#39383f', '#625e73', '#26252b')}--al-on:#26252b;--al-navy:#f7f6fa;--al-navy-hover:#dfdde7;--al-stitch:#26252b88;--al-stamp:#cfcadd}
@keyframes al-theme-bob{0%,100%{translate:0 2px}50%{translate:0 -5px}}
body[data-al-theme]{
  & div:has(> span > ${HERO}){font:700 clamp(22px,min(5vh,8vw),40px)/1.4 "Songti SC",STSong,"Noto Serif SC",SimSun,Georgia,serif;row-gap:6px}
  & span:has(> ${HERO}){position:relative;flex:0 0 100%;height:var(--al-h);background:var(--al-art) 50% 100%/contain no-repeat;opacity:var(--al-idle,1);& :is(img,svg){display:none}}
  & span:has(> ${HERO})::before{content:"";position:absolute;inset:0;background:var(--al-shut) 50% 100%/contain no-repeat;opacity:0;pointer-events:none}
  & span:has(> ${HERO})::after{content:var(--al-say,none);position:absolute;left:calc(50% + var(--al-h)*.3);top:-2%;padding:4px 14px;border:1px solid #968377;border-radius:18px 18px 18px 2px;background:#fff;box-shadow:2px 2px #cebbae;color:#403842;font:700 15px/1.5 system-ui,sans-serif;white-space:nowrap;opacity:0;pointer-events:none}
  @media (prefers-reduced-motion:no-preference){& span:has(> ${HERO}){animation:al-theme-bob 4s ease-in-out infinite;transform:translate(calc(var(--al-dx,0)*7px),calc(var(--al-dy,0)*4px)) rotate(calc(var(--al-dx,0)*2.2deg));transition:transform .4s ease-out}}
  & ${TURN}{height:auto;padding-top:12px;&::before{content:var(--al-who,"");display:block;height:48px;margin-bottom:4px;padding-left:56px;background:var(--al-art) 0 100%/auto 48px no-repeat;color:var(--dsw-alias-label-primary);font-size:14px;font-weight:600;line-height:48px;pointer-events:none}}
  &[data-al-fly] ${TURN}::before{visibility:hidden}
  & span:has(> ${HERO}) + span > span:first-child{background:var(--al-under) 88% 98%/58% .24em no-repeat}
  & span:has(> ${HERO}) + span > span:nth-child(2){align-self:center;margin:0 0 0 8px;padding:2px 7px;border:1px solid var(--al-stamp);border-radius:3px;background:none;color:var(--al-stamp);font-family:inherit;transform:rotate(-6deg)}
  & nav:has(${Object.keys(NAV).map(p => `[data-plugin="${p}"]`).join()}){border-bottom:1px dashed var(--al-line)}
  ${Object.entries(NAV).map(([p, i]) => `& nav [data-plugin="${p}"] > svg{color:transparent;transform:translateX(-3px) scale(1.5);${icon(i)};& *{display:none}}`).join('\n  ')}
  & nav button[aria-haspopup="menu"] svg[data-icon="dsw-icon-apps-add-outline-regular"]{color:transparent;transform:translateX(-3px) scale(1.5);${icon(5)};& *{display:none}}
  & ${NEW}{border-color:transparent;border-radius:9px;background:var(--al-navy);color:var(--al-on);outline:1px dashed var(--al-stitch);outline-offset:-5px;&:hover{background:var(--al-navy-hover)}&:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}}
  & [data-row-key^="workspace:"] > span:first-child > svg{color:transparent;transform:translateX(-2px) scale(1.4);${icon(6)};& *{display:none}}
  & [data-composer-card]{border-radius:13px;box-shadow:0 0 0 1px var(--al-edge),4px 5px 0 1px var(--al-lift)}
  & ${HOME}::before{content:"";position:absolute;z-index:1;right:-14px;top:-20px;width:46px;height:46px;transform:rotate(11deg);${icon(5)};pointer-events:none}
  & ${ROOT}{position:relative;isolation:isolate;&::after{content:"";position:absolute;inset:0;z-index:-1;background:${art('peony')} right -56px bottom -34px/300px auto no-repeat;opacity:var(--al-flower);pointer-events:none}}
  & [data-sidebar-scrollport]{mask:linear-gradient(#000 calc(100% - 24px),transparent);& + span[aria-hidden]{display:none}}  /* DSH covers the end of the list with a strip of colour, which would cut the flower: let the list fade out instead */
}`

  const kept = k => { try { return localStorage.getItem(k) } catch { return null } }
  const isOn = () => kept(KEPT) !== 'classic'
  const LOOKS = ['autolecture', 'claude', 'deepseek', 'chatgpt']
  let look = LOOKS.includes(kept(WORN)) ? kept(WORN) : LOOKS[0]
  const wear = on => { on ? document.body.setAttribute('data-al-theme', look) : document.body.removeAttribute('data-al-theme') }
  // a Claude subscription may name its model just opus or sonnet
  const lookOf = ({ model }) => /claude|^(opus|sonnet|haiku|fable)$/i.test(model) ? 'claude' : /deepseek/i.test(model) ? 'deepseek' : /gpt|openai|codex|^chat-latest$|^o\d/i.test(model) ? 'chatgpt' : LOOKS[0]

  // A line of its own before every answer: the director and the model's name. A finished answer keeps the model it was written with; the running one follows the current choice
  const NAMES = { claude: 'Claude', deepseek: 'DeepSeek', chatgpt: 'ChatGPT' }
  const nameOf = r => NAMES[lookOf(r)] ?? r.model.split('/').pop()
  const who = (chat, now) => {
    const row = (turn, r) => `${TURN}${turn}{--al-art:${art(lookOf(r))};--al-who:${JSON.stringify(nameOf(r))}}`
    return [now && row('', now), ...chat.timeline.turnOrder.map(n => {
      const tail = chat.locations.getTurn(n).findLast(k => chat.nodes.get(k)?.kind === 'turn-tail'), r = chat.nodes.get(tail)?.data.tokenUsage?.routes?.at(-1)
      return r && row(`[data-chat-turn="${n}"]`, r)
    })].filter(Boolean).join('\n')
  }

  // ── Motion. Nothing moves when the system asks for reduced motion ──
  const TAU = Math.PI * 2, EASE = 'cubic-bezier(.23,.8,.21,1)', PAPER = ['#cf7264', '#7896c4', '#e7ac64', '#ad85b5']
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches
  const $ = s => document.querySelector(s)
  const hero = () => { const e = document.body.hasAttribute('data-al-theme') && $(HERO)?.parentElement; return e && e.offsetHeight > 60 ? e : null }
  const figure = e => { const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y, h: r.height } }  // she stands in the middle of the row: x is her centre line
  const floating = (tag, css) => { const e = document.createElement(tag); e.setAttribute('aria-hidden', 'true'); e.style.cssText = `position:fixed;pointer-events:none;${css}`; document.body.appendChild(e); return e }

  // Paper stars: one falls where the mouse passes, a handful bursts where you press. No stars, no canvas
  let sky = null, stars = [], last = 0
  function emit(x, y, n, blast) {
    if (still()) return
    for (let i = 0; i < n; i++) {
      const a = Math.random() * TAU, v = blast ? 60 + Math.random() * 185 : 15 + Math.random() * 21
      stars.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (blast ? 80 : 25), r: Math.random() * (blast ? 8 : 4) + 3, age: 0, len: blast ? .65 + Math.random() * .42 : .52, g: blast ? 280 : 12, c: PAPER[Math.floor(Math.random() * 4)] })
    }
    if (sky) return
    sky = floating('canvas', 'inset:0;z-index:6'); sky.width = innerWidth; sky.height = innerHeight; last = performance.now(); requestAnimationFrame(fall)
  }
  function fall(now) {
    if (!sky) return
    const g = sky.getContext('2d'), dt = Math.max(0, Math.min(.055, (now - last) / 1000)); last = now; g.clearRect(0, 0, sky.width, sky.height)
    stars = stars.filter(p => (p.age += dt) < p.len)
    if (!stars.length) { sky.remove(); sky = null; return }
    for (const p of stars) {
      p.x += dt * p.vx; p.y += dt * p.vy; p.vy += dt * p.g
      const f = 1 - p.age / p.len, r = p.r * Math.sqrt(f)
      g.save(); g.translate(p.x, p.y); g.rotate(p.age * 3); g.globalAlpha = f; g.fillStyle = p.c; g.beginPath()
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, k = i % 2 ? r * .3 : r; g.lineTo(k * Math.cos(a), k * Math.sin(a)) }
      g.closePath(); g.fill(); g.restore()
    }
    requestAnimationFrame(fall)
  }

  // The clap: the picture with the board shut for a moment, a small jump, a few words
  function clap(e, words) {
    if (still()) return
    const { x, y, h: tall } = figure(e)
    e.style.setProperty('--al-say', JSON.stringify(words))
    e.animate([{ opacity: 0, transform: 'translateY(8px) scale(.9)' }, { opacity: 1, transform: 'rotate(5deg)', offset: .12 }, { opacity: 1, transform: 'rotate(5deg)', offset: .88 }, { opacity: 0, transform: 'translateY(4px)' }], { duration: 1700, pseudoElement: '::after' })
    e.animate([{ translate: '0 0' }, { translate: '0 -13px', offset: .23 }, { translate: '0 3px', offset: .64 }, { translate: '0 0' }], { duration: 510, easing: 'ease-out', composite: 'add' })
    e.animate([{ opacity: 1 }, { opacity: 1 }], { delay: 110, duration: 260, pseudoElement: '::before' })
    setTimeout(() => emit(x + tall * .175, y + tall * .75, 24, true), 130)
  }

  // Sending the first message: the box slides down and she flies to the first answer
  function fly({ man, card }) {
    const box = $('[data-composer-card]'), top = box?.getBoundingClientRect().top
    if (still() || !box) return
    box.animate([{ translate: `0 ${card - top}px` }, { translate: '0 0' }], { duration: 590, easing: EASE })
    const w = man.h, ghost = floating('div', `z-index:7;left:${man.x - w / 2}px;top:${man.y}px;width:${w}px;height:${w}px;background:var(--al-art) 50% 100%/contain no-repeat;transform-origin:0 0`), since = performance.now()
    document.body.setAttribute('data-al-fly', '')
    const land = () => { ghost.remove(); document.body.removeAttribute('data-al-fly') }
    const seek = () => {
      const to = $(TURN)?.getBoundingClientRect()
      if (to) ghost.animate([{ transform: 'none' }, { transform: `translate(${to.left - 2 - (man.x - w / 2)}px,${to.top + 12 - man.y}px) scale(${48 / w})` }], { duration: 620, easing: EASE, fill: 'forwards' }).finished.then(land, land)
      else if (performance.now() - since < 1500) requestAnimationFrame(seek)
      else ghost.animate([{ opacity: 1 }, { opacity: 0 }], 200).finished.then(land, land)
    }
    seek()
  }

  // The change of costume: the old one off, then the drawings backwards for putting the new one on; the page changes colour in the middle
  const DRESS = {
    autolecture: { accent: '#3a4a72', disc: ['#fbf0d2', '#ecd193'] },
    claude: { accent: '#df7541', disc: ['#ffebd9', '#f4c7a1'] },
    deepseek: { accent: '#5b83ba', disc: ['#eaf1fa', '#b1c9e3'] },
    chatgpt: { accent: '#8d87a3', disc: ['#f5f3f9', '#cdc8dc'] },
  }
  const pictures = new Map()
  const picture = name => { if (!pictures.has(name)) { const im = new Image(); im.src = src(name); pictures.set(name, im.decode().then(() => im)) } return pictures.get(name) }
  const clamp = x => Math.max(0, Math.min(x, 1))
  function star(g, x, y, r, turn, color) {
    if (r < .2) return
    g.save(); g.translate(x, y); g.rotate(turn); g.beginPath(); g.moveTo(0, -r)
    for (let k = 0; k < 4; k++) { g.quadraticCurveTo(r * .1, -r * .09, r, 0); g.rotate(Math.PI / 2) }
    g.closePath(); g.fillStyle = color; g.fill(); g.restore()
  }
  function draw(canvas, from, to, art, t, round) {
    const g = canvas.getContext('2d'), p = Math.min(t, 1 - t) * 2, { accent } = DRESS[t < .5 ? from : to], gold = '#efa92d'
    const i = [.092, .189, .318, .418, .531, .618, .777, .873].filter(x => x <= p).length
    g.setTransform(canvas.width / 500, 0, 0, canvas.height / 500, 0, 0); g.clearRect(0, 0, 500, 500)
    if (round) {
      const s = clamp((t - .415) / .17), fade = s * s * (3 - 2 * s)
      g.fillStyle = '#fffbf4'; g.fillRect(0, 0, 500, 500); g.save()
      for (const [k, a] of [[from, 1 - fade], [to, fade]]) {
        const [fill, edge] = DRESS[k].disc
        g.globalAlpha = a; g.fillStyle = fill; g.beginPath(); g.arc(250, 259, 195, 0, TAU); g.fill(); g.strokeStyle = edge; g.setLineDash([2, 4]); g.lineWidth = 1; g.beginPath(); g.arc(250, 259, 202, 0, TAU); g.stroke()
      }
      g.restore()
    }
    g.save(); g.translate(250, 250 + 2.6 * Math.sin(p * 7 * Math.PI) * Math.sin(p * Math.PI))
    const scale = 1 + .037 * Math.pow(Math.sin(t * Math.PI), 4) - .018 * Math.exp(-((p - .16) ** 2) / .0015); g.scale(scale, scale); g.imageSmoothingQuality = 'high'
    // the two have different hair: fade on the last drawing, where her eyes are shut
    const mix = clamp((t - .46) / .08)
    for (const [k, a] of [[from, 2 - 2 * mix], [to, 2 * mix]]) if (a > 0) { g.globalAlpha = Math.min(a, 1); g.drawImage(art[k], i % 3 * 418, Math.floor(i / 3) * 418, 418, 418, -209, -204, 418, 418) }
    g.restore()
    for (const [x, y, r, ph] of [[68, 155, 13, 0], [49, 176, 5, 1], [411, 105, 10, 2], [453, 275, 12, 3], [436, 290, 4, 4], [81, 332, 8, 5]]) { const s = TAU * t + ph; star(g, x, y + 3 * Math.sin(s), r * (.78 + .22 * Math.cos(s * 2)), .15 * Math.sin(s), ph % 2 ? accent : gold) }
    // the few lines of a clap
    for (const [at, x, y, dir] of [[.098, 316, 339, -.45], [.906, 311, 336, -.45], [.31, 108, 97, 3.8], [.62, 390, 380, .2]]) {
      const u = clamp((t - at) / .088); if (!u || u === 1) continue
      g.save(); g.translate(x, y); g.globalAlpha = 1 - u * u; g.lineWidth = 3; g.lineCap = 'round'; g.strokeStyle = accent
      for (let j = -1; j <= 1; j++) { g.save(); g.rotate(dir + j * .56); g.beginPath(); g.moveTo(12 + u * 27, 0); g.lineTo(20 + (j ? 14 : 23) * Math.sin(Math.PI * u) + u * 28, 0); g.stroke(); g.restore() }
      g.restore()
    }
    // the change itself: a ring of confetti and a flash
    const u = clamp((t - .41) / .45), w = clamp((t - .437) / .16)
    if (u > 0 && u < 1) for (let j = 0; j < 32; j++) {
      const a = j * 2.39996, v = clamp((u - (j % 6) * .022) * 1.16), r = 54 + (166 + j % 7 * 9) * (1 - (1 - v) ** 3), x = 250 + r * Math.cos(a), y = 259 + r * .84 * Math.sin(a) - 138 * v + 182 * v * v, color = [gold, '#f8ce72', DRESS[to].accent, DRESS[from].accent][j % 4]
      g.save(); g.globalAlpha = Math.sin(v * Math.PI) ** .7
      if (j % 3 === 0) star(g, x, y, (8 + j % 8) * g.globalAlpha, v * 1.8, color)
      else { g.translate(x, y); g.rotate(a + v * 7); g.fillStyle = color; g.fillRect(-2, -4, 4, 8 * Math.cos(a + v * 6)) }
      g.restore()
    }
    if (w > 0 && w < 1) {
      const s = Math.sin(w * Math.PI), glow = g.createRadialGradient(250, 252, 30, 250, 252, 210); glow.addColorStop(0, '#fff8cf'); glow.addColorStop(1, '#ffedab00')
      g.save(); g.globalAlpha = .48 * s * s; g.fillStyle = glow; g.fillRect(0, 0, 500, 500)
      g.globalAlpha = s * .95; g.beginPath(); g.arc(250, 251, 55 + 185 * w, 0, TAU); g.strokeStyle = '#fffbee'; g.lineWidth = 4 * (1 - w) + 1; g.stroke(); star(g, 250, 331, 27 * s, w * .35, '#fff'); g.restore()
    }
  }
  let round = 0
  // picked: the person has just chosen another model here, so the change is played; opening another conversation only swaps the look
  async function dress(next, picked) {
    const from = look, turn = ++round
    if (next === from) return
    look = next
    try { localStorage.setItem(WORN, next) } catch { /* not kept: the next start begins with the default colours */ }
    const change = () => { if (look === next) wear(isOn()) }
    if (!picked || !isOn() || still()) return change()
    const art = await Promise.all([from, next].map(k => picture(`${k}-cels`))).then(([a, b]) => ({ [from]: a, [next]: b }), () => null)
    const e = hero(), chat = !e && $('[data-content-phase="active"]')
    if (!art || turn !== round || !(e || chat)) return change()
    const man = e && figure(e), side = e ? man.h * 1254 / 1232 * 1.2 : Math.min(innerWidth * .42, innerHeight * .32, 246), mid = chat && chat.getBoundingClientRect()
    const canvas = floating('canvas', e ? `z-index:7;left:${man.x - side / 2}px;top:${man.y + man.h - side * .907}px;width:${side}px;height:${side}px` : `z-index:7;left:${mid.x + mid.width / 2 - side / 2}px;bottom:clamp(118px,24vh,218px);width:${side}px;height:${side}px;box-sizing:border-box;border:4px solid #fff9ed;border-radius:50%;corner-shape:round;box-shadow:0 12px 54px #2a202334`)
    canvas.width = canvas.height = 840
    const start = performance.now(); let changed = false
    const frame = now => {
      const t = turn === round ? clamp((now - start) / (e ? 2230 : 1700)) : 1, alpha = Math.min(1, t * 13, (1 - t) * 13)
      if (t >= .5 && !changed) { changed = true; change() }
      if (t < 1) draw(canvas, from, next, art, t, !e)
      canvas.style.opacity = alpha; e ? e.style.setProperty('--al-idle', 1 - alpha) : canvas.style.translate = `0 ${(1 - alpha) * 15}px`
      if (t < 1) return requestAnimationFrame(frame)
      canvas.remove(); e?.style.removeProperty('--al-idle')
    }
    frame(start)
  }

  // An invisible place in the message box: follows this conversation's model and writes who gave each answer
  function Follow({ directory, useChat }) {
    const { current, pending } = useSyncExternalStore(f => directory.subscribe(f), () => directory.getSnapshot()), picked = useRef(false)
    useEffect(() => { if (pending) picked.current = true }, [pending])
    useEffect(() => { if (current) dress(lookOf(current), picked.current); picked.current = false }, [current?.provider, current?.model])
    return h('style', null, useChat(chat => who(chat, current)))
  }

  // The mouse on the start page, and the moment of sending
  function play(t) {
    const BUSY = 'button,a,input,textarea,[contenteditable],[role="dialog"],[role="menu"],[data-composer-card]'
    let stamp = 0, left = null
    const open = e => e.pointerType !== 'touch' && !still() && e.target.closest?.('[data-content-phase="hero"]') && hero()
    const move = e => {
      if (e.timeStamp - stamp < 38) return
      const at = open(e); if (!at) return
      stamp = e.timeStamp; const { x, y, h: tall } = figure(at)
      at.style.setProperty('--al-dx', clamp((e.clientX - x) / innerWidth + .5) * 2 - 1); at.style.setProperty('--al-dy', clamp((e.clientY - y - tall / 2) / innerHeight + .5) * 2 - 1)
      if (!e.target.closest(BUSY)) emit(e.clientX, e.clientY, 1)
    }
    const press = e => {
      const at = e.button === 0 && !e.target.closest?.(BUSY) && open(e); if (!at) return
      const { x, y, h: tall } = figure(at)
      Math.abs(e.clientX - x) < tall * .46 && e.clientY > y && e.clientY < y + tall ? clap(at, t('action')) : emit(e.clientX, e.clientY, 10, true)
    }
    const watch = new MutationObserver(all => { for (const { target, attributeName: name } of all) {
      const at = name === 'data-phase' && target.dataset.phase === 'sending' && hero()
      if (at) { left = { man: figure(at), card: $('[data-composer-card]').getBoundingClientRect().top, at: performance.now() }; clap(at, t('sent')) }
      if (name === 'data-content-phase' && target.dataset.contentPhase === 'active' && left) { if (performance.now() - left.at < 8000) fly(left); left = null }
    } })
    watch.observe(document.body, { subtree: true, attributeFilter: ['data-phase', 'data-content-phase'] })
    document.addEventListener('pointermove', move, { passive: true }); document.addEventListener('pointerdown', press)
    return () => { watch.disconnect(); document.removeEventListener('pointermove', move); document.removeEventListener('pointerdown', press); round++; stars = [] }
  }

  function Row({ t }) {
    const [on, setOn] = useState(isOn)
    const pick = next => { try { localStorage.setItem(KEPT, next ? 'sketch' : 'classic') } catch { /* not kept: holds for this visit only */ } wear(next); setOn(next) }
    const cube = (value, label, picture) => h('button', {
      type: 'button', 'aria-pressed': on === value, onClick: () => pick(value),
      style: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '10px 12px', borderRadius: 'var(--dsw-radius-xl)', font: 'inherit', fontSize: 14, lineHeight: '22px', cursor: 'pointer', color: 'var(--dsw-alias-label-primary)',
        border: `0.5px solid ${on === value ? 'var(--dsw-alias-appearance-selected-border)' : 'transparent'}`, background: `var(${on === value ? '--dsw-alias-appearance-selected-fill' : '--dsw-alias-bg-module-platform'})` },
    }, picture, label)
    return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 8, padding: '16px 0', borderBottom: '0.5px solid var(--dsw-alias-border-l2)' } },
      h('div', { style: { fontSize: 14, lineHeight: '22px', color: 'var(--dsw-alias-label-primary)' } }, t('title')),
      h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8 } },
        cube(true, t('sketch'), h('span', { 'aria-hidden': true, style: { width: 26, height: 26, background: `${art('icons')} 0 50% / 800% 100% no-repeat` } })), cube(false, t('classic'))))
  }

  function apply(ctx) {
    ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'al-theme: dictionaries')
    ctx.effect(() => {
      const sheet = document.createElement('style'); sheet.textContent = CSS; document.head.appendChild(sheet); wear(isOn())
      return () => { sheet.remove(); wear(false) }
    }, 'al-theme: styles')
    ctx.effect(() => play(ctx.locale.bind(NS)), 'al-theme: motion')
    ctx.inject(['modelDirectories'], scope => scope.slots.inject('conversation.input.left', () => scope.slots.register({ name: 'conversation.input.left', id: NS, inject: id => ({ directory: scope.modelDirectories.directoryFor(id).store }) }, Follow)))
    ctx.slots.inject('settings.general.item', () => ctx.slots.register({ name: 'settings.general.item', id: NS, order: 10.5, locale: NS }, Row))
  }
  return { inject: ['slots', 'locale'], apply, CSS, zh, en, lookOf, dress, who }  // the last five are for the tests
} })
