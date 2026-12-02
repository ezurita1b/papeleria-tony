package com.papeleriatony.papeleriatony.api.repository;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class PedidoListadoRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public List<Map<String,Object>> listar() {

        String sql = """

            SELECT
                id_pedido,
                fecha_pedido,
                total,
                estado
            FROM pedido
            ORDER BY fecha_pedido DESC

        """;

        return jdbcTemplate.queryForList(sql);

    }

}