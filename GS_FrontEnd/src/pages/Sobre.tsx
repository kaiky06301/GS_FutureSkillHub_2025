const Sobre = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-8">
          Sobre o FutureSkill Hub
        </h1>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Nossa Missão
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
            O FutureSkill Hub é uma plataforma inovadora desenvolvida para capacitar estudantes 
            e profissionais a desenvolverem habilidades essenciais para o futuro da tecnologia. 
            Nossa missão é fornecer uma experiência de aprendizado personalizada, acessível e 
            eficaz, através de trilhas de aprendizado cuidadosamente estruturadas.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            O que Oferecemos
          </h2>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2 mb-6">
            <li>Trilhas de aprendizado personalizadas para diferentes níveis (iniciante, intermediário e avançado)</li>
            <li>Cursos diversificados cobrindo as principais tecnologias e frameworks</li>
            <li>Acompanhamento de progresso em tempo real</li>
            <li>Interface intuitiva e responsiva para aprendizado em qualquer dispositivo</li>
            <li>Suporte a modo escuro para uma experiência visual confortável</li>
          </ul>
          
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Tecnologias Utilizadas
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            Esta plataforma foi desenvolvida utilizando as mais modernas tecnologias web:
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg text-center">
              <p className="font-semibold text-blue-600 dark:text-blue-400">React</p>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg text-center">
              <p className="font-semibold text-blue-600 dark:text-blue-400">TypeScript</p>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg text-center">
              <p className="font-semibold text-blue-600 dark:text-blue-400">Vite</p>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg text-center">
              <p className="font-semibold text-blue-600 dark:text-blue-400">Tailwind CSS</p>
            </div>
          </div>
        </div>
        
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Nossa Equipe
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            O FutureSkill Hub foi desenvolvido por uma equipe dedicada de estudantes da turma 1TDSB, 
            comprometidos em criar uma solução educacional de alta qualidade. Conheça nossa equipe 
            na página de <a href="/integrantes" className="text-blue-600 dark:text-blue-400 hover:underline">Integrantes</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Sobre;

