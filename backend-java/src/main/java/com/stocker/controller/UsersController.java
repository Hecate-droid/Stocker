package com.stocker.controller;

import com.stocker.model.User;
import com.stocker.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Administración de usuarios (requiere ROLE_ADMIN por SecurityConfig).
 */
@RestController
@RequestMapping("/api/users")
public class UsersController {

    private final UserService service;

    public UsersController(UserService service) { this.service = service; }

    @GetMapping
    public List<User> list() { return service.list(); }
}
