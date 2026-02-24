package com.stocker.model;

import jakarta.persistence.*;

/**
 * Stock por item y bodega.
 */
@Entity
@Table(name="stock", uniqueConstraints = @UniqueConstraint(columnNames = {"item_id","warehouse_id"}))
public class Stock {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional=false)
    @JoinColumn(name="item_id")
    private Item item;

    @ManyToOne(optional=false)
    @JoinColumn(name="warehouse_id")
    private Warehouse warehouse;

    @Column(nullable=false)
    private Integer quantity = 0;

    public Stock() {}

    public Stock(Item item, Warehouse warehouse, Integer quantity) {
        this.item=item; this.warehouse=warehouse; this.quantity=quantity;
    }

    public Long getId() { return id; }
    public Item getItem() { return item; }
    public void setItem(Item item) { this.item = item; }
    public Warehouse getWarehouse() { return warehouse; }
    public void setWarehouse(Warehouse warehouse) { this.warehouse = warehouse; }
    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }
}
