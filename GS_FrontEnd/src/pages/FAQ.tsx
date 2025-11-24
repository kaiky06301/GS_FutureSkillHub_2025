import { useState } from 'react';

interface FAQItem {
  pergunta: string;
  resposta: string;
}

const faqs: FAQItem[] = [
  {
    pergunta: 'O que é o FutureSkill Hub?',
    resposta: 'O FutureSkill Hub é uma plataforma de aprendizado online que oferece trilhas de aprendizado personalizadas para desenvolvimento de habilidades em tecnologia. Nossa plataforma permite que estudantes aprendam no seu próprio ritmo através de cursos estruturados.',
  },
  {
    pergunta: 'Como posso começar a usar a plataforma?',
    resposta: 'Para começar, basta acessar a página do Dashboard e explorar as trilhas de aprendizado disponíveis. Você pode escolher uma trilha baseada no seu nível de conhecimento (iniciante, intermediário ou avançado) e começar seus estudos imediatamente.',
  },
  {
    pergunta: 'Os cursos são gratuitos?',
    resposta: 'Sim, atualmente todos os cursos e trilhas disponíveis no FutureSkill Hub são gratuitos. Nosso objetivo é tornar a educação em tecnologia acessível para todos.',
  },
  {
    pergunta: 'Como funciona o sistema de trilhas?',
    resposta: 'As trilhas são sequências de cursos organizados por tema e nível de dificuldade. Cada trilha é projetada para guiar você desde os conceitos básicos até tópicos mais avançados, permitindo um aprendizado progressivo e estruturado.',
  },
  {
    pergunta: 'Posso acompanhar meu progresso?',
    resposta: 'Sim! No Dashboard você pode visualizar todas as trilhas que está cursando, ver seu progresso em cada uma delas e acompanhar os cursos que já completou. O sistema mantém um registro completo do seu desenvolvimento.',
  },
  {
    pergunta: 'A plataforma funciona em dispositivos móveis?',
    resposta: 'Sim, o FutureSkill Hub é totalmente responsivo e funciona perfeitamente em smartphones, tablets e desktops. Você pode estudar de qualquer lugar, a qualquer hora.',
  },
  {
    pergunta: 'Como posso entrar em contato com a equipe?',
    resposta: 'Você pode entrar em contato conosco através da página de Integrantes, onde encontrará os links para LinkedIn e GitHub de cada membro da equipe. Estamos sempre abertos a feedback e sugestões!',
  },
  {
    pergunta: 'O que fazer se encontrar um erro na plataforma?',
    resposta: 'Se você encontrar algum erro ou problema técnico, por favor, entre em contato com nossa equipe através dos links disponíveis na página de Integrantes. Faremos o possível para resolver o problema o mais rápido possível.',
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
        Perguntas Frequentes (FAQ)
      </h1>
      
      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <span className="font-semibold text-gray-900 dark:text-white">
                {faq.pergunta}
              </span>
              <svg
                className={`w-5 h-5 text-gray-500 dark:text-gray-400 transition-transform ${
                  openIndex === index ? 'transform rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {openIndex === index && (
              <div className="px-6 py-4 bg-gray-50 dark:bg-gray-700">
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {faq.resposta}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
      
      <div className="mt-12 text-center">
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Não encontrou a resposta que procurava?
        </p>
        <a
          href="/integrantes"
          className="text-blue-600 dark:text-blue-400 hover:underline font-semibold"
        >
          Entre em contato com nossa equipe
        </a>
      </div>
    </div>
  );
};

export default FAQ;

