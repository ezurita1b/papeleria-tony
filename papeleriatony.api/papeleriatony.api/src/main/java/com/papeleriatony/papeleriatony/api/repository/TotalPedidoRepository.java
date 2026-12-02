package com.papeleriatony.papeleriatony.api.repository;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class TotalPedidoRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public Map<String,Object> consultar(
            Integer idPedido){

        String sql = """

            SELECT fn_total_pedido(
                ?
            ) AS total

        """;

        return jdbcTemplate.queryForMap(
                sql,
                idPedido
        );

    }

}