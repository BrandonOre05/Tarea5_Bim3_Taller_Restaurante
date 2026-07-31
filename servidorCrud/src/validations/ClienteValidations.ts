export const validarCliente = (
    id: number,
    nombre: string,
    telefono: string,
    email: string,
    direccion: string
): void => {
    if (isNaN(id)) throw new Error("El ID debe ser un número");
    if (!Number.isInteger(id)) throw new Error("El ID debe ser un número entero");
    if (id < 0) throw new Error("El ID no puede ser negativo");

    if (nombre.trim() === "") throw new Error("El nombre no puede estar vacío");
    if (nombre.trim().length < 3) throw new Error("El nombre debe tener al menos 3 caracteres");

    if (telefono.trim() === "") throw new Error("El teléfono no puede estar vacío");
    if (telefono.length < 8) throw new Error("El teléfono debe tener al menos 8 dígitos");

    if (email.trim() === "") throw new Error("El email no puede estar vacío");
    if (!email.includes("@") || !email.includes(".")) {
        throw new Error("El email debe ser válido");
    }

    if (direccion.trim() === "") throw new Error("La dirección no puede estar vacía");
    if (direccion.trim().length < 5) throw new Error("La dirección debe tener al menos 5 caracteres");
};

export const validarIdCliente = (id: number): void => {
    if (isNaN(id)) throw new Error("El ID debe ser un número");
    if (id < 0) throw new Error("El ID no puede ser negativo");
    if (!Number.isInteger(id)) throw new Error("El ID debe ser un número entero");
};