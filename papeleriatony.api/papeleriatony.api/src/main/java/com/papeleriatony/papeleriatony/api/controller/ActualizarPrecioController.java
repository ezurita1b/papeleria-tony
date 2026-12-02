package com.papeleriatony.papeleriatony.api.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.papeleriatony.papeleriatony.api.service.ActualizarPrecioService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/actualizar-precio")
public class ActualizarPrecioController {

    @Autowired
    private ActualizarPrecioService service;

    @PostMapping
    public String actualizar(

            @RequestParam Integer categoria,

            @RequestParam Double porcentaje) {

        service.actualizar(
                categoria,
                porcentaje
        );

        return "Precios actualizados";

    }

}


