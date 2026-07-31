import { IncomingMessage, ServerResponse } from "node:http";
import { routerClientes } from "./clientesRouter.js";
import { routerMesas } from "./mesasRouter.js";
import { routerCategorias } from "./categoriasRouter.js";
import { routerProductos } from "./productosRouter.js";
import { routerPedidos } from "./pedidosRouter.js";

export async function router(req: IncomingMessage, res: ServerResponse) {
    res.setHeader("Content-Type", "application/json");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        res.writeHead(204);
        res.end();
        return;
    }

    const url = req.url ?? "";

    try {
        if (url.startsWith("/clientes")) {
            await routerClientes(req, res);
            return;
        }

        if (url.startsWith("/mesas")) {
            await routerMesas(req, res);
            return;
        }

        if (url.startsWith("/categorias")) {
            await routerCategorias(req, res);
            return;
        }

        if (url.startsWith("/productos")) {
            await routerProductos(req, res);
            return;
        }

        if (url.startsWith("/pedidos") || url.startsWith("/reportes")) {
            await routerPedidos(req, res);
            return;
        }

        res.writeHead(404);
        res.end(JSON.stringify({
            success: false,
            error: "Ruta no encontrada",
            message: `La ruta ${url} no existe`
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