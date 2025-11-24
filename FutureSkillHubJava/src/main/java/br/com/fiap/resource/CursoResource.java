package br.com.fiap.resource;

import br.com.fiap.bo.CursoBO;
import br.com.fiap.exception.RegraDeNegocioException;
import br.com.fiap.model.CursoTO;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.util.List;

// Define a URL base para este recurso
@Path("/futureskill/cursos") // Ex: http://localhost:8080/futureskill/cursos
public class CursoResource {

    private CursoBO cursoBO = new CursoBO();

    // --- 1. GET: Listar Todos (Read) ---
    @GET
    @Produces(MediaType.APPLICATION_JSON) // Retorna dados no formato JSON
    public Response listarTodos() {
        List<CursoTO> resultado = cursoBO.findAll();

        if (resultado != null && !resultado.isEmpty()) {
            // 200 OK - Se a lista tiver conteúdo
            return Response.ok(resultado).build();
        } else {
            // 404 NOT FOUND - Se a lista estiver vazia
            return Response.status(Response.Status.NOT_FOUND)
                    .entity("Nenhum curso encontrado.").build();
        }
    }

    // --- 2. POST: Cadastrar Novo Curso (Create) ---
    @POST
    @Consumes(MediaType.APPLICATION_JSON) // Recebe dados no formato JSON
    public Response save(CursoTO curso) {
        try {
            CursoTO resultado = cursoBO.save(curso);

            // 201 CREATED - Sucesso na criação do recurso
            return Response.status(Response.Status.CREATED)
                    .entity(resultado).build();

        } catch (RegraDeNegocioException e) {
            // 400 BAD REQUEST - Se a validação do BO falhar (ex: duração <= 0)
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("Erro de validação: " + e.getMessage()).build();
        } catch (Exception e) {
            // 500 INTERNAL SERVER ERROR - Erro inesperado
            return Response.status(Response.Status.INTERNAL_SERVER_ERROR)
                    .entity("Erro interno do servidor: " + e.getMessage()).build();
        }
    }

    // Os métodos PUT e DELETE devem ser implementados no mesmo padrão para o CRUD completo.

}
