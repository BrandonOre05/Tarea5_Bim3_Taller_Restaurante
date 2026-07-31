import { Pago, MetodoPago } from "../models/Pago.js";
import { PagoRepository } from "../data/PagoRepository.js";
import { PedidoService } from "./PedidoService.js";
import { DetallePedidoService } from "./DetallePedidoService.js";
import { validarPago, validarIdPago } from "../validations/PagoValidations.js";

export class PagoService {
    private repository = new PagoRepository();
    private pedidoService = new PedidoService();
    private detalleService = new DetallePedidoService();

    async listar(): Promise<Pago[]> {
        return await this.repository.obtenerPagos();
    }

    async registrarPago(pago: Pago): Promise<void> {
        const pagos = await this.repository.obtenerPagos();

        const existeId = pagos.some(p => p.id === pago.id);
        if (existeId) {
            throw new Error("El ID ya está registrado");
        }

        const pedido = await this.pedidoService.buscar(pago.pedidoId);

        const estaVacio = await this.detalleService.verificarPedidoVacio(pago.pedidoId);
        if (estaVacio) {
            throw new Error("No se puede pagar un pedido vacío");
        }

        if (pedido.estado !== "LISTO") {
            throw new Error("El pedido debe estar en estado LISTO para pagar");
        }

        if (pago.monto !== pedido.total) {
            throw new Error(`El monto debe ser igual al total del pedido: ${pedido.total}`);
        }

        pago.fecha = new Date().toISOString();
        validarPago(pago.id, pago.pedidoId, pago.monto, pago.metodo);

        pagos.push(pago);
        await this.repository.guardarPagos(pagos);

        await this.pedidoService.cerrarPedido(pago.pedidoId, 0);

        console.log("Pago registrado correctamente.");
    }

    async buscar(id: number): Promise<Pago> {
        const pagos = await this.repository.obtenerPagos();
        validarIdPago(id);
        const pago = pagos.find(p => p.id === id);
        if (!pago) {
            throw new Error(`Pago con ID ${id} no encontrado`);
        }
        return pago;
    }

    async buscarPorPedido(pedidoId: number): Promise<Pago[]> {
        const pagos = await this.repository.obtenerPagos();
        return pagos.filter(p => p.pedidoId === pedidoId);
    }

    async dividirCuenta(pedidoId: number, numeroPersonas: number): Promise<{ porPersona: number, total: number }> {
        if (numeroPersonas < 1) {
            throw new Error("El número de personas debe ser al menos 1");
        }

        const pedido = await this.pedidoService.buscar(pedidoId);
        const total = pedido.total;
        const porPersona = total / numeroPersonas;

        return {
            porPersona: Math.round(porPersona * 100) / 100,
            total: total
        };
    }

    async getVentasPorPeriodo(fechaInicio: string, fechaFin: string): Promise<any> {
        const pagos = await this.repository.obtenerPagos();
        const filtrados = pagos.filter(p => 
            p.fecha >= fechaInicio && p.fecha <= fechaFin
        );

        const totalVentas = filtrados.reduce((sum, p) => sum + p.monto, 0);
        return {
            totalVentas,
            cantidadPagos: filtrados.length,
            pagos: filtrados
        };
    }

    async getProductosMasVendidos(): Promise<any> {
        const detalles = await this.detalleService.listar();
        const productosMap = new Map<number, { productoId: number, cantidad: number, nombre?: string }>();

        for (const detalle of detalles) {
            if (productosMap.has(detalle.productoId)) {
                const existente = productosMap.get(detalle.productoId)!;
                existente.cantidad += detalle.cantidad;
            } else {
                productosMap.set(detalle.productoId, {
                    productoId: detalle.productoId,
                    cantidad: detalle.cantidad
                });
            }
        }

        const productos = Array.from(productosMap.values())
            .sort((a, b) => b.cantidad - a.cantidad)
            .slice(0, 10);

        for (const producto of productos) {
            try {
                const p = await new (await import("./ProductoService.js")).ProductoService().buscar(producto.productoId);
                producto.nombre = p.nombre;
            } catch (error) {
                producto.nombre = "Producto no encontrado";
            }
        }

        return productos;
    }
}