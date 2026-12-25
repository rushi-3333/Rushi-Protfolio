import { resume } from './content'

let local = './Rushendra-Resume.pdf'
fetch(local).then(r=>{if(r.ok)return r.blob()}).then(pdf=>{if(pdf?.type==='application/pdf') local=URL.createObjectURL(pdf)}).catch(()=>{})
let pending
let fresh
function refresh(){
  if(!pending){
    pending = fetch(resume, {cache:'no-store', credentials:'omit', signal:AbortSignal.timeout(10000)})
      .then(async response=>{
        if(!response.ok) throw Error('Export unavailable')
        const pdf=await response.blob()
        if(await pdf.slice(0,5).text()!=='%PDF-') throw Error('Invalid export')
        if(fresh) URL.revokeObjectURL(fresh)
        fresh=URL.createObjectURL(new Blob([pdf],{type:'application/pdf'}))
        return fresh
      }).catch(()=>fresh || local).finally(()=>{pending=null})
  }
  return pending
}
refresh()
document.addEventListener('visibilitychange',()=>{if(!document.hidden) refresh()})
export async function download(e){
  e.preventDefault()
  const file=document.createElement('a')
  file.download='Rushendra-Resume.pdf'
  file.href=await Promise.race([refresh(),new Promise(resolve=>setTimeout(()=>resolve(fresh||local),1800))])
  document.body.append(file)
  file.click()
  file.remove()
}
