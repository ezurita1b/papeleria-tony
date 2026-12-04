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

import com.papeleriatony.papeleriatony.api.model.Producto;
import com.papeleriatony.papeleriatony.api.service.ProductoService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/productos")
public class ProductoController {

    @Autowired
    private ProductoService service;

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
            @RequestBody Producto producto) {

        try {

            service.guardar(
                    producto
            );

            return ResponseEntity.ok(
                    crearMensaje(
                            "Producto registrado correctamente"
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
            @RequestBody Producto producto) {

        try {

            service.actualizar(
                    id,
                    producto
            );

            return ResponseEntity.ok(
                    crearMensaje(
                            "Producto actualizado correctamente"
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

    /*
     * DELETE realiza una desactivación lógica.
     * No elimina físicamente el producto para no
     * romper pedidos históricos.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> desactivar(
            @PathVariable Integer id) {

        try {

            service.desactivar(id);

            return ResponseEntity.ok(
                    crearMensaje(
                            "Producto desactivado correctamente"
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

    @PutMapping("/{id}/activar")
    public ResponseEntity<Map<String, Object>> activar(
            @PathVariable Integer id) {

        try {

            service.activar(id);

            return ResponseEntity.ok(
                    crearMensaje(
                            "Producto activado correctamente"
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