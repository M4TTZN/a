import React, { useState } from 'react';
import { ShoppingBag, Heart, Search, User, Menu, X } from 'lucide-react';

const StoreFront = () => {
  // Dados simulados de produtos (estilo Nike/Adidas)
  const products = [
    { id: 1, name: "Air Max Plus OG", category: "Calçado Lifestyle", price: "1.299,99", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800" },
    { id: 2, name: "Camiseta Tech Fit", category: "Treino & Academia", price: "199,90", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800" },
    { id: 3, name: "Corta-Vento Stealth", category: "Corrida", price: "450,00", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800" },
    { id: 4, name: "Ultra Boost Pro", category: "Performance", price: "980,00", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=800" },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-black">
      
      {/* --- NAVBAR ESTILO PREMIUM --- */}
      <nav className="fixed top-0 z-50 w-full bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <h1 className="text-2xl font-black tracking-tighter italic">SPORT.AI</h1>
          <div className="hidden md:flex gap-6 font-bold text-sm uppercase tracking-widest">
            <a href="#" className="hover:text-gray-500">Novidades</a>
            <a href="#" className="hover:text-gray-500">Masculino</a>
            <a href="#" className="hover:text-gray-500">Feminino</a>
            <a href="#" className="hover:text-gray-500">Ofertas</a>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <div className="hidden sm:flex items-center bg-gray-100 rounded-full px-4 py-2">
            <Search size={18} className="text-gray-500" />
            <input type="text" placeholder="Buscar" className="bg-transparent border-none focus:outline-none ml-2 text-sm" />
          </div>
          <Heart size={24} className="cursor-pointer hover:text-red-500 transition" />
          <div className="relative cursor-pointer">
            <ShoppingBag size={24} />
            <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">2</span>
          </div>
          <User size={24} className="hidden sm:block cursor-pointer" />
        </div>
      </nav>

      {/* --- HERO SECTION (BANNER PRINCIPAL) --- */}
      <section className="relative h-[80vh] w-full flex items-center justify-start overflow-hidden pt-16">
        <img 
          src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=1600" 
          className="absolute inset-0 w-full h-full object-cover"
          alt="Banner Principal"
        />
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 px-10 md:px-20 text-white max-w-2xl">
          <h2 className="text-6xl md:text-8xl font-black uppercase italic leading-none">Vá além do limite.</h2>
          <p className="mt-6 text-lg font-medium">A nova coleção Tech-Elite chegou para redefinir sua performance.</p>
          <button className="mt-8 bg-white text-black px-8 py-4 font-bold rounded-full hover:bg-gray-200 transition">
            COMPRAR AGORA
          </button>
        </div>
      </section>

      {/* --- GRADE DE PRODUTOS --- */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex justify-between items-end mb-10">
          <h2 className="text-3xl font-bold tracking-tight">OS MAIS VENDIDOS</h2>
          <a href="#" className="underline font-bold text-sm hover:text-gray-600">Ver Tudo</a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group relative">
              {/* Container da Imagem */}
              <div className="relative aspect-[4/5] overflow-hidden bg-gray-100 rounded-sm">
                <img 
                  src={product.image} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay de Ações (Efeito que você pediu) */}
                <div className="absolute inset-0 flex flex-col justify-end p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/40 to-transparent">
                  <div className="flex flex-col gap-2">
                    <button className="bg-white text-black py-3 font-bold text-xs uppercase tracking-tighter hover:bg-black hover:text-white transition">
                      Adicionar ao Carrinho
                    </button>
                    <button className="bg-black text-white py-3 font-bold text-xs uppercase tracking-tighter hover:bg-zinc-800 transition">
                      Comprar Agora
                    </button>
                  </div>
                </div>

                {/* Botão Favoritar no Topo */}
                <button className="absolute top-4 right-4 p-2 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:text-red-500 shadow-md">
                  <Heart size={18} />
                </button>
              </div>

              {/* Info do Produto */}
              <div className="mt-4 space-y-1 text-left">
                <h3 className="text-sm font-bold text-orange-600 uppercase">Lançamento</h3>
                <h4 className="text-lg font-bold leading-tight">{product.name}</h4>
                <p className="text-gray-500 text-sm font-medium">{product.category}</p>
                <p className="text-lg font-bold mt-2">R$ {product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* --- FOOTER SIMPLES --- */}
      <footer className="bg-black text-white py-20 px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 border-b border-zinc-800 pb-12">
          <div className="space-y-4">
            <h5 className="font-bold uppercase text-sm">Ajuda</h5>
            <ul className="text-zinc-400 text-sm space-y-2">
              <li>Status do pedido</li>
              <li>Envio e entregas</li>
              <li>Trocas e devoluções</li>
            </ul>
          </div>
          <div className="space-y-4 font-bold uppercase text-sm">
            <h5>Sobre a Sport.AI</h5>
            <ul className="text-zinc-400 text-sm space-y-2">
              <li>Notícias</li>
              <li>Carreiras</li>
              <li>Sustentabilidade</li>
            </ul>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default StoreFront;
