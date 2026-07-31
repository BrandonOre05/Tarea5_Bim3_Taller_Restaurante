import { IncomingMessage, ServerResponse } from "node:http";
import { ClienteService } from "../services/ClienteService.js";
import { validarIdCliente } from "../validations/ClienteValidations.js";

const service = new ClienteService();

export async function routerClientes(req: IncomingMessage, res: ServerResponse) {
    res.setHeader("Content-Type", "application/json");
    const url = req.url ?? "";
    const metodo = req.method ?? "";

    try {
        if (metodo === "GET" && url === "/clientes") {
            const clientes = await service.listar();
            res.writeHead(200);
            res.end(JSON.stringify({
                success: true,
                data: clientes,
                total: clientes.length
            }));
            return;
        }

        if (metodo === "POST" && url === "/clientes") {
            let body = "";
            req.on("data", (chunk: Buffer) => { body += chunk.toString(); });
            req.on("end", async () => {
                try {
                    const cliente = JSON.parse(body);
                    await service.agregar(cliente);
                    res.writeHead(201);
                    res.end(JSON.stringify({
                        success: true,
                        message: "Cliente creado exitosamente",
                        data: cliente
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

        if (metodo === "GET" && url.startsWith("/clientes/buscar/")) {
            try {
                const separador = url.split("/");
                const id = Number(separador[3]);
                validarIdCliente(id);
                const cliente = await service.buscar(id);
                res.writeHead(200);
                res.end(JSON.stringify({
                    success: true,
                    data: cliente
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

        if (metodo === "PUT" && url === "/clientes") {
            let body = "";
            req.on("data", (chunk: Buffer) => { body += chunk.toString(); });
            req.on("end", async () => {
                try {
                    const cliente = JSON.parse(body);
                    await service.actualizar(cliente);
                    res.writeHead(200);
                    res.end(JSON.stringify({
                        success: true,
                        message: "Cliente actualizado correctamente",
                        data: cliente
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

        if (metodo === "DELETE" && url.startsWith("/clientes/delete/")) {
            try {
                const separador = url.split("/");
                const id = Number(separador[3]);
                await service.eliminar(id);
                res.writeHead(200);
                res.end(JSON.stringify({
                    success: true,
                    message: `Cliente con ID ${id} eliminado correctamente`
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