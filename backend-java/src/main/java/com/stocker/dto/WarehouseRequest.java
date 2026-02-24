package com.stocker.dto;

import jakarta.validation.constraints.NotBlank;

public class WarehouseRequest {
    @NotBlank
    private String name;
    private String code;
    private String address;
    private Boolean active = true;

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public Boolean getActive() { return active; }
    public void setActive(Boolean active) { this.active = active; }
}
