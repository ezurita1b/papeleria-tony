package com.papeleriatony.papeleriatony.api.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.papeleriatony.papeleriatony.api.service.OperacionesConjuntosService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/operaciones-conjuntos")
public class OperacionesConjuntosController {

    @Autowired
    private OperacionesConjuntosService service;

    @GetMapping("/union")
    public List<Map<String, Object>> union() {

        return service.usuariosConActividad();
    }

    @GetMapping("/intersect")
    public List<Map<String, Object>> intersect() {

        return service.usuariosConCarritoYPedido();
    }

    @GetMapping("/except")
    public List<Map<String, Object>> except() {

        return service.usuariosSinPedidos();
    }
}