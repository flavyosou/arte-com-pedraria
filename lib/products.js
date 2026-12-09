// Catálogo inicial com fotografias reais recebidas da Arte com Pedraria.
// Valores permanecem sob consulta até a loja informar os preços.
export const products = [
  { id: 1, name: "Conjunto Bolsa e Nécessaire Pink Poá", category: "Bolsas", price: null, tag: "Coleção Pink Poá", color: "pink", image: "/images/pink-poa.webp", description: "Conjunto artesanal rosa com estampa de poá, bolsa e nécessaire combinando." },
  { id: 2, name: "Nécessaire Pink Poá", category: "Acessórios", price: null, tag: "Feito à mão", color: "pink", image: "/images/pink-poa-detalhe.webp", description: "Nécessaire rosa de poá, prática para organizar seus itens." },
  { id: 3, name: "Nécessaire RED", category: "Acessórios", price: null, tag: "Destaque", color: "coral", image: "/images/necessaire-red.webp", description: "Nécessaire pink com zíper azul contrastante." },
  { id: 4, name: "Nécessaire Estampa Tropical", category: "Acessórios", price: null, tag: "Coleção Tropical", color: "green", image: "/images/necessaire-tropical.webp", description: "Nécessaire com estampa tropical em tons de verde e azul." }
];

export const formatPrice = (price) =>
  price == null ? "Consulte o valor" : price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const whatsappLink = (product, action = "comprar") => {
  const phone = "5571993307511";
  const message = action === "comprar"
    ? `Olá! Tenho interesse em: ${product.name}. Pode me informar o valor e a disponibilidade?`
    : `Olá! Gostaria de tirar uma dúvida sobre: ${product.name}.`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
};
