export type MetodoPago = "EFECTIVO" | "TARJETA" | "TRANSFERENCIA";

export interface Pago {
    id: number;
    pedidoId: number;
    monto: number;
    metodo: MetodoPago;
    fecha: string;
    referencia?: string;
}