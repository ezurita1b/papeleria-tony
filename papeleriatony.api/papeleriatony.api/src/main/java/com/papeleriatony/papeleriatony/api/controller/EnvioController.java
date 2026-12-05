package com.papeleriatony.papeleriatony.api.controller;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.papeleriatony.papeleriatony.api.service.EnvioService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/envios")
public class EnvioController {

    @Autowired
    private EnvioService service;

    @GetMapping
    public List<Map<String, Object>> listar() {

        return service.listar();
    }

    @GetMapping("/{idEnvio}")
    public ResponseEntity<Map<String, Object>> obtenerDetalle(
            @PathVariable Integer idEnvio) {

        try {

            return ResponseEntity.ok(
                    service.obtenerDetalle(
                            idEnvio
                    )
            );

        } catch (RuntimeException e) {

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
}