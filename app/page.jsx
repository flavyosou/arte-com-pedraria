"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, UserRound, ShoppingBag, Home as HomeIcon, Gem, BriefcaseBusiness, Sparkles, Tag, Truck, ShieldCheck, CreditCard, Heart, Star, ChevronDown, ChevronLeft, ChevronRight, ArrowRight, MessageCircle } from "lucide-react";
import { products as initialProducts, formatPrice, whatsappLink } from "../lib/products";
import { supabase } from "../lib/supabase";

const categories = ["Todos", "Bolsas", "Pedraria", "Acessórios"];
const collections = [
  { title: "Coleção Pink Poá", subtitle: "Charme em cada detalhe", theme: "pink", icon: "✿", category: "Bolsas" },
  { title: "Bolsas de Praia", subtitle: "Leve e essencial", theme: "green", icon: "☼", category: "Bolsas" },
  { title: "Nécessaires", subtitle: "Organização com cor", theme: "magenta", icon: "✧", category: "Acessórios" },
  { title: "Bolsas Exclusivas", subtitle: "Peças cheias de personalidade", theme: "gold", icon: "❋", category: "Bolsas" }
];

function HeroArtwork() {
  return <div className="hero-artwork">
    <div className="hero-photo" aria-hidden="true" />
    <div className="hero-shade" />
    <div className="hero-copy">
      <span className="hero-kicker">ARTE, COR E LEVEZA EM CADA DETALHE</span>
      <h1>Seu verão,<br/><em>seu estilo.</em></h1>
      <p>Bolsas artesanais feitas para acompanhar você da praia à cidade.</p>
      <a className="hero-cta" href="#catalogo">Descubra a coleção <ArrowRight size={17}/></a>
    </div>
    <div className="hero-features">
      <b><span>✧</span> PEÇAS FEITAS À MÃO</b>
      <b><span>♡</span> PERSONALIZAÇÃO COM CARINHO</b>
      <b><span>☼</span> COR E ESTILO PARA SEU DIA</b>
    </div>
    <span className="hero-credit">Praia de Porto de Galinhas · Foto: Bruno Muniz / Unsplash</span>
  </div>;
}

