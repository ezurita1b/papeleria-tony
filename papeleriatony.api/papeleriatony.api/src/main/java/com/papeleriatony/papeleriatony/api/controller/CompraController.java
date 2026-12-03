package com.papeleriatony.papeleriatony.api.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.papeleriatony.papeleriatony.api.service.CompraService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/compras")
public class CompraController {

    @Autowired
    private CompraService service;

    @PostMapping
    public String comprar(
            @RequestBody Map<String,Object> datos){

        Integer pedido =

                service.comprar(

                        (Integer) datos.get(
                                "id_usuario"
                        ),

                        (Integer) datos.get(
                                "id_direccion"
                        ),

                        (List<Map<String,Object>>)
                        datos.get(
                                "productos"
                        )

                );

        return
            "Pedido generado: "
            + pedido;

    }

}