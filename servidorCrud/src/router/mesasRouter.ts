import { IncomingMessage, ServerResponse } from "node:http";
import { MesaService } from "../services/MesaService.js";
import { validarIdMesa } from "../validations/MesaValidations.js";

const service = new MesaService();

export async function routerMesas(req: IncomingMessage, res: ServerResponse) {
    res.setHeader("Content-Type", "application/json");
    const url = req.url ?? "";
    const metodo = req.method ?? "";

    try {
        if (metodo === "GET" && url === "/mesas") {
            const mesas = await service.listar();
            res.writeHead(200);
            res.end(JSON.stringify({
                success: true,
                data: mesas,
                total: mesas.length
            }));
            return;
        }

        if (metodo === "POST" && url === "/mesas") {
            let body = "";
            req.on("data", (chunk: Buffer) => { body += chunk.toString(); });
            req.on("end", async () => {
                try {
                    const mesa = JSON.parse(body);
                    await service.agregar(mesa);
                    res.writeHead(201);
                    res.end(JSON.stringify({
                        success: true,
                        message: "Mesa creada exitosamente",
                        data: mesa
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

        if (metodo === "GET" && url.startsWith("/mesas/buscar/")) {
            try {
                const separador = url.split("/");
                const id = Number(separador[3]);
                validarIdMesa(id);
                const mesa = await service.buscar(id);
                res.writeHead(200);
                res.end(JSON.stringify({
                    success: true,
                    data: mesa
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

        if (metodo === "PUT" && url === "/mesas") {
            let body = "";
            req.on("data", (chunk: Buffer) => { body += chunk.toString(); });
            req.on("end", async () => {
                try {
                    const mesa = JSON.parse(body);
                    await service.actualizar(mesa);
                    res.writeHead(200);
                    res.end(JSON.stringify({
                        success: true,
                        message: "Mesa actualizada correctamente",
                        data: mesa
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

        if (metodo === "DELETE" && url.startsWith("/mesas/delete/")) {
            try {
                const separador = url.split("/");
                const id = Number(separador[3]);
                await service.eliminar(id);
                res.writeHead(200);
                res.end(JSON.stringify({
                    success: true,
                    message: `Mesa con ID ${id} eliminada correctamente`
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

        if (metodo === "PUT" && url.startsWith("/mesas/estado/")) {
            let body = "";
            req.on("data", (chunk: Buffer) => { body += chunk.toString(); });
            req.on("end", async () => {
                try {
                    const separador = url.split("/");
                    const id = Number(separador[3]);
                    const { estado } = JSON.parse(body);
                    await service.actualizarEstado(id, estado);
                    res.writeHead(200);
                    res.end(JSON.stringify({
                        success: true,
                        message: `Estado de mesa actualizado a ${estado}`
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