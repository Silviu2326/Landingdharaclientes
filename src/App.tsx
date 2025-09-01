import React from 'react';
import { 
  Calendar, 
  Users, 
  MessageSquare, 
  FileText, 
  Star, 
  CreditCard, 
  Bell, 
  Settings, 
  Shield, 
  BarChart3,
  Clock,
  Link,
  CheckCircle,
  ArrowRight,
  Menu,
  X,
  Play,
  Quote,
  TrendingUp,
  Zap,
  Heart,
  Award,
  Phone,
  Mail,
  MapPin,
  HelpCircle,
  ChevronDown
} from 'lucide-react';
import logoImage from './WhatsApp_Image_2025-08-15_at_13.59.22__1_-removebg-preview.png';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const features = [
    {
      icon: Users,
      title: "Explorar terapeutas",
      description: "Filtros avanzados por especialidad, valoración, modalidad de terapia o dolencia y disponibilidad horaria.",
      color: "#8CA48F"
    },
    {
      icon: Calendar,
      title: "Mis Citas",
      description: "Gestiona tus citas de manera sencilla y organizada.",
      color: "#D58E6E"
    },
    {
      icon: MessageSquare,
      title: "Chat Seguro",
      description: "Comunicación directa y segura con tus terapeutas.",
      color: "#C9A2A6"
    },
    {
      icon: Heart,
      title: "Favoritos",
      description: "Guarda tus terapeutas preferidos para acceso rápido.",
      color: "#A2B2C2"
    },
    {
      icon: FileText,
      title: "Documentos",
      description: "Biblioteca personal de recursos y apoyo que comparten contigo tus terapeutas. También un apartado para tu diario personal, o tus notas para las sesiones.",
      color: "#8CA48F"
    },
    {
      icon: BarChart3,
      title: "Diccionario de terapias",
      description: "Glosario con información completa de cada terapia. Definiciones, origen, usos, compatibilidades y cómo es una sesión con cada terapia.",
      color: "#D58E6E"
    },
    {
      icon: Star,
      title: "Reseñas",
      description: "Opiniones verificadas de otros clientes.",
      color: "#C9A2A6"
    },
    {
      icon: CreditCard,
      title: "Historial de pagos",
      description: "Registro y gestión de pagos, facturas y transacciones.",
      color: "#A2B2C2"
    },
    {
      icon: Bell,
      title: "Notificaciones",
      description: "Alertas y recordatorios sobre citas, pagos y mensajes.",
      color: "#8CA48F"
    },
    {
      icon: Users,
      title: "Mi perfil",
      description: "Gestiona tu información personal y preferencias.",
      color: "#D58E6E"
    },
    {
      icon: Settings,
      title: "Configuración",
      description: "Personaliza tu experiencia en la plataforma.",
      color: "#C9A2A6"
    },
    {
      icon: Shield,
      title: "Centro de Ayuda",
      description: "Soporte técnico y FAQ preguntas frecuentes.",
      color: "#A2B2C2"
    },
    {
      icon: Shield,
      title: "Privacidad",
      description: "Configuración de privacidad y seguridad de datos.",
      color: "#8CA48F"
    }
  ];

  const benefits = [
    {
      title: "Gestión Completa",
      description: "Todo lo que necesitas para manejar tu práctica terapéutica en un solo lugar.",
      icon: CheckCircle
    },
    {
      title: "Comunicación Segura",
      description: "Chat integrado y sistema de notificaciones para mantener contacto con tus clientes.",
      icon: MessageSquare
    },
    {
      title: "Cobros Automatizados",
      description: "Sistema de pagos integrado para facilitar la facturación y cobros.",
      icon: CreditCard
    },
    {
      title: "Profesional Verificado",
      description: "Sistema de verificación que aumenta la confianza de tus clientes.",
      icon: Shield
    }
  ];

  const stats = [
    { number: "500+", label: "Terapeutas Activos" },
    { number: "10,000+", label: "Citas Gestionadas" },
    { number: "98%", label: "Satisfacción Cliente" },
    { number: "24/7", label: "Soporte Disponible" }
  ];

  const testimonials = [
    {
      name: "Dra. María González",
      role: "Psicóloga Clínica",
      content: "dhara ha transformado completamente mi práctica. Ahora puedo dedicar más tiempo a mis pacientes y menos a la administración.",
      rating: 5
    },
    {
      name: "Lic. Carlos Mendoza",
      role: "Terapeuta Familiar",
      content: "La facilidad de uso y las funciones integradas han hecho que mi trabajo sea mucho más eficiente. Mis clientes también lo aman.",
      rating: 5
    },
    {
      name: "Dra. Ana Rodríguez",
      role: "Psiquiatra",
      content: "El sistema de verificación profesional me ha ayudado a generar más confianza con nuevos pacientes. Excelente plataforma.",
      rating: 5
    }
  ];

  const faqs = [
    {
      question: "¿Cómo funciona Dhara?",
      answer: "Dhara es una plataforma que conecta personas con terapeutas. Encuentra la terapia alternativa que estabas buscando. Puedes buscar profesionales, agendar citas, comunicarte de forma segura y gestionar tu proceso terapéutico desde una sola aplicación."
    },
    {
      question: "¿Los terapeutas están verificados?",
      answer: "Sí. Todos los perfiles pasan por un proceso de verificación de identidad y formación. Además, podrás consultar valoraciones de otros clientes para elegir con confianza."
    },
    {
      question: "¿Es segura la comunicación en la plataforma?",
      answer: "Sí. La comunicación y gestión de datos en Dhara están protegidas con protocolos de seguridad y cifrado. Tu información personal y tus conversaciones con terapeutas permanecen privadas y seguras."
    },
    {
      question: "¿Tengo que pagar comisiones al reservar?",
      answer: "No. Tú solo pagas el precio del servicio que cada terapeuta establece según terapia. Dhara no añade comisiones ocultas."
    },
    {
      question: "¿Qué pasa si no puedo asistir a una cita?",
      answer: "La cancelación o reprogramación dependerá de la política de cada terapeuta. Lo verás claramente al reservar, y la mayoría ofrecen flexibilidad si avisas con antelación."
    },
    {
      question: "¿Qué tipo de terapias puedo encontrar en Dhara?",
      answer: "Todas. El buscador te ayudará a filtrar por zona y tipo de terapia. Si tienes dudas de cual es la mejor opción para tí, consulta el diccionario de terapias o dolencias."
    },
    {
      question: "¿Las reservas requieren pago?",
      answer: "El método de pago es determinado por cada terapeuta."
    }
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Regístrate",
      description: "Crea tu cuenta y completa tu perfil profesional en minutos"
    },
    {
      step: "2",
      title: "Configura",
      description: "Establece tu disponibilidad, precios y preferencias"
    },
    {
      step: "3",
      title: "Conecta",
      description: "Invita a tus clientes y comienza a gestionar tu práctica"
    },
    {
      step: "4",
      title: "Crece",
      description: "Utiliza nuestras herramientas para hacer crecer tu negocio"
    }
  ];

  return (
    <div className="min-h-screen gradient-bg" style={{ color: '#2D3A4A' }}>
      {/* Header */}
      <header className="relative bg-white header-shadow glass-effect sticky top-0 z-50">
        <nav className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <div className="flex-shrink-0 animate-scale-in">
                <img src={logoImage} alt="dhara" className="h-16 w-auto hover-lift" />
              </div>
            </div>
            
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#features" className="hover:opacity-70 transition-all duration-300 hover:text-green-600">Características</a>
                <a href="#how-it-works" className="hover:opacity-70 transition-all duration-300 hover:text-green-600">Cómo Funciona</a>
                <a href="#testimonials" className="hover:opacity-70 transition-all duration-300 hover:text-green-600">Testimonios</a>
                <button 
                  className="btn-primary px-6 py-2 rounded-lg text-white font-medium"
                >
                  Comenzar Ahora
                </button>
              </div>
            </div>
            
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-white shadow-lg z-50 animate-fade-in">
            <div className="px-6 py-4 space-y-4">
              <a href="#features" className="block hover:opacity-70 transition-opacity py-2">Características</a>
              <a href="#how-it-works" className="block hover:opacity-70 transition-opacity py-2">Cómo Funciona</a>
              <a href="#testimonials" className="block hover:opacity-70 transition-opacity py-2">Testimonios</a>
              <button 
                className="btn-primary w-full px-6 py-2 rounded-lg text-white font-medium"
              >
                Comenzar Ahora
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          
          
          <h2 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Descubre, conecta y vive tu{' '}
            <span className="text-gradient">salud integral</span>
          </h2>
          <p className="text-lg leading-8 mb-10 opacity-80 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Permítete, experimentar la salud de otra manera. Explora terapias naturales que nutren tu cuerpo, mente y alma, conecta con profesionales cerca de ti y disfruta de una búsqueda sencilla y sin ruido. En Dhara App, tu salud y tu conexión interior se encuentran en un mismo lugar.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <button 
              className="btn-primary px-8 py-4 rounded-lg text-white font-medium text-lg flex items-center justify-center gap-2"
            >
              Empieza aquí
              <ArrowRight size={20} className="icon-container" />
            </button>
            <button 
              className="px-8 py-4 rounded-lg font-medium text-lg border-2 hover:opacity-70 transition-all duration-300 flex items-center justify-center gap-2 hover-lift"
              style={{ borderColor: '#A2B2C2', color: '#2D3A4A' }}
            >
              <Play size={20} className="icon-container" />
              Ver Demo
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-3xl font-bold mb-2 stat-number">
                  {stat.number}
                </div>
                <div className="text-sm opacity-70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16 animate-fade-in-up">
            <h3 className="text-3xl font-bold mb-4">Cómo funciona Dhara</h3>
            <p className="text-lg opacity-80 max-w-2xl mx-auto">
              Comienza tu búsqueda, y encuentra tu solución.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((step, index) => (
              <div key={index} className="text-center animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold text-white hover-lift icon-container"
                  style={{ backgroundColor: '#8CA48F' }}
                >
                  {step.step}
                </div>
                <h4 className="text-xl font-semibold mb-3">{step.title}</h4>
                <p className="opacity-70 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16 animate-fade-in-up">
            <h3 className="text-3xl font-bold mb-4">Todo lo que necesitas para tu práctica</h3>
            <p className="text-lg opacity-80 max-w-2xl mx-auto">
              Una suite completa de herramientas diseñadas específicamente para terapeutas profesionales
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={index} 
                  className="p-6 rounded-xl shadow-sm card-hover gradient-card animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div 
                    className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 icon-container"
                    style={{ backgroundColor: `${feature.color}15` }}
                  >
                    <Icon size={24} style={{ color: feature.color }} />
                  </div>
                  <h4 className="text-xl font-semibold mb-3">{feature.title}</h4>
                  <p className="opacity-70 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-24 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16 animate-fade-in-up">
            <h3 className="text-3xl font-bold mb-4">¿Por qué elegir dhara?</h3>
            <p className="text-lg opacity-80 max-w-2xl mx-auto">
              Diseñado por terapeutas, para terapeutas. Entendemos tus necesidades.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="text-center animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 hover-lift icon-container"
                    style={{ backgroundColor: '#8CA48F' }}
                  >
                    <Icon size={28} color="white" />
                  </div>
                  <h4 className="text-xl font-semibold mb-3">{benefit.title}</h4>
                  <p className="opacity-70 leading-relaxed">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16 animate-fade-in-up">
            <h3 className="text-3xl font-bold mb-4">Lo que dicen de Dhara</h3>
            <p className="text-lg opacity-80 max-w-2xl mx-auto">
              Descubre cómo las personas han transformado su bienestar.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="p-6 rounded-xl shadow-sm testimonial-card card-hover animate-fade-in-up"
                style={{ backgroundColor: '#F3EEE9', animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center mb-4">
                  <Quote size={24} style={{ color: '#8CA48F' }} className="mr-2 icon-container" />
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="#8CA48F" color="#8CA48F" />
                    ))}
                  </div>
                </div>
                <p className="mb-4 leading-relaxed opacity-80">"{testimonial.content}"</p>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm opacity-60">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-16 animate-fade-in-up">
            <h3 className="text-3xl font-bold mb-4">Preguntas frecuentes</h3>
            <p className="text-lg opacity-80 max-w-2xl mx-auto">
              Resolvemos las dudas más comunes sobre nuestra plataforma
            </p>
          </div>
          
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="p-6 rounded-xl shadow-sm border border-gray-100 faq-item gradient-card animate-fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex items-start">
                  <HelpCircle size={24} style={{ color: '#8CA48F' }} className="mr-4 mt-1 flex-shrink-0 icon-container" />
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold mb-3" style={{ color: '#2D3A4A' }}>
                      {faq.question}
                    </h4>
                    <p className="opacity-80 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-4xl text-center">
          <div className="flex items-center justify-center mb-6 animate-fade-in-up">
            <Heart size={32} style={{ color: '#8CA48F' }} className="mr-3 icon-container" />
            <TrendingUp size={32} style={{ color: '#D58E6E' }} className="mr-3 icon-container" />
            <Award size={32} style={{ color: '#C9A2A6' }} className="icon-container" />
          </div>
          
          <h3 className="text-3xl font-bold mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Encuentra tu bienestar. El momento es ahora.
          </h3>
          <p className="text-lg opacity-80 mb-10 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Únete a las personas que ya han encontrado el apoyo profesional que necesitan con Dhara. Comienza tu búsqueda hoy mismo.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <button 
              className="btn-primary px-8 py-4 rounded-lg text-white font-medium text-lg flex items-center gap-2"
            >
              Comenzar Prueba Gratuita
              <ArrowRight size={20} className="icon-container" />
            </button>
            <div className="text-sm opacity-60">
              No se requiere tarjeta de crédito • Configuración en 5 minutos
            </div>
          </div>
        </div>
      </section>

      {/* Companies Section */}
      <section className="py-16 px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12 animate-fade-in-up">
            <h3 className="text-2xl font-bold mb-4">Empresas que confían en Dhara para el bienestar de sus personas</h3>
            <p className="text-lg opacity-80 max-w-3xl mx-auto">
              Se plantea la opción de crear códigos promocionales para trabajadores de empresas. 
              La empresa compra bonos de € que se transforman en descuentos a su personal.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-60">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="flex items-center justify-center h-16 bg-gray-100 rounded-lg hover-lift animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <span className="text-sm font-medium">Empresa {index + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 lg:px-8 border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
            <div className="md:col-span-2 animate-fade-in-up">
              <h4 className="text-2xl font-bold mb-4 text-gradient">dhara</h4>
              <p className="opacity-70 text-sm leading-relaxed mb-6">
                Dhara es la plataforma líder que conecta personas con terapeutas certificados. Tu bienestar es nuestra prioridad.
              </p>
              <div className="flex space-x-4">
                <div className="flex items-center text-sm opacity-70">
                  <Phone size={16} className="mr-2 icon-container" />
                  +1 (555) 123-4567
                </div>
              </div>
              <div className="flex items-center text-sm opacity-70 mt-2">
                <Mail size={16} className="mr-2 icon-container" />
                hola@dhara.com
              </div>
            </div>
            
            <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <h5 className="font-semibold mb-4">Producto</h5>
              <ul className="space-y-2 text-sm opacity-70">
                <li><a href="#" className="hover:opacity-100 transition-opacity">Características</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Precios</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Integraciones</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Seguridad</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">API</a></li>
              </ul>
            </div>
            
            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <h5 className="font-semibold mb-4">Soporte</h5>
              <ul className="space-y-2 text-sm opacity-70">
                <li><a href="#" className="hover:opacity-100 transition-opacity">Centro de Ayuda</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Documentación</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Contacto</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Estado del Sistema</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Capacitación</a></li>
              </ul>
            </div>
            
            <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <h5 className="font-semibold mb-4">Empresa</h5>
              <ul className="space-y-2 text-sm opacity-70">
                <li><a href="#" className="hover:opacity-100 transition-opacity">Acerca de</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Blog</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Carreras</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Privacidad</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Términos</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="text-sm opacity-60 mb-4 md:mb-0">
              © 2024 dhara. Todos los derechos reservados.
            </div>
            <div className="flex items-center space-x-6 text-sm opacity-60">
              <span>Hecho con</span>
              <Heart size={16} style={{ color: '#8CA48F' }} className="icon-container" />
              <span>para terapeutas</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;