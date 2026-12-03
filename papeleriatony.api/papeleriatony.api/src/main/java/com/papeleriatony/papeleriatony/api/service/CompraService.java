package com.papeleriatony.papeleriatony.api.service;

import java.math.BigDecimal;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.papeleriatony.papeleriatony.api.repository.CompraRepository;

@Service
public class CompraService {

    @Autowired
    private CompraRepository repository;

    @Transactional
    public Map<String, Object> comprar(
            Integer idUsuario,
            List<Map<String, Object>> productos,
            String metodoPago) {

        if (idUsuario == null) {
            throw new RuntimeException(
                    "No se encontró el usuario de la compra"
            );
        }

        if (productos == null || productos.isEmpty()) {
            throw new RuntimeException(
                    "El carrito está vacío"
            );
        }

        if (metodoPago == null || metodoPago.isBlank()) {
            metodoPago = "SIMULADO";
        }

        Integer idDireccion =
                repository.buscarDireccionUsuario(
                        idUsuario
                );

        Integer idPedido =
                repository.crearPedido(
                        idUsuario,
                        idDireccion
                );

        for (Map<String, Object> item : productos) {

            Integer idProducto =
                    convertirEntero(
                            item.get("id_producto")
                    );

            Integer cantidad =
                    convertirEntero(
                            item.get("cantidad")
                    );

            if (idProducto == null) {
                throw new RuntimeException(
                        "Producto inválido en el carrito"
                );
            }

            if (cantidad == null || cantidad <= 0) {
                throw new RuntimeException(
                        "La cantidad debe ser mayor que cero"
                );
            }

            /*
             * FOR UPDATE bloquea la fila hasta terminar
             * la transacción y evita compras simultáneas
             * con el mismo stock.
             */
            Map<String, Object> producto =
                    repository.bloquearProducto(
                            idProducto
                    );

            Boolean estado =
                    (Boolean) producto.get("estado");

            if (Boolean.FALSE.equals(estado)) {
                throw new RuntimeException(
                        "El producto "
                        + producto.get("nombre")
                        + " no está disponible"
                );
            }

            Integer stock =
                    convertirEntero(
                            producto.get("stock")
                    );

            if (stock == null || stock < cantidad) {
                throw new RuntimeException(
                        "Stock insuficiente para "
                        + producto.get("nombre")
                );
            }

            /*
             * Se utiliza el precio de PostgreSQL,
             * no el precio enviado por el navegador.
             */
            BigDecimal precio =
                    convertirDecimal(
                            producto.get("precio")
                    );

            repository.crearDetalle(
                    idPedido,
                    idProducto,
                    cantidad,
                    precio
            );
        }

        repository.actualizarTotal(
                idPedido
        );

        BigDecimal total =
                repository.obtenerTotal(
                        idPedido
                );

        repository.crearPago(
                idPedido,
                metodoPago
        );

        repository.marcarPedidoPagado(
                idPedido
        );

        repository.crearEnvio(
                idPedido
        );

        Map<String, Object> ticket =
                new LinkedHashMap<>();

        ticket.put(
                "mensaje",
                "Compra realizada correctamente"
        );

        ticket.put(
                "id_pedido",
                idPedido
        );

        ticket.put(
                "id_usuario",
                idUsuario
        );

        ticket.put(
                "id_direccion",
                idDireccion
        );

        ticket.put(
                "metodo_pago",
                metodoPago
        );

        ticket.put(
                "total",
                total
        );

        ticket.put(
                "estado_pedido",
                "PAGADO"
        );

        ticket.put(
                "estado_envio",
                "PREPARANDO"
        );

        return ticket;
    }

    private Integer convertirEntero(Object valor) {

        if (valor == null) {
            return null;
        }

        if (valor instanceof Number numero) {
            return numero.intValue();
        }

        return Integer.valueOf(
                valor.toString()
        );
    }

    private BigDecimal convertirDecimal(Object valor) {

        if (valor == null) {
            return BigDecimal.ZERO;
        }

        if (valor instanceof BigDecimal decimal) {
            return decimal;
        }

        return new BigDecimal(
                valor.toString()
        );
    }
}