package com.papeleriatony.papeleriatony.api.service;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.papeleriatony.papeleriatony.api.model.Producto;
import com.papeleriatony.papeleriatony.api.repository.ProductoRepository;

@Service
public class ProductoService {

    @Autowired
    private ProductoRepository repository;

    public List<Map<String, Object>> listar() {

        return repository.listar();
    }

    public Map<String, Object> buscarPorId(
            Integer id) {

        try {

            return repository.buscarPorId(id);

        } catch (Exception e) {

            throw new RuntimeException(
                    "El producto no existe"
            );
        }
    }

    @Transactional
    public void guardar(
            Producto producto) {

        validarProducto(
                producto
        );

        if (producto.getEstado() == null) {

            producto.setEstado(true);
        }

        if (producto.getImagen() == null
                || producto.getImagen().isBlank()) {

            producto.setImagen(
                    "sin-imagen.jpg"
            );
        }

        repository.guardar(
                producto
        );
    }

    @Transactional
    public void actualizar(
            Integer id,
            Producto producto) {

        Map<String, Object> productoActual =
                buscarPorId(id);

        validarProducto(
                producto
        );

        Integer stockActual =
                ((Number) productoActual.get(
                        "stock"
                )).intValue();

        /*
         * Desde administración solamente se permite
         * aumentar el stock o mantenerlo.
         *
         * El stock disminuye mediante las compras y
         * el trigger trg_descontar_stock.
         */
        if (producto.getStock() < stockActual) {

            throw new RuntimeException(
                    "No puedes reducir el stock manualmente. "
                    + "El stock actual es "
                    + stockActual
                    + ". Las reducciones se realizan mediante compras."
            );
        }

        if (producto.getEstado() == null) {

            producto.setEstado(
                    (Boolean) productoActual.get(
                            "estado"
                    )
            );
        }

        if (producto.getImagen() == null
                || producto.getImagen().isBlank()) {

            Object imagenActual =
                    productoActual.get(
                            "imagen"
                    );

            producto.setImagen(
                    imagenActual == null
                            ? "sin-imagen.jpg"
                            : imagenActual.toString()
            );
        }

        int filas =
                repository.actualizar(
                        id,
                        producto
                );

        if (filas == 0) {

            throw new RuntimeException(
                    "No fue posible actualizar el producto"
            );
        }
    }

    @Transactional
    public void desactivar(
            Integer id) {

        buscarPorId(id);

        int filas =
                repository.desactivar(id);

        if (filas == 0) {

            throw new RuntimeException(
                    "No fue posible desactivar el producto"
            );
        }
    }

    @Transactional
    public void activar(
            Integer id) {

        buscarPorId(id);

        int filas =
                repository.activar(id);

        if (filas == 0) {

            throw new RuntimeException(
                    "No fue posible activar el producto"
            );
        }
    }

    private void validarProducto(
            Producto producto) {

        if (producto == null) {

            throw new RuntimeException(
                    "No se recibieron datos del producto"
            );
        }

        if (producto.getNombre() == null
                || producto.getNombre().isBlank()) {

            throw new RuntimeException(
                    "El nombre es obligatorio"
            );
        }

        if (producto.getIdCategoria() == null) {

            throw new RuntimeException(
                    "Selecciona una categoría"
            );
        }

        if (!repository.existeCategoria(
                producto.getIdCategoria()
        )) {

            throw new RuntimeException(
                    "La categoría seleccionada no existe"
            );
        }

        if (producto.getIdProveedor() == null) {

            throw new RuntimeException(
                    "Selecciona un proveedor"
            );
        }

        if (!repository.existeProveedor(
                producto.getIdProveedor()
        )) {

            throw new RuntimeException(
                    "El proveedor seleccionado no existe"
            );
        }

        if (producto.getPrecio() == null
                || producto.getPrecio() <= 0) {

            throw new RuntimeException(
                    "El precio debe ser mayor que cero"
            );
        }

        if (producto.getStock() == null
                || producto.getStock() < 0) {

            throw new RuntimeException(
                    "El stock no puede ser negativo"
            );
        }
    }
}