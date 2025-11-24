package br.com.fiap.dao;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

/**
 * Fábrica de Conexões (Connection Factory).
 * Utiliza o padrão Singleton para gerenciar e fornecer conexões JDBC.
 * @author Equipe FutureSkill Hub
 * @version 1.0
 */
public class ConnectionFactory {

    private static Connection connection;

    /**
     * Tenta estabelecer e retornar uma conexão ativa com o banco de dados Oracle.
     * Utiliza as credenciais do aluno para o ambiente FIAP.
     * @return Objeto Connection se a conexão for bem-sucedida, ou null em caso de falha.
     */
    public static Connection abrirConexao() {
        Connection con = null;
        try {
            // 1. Carrega o driver JDBC da Oracle (Necessário para a conexão)
            Class.forName("oracle.jdbc.driver.OracleDriver");

            // 2. Define os parâmetros de conexão
            String url = "jdbc:oracle:thin:@oracle.fiap.com.br:1521:ORCL";
            final String USER = "rm566067";
            final String PASS = "060606";

            // 3. Estabelece a conexão
            con = DriverManager.getConnection(url, USER, PASS);
            System.out.println("Conexão aberta com sucesso!");

        } catch (ClassNotFoundException e) {
            System.out.println("Erro: A classe do driver de conexão não foi encontrada! " + e.getMessage());
        } catch (SQLException e) {
            System.out.println("Erro de SQL ao conectar! " + e.getMessage());
        } catch (Exception e) {
            System.out.println("Erro inesperado ao abrir a conexão: " + e.getMessage());
        }
        return con;
    }

    /**
     * Fecha a conexão com o banco de dados.
     * @param con O objeto Connection a ser fechado.
     */
    public static void fecharConexao(Connection con) {
        try {
            if (con != null && !con.isClosed()) {
                con.close();
                System.out.println("Conexão fechada.");
            }
        } catch (SQLException e) {
            System.out.println("Erro de SQL ao fechar! " + e.getMessage());
        } catch (Exception e) {
            System.out.println("Erro inesperado ao fechar a conexão: " + e.getMessage());
        }
    }

    // Método para uso futuro (padrão Singleton)
    public static Connection getConnection() {
        // A lógica de reuso de conexão deve ser implementada aqui se for necessário
        // o padrão Singleton/reaproveitamento. Por enquanto, delegamos a lógica ao abrirConexao().
        return abrirConexao();
    }
}