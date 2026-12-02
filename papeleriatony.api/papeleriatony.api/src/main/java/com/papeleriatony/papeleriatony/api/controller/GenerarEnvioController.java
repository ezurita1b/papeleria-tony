package com.papeleriatony.papeleriatony.api.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.papeleriatony.papeleriatony.api.service.GenerarEnvioService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/generar-envio")
public class GenerarEnvioController {

    @Autowired
    private GenerarEnvioService service;

    @PostMapping
    public String generar(
            @RequestParam Integer pedido,
            @RequestParam String paqueteria,
            @RequestParam String guia){

        service.generar(
                pedido,
                paqueteria,
                guia
        );

        return "Envío generado correctamente";

    }

}