package com.papeleriatony.papeleriatony.api.repository;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.papeleriatony.papeleriatony.api.model.Proveedor;

@Repository
public class ProveedorRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public List<Map<String, Object>> listar() {

        String sql = """
            SELECT
                id_proveedor,
                nombre_empresa,
                contacto,
                telefono,
                correo,
                direccion
            FROM proveedor
            ORDER BY id_proveedor
        """;

        return jdbcTemplate.queryForList(sql);
    }

    public Map<String, Object> buscarPorId(
            Integer id) {

        String sql = """
            SELECT
                id_proveedor,
                nombre_empresa,
                contacto,
                telefono,
                correo,
                direccion
            FROM proveedor
            WHERE id_proveedor = ?
        """;

        return jdbcTemplate.queryForMap(
                sql,
                id
        );
    }

    public boolean existeCorreo(
            String correo,
            Integer idExcluir) {

        String sql;

        Integer cantidad;

        if (idExcluir == null) {

            sql = """
                SELECT COUNT(*)
                FROM proveedor
                WHERE LOWER(correo) = LOWER(?)
            """;

            cantidad =
                    jdbcTemplate.queryForObject(
                            sql,
                            Integer.class,
                            correo
                    );

        } else {

            sql = """
                SELECT COUNT(*)
                FROM proveedor
                WHERE LOWER(correo) = LOWER(?)
                  AND id_proveedor <> ?
            """;

            cantidad =
                    jdbcTemplate.queryForObject(
                            sql,
                            Integer.class,
                            correo,
                            idExcluir
                    );
        }

        return cantidad != null
                && cantidad > 0;
    }

    public int guardar(
            Proveedor proveedor) {

        String sql = """
            INSERT INTO proveedor(
                nombre_empresa,
                contacto,
                telefono,
                correo,
                direccion
            )
            VALUES (?, ?, ?, ?, ?)
        """;

        return jdbcTemplate.update(
                sql,
                proveedor.getNombreEmpresa(),
                proveedor.getContacto(),
                proveedor.getTelefono(),
                proveedor.getCorreo(),
                proveedor.getDireccion()
        );
    }

    public int actualizar(
            Integer id,
            Proveedor proveedor) {

        String sql = """
            UPDATE proveedor
            SET
                nombre_empresa = ?,
                contacto = ?,
                telefono = ?,
                correo = ?,
                direccion = ?
            WHERE id_proveedor = ?
        """;

        return jdbcTemplate.update(
                sql,
                proveedor.getNombreEmpresa(),
                proveedor.getContacto(),
                proveedor.getTelefono(),
                proveedor.getCorreo(),
                proveedor.getDireccion(),
                id
        );
    }

    public int contarProductos(
            Integer idProveedor) {

        String sql = """
            SELECT COUNT(*)
            FROM producto
            WHERE id_proveedor = ?
        """;

        Integer cantidad =
                jdbcTemplate.queryForObject(
                        sql,
                        Integer.class,
                        idProveedor
                );

        return cantidad == null
                ? 0
                : cantidad;
    }

    public int eliminar(
            Integer id) {

        String sql = """
            DELETE FROM proveedor
            WHERE id_proveedor = ?
        """;

        return jdbcTemplate.update(
                sql,
                id
        );
    }
}