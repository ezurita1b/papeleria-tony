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

import com.papeleriatony.papeleriatony.api.model.Categoria;
import com.papeleriatony.papeleriatony.api.service.CategoriaService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/categorias")
public class CategoriaController {

    @Autowired
    private CategoriaService service;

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
            @RequestBody Categoria categoria) {

        try {

            service.guardar(categoria);

            return ResponseEntity.ok(
                    crearMensaje(
                            "Categoría registrada correctamente"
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
            @RequestBody Categoria categoria) {

        try {

            service.actualizar(
                    id,
                    categoria
            );

            return ResponseEntity.ok(
                    crearMensaje(
                            "Categoría actualizada correctamente"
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

            service.eliminar(id);

            return ResponseEntity.ok(
                    crearMensaje(
                            "Categoría eliminada correctamente"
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