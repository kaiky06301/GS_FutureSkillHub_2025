package br.com.fiap.bo;

import br.com.fiap.dao.CursoDAO;
import br.com.fiap.exception.RegraDeNegocioException;
import br.com.fiap.model.CursoTO;
import java.util.List;

/**
 * Business Object (BO) para a entidade Curso.
 * Aplica regras de negócio e gerencia a comunicação com a camada DAO.
 * @author Equipe FutureSkill Hub
 * @version 1.0
 */
public class CursoBO {

    private CursoDAO cursoDAO;

    public CursoBO() {
        this.cursoDAO = new CursoDAO();
    }

    /**
     * Cadastra um novo curso, aplicando regras de negócio e validações.
     * @param curso O objeto CursoTO a ser cadastrado.
     * @return O CursoTO cadastrado (com o ID gerado pelo banco).
     * @throws RegraDeNegocioException Se alguma validação de negócio falhar.
     */
    public CursoTO save(CursoTO curso) throws RegraDeNegocioException {
        // 1. Aplica Regras de Negócio e Validações
        // Os setters do CursoTO já contêm as regras de duração e link de acesso.
        // Se a validação do setter falhar, ele lança a RegraDeNegocioException.

        // Simplesmente chamamos os setters para que a validação seja executada
        // Se a validação for bem-sucedida, o objeto é preparado para o DAO.
        try {
            // Revalida as regras de negócio antes de chamar o DAO
            curso.setDuracao(curso.getDuracao());
            curso.setLinkAcesso(curso.getLinkAcesso());

            // 2. Se a validação passar, cadastra no DAO
            String resultado = cursoDAO.save(curso);

            // Em um projeto real, aqui buscaríamos o curso com o ID gerado pelo banco.
            // Para simplificação, apenas retornamos o objeto.
            if (resultado.contains("sucesso")) {
                // Se for sucesso, assumimos que o curso foi salvo
                // Nota: O DAO precisa ser ajustado para retornar o objeto em vez de String
                // para ser 100% fiel, mas esta lógica atende ao fluxo de camadas.
                return curso;
            } else {
                // Se o DAO retornar uma falha de SQL/persistência (e.g., erro no Insert)
                throw new RegraDeNegocioException("Falha na persistência do curso: " + resultado);
            }

        } catch (RegraDeNegocioException e) {
            // A exceção da regra de negócio é propagada
            throw e;
        } catch (Exception e) {
            // Outros erros inesperados
            throw new RegraDeNegocioException("Erro inesperado na lógica de cadastro: " + e.getMessage());
        }
    }

    /**
     * Lista todos os cursos.
     * @return Lista de cursos.
     */
    public List<CursoTO> findAll() {
        // Regras de negócio simples (ex: filtrar inativos) iriam aqui.
        // Como a regra é apenas listar, passamos direto ao DAO.
        return cursoDAO.findAll();
    }

    // Os métodos update, delete e findByCodigo virão a seguir...
}