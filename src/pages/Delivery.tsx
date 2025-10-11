
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {Truck, Clock, MapPin, Phone, CreditCard} from 'lucide-react'
import { useForm } from 'react-hook-form'
import { useCart } from '../context/CartContext'
import toast from 'react-hot-toast'

interface DeliveryForm {
  nome: string
  telefone: string
  cep: string
  endereco: string
  numero: string
  complemento: string
  bairro: string
  cidade: string
  pagamento: string
  observacoes: string
}

const Delivery = () => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm<DeliveryForm>()
  const { items, total, clearCart } = useCart()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [deliveryFee, setDeliveryFee] = useState(8.90)

  const cep = watch('cep')

  // Simular cálculo de frete baseado no CEP
  React.useEffect(() => {
    if (cep && cep.length === 8) {
      const fee = Math.random() > 0.5 ? 8.90 : 12.90
      setDeliveryFee(fee)
    }
  }, [cep])

  const totalWithDelivery = total + deliveryFee
  const isFreeDelivery = total >= 50

  const onSubmit = async (data: DeliveryForm) => {
    if (items.length === 0) {
      toast.error('Adicione itens ao seu pedido primeiro!')
      return
    }

    setIsSubmitting(true)
    
    // Simular processamento do pedido
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    toast.success('Pedido realizado com sucesso! Tempo estimado: 45-60 minutos')
    clearCart()
    setIsSubmitting(false)
  }

  const featuredItems = [
    {
      id: 'featured-1',
      name: 'Combo Pizza + Refrigerante',
      description: 'Pizza Margherita + Coca-Cola 350ml',
      price: 42.90,
      originalPrice: 47.80,
      image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 'featured-2',
      name: 'Pasta + Suco',
      description: 'Spaghetti Carbonara + Taça de suco de maracujá',
      price: 55.90,
      originalPrice: 62.90,
      image: 'https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 'featured-3',
      name: 'Combo Pizza + Vinho',
      description: 'Pizza de sua preferência + Taça de vinho tinto',
      price: 65.90,
      originalPrice: 95.80,
      image: 'combine.jpg'
    }
  ]

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Playfair Display' }}>
            Delivery Villas
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            Sabor italiano na comodidade da sua casa. Entrega rápida e segura!
          </p>
        </div>
      </section>

      {/* Delivery Info */}
      <section className="bg-white py-8 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div className="flex items-center justify-center space-x-3">
              <Clock className="w-6 h-6 text-orange-600" />
              <div>
                <p className="font-semibold">Tempo de Entrega</p>
                <p className="text-sm text-gray-600">45-60 minutos</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <Truck className="w-6 h-6 text-orange-600" />
              <div>
                <p className="font-semibold">Frete Grátis</p>
                <p className="text-sm text-gray-600">Acima de R$ 50</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <MapPin className="w-6 h-6 text-orange-600" />
              <div>
                <p className="font-semibold">Área de Entrega</p>
                <p className="text-sm text-gray-600">Até 10km</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <Phone className="w-6 h-6 text-orange-600" />
              <div>
                <p className="font-semibold">Acompanhe</p>
                <p className="text-sm text-gray-600">(11) 3456-7890</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Formulário de Entrega */}
          <div className="lg:col-span-2">
            {/* Combos em Destaque */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                🔥 Combos em Destaque
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {featuredItems.map((item) => (
                  <div key={item.id} className="bg-white rounded-xl shadow-lg overflow-hidden border-2 border-orange-200">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-32 object-cover"
                    />
                    <div className="p-4">
                      <h3 className="font-semibold text-lg mb-2">{item.name}</h3>
                      <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xl font-bold text-orange-600">
                            R$ {item.price.toFixed(2)}
                          </span>
                          <span className="text-sm text-gray-500 line-through ml-2">
                            R$ {item.originalPrice.toFixed(2)}
                          </span>
                        </div>
                        <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full">
                          Oferta
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-center mt-6">
                <a
                  href="/menu"
                  className="inline-block bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors"
                >
                  Ver Cardápio Completo
                </a>
              </div>
            </div>

            {/* Formulário */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-xl shadow-lg p-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Dados para Entrega
              </h2>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Dados Pessoais */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      {...register('nome', { required: 'Nome é obrigatório' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Seu nome completo"
                    />
                    {errors.nome && (
                      <p className="text-red-500 text-sm mt-1">{errors.nome.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Telefone *
                    </label>
                    <input
                      type="tel"
                      {...register('telefone', { required: 'Telefone é obrigatório' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="(11) 99999-9999"
                    />
                    {errors.telefone && (
                      <p className="text-red-500 text-sm mt-1">{errors.telefone.message}</p>
                    )}
                  </div>
                </div>

                {/* Endereço */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      CEP *
                    </label>
                    <input
                      type="text"
                      {...register('cep', { required: 'CEP é obrigatório' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="00000-000"
                      maxLength={8}
                    />
                    {errors.cep && (
                      <p className="text-red-500 text-sm mt-1">{errors.cep.message}</p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Endereço *
                    </label>
                    <input
                      type="text"
                      {...register('endereco', { required: 'Endereço é obrigatório' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Rua, avenida..."
                    />
                    {errors.endereco && (
                      <p className="text-red-500 text-sm mt-1">{errors.endereco.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Número *
                    </label>
                    <input
                      type="text"
                      {...register('numero', { required: 'Número é obrigatório' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="123"
                    />
                    {errors.numero && (
                      <p className="text-red-500 text-sm mt-1">{errors.numero.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Complemento
                    </label>
                    <input
                      type="text"
                      {...register('complemento')}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Apto, bloco..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Bairro *
                    </label>
                    <input
                      type="text"
                      {...register('bairro', { required: 'Bairro é obrigatório' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Seu bairro"
                    />
                    {errors.bairro && (
                      <p className="text-red-500 text-sm mt-1">{errors.bairro.message}</p>
                    )}
                  </div>
                </div>

                {/* Forma de Pagamento */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Forma de Pagamento *
                  </label>
                  <select
                    {...register('pagamento', { required: 'Forma de pagamento é obrigatória' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    <option value="">Selecione</option>
                    <option value="dinheiro">Dinheiro</option>
                    <option value="cartao-debito">Cartão de Débito</option>
                    <option value="cartao-credito">Cartão de Crédito</option>
                    <option value="pix">PIX</option>
                  </select>
                  {errors.pagamento && (
                    <p className="text-red-500 text-sm mt-1">{errors.pagamento.message}</p>
                  )}
                </div>

                {/* Observações */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Observações
                  </label>
                  <textarea
                    {...register('observacoes')}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="Ponto de referência, instruções especiais..."
                  />
                </div>

                {/* Botão Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting || items.length === 0}
                  className="w-full bg-orange-600 text-white py-4 rounded-lg font-semibold hover:bg-orange-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Processando Pedido...' : 'Finalizar Pedido'}
                </button>
              </form>
            </motion.div>
          </div>

          {/* Resumo do Pedido */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
              <h3 className="text-xl font-semibold mb-4">Resumo do Pedido</h3>
              
              {items.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Truck className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>Seu carrinho está vazio</p>
                  <a
                    href="/menu"
                    className="inline-block mt-4 text-orange-600 hover:text-orange-700 font-medium"
                  >
                    Adicionar itens
                  </a>
                </div>
              ) : (
                <>
                  <div className="space-y-3 mb-6">
                    {items.map((item) => (
                      <div key={item.id} className="flex justify-between items-center text-sm">
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-gray-500">Qtd: {item.quantity}</p>
                        </div>
                        <p className="font-medium">
                          R$ {(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>R$ {total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Taxa de entrega:</span>
                      <span className={isFreeDelivery ? 'line-through text-gray-500' : ''}>
                        R$ {deliveryFee.toFixed(2)}
                      </span>
                    </div>
                    {isFreeDelivery && (
                      <div className="flex justify-between text-green-600">
                        <span>Frete grátis:</span>
                        <span>-R$ {deliveryFee.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="border-t pt-2 flex justify-between font-semibold text-lg">
                      <span>Total:</span>
                      <span>R$ {(isFreeDelivery ? total : totalWithDelivery).toFixed(2)}</span>
                    </div>
                  </div>

                  {!isFreeDelivery && (
                    <div className="mt-4 p-3 bg-orange-50 rounded-lg text-sm text-orange-700">
                      Adicione mais R$ {(50 - total).toFixed(2)} para frete grátis!
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Delivery
