package com.stocker.jdbc;

import org.springframework.stereotype.Repository;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.List;

/**
 * Repositorio JDBC (evidencia SENA):
 * Usa java.sql.Connection / PreparedStatement / ResultSet (sin JPA).
 *
 * Nota: Este repositorio NO reemplaza los repositorios JPA existentes.
 * Se incluye para cumplir el criterio de "conexión por medio de JDBC".
 */
@Repository
public class ItemJdbcRepository {

    private final DataSource dataSource;

    public ItemJdbcRepository(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    public List<ItemRow> findAll() {
        final String sql = """
                SELECT id, barcode, name, presentation, category, iva_percent, min_stock,
                       units_per_pack, active, image_url, created_at
                FROM items
                ORDER BY id DESC
                """;

        List<ItemRow> items = new ArrayList<>();

        try (Connection conn = dataSource.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {

            while (rs.next()) {
                items.add(new ItemRow(
                        rs.getLong("id"),
                        rs.getString("barcode"),
                        rs.getString("name"),
                        rs.getString("presentation"),
                        rs.getString("category"),
                        rs.getInt("iva_percent"),
                        rs.getInt("min_stock"),
                        rs.getInt("units_per_pack"),
                        rs.getBoolean("active"),
                        rs.getString("image_url"),
                        rs.getTimestamp("created_at")
                ));
            }

            return items;
        } catch (SQLException e) {
            throw new RuntimeException("Error JDBC consultando items", e);
        }
    }

    public long insert(ItemCreateRequest req) {
        final String sql = """
                INSERT INTO items (barcode, name, presentation, category, iva_percent, min_stock, units_per_pack, active, image_url)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                RETURNING id
                """;

        try (Connection conn = dataSource.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {

            ps.setString(1, req.barcode());
            ps.setString(2, req.name());
            ps.setString(3, req.presentation());
            ps.setString(4, req.category());
            ps.setInt(5, req.ivaPercent());
            ps.setInt(6, req.minStock());
            ps.setInt(7, req.unitsPerPack());
            ps.setBoolean(8, req.active());
            ps.setString(9, req.imageUrl());

            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) {
                    return rs.getLong(1);
                }
                throw new RuntimeException("No se pudo obtener el ID insertado (JDBC)");
            }

        } catch (SQLException e) {
            throw new RuntimeException("Error JDBC insertando item", e);
        }
    }

    public record ItemRow(
            Long id,
            String barcode,
            String name,
            String presentation,
            String category,
            Integer ivaPercent,
            Integer minStock,
            Integer unitsPerPack,
            Boolean active,
            String imageUrl,
            Timestamp createdAt
    ) {}

    public record ItemCreateRequest(
            String barcode,
            String name,
            String presentation,
            String category,
            int ivaPercent,
            int minStock,
            int unitsPerPack,
            boolean active,
            String imageUrl
    ) {}
}
