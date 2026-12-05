package com.papeleriatony.papeleriatony.api.controller;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.papeleriatony.papeleriatony.api.service.PedidoListadoService;
import com.papeleriatony.papeleriatony.api.service.PedidoService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/pedidos")
public class PedidoController {

    @Autowired
    private PedidoService service;

    @Autowired
    private PedidoListadoService listadoService;

    // LISTADO COMPLETO PARA ADMINISTRADOR
    @GetMapping
    public List<Map<String, Object>> listarTodos() {

        return listadoService.listarTodos();
    }

    // PEDIDOS DE UN CLIENTE
    @GetMapping("/usuario/{idUsuario}")
    public List<Map<String, Object>> listarPorUsuario(
            @PathVariable Integer idUsuario) {

        return listadoService.listarPorUsuario(
                idUsuario
        );
    }

    // DETALLE COMPLETO PARA ADMINISTRADOR
    @GetMapping("/{idPedido}/detalle")
    public ResponseEntity<Map<String, Object>> detalleAdmin(
            @PathVariable Integer idPedido) {

        try {

            return ResponseEntity.ok(
                    listadoService.obtenerDetalleCompleto(
                            idPedido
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

    // DETALLES DE UN PEDIDO DEL CLIENTE
    @GetMapping("/{idPedido}/usuario/{idUsuario}/detalles")
    public List<Map<String, Object>> detallesCliente(
            @PathVariable Integer idPedido,
            @PathVariable Integer idUsuario) {

        return listadoService.listarDetallesCliente(
                idPedido,
                idUsuario
        );
    }

    // PRUEBA DE CONCURRENCIA EXISTENTE
    @PostMapping("/comprar")
    public ResponseEntity<Map<String, Object>> comprarPrueba() {

        try {

            service.comprarProducto(
                    1,
                    5
            );

            return ResponseEntity.ok(
                    crearMensaje(
                            "Compra de prueba realizada correctamente"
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