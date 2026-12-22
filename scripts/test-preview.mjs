import assert from 'node:assert/strict'
import { DatabaseSync } from 'node:sqlite'
import { existsSync, readFileSync } from 'node:fs'
import worker, { WorkshopViews } from './preview-worker.js'

const origin = 'https://techji.gcers.org'
const env = { ASSETS: { fetch: () => new Response(null, {status:404}) } }
const admin = readFileSync('scripts/admin.html','utf8')
assert.ok(admin.includes('刷新统计'))
const db = new DatabaseSync(':memory:')
const ctx = {storage:{sql:{exec:(sql,...args)=>db.prepare(sql).all(...args)}}}
env.VIEWS = {getByName: () => new WorkshopViews(ctx)}
assert.ok(!existsSync('.vitepress/dist/admin.html'))
let cookie = ''
const get = (path, options) => worker.fetch(new Request(origin + path, {
  ...options, headers:{cookie,...options?.headers}
}), env, admin)
assert.equal((await get('/admin')).status,503)
Object.assign(env, {ADMIN_ORIGIN:origin,GITHUB_CLIENT_ID:'test',GITHUB_SECRET:'test'})
for (const path of ['/api/catalog','/api/views','/api/wechat']) assert.equal((await get(path)).status,403)
for (const path of ['/admin','/admin/','/admin.html']) assert.equal((await get(path)).status,303)
const login = await get('/admin')
const params = new URL(login.headers.get('location')).searchParams
assert.equal(params.get('scope'),'read:org')
assert.equal(params.get('redirect_uri'),origin+'/admin/callback')
const oauth = login.headers.get('set-cookie').split(';')[0]
cookie = oauth
assert.equal((await get('/admin/callback?code=test&state=invalid')).status,403)
const callback = '/admin/callback?code=test&state='+params.get('state')
const originalFetch = globalThis.fetch
let member
globalThis.fetch = async url => {
  if (url === 'https://github.com/login/oauth/access_token') return Response.json({access_token:'test',scope:'read:org'})
  assert.equal(url,'https://api.github.com/user/memberships/orgs/Tech-JI')
  return Response.json(member)
}
for (member of [{},{state:'pending',organization:{login:'Tech-JI'}},{state:'active',organization:{login:'other'}}]) {
  assert.equal((await get(callback)).status,403)
}
member = {state:'active',organization:{login:'Tech-JI'}}
async function signIn() {
  cookie = oauth
  const result = await get(callback)
  assert.equal(result.status,303)
  cookie = result.headers.getSetCookie().find(c=>c.startsWith('__Host-session=')).split(';')[0]
  assert.equal(await (await get('/admin')).text(),admin)
}
await signIn()
db.exec('UPDATE sessions SET expires=0')
assert.equal((await get('/api/catalog')).status,403)
await signIn()
globalThis.fetch = originalFetch
const {workshops, announcements} = await (await get('/api/catalog')).json()
assert.ok(workshops.length && announcements.length)
for (const item of [...workshops,...announcements]) {
  const html = readFileSync('.vitepress/dist'+item.href+'.html','utf8')
  assert.ok(html.includes(item.name ? 'resource-main' : 'wechat-article'))
  assert.ok(!html.includes('href="/admin"'))
}
const ranking = async () => (await get('/api/views')).json()
assert.equal((await ranking()).length,workshops.length)
const hit = '/api/views?path='+encodeURIComponent(workshops[1].href)
assert.equal((await get(hit,{method:'POST'})).status,403)
const visit = {method:'POST',headers:{origin}}
assert.equal((await get('/api/views?path=/admin',visit)).status,400)
for (let i=0;i<2;i++) assert.equal((await get(hit,visit)).status,204)
assert.equal((await ranking())[0].href,workshops[1].href)
assert.equal((await ranking())[0].views,2)

assert.equal(admin.match(/disabled class="main"/g)?.length,2)
const post = {method:'POST', headers:{origin,'Content-Type':'application/json'}, body:JSON.stringify({source:'https://example.org/'})}
assert.equal((await get('/api/wechat',post)).status,400)
for (const path of ['/api/publish','/api/workshop','/api/status']) assert.equal((await get(path,post)).status,404)

assert.equal((await get('/admin/logout',{method:'POST'})).status,403)
assert.equal((await get('/admin/logout',visit)).status,303)
assert.equal((await get('/api/catalog')).status,403)
assert.equal((await get(hit,visit)).status,204)
db.close()
