export const validarPago = (
    id: number,
    pedidoId: number,
    monto: number,
    metodo: string
): void => {
    if (isNaN(id)) throw new Error("El ID debe ser un número");
    if (!Number.isInteger(id)) throw new Error("El ID debe ser un número entero");
    if (id < 0) throw new Error("El ID no puede ser negativo");

    if (isNaN(pedidoId)) throw new Error("El ID de pedido debe ser un número");
    if (!Number.isInteger(pedidoId)) throw new Error("El ID de pedido debe ser un número entero");
    if (pedidoId < 0) throw new Error("El ID de pedido no puede ser negativo");

    if (isNaN(monto)) throw new Error("El monto debe ser un número");
    if (monto < 0) throw new Error("El monto no puede ser negativo");

    const metodosValidos = ["EFECTIVO", "TARJETA", "TRANSFERENCIA"];
    if (!metodosValidos.includes(metodo.toUpperCase())) {
        throw new Error("El método debe ser EFECTIVO, TARJETA o TRANSFERENCIA");
    }
};

export const validarIdPago = (id: number): void => {
    if (isNaN(id)) throw new Error("El ID debe ser un número");
    if (id < 0) throw new Error("El ID no puede ser negativo");
    if (!Number.isInteger(id)) throw new Error("El ID debe ser un número entero");
};