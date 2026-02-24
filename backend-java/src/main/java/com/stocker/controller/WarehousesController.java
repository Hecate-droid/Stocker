package com.stocker.controller;

import com.stocker.dto.WarehouseRequest;
import com.stocker.model.Warehouse;
import com.stocker.service.WarehouseService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * CRUD de bodegas.
 */
@RestController
@RequestMapping("/api/warehouses")
public class WarehousesController {

    private final WarehouseService service;

    public WarehousesController(WarehouseService service) { this.service = service; }

    @GetMapping
    public List<Warehouse> list() { return service.list(); }

    @GetMapping("/{id}")
    public Warehouse get(@PathVariable Long id) { return service.get(id); }

    @PostMapping
    public Warehouse create(@Valid @RequestBody WarehouseRequest req) { return service.create(req); }

    @PutMapping("/{id}")
    public Warehouse update(@PathVariable Long id, @Valid @RequestBody WarehouseRequest req) { return service.update(id, req); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
