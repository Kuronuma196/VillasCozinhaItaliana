
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {Calendar, Clock, Users, Phone, Mail, MessageSquare} from 'lucide-react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

interface ReservaForm {
  nome: string
  email: string
  telefone: string
  data: string
  horario: string
  pessoas: number
  observacoes: string
}

const Reservas = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ReservaForm>()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const horarios = [
    '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
    '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'
  ]

  const onSubmit = async (data: ReservaForm) => {
    setIsSubmitting(true)
    
    // Simular envio
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    toast.success('Reserva solicitada com sucesso! Entraremos em contato em breve.')
    reset()
    setIsSubmitting(false)
  }

  // Data mínima (hoje)
  const today = new Date().toISOString().split('T')[0]

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Playfair Display' }}>
            Faça sua Reserva
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            Reserve sua mesa e garanta uma experiência gastronômica única na Villas
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Formulário */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl shadow-lg p-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Dados da Reserva
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Nome */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome Completo *
                </label>
                <input
                  type="text"
                  {...register('nome', { required: 'Nome é obrigatório' })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Seu nome completo"
                />
                {errors.nome && (
                  <p className="text-red-500 text-sm mt-1">{errors.nome.message}</p>
                )}
              </div>

              {/* Email */}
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
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="seu@email.com"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>

              {/* Telefone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Telefone *
                </label>
                <input
                  type="tel"
                  {...register('telefone', { required: 'Telefone é obrigatório' })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="(11) 99999-9999"
                />
                {errors.telefone && (
                  <p className="text-red-500 text-sm mt-1">{errors.telefone.message}</p>
                )}
              </div>

              {/* Data e Horário */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Data *
                  </label>
                  <input
                    type="date"
                    min={today}
                    {...register('data', { required: 'Data é obrigatória' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  {errors.data && (
                    <p className="text-red-500 text-sm mt-1">{errors.data.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Horário *
                  </label>
                  <select
                    {...register('horario', { required: 'Horário é obrigatório' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">Selecione um horário</option>
                    {horarios.map(horario => (
                      <option key={horario} value={horario}>{horario}</option>
                    ))}
                  </select>
                  {errors.horario && (
                    <p className="text-red-500 text-sm mt-1">{errors.horario.message}</p>
                  )}
                </div>
              </div>

              {/* Número de Pessoas */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Número de Pessoas *
                </label>
                <select
                  {...register('pessoas', { required: 'Número de pessoas é obrigatório' })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="">Selecione</option>
                  {[1,2,3,4,5,6,7,8,9,10].map(num => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'pessoa' : 'pessoas'}
                    </option>
                  ))}
                  <option value="mais">Mais de 10 pessoas</option>
                </select>
                {errors.pessoas && (
                  <p className="text-red-500 text-sm mt-1">{errors.pessoas.message}</p>
                )}
              </div>

              {/* Observações */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Observações Especiais
                </label>
                <textarea
                  {...register('observacoes')}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Aniversário, restrições alimentares, preferências de mesa, etc."
                />
              </div>

              {/* Botão Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-green-600 text-white py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Enviando...' : 'Solicitar Reserva'}
              </button>
            </form>
          </motion.div>

          {/* Informações */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Horários */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center space-x-3 mb-6">
                <Clock className="w-8 h-8 text-green-600" />
                <h3 className="text-2xl font-semibold">Horários de Funcionamento</h3>
              </div>
              <div className="space-y-3 text-gray-700">
                <div className="flex justify-between">
                  <span>Segunda a Quinta:</span>
                  <span className="font-medium">11h às 23h</span>
                </div>
                <div className="flex justify-between">
                  <span>Sexta e Sábado:</span>
                  <span className="font-medium">11h às 00h</span>
                </div>
                <div className="flex justify-between">
                  <span>Domingo:</span>
                  <span className="font-medium">12h às 22h</span>
                </div>
              </div>
            </div>

            {/* Políticas */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center space-x-3 mb-6">
                <MessageSquare className="w-8 h-8 text-green-600" />
                <h3 className="text-2xl font-semibold">Políticas de Reserva</h3>
              </div>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-green-600 mt-1">•</span>
                  <span>Confirmação por telefone ou e-mail</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-green-600 mt-1">•</span>
                  <span>Tolerância de 15 minutos para atraso</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-green-600 mt-1">•</span>
                  <span>Grupos acima de 8 pessoas: entrada obrigatória</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-green-600 mt-1">•</span>
                  <span>Cancelamento até 2 horas antes</span>
                </li>
              </ul>
            </div>

            {/* Contato Direto */}
            <div className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl p-8">
              <h3 className="text-2xl font-semibold mb-6">Contato Direto</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone className="w-6 h-6" />
                  <div>
                    <p className="font-medium">Telefone</p>
                    <p>(43) 98868-8947</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-6 h-6" />
                  <div>
                    <p className="font-medium">E-mail</p>
                    <p>reservas@villas.com.br</p>
                  </div>
                </div>
              </div>
              <p className="mt-6 text-green-100 text-sm">
                Para reservas de última hora ou grupos grandes, entre em contato diretamente conosco.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Reservas
