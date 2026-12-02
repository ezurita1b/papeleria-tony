package com.papeleriatony.papeleriatony.api.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.papeleriatony.papeleriatony.api.repository.ActualizarEstadoRepository;

@Service
public class ActualizarEstadoService {

    @Autowired
    private ActualizarEstadoRepository repository;

    public void actualizar(
            Integer idPedido,
            String estado){

        repository.actualizar(
                idPedido,
                estado
        );

    }

}
