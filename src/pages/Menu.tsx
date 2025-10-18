
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {Plus, Filter} from 'lucide-react'
import { useCart } from '../context/CartContext'

interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: string
  image: string
}

const Menu = () => {
  const { addToCart } = useCart()
  const [selectedCategory, setSelectedCategory] = useState('todos')

 const menuItems: MenuItem[] = [
  // 🍝 MASSAS
  {
    id: '1',
    category: 'massas',
    name: 'Spaghetti Alho e Óleo',
    description: 'Espaguete salteado com azeite extravirgem, alho dourado e leve toque de pimenta calabresa.',
    price: 42.90,
    image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '2',
    category: 'massas',
    name: 'Penne Arrabbiata',
    description: 'Penne envolto em molho de tomate picante com alho e pimenta calabresa, finalizado com parmesão.',
    price: 44.90,
    image: 'https://images.pexels.com/photos/1438672/pexels-photo-1438672.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '3',
    category: 'massas',
    name: 'Fettuccine Alfredo',
    description: 'Massa fresca ao molho Alfredo, preparado com creme de leite, manteiga e parmesão.',
    price: 47.90,
    image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '9',
    category: 'massas',
    name: 'Espaguete à Bolonhesa',
    description: 'Espaguete com molho de carne moída, tomate, cebola, alho e ervas italianas, coberto com parmesão.',
    price: 49.90,
    image: 'espaguete.jpeg'
  },
  {
    id: '10',
    category: 'massas',
    name: 'Nhoque ao Sugo',
    description: 'Nhoque artesanal de batata servido com molho sugo, manjericão e parmesão fresco.',
    price: 52.90,
    image: 'nhoque.jpeg'
  },
  {
    id: '11',
    category: 'massas',
    name: 'Ravioli de Ricota e Espinafre',
    description: 'Massa recheada com ricota e espinafre, servida com molho de tomate artesanal.',
    price: 49.90,
    image: 'ravioli.jpeg'
  },
  {
    id: '12',
    category: 'massas',
    name: 'Massa ao Pesto',
    description: 'Massa fresca com molho pesto de manjericão, azeite, alho e parmesão.',
    price: 46.90,
    image: 'massa ao pesto.jpeg'
  },
  {
    id: '13',
    category: 'massas',
    name: 'Lasanha à Bolonhesa',
    description: 'Lasanha tradicional com carne moída, molho branco, queijo mussarela e parmesão gratinado.',
    price: 51.90,
    image: 'lasanha.jpeg'
  },

  // 🍕 PIZZAS SALGADAS (Broto, Média, Grande, Família)
  {
    id: '14-b',
    category: 'pizzas',
    name: 'Pizza Margherita (Broto)',
    description: 'Molho de tomate artesanal, mussarela de búfala, manjericão fresco e azeite de oliva.',
    price: 45.00,
    image: 'margherita.jpeg'
  },
  {
    id: '14-m',
    category: 'pizzas',
    name: 'Pizza Margherita (Média)',
    description: 'Molho de tomate artesanal, mussarela de búfala, manjericão fresco e azeite de oliva.',
    price: 65.00,
    image: 'margherita.jpeg'
  },
  {
    id: '14-g',
    category: 'pizzas',
    name: 'Pizza Margherita (Grande)',
    description: 'Molho de tomate artesanal, mussarela de búfala, manjericão fresco e azeite de oliva.',
    price: 80.00,
    image: 'margherita.jpeg'
  },
  {
    id: '14-f',
    category: 'pizzas',
    name: 'Pizza Margherita (Família)',
    description: 'Molho de tomate artesanal, mussarela de búfala, manjericão fresco e azeite de oliva.',
    price: 95.00,
    image: 'margherita.jpeg'
  },
  {
    id: '15-b',
    category: 'pizzas',
    name: 'Pizza Marinara (Broto)',
    description: 'Molho de tomate italiano, alho, orégano e azeite extravirgem.',
    price: 42.00,
    image: 'marinara.jpeg'
  },
  {
    id: '15-m',
    category: 'pizzas',
    name: 'Pizza Marinara (Média)',
    description: 'Molho de tomate italiano, alho, orégano e azeite extravirgem.',
    price: 62.00,
    image: 'marinara.jpeg'
  },
  {
    id: '15-g',
    category: 'pizzas',
    name: 'Pizza Marinara (Grande)',
    description: 'Molho de tomate italiano, alho, orégano e azeite extravirgem.',
    price: 75.00,
    image: 'marinara.jpeg'
  },
  {
    id: '15-f',
    category: 'pizzas',
    name: 'Pizza Marinara (Família)',
    description: 'Molho de tomate italiano, alho, orégano e azeite extravirgem.',
    price: 88.00,
    image: 'marinara.jpeg'
  },
  {
    id: '16-b',
    category: 'pizzas',
    name: 'Pizza Quatro Queijos (Broto)',
    description: 'Molho de tomate, mussarela, gorgonzola, parmesão e provolone.',
    price: 49.00,
    image: 'quatro formaggi.jpeg'
  },
  {
    id: '16-m',
    category: 'pizzas',
    name: 'Pizza Quatro Queijos (Média)',
    description: 'Molho de tomate, mussarela, gorgonzola, parmesão e provolone.',
    price: 69.00,
    image: 'quatro formaggi.jpeg'
  },
  {
    id: '16-g',
    category: 'pizzas',
    name: 'Pizza Quatro Queijos (Grande)',
    description: 'Molho de tomate, mussarela, gorgonzola, parmesão e provolone.',
    price: 84.00,
    image: 'quatro formaggi.jpeg'
  },
  {
    id: '16-f',
    category: 'pizzas',
    name: 'Pizza Quatro Queijos (Família)',
    description: 'Molho de tomate, mussarela, gorgonzola, parmesão e provolone.',
    price: 99.00,
    image: 'quatro formaggi.jpeg'
  },
  {
    id: '5-b',
    category: 'pizzas',
    name: 'Pizza Pepperoni (Broto)',
    description: 'Molho de tomate artesanal, mussarela e fatias generosas de pepperoni.',
    price: 47.00,
    image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '5-m',
    category: 'pizzas',
    name: 'Pizza Pepperoni (Média)',
    description: 'Molho de tomate artesanal, mussarela e fatias generosas de pepperoni.',
    price: 67.00,
    image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '5-g',
    category: 'pizzas',
    name: 'Pizza Pepperoni (Grande)',
    description: 'Molho de tomate artesanal, mussarela e fatias generosas de pepperoni.',
    price: 82.00,
    image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '5-f',
    category: 'pizzas',
    name: 'Pizza Pepperoni (Família)',
    description: 'Molho de tomate artesanal, mussarela e fatias generosas de pepperoni.',
    price: 95.00,
    image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=800'
  },

  // 🍗 PRINCIPAIS
  {
    id: '6',
    category: 'principais',
    name: 'Frango à Parmegiana',
    description: 'Filé de frango empanado, coberto com molho de tomate e queijo derretido, acompanhado de arroz e batatas fritas.',
    price: 59.90,
    image: 'https://images.pexels.com/photos/106343/pexels-photo-106343.jpeg?auto=compress&cs=tinysrgb&w=800'
  },

  // 🍰 SOBREMESAS
  {
    id: '17',
    category: 'principais',
    name: 'Tiramisù',
    description: 'Clássica sobremesa italiana com camadas de biscoito embebido em café e creme de mascarpone, finalizada com cacau.',
    price: 24.90,
    image: 'tiramisu.jpeg'
  },
  {
    id: '18',
    category: 'principais',
    name: 'Panna Cotta',
    description: 'Sobremesa leve de creme de leite e baunilha, servida com calda de frutas vermelhas.',
    price: 22.90,
    image: 'panna cotta.jpeg'
  },
  {
    id: '19',
    category: 'principais',
    name: 'Cannoli Siciliano',
    description: 'Massa crocante frita recheada com ricota doce, raspas de laranja e gotas de chocolate.',
    price: 19.90,
    image: 'cannoli siciliano.jpeg'
  },
  {
    id: '20',
    category: 'principais',
    name: 'Gelato Italiano (250g)',
    description: 'Sorvete artesanal leve e cremoso. Sabores: pistache, chocolate, baunilha, morango, limão siciliano, avelã, café e frutas vermelhas.',
    price: 17.90,
    image: 'gelato italiano.jpeg'
  },

  // 🥤 BEBIDAS
  {
    id: '7',
    category: 'bebidas',
    name: 'Refrigerante Lata (350ml)',
    description: 'Coca-Cola, Guaraná ou Fanta.',
    price: 7.90,
    image: 'https://images.pexels.com/photos/50593/coca-cola-cold-drink-soft-drink-coke-50593.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '57',
    category: 'bebidas',
    name: 'Refrigerante Garrafa (2L)',
    description: 'Coca-Cola, Guaraná ou Fanta.',
    price: 19.90,
    image: 'refri.jpg'
  },
  {
    id: '98',
    category: 'bebidas',
    name: 'Taça de Vinho (500ml)',
    description: 'Vinho tinto, rosé ou branco.',
    price: 32.90,
    image: 'uva.jpg'
  },
  {
    id: '52',
    category: 'bebidas',
    name: 'Garrafa de Vinho (2L)',
    description: 'Vinho tinto, rosé ou branco de produção natural.',
    price: 89.90,
    image: 'vinhozin.jpg'
  },

  // Itens de bebida que faltavam (com volumes diferentes)
  {
    id: 'b-su-uva-300',
    category: 'bebidas',
    name: 'Suco de Uva (300ml)',
    description: 'Suco natural de uva — polpa fresca sem adição artificial.',
    price: 10.00,
    image: 'Suco de uva.jpg'
  },
  {
    id: 'b-su-uva-1l',
    category: 'bebidas',
    name: 'Suco de Uva (1L)',
    description: 'Suco natural de uva — 1 litro, sabor intenso de fruta pura.',
    price: 28.00,
    image: 'jarra uva.jpg'
  },
  {
    id: '21',
    category: 'bebidas',
    name: 'Suco de Laranja (1L)',
    description: 'Feito com laranjas frescas, naturalmente doce.',
    price: 19.90,
    image: 'laran.jpg'
  },
  {
    id: '30',
    category: 'bebidas',
    name: 'Suco de Laranja (300ml)',
    description: 'Feito com laranjas frescas, naturalmente doce.',
    price: 9.90,
    image: 'suco de laranja.jpeg'
  },
  {
    id: '22',
    category: 'bebidas',
    name: 'Suco de Limão (300ml)',
    description: 'Refrescante e levemente ácido, adoçado a gosto.',
    price: 9.90,
    image: 'suco de limao.jpeg'
  },
  {
    id: '29',
    category: 'bebidas',
    name: 'Suco de Limão (1L)',
    description: 'Refrescante e levemente ácido, adoçado a gosto.',
    price: 19.90,
    image: 'limo.jpg'
  },
  {
    id: '23',
    category: 'bebidas',
    name: 'Suco de Maracujá (300ml)',
    description: 'Polpa fresca de sabor marcante, adoçado a gosto.',
    price: 9.90,
    image: 'suco de maracuja.jpeg'
  },
  {
    id: '31',
    category: 'bebidas',
    name: 'Suco de Maracujá (1L)',
    description: 'Polpa fresca de sabor marcante, adoçado a gosto.',
    price: 19.90,
    image: 'maracuja.jpg'
  },
  {
    id: '24',
    category: 'bebidas',
    name: 'Suco de Abacaxi com Hortelã (300ml)',
    description: 'Abacaxi batido com folhas de hortelã fresca.',
    price: 9.90,
    image: 'suco de abacaxi com hortela.jpeg'
  },
  {
    id: '27',
    category: 'bebidas',
    name: 'Suco de Abacaxi com Hortelã (1L)',
    description: 'Abacaxi batido com folhas de hortelã fresca.',
    price: 19.90,
    image: 'hotabaxi.jpg'
  },
  {
    id: '25',
    category: 'bebidas',
    name: 'Suco de Manga (1L)',
    description: 'Manga palmer madura e cremosa, sabor adocicado natural.',
    price: 19.90,
    image: 'suco de manga.jpeg'
  },
  {
    id: '26',
    category: 'bebidas',
    name: 'Suco de Manga (300ml)',
    description: 'Manga palmer madura e cremosa, sabor adocicado natural.',
    price: 9.90,
    image: 'manga.jpg'
  },
  {
    id: '8',
    category: 'bebidas',
    name: 'Água Mineral sem gás (500ml)',
    description: 'Água mineral pura, sem gás.',
    price: 4.90,
    image: 'https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '48',
    category: 'bebidas',
    name: 'Água Mineral sem gás (1L)',
    description: 'Água mineral pura, sem gás.',
    price: 7.90,
    image: 'agua.jpg'
  },
  {
    id: '35',
    category: 'bebidas',
    name: 'Água Mineral com gás (500ml)',
    description: 'Água mineral gaseificada, leve e refrescante.',
    price: 5.90,
    image: 'https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '40',
    category: 'bebidas',
    name: 'Água Mineral com gás (1L)',
    description: 'Água mineral gaseificada, leve e refrescante.',
    price: 8.90,
    image: 'agua.jpg'
  },
    // PIZZAS DOCES — variações de tamanho para sabores doces ausentes
  {
    id: 'p-choc-b',
    category: 'pizzas',
    name: 'Pizza Chocolate com Morango (Broto)',
    description: 'Massa doce coberta com chocolate ao leite e morangos frescos fatiados.',
    price: 38.00,
    image: 'Pizza de chocolate com morangos.jpg'
  },
  {
    id: 'p-choc-m',
    category: 'pizzas',
    name: 'Pizza Chocolate com Morango (Média)',
    description: 'Massa doce coberta com chocolate ao leite e morangos frescos fatiados.',
    price: 55.00,
    image: 'Pizza de chocolate com morangos.jpg'
  },
  {
    id: 'p-choc-g',
    category: 'pizzas',
    name: 'Pizza Chocolate com Morango (Grande)',
    description: 'Massa doce coberta com chocolate ao leite e morangos frescos fatiados.',
    price: 75.00,
    image: 'Pizza de chocolate com morangos.jpg'
  },
  {
    id: 'p-choc-f',
    category: 'pizzas',
    name: 'Pizza Chocolate com Morango (Família)',
    description: 'Massa doce coberta com chocolate ao leite e morangos frescos fatiados.',
    price: 110.00,
    image: 'Pizza de chocolate com morangos.jpg'
  },

  {
    id: 'p-nut-b',
    category: 'pizzas',
    name: 'Pizza Nutella com Banana (Broto)',
    description: 'Massa doce recheada com Nutella cremosa e rodelas de banana caramelizadas.',
    price: 40.00,
    image: 'banana.jpg'
  },
  {
    id: 'p-nut-m',
    category: 'pizzas',
    name: 'Pizza Nutella com Banana (Média)',
    description: 'Massa doce recheada com Nutella cremosa e rodelas de banana caramelizadas.',
    price: 58.00,
    image: 'banana.jpg'
  },
  {
    id: 'p-nut-g',
    category: 'pizzas',
    name: 'Pizza Nutella com Banana (Grande)',
    description: 'Massa doce recheada com Nutella cremosa e rodelas de banana caramelizadas.',
    price: 78.00,
    image: 'banana.jpg'
  },
  {
    id: 'p-nut-f',
    category: 'pizzas',
    name: 'Pizza Nutella com Banana (Família)',
    description: 'Massa doce recheada com Nutella cremosa e rodelas de banana caramelizadas.',
    price: 112.00,
    image: 'banana.jpg'
  },

  {
    id: 'p-rj-b',
    category: 'pizzas',
    name: 'Pizza Romeu e Julieta (Broto)',
    description: 'Massa doce com goiabada cremosa e queijo derretido.',
    price: 38.00,
    image: 'pizza Romeu e Julieta.jpg'
  },
  {
    id: 'p-rj-m',
    category: 'pizzas',
    name: 'Pizza Romeu e Julieta (Média)',
    description: 'Massa doce com goiabada cremosa e queijo derretido.',
    price: 55.00,
    image: 'pizza Romeu e Julieta.jpg'
  },
  {
    id: 'p-rj-g',
    category: 'pizzas',
    name: 'Pizza Romeu e Julieta (Grande)',
    description: 'Massa doce com goiabada cremosa e queijo derretido.',
    price: 75.00,
    image: 'pizza Romeu e Julieta.jpg'
  },
  {
    id: 'p-rj-f',
    category: 'pizzas',
    name: 'Pizza Romeu e Julieta (Família)',
    description: 'Massa doce com goiabada cremosa e queijo derretido.',
    price: 110.00,
    image: 'pizza Romeu e Julieta.jpg'
  },

  // SOBREMESAS que faltavam ou que você mencionou
  {
    id: 's-cannoli',
    category: 'principais',
    name: 'Cannoli Siciliano (unidade)',
    description: 'Massa crocante recheada com ricota doce, raspas de laranja e gotas de chocolate.',
    price: 6.00,
    image: 'cannoli siciliano.jpeg'
  },
  {
    id: 's-panna',
    category: 'principais',
    name: 'Panna Cotta (porção)',
    description: 'Creme de leite e baunilha, textura delicada, servido com calda de frutas vermelhas.',
    price: 17.00,
    image: 'panna cotta.jpeg'
  }
];


  const categories = [
    { id: 'todos', name: 'Todos' },
    { id: 'massas', name: 'Massas' },
    { id: 'pizzas', name: 'Pizzas' },
    { id: 'principais', name: 'Pratos Principais' },
    { id: 'bebidas', name: 'Bebidas' }
  ]

  const filteredItems = selectedCategory === 'todos' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory)

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Playfair Display' }}>
            Nosso Cardápio
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            Pratos tradicionais da culinária italiana preparados com carinho
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filtros */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <div className="flex items-center space-x-2 text-gray-600 mb-4">
            <Filter className="w-5 h-5" />
            <span className="font-medium">Categorias:</span>
          </div>
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                selectedCategory === category.id
                  ? 'bg-red-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
                <p className="text-gray-600 mb-4 text-sm">{item.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-red-600">
                    R$ {item.price.toFixed(2)}
                  </span>
                  <button
                    onClick={() => addToCart(item)}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Adicionar</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Nenhum item encontrado nesta categoria.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Menu
