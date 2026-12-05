package com.papeleriatony.papeleriatony.api.service;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.papeleriatony.papeleriatony.api.model.Categoria;
import com.papeleriatony.papeleriatony.api.repository.CategoriaRepository;

@Service
public class CategoriaService {

    @Autowired
    private CategoriaRepository repository;

    public List<Map<String, Object>> listar() {

        return repository.listar();
    }

    public Map<String, Object> buscarPorId(
            Integer id) {

        try {

            return repository.buscarPorId(id);

        } catch (EmptyResultDataAccessException e) {

            throw new RuntimeException(
                    "La categoría no existe"
            );
        }
    }

    @Transactional
    public void guardar(
            Categoria categoria) {

        validarCategoria(categoria);

        if (repository.existeNombre(
                categoria.getNombre(),
                null
        )) {

            throw new RuntimeException(
                    "Ya existe una categoría con ese nombre"
            );
        }

        int filas =
                repository.guardar(categoria);

        if (filas == 0) {

            throw new RuntimeException(
                    "No fue posible registrar la categoría"
            );
        }
    }

    @Transactional
    public void actualizar(
            Integer id,
            Categoria categoria) {

        buscarPorId(id);

        validarCategoria(categoria);

        if (repository.existeNombre(
                categoria.getNombre(),
                id
        )) {

            throw new RuntimeException(
                    "Ya existe otra categoría con ese nombre"
            );
        }

        int filas =
                repository.actualizar(
                        id,
                        categoria
                );

        if (filas == 0) {

            throw new RuntimeException(
                    "No fue posible actualizar la categoría"
            );
        }
    }

    @Transactional
    public void eliminar(
            Integer id) {

        buscarPorId(id);

        int productos =
                repository.contarProductos(id);

        if (productos > 0) {

            throw new RuntimeException(
                    "No se puede eliminar la categoría porque tiene "
                    + productos
                    + " producto(s) relacionado(s)"
            );
        }

        int filas =
                repository.eliminar(id);

        if (filas == 0) {

            throw new RuntimeException(
                    "No fue posible eliminar la categoría"
            );
        }
    }

    private void validarCategoria(
            Categoria categoria) {

        if (categoria == null) {

            throw new RuntimeException(
                    "No se recibieron datos de la categoría"
            );
        }

        if (categoria.getNombre() == null
                || categoria.getNombre().isBlank()) {

            throw new RuntimeException(
                    "El nombre de la categoría es obligatorio"
            );
        }

        categoria.setNombre(
                categoria.getNombre().trim()
        );

        if (categoria.getDescripcion() == null) {

            categoria.setDescripcion("");

        } else {

            categoria.setDescripcion(
                    categoria.getDescripcion().trim()
            );
        }
    }
}