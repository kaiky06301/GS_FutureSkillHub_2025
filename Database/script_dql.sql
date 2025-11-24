-- ==========================================================
-- 3. DQL - CONSULTAS (SELECTS) - FIAP GLOBAL SOLUTION
-- ==========================================================

-- 1. Consulta simples com ORDER BY (Listar alunos em ordem alfabética)
SELECT * FROM DDD_ALUNOS ORDER BY NOME ASC;

-- 2. Consulta com JOIN (Relatório de Alunos, Cursos e Status de Matrícula)
SELECT A.NOME AS ALUNO, C.TITULO AS CURSO, M.STATUS, M.DATA_MATRICULA
FROM DDD_MATRICULAS M
JOIN DDD_ALUNOS A ON M.ID_ALUNO = A.ID_ALUNO
JOIN DDD_CURSOS C ON M.ID_CURSO = C.CODIGO
ORDER BY A.NOME;

-- 3. Consulta com Função de Grupo (Contagem de alunos por Categoria/Status)
SELECT STATUS, COUNT(*) AS TOTAL_ALUNOS
FROM DDD_MATRICULAS
GROUP BY STATUS;

-- 4. Consulta com GROUP BY, HAVING e JOIN (Cursos populares com mais de 1 aluno)
SELECT C.TITULO, COUNT(M.ID_MATRICULA) AS TOTAL_MATRICULAS
FROM DDD_MATRICULAS M
JOIN DDD_CURSOS C ON M.ID_CURSO = C.CODIGO
GROUP BY C.TITULO
HAVING COUNT(M.ID_MATRICULA) >= 1
ORDER BY TOTAL_MATRICULAS DESC;