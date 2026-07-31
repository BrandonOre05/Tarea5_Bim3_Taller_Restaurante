import { EstadoPedido } from "../models/EstadoPedido.js";

export const validarPedido = (
    id: number,
    mesaId: number,
    clienteId: number,
    estado: string
): void => {
    if (isNaN(id)) throw new Error("El ID debe ser un número");
    if (!Number.isInteger(id)) throw new Error("El ID debe ser un número entero");
    if (id < 0) throw new Error("El ID no puede ser negativo");

    if (isNaN(mesaId)) throw new Error("El ID de mesa debe ser un número");
    if (!Number.isInteger(mesaId)) throw new Error("El ID de mesa debe ser un número entero");
    if (mesaId < 0) throw new Error("El ID de mesa no puede ser negativo");

    if (isNaN(clienteId)) throw new Error("El ID de cliente debe ser un número");
    if (!Number.isInteger(clienteId)) throw new Error("El ID de cliente debe ser un número entero");
    if (clienteId < 0) throw new Error("El ID de cliente no puede ser negativo");

    const estadosValidos: EstadoPedido[] = ["ABIERTO", "EN_PREPARACION", "LISTO", "PAGADO", "CANCELADO"];
    if (!estadosValidos.includes(estado.toUpperCase() as EstadoPedido)) {
        throw new Error("El estado debe ser ABIERTO, EN_PREPARACION, LISTO, PAGADO o CANCELADO");
    }
};

export const validarIdPedido = (id: number): void => {
    if (isNaN(id)) throw new Error("El ID debe ser un número");
    if (id < 0) throw new Error("El ID no puede ser negativo");
    if (!Number.isInteger(id)) throw new Error("El ID debe ser un número entero");
};

export const validarEstadoPedido = (estadoActual: string, nuevoEstado: string): void => {
    const estadosPermitidos: Record<string, string[]> = {
        "ABIERTO": ["EN_PREPARACION", "CANCELADO"],
        "EN_PREPARACION": ["LISTO"],
        "LISTO": ["PAGADO"],
        "PAGADO": [],
        "CANCELADO": []
    };

    if (!estadosPermitidos[estadoActual]?.includes(nuevoEstado)) {
        throw new Error(`No se puede cambiar de ${estadoActual} a ${nuevoEstado}`);
    }
};