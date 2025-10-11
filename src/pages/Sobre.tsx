
import React from 'react'
import { motion } from 'framer-motion'
import {Heart, Award, Users} from 'lucide-react'

const Sobre = () => {
  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Paixão pela Culinária',
      description: 'Cada prato é preparado com dedicação e amor pela tradição italiana.'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Qualidade dos Ingredientes',
      description: 'Selecionamos cuidadosamente ingredientes frescos para nossos pratos.'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Atendimento Familiar',
      description: 'Tratamos cada cliente com carinho e hospitalidade.'
    }
  ]

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="bg-gradient-to-r from-amber-600 to-orange-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Playfair Display' }}>
            Sobre a Villas
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            Nossa jornada na culinária italiana está apenas começando
          </p>
        </div>
      </section>

      {/* Nossa História */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Playfair Display' }}>
                Nossa Proposta
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  A Villas nasce com o sonho de trazer a autêntica culinária italiana, 
                  preparada com ingredientes frescos e técnicas tradicionais.
                </p>
                <p>
                  Estamos começando nossa jornada no mundo gastronômico com foco na 
                  qualidade dos pratos e no atendimento personalizado a cada cliente.
                </p>
                <p>
                  Nossa missão é proporcionar uma experiência gastronômica única, 
                  combinando tradição italiana com o carinho brasileiro.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img
                src="Faixada.jpeg"
                alt="Cozinha italiana"
                className="rounded-xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Playfair Display' }}>
              Nossos Valores
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Os princípios que guiam nossa paixão pela culinária italiana
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-white rounded-xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6 text-red-600">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Sobre
