package com.stocker;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Stocker Backend
 * - API REST para autenticación e inventario.
 * - Cumple evidencias SENA: Servicio web (registro/login), módulos codificados y probados.
 */
@SpringBootApplication
public class StockerApplication {
    public static void main(String[] args) {
        SpringApplication.run(StockerApplication.class, args);
    }
}
