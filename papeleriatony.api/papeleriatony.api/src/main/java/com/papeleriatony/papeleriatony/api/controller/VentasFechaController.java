package com.papeleriatony.papeleriatony.api.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.papeleriatony.papeleriatony.api.service.VentasFechaService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/ventas-fecha")
public class VentasFechaController {

    @Autowired
    private VentasFechaService service;

    @GetMapping
    public Map<String,Object> consultar(
            @RequestParam String inicio,
            @RequestParam String fin){

        return service.consultar(
                inicio,
                fin
        );

    }

}