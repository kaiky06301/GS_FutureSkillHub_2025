package br.com.fiap.exception;

/**
 * Exceção personalizada para tratar erros de regras de negócio na aplicação.
 * * @author Equipe FutureSkill Hub
 * @version 1.0
 */
public class RegraDeNegocioException extends Exception {

    /**
     * Construtor que recebe a mensagem de erro.
     * @param message A mensagem detalhada da regra de negócio violada.
     */
    public RegraDeNegocioException(String message) {
        super(message);
    }
}