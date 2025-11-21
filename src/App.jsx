import React, { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Home, Building, Phone, MapPin, Facebook, Instagram, MessageCircle, FileText, CheckCircle, AlertCircle } from 'lucide-react'
import SearchForm from './components/SearchForm.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import UploadManager from './components/UploadManager.jsx'
import MapComponent from './components/MapComponent.jsx'
import backgroundImage from './assets/background.jpg'
import './App.css'

function App() {
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)
  const [filteredProperties, setFilteredProperties] = useState(null)
  const [currentSection, setCurrentSection] = useState('home')
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    email: '',
    mensagem: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const properties = []

  const handleSearch = (searchData) => {
    console.log('Busca realizada:', searchData)
    setFilteredProperties([])
  }

  const handleUploadComplete = (uploadedFiles) => {
    console.log('Arquivos enviados:', uploadedFiles)
    setIsUploadModalOpen(false)
  }

  const handleNavigation = (section) => {
    setCurrentSection(section)
  }

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleFormSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const webhookUrl = 'https://data.widgets.wearekwid.com/api/webhook/35211616/4e0d5386a234b021348c1d955f3226204f6700cc78e1e612f43530ee24a3a0ba'
      
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nome: formData.nome,
          telefone: formData.telefone,
          email: formData.email,
          mensagem: formData.mensagem,
          timestamp: new Date().toISOString(),
          source: 'ALEJOC Website'
        })
      })

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({
          nome: '',
          telefone: '',
          email: '',
          mensagem: ''
        })
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('Erro ao enviar formulário:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const displayProperties = filteredProperties || properties

  const renderHomeSection = () => (
    <>
      {/* Hero Section */}
      <section 
        className="relative text-secondary-foreground py-20"
        style={{
          backgroundImage: `linear-gradient(rgba(139, 0, 0, 0.8), rgba(75, 0, 0, 0.8)), url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">
            As Melhores Propriedades<br />
            Imobiliárias de Fortaleza
          </h1>
          <p className="text-xl mb-8">explore</p>
          
          <SearchForm 
            onSearch={handleSearch}
            className="max-w-4xl mx-auto bg-card text-foreground"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">7.000+</div>
              <div className="text-muted-foreground">CASAS VENDIDAS</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">R$ 1 BI</div>
              <div className="text-muted-foreground">EM VENDAS</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">1.000+</div>
              <div className="text-muted-foreground">CLIENTES SATISFEITOS</div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Listings Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Melhores Listagens Disponíveis
            </h2>
            <p className="text-muted-foreground">finest</p>
          </div>

          {/* Property Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Button 
              variant="outline" 
              onClick={() => setFilteredProperties(null)}
              className={filteredProperties === null ? 'bg-primary text-primary-foreground' : ''}
            >
              Todas
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: '', transactionType: 'venda' })}
            >
              Para Venda
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: 'apartamento', transactionType: '' })}
            >
              Apartamentos
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: 'casa', transactionType: '' })}
            >
              Casas
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: 'galpao', transactionType: '' })}
            >
              Galpões
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: 'garagem', transactionType: '' })}
            >
              Garagens
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: 'loja', transactionType: '' })}
            >
              Lojas
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: 'predio_comercial', transactionType: '' })}
            >
              Prédios Comerciais
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: 'quitinete', transactionType: '' })}
            >
              Quitinetes
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: 'sala', transactionType: '' })}
            >
              Salas
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: 'terreno', transactionType: '' })}
            >
              Terrenos
            </Button>
          </div>

          {/* Empty State */}
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🏠</div>
            <h3 className="text-2xl font-semibold text-foreground mb-4">Nenhuma propriedade cadastrada</h3>
            <p className="text-muted-foreground text-lg mb-6">
              Comece adicionando suas primeiras propriedades usando o botão Upload no menu superior.
            </p>
            <Button 
              onClick={() => setIsUploadModalOpen(true)}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Adicionar Propriedades
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Apaixonados por<br />
              ser diferentes
            </h2>
            <p className="text-muted-foreground">experiência</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="text-center p-8 hover:shadow-xl transition-shadow">
              <CardContent>
                <Home className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-4">Venda sua casa</h3>
                <p className="text-muted-foreground mb-6">
                  Fazemos uma avaliação gratuita para ter certeza de que você quer começar a vender.
                </p>
                <Button variant="outline">Leia mais</Button>
              </CardContent>
            </Card>

            <Card className="text-center p-8 hover:shadow-xl transition-shadow">
              <CardContent>
                <Building className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-4">Compre uma casa</h3>
                <p className="text-muted-foreground mb-6">
                  Fazemos uma avaliação gratuita para ter certeza de que você quer começar a comprar.
                </p>
                <Button variant="outline">Leia mais</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  )

  const renderPropertiesSection = () => (
    <section className="py-16 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Nossas Propriedades
          </h2>
          <p className="text-muted-foreground">Encontre o imóvel perfeito para você</p>
        </div>

        {/* Property Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <Button 
            variant="outline" 
            onClick={() => setFilteredProperties(null)}
            className={filteredProperties === null ? 'bg-primary text-primary-foreground' : ''}
          >
            Todas
          </Button>
          <Button 
            variant="outline"
            onClick={() => handleSearch({ propertyType: 'apartamento', transactionType: '' })}
          >
            Apartamentos
          </Button>
          <Button 
            variant="outline"
            onClick={() => handleSearch({ propertyType: 'casa', transactionType: '' })}
          >
            Casas
          </Button>
          <Button 
            variant="outline"
            onClick={() => handleSearch({ propertyType: 'galpao', transactionType: '' })}
          >
            Galpões
          </Button>
          <Button 
            variant="outline"
            onClick={() => handleSearch({ propertyType: 'garagem', transactionType: '' })}
          >
            Garagens
          </Button>
          <Button 
            variant="outline"
            onClick={() => handleSearch({ propertyType: 'loja', transactionType: '' })}
          >
            Lojas
          </Button>
          <Button 
            variant="outline"
            onClick={() => handleSearch({ propertyType: 'predio_comercial', transactionType: '' })}
          >
            Prédios Comerciais
          </Button>
          <Button 
            variant="outline"
            onClick={() => handleSearch({ propertyType: 'quitinete', transactionType: '' })}
          >
            Quitinetes
          </Button>
          <Button 
            variant="outline"
            onClick={() => handleSearch({ propertyType: 'sala', transactionType: '' })}
          >
            Salas
          </Button>
          <Button 
            variant="outline"
            onClick={() => handleSearch({ propertyType: 'terreno', transactionType: '' })}
          >
            Terrenos
          </Button>
        </div>

        {/* Empty State */}
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🏠</div>
          <h3 className="text-2xl font-semibold text-foreground mb-4">Nenhuma propriedade cadastrada</h3>
          <p className="text-muted-foreground text-lg mb-6">
            Comece adicionando suas primeiras propriedades usando o botão Upload no menu superior.
          </p>
          <Button 
            onClick={() => setIsUploadModalOpen(true)}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Adicionar Propriedades
          </Button>
        </div>

        {/* Map Section */}
        <div className="mt-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-4">
              Localização das Propriedades
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore nossas propriedades no mapa interativo. Clique nos marcadores para ver detalhes 
              e encontrar a localização perfeita para você.
            </p>
          </div>
          <MapComponent properties={displayProperties} />
        </div>
      </div>
    </section>
  )

  const renderAboutSection = () => (
    <section className="py-16 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Sobre a ALEJOC
          </h2>
          <p className="text-muted-foreground">Conheça nossa história e valores</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">Nossa História</h3>
              <p className="text-muted-foreground mb-4">
                A ALEJOC é uma imobiliária consolidada em Fortaleza, com anos de experiência no mercado imobiliário cearense. 
                Nascemos com o propósito de transformar sonhos em realidade, conectando pessoas aos seus lares ideais.
              </p>
              <p className="text-muted-foreground mb-4">
                Nossa equipe é formada por profissionais especializados e apaixonados pelo que fazem, sempre prontos para 
                oferecer o melhor atendimento e as soluções mais adequadas para cada cliente.
              </p>
              <p className="text-muted-foreground">
                Acreditamos que cada imóvel tem uma história única e cada cliente merece uma experiência personalizada 
                e excepcional em sua jornada imobiliária.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 rounded-lg p-8">
                <Building className="h-16 w-16 text-primary mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-foreground mb-2">Excelência em Serviços</h4>
                <p className="text-muted-foreground">Comprometidos com a qualidade e satisfação dos nossos clientes</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="text-center p-6">
              <CardContent>
                <div className="text-3xl font-bold text-primary mb-2">15+</div>
                <div className="text-muted-foreground font-semibold mb-2">Anos de Experiência</div>
                <p className="text-muted-foreground text-sm">Consolidados no mercado imobiliário de Fortaleza</p>
              </CardContent>
            </Card>
            <Card className="text-center p-6">
              <CardContent>
                <div className="text-3xl font-bold text-primary mb-2">5.000+</div>
                <div className="text-muted-foreground font-semibold mb-2">Imóveis Vendidos</div>
                <p className="text-muted-foreground text-sm">Histórico comprovado de sucesso em vendas</p>
              </CardContent>
            </Card>
            <Card className="text-center p-6">
              <CardContent>
                <div className="text-3xl font-bold text-primary mb-2">98%</div>
                <div className="text-muted-foreground font-semibold mb-2">Clientes Satisfeitos</div>
                <p className="text-muted-foreground text-sm">Índice de satisfação que comprova nossa qualidade</p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-bold text-foreground mb-6">Nossos Valores</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="text-left">
                <h4 className="text-lg font-semibold text-primary mb-2">🎯 Transparência</h4>
                <p className="text-muted-foreground">Relacionamentos baseados na honestidade e clareza em todas as negociações.</p>
              </div>
              <div className="text-left">
                <h4 className="text-lg font-semibold text-primary mb-2">🤝 Confiança</h4>
                <p className="text-muted-foreground">Construímos laços duradouros com nossos clientes através da credibilidade.</p>
              </div>
              <div className="text-left">
                <h4 className="text-lg font-semibold text-primary mb-2">⚡ Agilidade</h4>
                <p className="text-muted-foreground">Processos otimizados para garantir rapidez sem comprometer a qualidade.</p>
              </div>
              <div className="text-left">
                <h4 className="text-lg font-semibold text-primary mb-2">🏆 Excelência</h4>
                <p className="text-muted-foreground">Buscamos sempre superar expectativas e entregar resultados excepcionais.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )

  const renderContactSection = () => (
    <section className="py-16 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Entre em Contato
          </h2>
          <p className="text-muted-foreground">Estamos aqui para ajudar você a encontrar o imóvel perfeito</p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-8">Fale Conosco</h3>
              
              <div className="space-y-6 mb-8">
                <div className="flex items-center space-x-4">
                  <Phone className="h-6 w-6 text-primary" />
                  <div>
                    <div className="font-semibold text-foreground">Telefone</div>
                    <div className="text-muted-foreground">+55 85 9992-8999</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <MapPin className="h-6 w-6 text-primary" />
                  <div>
                    <div className="font-semibold text-foreground">Endereço</div>
                    <div className="text-muted-foreground">Fortaleza, Ceará - Brasil</div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-foreground mb-4">Siga-nos nas Redes Sociais</h4>
                <div className="flex space-x-4">
                  <a 
                    href="https://www.facebook.com/profile.php?id=61580737656869" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-primary text-primary-foreground text-white p-3 rounded-full hover:bg-primary/90 transition-colors"
                  >
                    <Facebook className="h-6 w-6" />
                  </a>
                  <a 
                    href="#" 
                    className="bg-pink-500 text-white p-3 rounded-full hover:bg-pink-600 transition-colors"
                  >
                    <Instagram className="h-6 w-6" />
                  </a>
                  <a 
                    href="https://wa.me/5585999928999" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-green-500 text-white p-3 rounded-full hover:bg-green-600 transition-colors"
                  >
                    <MessageCircle className="h-6 w-6" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="p-6">
                <h4 className="text-xl font-semibold text-foreground mb-6">Envie uma Mensagem</h4>
                
                {submitStatus === 'success' && (
                  <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-md flex items-center">
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Mensagem enviada com sucesso! Entraremos em contato em breve.
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md flex items-center">
                    <AlertCircle className="h-5 w-5 mr-2" />
                    Erro ao enviar mensagem. Tente novamente ou entre em contato pelo WhatsApp.
                  </div>
                )}

                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="nome" className="block text-sm font-medium text-muted-foreground mb-1">
                      Nome *
                    </label>
                    <input
                      type="text"
                      id="nome"
                      name="nome"
                      value={formData.nome}
                      onChange={handleFormChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Seu nome completo"
                    />
                  </div>
                  <div>
                    <label htmlFor="telefone" className="block text-sm font-medium text-muted-foreground mb-1">
                      Telefone *
                    </label>
                    <input
                      type="tel"
                      id="telefone"
                      name="telefone"
                      value={formData.telefone}
                      onChange={handleFormChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="(85) 99999-9999"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-muted-foreground mb-1">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleFormChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="seu@email.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="mensagem" className="block text-sm font-medium text-muted-foreground mb-1">
                      Mensagem
                    </label>
                    <textarea
                      id="mensagem"
                      name="mensagem"
                      value={formData.mensagem}
                      onChange={handleFormChange}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Como podemos ajudá-lo?"
                    ></textarea>
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )

  const renderFormSection = () => (
    <section className="py-16 min-h-screen bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Formulário de Contato
          </h2>
          <p className="text-muted-foreground">Preencha o formulário abaixo e entraremos em contato com você</p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="p-8 shadow-lg">
            <div className="text-center mb-8">
              <FileText className="h-16 w-16 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-foreground mb-2">Entre em Contato Conosco</h3>
              <p className="text-muted-foreground">Estamos prontos para ajudar você a encontrar o imóvel dos seus sonhos</p>
            </div>

            {submitStatus === 'success' && (
              <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-md flex items-center">
                <CheckCircle className="h-5 w-5 mr-2" />
                Formulário enviado com sucesso! Nossa equipe entrará em contato em breve.
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md flex items-center">
                <AlertCircle className="h-5 w-5 mr-2" />
                Erro ao enviar formulário. Tente novamente ou entre em contato pelo WhatsApp.
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div>
                <label htmlFor="form-nome" className="block text-sm font-medium text-muted-foreground mb-2">
                  Nome Completo *
                </label>
                <input
                  type="text"
                  id="form-nome"
                  name="nome"
                  value={formData.nome}
                  onChange={handleFormChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Digite seu nome completo"
                />
              </div>

              <div>
                <label htmlFor="form-telefone" className="block text-sm font-medium text-muted-foreground mb-2">
                  Telefone *
                </label>
                <input
                  type="tel"
                  id="form-telefone"
                  name="telefone"
                  value={formData.telefone}
                  onChange={handleFormChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="(85) 99999-9999"
                />
              </div>

              <div>
                <label htmlFor="form-email" className="block text-sm font-medium text-muted-foreground mb-2">
                  E-mail *
                </label>
                <input
                  type="email"
                  id="form-email"
                  name="email"
                  value={formData.email}
                  onChange={handleFormChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="seu@email.com"
                />
              </div>

              <div>
                <label htmlFor="form-mensagem" className="block text-sm font-medium text-muted-foreground mb-2">
                  Mensagem
                </label>
                <textarea
                  id="form-mensagem"
                  name="mensagem"
                  value={formData.mensagem}
                  onChange={handleFormChange}
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Conte-nos sobre o que você está procurando ou como podemos ajudá-lo..."
                ></textarea>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-3 text-lg font-semibold transition-colors"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Enviando...
                  </div>
                ) : (
                  'Enviar Formulário'
                )}
              </Button>
            </form>

            <div className="mt-8 pt-6 border-t border-gray-200 text-center">
              <p className="text-muted-foreground mb-4">Ou entre em contato diretamente pelo WhatsApp:</p>
              <Button 
                onClick={() => window.open('https://wa.me/5585999928999?text=Olá! Vim através do site da ALEJOC e gostaria de mais informações.', '_blank')}
                className="bg-green-500 hover:bg-green-600 text-white"
              >
                <MessageCircle className="h-5 w-5 mr-2" />
                Falar no WhatsApp
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )

  return (
    <div className="min-h-screen bg-card">
      {/* Header */}
      <header className="bg-card shadow-sm border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <div className="text-2xl font-bold text-foreground">
                ALEJOC
              </div>
              <nav className="hidden md:flex space-x-6">
                <button 
                  onClick={() => handleNavigation('home')}
                  className={`text-muted-foreground hover:text-foreground transition-colors ${currentSection === 'home' ? 'font-semibold text-primary' : ''}`}
                >
                  Home
                </button>
                <button 
                  onClick={() => handleNavigation('properties')}
                  className={`text-muted-foreground hover:text-foreground transition-colors ${currentSection === 'properties' ? 'font-semibold text-primary' : ''}`}
                >
                  Propriedades
                </button>
                <button 
                  onClick={() => handleNavigation('about')}
                  className={`text-muted-foreground hover:text-foreground transition-colors ${currentSection === 'about' ? 'font-semibold text-primary' : ''}`}
                >
                  Sobre
                </button>
                <button 
                  onClick={() => handleNavigation('contact')}
                  className={`text-muted-foreground hover:text-foreground transition-colors ${currentSection === 'contact' ? 'font-semibold text-primary' : ''}`}
                >
                  Contato
                </button>
                <button 
                  onClick={() => handleNavigation('form')}
                  className={`text-muted-foreground hover:text-foreground transition-colors ${currentSection === 'form' ? 'font-semibold text-primary' : ''}`}
                >
                  Formulário
                </button>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+55 85 9992-8999</span>
              </div>
              <Button 
                variant="outline"
                onClick={() => setIsUploadModalOpen(true)}
                className="mr-2"
              >
                Upload
              </Button>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
                Avaliação Gratuita
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Content Sections */}
      {currentSection === 'home' && renderHomeSection()}
      {currentSection === 'properties' && renderPropertiesSection()}
      {currentSection === 'about' && renderAboutSection()}
      {currentSection === 'contact' && renderContactSection()}
      {currentSection === 'form' && renderFormSection()}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">ALEJOC</h3>
            <p className="text-gray-400 mb-4">
              Sua presença digital está prestes a decolar
            </p>
            <p className="text-gray-400">
              &copy; 2024 ALEJOC. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>

      {/* Upload Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">Gerenciar Uploads</h2>
                <Button
                  variant="ghost"
                  onClick={() => setIsUploadModalOpen(false)}
                >
                  ✕
                </Button>
              </div>
              <UploadManager onUploadComplete={handleUploadComplete} />
            </div>
          </div>
        </div>
      )}

      {/* WhatsApp Button */}
      <WhatsAppButton phoneNumber="5585999928999" />
    </div>
  )
}

export default App
