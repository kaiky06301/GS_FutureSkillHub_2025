package br.com.fiap.resource;

import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerResponseContext;
import jakarta.ws.rs.container.ContainerResponseFilter;
import jakarta.ws.rs.ext.Provider;
import java.io.IOException;

/**
 * Filtro CORS para permitir requisições de origens diferentes (como o Front-End no Vercel).
 * Implementa ContainerResponseFilter e é marcada com @Provider.
 * @author Equipe FutureSkill Hub
 * @version 1.0
 */
@Provider
public class CorsFilter implements ContainerResponseFilter {

    @Override
    public void filter(ContainerRequestContext request, ContainerResponseContext response) throws IOException {
        // Permite acesso de qualquer domínio (substituir * pela URL do Vercel para maior segurança)
        response.getHeaders().add("Access-Control-Allow-Origin", "*");

        // Define os cabeçalhos que podem ser incluídos na requisição
        response.getHeaders().add("Access-Control-Allow-Headers",
                "origin, content-type, accept, authorization");

        // Define os métodos HTTP permitidos
        response.getHeaders().add("Access-Control-Allow-Methods",
                "GET, POST, PUT, DELETE, OPTIONS, HEAD");

        response.getHeaders().add("Access-Control-Allow-Credentials", "true");
    }
}