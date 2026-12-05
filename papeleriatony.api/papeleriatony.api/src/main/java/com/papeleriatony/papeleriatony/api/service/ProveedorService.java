package com.papeleriatony.papeleriatony.api.service;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.papeleriatony.papeleriatony.api.model.Proveedor;
import com.papeleriatony.papeleriatony.api.repository.ProveedorRepository;

@Service
public class ProveedorService {

    @Autowired
    private ProveedorRepository repository;

    public List<Map<String, Object>> listar() {

        return repository.listar();
    }

    public Map<String, Object> buscarPorId(
            Integer id) {

        try {

            return repository.buscarPorId(
                    id
            );

        } catch (EmptyResultDataAccessException e) {

            throw new RuntimeException(
                    "El proveedor no existe"
            );
        }
    }

    @Transactional
    public void guardar(
            Proveedor proveedor) {

        validarProveedor(
                proveedor
        );

        if (repository.existeCorreo(
                proveedor.getCorreo(),
                null
        )) {

            throw new RuntimeException(
                    "Ya existe un proveedor con ese correo"
            );
        }

        int filas =
                repository.guardar(
                        proveedor
                );

        if (filas == 0) {

            throw new RuntimeException(
                    "No fue posible registrar el proveedor"
            );
        }
    }

    @Transactional
    public void actualizar(
            Integer id,
            Proveedor proveedor) {

        buscarPorId(id);

        validarProveedor(
                proveedor
        );

        if (repository.existeCorreo(
                proveedor.getCorreo(),
                id
        )) {

            throw new RuntimeException(
                    "Ya existe otro proveedor con ese correo"
            );
        }

        int filas =
                repository.actualizar(
                        id,
                        proveedor
                );

        if (filas == 0) {

            throw new RuntimeException(
                    "No fue posible actualizar el proveedor"
            );
        }
    }

    @Transactional
    public void eliminar(
            Integer id) {

        buscarPorId(id);

        int productos =
                repository.contarProductos(
                        id
                );

        if (productos > 0) {

            throw new RuntimeException(
                    "No se puede eliminar el proveedor porque tiene "
                    + productos
                    + " producto(s) relacionado(s)"
            );
        }

        int filas =
                repository.eliminar(
                        id
                );

        if (filas == 0) {

            throw new RuntimeException(
                    "No fue posible eliminar el proveedor"
            );
        }
    }

    private void validarProveedor(
            Proveedor proveedor) {

        if (proveedor == null) {

            throw new RuntimeException(
                    "No se recibieron datos del proveedor"
            );
        }

        if (proveedor.getNombreEmpresa() == null
                || proveedor.getNombreEmpresa().isBlank()) {

            throw new RuntimeException(
                    "El nombre de la empresa es obligatorio"
            );
        }

        if (proveedor.getContacto() == null
                || proveedor.getContacto().isBlank()) {

            throw new RuntimeException(
                    "El nombre del contacto es obligatorio"
            );
        }

        if (proveedor.getTelefono() == null
                || proveedor.getTelefono().isBlank()) {

            throw new RuntimeException(
                    "El teléfono es obligatorio"
            );
        }

        if (proveedor.getCorreo() == null
                || proveedor.getCorreo().isBlank()) {

            throw new RuntimeException(
                    "El correo es obligatorio"
            );
        }

        if (!proveedor.getCorreo().matches(
                "^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$"
        )) {

            throw new RuntimeException(
                    "El formato del correo no es válido"
            );
        }

        if (proveedor.getDireccion() == null
                || proveedor.getDireccion().isBlank()) {

            throw new RuntimeException(
                    "La dirección es obligatoria"
            );
        }
    }
}