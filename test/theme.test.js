// The pictures can be fetched, the switch is remembered, the look follows the model, and nothing applies while the theme is off.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'
import { handle } from '../index.js'

const SOURCE = readFileSync(new URL('../client.js', import.meta.url), 'utf8')

function page(kept, worn) {
  const attrs = new Map(), store = new Map([...(kept ? [['autolecture-theme', kept]] : []), ...(worn ? [['autolecture-theme-look', worn]] : [])]), sheets = [], rows = [], hears = new Set()
  const document = { body: { setAttribute: (n, v) => attrs.set(n, v), removeAttribute: n => attrs.delete(n) }, addEventListener: n => hears.add(n), removeEventListener: n => hears.delete(n), head: { appendChild: s => sheets.push(s) }, createElement: () => ({ remove() { sheets.splice(sheets.indexOf(this), 1) } }) }
  const localStorage = { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) }
  const react = { createElement: (type, props, ...kids) => ({ type, props, kids: kids.flat() }), useState: f => [f(), () => {}] }
  let half
  runInNewContext(SOURCE, { window: { __ModuleLoader__: { load: m => { half = m.factory(() => react) } } }, document, localStorage, encodeURIComponent, matchMedia: () => ({ matches: true }), MutationObserver: class { observe() { hears.add('dom') } disconnect() { hears.delete('dom') } } })
  const ends = []
  half.apply({ effect: f => ends.push(f()), locale: { register: () => () => {}, bind: () => k => k }, inject: () => {}, slots: { inject: (_, f) => f(), register: (at, Row) => rows.push({ at, Row }) } })
  return { half, attrs, store, sheets, hears, stop: () => ends.forEach(f => f()), buttons: () => rows[0].Row({ t: k => half.en[k] }).kids[1].kids }
}

test('hands out its own pictures and nothing else', async () => {
  for (const n of [...['autolecture', 'claude', 'deepseek', 'chatgpt'].flatMap(n => [n, `${n}-shut`, `${n}-cels`]), 'icons', 'peony']) {
    const r = handle(new Request(`http://dsh/api/autolecture-theme?art=${n}`)), b = Buffer.from(await r.arrayBuffer())
    assert.equal(r.headers.get('content-type'), 'image/webp')
    assert.equal(b.toString('latin1', 8, 12), 'WEBP')
  }
  for (const n of ['', '__proto__', '../index.js']) assert.equal(handle(new Request(`http://dsh/api/autolecture-theme?art=${encodeURIComponent(n)}`)).status, 404)
})

test('on by default, remembers "classic", leaves nothing behind when the plugin stops', () => {
  const p = page()
  assert.ok(p.attrs.has('data-al-theme'))
  p.buttons()[1].props.onClick()
  assert.ok(!p.attrs.has('data-al-theme'))
  assert.equal(p.store.get('autolecture-theme'), 'classic')
  const again = page('classic')
  assert.ok(!again.attrs.has('data-al-theme'))
  again.buttons()[0].props.onClick()
  assert.ok(again.attrs.has('data-al-theme'))
  again.stop()
  assert.ok(!again.attrs.has('data-al-theme'))
  assert.equal(again.sheets.length, 0)
  assert.equal(again.hears.size, 0)
})

test('the look follows the model and is remembered', async () => {
  const p = page()
  for (const [model, to] of [['claude-opus-5-6', 'claude'], ['opus', 'claude'], ['anthropic/claude-sonnet-5.6', 'claude'], ['deepseek-flash', 'deepseek'], ['deepseek/deepseek-v4-pro', 'deepseek'], ['gpt-6.2-sol', 'chatgpt'], ['chat-latest', 'chatgpt'], ['openai/o3', 'chatgpt'], ['google/gemini-3-pro', 'autolecture']]) {
    assert.equal(p.half.lookOf({ model }), to, model)
    await p.half.dress(to, true)
    assert.equal(p.attrs.get('data-al-theme'), to)
  }
  assert.equal(page('', 'claude').attrs.get('data-al-theme'), 'claude')
  assert.equal(page('', '../x').attrs.get('data-al-theme'), 'autolecture')
  const plain = page('classic')
  await plain.half.dress('claude', true)
  assert.ok(!plain.attrs.has('data-al-theme'))
})

test('a finished answer keeps the model it was written with', () => {
  const { half } = page(), tail = routes => ({ kind: 'turn-tail', data: { tokenUsage: routes && { routes } } })
  const nodes = new Map(Object.entries({ a: { kind: 'user' }, b: tail([{ model: 'claude-opus-5-6' }]), c: tail(), d: tail([{ model: 'google/gemini-3-pro' }]) }))
  const turns = { 1: ['a', 'b'], 2: ['c'], 3: ['d'] }, chat = { nodes, timeline: { turnOrder: [1, 2, 3] }, locations: { getTurn: n => turns[n] } }
  const said = now => half.who(chat, now).split('\n').map(l => [l.match(/turn="(\d)"/)?.[1] ?? '', l.match(/art=([a-z]+)/)[1], l.match(/--al-who:"(.+)"/)[1]].join(' '))
  assert.deepEqual(said({ model: 'deepseek-flash' }), [' deepseek DeepSeek', '1 claude Claude', '3 autolecture gemini-3-pro'])
  assert.equal(said(null).length, 2)
})

test('both languages, and every rule applies only while the theme is on', () => {
  const { half } = page()
  assert.deepEqual(Object.keys(half.zh), Object.keys(half.en))
  assert.match(half.CSS, /& :is\(img,svg\)\{display:none\}/, "DSH draws its own mark as an svg: it would sit on her face")
  for (const line of half.CSS.split('\n').filter(l => /^\S/.test(l) && l !== '}')) assert.match(line, /^(body\[data-al-theme[\]=]|@keyframes al-theme-)/)
})
