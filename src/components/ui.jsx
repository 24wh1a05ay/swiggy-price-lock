import {Star,Clock,Lock,AlertTriangle} from 'lucide-react';
export const Photo=({m})=><div className="relative grid h-40 place-items-center overflow-hidden bg-orange-100 text-5xl">{m.emoji}{m.image&&<img src={m.image} alt={m.name} className="absolute inset-0 h-full w-full object-cover" onError={e=>{e.currentTarget.style.display='none'}}/>}</div>;
const Row=({l,v,neg})=><div className={`flex justify-between ${neg?'text-green-700':''}`}><span>{l}</span><span>{neg?'−':''}₹{v}</span></div>;
export function Bill({b,budget}){const left=budget-b.total;return <div className="space-y-1 text-sm">
 <Row l="Item price" v={b.item}/><Row l="Restaurant discount" v={b.rDisc} neg/><Row l="Delivery fee" v={b.delivery}/><Row l="Platform fee" v={b.platform}/><Row l="Taxes (demo 5%)" v={b.tax}/><Row l={`Coupon ${b.coupon||''}`} v={b.cDisc} neg/>
 <div className="flex justify-between border-t pt-2 text-lg font-extrabold"><span>Final payable</span><span>₹{b.total}</span></div>
 <div className={`flex items-center gap-2 rounded-xl p-3 font-semibold ${left>=0?'bg-green-50 text-green-800':'bg-red-50 text-red-700'}`}>{left>=0?<><Lock size={16}/>Price Locked. ₹{left} of ₹{budget} remaining.</>:<><AlertTriangle size={16}/>Over your ₹{budget} budget by ₹{-left}.</>}</div>
 <p className="text-xs text-gray-500">Demo estimate. Real prices may change before checkout.</p></div>}
export function MealCard({x,onView,onAdd,why}){const {meal:m,b}=x;return <article className="card overflow-hidden transition hover:-translate-y-1 hover:shadow-lg"><Photo m={m}/><div className="space-y-2 p-4">
 <div className="flex justify-between gap-2"><h3 className="font-extrabold">{m.veg?'🟢':'🔴'} {m.name}</h3><b>₹{b.total}</b></div><p className="text-sm text-gray-500">{b.r.name}, {m.serving}</p>
 <p className="flex gap-4 text-sm"><span className="flex items-center gap-1"><Star size={14}/>{b.r.rating}</span><span className="flex items-center gap-1"><Clock size={14}/>{b.r.eta} min</span></p>
 <p className="text-xs text-gray-600">Food ₹{b.item}, delivery ₹{b.delivery}, platform ₹{b.platform}, tax ₹{b.tax}, discounts −₹{b.rDisc+b.cDisc} {b.coupon&&`(${b.coupon})`}</p>
 <p className="text-sm font-semibold text-green-700">✓ Within Your Budget</p>{why&&<p className="rounded-lg bg-orange-50 p-2 text-xs">{why}</p>}
 <div className="flex gap-2"><button className="chip flex-1" onClick={()=>onView(x)}>View bill</button><button className="btn flex-1 !py-2" onClick={()=>onAdd(m)}>Add</button></div></div></article>}
export const Chips=({options,value,onChange})=><div className="flex flex-wrap gap-2">{options.map(o=><button key={o} className={`chip ${value===o?'on':''}`} onClick={()=>onChange(o)}>{o}</button>)}</div>;
