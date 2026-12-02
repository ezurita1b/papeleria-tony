package com.papeleriatony.papeleriatony.api.service;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.papeleriatony.papeleriatony.api.repository.TotalPedidoRepository;

@Service
public class TotalPedidoService {

    @Autowired
    private TotalPedidoRepository repository;

    public Map<String,Object> consultar(
            Integer idPedido){

        return repository.consultar(
                idPedido
        );

    }

}