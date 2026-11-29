package com.papeleriatony.papeleriatony.api.repository;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class UsuarioRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public List<Map<String,Object>> listar() {

        String sql = """

            SELECT
                u.id_usuario,
                u.nombre,
                u.apellido_paterno,
                u.apellido_materno,
                u.correo,
                r.nombre AS rol,
                u.estado
            FROM usuario u
            INNER JOIN rol r
                ON u.id_rol = r.id_rol
            ORDER BY u.id_usuario

        """;

        return jdbcTemplate.queryForList(sql);

    }

}