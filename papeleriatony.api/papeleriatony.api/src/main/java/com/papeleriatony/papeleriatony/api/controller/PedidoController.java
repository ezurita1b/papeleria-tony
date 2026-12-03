package com.papeleriatony.papeleriatony.api.controller;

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

    // TODOS LOS PEDIDOS PARA ADMINISTRADOR
    @GetMapping
    public List<Map<String, Object>> listarTodos() {

        return listadoService.listarTodos();
    }

    // SOLO LOS PEDIDOS DEL CLIENTE
    @GetMapping("/usuario/{idUsuario}")
    public List<Map<String, Object>> listarPorUsuario(
            @PathVariable Integer idUsuario) {

        return listadoService.listarPorUsuario(
                idUsuario
        );
    }

    // DETALLE DEL PEDIDO, VALIDANDO QUE PERTENEZCA AL CLIENTE
    @GetMapping("/{idPedido}/usuario/{idUsuario}/detalles")
    public List<Map<String, Object>> listarDetalles(
            @PathVariable Integer idPedido,
            @PathVariable Integer idUsuario) {

        return listadoService.listarDetalles(
                idPedido,
                idUsuario
        );
    }

    // PRUEBA DE CONCURRENCIA QUE YA TENÍAS
    @PostMapping("/comprar")
    public ResponseEntity<String> comprarPrueba() {

        try {

            service.comprarProducto(
                    1,
                    5
            );

            return ResponseEntity.ok(
                    "Compra de prueba realizada"
            );

        } catch (RuntimeException e) {

            return ResponseEntity
                    .badRequest()
                    .body(e.getMessage());
        }
    }
}