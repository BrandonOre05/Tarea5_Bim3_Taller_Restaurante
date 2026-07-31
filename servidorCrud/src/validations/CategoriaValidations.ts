export const validarCategoria = (
    id: number,
    nombre: string,
    descripcion: string
): void => {
    if (isNaN(id)) throw new Error("El ID debe ser un número");
    if (!Number.isInteger(id)) throw new Error("El ID debe ser un número entero");
    if (id < 0) throw new Error("El ID no puede ser negativo");

    if (nombre.trim() === "") throw new Error("El nombre no puede estar vacío");
    if (nombre.trim().length < 3) throw new Error("El nombre debe tener al menos 3 caracteres");

    if (descripcion.trim() === "") throw new Error("La descripción no puede estar vacía");
    if (descripcion.trim().length < 5) throw new Error("La descripción debe tener al menos 5 caracteres");
};

export const validarIdCategoria = (id: number): void => {
    if (isNaN(id)) throw new Error("El ID debe ser un número");
    if (id < 0) throw new Error("El ID no puede ser negativo");
    if (!Number.isInteger(id)) throw new Error("El ID debe ser un número entero");
};