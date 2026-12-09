"use client";

import { useMemo, useState } from "react";
import { Instagram, Menu, Search, ShoppingBag, Sparkles, MessageCircle, ArrowRight } from "lucide-react";
import { products, formatPrice, whatsappLink } from "../lib/products";

const categories = ["Todos", "Bolsas", "Pedraria", "Acessórios"];

function ProductArt({ color }) {
  return <div className={`product-art art-${color}`} aria-hidden="true">
    <span className="art-sparkle">✦</span><span className="art-bag">▱</span><span className="art-dots">· · ·</span>
  </div>;
}

export default function Home() {
  const [category, setCategory] = useState("Todos");
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleProducts = useMemo(() => products.filter((p) =>
    (category === "Todos" || p.category === category) &&
    p.name.toLowerCase().includes(query.toLowerCase())
  ), [category, query]);

  return <main>
    <div className="topline">Feito à mão, com carinho e um toque de brilho ✨</div>
    <header className="header">
      <a className="brand" href="#"><span className="brand-mark">JR</span><span><strong>ARTE COM</strong><b>PEDRARIA</b><small>BOLSAS • ACESSÓRIOS • ARTESANATO</small></span></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu"><Menu /></button>
      <nav className={menuOpen ? "nav nav-open" : "nav"}>
        <a href="#inicio" onClick={() => setMenuOpen(false)}>Início</a><a href="#catalogo" onClick={() => setMenuOpen(false)}>Catálogo</a><a href="#sobre" onClick={() => setMenuOpen(false)}>Nossa história</a>
        <a className="nav-cta" href="https://wa.me/5571993307511" target="_blank" rel="noreferrer"><MessageCircle size={17}/> Fale conosco</a>
      </nav>
    </header>

    <section className="hero" id="inicio">
      <div className="hero-copy"><span className="eyebrow"><Sparkles size={15}/> PEÇAS COM PERSONALIDADE</span>
        <h1>Um toque de <em>arte</em><br/>para acompanhar<br/>você.</h1>
        <p>Bolsas e acessórios artesanais, cheios de cor, cuidado e detalhes que fazem a diferença.</p>
        <a className="primary-button" href="#catalogo">Conheça o catálogo <ArrowRight size={18}/></a>
        <div className="hero-note"><span>✦</span> Cada detalhe feito com carinho</div>
      </div>
      <div className="hero-visual"><div className="hero-circle"></div><div className="hero-bag">▱<i>✦ ✧ ✦</i></div><div className="hero-sticker">FEITO<br/>À MÃO <span>♥</span></div><span className="leaf leaf-one">❧</span><span className="leaf leaf-two">❧</span></div>
    </section>

    <section className="benefits"><div>✦ <span>Produção artesanal</span></div><div>♡ <span>Feito com carinho</span></div><div>✧ <span>Atendimento pelo WhatsApp</span></div></section>

    <section className="catalog section" id="catalogo">
      <div className="section-heading"><div><span className="eyebrow">ESCOLHA A SUA FAVORITA</span><h2>Nosso catálogo</h2><p>Encontre uma peça que combine com você.</p></div>
        <label className="search"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar produto..."/></label>
      </div>
      <div className="filters">{categories.map(c => <button key={c} className={category === c ? "filter active" : "filter"} onClick={() => setCategory(c)}>{c}</button>)}</div>
      <div className="product-grid">{visibleProducts.map(p => <article className="product-card" key={p.id}>
        <div className="product-image"><ProductArt color={p.color}/><span className="tag">{p.tag}</span></div>
        <div className="product-info"><span className="product-category">{p.category}</span><h3>{p.name}</h3><p>{p.description}</p><div className="product-bottom"><strong>{formatPrice(p.price)}</strong><a href={whatsappLink(p)} target="_blank" rel="noreferrer" aria-label={`Comprar ${p.name}`}><ShoppingBag size={17}/> Comprar</a></div><a className="question-link" href={whatsappLink(p, "duvida")} target="_blank" rel="noreferrer">Tirar dúvidas</a></div>
      </article>)}</div>
      {visibleProducts.length === 0 && <p className="empty">Não encontramos produtos com essa busca.</p>}
      <p className="demo-note">* Produtos, imagens e preços acima são demonstrativos e serão substituídos pelos itens reais da loja.</p>
    </section>

    <section className="about section" id="sobre"><div className="about-art"><span>JR</span><i>✦</i></div><div><span className="eyebrow">UM POUCO SOBRE NÓS</span><h2>Arte em cada detalhe.</h2><p>A Arte com Pedraria nasceu do carinho pelo feito à mão e da vontade de criar peças especiais. Aqui, cada bolsa e acessório recebe atenção aos detalhes para levar beleza e personalidade ao seu dia.</p><a href="https://www.instagram.com/artecompedraria/" target="_blank" rel="noreferrer"><Instagram size={18}/> Acompanhe no Instagram</a></div></section>

    <footer><a className="footer-brand" href="#">JR • ARTE COM PEDRARIA</a><p>Peças artesanais feitas com carinho.</p><a href="https://wa.me/5571993307511" target="_blank" rel="noreferrer">Fale com a gente pelo WhatsApp</a><small>© {new Date().getFullYear()} Arte com Pedraria. Todos os direitos reservados.</small></footer>
    <a className="whatsapp-float" href="https://wa.me/5571993307511" target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle/></a>
  </main>;
}
