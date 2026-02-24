package com.stocker.service;

import com.stocker.dto.MovementRequest;
import com.stocker.exception.BadRequestException;
import com.stocker.exception.NotFoundException;
import com.stocker.model.*;
import com.stocker.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Lógica de inventario: consultar stock y registrar movimientos.
 */
@Service
public class InventoryService {

    private final ItemRepository itemRepo;
    private final WarehouseRepository warehouseRepo;
    private final StockRepository stockRepo;
    private final MovementRepository movementRepo;

    public InventoryService(ItemRepository itemRepo, WarehouseRepository warehouseRepo,
                            StockRepository stockRepo, MovementRepository movementRepo) {
        this.itemRepo = itemRepo;
        this.warehouseRepo = warehouseRepo;
        this.stockRepo = stockRepo;
        this.movementRepo = movementRepo;
    }

    public List<Stock> getStock() {
        return stockRepo.findAll();
    }

    public List<Movement> getMovements() {
        return movementRepo.findAll();
    }

    @Transactional
    public Movement createMovement(MovementRequest req) {
        Item item = itemRepo.findById(req.getItemId())
                .orElseThrow(() -> new NotFoundException("Item no encontrado"));

        Warehouse fromW = null;
        Warehouse toW = null;

        if (req.getFromWarehouseId() != null) {
            fromW = warehouseRepo.findById(req.getFromWarehouseId())
                    .orElseThrow(() -> new NotFoundException("Bodega origen no encontrada"));
        }
        if (req.getToWarehouseId() != null) {
            toW = warehouseRepo.findById(req.getToWarehouseId())
                    .orElseThrow(() -> new NotFoundException("Bodega destino no encontrada"));
        }

        Movement m = new Movement();
        m.setType(req.getType());
        m.setItem(item);
        m.setFromWarehouse(fromW);
        m.setToWarehouse(toW);
        m.setQuantity(req.getQuantity());
        m.setNote(req.getNote());

        // Reglas
        switch (req.getType()) {
            case IN -> {
                if (toW == null) throw new BadRequestException("Debe indicar bodega destino");
                addStock(item, toW, req.getQuantity());
            }
            case OUT -> {
                if (fromW == null) throw new BadRequestException("Debe indicar bodega origen");
                removeStock(item, fromW, req.getQuantity());
            }
            case TRANSFER -> {
                if (fromW == null || toW == null) throw new BadRequestException("Debe indicar bodega origen y destino");
                removeStock(item, fromW, req.getQuantity());
                addStock(item, toW, req.getQuantity());
            }
        }

        return movementRepo.save(m);
    }

    private void addStock(Item item, Warehouse wh, int qty) {
        Stock s = stockRepo.findByItemAndWarehouse(item, wh).orElseGet(() -> new Stock(item, wh, 0));
        s.setQuantity(s.getQuantity() + qty);
        stockRepo.save(s);
    }

    private void removeStock(Item item, Warehouse wh, int qty) {
        Stock s = stockRepo.findByItemAndWarehouse(item, wh).orElseGet(() -> new Stock(item, wh, 0));
        if (s.getQuantity() < qty) throw new BadRequestException("Stock insuficiente");
        s.setQuantity(s.getQuantity() - qty);
        stockRepo.save(s);
    }
}
