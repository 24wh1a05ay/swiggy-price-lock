import {useState} from 'react'; import {MealCard,Chips} from '../components/ui'; import {rank,bill,parseRequest,WEIGHTS} from '../lib/pricing'; import {TYPES} from './Start';
const Grid=({children})=><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;
export function Discover({menu,prefs,set,surge,onView,onAdd,onCombo}){
 const [f,setF]=useState({price:1000,rating:0,eta:60});
 const list=rank(menu,prefs,surge).filter(x=>x.b.total<=f.price&&x.b.r.rating>=f.rating&&x.b.r.eta<=f.eta);
 const cheapest=rank(menu,{...prefs,budget:9999,priority:'Lowest Price'},surge)[0];
 const combos=list.flatMap(x=>menu.filter(s=>s.category==='Sides'&&s.rid===x.meal.rid).map(s=>({x,s,b:bill([{meal:x.meal,qty:1},{meal:s,qty:1}],null,surge)}))).filter(c=>c.b.total<=prefs.budget);
 const sel=(k,label,opts)=><label className="text-sm">{label} <select className="rounded-lg border p-2" value={f[k]} onChange={e=>setF({...f,[k]:+e.target.value})}>{opts.map(([v,t])=><option key={v} value={v}>{t}</option>)}</select></label>;
 return <div className="space-y-4"><h2 className="text-2xl font-extrabold">{list.length} meals within ₹{prefs.budget}</h2><Chips options={['Veg','Non-Veg','Both']} value={prefs.diet} onChange={diet=>set({diet})}/><Chips options={TYPES} value={prefs.type} onChange={type=>set({type})}/>
 <div className="flex flex-wrap gap-4">{sel('price','Price',[[1000,'Any'],[100,'Up to ₹100'],[150,'Up to ₹150'],[200,'Up to ₹200']])}{sel('rating','Rating',[[0,'Any'],[4,'4.0+'],[4.3,'4.3+']])}{sel('eta','Delivery',[[60,'Any'],[20,'≤ 20 min'],[30,'≤ 30 min']])}</div>
 {!list.length&&<div className="card p-6"><b>No meals match.</b>{cheapest&&cheapest.b.total>prefs.budget?<><p>The cheapest option for these preferences is ₹{cheapest.b.total} with charges, above your ₹{prefs.budget} limit.</p><button className="btn mt-3" onClick={()=>set({budget:cheapest.b.total})}>Raise my budget to ₹{cheapest.b.total}</button></>:<p>Loosen the filters or change your diet or food type.</p>}</div>}
 <Grid>{list.map(x=><MealCard key={x.meal.id} x={x} onView={onView} onAdd={onAdd}/>)}</Grid>
 {combos.length>0&&<><h3 className="text-xl font-extrabold">Combos that still fit</h3><Grid>{combos.map(({x,s,b})=><div key={s.id} className="card p-4"><b>{x.meal.name} + {s.name}</b><p className="text-sm">{b.r.name}, ₹{b.total} final</p><button className="chip mt-2" onClick={()=>onCombo([x.meal,s])}>Add combo</button></div>)}</Grid></>}</div>}
export function Recommend({menu,prefs,surge,onView,onAdd}){
 const [text,setText]=useState(`I have ₹${prefs.budget}. I want something filling, preferably non-vegetarian.`);
 const [w,setW]=useState(WEIGHTS), [req,setReq]=useState(null);
 const list=req?rank(menu,{...req.prefs,budget:Math.min(req.prefs.budget,prefs.budget)},surge,w).slice(0,3):[];
 return <div className="space-y-4"><h2 className="text-2xl font-extrabold">AI Recommendations</h2><p className="text-sm text-gray-500">Local rule-based engine. No AI API is connected.</p>
 <textarea className="w-full rounded-xl border p-3" rows="3" value={text} onChange={e=>setText(e.target.value)}/><button className="btn" onClick={()=>{const p=parseRequest(text,prefs.budget);setReq(p);setW(p.weights)}}>Recommend meals</button>
 <details className="card p-4"><summary className="cursor-pointer font-semibold">Value score weights</summary>{Object.keys(w).map(k=><label key={k} className="flex gap-3 text-sm capitalize"><span className="w-20">{k}</span><input type="range" min="0" max="100" value={w[k]} onChange={e=>setW({...w,[k]:+e.target.value})} className="flex-1 accent-orange-500"/>{w[k]}</label>)}</details>
 {req&&<p className="text-sm">Understood: ₹{req.prefs.budget}, {req.prefs.diet}, {req.prefs.type}.{req.capped&&' You named a higher amount, so your locked budget still applies.'}{!list.length&&' Nothing fits. Try another food type or raise your locked budget.'}</p>}
 <Grid>{list.map((x,i)=><MealCard key={x.meal.id} x={x} onView={onView} onAdd={onAdd} why={`#${i+1}, score ${x.score}: saving ${x.points.saving} + rating ${x.points.rating} + portion ${x.points.portion} + speed ${x.points.speed}. Leaves ₹${prefs.budget-x.b.total}, ${x.meal.serving}, ${x.b.r.eta} min.`}/>)}</Grid></div>}
