
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {Phone, Mail, MessageSquare, Send} from 'lucide-react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

interface ContactForm {
  nome: string
  email: string
  telefone: string
  assunto: string
  mensagem: string
}

const Contato = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactForm>()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const onSubmit = async (data: ContactForm) => {
    setIsSubmitting(true)
    
    // Simular envio
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    toast.success('Mensagem enviada com sucesso! Responderemos em breve.')
    reset()
    setIsSubmitting(false)
  }

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Telefone',
      info: 'Em breve',
      description: 'Aguarde nossos canais'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'E-mail',
      info: 'contato@villas.com.br',
      description: 'Resposta em até 24h'
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: 'Atendimento',
      info: 'Segunda a Sábado',
      description: 'Horário comercial'
    }
  ]

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Playfair Display' }}>
            Entre em Contato
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            Estamos aqui para atendê-lo. Envie sua mensagem!
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contactInfo.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-blue-600 font-medium">{item.info}</p>
                <p className="text-gray-600 text-sm mt-1">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-xl shadow-lg p-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Envie sua Mensagem
          </h2>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome *
                </label>
                <input
                  type="text"
                  {...register('nome', { required: 'Nome é obrigatório' })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Seu nome"
                />
                {errors.nome && (
                  <p className="text-red-500 text-sm mt-1">{errors.nome.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Telefone
                </label>
                <input
                  type="tel"
                  {...register('telefone')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="(11) 99999-9999"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                E-mail *
              </label>
              <input
                type="email"
                {...register('email', { 
                  required: 'E-mail é obrigatório',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'E-mail inválido'
                  }
                })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="seu@email.com"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Assunto *
              </label>
              <select
                {...register('assunto', { required: 'Assunto é obrigatório' })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Selecione um assunto</option>
                <option value="informacoes">Informações Gerais</option>
                <option value="cardapio">Cardápio</option>
                <option value="sugestao">Sugestão</option>
                <option value="outro">Outro</option>
              </select>
              {errors.assunto && (
                <p className="text-red-500 text-sm mt-1">{errors.assunto.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mensagem *
              </label>
              <textarea
                {...register('mensagem', { required: 'Mensagem é obrigatória' })}
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Escreva sua mensagem aqui..."
              />
              {errors.mensagem && (
                <p className="text-red-500 text-sm mt-1">{errors.mensagem.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              <Send className="w-5 h-5" />
              <span>{isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}</span>
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  )
}

export default Contato
