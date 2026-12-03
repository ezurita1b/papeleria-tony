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

    // LISTADO COMPLETO PARA ADMINISTRADOR
    public List<Map<String, Object>> listarTodos() {

        String sql = """
            SELECT
                p.id_pedido,
                p.id_usuario,
                u.nombre AS usuario,
                u.correo,
                p.id_direccion,
                p.fecha_pedido,
                p.total,
                p.estado
            FROM pedido p
            INNER JOIN usuario u
                ON u.id_usuario = p.id_usuario
            ORDER BY p.fecha_pedido DESC,
                     p.id_pedido DESC
        """;

        return jdbcTemplate.queryForList(sql);
    }

    // PEDIDOS DEL CLIENTE LOGUEADO
    public List<Map<String, Object>> listarPorUsuario(
            Integer idUsuario) {

        String sql = """
            SELECT
                p.id_pedido,
                p.id_usuario,
                p.id_direccion,
                p.fecha_pedido,
                COALESCE(p.total, 0) AS total,
                p.estado,
                pg.metodo_pago,
                pg.estado AS estado_pago,
                e.paqueteria,
                e.guia,
                e.estado AS estado_envio
            FROM pedido p
            LEFT JOIN pago pg
                ON pg.id_pedido = p.id_pedido
            LEFT JOIN envio e
                ON e.id_pedido = p.id_pedido
            WHERE p.id_usuario = ?
            ORDER BY p.fecha_pedido DESC,
                     p.id_pedido DESC
        """;

        return jdbcTemplate.queryForList(
                sql,
                idUsuario
        );
    }

    // DETALLES DE UN PEDIDO
    public List<Map<String, Object>> listarDetalles(
            Integer idPedido,
            Integer idUsuario) {

        String sql = """
            SELECT
                pd.id_detalle,
                pd.id_pedido,
                pd.id_producto,
                pr.nombre AS producto,
                pd.cantidad,
                pd.precio_unitario,
                pd.subtotal
            FROM pedido_detalle pd
            INNER JOIN producto pr
                ON pr.id_producto = pd.id_producto
            INNER JOIN pedido p
                ON p.id_pedido = pd.id_pedido
            WHERE pd.id_pedido = ?
              AND p.id_usuario = ?
            ORDER BY pd.id_detalle
        """;

        return jdbcTemplate.queryForList(
                sql,
                idPedido,
                idUsuario
        );
    }
}