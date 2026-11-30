package com.papeleriatony.papeleriatony.api.repository;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class VentasFechaRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public Map<String,Object> consultar(
            String fechaInicio,
            String fechaFin) {

        String sql = """

            SELECT fn_ventas_por_fecha(
                CAST(? AS DATE),
                CAST(? AS DATE)
            ) AS total

        """;

        return jdbcTemplate.queryForMap(
                sql,
                fechaInicio,
                fechaFin
        );

    }

}