"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, UserRound, ShoppingBag, Home as HomeIcon, Gem, BriefcaseBusiness, Sparkles, Tag, Truck, CreditCard, Heart, Star, ChevronDown, ChevronLeft, ChevronRight, ArrowRight, MessageCircle } from "lucide-react";
import { products as initialProducts, formatPrice, whatsappLink } from "../lib/products";
import { supabase } from "../lib/supabase";

const categories = ["Todos", "Bolsas", "Pedrarias", "Acessórios", "Nécessaires", "Personalizados"];
// Ignora acentos, maiúsculas e o "s" do plural para a busca achar "necessaires" em "Nécessaire".
const normalize = (text) => (text || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const searchTerms = (query) => normalize(query).split(/\s+/).filter(Boolean).map((t) => (t.length > 3 && t.endsWith("s") ? t.slice(0, -1) : t));
const collections = [
  { title: "Coleção Pink Poá", subtitle: "Charme em cada detalhe", theme: "pink", icon: "✿", category: "Bolsas" },
  { title: "Bolsas de Praia", subtitle: "Leve e essencial", theme: "green", icon: "☼", category: "Bolsas" },
  { title: "Nécessaires", subtitle: "Organização com cor", theme: "magenta", icon: "✧", category: "Nécessaires" },
  { title: "Bolsas Exclusivas", subtitle: "Peças cheias de personalidade", theme: "gold", icon: "❋", category: "Bolsas" }
];

function BrandLogo() {
  return <svg className="brand-logo" viewBox="0 0 120 120" role="img" aria-label="Arte com Pedraria JR por Joelma Reis">
    <defs><path id="brand-arc" d="M 15,61 A 45,45 0 0,1 105,61"/></defs>
    <circle cx="60" cy="60" r="58" fill="#b32620" stroke="#f2d36c" strokeWidth="1.5"/>
    <text fill="#ffe7a0" fontSize="10" letterSpacing="1.4"><textPath href="#brand-arc" startOffset="50%" textAnchor="middle">ARTE COM PEDRARIA</textPath></text>
    <text x="60" y="69" textAnchor="middle" fill="#ffe27b" fontFamily="cursive" fontSize="48" fontStyle="italic">JR</text>
    <path d="M22 73 Q60 112 98 73" fill="none" stroke="#f4d36e" strokeWidth="1.5"/>
    {[[29,79,"#9bc58b"],[38,89,"#f6c85e"],[50,96,"#f29b86"],[63,99,"#9bc58b"],[76,95,"#f6c85e"],[88,86,"#f29b86"],[96,77,"#9bc58b"]].map(([x,y,color],i)=><circle key={i} cx={x} cy={y} r="4" fill={color}/>)}
    <text x="60" y="113" textAnchor="middle" fill="#25120f" fontFamily="cursive" fontSize="7" fontStyle="italic">por Joelma Reis</text>
  </svg>;
}

const heroSlides = [
  { image: "https://commons.wikimedia.org/wiki/Special:FilePath/Porto%20da%20Barra.jpg?width=2400", kicker: "ARTE, COR E LEVEZA EM CADA DETALHE", title: <>Seu verão,<br/><em>seu estilo.</em></>, description: "Bolsas artesanais feitas para acompanhar você da praia à cidade.", credit: "Porto da Barra · Salvador, Bahia" },
  { image: "/images/pink-poa.webp", kicker: "COLEÇÃO PINK POÁ", title: <>Delicadeza<br/><em>em cada ponto.</em></>, description: "Conjuntos artesanais com charme e cuidado em cada detalhe.", credit: "Coleção Pink Poá · Arte com Pedraria" },
  { image: "/images/pink-poa-modelo.webp", kicker: "FEITO À MÃO PARA VOCÊ", title: <>Seu estilo,<br/><em>sua bolsa.</em></>, description: "Peças exclusivas para acompanhar seus melhores momentos.", credit: "Peças artesanais · JR" },
  { image: "/images/pink-poa-detalhe.webp", kicker: "CUIDADO EM CADA DETALHE", title: <>Detalhes que<br/><em>encantam.</em></>, description: "Acabamento artesanal e combinações feitas com carinho.", credit: "Detalhes da coleção Pink Poá" },
  { image: "/images/necessaire-red.webp", kicker: "COR E PERSONALIDADE", title: <>Organize com<br/><em>beleza.</em></>, description: "Nécessaires práticas, coloridas e feitas com carinho.", credit: "Nécessaires · Arte com Pedraria" },
  { image: "/images/necessaire-tropical.webp", kicker: "INSPIRAÇÃO TROPICAL", title: <>Leve a cor<br/><em>com você.</em></>, description: "Estampas alegres e peças artesanais para todos os dias.", credit: "Coleção Tropical · JR" }
];

function HeroArtwork({ slide }) {
  const current = heroSlides[slide] || heroSlides[0];
  return <div className="hero-artwork">
    <div className={`hero-photo ${slide === 0 ? "location-slide" : "product-slide"}`} style={{ backgroundImage: 'url(' + current.image + ')' }} aria-hidden="true" />
    <div className="hero-shade" />
    <div className="hero-copy">
      <span className="hero-kicker">{current.kicker}</span>
      <h1>{current.title}</h1>
      <p>{current.description}</p>
      <a className="hero-cta" href="#catalogo">Descubra a coleção <ArrowRight size={17}/></a>
    </div>
    <div className="hero-features">
      <b><span>✧</span> PEÇAS FEITAS À MÃO</b>
      <b><span>♡</span> PERSONALIZAÇÃO COM CARINHO</b>
      <b><span>☼</span> COR E ESTILO PARA SEU DIA</b>
    </div>
    <span className="hero-credit">{current.credit}</span>
  </div>;
}

export default function Home() {
  const [products, setProducts] = useState(initialProducts);
  const [category, setCategory] = useState("Todos");
  const [query, setQuery] = useState("");
  const [slide, setSlide] = useState(0);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    try { setFavorites(JSON.parse(localStorage.getItem("favoritos") || "[]")); } catch {}
  }, []);

  function toggleFavorite(id) {
    setFavorites((current) => {
      const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
      try { localStorage.setItem("favoritos", JSON.stringify(next)); } catch {}
      return next;
    });
  }

  useEffect(() => {
    heroSlides.forEach(({ image }) => {
      const preload = new window.Image();
      preload.src = image;
    });
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlide((current) => (current + 1) % heroSlides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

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
  const visibleProducts = useMemo(() => {
    const terms = searchTerms(query);
    return products.filter((p) => {
      const text = normalize(`${p.name} ${p.description} ${p.category}`);
      return (category === "Todos" || p.category === category) && terms.every((t) => text.includes(t));
    });
  }, [products, category, query]);

  function submitSearch(e) {
    e.preventDefault();
    document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
  }

  return <main className="storefront">
    <header className="store-header">
      <div className="header-main">
        <a className="store-brand" href="#inicio"><BrandLogo/><span className="brand-wordmark"><b>Arte com Pedraria</b><small>Bolsas • Pedrarias • Personalização</small></span></a>
        <form className="store-search" role="search" onSubmit={submitSearch}><input type="search" enterKeyHint="search" value={query} onChange={e=>{setQuery(e.target.value);setCategory("Todos");}} placeholder="Buscar produtos..." aria-label="Buscar produtos"/><button type="submit" aria-label="Buscar" style={{background:"none",border:0,color:"inherit",display:"flex",padding:0}}><Search size={25}/></button></form>
        <div className="header-actions"><a href="#contato"><UserRound/><span>Minha Conta</span></a><a href="#catalogo"><ShoppingBag/><span>Catálogo</span></a></div>
      </div>
      <nav className="store-nav">
        <a className="selected" href="#inicio"><HomeIcon/>Início</a>
        <a href="#catalogo" onClick={()=>setCategory("Bolsas")}><ShoppingBag/>Bolsas <ChevronDown size={16}/></a>
        <a href="#catalogo" onClick={()=>setCategory("Pedrarias")}><Gem/>Pedrarias</a>
        <a href="#catalogo" onClick={()=>setCategory("Nécessaires")}><BriefcaseBusiness/>Nécessaires</a>
        <a href="#catalogo" onClick={()=>setCategory("Personalizados")}><Sparkles/>Personalizados</a>
        <a href="#catalogo"><Tag/>Promoções</a>
      </nav>
    </header>

    <section className="hero-slider" id="inicio">
      <button className="slide-arrow left" onClick={()=>setSlide((slide+heroSlides.length-1)%heroSlides.length)} aria-label="Banner anterior"><ChevronLeft/></button>
      <HeroArtwork slide={slide}/>
      <button className="slide-arrow right" onClick={()=>setSlide((slide+1)%heroSlides.length)} aria-label="Próximo banner"><ChevronRight/></button>
      <div className="slide-dots">{heroSlides.map((item,i)=><button key={item.image} className={slide===i?"dot active":"dot"} onClick={()=>setSlide(i)} aria-label={`Banner ${i+1}`}/>)}</div>
    </section>

    <section className="trust-strip"><div><MessageCircle/><span>Atendimento direto pelo WhatsApp</span></div><div><CreditCard/><span>Pagamento combinado com a loja</span></div><div><Truck/><span>Entrega combinada com a loja</span></div><div><Heart/><span>Produção artesanal</span></div><div><Star/><span>Qualidade e exclusividade</span></div></section>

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
        <div className={`store-product-photo ${p.color}`}>{p.image ? <img className="product-image" src={p.image} alt={p.name} loading="lazy"/> : <span className="photo-placeholder" aria-label="Foto do produto ainda não cadastrada"><ShoppingBag size={42}/><small>Foto do produto</small></span>}<span className="product-label">{p.tag}</span><button type="button" aria-pressed={favorites.includes(p.id)} aria-label={`Favoritar ${p.name}`} onClick={()=>toggleFavorite(p.id)}><Heart fill={favorites.includes(p.id)?"currentColor":"none"}/></button></div>
        <div className="store-product-info"><small>{p.category}</small><h3>{p.name}</h3><p>{p.description}</p><div className="store-product-bottom"><strong>{formatPrice(p.price)}</strong><a href={whatsappLink(p)} target="_blank" rel="noreferrer">Comprar</a></div><a className="ask-product" href={whatsappLink(p,"duvida")} target="_blank" rel="noreferrer">Tirar dúvidas</a></div>
      </article>)}</div>
      {visibleProducts.length===0&&<p className="empty-products">Nenhum produto encontrado. Tente outra busca.</p>}
      <p className="catalog-note">Peças artesanais exclusivas. Consulte disponibilidade e valores pelo WhatsApp.</p>
    </section>

    <footer className="store-footer" id="contato"><div className="footer-logo">JR · Arte com Pedraria</div><p>Bolsas, pedrarias e personalização feitas com carinho.</p><a href="https://www.instagram.com/artecompedraria/" target="_blank" rel="noreferrer">Instagram</a><small>© {new Date().getFullYear()} Arte com Pedraria</small></footer>
    <a className="store-whatsapp" href="https://wa.me/5571993307511?text=Ol%C3%A1!%20Gostaria%20de%20conhecer%20os%20produtos." target="_blank" rel="noreferrer"><MessageCircle/><span>Comprar ou<br/>Tirar Dúvidas<small>(71) 99330-7511</small></span></a>
  </main>;
}
