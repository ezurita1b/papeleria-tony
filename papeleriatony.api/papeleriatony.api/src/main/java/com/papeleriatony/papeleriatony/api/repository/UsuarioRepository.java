package com.papeleriatony.papeleriatony.api.repository;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.papeleriatony.papeleriatony.api.model.Usuario;

@Repository
public class UsuarioRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public List<Map<String, Object>> listar() {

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

        return jdbcTemplate.queryForList(sql);
    }

    public boolean existeCorreo(
            String correo) {

        String sql = """
            SELECT COUNT(*)
            FROM usuario
            WHERE LOWER(TRIM(correo)) =
                  LOWER(TRIM(?))
        """;

        Integer cantidad =
                jdbcTemplate.queryForObject(
                        sql,
                        Integer.class,
                        correo
                );

        return cantidad != null
                && cantidad > 0;
    }

    public Integer obtenerRolCliente() {

        String sql = """
            SELECT id_rol
            FROM rol
            WHERE UPPER(TRIM(nombre)) = 'CLIENTE'
            LIMIT 1
        """;

        return jdbcTemplate.queryForObject(
                sql,
                Integer.class
        );
    }

    public Integer guardar(
            Usuario usuario) {

        String sql = """
            INSERT INTO usuario(
                id_rol,
                nombre,
                apellido_paterno,
                apellido_materno,
                correo,
                password,
                telefono,
                estado
            )
            VALUES(
                ?, ?, ?, ?, ?, ?, ?, TRUE
            )
            RETURNING id_usuario
        """;

        return jdbcTemplate.queryForObject(
                sql,
                Integer.class,
                usuario.getIdRol(),
                usuario.getNombre(),
                usuario.getApellidoPaterno(),
                usuario.getApellidoMaterno(),
                usuario.getCorreo(),
                usuario.getPassword(),
                usuario.getTelefono()
        );
    }

    public void guardarDireccion(
            Integer idUsuario,
            Map<String, Object> direccion) {

        String sql = """
            INSERT INTO direccion(
                id_usuario,
                calle,
                numero,
                colonia,
                municipio,
                estado,
                codigo_postal,
                referencias
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """;

        jdbcTemplate.update(
                sql,
                idUsuario,
                obtenerTexto(
                        direccion,
                        "calle"
                ),
                obtenerTexto(
                        direccion,
                        "numero"
                ),
                obtenerTexto(
                        direccion,
                        "colonia"
                ),
                obtenerTexto(
                        direccion,
                        "municipio"
                ),
                obtenerTexto(
                        direccion,
                        "estado"
                ),
                obtenerTexto(
                        direccion,
                        "codigoPostal"
                ),
                obtenerTexto(
                        direccion,
                        "referencias"
                )
        );
    }

    private String obtenerTexto(
            Map<String, Object> datos,
            String campo) {

        Object valor =
                datos.get(campo);

        return valor == null
                ? ""
                : valor.toString().trim();
    }
}