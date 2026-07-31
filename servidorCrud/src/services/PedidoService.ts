import { Pedido } from "../models/Pedido.js";
import { EstadoPedido } from "../models/EstadoPedido.js";
import { PedidoRepository } from "../data/PedidoRepository.js";
import { MesaService } from "./MesaService.js";
import { validarPedido, validarIdPedido, validarEstadoPedido } from "../validations/PedidoValidations.js";

export class PedidoService {
    private repository = new PedidoRepository();
    private mesaService = new MesaService();

    async listar(): Promise<Pedido[]> {
        return await this.repository.obtenerPedidos();
    }

    async abrirPedido(pedido: Pedido): Promise<void> {
        const pedidos = await this.repository.obtenerPedidos();

        const existeId = pedidos.some(p => p.id === pedido.id);
        if (existeId) {
            throw new Error("El ID ya está registrado");
        }

        await this.mesaService.buscar(pedido.mesaId);

        const pedidoAbierto = pedidos.some(p => p.mesaId === pedido.mesaId && p.estado === "ABIERTO");
        if (pedidoAbierto) {
            throw new Error("La mesa ya tiene un pedido abierto");
        }

        pedido.estado = "ABIERTO";
        pedido.total = 0;
        pedido.propina = 0;
        pedido.fecha = new Date().toISOString();

        validarPedido(pedido.id, pedido.mesaId, pedido.clienteId, pedido.estado);

        await this.mesaService.actualizarEstado(pedido.mesaId, "OCUPADA");

        pedidos.push(pedido);
        await this.repository.guardarPedidos(pedidos);
        console.log("Pedido abierto correctamente.");
    }

    async buscar(id: number): Promise<Pedido> {
        const pedidos = await this.repository.obtenerPedidos();
        validarIdPedido(id);
        const pedido = pedidos.find(p => p.id === id);
        if (!pedido) {
            throw new Error(`Pedido con ID ${id} no encontrado`);
        }
        return pedido;
    }

    async actualizarEstado(id: number, nuevoEstado: EstadoPedido): Promise<void> {
        const pedidos = await this.repository.obtenerPedidos();
        const indice = pedidos.findIndex(p => p.id === id);

        if (indice === -1) {
            throw new Error(`Pedido con ID ${id} no encontrado`);
        }

        const pedido = pedidos[indice];
        validarEstadoPedido(pedido.estado, nuevoEstado);

        if (pedido.estado === "PAGADO" && nuevoEstado === "CANCELADO") {
            throw new Error("No se puede cancelar un pedido ya pagado");
        }

        pedido.estado = nuevoEstado;
        pedidos[indice] = pedido;
        await this.repository.guardarPedidos(pedidos);
        console.log(`Estado del pedido actualizado a ${nuevoEstado}`);
    }

    async calcularTotal(id: number, detalles: any[]): Promise<number> {
        let total = 0;
        for (const detalle of detalles) {
            total += detalle.subtotal;
        }
        return total;
    }

    async cerrarPedido(id: number, propina: number = 0): Promise<void> {
        const pedido = await this.buscar(id);

        if (pedido.estado !== "LISTO") {
            throw new Error("El pedido debe estar en estado LISTO para poder cerrarlo");
        }

        pedido.propina = propina;
        pedido.estado = "PAGADO";
        
        const pedidos = await this.repository.obtenerPedidos();
        const indice = pedidos.findIndex(p => p.id === id);
        pedidos[indice] = pedido;
        await this.repository.guardarPedidos(pedidos);

        await this.mesaService.actualizarEstado(pedido.mesaId, "DISPONIBLE");
        console.log("Pedido cerrado y pagado correctamente.");
    }

    async getPedidosPorMesa(mesaId: number): Promise<Pedido[]> {
        const pedidos = await this.repository.obtenerPedidos();
        return pedidos.filter(p => p.mesaId === mesaId);
    }

    async getPedidosPorCliente(clienteId: number): Promise<Pedido[]> {
        const pedidos = await this.repository.obtenerPedidos();
        return pedidos.filter(p => p.clienteId === clienteId);
    }

    async getPedidosAbiertos(): Promise<Pedido[]> {
        const pedidos = await this.repository.obtenerPedidos();
        return pedidos.filter(p => p.estado === "ABIERTO" || p.estado === "EN_PREPARACION");
    }
}