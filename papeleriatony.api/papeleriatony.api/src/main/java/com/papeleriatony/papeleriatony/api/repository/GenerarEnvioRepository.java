package com.papeleriatony.papeleriatony.api.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class GenerarEnvioRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public void generar(
            Integer pedido,
            String paqueteria,
            String guia){

        String sql = """

            CALL sp_generar_envio(
                ?,
                ?,
                ?
            )

        """;

        jdbcTemplate.update(
                sql,
                pedido,
                paqueteria,
                guia
        );

    }

}