export default function Home() {
  const [products, setProducts] = useState(initialProducts);
  const [category, setCategory] = useState("Todos");
  const [query, setQuery] = useState("");
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    if (!supabase) return;
    let active = true;
    supabase.from("products").select("id,name,description,price,image_url,is_active,is_featured,sort_order,categories(name)").eq("is_active", true).order("sort_order", { ascending: true }).then(({ data, error }) => {
      if (!active || error || !data?.length) return;
      setProducts(data.map((p) => ({
        id: p.id,
        name: p.name,
        description: p.description || "",
        price: p.price == null ? null : Number(p.price),
        image: p.image_url || null,
        category: p.categories?.name || "Bolsas",
        tag: p.is_featured ? "Destaque" : "Feito à mão",
        color: "pink"
      })));
    });
    return () => { active = false; };
  }, []);
  const visibleProducts = useMemo(() => products.filter(p =>
    (category === "Todos" || p.category === category) &&
    p.name.toLowerCase().includes(query.toLowerCase())
  ), [category, query]);

  return <main className="storefront">
    <header className="store-header">
      <div className="header-main">
        <a className="store-brand" href="#inicio"><span className="brand-seal"><small>ARTE COM PEDRARIA</small><strong>JR</strong><i>feito à mão</i></span><span className="brand-wordmark"><b>Arte com Pedraria</b><small>Bolsas • Pedrarias • Personalização</small></span></a>
        <label className="store-search"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar produtos..."/><Search size={25}/></label>
        <div className="header-actions"><a href="#contato"><UserRound/><span>Minha Conta</span></a><a href="#catalogo"><ShoppingBag/><span>Catálogo</span></a></div>
      </div>
      <nav className="store-nav">
        <a className="selected" href="#inicio"><HomeIcon/>Início</a>
        <a href="#catalogo" onClick={()=>setCategory("Bolsas")}><ShoppingBag/>Bolsas <ChevronDown size={16}/></a>
        <a href="#catalogo" onClick={()=>setCategory("Pedraria")}><Gem/>Pedrarias</a>
        <a href="#colecoes" onClick={()=>setCategory("Acessórios")}><BriefcaseBusiness/>Nécessaires</a>
        <a href="#colecoes"><Sparkles/>Personalizados</a>
        <a href="#catalogo"><Tag/>Promoções</a>
      </nav>
    </header>

    <section className="hero-slider" id="inicio">
      <button className="slide-arrow left" onClick={()=>setSlide((slide+4)%5)} aria-label="Banner anterior"><ChevronLeft/></button>
      <HeroArtwork/>
      <button className="slide-arrow right" onClick={()=>setSlide((slide+1)%5)} aria-label="Próximo banner"><ChevronRight/></button>
      <div className="slide-dots">{Array.from({length:5}).map((_,i)=><button key={i} className={slide===i?"dot active":"dot"} onClick={()=>setSlide(i)} aria-label={`Banner ${i+1}`}/>)}</div>
    </section>

    <section className="trust-strip"><div><Truck/><span>Envio para todo o Brasil</span></div><div><ShieldCheck/><span>Compra segura</span></div><div><CreditCard/><span>Pagamento facilitado</span></div><div><Heart/><span>Produção artesanal</span></div><div><Star/><span>Qualidade e exclusividade</span></div></section>

    <section className="collections-section" id="colecoes">
      <div className="ornate-title"><span/><h2>Nossas Coleções</h2><span/></div>
      <div className="collection-grid">{collections.map(c=><button className={`collection-card ${c.theme}`} key={c.title} onClick={()=>{setCategory(c.category);document.getElementById("catalogo")?.scrollIntoView({behavior:"smooth"});}}>
        <span className="collection-art">{c.icon}</span><span className="collection-copy"><b>{c.title}</b><small>{c.subtitle}</small></span><span className="collection-arrow"><ArrowRight/></span>
      </button>)}</div>
    </section>

    <section className="products-section" id="catalogo">
      <div className="products-heading"><h2><ShoppingBag/> Destaques da Loja</h2><a href="#catalogo" onClick={()=>setCategory("Todos")}>Ver todos os produtos <ArrowRight size={16}/></a></div>
      <div className="category-pills">{categories.map(c=><button key={c} className={category===c?"active":""} onClick={()=>setCategory(c)}>{c}</button>)}</div>
      <div className="store-product-grid">{visibleProducts.map(p=><article className="store-product" key={p.id}>
        <div className={`store-product-photo ${p.color}`}>{p.image ? <img className="product-image" src={p.image} alt={p.name} loading="lazy"/> : <span className="photo-placeholder" aria-label="Foto do produto ainda não cadastrada"><ShoppingBag size={42}/><small>Foto do produto</small></span>}<span className="product-label">{p.tag}</span><button aria-label={`Favoritar ${p.name}`}><Heart/></button></div>
        <div className="store-product-info"><small>{p.category}</small><h3>{p.name}</h3><p>{p.description}</p><div className="store-product-bottom"><strong>{formatPrice(p.price)}</strong><a href={whatsappLink(p)} target="_blank" rel="noreferrer">Comprar</a></div><a className="ask-product" href={whatsappLink(p,"duvida")} target="_blank" rel="noreferrer">Tirar dúvidas</a></div>
      </article>)}</div>
      {visibleProducts.length===0&&<p className="empty-products">Nenhum produto encontrado. Tente outra busca.</p>}
      <p className="catalog-note">Fotos originais e valores serão inseridos na próxima etapa do catálogo.</p>
    </section>

    <footer className="store-footer" id="contato"><div className="footer-logo">JR · Arte com Pedraria</div><p>Bolsas, pedrarias e personalização feitas com carinho.</p><a href="https://www.instagram.com/artecompedraria/" target="_blank" rel="noreferrer">Instagram</a><small>© {new Date().getFullYear()} Arte com Pedraria</small></footer>
    <a className="store-whatsapp" href="https://wa.me/5571993307511?text=Ol%C3%A1!%20Gostaria%20de%20conhecer%20os%20produtos." target="_blank" rel="noreferrer"><MessageCircle/><span>Comprar ou<br/>Tirar Dúvidas<small>(71) 99330-7511</small></span></a>
  </main>;
}
