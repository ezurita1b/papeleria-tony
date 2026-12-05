package com.papeleriatony.papeleriatony.api.repository;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class PedidoListadoRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    // LISTAR TODOS LOS PEDIDOS PARA ADMINISTRADOR
    public List<Map<String, Object>> listarTodos() {

        String sql = """
            SELECT
                p.id_pedido,
                p.id_usuario,
                CONCAT(
                    u.nombre,
                    ' ',
                    COALESCE(u.apellido_paterno, ''),
                    ' ',
                    COALESCE(u.apellido_materno, '')
                ) AS cliente,
                u.correo,
                p.id_direccion,
                p.fecha_pedido,
                COALESCE(p.total, 0) AS total,
                p.estado
            FROM pedido p
            INNER JOIN usuario u
                ON u.id_usuario = p.id_usuario
            ORDER BY
                p.fecha_pedido DESC,
                p.id_pedido DESC
        """;

        return jdbcTemplate.queryForList(sql);
    }

    // LISTAR PEDIDOS DE UN CLIENTE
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
            ORDER BY
                p.fecha_pedido DESC,
                p.id_pedido DESC
        """;

        return jdbcTemplate.queryForList(
                sql,
                idUsuario
        );
    }

    // INFORMACIÓN GENERAL DEL PEDIDO
    public Map<String, Object> buscarPedido(
            Integer idPedido) {

        String sql = """
            SELECT
                p.id_pedido,
                p.id_usuario,
                CONCAT(
                    u.nombre,
                    ' ',
                    COALESCE(u.apellido_paterno, ''),
                    ' ',
                    COALESCE(u.apellido_materno, '')
                ) AS cliente,
                u.correo,
                u.telefono,
                p.id_direccion,
                p.fecha_pedido,
                COALESCE(p.total, 0) AS total,
                p.estado,
                d.calle,
                d.numero,
                d.colonia,
                d.municipio,
                d.estado AS estado_direccion,
                d.codigo_postal,
                d.referencias,
                pg.id_pago,
                pg.metodo_pago,
                pg.monto,
                pg.fecha_pago,
                pg.estado AS estado_pago,
                e.id_envio,
                e.paqueteria,
                e.guia,
                e.fecha_envio,
                e.fecha_entrega,
                e.estado AS estado_envio
            FROM pedido p
            INNER JOIN usuario u
                ON u.id_usuario = p.id_usuario
            INNER JOIN direccion d
                ON d.id_direccion = p.id_direccion
            LEFT JOIN pago pg
                ON pg.id_pedido = p.id_pedido
            LEFT JOIN envio e
                ON e.id_pedido = p.id_pedido
            WHERE p.id_pedido = ?
        """;

        return jdbcTemplate.queryForMap(
                sql,
                idPedido
        );
    }

    // DETALLES DEL PEDIDO PARA ADMINISTRADOR
    public List<Map<String, Object>> listarDetallesAdmin(
            Integer idPedido) {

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
            WHERE pd.id_pedido = ?
            ORDER BY pd.id_detalle
        """;

        return jdbcTemplate.queryForList(
                sql,
                idPedido
        );
    }

    // DETALLES DEL PEDIDO PARA EL CLIENTE
    public List<Map<String, Object>> listarDetallesCliente(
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

    // RESPUESTA COMPLETA PARA EL MODAL ADMINISTRATIVO
    public Map<String, Object> obtenerDetalleCompleto(
            Integer idPedido) {

        Map<String, Object> respuesta =
                new LinkedHashMap<>();

        respuesta.put(
                "pedido",
                buscarPedido(idPedido)
        );

        respuesta.put(
                "detalles",
                listarDetallesAdmin(idPedido)
        );

        return respuesta;
    }
}