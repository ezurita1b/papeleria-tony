package com.papeleriatony.papeleriatony.api.repository;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class AuditoriaRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public List<Map<String,Object>> listar() {

        String sql = """

            SELECT
                id_producto,
                operacion,
                usuario_bd,
                fecha,
                precio_anterior,
                precio_nuevo,
                stock_anterior,
                stock_nuevo
            FROM auditoria_producto
            ORDER BY fecha DESC

        """;

        return jdbcTemplate.queryForList(sql);

    }

}