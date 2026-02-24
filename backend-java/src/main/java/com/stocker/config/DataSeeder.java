package com.stocker.config;

import com.stocker.model.*;
import com.stocker.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

/**
 * Datos iniciales para que la app quede usable al 70% de inmediato.
 * Crea admin y algunos items/bodegas.
 */
@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seed(UserRepository users, ItemRepository items, WarehouseRepository warehouses,
                           StockRepository stock, PasswordEncoder encoder) {
        return args -> {
            if (!users.existsByUsername("admin@stocker.com")) {
                users.save(new User("admin@stocker.com", encoder.encode("admin123"), UserRole.ADMIN));
            }
            if (items.count() == 0) {
                Item a = new Item();
                a.setBarcode("235879654123");
                a.setName("Jersey Coldblack");
                a.setPresentation("Manga corta");
                a.setCategory("Ciclismo");
                a.setIvaPercent(19);
                a.setMinStock(3);
                a.setUnitsPerPack(1);
                items.save(a);

                Item b = new Item();
                b.setBarcode("235879654124");
                b.setName("Bibshort KM200");
                b.setPresentation("Badana premium");
                b.setCategory("Ciclismo");
                b.setIvaPercent(19);
                b.setMinStock(2);
                items.save(b);
            }
            if (warehouses.count() == 0) {
                Warehouse w1 = new Warehouse();
                w1.setName("Bodega Principal");
                w1.setCode("BP-001");
                w1.setAddress("Medellín");
                warehouses.save(w1);

                Warehouse w2 = new Warehouse();
                w2.setName("Bodega Tienda");
                w2.setCode("BT-002");
                w2.setAddress("Bogotá");
                warehouses.save(w2);

                // stock inicial
                var item1 = items.findAll().get(0);
                var item2 = items.findAll().get(1);
                stock.save(new Stock(item1, w1, 10));
                stock.save(new Stock(item2, w1, 5));
                stock.save(new Stock(item1, w2, 2));
            }
        };
    }
}
