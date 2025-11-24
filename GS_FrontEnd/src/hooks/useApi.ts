import { useState, useCallback } from 'react';
import { Curso, Trilha } from '../types';

// Apontando para o seu servidor Java local :)
const API_BASE_URL = 'http://localhost:8080/futureskill';

interface ApiError {
  message: string;
  status?: number;
}

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  const get = useCallback(async <T>(endpoint: string): Promise<T | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Erro na requisição: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data as T;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro desconhecido';
      setError({ message: errorMessage });
      console.error('Erro na requisição GET:', err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const post = useCallback(async <T>(endpoint: string, body: unknown): Promise<T | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        throw new Error(`Erro na requisição: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data as T;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro desconhecido';
      setError({ message: errorMessage });
      console.error('Erro na requisição POST:', err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const put = useCallback(async <T>(endpoint: string, body: unknown): Promise<T | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        throw new Error(`Erro na requisição: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data as T;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro desconhecido';
      setError({ message: errorMessage });
      console.error('Erro na requisição PUT:', err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const del = useCallback(async (endpoint: string): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Erro na requisição: ${response.status} ${response.statusText}`);
      }

      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro desconhecido';
      setError({ message: errorMessage });
      console.error('Erro na requisição DELETE:', err);
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  return { get, post, put, del, loading, error };
};

// Hook específico para trilhas
export const useTrilhas = () => {
  const { get, loading, error } = useApi();

  const fetchTrilhas = useCallback(async (): Promise<Trilha[]> => {
    const data = await get<Trilha[]>('/trilhas');
    return data || [];
  }, [get]);

  return { fetchTrilhas, loading, error };
};

// Hook específico para cursos
export const useCursos = () => {
  const { post, loading, error } = useApi();

  const criarCurso = useCallback(async (curso: Curso): Promise<Curso | null> => {
    const data = await post<Curso>('/cursos', curso);
    return data;
  }, [post]);

  return { criarCurso, loading, error };
};

// Hook específico para listar cursos
export const useCursosList = () => {
  const { get, loading, error } = useApi();

  const fetchCursos = useCallback(async (): Promise<Curso[]> => {
    const data = await get<Curso[]>('/cursos');
    return data || [];
  }, [get]);

  return { fetchCursos, loading, error };
};