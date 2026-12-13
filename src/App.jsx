import {useEffect,useState} from 'react'; import {Lock,X} from 'lucide-react';
import service from './services/swiggyService'; import {bill} from './lib/pricing'; import {Bill} from './components/ui';
import {Home,Budget} from './pages/Start'; import {Discover,Recommend} from './pages/Discover'; import Cart from './pages/Cart'; import Insights from './pages/Insights';
const NAV=['Home','Lock My Budget','Discover Meals','AI Recommendations','My Cart','Business Insights'];
export default function App(){
 const [page,setPage]=useState('Home'), [menu,setMenu]=useState([]), [cart,setCart]=useState({}), [surge,setSurge]=useState({}), [sel,setSel]=useState(null);
 const [prefs,setPrefs]=useState({budget:150,diet:'Both',type:'All',priority:'Best Value'});
 useEffect(()=>{service.getMenu().then(setMenu)},[]);
 const go=p=>{setPage(p);window.scrollTo(0,0)}, set=p=>setPrefs(o=>({...o,...p}));
 const onAdd=m=>setCart(c=>{const first=menu.find(x=>x.id===Object.keys(c)[0]);const base=first&&first.rid!==m.rid?{}:c;return {...base,[m.id]:(base[m.id]||0)+1}});
 const onCombo=ms=>setCart(Object.fromEntries(ms.map(m=>[m.id,1])));
 const count=Object.values(cart).reduce((a,b)=>a+b,0);
 const p={menu,prefs,set,surge,go,onAdd,onCombo,onView:setSel};
 return <div className="min-h-screen bg-white text-gray-900">
 <header className="sticky top-0 z-10 border-b bg-white"><div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 p-3"><b className="mr-auto flex items-center gap-2 text-lg text-brand"><Lock/>Swiggy Price Lock</b><span className="chip on">Budget ₹{prefs.budget}</span>
 <nav className="flex w-full gap-1 overflow-x-auto">{NAV.map(n=><button key={n} onClick={()=>go(n)} className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm ${page===n?'bg-orange-50 font-semibold text-orange-700':''}`}>{n}{n==='My Cart'&&count?` (${count})`:''}</button>)}</nav></div></header>
 <main className="mx-auto max-w-6xl p-4 md:p-8">
 {page==='Home'&&<Home go={go}/>}{page==='Lock My Budget'&&<Budget {...p}/>}{page==='Discover Meals'&&<Discover {...p}/>}{page==='AI Recommendations'&&<Recommend {...p}/>}{page==='My Cart'&&<Cart {...p} cart={cart} setCart={setCart} setSurge={setSurge}/>}{page==='Business Insights'&&<Insights/>}</main>
 <footer className="p-6 text-center text-xs text-gray-500">Student prototype with fictional restaurants and simulated prices. Not actual Swiggy listings.</footer>
 {sel&&<div className="fixed inset-0 z-20 grid place-items-center bg-black/50 p-4" onClick={()=>setSel(null)}><div className="card w-full max-w-sm p-5" onClick={e=>e.stopPropagation()}><div className="mb-3 flex justify-between"><b>{sel.meal.name}</b><button aria-label="Close" onClick={()=>setSel(null)}><X/></button></div>
 <Bill b={bill([{meal:sel.meal,qty:1}],null,surge)} budget={prefs.budget}/><button className="btn mt-3 w-full" onClick={()=>{setCart({[sel.meal.id]:1});setSel(null);go('My Cart')}}>Order this meal</button></div></div>}
 </div>}
