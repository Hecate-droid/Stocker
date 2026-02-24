package com.stocker.model;

import jakarta.persistence.*;
import java.time.Instant;

/**
 * Movimiento de inventario: IN, OUT o TRANSFER.
 */
@Entity
@Table(name="movements")
public class Movement {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(nullable=false, length=20)
    private MovementType type;

    @ManyToOne(optional=false)
    @JoinColumn(name="item_id")
    private Item item;

    @ManyToOne
    @JoinColumn(name="from_warehouse_id")
    private Warehouse fromWarehouse;

    @ManyToOne
    @JoinColumn(name="to_warehouse_id")
    private Warehouse toWarehouse;

    @Column(nullable=false)
    private Integer quantity;

    @Column(length=240)
    private String note;

    @Column(name="created_at", nullable=false)
    private Instant createdAt = Instant.now();

    public Movement() {}

    // getters/setters
    public Long getId() { return id; }
    public MovementType getType() { return type; }
    public void setType(MovementType type) { this.type = type; }
    public Item getItem() { return item; }
    public void setItem(Item item) { this.item = item; }
    public Warehouse getFromWarehouse() { return fromWarehouse; }
    public void setFromWarehouse(Warehouse fromWarehouse) { this.fromWarehouse = fromWarehouse; }
    public Warehouse getToWarehouse() { return toWarehouse; }
    public void setToWarehouse(Warehouse toWarehouse) { this.toWarehouse = toWarehouse; }
    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }
    public String getNote() { return note; }
    public void setNote(String note) { this.note = note; }
    public Instant getCreatedAt() { return createdAt; }
}
