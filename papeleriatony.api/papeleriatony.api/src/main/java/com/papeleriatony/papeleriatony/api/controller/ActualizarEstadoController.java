package com.papeleriatony.papeleriatony.api.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.papeleriatony.papeleriatony.api.service.ActualizarEstadoService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/actualizar-estado")
public class ActualizarEstadoController {

    @Autowired
    private ActualizarEstadoService service;

    @PostMapping
    public String actualizar(
            @RequestParam Integer pedido,
            @RequestParam String estado){

        service.actualizar(
                pedido,
                estado
        );

        return "Estado actualizado";

    }

}