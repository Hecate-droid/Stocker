package com.stocker.controller;

import com.stocker.dto.AuthRequest;
import com.stocker.dto.AuthResponse;
import com.stocker.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * Servicio web SENA (AA5-EV01):
 * - Registro e inicio de sesión con usuario y contraseña.
 * - Devuelve mensaje de autenticación satisfactoria o error.
 * - Código con comentarios.
 */
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService auth;

    public AuthController(AuthService auth) {
        this.auth = auth;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody AuthRequest req) {
        // Registra un usuario nuevo y retorna token.
        return ResponseEntity.status(201).body(auth.register(req));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody AuthRequest req) {
        // Valida credenciales. Si son correctas: "Autenticación satisfactoria"
        return ResponseEntity.ok(auth.login(req));
    }
}
