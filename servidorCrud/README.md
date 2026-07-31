# ServidorCrud

URL Base
http://localhost:3000

CLIENTES
1. Listar todos los clientes
Endpoint: GET /clientes
Descripción: Obtiene una lista de todos los clientes registrados en el sistema.
Parámetros: Ninguno
Códigos de respuesta:
200 OK - Lista obtenida exitosamente
![GetUsuarios](image-1.png)

2. Crear un cliente
Endpoint: POST /clientes
Descripción: Registra un nuevo cliente en el sistema.
Parámetros:
![Parametros](image-2.png) "Imagen de referenccia tomada de IA para la ejemplificación"
Códigos de respuesta:
201 Created - Cliente creado exitosamente
400 Bad Request - Datos inválidos o duplicados
500 Internal Server Error - Error del servidor
![Crear CLiente](image-3.png)

3. Buscar cliente por ID
Descripción: Obtiene los datos de un cliente específico mediante su ID.
Método: GET
URL:/clientes/buscar/:id
Parámetros (URL):
![Parametros](image-4.png) "Imagen de referenccia tomada de IA para la ejemplificación"
![Buscar por ID](image-5.png)

4. Actualizar cliente
Descripción: Actualiza los datos de un cliente existente.
Método: PUT
URL: /clientes
Parámetros (Body JSON):
![Parametros](image-6.png) "Imagen de referenccia tomada de IA para la ejemplificación"
![Actualizar un cliente](image-7.png)

5. Eliminar cliente
Descripción: Elimina un cliente del sistema.
Método: DELETE
URL: /clientes/delete/:id
Parámetros (URL):
![Parametros](image-8.png) "Imagen de referenccia tomada de IA para la ejemplificación"
![Eliminar Cliente](image-9.png)
