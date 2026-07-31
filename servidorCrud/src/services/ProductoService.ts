import { Producto } from "../models/Producto";
import { ProductoRepository } from "../data/ProductoRepository";
import { validarProducto, validarIdProducto } from "../validations/ProductoValidations";

export class ProductoService {
    private repository = new ProductoRepository();

    async listar(): Promise<Producto[]> {
        return await this.repository.obtenerProductos();
    }

    async agregar(producto: Producto): Promise<void> {
        const productos = await this.repository.obtenerProductos();

        // Validar ID único
        const existeId = productos.some(p => p.id === producto.id);
        if (existeId) {
            throw new Error("El ID ya está registrado");
        }

        // Validar nombre único
        const existeNombre = productos.some(p => p.nombre.toUpperCase() === producto.nombre.toUpperCase());
        if (existeNombre) {
            throw new Error("El nombre del producto ya está registrado");
        }

        // Validar datos
        validarProducto(
            producto.id,
            producto.nombre,
            producto.descripcion,
            producto.precio,
            producto.categoriaId,
            producto.disponible
        );

        productos.push(producto);
        await this.repository.guardarProductos(productos);
        console.log("Producto agregado correctamente.");
    }

    async buscar(id: number): Promise<Producto> {
        const productos = await this.repository.obtenerProductos();
        validarIdProducto(id);
        const producto = productos.find(p => p.id === id);
        if (!producto) {
            throw new Error(`Producto con ID ${id} no encontrado`);
        }
        return producto;
    }

    async buscarPorCategoria(categoriaId: number): Promise<Producto[]> {
        const productos = await this.repository.obtenerProductos();
        return productos.filter(p => p.categoriaId === categoriaId);
    }

    async actualizar(producto: Producto): Promise<void> {
        const productos = await this.repository.obtenerProductos();
        const indice = productos.findIndex(p => p.id === producto.id);

        if (indice === -1) {
            throw new Error(`Producto con ID ${producto.id} no encontrado`);
        }

        validarProducto(
            producto.id,
            producto.nombre,
            producto.descripcion,
            producto.precio,
            producto.categoriaId,
            producto.disponible
        );

        // Verificar nombre único (excluyendo el mismo producto)
        const existeNombre = productos.some((p, i) => 
            p.nombre.toUpperCase() === producto.nombre.toUpperCase() && i !== indice
        );
        if (existeNombre) {
            throw new Error("El nombre del producto ya está registrado por otro producto");
        }

        productos[indice] = producto;
        await this.repository.guardarProductos(productos);
        console.log("Producto actualizado correctamente.");
    }

    async eliminar(id: number): Promise<void> {
        const productos = await this.repository.obtenerProductos();
        validarIdProducto(id);

        const nuevos = productos.filter(p => p.id !== id);
        if (nuevos.length === productos.length) {
            throw new Error(`Producto con ID ${id} no encontrado`);
        }

        await this.repository.guardarProductos(nuevos);
        console.log("Producto eliminado correctamente.");
    }
}