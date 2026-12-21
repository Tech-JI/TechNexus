import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import worker from './preview-worker.js'

const origin = 'https://techji.gcers.org'
const env = { ASSETS: { fetch: () => new Response(null, {status:404}) } }
const get = (path, options) => worker.fetch(new Request(origin + path, options), env)
const {workshops, announcements} = await (await get('/api/catalog')).json()
assert.ok(workshops.length && announcements.length)
for (const item of [...workshops,...announcements]) {
  const html = readFileSync('.vitepress/dist'+item.href+'.html','utf8')
  assert.ok(html.includes(item.name ? 'resource-main' : 'wechat-article'))
  assert.ok(!html.includes('href="/admin"'))
}
const admin = readFileSync('.vitepress/dist/admin.html','utf8')
assert.equal(admin.match(/disabled class="main"/g)?.length,2)
const post = {method:'POST', headers:{origin,'Content-Type':'application/json'}, body:JSON.stringify({source:'https://example.org/'})}
assert.equal((await get('/api/wechat',post)).status,400)
for (const path of ['/api/publish','/api/workshop','/api/status']) assert.equal((await get(path,post)).status,404)
