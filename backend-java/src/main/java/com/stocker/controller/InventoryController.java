package com.stocker.controller;

import com.stocker.dto.MovementRequest;
import com.stocker.model.Movement;
import com.stocker.model.Stock;
import com.stocker.service.InventoryService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Inventario:
 * - Stock (por item y bodega)
 * - Movimientos (IN/OUT/TRANSFER)
 */
@RestController
@RequestMapping("/api")
public class InventoryController {

    private final InventoryService inventory;

    public InventoryController(InventoryService inventory) { this.inventory = inventory; }

    @GetMapping("/stock")
    public List<Stock> stock() { return inventory.getStock(); }

    @GetMapping("/movements")
    public List<Movement> movements() { return inventory.getMovements(); }

    @PostMapping("/movements")
    public Movement createMovement(@Valid @RequestBody MovementRequest req) {
        return inventory.createMovement(req);
    }
}
