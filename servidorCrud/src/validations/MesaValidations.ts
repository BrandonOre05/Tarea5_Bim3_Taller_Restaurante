export const validarMesa = (
    id: number,
    numero: number,
    capacidad: number,
    estado: string
): void => {
    if (isNaN(id)) throw new Error("El ID debe ser un número");
    if (!Number.isInteger(id)) throw new Error("El ID debe ser un número entero");
    if (id < 0) throw new Error("El ID no puede ser negativo");

    if (isNaN(numero)) throw new Error("El número debe ser un número");
    if (!Number.isInteger(numero)) throw new Error("El número debe ser un número entero");
    if (numero < 0) throw new Error("El número no puede ser negativo");

    if (isNaN(capacidad)) throw new Error("La capacidad debe ser un número");
    if (!Number.isInteger(capacidad)) throw new Error("La capacidad debe ser un número entero");
    if (capacidad < 1) throw new Error("La capacidad debe ser al menos 1");

    const estadosValidos = ["DISPONIBLE", "OCUPADA", "RESERVADA"];
    if (!estadosValidos.includes(estado.toUpperCase())) {
        throw new Error("El estado debe ser DISPONIBLE, OCUPADA o RESERVADA");
    }
};

export const validarIdMesa = (id: number): void => {
    if (isNaN(id)) throw new Error("El ID debe ser un número");
    if (id < 0) throw new Error("El ID no puede ser negativo");
    if (!Number.isInteger(id)) throw new Error("El ID debe ser un número entero");
};