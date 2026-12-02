package com.papeleriatony.papeleriatony.api.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.papeleriatony.papeleriatony.api.repository.ActualizarPrecioRepository;

@Service
public class ActualizarPrecioService {

    @Autowired
    private ActualizarPrecioRepository repository;

    public void actualizar(
            Integer categoria,
            Double porcentaje){

        repository.actualizar(
                categoria,
                porcentaje
        );

    }

}