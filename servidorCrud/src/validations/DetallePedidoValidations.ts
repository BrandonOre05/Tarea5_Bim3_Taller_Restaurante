export const validarDetallePedido = (
    id: number,
    pedidoId: number,
    productoId: number,
    cantidad: number,
    precioUnitario: number
): void => {
    if (isNaN(id)) throw new Error("El ID debe ser un número");
    if (!Number.isInteger(id)) throw new Error("El ID debe ser un número entero");
    if (id < 0) throw new Error("El ID no puede ser negativo");

    if (isNaN(pedidoId)) throw new Error("El ID de pedido debe ser un número");
    if (!Number.isInteger(pedidoId)) throw new Error("El ID de pedido debe ser un número entero");
    if (pedidoId < 0) throw new Error("El ID de pedido no puede ser negativo");

    if (isNaN(productoId)) throw new Error("El ID de producto debe ser un número");
    if (!Number.isInteger(productoId)) throw new Error("El ID de producto debe ser un número entero");
    if (productoId < 0) throw new Error("El ID de producto no puede ser negativo");

    if (isNaN(cantidad)) throw new Error("La cantidad debe ser un número");
    if (!Number.isInteger(cantidad)) throw new Error("La cantidad debe ser un número entero");
    if (cantidad < 1) throw new Error("La cantidad debe ser al menos 1");

    if (isNaN(precioUnitario)) throw new Error("El precio unitario debe ser un número");
    if (precioUnitario < 0) throw new Error("El precio unitario no puede ser negativo");
};

export const validarIdDetalle = (id: number): void => {
    if (isNaN(id)) throw new Error("El ID debe ser un número");
    if (id < 0) throw new Error("El ID no puede ser negativo");
    if (!Number.isInteger(id)) throw new Error("El ID debe ser un número entero");
};