import { Categoria } from "../models/Categoria.js";
import { CategoriaRepository } from "../data/CategoriaRepository.js";
import { validarCategoria, validarIdCategoria } from "../validations/CategoriaValidations.js";

export class CategoriaService {
    private repository = new CategoriaRepository();

    async listar(): Promise<Categoria[]> {
        return await this.repository.obtenerCategorias();
    }

    async agregar(categoria: Categoria): Promise<void> {
        const categorias = await this.repository.obtenerCategorias();

        const existeId = categorias.some(c => c.id === categoria.id);
        if (existeId) {
            throw new Error("El ID ya está registrado");
        }

        const existeNombre = categorias.some(c => c.nombre.toUpperCase() === categoria.nombre.toUpperCase());
        if (existeNombre) {
            throw new Error("El nombre de categoría ya está registrado");
        }

        validarCategoria(categoria.id, categoria.nombre, categoria.descripcion);

        categorias.push(categoria);
        await this.repository.guardarCategorias(categorias);
        console.log("Categoría agregada correctamente.");
    }

    async buscar(id: number): Promise<Categoria> {
        const categorias = await this.repository.obtenerCategorias();
        validarIdCategoria(id);
        const categoria = categorias.find(c => c.id === id);
        if (!categoria) {
            throw new Error(`Categoría con ID ${id} no encontrada`);
        }
        return categoria;
    }

    async actualizar(categoria: Categoria): Promise<void> {
        const categorias = await this.repository.obtenerCategorias();
        const indice = categorias.findIndex(c => c.id === categoria.id);

        if (indice === -1) {
            throw new Error(`Categoría con ID ${categoria.id} no encontrada`);
        }

        validarCategoria(categoria.id, categoria.nombre, categoria.descripcion);

        const existeNombre = categorias.some((c, i) => 
            c.nombre.toUpperCase() === categoria.nombre.toUpperCase() && i !== indice
        );
        if (existeNombre) {
            throw new Error("El nombre de categoría ya está registrado por otra categoría");
        }

        categorias[indice] = categoria;
        await this.repository.guardarCategorias(categorias);
        console.log("Categoría actualizada correctamente.");
    }

    async eliminar(id: number): Promise<void> {
        const categorias = await this.repository.obtenerCategorias();
        validarIdCategoria(id);

        const nuevos = categorias.filter(c => c.id !== id);
        if (nuevos.length === categorias.length) {
            throw new Error(`Categoría con ID ${id} no encontrada`);
        }

        await this.repository.guardarCategorias(nuevos);
        console.log("Categoría eliminada correctamente.");
    }
}