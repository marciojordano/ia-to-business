import React, { useState } from 'react';
import { 
  Phone, 
  Clock, 
  Users, 
  TrendingUp, 
  BarChart3, 
  Calendar, 
  CheckCircle, 
  XCircle, 
  ChevronDown,
  MessageCircle,
  Globe,
  Headphones,
  Check,
  X,
  Plus,
  Minus
} from 'lucide-react';

function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    empresa: '',
    nome: '',
    email: '',
    telefone: '',
    idioma: '',
    horario: 'Manhã',
    mensagem: ''
  });

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Dados do formulário:', formData);
    alert('Merci ! Nous avons reçu votre demande de démonstration. Nous vous contacterons bientôt.');
    setFormData({
      empresa: '',
      nome: '',
      email: '',
      telefone: '',
      idioma: '',
      horario: 'Matin',
      mensagem: ''
    });
  };

  const faqData = [
    {
      question: "Et si le client préfère parler à un humain ?",
      answer: "L'IA transfère l'appel vers votre équipe en quelques secondes."
    },
    {
      question: "Ça marche dans ma langue ?",
      answer: "Oui. Nous servons en Français, Néerlandais, Espagnol et Portugais."
    },
    {
      question: "Dois-je avoir un système de réservations pour l'utiliser ?",
      answer: "Non. Nous pouvons installer le nôtre ou l'intégrer à celui que vous utilisez déjà."
    },
    {
      question: "Et si je reçois plusieurs appels en même temps ?",
      answer: "L'IA répond à tous simultanément – sans files d'attente."
    },
    {
      question: "Puis-je tester avant ?",
      answer: "Oui. Planifiez votre démonstration et voyez le système fonctionner dans votre entreprise."
    }
  ];

  return (
    <div className="min-h-screen bg-white font-system">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-[20px] border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex justify-between items-center h-[72px]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[12px] bg-gradient-to-br from-gray-50 to-gray-200 border border-gray-300/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_3px_rgba(0,0,0,0.1)] relative">
                <div className="absolute inset-[7px] rounded-[8px] bg-gradient-to-br from-gray-100 to-gray-50"></div>
              </div>
              <span className="font-semibold text-gray-900 tracking-tight text-[17px]">IA to Business</span>
            </div>
            <nav className="hidden md:flex items-center gap-[24px]">
              <a href="#solution" className="text-gray-700 text-[15px] font-medium hover:text-gray-900 transition-colors duration-200">Solution</a>
              <a href="#benefices" className="text-gray-700 text-[15px] font-medium hover:text-gray-900 transition-colors duration-200">Bénéfices</a>
              <a href="#demo" className="text-gray-700 text-[15px] font-medium hover:text-gray-900 transition-colors duration-200">Démonstration</a>
              <a href="#faq" className="text-gray-700 text-[15px] font-medium hover:text-gray-900 transition-colors duration-200">FAQ</a>
            </nav>
            <a 
              href="#demo" 
              className="inline-flex items-center justify-center gap-1 px-[16px] py-[10px] sm:px-[22px] sm:py-[12px] sm:gap-2 rounded-full font-medium text-[13px] sm:text-[15px] bg-blue-500 text-white shadow-[0_1px_3px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.24)] hover:bg-blue-600 hover:shadow-[0_3px_6px_rgba(0,0,0,0.16),0_3px_6px_rgba(0,0,0,0.23)] hover:-translate-y-[1px] active:translate-y-0 transition-all duration-200 ease-out"
            >
              <span className="hidden sm:inline">Planifier une démonstration</span>
              <span className="sm:hidden">Démonstration</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-[80px] pb-[60px]">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-16 items-center">
            <div>
              <div className="text-gray-500 text-[13px] tracking-[0.08em] uppercase font-medium mb-4">
                IA Vocale pour Réservations
              </div>
              <h1 className="text-[clamp(40px,5.5vw,64px)] leading-[1.05] font-semibold text-gray-900 tracking-[-0.02em] mb-6">
                Votre agenda complet. Votre serveur libre en salle.
              </h1>
              <p className="text-[clamp(19px,2.5vw,22px)] text-gray-600 mb-8 leading-[1.4] font-normal">
                IA to Business : Intelligence Artificielle Vocale qui répond, planifie et confirme les réservations — <strong>24 heures sur 24</strong>, <strong>7 jours sur 7</strong>.
              </p>
              <div className="flex gap-4 flex-wrap">
                <a 
                  href="#demo" 
                  className="inline-flex items-center justify-center gap-2 px-[28px] py-[16px] rounded-full font-medium text-[17px] bg-blue-500 text-white shadow-[0_2px_8px_rgba(0,0,0,0.15),0_1px_3px_rgba(0,0,0,0.2)] hover:bg-blue-600 hover:shadow-[0_4px_12px_rgba(0,0,0,0.2),0_2px_4px_rgba(0,0,0,0.25)] hover:-translate-y-[2px] active:translate-y-0 transition-all duration-250 ease-out"
                >
                  Planifier une démonstration
                </a>
                <a 
                  href="#solution" 
                  className="inline-flex items-center justify-center gap-2 px-[28px] py-[16px] rounded-full font-medium text-[17px] bg-white border border-gray-300 text-gray-700 shadow-[0_1px_3px_rgba(0,0,0,0.1),0_1px_2px_rgba(0,0,0,0.06)] hover:bg-gray-50 hover:shadow-[0_2px_6px_rgba(0,0,0,0.15),0_2px_4px_rgba(0,0,0,0.1)] hover:-translate-y-[1px] active:translate-y-0 transition-all duration-200 ease-out"
                >
                  Voir comment ça marche
                </a>
              </div>
            </div>
            <div className="flex justify-center">
              <img 
                src="https://marciojordano.com/wp-content/uploads/2025/08/iphone-upscale.png" 
                alt="iPhone mostrando IA to Business - Sistema de reservas por voz"
                className="max-w-full h-auto max-h-[600px] object-contain drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="solution" className="py-[80px] bg-gray-50/30">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-[clamp(32px,4vw,48px)] font-semibold text-gray-900 tracking-[-0.01em] mb-6 text-center">
            Qui répond au téléphone dans votre restaurant aujourd'hui ?
          </h2>
          <div className="text-gray-600 max-w-4xl mx-auto mb-12 space-y-6 text-center">
            <p className="text-[20px] font-normal">Ce n'est pas un call center.</p>
            <p className="text-[20px] font-semibold text-gray-900">C'est votre serveur.</p>
            <p className="text-[18px] mt-8">Et que se passe-t-il ?</p>
            <div className="space-y-3 mt-6">
              <p className="text-[17px]">• Il arrête de servir la table pour courir au téléphone.</p>
              <p className="text-[17px]">• Le client au téléphone abandonne sa réservation.</p>
              <p className="text-[17px]">• Le client à table s'énerve.</p>
              <p className="text-[17px]">• Et votre serveur ne fait rien correctement.</p>
            </div>
            <p className="font-semibold text-red-500 text-[18px] mt-8">Au final, vous perdez des clients en salle et des réservations au téléphone.</p>
          </div>
          
          <div className="mt-16 max-w-5xl mx-auto">
            <h3 className="text-[clamp(28px,3.5vw,40px)] font-semibold text-gray-900 mb-8 text-center tracking-[-0.01em]">💡 Avec IA to Business, cela n'arrive pas.</h3>
            <div className="flex justify-center mb-8">
              <img 
                src="https://marciojordano.com/wp-content/uploads/2025/08/IMG_3158.jpg" 
                alt="IA to Business - Sistema de atendimento inteligente para restaurantes"
                className="max-w-full h-auto max-h-[400px] object-contain drop-shadow-xl rounded-2xl"
              />
            </div>
            <p className="text-gray-600 mb-8 text-[18px] leading-[1.5] text-center max-w-3xl mx-auto">
              Notre IA Vocale répond à tous les appels de votre restaurant de manière polie, standardisée et multilingue (Français, Néerlandais, Espagnol et Portugais).
            </p>
            <div className="space-y-6 mb-10">
              <p className="text-gray-700 text-[18px] font-medium text-center">Elle gère tout le processus :</p>
              <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
                <div className="bg-white rounded-2xl p-6 shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-100">
                  <p className="text-[16px] text-gray-700"><span className="font-semibold text-blue-600">1.</span> Répond au client immédiatement.</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-100">
                  <p className="text-[16px] text-gray-700"><span className="font-semibold text-blue-600">2.</span> Confirme la disponibilité et planifie la réservation.</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-100">
                  <p className="text-[16px] text-gray-700"><span className="font-semibold text-blue-600">3.</span> Enregistre les données dans votre système ou CRM.</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-100">
                  <p className="text-[16px] text-gray-700"><span className="font-semibold text-blue-600">4.</span> Envoie des confirmations automatiques par e-mail ou WhatsApp.</p>
                </div>
              </div>
            </div>
            <p className="text-blue-600 font-semibold text-[18px] text-center">📍 Disponible 24/7 – sans pauses, sans retards, sans réservations perdues.</p>
          </div>
          
          <div className="mt-20 bg-white border border-gray-200/60 rounded-3xl p-10 shadow-[0_4px_24px_rgba(0,0,0,0.04)] max-w-5xl mx-auto">
            <h3 className="text-[24px] font-semibold text-gray-900 mb-6 text-center">Autorité et Confiance</h3>
            <p className="text-gray-600 mb-6 text-[17px] leading-[1.5] text-center">
              IA to Business a été créée par des spécialistes en automatisation pour entreprises en Europe, avec plus de 150 projets réalisés dans 8 pays.
            </p>
            <p className="text-gray-600 mb-6 text-[17px] text-center">Nous avons déjà aidé des restaurants, bistrots, cafés et bars à :</p>
            <ul className="grid md:grid-cols-2 gap-3 max-w-3xl mx-auto">
              <li className="flex gap-3 items-center text-gray-700 text-[16px]">
                <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                Réduire les coûts de service client
              </li>
              <li className="flex gap-3 items-center text-gray-700 text-[16px]">
                <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                Augmenter le taux de réservations confirmées
              </li>
              <li className="flex gap-3 items-center text-gray-700 text-[16px]">
                <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                Standardiser le service client
              </li>
              <li className="flex gap-3 items-center text-gray-700 text-[16px]">
                <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                Organiser les données clients
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefices" className="py-[80px]">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid lg:grid-cols-[1fr_0.8fr] gap-16 items-center mb-12">
            <div>
              <h2 className="text-[clamp(32px,4vw,48px)] font-semibold text-gray-900 tracking-[-0.01em] mb-6">
                De serveur surchargé à serveur libre : voyez la différence
              </h2>
              <p className="text-gray-600 max-w-3xl mb-8 text-[18px] leading-[1.5]">
                Voyez comment IA to Business transforme complètement l'exploitation de votre restaurant.
              </p>
            </div>
            <div className="bg-white border border-gray-200/60 rounded-3xl p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
              <img 
                src="https://marciojordano.com/wp-content/uploads/2025/08/IMG_3160.jpg" 
                alt="Serveur professionnel servant les clients - IA to Business libère le serveur pour se concentrer sur la salle"
                className="w-full h-72 object-cover rounded-2xl shadow-sm"
              />
            </div>
          </div>
          <div className="mt-8 bg-white border border-gray-200/60 rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200/60">
                    <th className="text-left py-6 px-6 sm:px-8 font-semibold text-gray-900 text-[18px] sm:text-[20px] bg-red-50/50">
                      <div className="flex items-center gap-2">
                        <X className="w-6 h-6 text-red-500" />
                        Avant (Chaos en salle)
                      </div>
                    </th>
                    <th className="text-left py-6 px-6 sm:px-8 font-semibold text-gray-900 text-[18px] sm:text-[20px] bg-green-50/50">
                      <div className="flex items-center gap-2">
                        <Check className="w-6 h-6 text-green-500" />
                        Après (Service parfait)
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100/60">
                    <td className="py-4 px-6 sm:px-8 text-gray-600 text-[14px] sm:text-[16px] leading-[1.4] align-top">
                      <div className="flex gap-3 items-start">
                        <X className="w-4 h-4 text-red-500 flex-shrink-0 mt-1" />
                        Serveur coincé au téléphone, laissant les clients à table attendre
                      </div>
                    </td>
                    <td className="py-4 px-6 sm:px-8 text-gray-600 text-[14px] sm:text-[16px] leading-[1.4] align-top">
                      <div className="flex gap-3 items-start">
                        <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-1" />
                        Serveur libre pour servir ceux en salle avec une attention totale
                      </div>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100/60">
                    <td className="py-4 px-6 sm:px-8 text-gray-600 text-[14px] sm:text-[16px] leading-[1.4] align-top">
                      <div className="flex gap-3 items-start">
                        <X className="w-4 h-4 text-red-500 flex-shrink-0 mt-1" />
                        Réservations perdues car le client abandonne l'appel
                      </div>
                    </td>
                    <td className="py-4 px-6 sm:px-8 text-gray-600 text-[14px] sm:text-[16px] leading-[1.4] align-top">
                      <div className="flex gap-3 items-start">
                        <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-1" />
                        Aucune réservation perdue – l'IA répond à toutes, 24/7
                      </div>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100/60">
                    <td className="py-4 px-6 sm:px-8 text-gray-600 text-[14px] sm:text-[16px] leading-[1.4] align-top">
                      <div className="flex gap-3 items-start">
                        <X className="w-4 h-4 text-red-500 flex-shrink-0 mt-1" />
                        Service irrégulier : chaque employé parle différemment
                      </div>
                    </td>
                    <td className="py-4 px-6 sm:px-8 text-gray-600 text-[14px] sm:text-[16px] leading-[1.4] align-top">
                      <div className="flex gap-3 items-start">
                        <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-1" />
                        Service standardisé, multilingue et poli
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 sm:px-8 text-gray-600 text-[14px] sm:text-[16px] leading-[1.4] align-top">
                      <div className="flex gap-3 items-start">
                        <X className="w-4 h-4 text-red-500 flex-shrink-0 mt-1" />
                        Les données clients se perdent dans les papiers et notes
                      </div>
                    </td>
                    <td className="py-4 px-6 sm:px-8 text-gray-600 text-[14px] sm:text-[16px] leading-[1.4] align-top">
                      <div className="flex gap-3 items-start">
                        <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-1" />
                        Base de données organisée et prête pour les actions marketing
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="py-[80px] bg-gray-50/30">
        <div className="max-w-6xl mx-auto px-8">
          <div className="border border-gray-200/60 rounded-[32px] p-10 bg-white shadow-[0_8px_32px_rgba(0,0,0,0.04)]">
            <h2 className="text-[clamp(32px,4vw,48px)] font-semibold text-gray-900 tracking-[-0.01em] mb-4 text-center">
              Démonstration personnalisée
            </h2>
            <p className="text-gray-600 max-w-4xl mx-auto mb-6 text-[18px] leading-[1.5] text-center">
              Découvrez exactement combien votre restaurant peut économiser et facturer en plus avec IA to Business.
            </p>
            <div className="text-gray-600 mb-8 max-w-4xl mx-auto">
              <p className="mb-4 text-[17px] font-medium text-center">Dans la démonstration, vous verrez EN DIRECT :</p>
              <ul className="space-y-2 text-center">
                <li className="text-[16px]">• Comment l'IA sert vos clients à la perfection, 24/7.</li>
                <li className="text-[16px]">• Comment elle s'intègre à votre flux de réservations en minutes.</li>
                <li className="text-[16px]">• L'impact réel qu'elle peut générer sur votre chiffre d'affaires.</li>
              </ul>
              <p className="mt-6 text-blue-600 text-[16px] text-center max-w-3xl mx-auto">💡 Chaque restaurant est unique. C'est pourquoi nous ne révélons le plan idéal pour votre entreprise qu'après avoir compris votre situation et montré la solution en fonctionnement.</p>
            </div>
            <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6 mt-8">
              <div>
                <label htmlFor="empresa" className="block text-[14px] text-gray-700 mb-2 font-medium">Nom du restaurant</label>
                <input 
                  id="empresa"
                  name="empresa"
                  type="text"
                  placeholder="Ex. : Brasserie Central"
                  value={formData.empresa}
                  onChange={handleInputChange}
                  required
                  className="w-full rounded-[16px] border border-gray-300/60 bg-white px-4 py-4 text-gray-900 text-[16px] outline-none transition-all duration-200 focus:border-blue-500 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.1)]"
                />
              </div>
              <div>
                <label htmlFor="nome" className="block text-[14px] text-gray-700 mb-2 font-medium">Votre nom</label>
                <input 
                  id="nome"
                  name="nome"
                  type="text"
                  placeholder="Ex. : Isabelle Dubois"
                  value={formData.nome}
                  onChange={handleInputChange}
                  required
                  className="w-full rounded-[16px] border border-gray-300/60 bg-white px-4 py-4 text-gray-900 text-[16px] outline-none transition-all duration-200 focus:border-blue-500 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.1)]"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-[14px] text-gray-700 mb-2 font-medium">E-mail</label>
                <input 
                  id="email"
                  name="email"
                  type="email"
                  placeholder="vous@restaurant.be"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full rounded-[16px] border border-gray-300/60 bg-white px-4 py-4 text-gray-900 text-[16px] outline-none transition-all duration-200 focus:border-blue-500 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.1)]"
                />
              </div>
              <div>
                <label htmlFor="telefone" className="block text-[14px] text-gray-700 mb-2 font-medium">Téléphone</label>
                <input 
                  id="telefone"
                  name="telefone"
                  type="tel"
                  placeholder="Ex. : +32 4 1234 5678"
                  value={formData.telefone}
                  onChange={handleInputChange}
                  required
                  className="w-full rounded-[16px] border border-gray-300/60 bg-white px-4 py-4 text-gray-900 text-[16px] outline-none transition-all duration-200 focus:border-blue-500 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.1)]"
                />
              </div>
              <div>
                <label htmlFor="idioma" className="block text-[14px] text-gray-700 mb-2 font-medium">Langue préférée</label>
                <select 
                  id="idioma"
                  name="idioma"
                  value={formData.idioma}
                  onChange={handleInputChange}
                  required
                  className="w-full rounded-[16px] border border-gray-300/60 bg-white px-4 py-4 text-gray-900 text-[16px] outline-none transition-all duration-200 focus:border-blue-500 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.1)]"
                >
                  <option value="" disabled>Sélectionnez</option>
                  <option value="Francês">Francês</option>
                  <option value="Holandês">Néerlandais</option>
                  <option value="Espanhol">Espagnol</option>
                  <option value="Português">Portugais</option>
                </select>
              </div>
              <div>
                <label htmlFor="horario" className="block text-[14px] text-gray-700 mb-2 font-medium">Meilleur moment pour vous contacter</label>
                <select 
                  id="horario"
                  name="horario"
                  value={formData.horario}
                  onChange={handleInputChange}
                  className="w-full rounded-[16px] border border-gray-300/60 bg-white px-4 py-4 text-gray-900 text-[16px] outline-none transition-all duration-200 focus:border-blue-500 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.1)]"
                >
                  <option value="Manhã">Matin</option>
                  <option value="Tarde">Après-midi</option>
                  <option value="Noite">Soir</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label htmlFor="mensagem" className="block text-[14px] text-gray-700 mb-2 font-medium">Contexte (optionnel)</label>
                <textarea 
                  id="mensagem"
                  name="mensagem"
                  placeholder="Dites-nous rapidement comment vous gérez vos réservations aujourd'hui."
                  value={formData.mensagem}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full rounded-[16px] border border-gray-300/60 bg-white px-4 py-4 text-gray-900 text-[16px] outline-none transition-all duration-200 focus:border-blue-500 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.1)] resize-vertical min-h-[120px]"
                />
                <div className="text-[14px] text-gray-500 mt-3">
                  En envoyant, vous acceptez d'être contacté(e) pour poursuivre avec la démonstration. Intégration CRM/WhatsApp disponible.
                </div>
              </div>
              <div className="md:col-span-2 flex gap-4 items-center flex-wrap justify-center mt-4">
                <button 
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-[32px] py-[18px] rounded-full font-medium text-[17px] bg-blue-500 text-white shadow-[0_2px_8px_rgba(0,0,0,0.15),0_1px_3px_rgba(0,0,0,0.2)] hover:bg-blue-600 hover:shadow-[0_4px_12px_rgba(0,0,0,0.2),0_2px_4px_rgba(0,0,0,0.25)] hover:-translate-y-[2px] active:translate-y-0 transition-all duration-250 ease-out disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  Planifier ma démonstration gratuite
                </button>
                <span className="text-[14px] text-gray-500">Sans frais. Durée moyenne : 20 minutes.</span>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-[80px] border-t border-gray-200/60">
        <div className="max-w-5xl mx-auto px-8">
          <h2 className="text-[clamp(32px,4vw,48px)] font-semibold text-gray-900 tracking-[-0.01em] mb-8 text-center">
            Questions fréquentes
          </h2>
          
          <div className="space-y-0 bg-white rounded-3xl border border-gray-200/60 shadow-[0_4px_24px_rgba(0,0,0,0.04)] overflow-hidden">
            {faqData.map((faq, index) => (
              <div key={index} className="border-b border-gray-200/60 last:border-b-0">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left py-6 px-8 bg-transparent border-0 text-[17px] font-medium cursor-pointer flex justify-between items-center text-gray-900 hover:bg-gray-50/50 transition-colors duration-200"
                  aria-expanded={openFaq === index}
                >
                  <span>{faq.question}</span>
                  {openFaq === index ? (
                    <Minus className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  ) : (
                    <Plus className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-8 pb-6 text-gray-600 text-[16px] leading-[1.5]">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 pb-28 bg-gray-50/50 border-t border-gray-200/60 text-center">
        <div className="max-w-5xl mx-auto px-8">
          <h2 className="text-[clamp(28px,4vw,44px)] font-semibold text-gray-900 mb-6 tracking-[-0.01em]">
            📞 Chaque réservation perdue, c'est de l'argent qui ne revient pas.
          </h2>
          <p className="text-gray-600 mb-8 max-w-3xl mx-auto text-[18px] leading-[1.5]">
            N'attendez pas un mois de plus pour corriger cela. Implémentez IA to Business et transformez le téléphone de votre restaurant en machine à réservations.
          </p>
          <a 
            href="#demo" 
            className="inline-flex items-center justify-center gap-2 px-[36px] py-[20px] rounded-full font-medium text-[19px] bg-blue-500 text-white shadow-[0_4px_16px_rgba(0,0,0,0.2),0_2px_8px_rgba(0,0,0,0.15)] hover:bg-blue-600 hover:shadow-[0_6px_20px_rgba(0,0,0,0.25),0_4px_12px_rgba(0,0,0,0.2)] hover:-translate-y-[3px] active:translate-y-0 transition-all duration-300 ease-out"
          >
            Je veux ma démonstration maintenant
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 text-gray-500 text-[14px] border-t border-gray-200/60 bg-white">
        <div className="max-w-7xl mx-auto px-8 flex flex-wrap items-center justify-between gap-6">
          <div>© {new Date().getFullYear()} IA to Business. Tous droits réservés.</div>
          <div className="text-[13px] text-gray-400">Design : branding blanc, gris clair et chromé — style épuré, minimaliste.</div>
        </div>
      </footer>
    </div>
  );
}

export default App;