// Ores Tech | Agent Services
import {parseHTML} from 'linkedom'
import {page} from '../reader/live.mjs'
export async function entity(input){
  const {html,source}=await page(input)
  if(!html?.trim()) throw Error('No HTML')
  const d=parseHTML(html).document
  const meta=k=>d.querySelector('meta[property="'+k+'"],meta[name="'+k+'"]')?.getAttribute('content')?.trim()
  const records=[]
  for(const node of d.querySelectorAll('script[type="application/ld+json"]')){
    try{
      const data=JSON.parse(node.textContent)
      records.push(...[data].flat().flatMap(v=>v?.['@graph']||[v]))
    }catch{continue}
  }
  const org=records.find(v=>[v?.['@type']].flat().some(t=>['Organization','Corporation','LocalBusiness','EducationalOrganization','GovernmentOrganization','MedicalOrganization','NGO','ResearchOrganization'].includes(t)))
  const str=v=>typeof v==='string'&&v.trim()?v.trim():null
  const name=str(org?.name)
  return {name:name||meta('og:site_name')||null,nameSource:name?'JSON-LD':meta('og:site_name')?'og:site_name':null,
    description:str(org?.description)||meta('description')||null,
    city:str(org?.address?.addressLocality),country:str(org?.address?.addressCountry),
    source:source||null,verified:false}
}
