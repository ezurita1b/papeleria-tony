package com.papeleriatony.papeleriatony.api.service;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.papeleriatony.papeleriatony.api.repository.VentasFechaRepository;

@Service
public class VentasFechaService {

    @Autowired
    private VentasFechaRepository repository;

    public Map<String,Object> consultar(
            String fechaInicio,
            String fechaFin){

        return repository.consultar(
                fechaInicio,
                fechaFin
        );

    }

}