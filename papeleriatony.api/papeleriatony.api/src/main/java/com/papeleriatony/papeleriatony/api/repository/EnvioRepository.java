package com.papeleriatony.papeleriatony.api.repository;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class EnvioRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public List<Map<String, Object>> listar() {

        String sql = """
            SELECT
                e.id_envio,
                e.id_pedido,

                CONCAT(
                    u.nombre,
                    ' ',
                    COALESCE(u.apellido_paterno, ''),
                    ' ',
                    COALESCE(u.apellido_materno, '')
                ) AS cliente,

                u.correo,

                p.fecha_pedido,
                COALESCE(p.total, 0) AS total_pedido,
                p.estado AS estado_pedido,

                e.paqueteria,
                e.guia,
                e.fecha_envio,
                e.fecha_entrega,
                e.estado AS estado_envio

            FROM envio e

            INNER JOIN pedido p
                ON p.id_pedido = e.id_pedido

            INNER JOIN usuario u
                ON u.id_usuario = p.id_usuario

            ORDER BY
                e.id_envio DESC
        """;

        return jdbcTemplate.queryForList(sql);
    }

    public Map<String, Object> buscarPorId(
            Integer idEnvio) {

        String sql = """
            SELECT
                e.id_envio,
                e.id_pedido,

                CONCAT(
                    u.nombre,
                    ' ',
                    COALESCE(u.apellido_paterno, ''),
                    ' ',
                    COALESCE(u.apellido_materno, '')
                ) AS cliente,

                u.correo,
                u.telefono,

                p.fecha_pedido,
                COALESCE(p.total, 0) AS total_pedido,
                p.estado AS estado_pedido,

                d.calle,
                d.numero,
                d.colonia,
                d.municipio,
                d.estado AS estado_direccion,
                d.codigo_postal,
                d.referencias,

                e.paqueteria,
                e.guia,
                e.fecha_envio,
                e.fecha_entrega,
                e.estado AS estado_envio

            FROM envio e

            INNER JOIN pedido p
                ON p.id_pedido = e.id_pedido

            INNER JOIN usuario u
                ON u.id_usuario = p.id_usuario

            INNER JOIN direccion d
                ON d.id_direccion = p.id_direccion

            WHERE e.id_envio = ?
        """;

        return jdbcTemplate.queryForMap(
                sql,
                idEnvio
        );
    }

    public List<Map<String, Object>> listarProductos(
            Integer idPedido) {

        String sql = """
            SELECT
                pd.id_detalle,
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
}