const formPath = '/api/valuation'
function result(status) {
  return Response.json({ok: status === 200}, {status,headers:{'Cache-Control':'no-store'}})
}
async function readSmall(request) {
  const stream = request.body?.getReader()
  if (!stream) return null
  let size = 0, text = ''
  const decoder = new TextDecoder()
  while (true) {
    const {done,value} = await stream.read()
    if (done) break
    size += value.length
    if (size > 8192) { await stream.cancel(); return null }
    text += decoder.decode(value, {stream:true})
  }
  return JSON.parse(text+decoder.decode())
}
export default {
  async fetch(request,env) {
    const url = new URL(request.url)
    const checkOnly = url.pathname === formPath + '/check' && url.hostname === 'valuation-demo-ai-real-estate-site.jayceyap.workers.dev'
    if (!checkOnly && url.pathname !== formPath) return env.ASSETS.fetch(request)
    if (request.method !== 'POST') return result(405)
    if (request.headers.get('Origin') !== url.origin || url.hostname !== env.FORM_HOST) return result(403)
    if (request.headers.get('Content-Type')?.split(';')[0] !== 'application/json') return result(415)
    if (!env.TURNSTILE_SECRET) return result(503)
    if (!checkOnly && (!env.WEBSITE_LEAD_KEY || env.WEBSITE_LEAD_KEY.length < 32 || !env.CRM_ORIGIN)) return result(503)
    const form = await readSmall(request).catch(()=>null)
    if (!form || (!checkOnly && form.consent !== true) || typeof form.token !== 'string' || !form.token || form.token.length>2048) return result(400)
    try {
      const check = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{
        method:'POST', body:new URLSearchParams({secret:env.TURNSTILE_SECRET,response:form.token}),
        signal:AbortSignal.timeout(6000)
      })
      const proof = await check.json()
      if (!check.ok || !proof.success || proof.hostname!==url.hostname || proof.action!==(checkOnly ? 'workshop_check' : 'valuation')) return result(403)
      if (checkOnly) return result(200)
      const crm = new URL('/api/website/valuation',env.CRM_ORIGIN)
      if (crm.protocol !== 'https:' || crm.origin!==env.CRM_ORIGIN) return result(503)
      const {id,name,phone,city,project,type,size,timeline,lang,consent}=form
      const response=await fetch(crm,{
        method:'POST', redirect:'error', signal:AbortSignal.timeout(9000),
        headers:{'Authorization':'Bearer '+env.WEBSITE_LEAD_KEY,'Content-Type':'application/json'},
        body:JSON.stringify({id,name,phone,city,project,type,size,timeline,lang,consent})
      })
      if (response.status===422) return result(422)
      return result(response.ok && (await response.json()).ok===true ? 200 : 503)
    } catch { return result(503) }
  }
}
