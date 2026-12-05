package com.papeleriatony.papeleriatony.api.service;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.EmptyResultDataAccessException;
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

    public List<Map<String, Object>> listarDetallesCliente(
            Integer idPedido,
            Integer idUsuario) {

        return repository.listarDetallesCliente(
                idPedido,
                idUsuario
        );
    }

    public Map<String, Object> obtenerDetalleCompleto(
            Integer idPedido) {

        try {

            return repository.obtenerDetalleCompleto(
                    idPedido
            );

        } catch (EmptyResultDataAccessException e) {

            throw new RuntimeException(
                    "El pedido solicitado no existe"
            );
        }
    }
}