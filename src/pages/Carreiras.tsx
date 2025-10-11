
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {Briefcase, Users, Heart, Award, Coffee, Car, Clock, DollarSign, Upload, Send} from 'lucide-react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

interface ApplicationForm {
  nome: string
  email: string
  telefone: string
  vaga: string
  experiencia: string
  disponibilidade: string
  salarioPretendido: string
  motivacao: string
}

const Carreiras = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ApplicationForm>()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedJob, setSelectedJob] = useState<string | null>(null)

  const benefits = [
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: 'Salário Competitivo',
      description: 'Remuneração acima da média do mercado com revisões periódicas'
    },
    {
      icon: <Coffee className="w-8 h-8" />,
      title: 'Refeições Inclusas',
      description: 'Café da manhã, almoço e jantar por conta da casa'
    },
    {
      icon: <Car className="w-8 h-8" />,
      title: 'Vale Transporte',
      description: 'Auxílio transporte ou estacionamento gratuito'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Plano de Carreira',
      description: 'Oportunidades de crescimento e desenvolvimento profissional'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Plano de Saúde',
      description: 'Assistência médica e odontológica para funcionário e dependentes'
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Horários Flexíveis',
      description: 'Turnos adaptáveis e folgas em escala'
    }
  ]

  const jobs = [
    {
      id: 'chef-linha',
      title: 'Chef de Linha',
      department: 'Cozinha',
      type: 'CLT - Tempo Integral',
      salary: 'R$ 3.500 - R$ 4.500',
      description: 'Responsável pela preparação de pratos da linha italiana, mantendo qualidade e padrões.',
      requirements: [
        'Experiência mínima de 2 anos em cozinha profissional',
        'Conhecimento em culinária italiana',
        'Capacidade de trabalhar sob pressão',
        'Disponibilidade para fins de semana'
      ]
    },
    {
      id: 'garcom',
      title: 'Garçom/Garçonete',
      department: 'Atendimento',
      type: 'CLT - Tempo Integral',
      salary: 'R$ 1.800 - R$ 2.500 + Gorjetas',
      description: 'Atendimento aos clientes, conhecimento do cardápio e excelência no serviço.',
      requirements: [
        'Experiência prévia em restaurantes',
        'Boa comunicação e simpatia',
        'Conhecimento básico de vinhos',
        'Disponibilidade para trabalhar em turnos'
      ]
    },
    {
      id: 'caixa',
      title: 'Operador de Caixa',
      department: 'Financeiro',
      type: 'CLT - Meio Período',
      salary: 'R$ 1.400 - R$ 1.800',
      description: 'Responsável pelo fechamento de contas, recebimentos e controle financeiro.',
      requirements: [
        'Experiência com sistemas de PDV',
        'Conhecimento em meios de pagamento',
        'Organização e atenção aos detalhes',
        'Ensino médio completo'
      ]
    },
    {
      id: 'auxiliar-cozinha',
      title: 'Auxiliar de Cozinha',
      department: 'Cozinha',
      type: 'CLT - Tempo Integral',
      salary: 'R$ 1.600 - R$ 2.200',
      description: 'Apoio na preparação de ingredientes, limpeza e organização da cozinha.',
      requirements: [
        'Disponibilidade para aprender',
        'Organização e agilidade',
        'Trabalho em equipe',
        'Sem experiência necessária'
      ]
    },
    {
      id: 'sommelier',
      title: 'Sommelier',
      department: 'Atendimento',
      type: 'CLT - Tempo Integral',
      salary: 'R$ 4.000 - R$ 6.000',
      description: 'Especialista em vinhos, responsável pela carta e harmonizações.',
      requirements: [
        'Certificação em sommelier',
        'Conhecimento em vinhos italianos',
        'Experiência em restaurantes fine dining',
        'Inglês intermediário'
      ]
    },
    {
      id: 'delivery',
      title: 'Entregador',
      department: 'Delivery',
      type: 'Freelancer',
      salary: 'R$ 15 - R$ 25 por entrega + Gorjetas',
      description: 'Responsável pela entrega de pedidos com agilidade e qualidade no atendimento.',
      requirements: [
        'CNH categoria A ou B',
        'Veículo próprio (moto ou carro)',
        'Conhecimento da região',
        'Disponibilidade flexível'
      ]
    }
  ]

  const onSubmit = async (data: ApplicationForm) => {
    setIsSubmitting(true)
    
    // Simular envio
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    toast.success('Currículo enviado com sucesso! Analisaremos e entraremos em contato.')
    reset()
    setSelectedJob(null)
    setIsSubmitting(false)
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Playfair Display' }}>
            Trabalhe Conosco
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            Faça parte da família Villas e construa uma carreira de sucesso na gastronomia italiana
          </p>
        </div>
      </section>

      {/* Cultura da Empresa */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Playfair Display' }}>
                Nossa Cultura
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Na Villas, acreditamos que nossos colaboradores são o ingrediente mais importante 
                  do nosso sucesso. Criamos um ambiente onde a paixão pela culinária italiana se 
                  encontra com o crescimento profissional e pessoal.
                </p>
                <p>
                  Valorizamos a criatividade, o trabalho em equipe e a busca constante pela 
                  excelência. Aqui, cada membro da equipe tem voz ativa e oportunidade de 
                  contribuir para a evolução do nosso restaurante.
                </p>
                <p>
                  Oferecemos um ambiente inclusivo, respeitoso e estimulante, onde você pode 
                  desenvolver suas habilidades enquanto faz parte de uma equipe apaixonada 
                  pela gastronomia.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-indigo-600">5+</div>
                  <div className="text-sm text-gray-600">Colaboradores</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-indigo-600">93%</div>
                  <div className="text-sm text-gray-600">Possível Satisfação Interna</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Equipe Villas"
                className="rounded-xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Playfair Display' }}>
              Benefícios e Vantagens
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Cuidamos bem de quem cuida bem dos nossos clientes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4 text-indigo-600">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-semibold text-center mb-3">{benefit.title}</h3>
                <p className="text-gray-600 text-center text-sm leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vagas Disponíveis */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Playfair Display' }}>
              Vagas Disponíveis
            </h2>
            <p className="text-xl text-gray-600">
              Encontre a oportunidade perfeita para sua carreira
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {jobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-1">{job.title}</h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span className="flex items-center">
                        <Briefcase className="w-4 h-4 mr-1" />
                        {job.department}
                      </span>
                      <span>{job.type}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-indigo-600">{job.salary}</div>
                  </div>
                </div>

                <p className="text-gray-700 mb-4">{job.description}</p>

                <div className="mb-4">
                  <h4 className="font-medium text-gray-900 mb-2">Requisitos:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {job.requirements.map((req, reqIndex) => (
                      <li key={reqIndex} className="flex items-start">
                        <span className="text-indigo-600 mr-2">•</span>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => setSelectedJob(job.id)}
                  className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
                >
                  Candidatar-se
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Formulário de Candidatura */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl shadow-lg p-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Envie seu Currículo
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    {...register('nome', { required: 'Nome é obrigatório' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="Seu nome completo"
                  />
                  {errors.nome && (
                    <p className="text-red-500 text-sm mt-1">{errors.nome.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    E-mail *
                  </label>
                  <input
                    type="email"
                    {...register('email', { required: 'E-mail é obrigatório' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="seu@email.com"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Telefone *
                  </label>
                  <input
                    type="tel"
                    {...register('telefone', { required: 'Telefone é obrigatório' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="(11) 99999-9999"
                  />
                  {errors.telefone && (
                    <p className="text-red-500 text-sm mt-1">{errors.telefone.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Vaga de Interesse *
                  </label>
                  <select
                    {...register('vaga', { required: 'Vaga é obrigatória' })}
                    value={selectedJob || ''}
                    onChange={(e) => setSelectedJob(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    <option value="">Selecione uma vaga</option>
                    {jobs.map(job => (
                      <option key={job.id} value={job.id}>{job.title}</option>
                    ))}
                  </select>
                  {errors.vaga && (
                    <p className="text-red-500 text-sm mt-1">{errors.vaga.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Experiência Profissional *
                </label>
                <textarea
                  {...register('experiencia', { required: 'Experiência é obrigatória' })}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Descreva sua experiência profissional relevante..."
                />
                {errors.experiencia && (
                  <p className="text-red-500 text-sm mt-1">{errors.experiencia.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Disponibilidade *
                  </label>
                  <select
                    {...register('disponibilidade', { required: 'Disponibilidade é obrigatória' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    <option value="">Selecione</option>
                    <option value="imediata">Imediata</option>
                    <option value="15-dias">15 dias</option>
                    <option value="30-dias">30 dias</option>
                    <option value="negociar">A negociar</option>
                  </select>
                  {errors.disponibilidade && (
                    <p className="text-red-500 text-sm mt-1">{errors.disponibilidade.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Pretensão Salarial
                  </label>
                  <input
                    type="text"
                    {...register('salarioPretendido')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="R$ 0.000,00 ou 'A negociar'"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Por que quer trabalhar na Villas? *
                </label>
                <textarea
                  {...register('motivacao', { required: 'Motivação é obrigatória' })}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Conte-nos sua motivação..."
                />
                {errors.motivacao && (
                  <p className="text-red-500 text-sm mt-1">{errors.motivacao.message}</p>
                )}
              </div>

              {/* Upload de Currículo */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Anexar Currículo (PDF)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-indigo-400 transition-colors">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600">
                    Clique para selecionar ou arraste seu currículo aqui
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Formato: PDF | Tamanho máximo: 5MB
                  </p>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-indigo-600 text-white py-4 rounded-lg font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                <Send className="w-5 h-5" />
                <span>{isSubmitting ? 'Enviando...' : 'Enviar Candidatura'}</span>
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-gray-600">
              <p>
                Seus dados serão tratados com confidencialidade conforme nossa política de privacidade.
                Entraremos em contato apenas se seu perfil for compatível com a vaga.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Carreiras
