package com.papeleriatony.papeleriatony.api.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.papeleriatony.papeleriatony.api.service.StockBajoService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/stock-bajo")
public class StockBajoController {

    @Autowired
    private StockBajoService service;

    @GetMapping
    public List<Map<String,Object>> listar() {

        return service.listar();

    }

}