import {Receipt,Utensils,BadgePercent,Lock} from 'lucide-react'; import {Chips} from '../components/ui';
export function Home({go}){return <div className="space-y-10"><section className="rounded-3xl bg-brand p-8 text-white md:p-16"><Lock size={44}/><h1 className="mt-4 max-w-2xl text-4xl font-extrabold md:text-6xl">Your Budget. Your Food. No Surprises.</h1>
 <p className="my-6 max-w-xl text-lg">A ₹119 biryani costs more at checkout once fees and taxes appear. Set your limit first and see only meals whose final bill fits.</p><button className="btn !bg-white !text-orange-600" onClick={()=>go('Lock My Budget')}>Lock My Budget</button></section>
 <div className="grid gap-4 md:grid-cols-3">{[[Receipt,'Know your final bill upfront'],[Utensils,'Discover meals within your budget'],[BadgePercent,'Find the best available offers']].map(([I,t])=><div key={t} className="card p-6"><I className="mb-3 text-brand"/><b>{t}</b></div>)}</div></div>}
export const TYPES=['All','Biryani','Meals','South Indian','Pizza','Burgers','Snacks'];
export function Budget({prefs,set,go}){return <div className="card mx-auto max-w-xl space-y-5 p-6"><h2 className="text-2xl font-extrabold">Maximum final payable: ₹{prefs.budget}</h2><p className="text-sm text-gray-500">Includes food, delivery, platform fee and taxes.</p>
 <Chips options={[100,150,200,250,300,500]} value={prefs.budget} onChange={budget=>set({budget})}/>
 <input type="range" min="50" max="1000" step="10" value={prefs.budget} onChange={e=>set({budget:+e.target.value})} className="w-full accent-orange-500" aria-label="Budget slider"/>
 <label className="block text-sm">Custom amount ₹ <input type="number" min="0" value={prefs.budget||''} onChange={e=>set({budget:Math.max(0,+e.target.value)})} className="ml-2 w-28 rounded-lg border p-2"/></label>
 <b className="block">Diet</b><Chips options={['Veg','Non-Veg','Both']} value={prefs.diet} onChange={diet=>set({diet})}/><b className="block">Food type</b><Chips options={TYPES} value={prefs.type} onChange={type=>set({type})}/>
 <b className="block">Priority</b><Chips options={['Best Value','Lowest Price','Highest Rated']} value={prefs.priority} onChange={priority=>set({priority})}/>
 <button className="btn w-full" onClick={()=>go('Discover Meals')}>Show meals within ₹{prefs.budget}</button></div>}
