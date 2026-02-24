package com.stocker.model;

import jakarta.persistence.*;
import java.time.Instant;

/**
 * Bodega/almacén.
 */
@Entity
@Table(name="warehouses")
public class Warehouse {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable=false, length=160)
    private String name;

    @Column(unique = true, length=60)
    private String code;

    @Column(length=220)
    private String address;

    @Column(nullable=false)
    private Boolean active = true;

    @Column(name="created_at", nullable=false)
    private Instant createdAt = Instant.now();

    public Warehouse() {}

    // getters/setters
    public Long getId() { return id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public Boolean getActive() { return active; }
    public void setActive(Boolean active) { this.active = active; }
    public Instant getCreatedAt() { return createdAt; }
}
