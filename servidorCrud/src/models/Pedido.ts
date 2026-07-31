import { EstadoPedido } from "./EstadoPedido.js";

export interface Pedido {
    id: number;
    mesaId: number;
    clienteId: number;
    fecha: string;
    estado: EstadoPedido;
    total: number;
    propina: number;
}