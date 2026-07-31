import { readFile, writeFile } from "node:fs/promises";
import { Pago } from "../models/Pago.js";

export class PagoRepository {
    private ruta = "./src/data/pagos.json";

    async obtenerPagos(): Promise<Pago[]> {
        try {
            const datos = await readFile(this.ruta, "utf-8");
            return JSON.parse(datos);
        } catch (error) {
            return [];
        }
    }

    async guardarPagos(pagos: Pago[]): Promise<void> {
        try {
            await writeFile(this.ruta, JSON.stringify(pagos, null, 4));
        } catch (error) {
            console.error("Error al guardar los pagos");
            throw error;
        }
    }
}