import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
          Bem-vindo ao <span className="text-blue-600 dark:text-blue-400">FutureSkill Hub</span>
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
          Desenvolva suas habilidades e trilhe seu caminho para o futuro da tecnologia.
          Explore trilhas de aprendizado personalizadas e alcance seus objetivos.
        </p>
        <div className="flex justify-center space-x-4">
          <Link
            to="/dashboard"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors shadow-lg"
          >
            Começar Agora
          </Link>
          <Link
            to="/sobre"
            className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-semibold py-3 px-8 rounded-lg transition-colors"
          >
            Saiba Mais
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
          <div className="text-blue-600 dark:text-blue-400 text-4xl mb-4">🎯</div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Trilhas Personalizadas
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            Aprenda no seu próprio ritmo com trilhas de aprendizado adaptadas ao seu nível.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
          <div className="text-blue-600 dark:text-blue-400 text-4xl mb-4">📚</div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Cursos Diversificados
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            Explore uma ampla variedade de cursos desde iniciante até avançado.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
          <div className="text-blue-600 dark:text-blue-400 text-4xl mb-4">🚀</div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Acompanhe seu Progresso
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            Monitore seu desenvolvimento e conquiste certificados ao completar trilhas.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;

