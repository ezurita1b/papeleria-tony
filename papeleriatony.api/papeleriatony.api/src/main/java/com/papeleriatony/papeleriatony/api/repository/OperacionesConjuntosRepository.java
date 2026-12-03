package com.papeleriatony.papeleriatony.api.repository;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class OperacionesConjuntosRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    /*
     * UNION:
     * Usuarios que tienen al menos un carrito
     * o al menos un pedido.
     */
    public List<Map<String, Object>> usuariosConActividad() {

        String sql = """
            SELECT
                u.id_usuario,
                u.nombre,
                u.apellido_paterno,
                u.correo
            FROM usuario u
            WHERE u.id_usuario IN (
                SELECT id_usuario
                FROM carrito

                UNION

                SELECT id_usuario
                FROM pedido
            )
            ORDER BY id_usuario
        """;

        return jdbcTemplate.queryForList(sql);
    }

    /*
     * INTERSECT:
     * Usuarios que tienen carrito
     * y también tienen pedidos.
     */
    public List<Map<String, Object>> usuariosConCarritoYPedido() {

        String sql = """
            SELECT
                u.id_usuario,
                u.nombre,
                u.apellido_paterno,
                u.correo
            FROM usuario u
            WHERE u.id_usuario IN (
                SELECT id_usuario
                FROM carrito

                INTERSECT

                SELECT id_usuario
                FROM pedido
            )
            ORDER BY id_usuario
        """;

        return jdbcTemplate.queryForList(sql);
    }

    /*
     * EXCEPT:
     * Usuarios registrados que todavía
     * no tienen ningún pedido.
     */
    public List<Map<String, Object>> usuariosSinPedidos() {

        String sql = """
            SELECT
                u.id_usuario,
                u.nombre,
                u.apellido_paterno,
                u.correo
            FROM usuario u
            WHERE u.id_usuario IN (
                SELECT id_usuario
                FROM usuario

                EXCEPT

                SELECT id_usuario
                FROM pedido
            )
            ORDER BY id_usuario
        """;

        return jdbcTemplate.queryForList(sql);
    }
}