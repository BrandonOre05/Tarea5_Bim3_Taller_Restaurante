import { menuPrincipal } from "./menu/MenuPrincipal.js";
import "./server/server.js";

async function main() {
    await menuPrincipal();
}

main();

// Capturar Ctrl+C para salir graceful
process.on('SIGINT', () => {
    console.log('\n\nCerrando aplicación...');
    process.exit(0);
});