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
            u.id_rol,
            u.nombre,
            u.apellido_paterno,
            u.apellido_materno,
            u.correo,
            u.telefono,
            u.fecha_registro,
            u.estado,
            r.nombre AS rol
        FROM usuario u
        INNER JOIN rol r
            ON r.id_rol = u.id_rol
        ORDER BY u.id_usuario

    """;

    return jdbcTemplate.queryForList(
            sql
    );
}

}