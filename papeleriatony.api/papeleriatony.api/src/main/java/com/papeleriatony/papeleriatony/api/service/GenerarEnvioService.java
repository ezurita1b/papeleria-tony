package com.papeleriatony.papeleriatony.api.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.papeleriatony.papeleriatony.api.repository.GenerarEnvioRepository;

@Service
public class GenerarEnvioService {

    @Autowired
    private GenerarEnvioRepository repository;

    public void generar(
            Integer pedido,
            String paqueteria,
            String guia){

        repository.generar(
                pedido,
                paqueteria,
                guia
        );

    }

}