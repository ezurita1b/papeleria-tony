package com.papeleriatony.papeleriatony.api.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class ActualizarEstadoRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public void actualizar(
            Integer idPedido,
            String estado){

        String sql = """

            CALL sp_actualizar_estado_pedido(
                ?,
                ?
            )

        """;

        jdbcTemplate.update(
                sql,
                idPedido,
                estado
        );

    }

}