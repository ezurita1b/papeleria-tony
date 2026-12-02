package com.papeleriatony.papeleriatony.api.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.papeleriatony.papeleriatony.api.service.TotalPedidoService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/total-pedido")
public class TotalPedidoController {

    @Autowired
    private TotalPedidoService service;

    @GetMapping
    public Map<String,Object> consultar(
            @RequestParam Integer pedido){

        return service.consultar(
                pedido
        );

    }

}