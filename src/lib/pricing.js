import {restaurants,coupons} from '../data/demo';
export const TAX=0.05;
export function bill(lines,code=null,surge={}){
 const r=restaurants.find(x=>x.id===lines[0].meal.rid), item=lines.reduce((s,l)=>s+l.meal.price*l.qty,0);
 const rDisc=Math.round(item*r.off/100), delivery=r.delivery+(surge[r.id]||0), tax=Math.round((item-rDisc)*TAX);
 const eligible=r.coupons.filter(c=>item>=coupons[c].min), value=c=>coupons[c].off({...r,delivery});
 const used=code==='NONE'?null:eligible.includes(code)?code:[...eligible].sort((a,b)=>value(b)-value(a))[0]||null;
 const cDisc=used?value(used):0;
 return {r,item,rDisc,delivery,platform:r.platform,tax,eligible,coupon:used,cDisc,total:item-rDisc+delivery+r.platform+tax-cDisc};
}
export const WEIGHTS={saving:25,rating:30,portion:30,speed:15};
export function rank(meals,{budget,diet='Both',type='All',priority='Best Value'},surge={},w=WEIGHTS){
 const sum=Object.values(w).reduce((a,b)=>a+b,0)||1;
 return meals.filter(m=>m.category!=='Sides'&&(diet==='Both'||m.veg===(diet==='Veg'))&&(type==='All'||m.category===type))
 .map(meal=>{const b=bill([{meal,qty:1}],null,surge);
  const parts={saving:Math.max(0,1-b.total/budget),rating:Math.max(0,(b.r.rating-3.5)/1.5),portion:meal.portion/3,speed:Math.max(0,1-b.r.eta/60)};
  const points=Object.fromEntries(Object.keys(w).map(k=>[k,Math.round(parts[k]*w[k]*100/sum)]));
  return {meal,b,points,score:Object.values(points).reduce((a,c)=>a+c,0)}})
 .filter(x=>x.b.total<=budget)
 .sort((a,c)=>priority==='Lowest Price'?a.b.total-c.b.total:priority==='Highest Rated'?c.b.r.rating-a.b.r.rating:c.score-a.score);
}
// Rule-based parser. An LLM could replace this and return the same shape.
export function parseRequest(text,locked){
 const t=text.toLowerCase(), n=t.match(/(?:₹|rs\.?|under|have|budget)\s*(\d{2,4})/), asked=n?+n[1]:locked;
 const diet=/non[\s-]?veg|chicken|egg/.test(t)?'Non-Veg':/veg|paneer/.test(t)?'Veg':'Both';
 const type=['Biryani','Pizza','Burgers','Snacks','South Indian'].find(c=>t.includes(c.toLowerCase().replace(/s$/,'')))||'All';
 const w={...WEIGHTS}; if(/filling|hungry|heavy/.test(t))w.portion=60; if(/quick|fast|soon/.test(t))w.speed=60; if(/cheap|save/.test(t))w.saving=60;
 return {prefs:{budget:Math.min(asked,locked),diet,type},weights:w,capped:asked>locked};
}
