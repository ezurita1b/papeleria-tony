package com.papeleriatony.papeleriatony.api.controller;

import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.papeleriatony.papeleriatony.api.service.ActualizarEstadoService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/actualizar-estado")
public class ActualizarEstadoController {

    @Autowired
    private ActualizarEstadoService service;

    @PostMapping
    public ResponseEntity<Map<String, Object>> actualizar(
            @RequestParam Integer pedido,
            @RequestParam String estado) {

        Map<String, Object> respuesta =
                new LinkedHashMap<>();

        try {

            service.actualizar(
                    pedido,
                    estado
            );

            respuesta.put(
                    "mensaje",
                    "Estado del pedido actualizado correctamente"
            );

            respuesta.put(
                    "id_pedido",
                    pedido
            );

            respuesta.put(
                    "estado",
                    estado.toUpperCase()
            );

            return ResponseEntity.ok(
                    respuesta
            );

        } catch (Exception e) {

            /*
             * PostgreSQL puede añadir contexto adicional.
             * Mostramos un mensaje sencillo al frontend.
             */
            String mensaje =
                    obtenerMensajeLimpio(e);

            respuesta.put(
                    "mensaje",
                    mensaje
            );

            return ResponseEntity
                    .badRequest()
                    .body(respuesta);
        }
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

            return "No fue posible actualizar el pedido";
        }

        if (mensaje.contains("El pedido")) {

            return mensaje.substring(
                    mensaje.indexOf("El pedido")
            );
        }

        if (mensaje.contains("Un pedido")) {

            return mensaje.substring(
                    mensaje.indexOf("Un pedido")
            );
        }

        if (mensaje.contains("No existe un envío")) {

            return mensaje.substring(
                    mensaje.indexOf("No existe un envío")
            );
        }

        return mensaje;
    }
}