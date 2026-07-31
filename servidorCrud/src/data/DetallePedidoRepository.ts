import { readFile, writeFile } from "node:fs/promises";
import { DetallePedido } from "../models/DetallePedido.js";

export class DetallePedidoRepository {
    private ruta = "./src/data/detallesPedido.json";

    async obtenerDetalles(): Promise<DetallePedido[]> {
        try {
            const datos = await readFile(this.ruta, "utf-8");
            return JSON.parse(datos);
        } catch (error) {
            return [];
        }
    }

    async guardarDetalles(detalles: DetallePedido[]): Promise<void> {
        try {
            await writeFile(this.ruta, JSON.stringify(detalles, null, 4));
        } catch (error) {
            console.error("Error al guardar los detalles");
            throw error;
        }
    }
}