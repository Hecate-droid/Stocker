package com.stocker.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class ItemRequest {
    private String barcode;

    @NotBlank
    private String name;

    private String presentation;
    private String category;

    @NotNull
    private Integer ivaPercent = 0;

    @NotNull
    private Integer minStock = 0;

    @NotNull
    private Integer unitsPerPack = 1;

    @NotNull
    private Boolean active = true;

    private String imageUrl;

    // getters/setters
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
}
