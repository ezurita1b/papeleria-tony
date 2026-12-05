package com.papeleriatony.papeleriatony.api.controller;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.papeleriatony.papeleriatony.api.model.Proveedor;
import com.papeleriatony.papeleriatony.api.service.ProveedorService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/proveedores")
public class ProveedorController {

    @Autowired
    private ProveedorService service;

    @GetMapping
    public List<Map<String, Object>> listar() {

        return service.listar();
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> buscarPorId(
            @PathVariable Integer id) {

        try {

            return ResponseEntity.ok(
                    service.buscarPorId(id)
            );

        } catch (RuntimeException e) {

            return ResponseEntity
                    .badRequest()
                    .body(
                            crearMensaje(
                                    e.getMessage()
                            )
                    );
        }
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> guardar(
            @RequestBody Proveedor proveedor) {

        try {

            service.guardar(
                    proveedor
            );

            return ResponseEntity.ok(
                    crearMensaje(
                            "Proveedor registrado correctamente"
                    )
            );

        } catch (RuntimeException e) {

            return ResponseEntity
                    .badRequest()
                    .body(
                            crearMensaje(
                                    e.getMessage()
                            )
                    );
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<Map<String, Object>> actualizar(
            @PathVariable Integer id,
            @RequestBody Proveedor proveedor) {

        try {

            service.actualizar(
                    id,
                    proveedor
            );

            return ResponseEntity.ok(
                    crearMensaje(
                            "Proveedor actualizado correctamente"
                    )
            );

        } catch (RuntimeException e) {

            return ResponseEntity
                    .badRequest()
                    .body(
                            crearMensaje(
                                    e.getMessage()
                            )
                    );
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> eliminar(
            @PathVariable Integer id) {

        try {

            service.eliminar(
                    id
            );

            return ResponseEntity.ok(
                    crearMensaje(
                            "Proveedor eliminado correctamente"
                    )
            );

        } catch (RuntimeException e) {

            return ResponseEntity
                    .badRequest()
                    .body(
                            crearMensaje(
                                    e.getMessage()
                            )
                    );
        }
    }

    private Map<String, Object> crearMensaje(
            String mensaje) {

        Map<String, Object> respuesta =
                new LinkedHashMap<>();

        respuesta.put(
                "mensaje",
                mensaje
        );

        return respuesta;
    }
}