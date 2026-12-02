package com.papeleriatony.papeleriatony.api.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.papeleriatony.papeleriatony.api.service.PedidoListadoService;
import com.papeleriatony.papeleriatony.api.service.PedidoService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/pedidos")
public class PedidoController {

   
    private PedidoService service;
@Autowired
private PedidoListadoService listadoService;
@GetMapping
public List<Map<String,Object>> listar() {

    return listadoService.listar();

}
    @PostMapping("/comprar")
    public String comprar() {

        service.comprarProducto(
                1,
                5
        );

        return "Compra realizada correctamente";

    }

}