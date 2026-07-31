export const validarProducto = (
    id: number,
    nombre: string,
    descripcion: string,
    precio: number,
    categoriaId: number,
    disponible: boolean
): void => {
    if (isNaN(id)) throw new Error("El ID debe ser un número");
    if (!Number.isInteger(id)) throw new Error("El ID debe ser un número entero");
    if (id < 0) throw new Error("El ID no puede ser negativo");

    if (nombre.trim() === "") throw new Error("El nombre no puede estar vacío");
    if (nombre.trim().length < 3) throw new Error("El nombre debe tener al menos 3 caracteres");

    if (descripcion.trim() === "") throw new Error("La descripción no puede estar vacía");
    if (descripcion.trim().length < 5) throw new Error("La descripción debe tener al menos 5 caracteres");

    if (isNaN(precio)) throw new Error("El precio debe ser un número");
    if (precio < 0) throw new Error("El precio no puede ser negativo");

    if (isNaN(categoriaId)) throw new Error("El ID de categoría debe ser un número");
    if (!Number.isInteger(categoriaId)) throw new Error("El ID de categoría debe ser un número entero");
    if (categoriaId < 0) throw new Error("El ID de categoría no puede ser negativo");
};

export const validarIdProducto = (id: number): void => {
    if (isNaN(id)) throw new Error("El ID debe ser un número");
    if (id < 0) throw new Error("El ID no puede ser negativo");
    if (!Number.isInteger(id)) throw new Error("El ID debe ser un número entero");
};