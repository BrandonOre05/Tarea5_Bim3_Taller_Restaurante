import { IncomingMessage, ServerResponse } from "node:http";
import { PedidoService } from "../services/PedidoService.js";
import { DetallePedidoService } from "../services/DetallePedidoService.js";
import { PagoService } from "../services/PagoService.js";
import { validarIdPedido } from "../validations/PedidoValidations.js";

const pedidoService = new PedidoService();
const detalleService = new DetallePedidoService();
const pagoService = new PagoService();

export async function routerPedidos(req: IncomingMessage, res: ServerResponse) {
    res.setHeader("Content-Type", "application/json");
    const url = req.url ?? "";
    const metodo = req.method ?? "";

    try {
        if (metodo === "GET" && url === "/pedidos") {
            const pedidos = await pedidoService.listar();
            res.writeHead(200);
            res.end(JSON.stringify({
                success: true,
                data: pedidos,
                total: pedidos.length
            }));
            return;
        }

        if (metodo === "GET" && url === "/pedidos/abiertos") {
            const pedidos = await pedidoService.getPedidosAbiertos();
            res.writeHead(200);
            res.end(JSON.stringify({
                success: true,
                data: pedidos,
                total: pedidos.length
            }));
            return;
        }

        if (metodo === "GET" && url.startsWith("/pedidos/mesa/")) {
            try {
                const separador = url.split("/");
                const mesaId = Number(separador[3]);
                const pedidos = await pedidoService.getPedidosPorMesa(mesaId);
                res.writeHead(200);
                res.end(JSON.stringify({
                    success: true,
                    data: pedidos,
                    total: pedidos.length
                }));
                return;
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({
                    success: false,
                    error: (error as Error).message
                }));
            }
        }

        if (metodo === "GET" && url.startsWith("/pedidos/cliente/")) {
            try {
                const separador = url.split("/");
                const clienteId = Number(separador[3]);
                const pedidos = await pedidoService.getPedidosPorCliente(clienteId);
                res.writeHead(200);
                res.end(JSON.stringify({
                    success: true,
                    data: pedidos,
                    total: pedidos.length
                }));
                return;
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({
                    success: false,
                    error: (error as Error).message
                }));
            }
        }

        if (metodo === "POST" && url === "/pedidos") {
            let body = "";
            req.on("data", (chunk: Buffer) => { body += chunk.toString(); });
            req.on("end", async () => {
                try {
                    const pedido = JSON.parse(body);
                    await pedidoService.abrirPedido(pedido);
                    res.writeHead(201);
                    res.end(JSON.stringify({
                        success: true,
                        message: "Pedido abierto exitosamente",
                        data: pedido
                    }));
                } catch (error) {
                    res.writeHead(400);
                    res.end(JSON.stringify({
                        success: false,
                        error: (error as Error).message
                    }));
                }
            });
            return;
        }

        if (metodo === "GET" && url.startsWith("/pedidos/buscar/")) {
            try {
                const separador = url.split("/");
                const id = Number(separador[3]);
                validarIdPedido(id);
                const pedido = await pedidoService.buscar(id);
                res.writeHead(200);
                res.end(JSON.stringify({
                    success: true,
                    data: pedido
                }));
                return;
            } catch (error) {
                res.writeHead(404);
                res.end(JSON.stringify({
                    success: false,
                    error: (error as Error).message
                }));
            }
        }

        if (metodo === "PUT" && url.startsWith("/pedidos/estado/")) {
            let body = "";
            req.on("data", (chunk: Buffer) => { body += chunk.toString(); });
            req.on("end", async () => {
                try {
                    const separador = url.split("/");
                    const id = Number(separador[3]);
                    const { estado } = JSON.parse(body);
                    await pedidoService.actualizarEstado(id, estado);
                    res.writeHead(200);
                    res.end(JSON.stringify({
                        success: true,
                        message: `Estado del pedido actualizado a ${estado}`
                    }));
                } catch (error) {
                    res.writeHead(400);
                    res.end(JSON.stringify({
                        success: false,
                        error: (error as Error).message
                    }));
                }
            });
            return;
        }

        if (metodo === "POST" && url === "/pedidos/detalles") {
            let body = "";
            req.on("data", (chunk: Buffer) => { body += chunk.toString(); });
            req.on("end", async () => {
                try {
                    const detalle = JSON.parse(body);
                    await detalleService.agregar(detalle);
                    res.writeHead(201);
                    res.end(JSON.stringify({
                        success: true,
                        message: "Producto agregado al pedido",
                        data: detalle
                    }));
                } catch (error) {
                    res.writeHead(400);
                    res.end(JSON.stringify({
                        success: false,
                        error: (error as Error).message
                    }));
                }
            });
            return;
        }

        if (metodo === "GET" && url.startsWith("/pedidos/detalles/")) {
            try {
                const separador = url.split("/");
                const pedidoId = Number(separador[3]);
                const detalles = await detalleService.buscarPorPedido(pedidoId);
                res.writeHead(200);
                res.end(JSON.stringify({
                    success: true,
                    data: detalles,
                    total: detalles.length
                }));
                return;
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({
                    success: false,
                    error: (error as Error).message
                }));
            }
        }

        if (metodo === "PUT" && url === "/pedidos/detalles") {
            let body = "";
            req.on("data", (chunk: Buffer) => { body += chunk.toString(); });
            req.on("end", async () => {
                try {
                    const detalle = JSON.parse(body);
                    await detalleService.actualizar(detalle);
                    res.writeHead(200);
                    res.end(JSON.stringify({
                        success: true,
                        message: "Detalle actualizado correctamente",
                        data: detalle
                    }));
                } catch (error) {
                    res.writeHead(400);
                    res.end(JSON.stringify({
                        success: false,
                        error: (error as Error).message
                    }));
                }
            });
            return;
        }

        if (metodo === "DELETE" && url.startsWith("/pedidos/detalles/delete/")) {
            try {
                const separador = url.split("/");
                const id = Number(separador[4]);
                await detalleService.eliminar(id);
                res.writeHead(200);
                res.end(JSON.stringify({
                    success: true,
                    message: `Detalle con ID ${id} eliminado correctamente`
                }));
            } catch (error) {
                res.writeHead(404);
                res.end(JSON.stringify({
                    success: false,
                    error: (error as Error).message
                }));
            }
            return;
        }

        if (metodo === "POST" && url === "/pedidos/pagar") {
            let body = "";
            req.on("data", (chunk: Buffer) => { body += chunk.toString(); });
            req.on("end", async () => {
                try {
                    const pago = JSON.parse(body);
                    await pagoService.registrarPago(pago);
                    res.writeHead(201);
                    res.end(JSON.stringify({
                        success: true,
                        message: "Pago registrado y pedido cerrado exitosamente",
                        data: pago
                    }));
                } catch (error) {
                    res.writeHead(400);
                    res.end(JSON.stringify({
                        success: false,
                        error: (error as Error).message
                    }));
                }
            });
            return;
        }

        if (metodo === "POST" && url.startsWith("/pedidos/dividir/")) {
            let body = "";
            req.on("data", (chunk: Buffer) => { body += chunk.toString(); });
            req.on("end", async () => {
                try {
                    const separador = url.split("/");
                    const pedidoId = Number(separador[3]);
                    const { numeroPersonas } = JSON.parse(body);
                    const resultado = await pagoService.dividirCuenta(pedidoId, numeroPersonas);
                    res.writeHead(200);
                    res.end(JSON.stringify({
                        success: true,
                        data: resultado
                    }));
                } catch (error) {
                    res.writeHead(400);
                    res.end(JSON.stringify({
                        success: false,
                        error: (error as Error).message
                    }));
                }
            });
            return;
        }

        if (metodo === "GET" && url.startsWith("/reportes/ventas")) {
            try {
                const urlObj = new URL(url, `http://${req.headers.host}`);
                const fechaInicio = urlObj.searchParams.get("fechaInicio") || new Date().toISOString().split('T')[0];
                const fechaFin = urlObj.searchParams.get("fechaFin") || new Date().toISOString().split('T')[0];
                const reporte = await pagoService.getVentasPorPeriodo(fechaInicio, fechaFin);
                res.writeHead(200);
                res.end(JSON.stringify({
                    success: true,
                    data: reporte
                }));
                return;
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({
                    success: false,
                    error: (error as Error).message
                }));
            }
        }

        if (metodo === "GET" && url === "/reportes/mas-vendidos") {
            try {
                const reporte = await pagoService.getProductosMasVendidos();
                res.writeHead(200);
                res.end(JSON.stringify({
                    success: true,
                    data: reporte
                }));
                return;
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({
                    success: false,
                    error: (error as Error).message
                }));
            }
        }

        res.writeHead(405);
        res.end(JSON.stringify({
            success: false,
            error: "Método no permitido",
            message: `El método ${metodo} no está permitido para esta ruta`
        }));

    } catch (error) {
        res.writeHead(500);
        res.end(JSON.stringify({
            success: false,
            error: "Error interno del servidor",
            message: (error as Error).message
        }));
    }
}