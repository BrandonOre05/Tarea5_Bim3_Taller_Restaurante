import { readFile, writeFile } from "node:fs/promises";
import { Categoria } from "../models/Categoria.js";

export class CategoriaRepository {
    private ruta = "./src/data/categorias.json";

    async obtenerCategorias(): Promise<Categoria[]> {
        try {
            const datos = await readFile(this.ruta, "utf-8");
            return JSON.parse(datos);
        } catch (error) {
            return [];
        }
    }

    async guardarCategorias(categorias: Categoria[]): Promise<void> {
        try {
            await writeFile(this.ruta, JSON.stringify(categorias, null, 4));
        } catch (error) {
            console.error("Error al guardar las categorías");
            throw error;
        }
    }
}