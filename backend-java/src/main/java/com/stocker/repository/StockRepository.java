package com.stocker.repository;

import com.stocker.model.Stock;
import com.stocker.model.Item;
import com.stocker.model.Warehouse;
import java.util.Optional;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StockRepository extends JpaRepository<Stock, Long> {
    Optional<Stock> findByItemAndWarehouse(Item item, Warehouse warehouse);
    List<Stock> findByWarehouse(Warehouse warehouse);
}
