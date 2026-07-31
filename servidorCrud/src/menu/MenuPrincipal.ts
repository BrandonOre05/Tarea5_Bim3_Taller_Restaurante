import { rl } from "../utils/Readline.js";
import { ClienteService } from "../services/ClienteService.js";
import { MesaService } from "../services/MesaService.js";
import { CategoriaService } from "../services/CategoriaService.js";
import { ProductoService } from "../services/ProductoService.js";
import { PedidoService } from "../services/PedidoService.js";
import { DetallePedidoService } from "../services/DetallePedidoService.js";
import { PagoService } from "../services/PagoService.js";
import { Cliente } from "../models/Cliente.js";
import { Mesa, EstadoMesa } from "../models/Mesa.js";
import { Categoria } from "../models/Categoria.js";
import { Producto } from "../models/Producto.js";
import { Pedido } from "../models/Pedido.js";
import { DetallePedido } from "../models/DetallePedido.js";
import { Pago, MetodoPago } from "../models/Pago.js";

const clienteService = new ClienteService();
const mesaService = new MesaService();
const categoriaService = new CategoriaService();
const productoService = new ProductoService();
const pedidoService = new PedidoService();
const detalleService = new DetallePedidoService();
const pagoService = new PagoService();

// ==================== MENU PRINCIPAL ====================
export async function menuPrincipal() {
    let opcion: number = 0;

    do {
        console.log("\n===== SISTEMA DE GESTION DE RESTAURANTE =====");
        console.log("1. Gestionar Clientes");
        console.log("2. Gestionar Mesas");
        console.log("3. Gestionar Categorias");
        console.log("4. Gestionar Productos");
        console.log("5. Gestionar Pedidos");
        console.log("6. Reportes");
        console.log("7. Salir");

        opcion = Number(await rl.question("Seleccione una opcion: "));

        switch (opcion) {
            case 1:
                await menuClientes();
                break;
            case 2:
                await menuMesas();
                break;
            case 3:
                await menuCategorias();
                break;
            case 4:
                await menuProductos();
                break;
            case 5:
                await menuPedidos();
                break;
            case 6:
                await menuReportes();
                break;
            case 7:
                console.log("¡Hasta luego!");
                break;
            default:
                console.log("Opcion no valida.");
        }
    } while (opcion !== 7);
}

// ==================== MENU CLIENTES ====================
export async function menuClientes() {
    let opcion: number = 0;

    do {
        console.log("\n===== GESTION DE CLIENTES =====");
        console.log("1. Listar clientes");
        console.log("2. Agregar cliente");
        console.log("3. Buscar cliente");
        console.log("4. Actualizar cliente");
        console.log("5. Eliminar cliente");
        console.log("6. Volver");

        opcion = Number(await rl.question("Seleccione una opcion: "));

        switch (opcion) {
            case 1:
                console.table(await clienteService.listar());
                break;
            case 2:
                await agregarCliente();
                break;
            case 3:
                await buscarCliente();
                break;
            case 4:
                await actualizarCliente();
                break;
            case 5:
                await eliminarCliente();
                break;
            case 6:
                console.log("Volviendo al menu principal...");
                break;
            default:
                console.log("Opcion no valida.");
        }
    } while (opcion !== 6);
}

