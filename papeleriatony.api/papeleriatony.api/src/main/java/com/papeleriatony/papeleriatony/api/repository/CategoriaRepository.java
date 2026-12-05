package com.papeleriatony.papeleriatony.api.repository;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.papeleriatony.papeleriatony.api.model.Categoria;

@Repository
public class CategoriaRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public List<Map<String, Object>> listar() {

        String sql = """
            SELECT
                id_categoria,
                nombre,
                descripcion
            FROM categoria
            ORDER BY id_categoria
        """;

        return jdbcTemplate.queryForList(sql);
    }

    public Map<String, Object> buscarPorId(
            Integer id) {

        String sql = """
            SELECT
                id_categoria,
                nombre,
                descripcion
            FROM categoria
            WHERE id_categoria = ?
        """;

        return jdbcTemplate.queryForMap(
                sql,
                id
        );
    }

    public boolean existeNombre(
            String nombre,
            Integer idExcluir) {

        Integer cantidad;

        if (idExcluir == null) {

            String sql = """
                SELECT COUNT(*)
                FROM categoria
                WHERE LOWER(TRIM(nombre)) =
                      LOWER(TRIM(?))
            """;

            cantidad =
                    jdbcTemplate.queryForObject(
                            sql,
                            Integer.class,
                            nombre
                    );

        } else {

            String sql = """
                SELECT COUNT(*)
                FROM categoria
                WHERE LOWER(TRIM(nombre)) =
                      LOWER(TRIM(?))
                  AND id_categoria <> ?
            """;

            cantidad =
                    jdbcTemplate.queryForObject(
                            sql,
                            Integer.class,
                            nombre,
                            idExcluir
                    );
        }

        return cantidad != null
                && cantidad > 0;
    }

    public int guardar(
            Categoria categoria) {

        String sql = """
            INSERT INTO categoria(
                nombre,
                descripcion
            )
            VALUES (?, ?)
        """;

        return jdbcTemplate.update(
                sql,
                categoria.getNombre(),
                categoria.getDescripcion()
        );
    }

    public int actualizar(
            Integer id,
            Categoria categoria) {

        String sql = """
            UPDATE categoria
            SET
                nombre = ?,
                descripcion = ?
            WHERE id_categoria = ?
        """;

        return jdbcTemplate.update(
                sql,
                categoria.getNombre(),
                categoria.getDescripcion(),
                id
        );
    }

    public int contarProductos(
            Integer idCategoria) {

        String sql = """
            SELECT COUNT(*)
            FROM producto
            WHERE id_categoria = ?
        """;

        Integer cantidad =
                jdbcTemplate.queryForObject(
                        sql,
                        Integer.class,
                        idCategoria
                );

        return cantidad == null
                ? 0
                : cantidad;
    }

    public int eliminar(
            Integer id) {

        String sql = """
            DELETE FROM categoria
            WHERE id_categoria = ?
        """;

        return jdbcTemplate.update(
                sql,
                id
        );
    }
}