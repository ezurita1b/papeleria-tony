package com.papeleriatony.papeleriatony.api.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class ActualizarPrecioRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public void actualizar(
            Integer categoria,
            Double porcentaje) {

        String sql = """

            CALL sp_actualizar_precio_categoria(
                ?,
                ?
            )

        """;

        jdbcTemplate.update(
                sql,
                categoria,
                porcentaje
        );

    }

}