package br.com.fiap.model;

import br.com.fiap.exception.RegraDeNegocioException;

/**
 * Representa um Objeto de Transferência (TO) para a entidade Curso.
 * * @author Equipe FutureSkill Hub
 * @version 1.0
 */
public class CursoTO {

    private Long codigo;
    private String titulo;
    private String nivel;
    private Double duracao; // Em horas
    private String linkAcesso; // URL para o conteúdo

    // Construtor Vazio (Obrigatório para o padrão JavaBean)
    public CursoTO() {
    }

    // Construtor com Parâmetros
    public CursoTO(Long codigo, String titulo, String nivel, Double duracao, String linkAcesso)
            throws RegraDeNegocioException {
        this.codigo = codigo;
        this.titulo = titulo;
        this.nivel = nivel;
        // O construtor chama o setter para garantir a validação imediata
        this.setDuracao(duracao);
        this.setLinkAcesso(linkAcesso);
    }

    // --- GETTERS ---
    public Long getCodigo() {
        return codigo;
    }

    public String getTitulo() {
        return titulo;
    }

    public String getNivel() {
        return nivel;
    }

    public Double getDuracao() {
        return duracao;
    }

    public String getLinkAcesso() {
        return linkAcesso;
    }

    // --- SETTERS (com Validação/Regras de Negócio) ---
    public void setCodigo(Long codigo) {
        this.codigo = codigo;
    }

    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }

    public void setNivel(String nivel) {
        this.nivel = nivel;
    }

    /**
     * Define a duração do curso, validando se é um valor positivo.
     * @param duracao A duração do curso em horas.
     * @throws RegraDeNegocioException Se a duração for menor ou igual a zero.
     */
    public void setDuracao(Double duracao) throws RegraDeNegocioException {
        if (duracao == null || duracao <= 0) {
            throw new RegraDeNegocioException("A duração do curso deve ser um valor positivo em horas.");
        }
        this.duracao = duracao;
    }

    /**
     * Define o link de acesso, validando se o campo não está vazio.
     * @param linkAcesso A URL para o conteúdo do curso.
     * @throws RegraDeNegocioException Se o link de acesso estiver vazio.
     */
    public void setLinkAcesso(String linkAcesso) throws RegraDeNegocioException {
        if (linkAcesso == null || linkAcesso.trim().isEmpty()) {
            throw new RegraDeNegocioException("O link de acesso ao conteúdo é obrigatório.");
        }
        this.linkAcesso = linkAcesso;
    }
}