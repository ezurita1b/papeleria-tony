package com.papeleriatony.papeleriatony.api.service;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.stereotype.Service;

import com.papeleriatony.papeleriatony.api.repository.EnvioRepository;

@Service
public class EnvioService {

    @Autowired
    private EnvioRepository repository;

    public List<Map<String, Object>> listar() {

        return repository.listar();
    }

    public Map<String, Object> obtenerDetalle(
            Integer idEnvio) {

        try {

            Map<String, Object> envio =
                    repository.buscarPorId(
                            idEnvio
                    );

            Integer idPedido =
                    ((Number) envio.get(
                            "id_pedido"
                    )).intValue();

            List<Map<String, Object>> productos =
                    repository.listarProductos(
                            idPedido
                    );

            Map<String, Object> respuesta =
                    new LinkedHashMap<>();

            respuesta.put(
                    "envio",
                    envio
            );

            respuesta.put(
                    "productos",
                    productos
            );

            return respuesta;

        } catch (EmptyResultDataAccessException e) {

            throw new RuntimeException(
                    "El envío solicitado no existe"
            );
        }
    }
}