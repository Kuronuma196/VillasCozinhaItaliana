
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
    // Massas
    {
      id: '1',
      name: 'Spaghetti Aglio e Olio',
      description: 'Espaguete com alho, azeite e pimenta',
      price: 24.90,
      category: 'massas',
      image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
      {
        id: '9',
        category: 'massas',
    name: "Espaguete à Bolonhesa",
    description:
      "espaguete, molho de tomate, carne moída, cebola, alho, azeite, ervas italianas, parmesão.",
    price: 45.00,
    image: "espaguete.jpeg",
  },
  {
    id: '10',
    category: 'massas',
    name: "Nhoque ao Sugo",
    description:
      "nhoque de batata, molho de tomate, cebola, alho, azeite, manjericão fresco, parmesão.",
    price: 52.00,
    image: "nhoque.jpeg",
  },
  {
    id: '11',
    category: 'massas',
    name: "Ravioli de Ricota e Espinafre",
    description:
      "massa fresca, recheio de ricota e espinafre, molho de tomate ou manteiga e sálvia, parmesão.",
    price: 42.00,
    image: "ravioli.jpeg",
  },
  {
    id: '12',
    category: 'massas',
    name: "Massa ao Pesto",
    description:
      "massa fresca, molho pesto (manjericão, azeite, alho, nozes ou pinoli, parmesão).",
    price: 40.00,
    image: "massa ao pesto.jpeg",
  },
  {
    id: '13', category: 'massas',
    name: "Lasanha à Bolonhesa",
    description:
      "massa de lasanha, molho de tomate, carne moída, molho branco, queijo mussarela, parmesão gratinado.",
    price: 40.00,
    image: "lasanha.jpeg",
  },
  {
    id: '14',
    category: 'pizzas',
    name: "Pizza Margherita",
    description:
      "molho de tomate, mussarela de búfala, tomate fresco, manjericão, azeite de oliva.",
    price: 42.00,
    image: "margherita.jpeg",
  },
  {
    id: '15',
    category: 'pizzas',
    name: "Pizza Marinara",
    description: "molho de tomate, alho, orégano, azeite de oliva.",
    price: 42.00,
    image: "marinara.jpeg",
  },
  {
    id: '16',
    category: 'pizzas',
    name: "Pizza Quattro Formaggi",
    description: "molho de tomate, mussarela, gorgonzola, parmesão, provolone.",
    price: 42.00,
    image: "quatro formaggi.jpeg",
  },
    {
      id: '2',
      name: 'Penne Arrabbiata',
      description: 'Penne com molho de tomate picante',
      price: 26.90,
      category: 'massas',
      image: 'https://images.pexels.com/photos/1438672/pexels-photo-1438672.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '3',
      name: 'Fettuccine Alfredo',
      description: 'Fettuccine com molho branco cremoso',
      price: 28.90,
      category: 'massas',
      image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=800'
    },

    // Pizzas
    {
      id: '4',
      name: 'Pizza Margherita',
      description: 'Molho de tomate, mussarela e manjericão',
      price: 32.90,
      category: 'pizzas',
      image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '5',
      name: 'Pizza Pepperoni',
      description: 'Molho de tomate, mussarela e pepperoni',
      price: 36.90,
      category: 'pizzas',
      image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=800'
    },

    // Principais
    {
      id: '6',
      name: 'Frango Parmegiana',
      description: 'Filé de frango empanado com molho e queijo',
      price: 34.90,
      category: 'principais',
      image: 'https://images.pexels.com/photos/106343/pexels-photo-106343.jpeg?auto=compress&cs=tinysrgb&w=800'
    },

      {id: '17', category: 'principais',
    name: "Tiramisù",
    description:
      "camadas de biscoito champanhe embebido em café, creme de mascarpone e finalizado com cacau em pó.",
    price: 15.00,
    image: "tiramisu.jpeg",
  },
  {
    id: '18',
    category: 'principais',
    name: "Panna Cotta",
    description:
      "creme de leite fresco e baunilha, textura delicada, servido com calda de frutas vermelhas.",
    price: 17.00,
    image: "panna cotta.jpeg",
  },
  {
    id: '19',
    category: 'principais',
    name: "Cannoli Siciliano",
    description:
      "massa crocante frita recheada com ricota doce, raspas de laranja e gotas de chocolate.",
    price: 6.00,
    image: "cannoli siciliano.jpeg",
  },
  {
    id: '20',
    category: 'sobremesas',
    name: "Gelato Italiano por 250 gramas",
    description:
      "sorvete artesanal, cremoso e leve, feito com leite, creme de leite e ingredientes naturais. Sabores: Pistache, Chocolate, Baunilha, Morango, Limão Siciliano, Avelã, Café, Doce de Leite, Frutas Vermelhas, Coco.",
    price:   14.50,
    image: "gelato italiano.jpeg",
  },
    // Bebidas
    {
      id: '7',
      name: 'Refrigerante Lata',
      description: 'Coca-Cola, Guaraná ou Fanta de 350ml',
      price: 5.90,
      category: 'bebidas',
      image: 'https://images.pexels.com/photos/50593/coca-cola-cold-drink-soft-drink-coke-50593.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '57',
      name: 'Refrigerante Garrafa',
      description: 'Coca-Cola, Guaraná ou Fanta de 2L',
      price: 20.00,
      category: 'bebidas',
      image: 'refri.jpg'
    },
    {
      id: '98',
      name: 'Taça de Vinho Natural',
      description: 'Vinho Tinto, Vinho Rosé e Vinho Branco de 500ml',
      price: 27.90,
      category: 'bebidas',
      image: 'uva.jpg'
    },
    {
      id: '52',
      name: 'Garrafa de Vinho',
      description: 'Vinho Tinto, Vinho Rosé e Vinho Branco de 2L',
      price: 86.90,
      category: 'bebidas',
      image: 'vinhozin.jpg'
    },
  
     {id: '21', category: 'bebidas',
    name: "Suco de Laranja de 1L",
    description: "feito com laranjas frescas, naturalmente doce.",
    price: 20.00  ,
    image: "laran.jpg",
  },
  {id: '30', category: 'bebidas',
    name: "Suco de Laranja de 300ml",
    description: "feito com laranjas frescas, naturalmente doce.",
    price: 9.00  ,
    image: "suco de laranja.jpeg",
  },
  {
    id: '22',
    category: 'bebidas',
    name: "Suco de Limão de 300ml",
    description:
      "refrescante e levemente ácido, feito com limão taiti e adoçado a gosto.",
    price: 9.00,
    image: "suco de limao.jpeg",
  },
  {
    id: '29',
    category: 'bebidas',
    name: "Suco de Limão de 1L",
    description:
      "refrescante e levemente ácido, feito com limão taiti e adoçado a gosto.",
    price: 20.00,
    image: "limo.jpg",
  },
  {
    id: '23',
    category: 'bebidas',
    name: "Suco de Maracujá de 300ml",
    description: "polpa fresca de sabor marcante adoçado a gosto.",
    price: 9.00,
    image: "suco de maracuja.jpeg",
  },
  {
    id: '31',
    category: 'bebidas',
    name: "Suco de Maracujá de 1L",
    description: "polpa fresca de sabor marcante adoçado a gosto.",
    price: 20.00,
    image: "maracuja.jpg",
  },
  {
    id: '24',
    category: 'bebidas',
    name: "Suco de Abacaxi com Hortelã de 300ml",
    description:
      "abacaxi pérola batido com folhas de hortelã, combinação tropical e aromática.",
    price: 9.00 ,
    image: "suco de abacaxi com hortela.jpeg",
  },
  {
    id: '27',
    category: 'bebidas',
    name: "Suco de Abacaxi com Hortelã de 1L",
    description:
      "abacaxi pérola batido com folhas de hortelã, combinação tropical e aromática.",
    price: 20.00,
    image: "hotabaxi.jpg",
  },
  {
    id: '25',
    category: 'bebidas',
    name: "Suco de  Manga de 1L",
    description: "manga palmer madura, textura cremosa e sabor adocicado.",
    price: 20.00,
    image: "suco de manga.jpeg",
  },
  {
    id: '26',
    category: 'bebidas',
    name: "Suco de  Manga de 300ml",
    description: "manga palmer madura, textura cremosa e sabor adocicado.",
    price: 9.00,
    image: "manga.jpg",
  },
    {
      id: '8',
      name: 'Água Mineral',
      description: 'Água mineral sem gás 500ml',
      price: 3.90,
      category: 'bebidas',
      image: 'https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
     {
      id: '48',
      name: 'Água Mineral',
      description: 'Água mineral sem gás 1L',
      price: 20.90,
      category: 'bebidas',
      image: 'agua.jpg'
    },
    {
      id: '35',
      name: 'Água Mineral',
      description: 'Água mineral com gás 500ml',
      price: 3.90,
      category: 'bebidas',
      image: 'https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
   
    {
      id: '40',
      name: 'Água Mineral',
      description: 'Água mineral com gás 1L',
      price: 20.90,
      category: 'bebidas',
      image: 'agua.jpg'
    },
  ]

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
