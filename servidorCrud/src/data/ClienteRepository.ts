import { readFile, writeFile } from "node:fs/promises";
import { Cliente } from "../models/Cliente.js";

export class ClienteRepository {
    private ruta = "./src/data/clientes.json";

    async obtenerClientes(): Promise<Cliente[]> {
        try {
            const datos = await readFile(this.ruta, "utf-8");
            return JSON.parse(datos);
        } catch (error) {
            return [];
        }
    }

    async guardarClientes(clientes: Cliente[]): Promise<void> {
        try {
            await writeFile(this.ruta, JSON.stringify(clientes, null, 4));
        } catch (error) {
            console.error("Error al guardar los clientes");
            throw error;
        }
    }
}