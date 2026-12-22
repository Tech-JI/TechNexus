const cookie = (name, value, age) => '__Host-'+name+'='+value+'; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age='+age
function read(request, name) {
  return (request.headers.get('Cookie') || '').split(/; */).find(v=>v.startsWith('__Host-'+name+'='))?.split('=')[1]
}
async function digest(text) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return btoa(String.fromCharCode(...new Uint8Array(bytes))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
}
function redirect(location, ...cookies) {
  const headers = new Headers({location, 'Cache-Control':'no-store', 'Referrer-Policy':'no-referrer'})
  for (const c of cookies) headers.append('Set-Cookie', c)
  return new Response(null,{status:303, headers})
}
export async function authorize(request, env, url, html) {
  const {origin, pathname} = url
  const api = pathname.startsWith('/api/')
  const denied = () => new Response('仅限 Tech-JI 有效成员。请返回 /admin 重新登录。', {
    status:403, headers:{'Cache-Control':'no-store'}
  })
  if (origin !== env.ADMIN_ORIGIN || url.protocol !== 'https:' || !env.GITHUB_CLIENT_ID || !env.GITHUB_SECRET) {
    return new Response('后台尚未配置 GitHub 登录。', {status:503, headers:{'Cache-Control':'no-store'}})
  }
  const sessions = env.VIEWS.getByName('admin:' + url.hostname)
  async function session(method, token) {
    return sessions.fetch(new Request(origin + '/session', {
      method, headers:{'X-Session-Hash':await digest(token)}
    }))
  }
  const token = read(request,'session')
  if (pathname === '/admin/logout') {
    if (request.method !== 'POST' || request.headers.get('Origin') !== origin) return denied()
    if (token) await session('DELETE', token)
    return redirect('/', cookie('session','',0))
  }
  if (!api && request.method !== 'GET') return new Response(null,{status:405})
  const client_id = env.GITHUB_CLIENT_ID
  const redirect_uri = origin + '/admin/callback'
  if (pathname === '/admin/callback') {
    const [state,code_verifier] = (read(request,'oauth') || '').split('.')
    const code = url.searchParams.get('code')
    if (!code || !state || !code_verifier || state !== url.searchParams.get('state')) return denied()
    try {
      const response = await fetch('https://github.com/login/oauth/access_token', {
        method:'POST', headers:{Accept:'application/json'},
        body:new URLSearchParams({client_id,redirect_uri,code,code_verifier,client_secret:env.GITHUB_SECRET})
      })
      if (!response.ok) return denied()
      const grant = await response.json()
      if (!grant.access_token || grant.scope !== 'read:org') return denied()
      const result = await fetch('https://api.github.com/user/memberships/orgs/Tech-JI', {
        headers:{Authorization:'Bearer '+grant.access_token,'User-Agent':'TechNexus-Admin'}
      })
      if (!result.ok) return denied()
      const member = await result.json()
      if (member.state !== 'active' || member.organization?.login?.toLowerCase() !== 'tech-ji') return denied()
    } catch {
      return new Response('GitHub 暂时不可用，请稍后重试。',{status:503})
    }
    const value = crypto.randomUUID()
    if (!(await session('PUT',value)).ok) return denied()
    return redirect('/admin',cookie('oauth','',0),cookie('session',value,1800))
  }
  if (token && (await session('GET',token)).ok) {
    if (api) return
    return new Response(html,{headers:{
      'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store',
      'Content-Security-Policy':"frame-ancestors 'none'"
    }})
  }
  if (api) return denied()
  const state = crypto.randomUUID(), verifier = crypto.randomUUID()+crypto.randomUUID()
  const params = new URLSearchParams({client_id,redirect_uri,state,scope:'read:org',
    code_challenge:await digest(verifier),code_challenge_method:'S256'})
  return redirect('https://github.com/login/oauth/authorize?'+params,cookie('oauth',state+'.'+verifier,600))
}
