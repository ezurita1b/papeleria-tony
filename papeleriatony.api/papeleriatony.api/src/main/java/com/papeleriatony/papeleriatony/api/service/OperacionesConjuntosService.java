package com.papeleriatony.papeleriatony.api.service;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.papeleriatony.papeleriatony.api.repository.OperacionesConjuntosRepository;

@Service
public class OperacionesConjuntosService {

    @Autowired
    private OperacionesConjuntosRepository repository;

    public List<Map<String, Object>> usuariosConActividad() {

        return repository.usuariosConActividad();
    }

    public List<Map<String, Object>> usuariosConCarritoYPedido() {

        return repository.usuariosConCarritoYPedido();
    }

    public List<Map<String, Object>> usuariosSinPedidos() {

        return repository.usuariosSinPedidos();
    }
}