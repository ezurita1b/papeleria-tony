package com.papeleriatony.papeleriatony.api.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.papeleriatony.papeleriatony.api.repository.ActualizarEstadoRepository;

@Service
public class ActualizarEstadoService {

    @Autowired
    private ActualizarEstadoRepository repository;

    @Transactional
    public void actualizar(
            Integer idPedido,
            String estado) {

        if (idPedido == null) {

            throw new RuntimeException(
                    "El ID del pedido es obligatorio"
            );
        }

        if (estado == null
                || estado.isBlank()) {

            throw new RuntimeException(
                    "Selecciona un estado"
            );
        }

        repository.actualizar(
                idPedido,
                estado.trim().toUpperCase()
        );
    }
}