async function agregarCliente() {
    try {
        const id = Number(await rl.question("ID del cliente: "));
        const nombre = await rl.question("Nombre: ");
        const telefono = await rl.question("Telefono: ");
        const email = await rl.question("Email: ");
        const direccion = await rl.question("Direccion: ");

        await clienteService.agregar({ id, nombre, telefono, email, direccion });
        console.log("Cliente agregado exitosamente.");
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

async function buscarCliente() {
    try {
        const id = Number(await rl.question("ID del cliente a buscar: "));
        const cliente = await clienteService.buscar(id);
        console.table([cliente]);
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

async function actualizarCliente() {
    try {
        const id = Number(await rl.question("ID del cliente a actualizar: "));
        const nombre = await rl.question("Nuevo nombre: ");
        const telefono = await rl.question("Nuevo telefono: ");
        const email = await rl.question("Nuevo email: ");
        const direccion = await rl.question("Nueva direccion: ");

        await clienteService.actualizar({ id, nombre, telefono, email, direccion });
        console.log("Cliente actualizado exitosamente.");
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

async function eliminarCliente() {
    try {
        const id = Number(await rl.question("ID del cliente a eliminar: "));
        await clienteService.eliminar(id);
        console.log("Cliente eliminado exitosamente.");
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

// ==================== MENU MESAS ====================
export async function menuMesas() {
    let opcion: number = 0;

    do {
        console.log("\n===== GESTION DE MESAS =====");
        console.log("1. Listar mesas");
        console.log("2. Agregar mesa");
        console.log("3. Buscar mesa");
        console.log("4. Actualizar mesa");
        console.log("5. Eliminar mesa");
        console.log("6. Cambiar estado de mesa");
        console.log("7. Volver");

        opcion = Number(await rl.question("Seleccione una opcion: "));

        switch (opcion) {
            case 1:
                console.table(await mesaService.listar());
                break;
            case 2:
                await agregarMesa();
                break;
            case 3:
                await buscarMesa();
                break;
            case 4:
                await actualizarMesa();
                break;
            case 5:
                await eliminarMesa();
                break;
            case 6:
                await cambiarEstadoMesa();
                break;
            case 7:
                console.log("Volviendo al menu principal...");
                break;
            default:
                console.log("Opcion no valida.");
        }
    } while (opcion !== 7);
}

async function agregarMesa() {
    try {
        const id = Number(await rl.question("ID de la mesa: "));
        const numero = Number(await rl.question("Numero de mesa: "));
        const capacidad = Number(await rl.question("Capacidad: "));
        const estado = await rl.question("Estado (DISPONIBLE, OCUPADA, RESERVADA): ");

        await mesaService.agregar({ 
            id, 
            numero, 
            capacidad, 
            estado: estado.toUpperCase() as EstadoMesa 
        });
        console.log("Mesa agregada exitosamente.");
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

async function buscarMesa() {
    try {
        const id = Number(await rl.question("ID de la mesa a buscar: "));
        const mesa = await mesaService.buscar(id);
        console.table([mesa]);
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

async function actualizarMesa() {
    try {
        const id = Number(await rl.question("ID de la mesa a actualizar: "));
        const numero = Number(await rl.question("Nuevo numero: "));
        const capacidad = Number(await rl.question("Nueva capacidad: "));
        const estado = await rl.question("Nuevo estado (DISPONIBLE, OCUPADA, RESERVADA): ");

        await mesaService.actualizar({ 
            id, 
            numero, 
            capacidad, 
            estado: estado.toUpperCase() as EstadoMesa 
        });
        console.log("Mesa actualizada exitosamente.");
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

async function eliminarMesa() {
    try {
        const id = Number(await rl.question("ID de la mesa a eliminar: "));
        await mesaService.eliminar(id);
        console.log("Mesa eliminada exitosamente.");
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

async function cambiarEstadoMesa() {
    try {
        const id = Number(await rl.question("ID de la mesa: "));
        const estado = await rl.question("Nuevo estado (DISPONIBLE, OCUPADA, RESERVADA): ");
        await mesaService.actualizarEstado(id, estado.toUpperCase() as EstadoMesa);
        console.log("Estado de mesa actualizado exitosamente.");
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

// ==================== MENU CATEGORIAS ====================
export async function menuCategorias() {
    let opcion: number = 0;

    do {
        console.log("\n===== GESTION DE CATEGORIAS =====");
        console.log("1. Listar categorias");
        console.log("2. Agregar categoria");
        console.log("3. Buscar categoria");
        console.log("4. Actualizar categoria");
        console.log("5. Eliminar categoria");
        console.log("6. Volver");

        opcion = Number(await rl.question("Seleccione una opcion: "));

        switch (opcion) {
            case 1:
                console.table(await categoriaService.listar());
                break;
            case 2:
                await agregarCategoria();
                break;
            case 3:
                await buscarCategoria();
                break;
            case 4:
                await actualizarCategoria();
                break;
            case 5:
                await eliminarCategoria();
                break;
            case 6:
                console.log("Volviendo al menu principal...");
                break;
            default:
                console.log("Opcion no valida.");
        }
    } while (opcion !== 6);
}

async function agregarCategoria() {
    try {
        const id = Number(await rl.question("ID de la categoria: "));
        const nombre = await rl.question("Nombre: ");
        const descripcion = await rl.question("Descripcion: ");

        await categoriaService.agregar({ id, nombre, descripcion });
        console.log("Categoria agregada exitosamente.");
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

async function buscarCategoria() {
    try {
        const id = Number(await rl.question("ID de la categoria a buscar: "));
        const categoria = await categoriaService.buscar(id);
        console.table([categoria]);
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

async function actualizarCategoria() {
    try {
        const id = Number(await rl.question("ID de la categoria a actualizar: "));
        const nombre = await rl.question("Nuevo nombre: ");
        const descripcion = await rl.question("Nueva descripcion: ");

        await categoriaService.actualizar({ id, nombre, descripcion });
        console.log("Categoria actualizada exitosamente.");
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

async function eliminarCategoria() {
    try {
        const id = Number(await rl.question("ID de la categoria a eliminar: "));
        await categoriaService.eliminar(id);
        console.log("Categoria eliminada exitosamente.");
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

// ==================== MENU PRODUCTOS ====================
export async function menuProductos() {
    let opcion: number = 0;

    do {
        console.log("\n===== GESTION DE PRODUCTOS =====");
        console.log("1. Listar productos");
        console.log("2. Listar productos por categoria");
        console.log("3. Agregar producto");
        console.log("4. Buscar producto");
        console.log("5. Actualizar producto");
        console.log("6. Eliminar producto");
        console.log("7. Volver");

        opcion = Number(await rl.question("Seleccione una opcion: "));

        switch (opcion) {
            case 1:
                console.table(await productoService.listar());
                break;
            case 2:
                await listarProductosPorCategoria();
                break;
            case 3:
                await agregarProducto();
                break;
            case 4:
                await buscarProducto();
                break;
            case 5:
                await actualizarProducto();
                break;
            case 6:
                await eliminarProducto();
                break;
            case 7:
                console.log("Volviendo al menu principal...");
                break;
            default:
                console.log("Opcion no valida.");
        }
    } while (opcion !== 7);
}

async function listarProductosPorCategoria() {
    try {
        const categoriaId = Number(await rl.question("ID de la categoria: "));
        const productos = await productoService.buscarPorCategoria(categoriaId);
        console.table(productos);
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

async function agregarProducto() {
    try {
        const id = Number(await rl.question("ID del producto: "));
        const nombre = await rl.question("Nombre: ");
        const descripcion = await rl.question("Descripcion: ");
        const precio = Number(await rl.question("Precio: "));
        const categoriaId = Number(await rl.question("ID de categoria: "));
        const disponible = await rl.question("Disponible? (true/false): ");

        await productoService.agregar({ 
            id, 
            nombre, 
            descripcion, 
            precio, 
            categoriaId, 
            disponible: disponible.toLowerCase() === "true" 
        });
        console.log("Producto agregado exitosamente.");
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

async function buscarProducto() {
    try {
        const id = Number(await rl.question("ID del producto a buscar: "));
        const producto = await productoService.buscar(id);
        console.table([producto]);
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

async function actualizarProducto() {
    try {
        const id = Number(await rl.question("ID del producto a actualizar: "));
        const nombre = await rl.question("Nuevo nombre: ");
        const descripcion = await rl.question("Nueva descripcion: ");
        const precio = Number(await rl.question("Nuevo precio: "));
        const categoriaId = Number(await rl.question("Nuevo ID de categoria: "));
        const disponible = await rl.question("Disponible? (true/false): ");

        await productoService.actualizar({ 
            id, 
            nombre, 
            descripcion, 
            precio, 
            categoriaId, 
            disponible: disponible.toLowerCase() === "true" 
        });
        console.log("Producto actualizado exitosamente.");
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

async function eliminarProducto() {
    try {
        const id = Number(await rl.question("ID del producto a eliminar: "));
        await productoService.eliminar(id);
        console.log("Producto eliminado exitosamente.");
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

// ==================== MENU PEDIDOS ====================
export async function menuPedidos() {
    let opcion: number = 0;

    do {
        console.log("\n===== GESTION DE PEDIDOS =====");
        console.log("1. Listar todos los pedidos");
        console.log("2. Listar pedidos abiertos");
        console.log("3. Buscar pedido por ID");
        console.log("4. Buscar pedidos por mesa");
        console.log("5. Buscar pedidos por cliente");
        console.log("6. Abrir nuevo pedido");
        console.log("7. Agregar producto al pedido");
        console.log("8. Ver detalles de un pedido");
        console.log("9. Actualizar estado del pedido");
        console.log("10. Eliminar producto del pedido");
        console.log("11. Pagar pedido");
        console.log("12. Dividir cuenta");
        console.log("13. Volver");

        opcion = Number(await rl.question("Seleccione una opcion: "));

        switch (opcion) {
            case 1:
                console.table(await pedidoService.listar());
                break;
            case 2:
                console.table(await pedidoService.getPedidosAbiertos());
                break;
            case 3:
                await buscarPedido();
                break;
            case 4:
                await buscarPedidosPorMesa();
                break;
            case 5:
                await buscarPedidosPorCliente();
                break;
            case 6:
                await abrirPedido();
                break;
            case 7:
                await agregarProductoAPedido();
                break;
            case 8:
                await verDetallesPedido();
                break;
            case 9:
                await actualizarEstadoPedido();
                break;
            case 10:
                await eliminarProductoDelPedido();
                break;
            case 11:
                await pagarPedido();
                break;
            case 12:
                await dividirCuenta();
                break;
            case 13:
                console.log("Volviendo al menu principal...");
                break;
            default:
                console.log("Opcion no valida.");
        }
    } while (opcion !== 13);
}

async function buscarPedido() {
    try {
        const id = Number(await rl.question("ID del pedido: "));
        const pedido = await pedidoService.buscar(id);
        console.table([pedido]);
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

async function buscarPedidosPorMesa() {
    try {
        const mesaId = Number(await rl.question("ID de la mesa: "));
        const pedidos = await pedidoService.getPedidosPorMesa(mesaId);
        console.table(pedidos);
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

async function buscarPedidosPorCliente() {
    try {
        const clienteId = Number(await rl.question("ID del cliente: "));
        const pedidos = await pedidoService.getPedidosPorCliente(clienteId);
        console.table(pedidos);
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

async function abrirPedido() {
    try {
        const id = Number(await rl.question("ID del pedido: "));
        const mesaId = Number(await rl.question("ID de la mesa: "));
        const clienteId = Number(await rl.question("ID del cliente: "));

        await pedidoService.abrirPedido({ 
            id, 
            mesaId, 
            clienteId, 
            fecha: new Date().toISOString(),
            estado: "ABIERTO",
            total: 0,
            propina: 0
        });
        console.log("Pedido abierto exitosamente.");
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

async function agregarProductoAPedido() {
    try {
        const id = Number(await rl.question("ID del detalle: "));
        const pedidoId = Number(await rl.question("ID del pedido: "));
        const productoId = Number(await rl.question("ID del producto: "));
        const cantidad = Number(await rl.question("Cantidad: "));
        const observaciones = await rl.question("Observaciones (opcional): ");

        await detalleService.agregar({ 
            id, 
            pedidoId, 
            productoId, 
            cantidad,
            precioUnitario: 0,
            subtotal: 0,
            observaciones: observaciones || undefined
        });
        console.log("Producto agregado al pedido.");
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

async function verDetallesPedido() {
    try {
        const pedidoId = Number(await rl.question("ID del pedido: "));
        const detalles = await detalleService.buscarPorPedido(pedidoId);
        console.table(detalles);
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

async function actualizarEstadoPedido() {
    try {
        const id = Number(await rl.question("ID del pedido: "));
        const estado = await rl.question("Nuevo estado (ABIERTO, EN_PREPARACION, LISTO, PAGADO, CANCELADO): ");
        await pedidoService.actualizarEstado(id, estado.toUpperCase() as any);
        console.log("Estado actualizado.");
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

async function eliminarProductoDelPedido() {
    try {
        const id = Number(await rl.question("ID del detalle a eliminar: "));
        await detalleService.eliminar(id);
        console.log("Producto eliminado del pedido.");
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

async function pagarPedido() {
    try {
        const id = Number(await rl.question("ID del pago: "));
        const pedidoId = Number(await rl.question("ID del pedido: "));
        const monto = Number(await rl.question("Monto a pagar: "));
        const metodo = await rl.question("Metodo de pago (EFECTIVO, TARJETA, TRANSFERENCIA): ");
        const referencia = await rl.question("Referencia (opcional): ");

        await pagoService.registrarPago({ 
            id, 
            pedidoId, 
            monto, 
            metodo: metodo.toUpperCase() as MetodoPago,
            fecha: new Date().toISOString(),
            referencia: referencia || undefined
        });
        console.log("Pago registrado y pedido cerrado.");
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

async function dividirCuenta() {
    try {
        const pedidoId = Number(await rl.question("ID del pedido: "));
        const numeroPersonas = Number(await rl.question("Numero de personas: "));
        const resultado = await pagoService.dividirCuenta(pedidoId, numeroPersonas);
        console.log("\nDIVISION DE CUENTA:");
        console.log(`Total del pedido: Q${resultado.total.toFixed(2)}`);
        console.log(`Por persona: Q${resultado.porPersona.toFixed(2)}`);
        console.log(`Numero de personas: ${numeroPersonas}`);
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

// ==================== MENU REPORTES ====================
export async function menuReportes() {
    let opcion: number = 0;

    do {
        console.log("\n===== REPORTES =====");
        console.log("1. Reporte de ventas por periodo");
        console.log("2. Productos mas vendidos");
        console.log("3. Volver");

        opcion = Number(await rl.question("Seleccione una opcion: "));

        switch (opcion) {
            case 1:
                await reporteVentas();
                break;
            case 2:
                await reporteProductosMasVendidos();
                break;
            case 3:
                console.log("Volviendo al menu principal...");
                break;
            default:
                console.log("Opcion no valida.");
        }
    } while (opcion !== 3);
}

async function reporteVentas() {
    try {
        const fechaInicio = await rl.question("Fecha inicio (YYYY-MM-DD): ");
        const fechaFin = await rl.question("Fecha fin (YYYY-MM-DD): ");
        const reporte = await pagoService.getVentasPorPeriodo(fechaInicio, fechaFin);
        console.log("\nREPORTE DE VENTAS");
        console.log(`Periodo: ${fechaInicio} al ${fechaFin}`);
        console.log(`Total de ventas: Q${reporte.totalVentas.toFixed(2)}`);
        console.log(`Numero de transacciones: ${reporte.cantidadPagos}`);
        if (reporte.pagos.length > 0) {
            console.log("\nDetalle de pagos:");
            console.table(reporte.pagos);
        }
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}

async function reporteProductosMasVendidos() {
    try {
        const productos = await pagoService.getProductosMasVendidos();
        console.log("\nPRODUCTOS MAS VENDIDOS");
        if (productos.length === 0) {
            console.log("No hay productos vendidos aun.");
        } else {
            console.table(productos);
        }
    } catch (error) {
        console.error("Error:", (error as Error).message);
    }
}