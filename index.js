// The host half: GET /api/autolecture-theme?art=<name> hands the page the pictures in art/. The styles and the switch are in client.js.
import { readFileSync } from 'node:fs'

export const name = 'autolecture-theme'
export const ROUTE = '/api/autolecture-theme'
const ART = new Map([...['autolecture', 'claude', 'deepseek', 'chatgpt'].flatMap(n => [n, `${n}-shut`, `${n}-cels`]), 'icons', 'peony'].map(n => [n, readFileSync(new URL(`./art/${n}.webp`, import.meta.url))]))

export function handle(request) {
  const art = ART.get(new URL(request.url).searchParams.get('art'))
  return art ? new Response(art, { headers: { 'content-type': 'image/webp', 'cache-control': 'private, max-age=86400' } }) : new Response(null, { status: 404 })
}

export function apply(ctx) {
  ctx.inject(['connection'], host => { host.connection.fetch.register({ path: ROUTE, methods: ['GET'], fetch: handle }) })
}
