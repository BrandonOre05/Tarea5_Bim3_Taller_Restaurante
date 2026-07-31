import { Mesa, EstadoMesa } from "../models/Mesa.js";
import { MesaRepository } from "../data/MesaRepository.js";
import { validarMesa, validarIdMesa } from "../validations/MesaValidations.js";

export class MesaService {
    private repository = new MesaRepository();

    async listar(): Promise<Mesa[]> {
        return await this.repository.obtenerMesas();
    }

    async agregar(mesa: Mesa): Promise<void> {
        const mesas = await this.repository.obtenerMesas();

        const existeId = mesas.some(m => m.id === mesa.id);
        if (existeId) {
            throw new Error("El ID ya está registrado");
        }

        const existeNumero = mesas.some(m => m.numero === mesa.numero);
        if (existeNumero) {
            throw new Error("El número de mesa ya está registrado");
        }

        validarMesa(mesa.id, mesa.numero, mesa.capacidad, mesa.estado);

        mesas.push(mesa);
        await this.repository.guardarMesas(mesas);
        console.log("Mesa agregada correctamente.");
    }

    async buscar(id: number): Promise<Mesa> {
        const mesas = await this.repository.obtenerMesas();
        validarIdMesa(id);
        const mesa = mesas.find(m => m.id === id);
        if (!mesa) {
            throw new Error(`Mesa con ID ${id} no encontrada`);
        }
        return mesa;
    }

    async buscarPorNumero(numero: number): Promise<Mesa | undefined> {
        const mesas = await this.repository.obtenerMesas();
        return mesas.find(m => m.numero === numero);
    }

    async actualizar(mesa: Mesa): Promise<void> {
        const mesas = await this.repository.obtenerMesas();
        const indice = mesas.findIndex(m => m.id === mesa.id);

        if (indice === -1) {
            throw new Error(`Mesa con ID ${mesa.id} no encontrada`);
        }

        validarMesa(mesa.id, mesa.numero, mesa.capacidad, mesa.estado);

        const existeNumero = mesas.some((m, i) => m.numero === mesa.numero && i !== indice);
        if (existeNumero) {
            throw new Error("El número de mesa ya está registrado por otra mesa");
        }

        mesas[indice] = mesa;
        await this.repository.guardarMesas(mesas);
        console.log("Mesa actualizada correctamente.");
    }

    async eliminar(id: number): Promise<void> {
        const mesas = await this.repository.obtenerMesas();
        validarIdMesa(id);

        const nuevos = mesas.filter(m => m.id !== id);
        if (nuevos.length === mesas.length) {
            throw new Error(`Mesa con ID ${id} no encontrada`);
        }

        await this.repository.guardarMesas(nuevos);
        console.log("Mesa eliminada correctamente.");
    }

    async actualizarEstado(id: number, estado: EstadoMesa): Promise<void> {
        const mesa = await this.buscar(id);
        mesa.estado = estado;
        await this.actualizar(mesa);
    }
}