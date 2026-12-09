// Catálogo inicial baseado nas peças mostradas no Instagram.
// Preços ficam como "Sob consulta" até a loja informar os valores reais.
export const products = [
  { id: 1, name: "Bolsa e nécessaire Pink Poá", category: "Bolsas", price: null, tag: "Coleção Pink Poá", color: "pink", description: "Conjunto coordenado em rosa com estampa de poá." },
  { id: 2, name: "Nécessaire RED", category: "Acessórios", price: null, tag: "Praticidade", color: "coral", description: "Nécessaire em tom pink com zíper azul contrastante." },
  { id: 3, name: "Bolsa estampada exclusiva", category: "Bolsas", price: null, tag: "Estampa autoral", color: "yellow", description: "Bolsa colorida com estampa geométrica e alças resistentes." },
  { id: 4, name: "Bolsa de praia tropical", category: "Bolsas", price: null, tag: "Coleção Praia", color: "green", description: "Estampa tropical verde, bolso externo com zíper e nécessaire combinando." },
  { id: 5, name: "Bolsa estampada azul", category: "Bolsas", price: null, tag: "Colorida", color: "blue", description: "Bolsa com estampa vibrante e alças azuis." },
  { id: 6, name: "Bolsa em linho com detalhes", category: "Bolsas", price: null, tag: "Clássica", color: "purple", description: "Modelo em tecido natural com faixas e alças em marrom." }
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
