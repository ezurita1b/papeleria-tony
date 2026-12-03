package com.papeleriatony.papeleriatony.api.controller;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.papeleriatony.papeleriatony.api.service.CompraService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/compras")
public class CompraController {

    @Autowired
    private CompraService service;

    @PostMapping
    public ResponseEntity<Map<String, Object>> comprar(
            @RequestBody Map<String, Object> datos) {

        try {

            Integer idUsuario =
                    convertirEntero(
                            datos.get("id_usuario")
                    );

            String metodoPago =
                    datos.get("metodo_pago") == null
                            ? "SIMULADO"
                            : datos.get(
                                    "metodo_pago"
                            ).toString();

            @SuppressWarnings("unchecked")
            List<Map<String, Object>> productos =
                    (List<Map<String, Object>>)
                            datos.get("productos");

            Map<String, Object> respuesta =
                    service.comprar(
                            idUsuario,
                            productos,
                            metodoPago
                    );

            return ResponseEntity.ok(
                    respuesta
            );

        } catch (Exception e) {

            Map<String, Object> error =
                    new LinkedHashMap<>();

            error.put(
                    "mensaje",
                    e.getMessage()
            );

            return ResponseEntity
                    .badRequest()
                    .body(error);
        }
    }

    private Integer convertirEntero(Object valor) {

        if (valor == null) {
            return null;
        }

        if (valor instanceof Number numero) {
            return numero.intValue();
        }

        return Integer.valueOf(
                valor.toString()
        );
    }
}