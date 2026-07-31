import { DetallePedido } from "../models/DetallePedido";
import { DetallePedidoRepository } from "../data/DetallePedidoRepository";
import { PedidoService } from "./PedidoService";
import { ProductoService } from "./ProductoService";
import { validarDetallePedido, validarIdDetalle } from "../validations/DetallePedidoValidations";

export class DetallePedidoService {
    private repository = new DetallePedidoRepository();
    private pedidoService = new PedidoService();
    private productoService = new ProductoService();

    async listar(): Promise<DetallePedido[]> {
        return await this.repository.obtenerDetalles();
    }

    async agregar(detalle: DetallePedido): Promise<void> {
        const detalles = await this.repository.obtenerDetalles();

        // Validar ID único
        const existeId = detalles.some(d => d.id === detalle.id);
        if (existeId) {
            throw new Error("El ID ya está registrado");
        }

        // Verificar que el pedido existe y está abierto
        const pedido = await this.pedidoService.buscar(detalle.pedidoId);
        if (pedido.estado !== "ABIERTO") {
            throw new Error("Solo se pueden agregar productos a pedidos abiertos");
        }

        // Verificar que el producto existe y está disponible
        const producto = await this.productoService.buscar(detalle.productoId);
        if (!producto.disponible) {
            throw new Error("El producto no está disponible");
        }

        // Calcular subtotal
        detalle.precioUnitario = producto.precio;
        detalle.subtotal = detalle.cantidad * detalle.precioUnitario;

        // Validar datos
        validarDetallePedido(
            detalle.id,
            detalle.pedidoId,
            detalle.productoId,
            detalle.cantidad,
            detalle.precioUnitario
        );

        detalles.push(detalle);
        await this.repository.guardarDetalles(detalles);

        // Actualizar total del pedido
        await this.actualizarTotalPedido(detalle.pedidoId);

        console.log("Producto agregado al pedido correctamente.");
    }

    async buscar(id: number): Promise<DetallePedido> {
        const detalles = await this.repository.obtenerDetalles();
        validarIdDetalle(id);
        const detalle = detalles.find(d => d.id === id);
        if (!detalle) {
            throw new Error(`Detalle con ID ${id} no encontrado`);
        }
        return detalle;
    }

    async buscarPorPedido(pedidoId: number): Promise<DetallePedido[]> {
        const detalles = await this.repository.obtenerDetalles();
        return detalles.filter(d => d.pedidoId === pedidoId);
    }

    async actualizar(detalle: DetallePedido): Promise<void> {
        const detalles = await this.repository.obtenerDetalles();
        const indice = detalles.findIndex(d => d.id === detalle.id);

        if (indice === -1) {
            throw new Error(`Detalle con ID ${detalle.id} no encontrado`);
        }

        // Verificar que el pedido existe y está abierto
        const pedido = await this.pedidoService.buscar(detalle.pedidoId);
        if (pedido.estado !== "ABIERTO") {
            throw new Error("Solo se pueden actualizar productos en pedidos abiertos");
        }

        // Verificar que el producto existe y está disponible
        const producto = await this.productoService.buscar(detalle.productoId);
        if (!producto.disponible) {
            throw new Error("El producto no está disponible");
        }

        // Recalcular subtotal
        detalle.precioUnitario = producto.precio;
        detalle.subtotal = detalle.cantidad * detalle.precioUnitario;

        validarDetallePedido(
            detalle.id,
            detalle.pedidoId,
            detalle.productoId,
            detalle.cantidad,
            detalle.precioUnitario
        );

        detalles[indice] = detalle;
        await this.repository.guardarDetalles(detalles);

        // Actualizar total del pedido
        await this.actualizarTotalPedido(detalle.pedidoId);

        console.log("Detalle actualizado correctamente.");
    }

    async eliminar(id: number): Promise<void> {
        const detalles = await this.repository.obtenerDetalles();
        validarIdDetalle(id);

        const detalle = detalles.find(d => d.id === id);
        if (!detalle) {
            throw new Error(`Detalle con ID ${id} no encontrado`);
        }

        // Verificar que el pedido existe y está abierto
        const pedido = await this.pedidoService.buscar(detalle.pedidoId);
        if (pedido.estado !== "ABIERTO") {
            throw new Error("Solo se pueden eliminar productos de pedidos abiertos");
        }

        const nuevos = detalles.filter(d => d.id !== id);
        await this.repository.guardarDetalles(nuevos);

        // Actualizar total del pedido
        await this.actualizarTotalPedido(detalle.pedidoId);

        console.log("Detalle eliminado correctamente.");
    }

    async actualizarTotalPedido(pedidoId: number): Promise<void> {
        const detalles = await this.buscarPorPedido(pedidoId);
        const total = detalles.reduce((sum, d) => sum + d.subtotal, 0);

        const pedidos = await this.pedidoService["repository"].obtenerPedidos();
        const indice = pedidos.findIndex(p => p.id === pedidoId);
        if (indice !== -1) {
            pedidos[indice].total = total;
            await this.pedidoService["repository"].guardarPedidos(pedidos);
        }
    }

    async verificarPedidoVacio(pedidoId: number): Promise<boolean> {
        const detalles = await this.buscarPorPedido(pedidoId);
        return detalles.length === 0;
    }
}