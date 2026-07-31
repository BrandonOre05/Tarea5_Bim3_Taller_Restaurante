import { Cliente } from "../models/Cliente.js";
import { ClienteRepository } from "../data/ClienteRepository.js";
import { validarCliente, validarIdCliente } from "../validations/ClienteValidations.js";

export class ClienteService {
    private repository = new ClienteRepository();

    async listar(): Promise<Cliente[]> {
        return await this.repository.obtenerClientes();
    }

    async agregar(cliente: Cliente): Promise<void> {
        const clientes = await this.repository.obtenerClientes();

        const existeId = clientes.some(c => c.id === cliente.id);
        if (existeId) {
            throw new Error("El ID ya está registrado");
        }

        const existeEmail = clientes.some(c => c.email === cliente.email);
        if (existeEmail) {
            throw new Error("El email ya está registrado");
        }

        validarCliente(cliente.id, cliente.nombre, cliente.telefono, cliente.email, cliente.direccion);

        clientes.push(cliente);
        await this.repository.guardarClientes(clientes);
        console.log("Cliente agregado correctamente.");
    }

    async buscar(id: number): Promise<Cliente> {
        const clientes = await this.repository.obtenerClientes();
        validarIdCliente(id);
        const cliente = clientes.find(c => c.id === id);
        if (!cliente) {
            throw new Error(`Cliente con ID ${id} no encontrado`);
        }
        return cliente;
    }

    async actualizar(cliente: Cliente): Promise<void> {
        const clientes = await this.repository.obtenerClientes();
        const indice = clientes.findIndex(c => c.id === cliente.id);

        if (indice === -1) {
            throw new Error(`Cliente con ID ${cliente.id} no encontrado`);
        }

        validarCliente(cliente.id, cliente.nombre, cliente.telefono, cliente.email, cliente.direccion);

        const existeEmail = clientes.some((c, i) => c.email === cliente.email && i !== indice);
        if (existeEmail) {
            throw new Error("El email ya está registrado por otro cliente");
        }

        clientes[indice] = cliente;
        await this.repository.guardarClientes(clientes);
        console.log("Cliente actualizado correctamente.");
    }

    async eliminar(id: number): Promise<void> {
        const clientes = await this.repository.obtenerClientes();
        validarIdCliente(id);

        const nuevos = clientes.filter(c => c.id !== id);
        if (nuevos.length === clientes.length) {
            throw new Error(`Cliente con ID ${id} no encontrado`);
        }

        await this.repository.guardarClientes(nuevos);
        console.log("Cliente eliminado correctamente.");
    }
}