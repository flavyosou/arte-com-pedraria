// Produtos demonstrativos. Substitua pelas fotos, descrições e preços reais da loja.
export const products = [
  { id: 1, name: "Bolsa artesanal tropical", category: "Bolsas", price: 89.90, tag: "Destaque", color: "coral", description: "Peça artesanal com estampa alegre e acabamento especial." },
  { id: 2, name: "Bolsa com pedraria", category: "Bolsas", price: 119.90, tag: "Feito à mão", color: "pink", description: "Detalhes delicados para dar brilho ao seu visual." },
  { id: 3, name: "Acessório delicado", category: "Acessórios", price: 39.90, tag: "Novidade", color: "blue", description: "Um toque especial para completar sua produção." },
  { id: 4, name: "Peça artesanal especial", category: "Pedraria", price: 54.90, tag: "Artesanal", color: "green", description: "Feita com cuidado nos detalhes e muito carinho." },
  { id: 5, name: "Bolsa colorida", category: "Bolsas", price: 99.90, tag: "Mais querida", color: "yellow", description: "Cor, personalidade e praticidade para o dia a dia." },
  { id: 6, name: "Detalhe em pedraria", category: "Pedraria", price: 29.90, tag: "Delicadeza", color: "purple", description: "Acabamento charmoso para valorizar cada peça." }
];

export const formatPrice = (price) =>
  price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const whatsappLink = (product, action = "comprar") => {
  const phone = "5571993307511";
  const message = action === "comprar"
    ? `Olá! Tenho interesse em comprar: ${product.name} — ${formatPrice(product.price)}. Pode me passar mais informações?`
    : `Olá! Gostaria de tirar uma dúvida sobre: ${product.name}.`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
};
