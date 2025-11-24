// Interface para Integrantes
export interface Integrantes {
  nome: string;
  rm: number;
  turma: string;
  fotoUrl: string;
  githubUrl: string;
  linkedinUrl: string;
}

// UnionType para Nível de Classificação
export type NivelClassificacao = 'iniciante' | 'intermediario' | 'avancado';

// IntersectionType combinando Integrantes com Classificação
export interface Classificacao {
  classificacao: NivelClassificacao;
}

export type EstudanteComClassificacao = Integrantes & Classificacao;

// Tipos para Trilhas de Aprendizado
export interface Trilha {
  id: number;
  titulo: string;
  descricao: string;
  nivel: NivelClassificacao;
  duracao: number;
  cursos: Curso[];
}

// Tipos para Cursos
export interface Curso {
  id?: number;
  titulo: string;
  descricao: string;
  nivel: NivelClassificacao;
  duracao: number;
  trilhaId?: number;
  linkAcesso: string;
}

// Tipo para o Tema
export type Tema = 'light' | 'dark';

