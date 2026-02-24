package com.stocker.model;

import jakarta.persistence.*;
import java.time.Instant;

/**
 * Referencia / producto.
 */
@Entity
@Table(name="items")
public class Item {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, length = 80)
    private String barcode;

    @Column(nullable=false, length=200)
    private String name;

    @Column(length=120)
    private String presentation;

    @Column(length=120)
    private String category;

    @Column(name="iva_percent", nullable=false)
    private Integer ivaPercent = 0;

    @Column(name="min_stock", nullable=false)
    private Integer minStock = 0;

    @Column(name="units_per_pack", nullable=false)
    private Integer unitsPerPack = 1;

    @Column(nullable=false)
    private Boolean active = true;

    @Column(name="image_url")
    private String imageUrl;

    @Column(name="created_at", nullable=false)
    private Instant createdAt = Instant.now();

    public Item() {}

    // getters/setters
    public Long getId() { return id; }
    public String getBarcode() { return barcode; }
    public void setBarcode(String barcode) { this.barcode = barcode; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getPresentation() { return presentation; }
    public void setPresentation(String presentation) { this.presentation = presentation; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public Integer getIvaPercent() { return ivaPercent; }
    public void setIvaPercent(Integer ivaPercent) { this.ivaPercent = ivaPercent; }
    public Integer getMinStock() { return minStock; }
    public void setMinStock(Integer minStock) { this.minStock = minStock; }
    public Integer getUnitsPerPack() { return unitsPerPack; }
    public void setUnitsPerPack(Integer unitsPerPack) { this.unitsPerPack = unitsPerPack; }
    public Boolean getActive() { return active; }
    public void setActive(Boolean active) { this.active = active; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public Instant getCreatedAt() { return createdAt; }
}
