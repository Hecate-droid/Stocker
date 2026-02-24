package com.stocker.service;

import com.stocker.dto.WarehouseRequest;
import com.stocker.exception.NotFoundException;
import com.stocker.model.Warehouse;
import com.stocker.repository.WarehouseRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WarehouseService {
    private final WarehouseRepository repo;

    public WarehouseService(WarehouseRepository repo) { this.repo = repo; }

    public List<Warehouse> list() { return repo.findAll(); }

    public Warehouse get(Long id) {
        return repo.findById(id).orElseThrow(() -> new NotFoundException("Bodega no encontrada"));
    }

    public Warehouse create(WarehouseRequest req) {
        Warehouse w = new Warehouse();
        apply(w, req);
        return repo.save(w);
    }

    public Warehouse update(Long id, WarehouseRequest req) {
        Warehouse w = get(id);
        apply(w, req);
        return repo.save(w);
    }

    public void delete(Long id) {
        if (!repo.existsById(id)) throw new NotFoundException("Bodega no encontrada");
        repo.deleteById(id);
    }

    private void apply(Warehouse w, WarehouseRequest req) {
        w.setName(req.getName());
        w.setCode(req.getCode());
        w.setAddress(req.getAddress());
        if (req.getActive() != null) w.setActive(req.getActive());
    }
}
