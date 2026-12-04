package com.papeleriatony.papeleriatony.api.repository;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.papeleriatony.papeleriatony.api.model.Producto;

@Repository
public class ProductoRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    // LISTAR TODOS, INCLUYENDO INACTIVOS
    public List<Map<String, Object>> listar() {

        String sql = """
            SELECT
                p.id_producto,
                p.id_categoria,
                p.id_proveedor,
                p.nombre,
                p.descripcion,
                c.nombre AS categoria,
                pr.nombre_empresa AS proveedor,
                p.precio,
                p.stock,
                p.imagen,
                p.estado,
                p.fecha_alta
            FROM producto p
            INNER JOIN categoria c
                ON c.id_categoria = p.id_categoria
            INNER JOIN proveedor pr
                ON pr.id_proveedor = p.id_proveedor
            ORDER BY p.id_producto
        """;

        return jdbcTemplate.queryForList(sql);
    }

    // BUSCAR POR ID
    public Map<String, Object> buscarPorId(
            Integer id) {

        String sql = """
            SELECT
                id_producto,
                id_categoria,
                id_proveedor,
                nombre,
                descripcion,
                precio,
                stock,
                imagen,
                estado,
                fecha_alta
            FROM producto
            WHERE id_producto = ?
        """;

        return jdbcTemplate.queryForMap(
                sql,
                id
        );
    }

    // COMPROBAR CATEGORÍA
    public boolean existeCategoria(
            Integer idCategoria) {

        String sql = """
            SELECT COUNT(*)
            FROM categoria
            WHERE id_categoria = ?
        """;

        Integer cantidad =
                jdbcTemplate.queryForObject(
                        sql,
                        Integer.class,
                        idCategoria
                );

        return cantidad != null
                && cantidad > 0;
    }

    // COMPROBAR PROVEEDOR
    public boolean existeProveedor(
            Integer idProveedor) {

        String sql = """
            SELECT COUNT(*)
            FROM proveedor
            WHERE id_proveedor = ?
        """;

        Integer cantidad =
                jdbcTemplate.queryForObject(
                        sql,
                        Integer.class,
                        idProveedor
                );

        return cantidad != null
                && cantidad > 0;
    }

    // INSERTAR
    public int guardar(
            Producto producto) {

        String sql = """
            INSERT INTO producto(
                id_categoria,
                id_proveedor,
                nombre,
                descripcion,
                precio,
                stock,
                imagen,
                estado
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """;

        return jdbcTemplate.update(
                sql,
                producto.getIdCategoria(),
                producto.getIdProveedor(),
                producto.getNombre(),
                producto.getDescripcion(),
                producto.getPrecio(),
                producto.getStock(),
                producto.getImagen(),
                producto.getEstado()
        );
    }

    // ACTUALIZAR
    public int actualizar(
            Integer id,
            Producto producto) {

        String sql = """
            UPDATE producto
            SET
                id_categoria = ?,
                id_proveedor = ?,
                nombre = ?,
                descripcion = ?,
                precio = ?,
                stock = ?,
                imagen = ?,
                estado = ?
            WHERE id_producto = ?
        """;

        return jdbcTemplate.update(
                sql,
                producto.getIdCategoria(),
                producto.getIdProveedor(),
                producto.getNombre(),
                producto.getDescripcion(),
                producto.getPrecio(),
                producto.getStock(),
                producto.getImagen(),
                producto.getEstado(),
                id
        );
    }

    // DESACTIVACIÓN LÓGICA
    public int desactivar(
            Integer id) {

        String sql = """
            UPDATE producto
            SET estado = FALSE
            WHERE id_producto = ?
        """;

        return jdbcTemplate.update(
                sql,
                id
        );
    }

    // ACTIVAR
    public int activar(
            Integer id) {

        String sql = """
            UPDATE producto
            SET estado = TRUE
            WHERE id_producto = ?
        """;

        return jdbcTemplate.update(
                sql,
                id
        );
    }
}