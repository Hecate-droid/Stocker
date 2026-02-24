package com.stocker.service;

import com.stocker.dto.AuthRequest;
import com.stocker.dto.AuthResponse;
import com.stocker.exception.BadRequestException;
import com.stocker.model.User;
import com.stocker.model.UserRole;
import com.stocker.repository.UserRepository;
import com.stocker.security.JwtService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

/**
 * Lógica de autenticación:
 * - register: crea usuario
 * - login: valida credenciales y emite token JWT
 */
@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public AuthResponse register(AuthRequest req) {
        if (userRepository.existsByUsername(req.getUsername())) {
            throw new BadRequestException("Usuario ya existe");
        }
        String hash = passwordEncoder.encode(req.getPassword());
        User user = new User(req.getUsername(), hash, UserRole.USER);
        userRepository.save(user);

        // Para UX, también retornamos token al registrarse (opcional).
        String token = jwtService.generateToken(user.getUsername(), user.getRole().name());
        return new AuthResponse("Registro exitoso", token);
    }

    public AuthResponse login(AuthRequest req) {
        User user = userRepository.findByUsername(req.getUsername())
                .orElseThrow(() -> new BadRequestException("Error en la autenticación"));

        if (!user.isEnabled() || !passwordEncoder.matches(req.getPassword(), user.getPasswordHash())) {
            throw new BadRequestException("Error en la autenticación");
        }

        String token = jwtService.generateToken(user.getUsername(), user.getRole().name());
        return new AuthResponse("Autenticación satisfactoria", token);
    }
}
