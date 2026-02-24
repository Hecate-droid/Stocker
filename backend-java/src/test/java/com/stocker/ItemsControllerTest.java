package com.stocker;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.stocker.dto.AuthRequest;
import com.stocker.dto.ItemRequest;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * Prueba básica de CRUD protegido por JWT.
 */
@SpringBootTest
@AutoConfigureMockMvc
class ItemsControllerTest {

    @Autowired MockMvc mvc;
    @Autowired ObjectMapper om;

    private String tokenFor(String user, String pass) throws Exception {
        AuthRequest req = new AuthRequest();
        req.setUsername(user);
        req.setPassword(pass);

        // register
        mvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(om.writeValueAsString(req)))
            .andExpect(status().isCreated());

        // login
        var res = mvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(om.writeValueAsString(req)))
            .andExpect(status().isOk())
            .andReturn();

        var json = res.getResponse().getContentAsString();
        return om.readTree(json).get("token").asText();
    }

    @Test
    void create_list_delete() throws Exception {
        String token = tokenFor("crud@user.com", "12345");

        ItemRequest item = new ItemRequest();
        item.setBarcode("111");
        item.setName("Producto Test");
        item.setIvaPercent(19);
        item.setMinStock(1);
        item.setUnitsPerPack(1);
        item.setActive(true);

        var created = mvc.perform(post("/api/items")
                .header("Authorization", "Bearer " + token)
                .contentType(MediaType.APPLICATION_JSON)
                .content(om.writeValueAsString(item)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.id").isNotEmpty())
            .andReturn();

        long id = om.readTree(created.getResponse().getContentAsString()).get("id").asLong();

        mvc.perform(get("/api/items").header("Authorization", "Bearer " + token))
            .andExpect(status().isOk());

        mvc.perform(delete("/api/items/" + id).header("Authorization", "Bearer " + token))
            .andExpect(status().isOk());
    }
}
