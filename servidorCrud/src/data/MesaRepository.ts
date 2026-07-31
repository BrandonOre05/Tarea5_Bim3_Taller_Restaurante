import { readFile, writeFile } from "node:fs/promises";
import { Mesa } from "../models/Mesa.js";

export class MesaRepository {
    private ruta = "./src/data/mesas.json";

    async obtenerMesas(): Promise<Mesa[]> {
        try {
            const datos = await readFile(this.ruta, "utf-8");
            return JSON.parse(datos);
        } catch (error) {
            return [];
        }
    }

    async guardarMesas(mesas: Mesa[]): Promise<void> {
        try {
            await writeFile(this.ruta, JSON.stringify(mesas, null, 4));
        } catch (error) {
            console.error("Error al guardar las mesas");
            throw error;
        }
    }
}