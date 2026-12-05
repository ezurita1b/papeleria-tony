package com.papeleriatony.papeleriatony.api.controller;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.papeleriatony.papeleriatony.api.model.Usuario;
import com.papeleriatony.papeleriatony.api.service.UsuarioService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/usuarios")
public class UsuarioController {

    @Autowired
    private UsuarioService service;

    @GetMapping
    public List<Map<String, Object>> listar() {

        return service.listar();
    }

    @PostMapping("/registro")
    public ResponseEntity<Map<String, Object>> registrar(
            @RequestBody Map<String, Object> datos) {

        try {

            Usuario usuario =
                    convertirUsuario(
                            datos
                    );

            @SuppressWarnings("unchecked")
            Map<String, Object> direccion =
                    (Map<String, Object>)
                            datos.get("direccion");

            Map<String, Object> respuesta =
                    service.registrar(
                            usuario,
                            direccion
                    );

            return ResponseEntity.ok(
                    respuesta
            );

        } catch (Exception e) {

            Map<String, Object> error =
                    new LinkedHashMap<>();

            error.put(
                    "mensaje",
                    obtenerMensajeLimpio(e)
            );

            return ResponseEntity
                    .badRequest()
                    .body(error);
        }
    }

    private Usuario convertirUsuario(
            Map<String, Object> datos) {

        Usuario usuario =
                new Usuario();

        usuario.setNombre(
                obtenerTexto(
                        datos,
                        "nombre"
                )
        );

        usuario.setApellidoPaterno(
                obtenerTexto(
                        datos,
                        "apellidoPaterno"
                )
        );

        usuario.setApellidoMaterno(
                obtenerTexto(
                        datos,
                        "apellidoMaterno"
                )
        );

        usuario.setCorreo(
                obtenerTexto(
                        datos,
                        "correo"
                )
        );

        usuario.setPassword(
                obtenerTexto(
                        datos,
                        "password"
                )
        );

        usuario.setTelefono(
                obtenerTexto(
                        datos,
                        "telefono"
                )
        );

        return usuario;
    }

    private String obtenerTexto(
            Map<String, Object> datos,
            String campo) {

        Object valor =
                datos.get(campo);

        return valor == null
                ? ""
                : valor.toString();
    }

    private String obtenerMensajeLimpio(
            Exception excepcion) {

        Throwable causa =
                excepcion;

        while (causa.getCause() != null) {

            causa =
                    causa.getCause();
        }

        String mensaje =
                causa.getMessage();

        if (mensaje == null
                || mensaje.isBlank()) {

            return "No fue posible crear la cuenta";
        }

        return mensaje
                .split("\n")[0]
                .replace("ERROR:", "")
                .trim();
    }
}