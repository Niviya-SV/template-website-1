import {useState,useEffect,useMemo} from 'react';
import {Search,ShoppingBag,Menu,X,Plus,Minus,ArrowUp} from 'lucide-react';
import {products,IMG,fmt} from './data/products';
const go=id=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'});
const Img=({n,alt,eager,pos})=><img src={IMG(n)} alt={alt} loading={eager?'eager':'lazy'} style={{objectPosition:pos}} onError={e=>{e.currentTarget.style.visibility='hidden'}}/>;
function useBag(){
 const [bag,set]=useState(()=>{try{return JSON.parse(localStorage.getItem('an-bag'))||[]}catch{return[]}});
 useEffect(()=>{try{localStorage.setItem('an-bag',JSON.stringify(bag))}catch{}},[bag]);return[bag,set];}
function Overlay({onClose,label,cls,children}){
 useEffect(()=>{const k=e=>e.key==='Escape'&&onClose();addEventListener('keydown',k);document.body.style.overflow='hidden';return()=>{removeEventListener('keydown',k);document.body.style.overflow=''}},[onClose]);
 return <div className="scrim" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><div className={cls} role="dialog" aria-modal="true" aria-label={label}><button className="x" aria-label="Close" onClick={onClose}><X size={20}/></button>{children}</div></div>}
const quotes=[['Every piece feels intentional. It is the kind of wardrobe I have always wanted.','Ananya R.','Chennai'],['The quality, the fit, the simplicity. It feels like a brand that understands me.','Meera S.','Bengaluru'],['Beautiful without trying too hard. My favourite pieces are the ones I wear again and again.','Kavya M.','Mumbai']];
export default function App(){
 const [bag,setBag]=useBag();const [menu,setMenu]=useState(false),[search,setSearch]=useState(false),[q,setQ]=useState(''),[prod,setProd]=useState(null),[size,setSize]=useState(null),[drawer,setDrawer]=useState(false),[toast,setToast]=useState(''),[art,setArt]=useState(false),[qi,setQi]=useState(0),[mail,setMail]=useState(''),[ms,setMs]=useState(''),[scrolled,setScrolled]=useState(false),[prog,setProg]=useState(0),[checkout,setCheckout]=useState(false);
 useEffect(()=>{const f=()=>{setScrolled(scrollY>60);setProg(scrollY/(document.body.scrollHeight-innerHeight||1))};addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);
 useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(''),2600);return()=>clearTimeout(t)},[toast]);
 useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.12});document.querySelectorAll('.rv').forEach(n=>o.observe(n));return()=>o.disconnect()},[]);
 const count=bag.reduce((s,i)=>s+i.qty,0),sub=bag.reduce((s,i)=>s+i.qty*i.price,0);
 const results=useMemo(()=>{const t=q.trim().toLowerCase();return t?products.filter(p=>(p.name+p.cat+p.desc).toLowerCase().includes(t)||(t==='dresses'&&p.id===2)||(t==='tailoring'&&p.id===1)):products},[q]);
 const open=p=>{setSearch(false);setSize(null);setProd(p)};
 const add=()=>{if(!size)return;setBag(b=>{const i=b.findIndex(x=>x.id===prod.id&&x.size===size);if(i>-1)return b.map((x,j)=>j===i?{...x,qty:x.qty+1}:x);return[...b,{id:prod.id,name:prod.name,img:prod.img,price:prod.price,size,qty:1}]});setToast(`${prod.name} (${size}) added to your bag`);setProd(null)};
 const qty=(i,d)=>setBag(b=>b.map((x,j)=>j===i?{...x,qty:x.qty+d}:x).filter(x=>x.qty>0));
 const nav=id=>{setMenu(false);setDrawer(false);setTimeout(()=>go(id),50)};
 const sub_=e=>{e.preventDefault();if(ms==='loading')return;if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)){setMs('err');return}setMs('loading');setTimeout(()=>{setMs('ok');setMail('')},500)};
 const links=[['COLLECTION','collection'],['EDITORIAL','editorial'],['OUR STORY','story']];
 return <>
 <div className="prog" style={{transform:`scaleX(${prog})`}}/>
 <div className="ann">THE NEW SEASON IS HERE — DISCOVER THE ART OF DRESSING</div>
 <header className={'nav'+(scrolled?' s':'')}><nav aria-label="Primary">
  <div className="nl">{links.map(([l,id])=><button key={id} className="lk" onClick={()=>go(id)}>{l}</button>)}</div>
  <button className="mb ic" aria-label="Open menu" onClick={()=>setMenu(true)}><Menu size={20}/></button>
  <a className="logo" href="#top" onClick={e=>{e.preventDefault();scrollTo({top:0,behavior:'smooth'})}}>ATELIER NOIR</a>
 <div className="nr">
  <button
    className="ic"
    aria-label="Search"
    onClick={()=>setSearch(true)}
  >
    <Search size={19}/>
  </button>
