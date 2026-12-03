package com.papeleriatony.papeleriatony.api.service;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.papeleriatony.papeleriatony.api.repository.PedidoListadoRepository;

@Service
public class PedidoListadoService {

    @Autowired
    private PedidoListadoRepository repository;

    public List<Map<String, Object>> listarTodos() {

        return repository.listarTodos();
    }

    public List<Map<String, Object>> listarPorUsuario(
            Integer idUsuario) {

        return repository.listarPorUsuario(
                idUsuario
        );
    }

    public List<Map<String, Object>> listarDetalles(
            Integer idPedido,
            Integer idUsuario) {

        return repository.listarDetalles(
                idPedido,
                idUsuario
        );
    }
}