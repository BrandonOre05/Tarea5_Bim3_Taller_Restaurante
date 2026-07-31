import { IncomingMessage, ServerResponse } from "node:http";
import { CategoriaService } from "../services/CategoriaService.js";
import { validarIdCategoria } from "../validations/CategoriaValidations.js";

const service = new CategoriaService();

export async function routerCategorias(req: IncomingMessage, res: ServerResponse) {
    res.setHeader("Content-Type", "application/json");
    const url = req.url ?? "";
    const metodo = req.method ?? "";

    try {
        if (metodo === "GET" && url === "/categorias") {
            const categorias = await service.listar();
            res.writeHead(200);
            res.end(JSON.stringify({
                success: true,
                data: categorias,
                total: categorias.length
            }));
            return;
        }

        if (metodo === "POST" && url === "/categorias") {
            let body = "";
            req.on("data", (chunk: Buffer) => { body += chunk.toString(); });
            req.on("end", async () => {
                try {
                    const categoria = JSON.parse(body);
                    await service.agregar(categoria);
                    res.writeHead(201);
                    res.end(JSON.stringify({
                        success: true,
                        message: "Categoría creada exitosamente",
                        data: categoria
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

        if (metodo === "GET" && url.startsWith("/categorias/buscar/")) {
            try {
                const separador = url.split("/");
                const id = Number(separador[3]);
                validarIdCategoria(id);
                const categoria = await service.buscar(id);
                res.writeHead(200);
                res.end(JSON.stringify({
                    success: true,
                    data: categoria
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

        if (metodo === "PUT" && url === "/categorias") {
            let body = "";
            req.on("data", (chunk: Buffer) => { body += chunk.toString(); });
            req.on("end", async () => {
                try {
                    const categoria = JSON.parse(body);
                    await service.actualizar(categoria);
                    res.writeHead(200);
                    res.end(JSON.stringify({
                        success: true,
                        message: "Categoría actualizada correctamente",
                        data: categoria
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

        if (metodo === "DELETE" && url.startsWith("/categorias/delete/")) {
            try {
                const separador = url.split("/");
                const id = Number(separador[3]);
                await service.eliminar(id);
                res.writeHead(200);
                res.end(JSON.stringify({
                    success: true,
                    message: `Categoría con ID ${id} eliminada correctamente`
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