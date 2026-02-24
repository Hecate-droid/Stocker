package com.stocker.controller;

import com.stocker.dto.ItemRequest;
import com.stocker.model.Item;
import com.stocker.service.ItemService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * CRUD de referencias/productos.
 */
@RestController
@RequestMapping("/api/items")
public class ItemsController {

    private final ItemService service;

    public ItemsController(ItemService service) { this.service = service; }

    @GetMapping
    public List<Item> list() { return service.list(); }

    @GetMapping("/{id}")
    public Item get(@PathVariable Long id) { return service.get(id); }

    @PostMapping
    public Item create(@Valid @RequestBody ItemRequest req) { return service.create(req); }

    @PutMapping("/{id}")
    public Item update(@PathVariable Long id, @Valid @RequestBody ItemRequest req) { return service.update(id, req); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
