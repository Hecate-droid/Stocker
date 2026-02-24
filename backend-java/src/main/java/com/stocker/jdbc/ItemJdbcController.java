package com.stocker.jdbc;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

/**
 * Endpoints JDBC (evidencia SENA).
 *
 * Rutas:
 *  - GET  /api/jdbc/items  -> lista items usando JDBC puro
 *  - POST /api/jdbc/items  -> crea item usando JDBC puro
 */
@RestController
@RequestMapping("/api/jdbc/items")
public class ItemJdbcController {

    private final ItemJdbcRepository repo;

    public ItemJdbcController(ItemJdbcRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public ResponseEntity<List<ItemJdbcRepository.ItemRow>> getAll() {
        return ResponseEntity.ok(repo.findAll());
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> create(@RequestBody ItemJdbcRepository.ItemCreateRequest body) {
        long id = repo.insert(body);
        return ResponseEntity.ok(Map.of(
                "id", id,
                "message", "Item creado por JDBC"
        ));
    }
}
