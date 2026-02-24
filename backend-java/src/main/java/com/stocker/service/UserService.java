package com.stocker.service;

import com.stocker.exception.NotFoundException;
import com.stocker.model.User;
import com.stocker.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {
    private final UserRepository repo;

    public UserService(UserRepository repo) { this.repo = repo; }

    public List<User> list() { return repo.findAll(); }

    public User get(Long id) {
        return repo.findById(id).orElseThrow(() -> new NotFoundException("Usuario no encontrado"));
    }
}