</div></nav></header>
 {menu&&<div className="mm" role="dialog" aria-modal="true" aria-label="Menu"><button className="x" aria-label="Close menu" onClick={()=>setMenu(false)}><X size={22}/></button>{links.map(([l,id])=><button key={id} onClick={()=>nav(id)}>{l[0]+l.slice(1).toLowerCase()}</button>)}</div>}
 <main id="top">
 <section className="hero"><img  src={`${import.meta.env.BASE_URL}images/blazer1.jpg`}
 alt="Model in neutral tailoring against sunlit stone architecture" eager pos="70% 20%"/><div className="shade"/>
  <div className="ht"><p className="cap a1">SPRING / SUMMER 2026</p><h1 className="a2">Quietly.<br/><em>Unforgettable.</em></h1><p className="a3">Designed for the moments that become memories.</p><button className="btn a4" onClick={()=>go('collection')}>DISCOVER THE COLLECTION</button></div><div className="scroll"><span/></div></section>
 <section className="intro rv"><p className="cap"><img src={`${import.meta.env.BASE_URL}images/editorial-01.jpg`} alt="Tailored beige blazer" /></p><div><h2>Less, but<br/><em>better.</em></h2><p>An expression of modern elegance. ATELIER NOIR creates thoughtfully considered pieces that move beyond seasons, celebrating craftsmanship, simplicity, and the beauty of restraint.</p><button className="btn ghost" onClick={()=>go('story')}>DISCOVER OUR PHILOSOPHY</button></div></section>
 <section id="collection" className="coll"><header className="rv"><h2>THE COLLECTION</h2><p>Pieces designed to stay.</p></header><div className="grid">{products.map(p=><article key={p.id} className="pc rv"><button className="pi" onClick={()=>open(p)} aria-label={`Quick view ${p.name}`}><Img n={p.img} alt={`${p.name} — ${p.cat}`}/><span className="qv">QUICK VIEW</span></button><p className="cap">{p.cat}</p><h3>{p.name}</h3><p className="pr">{fmt(p.price)}</p><button className="lk" onClick={()=>open(p)}>VIEW PIECE</button></article>)}</div></section>
   <section id="editorial" className="ed">
    <div className="edt rv">
      <p className="cap">THE JOURNAL · ISSUE 01</p>
      <h2>An ode to<br/>the art of living.</h2>
      <p>Some things are not meant to be rushed.</p>
      <p>The morning light. The first sip of coffee. The feeling of a garment that fits as though it has always been yours.</p>
      <p>We believe elegance lives in these quiet moments.</p>
      <button className="btn ghost" onClick={()=>setArt(true)}>
        READ THE STORY
      </button>
    </div>
  </section>
 <section className="camp"><Img n="campaign-banner" alt="Model walking through elegant architecture" pos="center 30%"/><div className="shade"/><div className="ct rv"><h2>MADE TO MOVE<br/>WITH YOU.</h2><p>Everyday, elevated.</p><button className="btn" onClick={()=>go('story')}>EXPLORE THE WORLD OF ATELIER</button></div></section>
 <section id="story" className="story"><div className="rv"><p className="cap">OUR PHILOSOPHY</p><h2>Clothing is<br/>more than what<br/><em>we wear.</em></h2></div><div className="rv"><p>We believe the most beautiful things are made with intention. In the materials we choose, the forms we create, and the pieces that remain long after a season has passed.</p><p>ATELIER NOIR exists for those who find meaning in simplicity, confidence in quietness, and beauty in the details.</p><ol>{[['01','INTENTION','Every design begins with a reason.'],['02','CRAFT','Quality lives in the details.'],['03','TIMELESSNESS','Style beyond seasons.']].map(([n,t,d])=><li key={n}><span>{n} — {t}</span>{d}</li>)}</ol></div></section>
 <section className="craft"><div className="cimg"><img   src={`${import.meta.env.BASE_URL}images/craftmanship.jpg`} alt="Close-up of tailoring and stitched fabric"/></div><div className="ctx rv"><p className="cap">OUR CRAFT</p><h2>Beauty in<br/><em>every detail.</em></h2><p>From the first sketch to the final stitch, every detail is considered. We choose fabrics that feel as beautiful as they look, silhouettes that endure, and finishes that speak quietly of quality.</p><ul><li>01 — THOUGHTFUL MATERIALS</li><li>02 — CONSIDERED DESIGN</li><li>03 — MADE TO LAST</li></ul></div></section>
 <section className="test rv"><h2 className="cap">WORDS, WORN WELL.</h2><blockquote key={qi} className="fade"><span>“</span><p>{quotes[qi][0]}</p><footer>{quotes[qi][1]} · {quotes[qi][2]}</footer></blockquote><div className="tc"><button className="ic" aria-label="Previous testimonial" onClick={()=>setQi((qi+2)%3)}>←</button><span>{qi+1} / 3</span><button className="ic" aria-label="Next testimonial" onClick={()=>setQi((qi+1)%3)}>→</button></div></section>
 <section className="news rv"><h2>Letters from the atelier.</h2><p>New collections, quiet inspiration, and things worth knowing. Delivered occasionally.</p>{ms==='ok'?<p className="ok" role="status">Thank you. You are on the list for this demo.</p>:<form onSubmit={sub_} noValidate><input type="email" value={mail} onChange={e=>{setMail(e.target.value);setMs('')}} placeholder="Your email address" aria-label="Email address" aria-invalid={ms==='err'}/><button className="btn" disabled={ms==='loading'}>SUBSCRIBE</button>{ms==='err'&&<p className="er" role="alert">Please enter a valid email address.</p>}</form>}</section>
 </main>
 <footer className="foot"><div><h3>ATELIER NOIR</h3><p>Elegance, beyond the ordinary.</p></div>
  <div><p className="cap">EXPLORE</p>{links.map(([l,id])=><button key={id} className="lk" onClick={()=>go(id)}>{l[0]+l.slice(1).toLowerCase()}</button>)}</div>
  <div><p className="cap">INFORMATION</p>{['Contact','Shipping & Returns','Privacy','Terms'].map(l=><a key={l} href="#top" onClick={e=>{e.preventDefault();setToast(`${l}: placeholder page for this demo`)}}>{l}</a>)}</div>
  <div><p className="cap">FOLLOW (PLACEHOLDERS)</p><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a><a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">Pinterest</a></div>
  <div className="fb"><span>© 2026 ATELIER NOIR. ALL RIGHTS RESERVED.</span><span>CRAFTED WITH INTENTION.</span><button className="ic" aria-label="Back to top" onClick={()=>scrollTo({top:0,behavior:'smooth'})}><ArrowUp size={18}/></button></div></footer>
 {search&&<Overlay cls="sr" label="Search" onClose={()=>setSearch(false)}><div className="sb"><input autoFocus value={q} onChange={e=>setQ(e.target.value)} placeholder="Search the collection..." aria-label="Search the collection"/>{q&&<button className="ic" aria-label="Clear search" onClick={()=>setQ('')}>Clear</button>}</div><div className="sg">{['Tailoring','Dresses','Knitwear','Accessories'].map(s=><button key={s} className="lk" onClick={()=>setQ(s)}>{s}</button>)}</div>{results.length?results.map(p=><button key={p.id} className="rs" onClick={()=>open(p)}><Img n={p.img} alt=""/><span><b>{p.name}</b><small>{p.cat} · {fmt(p.price)}</small></span></button>):<p className="em">No pieces found. Try another search.</p>}</Overlay>}
 {prod&&<Overlay cls="pm" label={prod.name} onClose={()=>setProd(null)}><div className="pmi"><Img n={prod.img} alt={prod.name}/></div><div className="pmt"><p className="cap">{prod.cat}</p><h2>{prod.name}</h2><p className="pr">{fmt(prod.price)}</p><p>{prod.desc}</p><p className="cap">SIZE</p><div className="sz" role="radiogroup" aria-label="Size">{['XS','S','M','L','XL'].map(s=><button key={s} role="radio" aria-checked={size===s} className={size===s?'on':''} onClick={()=>setSize(s)}>{s}</button>)}</div><button className="btn" disabled={!size} onClick={add}>{size?'ADD TO BAG':'SELECT A SIZE'}</button></div></Overlay>}
 {art&&<Overlay cls="am" label="The Art of Slow Dressing" onClose={()=>setArt(false)}><div className="ami"><img src={`${import.meta.env.BASE_URL}images/editorial-02.jpg`} alt="Model in a sunlit minimalist room" pos="center 25%"/></div><article><p className="cap">THE JOURNAL · ISSUE 01</p><h2>THE ART OF SLOW DRESSING</h2><p className="lead">There is a quiet confidence in choosing fewer things, and choosing them well.</p><p>A wardrobe need not be loud to be expressive. A silhouette, a texture, the way a fabric moves through afternoon light. These details become a language of their own.</p><p>We design for the moments that rarely make an announcement. For a morning that unfolds slowly, a dinner that stays longer than expected, and a journey whose best part was never planned.</p><p>Clothing should feel like an extension of who you are, not a performance of who you might become.</p><p>The art of dressing is, ultimately, the art of being comfortable in your own presence.</p></article></Overlay>}
 {drawer&&<Overlay cls="dr" label="Shopping bag" onClose={()=>{setDrawer(false);setCheckout(false)}}><h2>Your Bag</h2><div className="di">{bag.length===0?<div className="em"><p>Your bag is waiting for something beautiful.</p><button className="btn" onClick={()=>nav('collection')}>EXPLORE COLLECTION</button></div>:bag.map((i,k)=><div className="li" key={i.id+i.size}><div className="lt"><Img n={i.img} alt={i.name}/></div><div><b>{i.name}</b><small>Size {i.size} · {fmt(i.price)}</small><div className="qt"><button aria-label="Decrease quantity" onClick={()=>qty(k,-1)}><Minus size={14}/></button>{i.qty}<button aria-label="Increase quantity" onClick={()=>qty(k,1)}><Plus size={14}/></button><button className="lk" onClick={()=>setBag(b=>b.filter((_,j)=>j!==k))}>REMOVE</button></div></div></div>)}</div>
  {bag.length>0&&<div className="df"><p className="sbt"><span>Subtotal</span><b>{fmt(sub)}</b></p><button className="btn" onClick={()=>setCheckout(true)}>CHECKOUT</button>{checkout&&<p className="er" role="status">Checkout is a demo experience. No payment or order has been processed.</p>}<button className="lk" onClick={()=>{setDrawer(false);setCheckout(false)}}>CONTINUE SHOPPING</button></div>}</Overlay>}
 {toast&&<div className="toast" role="status">{toast}</div>}
 </>}
