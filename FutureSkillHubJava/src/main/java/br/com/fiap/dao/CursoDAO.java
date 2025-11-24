package br.com.fiap.dao;

import br.com.fiap.model.CursoTO;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

/**
 * Data Access Object para a entidade Curso.
 * Gerencia as operações CRUD com a tabela DDD_CURSOS no Oracle.
 * @author Equipe FutureSkill Hub
 * @version 1.0
 */
public class CursoDAO {

    /**
     * Insere um novo curso na tabela DDD_CURSOS.
     * @param curso O objeto CursoTO com os dados a serem cadastrados.
     * @return String de sucesso ou erro.
     */
    public String save(CursoTO curso) {
        // Usa o auto-incremento, portanto, não incluímos CODIGO no INSERT
        String sql = "INSERT INTO DDD_CURSOS (TITULO, NIVEL, DURACAO, LINK_ACESSO) VALUES (?, ?, ?, ?)";

        // Usamos try-with-resources para fechar automaticamente o PreparedStatement
        try (Connection con = ConnectionFactory.abrirConexao();
             PreparedStatement ps = con.prepareStatement(sql)) {

            // Mapeamento dos atributos do objeto para os ? do SQL
            ps.setString(1, curso.getTitulo());
            ps.setString(2, curso.getNivel());
            ps.setDouble(3, curso.getDuracao());
            ps.setString(4, curso.getLinkAcesso());

            if (ps.executeUpdate() > 0) {
                return "Curso '" + curso.getTitulo() + "' inserido com sucesso.";
            } else {
                return "Erro ao inserir o curso.";
            }
        } catch (SQLException e) {
            // Captura erros de SQL (Chave duplicada, NOT NULL, etc.)
            return "Erro de SQL ao salvar: " + e.getMessage();
        } catch (Exception e) {
            // Captura erros inesperados
            return "Erro inesperado: " + e.getMessage();
        }
    }

    /**
     * Retorna a lista de todos os cursos cadastrados.
     * @return Uma lista de objetos CursoTO.
     */
    public List<CursoTO> findAll() {
        List<CursoTO> listaCursos = new ArrayList<>();
        String sql = "SELECT CODIGO, TITULO, NIVEL, DURACAO, LINK_ACESSO FROM DDD_CURSOS ORDER BY CODIGO";

        try (Connection con = ConnectionFactory.abrirConexao();
             PreparedStatement ps = con.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) { // O ResultSet também é fechado automaticamente

            while (rs.next()) {
                CursoTO curso = new CursoTO();
                curso.setCodigo(rs.getLong("CODIGO"));
                curso.setTitulo(rs.getString("TITULO"));
                curso.setNivel(rs.getString("NIVEL"));
                curso.setDuracao(rs.getDouble("DURACAO"));
                curso.setLinkAcesso(rs.getString("LINK_ACESSO"));

                listaCursos.add(curso);
            }
            return listaCursos;

        } catch (SQLException e) {
            System.out.println("Erro de SQL ao listar: " + e.getMessage());
            return null;
        } catch (Exception e) {
            System.out.println("Erro inesperado ao listar: " + e.getMessage());
            return null;
        }
    }

    // MÉTODOS update(), delete() e findByCodigo() virão a seguir...
}