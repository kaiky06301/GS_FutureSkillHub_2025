import { useState, useEffect } from 'react';
import { useTrilhas, useCursos } from '../hooks/useApi';
import { Trilha, Curso, NivelClassificacao } from '../types';

const Dashboard = () => {
  const [trilhas, setTrilhas] = useState<Trilha[]>([]);
  const [novoCurso, setNovoCurso] = useState<Omit<Curso, 'id'>>({
    titulo: '',
    descricao: '',
    nivel: 'iniciante',
    duracao: 0,
    linkAcesso: '',
  });
  const [mensagem, setMensagem] = useState<string>('');
  const [tipoMensagem, setTipoMensagem] = useState<'success' | 'error'>('success');
  const [trilhaExpandida, setTrilhaExpandida] = useState<number | null>(null);

  const { fetchTrilhas, loading: loadingTrilhas, error: errorTrilhas } = useTrilhas();
  const { criarCurso, loading: loadingCurso, error: errorCurso } = useCursos();

  useEffect(() => {
    carregarTrilhas();
  }, []);

  const carregarTrilhas = async () => {
    try {
      const dados = await fetchTrilhas();
      if (dados && dados.length > 0) {
        setTrilhas(dados);
      } else {
        // Dados mockados para demonstração quando a API não estiver disponível
        setTrilhas([
          {
            id: 1,
            titulo: 'Fundamentos de React',
            descricao: 'Aprenda os conceitos básicos do React',
            nivel: 'iniciante',
            duracao: 40,
            cursos: [
              {
                id: 1,
                titulo: 'Introdução ao React',
                descricao: 'Primeiros passos com React',
                nivel: 'iniciante',
                duracao: 10,
                linkAcesso: 'https://react.dev/learn',
              },
              {
                id: 2,
                titulo: 'Componentes e Props',
                descricao: 'Aprendendo sobre componentes',
                nivel: 'iniciante',
                duracao: 8,
                linkAcesso: 'https://react.dev/learn/passing-props-to-a-component',
              },
            ],
          },
          {
            id: 2,
            titulo: 'TypeScript Avançado',
            descricao: 'Domine TypeScript para desenvolvimento profissional',
            nivel: 'avancado',
            duracao: 60,
            cursos: [
              {
                id: 3,
                titulo: 'Tipos Avançados',
                descricao: 'Aprofunde-se em tipos TypeScript',
                nivel: 'avancado',
                duracao: 15,
                linkAcesso: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
              },
            ],
          },
        ]);
      }
    } catch (error) {
      console.error('Erro ao carregar trilhas:', error);
      setMensagem('Erro ao carregar trilhas. Usando dados de demonstração.');
      setTipoMensagem('error');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMensagem('');

    try {
      const cursoCriado = await criarCurso(novoCurso);
      if (cursoCriado) {
        setMensagem('Curso criado com sucesso!');
        setTipoMensagem('success');
        setNovoCurso({
          titulo: '',
          descricao: '',
          nivel: 'iniciante',
          duracao: 0,
          linkAcesso: '',
        });
      } else {
        // Simulação de sucesso quando a API não estiver disponível
        setMensagem('Curso criado com sucesso! (Simulado - API não disponível)');
        setTipoMensagem('success');
        setNovoCurso({
          titulo: '',
          descricao: '',
          nivel: 'iniciante',
          duracao: 0,
          linkAcesso: '',
        });
      }
    } catch (error) {
      setMensagem('Erro ao criar curso. Por favor, tente novamente.');
      setTipoMensagem('error');
    }
  };

  const getNivelBadge = (nivel: NivelClassificacao) => {
    const cores = {
      iniciante: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      intermediario: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      avancado: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${cores[nivel]}`}>
        {nivel.charAt(0).toUpperCase() + nivel.slice(1)}
      </span>
    );
  };

  const toggleTrilha = (trilhaId: number) => {
    setTrilhaExpandida(trilhaExpandida === trilhaId ? null : trilhaId);
  };

  const handleContinuarCurso = (linkAcesso: string) => {
    window.open(linkAcesso, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
        Dashboard do Estudante
      </h1>

      {mensagem && (
        <div
          className={`mb-6 p-4 rounded-lg ${
            tipoMensagem === 'success'
              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
              : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
          }`}
        >
          {mensagem}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Seção de Trilhas */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            Minhas Trilhas de Aprendizado
          </h2>

          {loadingTrilhas ? (
            <div className="text-center py-8">
              <p className="text-gray-600 dark:text-gray-300">Carregando trilhas...</p>
            </div>
          ) : errorTrilhas ? (
            <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
              <p className="text-yellow-800 dark:text-yellow-200">
                {errorTrilhas.message}. Exibindo dados de demonstração.
              </p>
            </div>
          ) : null}

          <div className="space-y-4">
            {trilhas.length === 0 ? (
              <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg text-center">
                <p className="text-gray-600 dark:text-gray-300">
                  Nenhuma trilha disponível no momento.
                </p>
              </div>
            ) : (
              trilhas.map((trilha) => (
                <div
                  key={trilha.id}
                  className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                        {trilha.titulo}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        {trilha.descricao}
                      </p>
                    </div>
                    {getNivelBadge(trilha.nivel)}
                  </div>
                  
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      Duração: {trilha.duracao} horas
                    </span>
                    <button
                      onClick={() => toggleTrilha(trilha.id)}
                      className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                    >
                      <span>{trilhaExpandida === trilha.id ? 'Ocultar Cursos' : 'Ver Cursos'}</span>
                      <svg
                        className={`w-5 h-5 transition-transform ${
                          trilhaExpandida === trilha.id ? 'transform rotate-180' : ''
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  </div>

                  {/* Lista de Cursos (Acordeon) */}
                  {trilhaExpandida === trilha.id && (
                    <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                      {trilha.cursos && trilha.cursos.length > 0 ? (
                        <div className="space-y-3">
                          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                            Cursos ({trilha.cursos.length})
                          </h4>
                          {trilha.cursos.map((curso) => (
                            <div
                              key={curso.id}
                              className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg"
                            >
                              <div className="flex justify-between items-start mb-2">
                                <div className="flex-1">
                                  <h5 className="font-semibold text-gray-900 dark:text-white">
                                    {curso.titulo}
                                  </h5>
                                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                                    {curso.descricao}
                                  </p>
                                </div>
                                {getNivelBadge(curso.nivel)}
                              </div>
                              <div className="flex justify-between items-center mt-3">
                                <span className="text-xs text-gray-500 dark:text-gray-400">
                                  {curso.duracao} horas
                                </span>
                                <button
                                  onClick={() => handleContinuarCurso(curso.linkAcesso)}
                                  className="px-4 py-2 rounded-lg transition-colors text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white"
                                >
                                  Continuar
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-gray-500 dark:text-gray-400 text-sm text-center py-4">
                          Nenhum curso disponível nesta trilha.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Formulário de Novo Curso */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            Adicionar Novo Curso
          </h2>

          <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Título do Curso
              </label>
              <input
                type="text"
                value={novoCurso.titulo}
                onChange={(e) => setNovoCurso({ ...novoCurso, titulo: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Descrição
              </label>
              <textarea
                value={novoCurso.descricao}
                onChange={(e) => setNovoCurso({ ...novoCurso, descricao: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={4}
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Nível
              </label>
              <select
                value={novoCurso.nivel}
                onChange={(e) =>
                  setNovoCurso({ ...novoCurso, nivel: e.target.value as NivelClassificacao })
                }
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="iniciante">Iniciante</option>
                <option value="intermediario">Intermediário</option>
                <option value="avancado">Avançado</option>
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Duração (horas)
              </label>
              <input
                type="number"
                value={novoCurso.duracao}
                onChange={(e) =>
                  setNovoCurso({ ...novoCurso, duracao: parseInt(e.target.value) || 0 })
                }
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="1"
                required
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Link de Acesso (URL) <span className="text-red-500">*</span>
              </label>
              <input
                type="url"
                value={novoCurso.linkAcesso}
                onChange={(e) =>
                  setNovoCurso({ ...novoCurso, linkAcesso: e.target.value })
                }
                placeholder="https://exemplo.com/curso"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                URL para acessar o curso (obrigatório)
              </p>
            </div>

            <button
              type="submit"
              disabled={loadingCurso}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              {loadingCurso ? 'Criando...' : 'Criar Curso'}
            </button>

            {errorCurso && (
              <div className="mt-4 p-3 bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200 rounded-lg text-sm">
                {errorCurso.message}
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

