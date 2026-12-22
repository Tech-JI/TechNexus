import assert from 'node:assert/strict'
import { DatabaseSync } from 'node:sqlite'
import { readFileSync } from 'node:fs'
import worker, { WorkshopViews } from './preview-worker.js'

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
assert.ok(admin.includes('刷新统计'))
const db = new DatabaseSync(':memory:')
const ctx = {storage:{sql:{exec:(sql,...args)=>db.prepare(sql).all(...args)}}}
env.VIEWS = {getByName: () => new WorkshopViews(ctx)}
const ranking = async () => (await get('/api/views')).json()
assert.equal((await ranking()).length,workshops.length)
const hit = '/api/views?path='+encodeURIComponent(workshops[1].href)
assert.equal((await get(hit,{method:'POST'})).status,403)
const visit = {method:'POST',headers:{origin}}
assert.equal((await get('/api/views?path=/admin',visit)).status,400)
for (let i=0;i<2;i++) assert.equal((await get(hit,visit)).status,204)
assert.equal((await ranking())[0].href,workshops[1].href)
assert.equal((await ranking())[0].views,2)
db.close()
assert.equal(admin.match(/disabled class="main"/g)?.length,2)
const post = {method:'POST', headers:{origin,'Content-Type':'application/json'}, body:JSON.stringify({source:'https://example.org/'})}
assert.equal((await get('/api/wechat',post)).status,400)
for (const path of ['/api/publish','/api/workshop','/api/status']) assert.equal((await get(path,post)).status,404)
