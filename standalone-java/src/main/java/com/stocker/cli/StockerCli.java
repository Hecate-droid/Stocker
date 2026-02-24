package com.stocker.cli;

import com.fasterxml.jackson.databind.ObjectMapper;

import java.net.URI;
import java.net.http.*;
import java.nio.charset.StandardCharsets;
import java.util.Map;

/**
 * Módulo Stand-alone (EV01):
 * - Cliente de consola que consume el servicio web de autenticación.
 *
 * Uso:
 *   mvn -q exec:java -Dexec.args="register user pass"
 *   mvn -q exec:java -Dexec.args="login user pass"
 */
public class StockerCli {

    private static final ObjectMapper om = new ObjectMapper();
    private static final HttpClient client = HttpClient.newHttpClient();
    private static final String BASE_URL = System.getenv().getOrDefault("STOCKER_API", "http://localhost:8080");

    public static void main(String[] args) throws Exception {
        if (args.length < 3) {
            System.out.println("Uso: register|login <usuario> <password>");
            return;
        }
        String cmd = args[0];
        String user = args[1];
        String pass = args[2];

        switch (cmd) {
            case "register" -> call("/api/auth/register", user, pass);
            case "login" -> call("/api/auth/login", user, pass);
            default -> System.out.println("Comando inválido: " + cmd);
        }
    }

    private static void call(String path, String user, String pass) throws Exception {
        String json = om.writeValueAsString(Map.of("username", user, "password", pass));

        HttpRequest req = HttpRequest.newBuilder()
                .uri(URI.create(BASE_URL + path))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(json, StandardCharsets.UTF_8))
                .build();

        HttpResponse<String> res = client.send(req, HttpResponse.BodyHandlers.ofString());
        System.out.println("HTTP " + res.statusCode());
        System.out.println(res.body());
    }
}
