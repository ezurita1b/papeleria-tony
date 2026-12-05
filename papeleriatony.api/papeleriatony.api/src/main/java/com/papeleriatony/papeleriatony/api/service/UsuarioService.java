package com.papeleriatony.papeleriatony.api.service;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.papeleriatony.papeleriatony.api.model.Usuario;
import com.papeleriatony.papeleriatony.api.repository.UsuarioRepository;

@Service
public class UsuarioService {

    @Autowired
    private UsuarioRepository repository;

    public List<Map<String, Object>> listar() {

        return repository.listar();
    }

    @Transactional
    public Map<String, Object> registrar(
            Usuario usuario,
            Map<String, Object> direccion) {

        validarUsuario(usuario);

        validarDireccion(direccion);

        String correoNormalizado =
                usuario.getCorreo()
                        .trim()
                        .toLowerCase();

        usuario.setCorreo(
                correoNormalizado
        );

        if (repository.existeCorreo(
                correoNormalizado
        )) {

            throw new RuntimeException(
                    "Ya existe una cuenta con ese correo"
            );
        }

        Integer idRolCliente =
                repository.obtenerRolCliente();

        if (idRolCliente == null) {

            throw new RuntimeException(
                    "No existe el rol CLIENTE"
            );
        }

        usuario.setIdRol(
                idRolCliente
        );

        usuario.setEstado(
                true
        );

        Integer idUsuario =
                repository.guardar(
                        usuario
                );

        if (idUsuario == null) {

            throw new RuntimeException(
                    "No fue posible registrar el usuario"
            );
        }

        repository.guardarDireccion(
                idUsuario,
                direccion
        );

        Map<String, Object> respuesta =
                new LinkedHashMap<>();

        respuesta.put(
                "mensaje",
                "Cuenta creada correctamente"
        );

        respuesta.put(
                "id_usuario",
                idUsuario
        );

        respuesta.put(
                "correo",
                usuario.getCorreo()
        );

        respuesta.put(
                "rol",
                "CLIENTE"
        );

        return respuesta;
    }

    private void validarUsuario(
            Usuario usuario) {

        if (usuario == null) {

            throw new RuntimeException(
                    "No se recibieron los datos del usuario"
            );
        }

        if (estaVacio(usuario.getNombre())) {

            throw new RuntimeException(
                    "El nombre es obligatorio"
            );
        }

        if (estaVacio(
                usuario.getApellidoPaterno()
        )) {

            throw new RuntimeException(
                    "El apellido paterno es obligatorio"
            );
        }

        if (estaVacio(usuario.getCorreo())) {

            throw new RuntimeException(
                    "El correo es obligatorio"
            );
        }

        if (!usuario.getCorreo().matches(
                "^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$"
        )) {

            throw new RuntimeException(
                    "El formato del correo no es válido"
            );
        }

        if (estaVacio(usuario.getTelefono())) {

            throw new RuntimeException(
                    "El teléfono es obligatorio"
            );
        }

        if (estaVacio(usuario.getPassword())) {

            throw new RuntimeException(
                    "La contraseña es obligatoria"
            );
        }

        if (usuario.getPassword().length() < 4) {

            throw new RuntimeException(
                    "La contraseña debe tener al menos 4 caracteres"
            );
        }

        usuario.setNombre(
                usuario.getNombre().trim()
        );

        usuario.setApellidoPaterno(
                usuario.getApellidoPaterno().trim()
        );

        usuario.setApellidoMaterno(
                usuario.getApellidoMaterno() == null
                        ? ""
                        : usuario.getApellidoMaterno().trim()
        );

        usuario.setTelefono(
                usuario.getTelefono().trim()
        );
    }

    private void validarDireccion(
            Map<String, Object> direccion) {

        if (direccion == null) {

            throw new RuntimeException(
                    "La dirección es obligatoria"
            );
        }

        validarCampoDireccion(
                direccion,
                "calle",
                "La calle es obligatoria"
        );

        validarCampoDireccion(
                direccion,
                "numero",
                "El número es obligatorio"
        );

        validarCampoDireccion(
                direccion,
                "colonia",
                "La colonia es obligatoria"
        );

        validarCampoDireccion(
                direccion,
                "municipio",
                "El municipio es obligatorio"
        );

        validarCampoDireccion(
                direccion,
                "estado",
                "El estado es obligatorio"
        );

        validarCampoDireccion(
                direccion,
                "codigoPostal",
                "El código postal es obligatorio"
        );
    }

    private void validarCampoDireccion(
            Map<String, Object> direccion,
            String campo,
            String mensaje) {

        Object valor =
                direccion.get(campo);

        if (
            valor == null ||
            valor.toString().isBlank()
        ) {

            throw new RuntimeException(
                    mensaje
            );
        }
    }

    private boolean estaVacio(
            String texto) {

        return texto == null
                || texto.isBlank();
    }
}