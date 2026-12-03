package com.papeleriatony.papeleriatony.api.repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class CompraRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public Integer crearPedido(
            Integer usuario,
            Integer direccion) {

        String sql = """

            INSERT INTO pedido(

                id_usuario,
                id_direccion,
                estado

            )
            VALUES(

                ?,
                ?,
                'PENDIENTE'

            )

            RETURNING id_pedido

        """;

        return jdbcTemplate.queryForObject(
                sql,
                Integer.class,
                usuario,
                direccion
        );
    }

    public void crearDetalle(

            Integer pedido,
            Integer producto,
            Integer cantidad,
            Double precio) {

        String sql = """

            INSERT INTO pedido_detalle(

                id_pedido,
                id_producto,
                cantidad,
                precio_unitario,
                subtotal

            )

            VALUES(

                ?,
                ?,
                ?,
                ?,
                ?

            )

        """;

        jdbcTemplate.update(

                sql,

                pedido,

                producto,

                cantidad,

                precio,

                precio * cantidad

        );

    }

    public void actualizarTotal(
            Integer pedido) {

        String sql = """

            UPDATE pedido

            SET total =
                fn_total_pedido(
                    ?
                )

            WHERE id_pedido = ?

        """;

        jdbcTemplate.update(
                sql,
                pedido,
                pedido
        );
    }

    public void crearPago(
            Integer pedido) {

        String sql = """

            INSERT INTO pago(

                id_pedido,
                metodo_pago,
                monto,
                estado

            )

            SELECT

                id_pedido,

                'SIMULADO',

                total,

                'PAGADO'

            FROM pedido

            WHERE id_pedido = ?

        """;

        jdbcTemplate.update(
                sql,
                pedido
        );
    }

    public void crearEnvio(
            Integer pedido) {

        String sql = """

            INSERT INTO envio(

                id_pedido,
                paqueteria,
                guia,
                fecha_envio,
                estado

            )

            VALUES(

                ?,

                'DHL',

                'GUIA-' ||
                ?,

                CURRENT_TIMESTAMP,

                'EN CAMINO'

            )

        """;

        jdbcTemplate.update(
                sql,
                pedido,
                pedido
        );
    }

}