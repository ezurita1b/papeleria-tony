package com.papeleriatony.papeleriatony.api.repository;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class BitacoraRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public List<Map<String,Object>> listar() {

        String sql = """

            SELECT
                id_bitacora,
                id_pedido,
                fecha,
                operacion,
                descripcion
            FROM bitacora_pedido
            ORDER BY fecha DESC

        """;

        return jdbcTemplate.queryForList(sql);

    }

}