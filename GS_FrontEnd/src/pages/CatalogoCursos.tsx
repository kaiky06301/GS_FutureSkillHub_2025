import { useState, useEffect } from 'react';
import { useCursosList } from '../hooks/useApi';
import { Curso } from '../types';

const CatalogoCursos = () => {
  const [cursos, setCursos] = useState<Curso[]>([]);
  const { fetchCursos, loading, error } = useCursosList();

  useEffect(() => {
    carregarCursos();
  }, []);

  const carregarCursos = async () => {
    try {
      const dados = await fetchCursos();
      if (dados && dados.length > 0) {
        setCursos(dados);
      } else {
        // Dados mockados para demonstração quando a API não estiver disponível
        setCursos([
          {
            id: 1,
            titulo: 'Introdução ao React',
            descricao: 'Aprenda os conceitos fundamentais do React, incluindo componentes, props e estado.',
            nivel: 'iniciante',
            duracao: 10,
            linkAcesso: 'https://react.dev/learn',
          },
          {
            id: 2,
            titulo: 'Componentes e Props',
            descricao: 'Domine a criação e reutilização de componentes React com props.',
            nivel: 'iniciante',
            duracao: 8,
            linkAcesso: 'https://react.dev/learn/passing-props-to-a-component',
          },
          {
            id: 3,
            titulo: 'TypeScript Avançado',
            descricao: 'Aprofunde-se em tipos avançados, generics e utilitários do TypeScript.',
            nivel: 'avancado',
            duracao: 15,
            linkAcesso: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html',
          },
          {
            id: 4,
            titulo: 'Hooks do React',
            descricao: 'Aprenda a usar useState, useEffect e outros hooks essenciais do React.',
            nivel: 'intermediario',
            duracao: 12,
            linkAcesso: 'https://react.dev/reference/react',
          },
          {
            id: 5,
            titulo: 'Tailwind CSS Avançado',
            descricao: 'Domine utilitários avançados e customização do Tailwind CSS.',
            nivel: 'intermediario',
            duracao: 10,
            linkAcesso: 'https://tailwindcss.com/docs',
          },
        ]);
      }
    } catch (error) {
      console.error('Erro ao carregar cursos:', error);
    }
  };

  // --- CORREÇÃO AQUI ---
  // Função robusta que detecta o nível mesmo com letras maiúsculas ou acentos
  const getNivelBadge = (nivel: string) => {
    // Converte para minúsculo para facilitar a comparação
    const texto = nivel ? nivel.toLowerCase() : '';

    if (texto.includes('iniciante')) {
      return (
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
          Iniciante
        </span>
      );
    } else if (texto.includes('intermediario') || texto.includes('intermediário')) {
      return (
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
          Intermediário
        </span>
      );
    } else if (texto.includes('avancado') || texto.includes('avançado')) {
      return (
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
          Avançado
        </span>
      );
    }
    
    // Padrão caso venha algo diferente
    return (
      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
        {nivel}
      </span>
    );
  };

  const handleVerDetalhes = (linkAcesso: string | undefined) => {
    if (linkAcesso) {
        window.open(linkAcesso, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-4">
        Catálogo de Cursos
      </h1>
      <p className="text-center text-gray-600 dark:text-gray-300 mb-12">
        Explore nossa seleção completa de cursos e desenvolva suas habilidades
      </p>

      {/* Loading State */}
      {loading && (
        <div className="text-center py-16">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 dark:border-blue-400"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-300">Carregando cursos...</p>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 p-6 rounded-lg mb-8">
          <div className="flex items-center">
            <svg className="w-6 h-6 text-yellow-600 dark:text-yellow-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <h3 className="text-lg font-semibold text-yellow-800 dark:text-yellow-200">
                Erro ao carregar cursos
              </h3>
              <p className="text-yellow-700 dark:text-yellow-300 mt-1">
                {error.message}. Exibindo dados de demonstração.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Lista de Cursos */}
      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cursos.length === 0 ? (
            <div className="col-span-full bg-gray-50 dark:bg-gray-800 p-12 rounded-lg text-center">
              <svg className="w-16 h-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <p className="text-gray-600 dark:text-gray-300 text-lg">
                Nenhum curso disponível no momento.
              </p>
            </div>
          ) : (
            cursos.map((curso) => (
              <div
                key={curso.id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden transition-transform hover:scale-105 hover:shadow-xl"
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white flex-1 pr-2">
                      {curso.titulo}
                    </h3>
                    {/* CHAMADA DA FUNÇÃO CORRIGIDA */}
                    {getNivelBadge(curso.nivel)}
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                    {curso.descricao}
                  </p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{curso.duracao} horas</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => handleVerDetalhes(curso.linkAcesso)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
                  >
                    <span>Ver Detalhes</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default CatalogoCursos;