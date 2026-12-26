const formPath = '/api/valuation'
function result(status,code) {
  return Response.json({ok: status === 200,code}, {status,headers:{'Cache-Control':'no-store'}})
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
    if (url.pathname !== formPath) return env.ASSETS.fetch(request)
    if (url.hostname !== 'valuation-demo-ai-real-estate-site.jayceyap.workers.dev') return result(403)
    if (request.method !== 'POST') return result(405)
    if (request.headers.get('Origin') !== url.origin || url.hostname !== env.FORM_HOST) return result(403)
    if (request.headers.get('Content-Type')?.split(';')[0] !== 'application/json') return result(415)
    if (!env.TURNSTILE_SECRET) return result(503,'C1')
    const key=(env.WEBSITE_LEAD_KEY || '').trim()
    const origin=(env.CRM_ORIGIN || '').trim().replace(/\/$/,'')
    if (!/^[a-f0-9]{64}$/.test(key)) return result(503,'C2')
    if (!/^https:\/\/[a-zA-Z0-9-]+\.up\.railway\.app$/.test(origin)) return result(503,'C3')
    const form = await readSmall(request).catch(()=>null)
    if (!form || form.consent !== true || typeof form.token !== 'string' || !form.token || form.token.length>2048) return result(400)
    if (!['en','zh'].includes(form.lang) || !['Within 3 months','3-6 months','Just checking market value'].includes(form.timeline) ||
        Object.keys(form).some(k=>!['lang','consent','token','timeline'].includes(k))) return result(422)
    let stage="V1"
    try {
      const check = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{
        method:'POST', body:new URLSearchParams({secret:env.TURNSTILE_SECRET.trim(),response:form.token}),
        signal:AbortSignal.timeout(6000)
      })
      const proof = await check.json()
      if (!check.ok || !proof.success || proof.hostname!==url.hostname || proof.action!=='valuation') return result(403,'V2')
      stage='R1'
      const crm = new URL('/api/website/valuation',origin)
      if (crm.protocol !== 'https:' || crm.origin!==origin) return result(503,'C3')
      const {timeline,lang,consent}=form
      const id=crypto.randomUUID(), name='Demo Owner', phone='+12025550123'
      const city='Petaling Jaya', project='SS2 Demo Terrace', type='Terrace / Link House', size='1,700 sq ft · 4 rooms'
      // Do not follow redirects with the private key. This Worker predates fetch_redirect_error.
      const response=await fetch(crm,{
        method:'POST', redirect:'manual', signal:AbortSignal.timeout(9000),
        headers:{'Authorization':'Bearer '+key,'Content-Type':'application/json'},
        body:JSON.stringify({id,name,phone,city,project,type,size,timeline,lang,consent})
      })
      if (response.status>=300 && response.status<400) return result(503,'R6')
      if (response.status===422) return result(422,'R2')
      if (response.status===401) return result(503,'R3')
      if (!response.ok) return result(503,'R4')
      stage='R5'
      return (await response.json()).ok===true ? result(200) : result(503,stage)
    } catch { return result(503,stage) }
  }
}
