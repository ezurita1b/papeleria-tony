package com.papeleriatony.papeleriatony.api.repository;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class LoginRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public Map<String,Object> login(
            String correo,
            String password){

        String sql = """

            SELECT
                u.id_usuario,
                u.nombre,
                u.correo,
                r.nombre AS rol
            FROM usuario u
            INNER JOIN rol r
                ON u.id_rol = r.id_rol
            WHERE u.correo = ?
            AND u.password = ?
            AND u.estado = true

        """;

        return jdbcTemplate.queryForMap(
                sql,
                correo,
                password
        );

    }

}
