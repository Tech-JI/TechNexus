import { workshops } from '../学院活动集合网站/theme/workshops.js'
import { announcements } from '../学院活动集合网站/theme/announcements.js'

import { authorize } from './admin-auth.js'

export class WorkshopViews {
  constructor(ctx) {
    this.sql = ctx.storage.sql
    this.sql.exec('CREATE TABLE IF NOT EXISTS views (path TEXT PRIMARY KEY, n INTEGER NOT NULL)')
  }

  async fetch(request) {
    if (new URL(request.url).pathname === '/session') {
      this.sql.exec('CREATE TABLE IF NOT EXISTS sessions (hash TEXT PRIMARY KEY, expires INTEGER NOT NULL)')
      const hash = request.headers.get('X-Session-Hash')
      const now = Date.now()
      if (request.method === 'PUT') {
        this.sql.exec('DELETE FROM sessions WHERE expires<=?', now)
        this.sql.exec('INSERT INTO sessions VALUES (?,?)', hash, now + 1800000)
      } else if (request.method === 'DELETE') {
        this.sql.exec('DELETE FROM sessions WHERE hash=?', hash)
      } else if (![...this.sql.exec('SELECT 1 FROM sessions WHERE hash=? AND expires>?', hash, now)].length) {
        return new Response(null, {status:401})
      }
      return new Response(null, {status:204})
    }
    if (request.method === 'POST') {
      const path = new URL(request.url).searchParams.get('path')
      if (!workshops.some(w => w.href === path)) return new Response(null, {status:400})
      this.sql.exec('INSERT INTO views VALUES (?,1) ON CONFLICT(path) DO UPDATE SET n=n+1', path)
      return new Response(null, {status:204})
    }
    const counts = new Map([...this.sql.exec('SELECT path,n FROM views')].map(row => [row.path,row.n]))
    const ranking = workshops.map(({name,href}) => ({name,href,views:counts.get(href) ?? 0}))
    return Response.json(ranking.sort((a,b) => b.views-a.views), {headers:{'Cache-Control':'no-store'}})
  }
}

export default {
  async fetch(request, env, html) {
    const url = new URL(request.url)
    if (['/admin','/admin/','/admin.html','/admin/callback','/admin/logout','/api/catalog','/api/wechat'].includes(url.pathname) ||
        (url.pathname === '/api/views' && request.method === 'GET')) {
      const response = await authorize(request, env, url, html)
      if (response) return response
    }
    if (url.pathname === '/api/views') {
      if (request.method !== 'GET' && request.method !== 'POST') return new Response(null, {status:405})
      if (request.method === 'POST' && request.headers.get('Origin') !== url.origin) return new Response(null, {status:403})
      return env.VIEWS.getByName(url.hostname).fetch(request)
    }
    if (url.pathname === '/api/catalog' && request.method === 'GET') {
      return Response.json({workshops, announcements}, {headers:{'Cache-Control':'no-store'}})
    }
    if (url.pathname !== '/api/wechat') return env.ASSETS.fetch(request)
    if (request.method !== 'POST' || request.headers.get('Origin') !== url.origin ||
        request.headers.get('Content-Type') !== 'application/json' ||
        !(Number(request.headers.get('Content-Length')) <= 4096)) {
      return new Response(null, {status: 403})
    }
    const invalid = error => Response.json({error}, {status: 400})
    const data = await request.json().catch(() => null)
    if (typeof data?.source !== 'string' || !/^https:\/\/mp\.weixin\.qq\.com\/s(?:\/[\w-]+)?(?:\?[\w%&=.-]+)?$/.test(data.source)) {
      return invalid('请使用微信公众号文章链接')
    }
    try {
      const r = await fetch(data.source, {redirect:'manual', signal:AbortSignal.timeout(9000)})
      if (!r.ok) return invalid('请打开微信原文并粘贴正文')
      const images = []
      let title = '', author = '', published = ''
      const html = await new HTMLRewriter()
        .on('#js_content img', {element(e) {
          const src = e.getAttribute('data-src') || e.getAttribute('src')
          if (/^https:\/\/mmbiz\.qpic\.cn\//.test(src)) images.push(src)
        }})
        .on('meta[property="og:title"]', {element(e) { title = e.getAttribute('content') }})
        .on('#js_name', {text(t) { author += t.text }})
        .transform(r).text()
      const stamp = html.match(/\bct\s*=\s*["']?(\d{10})\b/)
      if (stamp) published = new Date(Number(stamp[1])*1000+28800000).toISOString().slice(0,10)
      return images.length ? Response.json({images, title, author:author.trim(), published}) :
        invalid('微信未返回正文图片，请打开原文并粘贴正文')
    } catch {
      return invalid('暂时无法读取微信原文，请粘贴正文')
    }
  }
}
