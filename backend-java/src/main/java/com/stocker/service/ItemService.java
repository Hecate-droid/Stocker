package com.stocker.service;

import com.stocker.dto.ItemRequest;
import com.stocker.exception.NotFoundException;
import com.stocker.model.Item;
import com.stocker.repository.ItemRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ItemService {
    private final ItemRepository repo;

    public ItemService(ItemRepository repo) {
        this.repo = repo;
    }

    public List<Item> list() { return repo.findAll(); }

    public Item get(Long id) {
        return repo.findById(id).orElseThrow(() -> new NotFoundException("Item no encontrado"));
    }

    public Item create(ItemRequest req) {
        Item i = new Item();
        apply(i, req);
        return repo.save(i);
    }

    public Item update(Long id, ItemRequest req) {
        Item i = get(id);
        apply(i, req);
        return repo.save(i);
    }

    public void delete(Long id) {
        if (!repo.existsById(id)) throw new NotFoundException("Item no encontrado");
        repo.deleteById(id);
    }

    private void apply(Item i, ItemRequest req) {
        i.setBarcode(req.getBarcode());
        i.setName(req.getName());
        i.setPresentation(req.getPresentation());
        i.setCategory(req.getCategory());
        i.setIvaPercent(req.getIvaPercent());
        i.setMinStock(req.getMinStock());
        i.setUnitsPerPack(req.getUnitsPerPack());
        i.setActive(req.getActive());
        i.setImageUrl(req.getImageUrl());
    }
}
