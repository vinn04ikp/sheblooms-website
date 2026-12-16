 "use client";
import { useMemo, useState } from "react";
import { products } from "@/lib/products";
export default function Home() {
 const [cart,setCart]=useState<number[]>([]), [query,setQuery]=useState(""), [category,setCategory]=useState("All"), [showCart,setShowCart]=useState(false);
 const categories=["All","Roses","Mixed Flowers","Premium","Lilies","Gift Boxes"];
 const shown=useMemo(()=>products.filter(p=>(category==="All"||p.category===category)&&(p.name.toLowerCase().includes(query.toLowerCase()))),[category,query]);
 const total=cart.reduce((s,id)=>s+(products.find(p=>p.id===id)?.price||0),0);
 return <main>
  <header className="nav"><a className="brand" href="#">✿ SheBlooms</a><nav><a href="#shop">Shop</a><a href="#about">Our story</a><a href="#contact">Contact</a></nav><button className="cartBtn" onClick={()=>setShowCart(!showCart)}>Bag ({cart.length})</button></header>
  <section className="hero"><div className="heroText"><p className="eyebrow">FLOWERS WITH FEELING</p><h1>Make every moment<br/><em>bloom beautifully.</em></h1><p>Handpicked bouquets for birthdays, celebrations, and all the little moments worth remembering.</p><a className="primary" href="#shop">Explore bouquets</a></div><div className="heroPhoto" role="img" aria-label="Beautiful bouquet of flowers"/></section>
  <section className="intro" id="about"><p className="eyebrow">A LITTLE MORE LOVE, WRAPPED IN FLOWERS</p><h2>Thoughtful blooms.<br/><em>Beautifully delivered.</em></h2><p>Find a bouquet that says what words sometimes cannot.</p></section>
  <section className="shop" id="shop"><div className="sectionHead"><div><p className="eyebrow">THE FLOWER EDIT</p><h2>Find your <em>favourite</em></h2></div><input aria-label="Search bouquets" placeholder="Search bouquets..." value={query} onChange={e=>setQuery(e.target.value)}/></div>
  <div className="filters">{categories.map(c=><button className={category===c?"selected":""} key={c} onClick={()=>setCategory(c)}>{c}</button>)}</div>
  <div className="products">{shown.map(p=><article className="product" key={p.id}><div className="productImg"><img src={p.image} alt={p.name}/><button className="heart" onClick={()=>alert("Added to your wishlist!")}>♡</button></div><div className="productInfo"><div><h3>{p.name}</h3><p>{p.description}</p></div><div className="productBottom"><strong>₹{p.price.toLocaleString("en-IN")}</strong><button onClick={()=>setCart([...cart,p.id])}>Add to bag +</button></div></div></article>)}</div>
  {shown.length===0&&<p className="empty">No bouquets found. Try another search.</p>}</section>
  {showCart&&<aside className="cartPanel"><button className="close" onClick={()=>setShowCart(false)}>×</button><h2>Your flower bag</h2>{cart.length===0?<p>Your bag is waiting for something beautiful.</p>:<><p>{cart.length} item(s)</p><h3>Total: ₹{total.toLocaleString("en-IN")}</h3><p className="note">Demo checkout only. Online payments are not configured yet.</p><button className="primary" onClick={()=>alert("Demo checkout: contact the store to place your order.")}>Continue</button></>}</aside>}
  <section className="promise"><div>✿<h3>Made with care</h3><p>Every bouquet thoughtfully arranged.</p></div><div>♡<h3>For every occasion</h3><p>Little joys and big celebrations.</p></div><div>✧<h3>Fresh flower love</h3><p>Beautiful blooms, beautiful moments.</p></div></section>
  <footer id="contact"><div><a className="brand" href="#">✿ SheBlooms</a><p>Flowers for every feeling.</p></div><div><h3>Contact</h3><p>Email: {process.env.NEXT_PUBLIC_STORE_EMAIL||"Add your business email"}</p><p>Phone: {process.env.NEXT_PUBLIC_STORE_PHONE||"Add your business phone"}</p><p>Instagram: <a href="https://www.instagram.com/sheblooms_.co/" target="_blank" rel="noreferrer">@sheblooms_.co</a></p></div><small>© {new Date().getFullYear()} SheBlooms. All rights reserved.</small></footer>
 </main>;
}