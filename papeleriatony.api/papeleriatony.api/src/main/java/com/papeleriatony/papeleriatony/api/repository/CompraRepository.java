package com.papeleriatony.papeleriatony.api.repository;

import java.math.BigDecimal;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class CompraRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public Integer buscarDireccionUsuario(Integer idUsuario) {

        String sql = """
            SELECT id_direccion
            FROM direccion
            WHERE id_usuario = ?
            ORDER BY id_direccion
            LIMIT 1
        """;

        return jdbcTemplate.queryForObject(
                sql,
                Integer.class,
                idUsuario
        );
    }

    public Integer crearPedido(
            Integer idUsuario,
            Integer idDireccion) {

        String sql = """
            INSERT INTO pedido(
                id_usuario,
                id_direccion,
                total,
                estado
            )
            VALUES(
                ?,
                ?,
                0,
                'PENDIENTE'
            )
            RETURNING id_pedido
        """;

        return jdbcTemplate.queryForObject(
                sql,
                Integer.class,
                idUsuario,
                idDireccion
        );
    }

    public Map<String, Object> bloquearProducto(Integer idProducto) {

        String sql = """
            SELECT
                id_producto,
                nombre,
                precio,
                stock,
                estado
            FROM producto
            WHERE id_producto = ?
            FOR UPDATE
        """;

        return jdbcTemplate.queryForMap(
                sql,
                idProducto
        );
    }

    public void crearDetalle(
            Integer idPedido,
            Integer idProducto,
            Integer cantidad,
            BigDecimal precioUnitario) {

        BigDecimal subtotal =
                precioUnitario.multiply(
                        BigDecimal.valueOf(cantidad)
                );

        String sql = """
            INSERT INTO pedido_detalle(
                id_pedido,
                id_producto,
                cantidad,
                precio_unitario,
                subtotal
            )
            VALUES (?, ?, ?, ?, ?)
        """;

        jdbcTemplate.update(
                sql,
                idPedido,
                idProducto,
                cantidad,
                precioUnitario,
                subtotal
        );

        /*
         * No actualizamos el stock aquí.
         * Al insertar en pedido_detalle se ejecuta
         * trg_descontar_stock automáticamente.
         */
    }

    public void actualizarTotal(Integer idPedido) {

        String sql = """
            UPDATE pedido
            SET total = fn_total_pedido(?)
            WHERE id_pedido = ?
        """;

        jdbcTemplate.update(
                sql,
                idPedido,
                idPedido
        );
    }

    public BigDecimal obtenerTotal(Integer idPedido) {

        String sql = """
            SELECT total
            FROM pedido
            WHERE id_pedido = ?
        """;

        return jdbcTemplate.queryForObject(
                sql,
                BigDecimal.class,
                idPedido
        );
    }

    public void crearPago(
            Integer idPedido,
            String metodoPago) {

        String sql = """
            INSERT INTO pago(
                id_pedido,
                metodo_pago,
                monto,
                fecha_pago,
                estado
            )
            SELECT
                id_pedido,
                ?,
                total,
                CURRENT_TIMESTAMP,
                'PAGADO'
            FROM pedido
            WHERE id_pedido = ?
        """;

        jdbcTemplate.update(
                sql,
                metodoPago,
                idPedido
        );
    }

    public void marcarPedidoPagado(Integer idPedido) {

        String sql = """
            UPDATE pedido
            SET estado = 'PAGADO'
            WHERE id_pedido = ?
        """;

        jdbcTemplate.update(
                sql,
                idPedido
        );

        /*
         * Este UPDATE ejecuta automáticamente
         * trg_bitacora_pedido.
         */
    }

    public void crearEnvio(Integer idPedido) {

        String sql = """
            INSERT INTO envio(
                id_pedido,
                paqueteria,
                guia,
                fecha_envio,
                fecha_entrega,
                estado
            )
            VALUES(
                ?,
                'POR ASIGNAR',
                'GUIA-' || LPAD(?::text, 8, '0'),
                NULL,
                NULL,
                'PREPARANDO'
            )
        """;

        jdbcTemplate.update(
                sql,
                idPedido,
                idPedido
        );
    }
}