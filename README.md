# Reto1_EntornosBasedatosLenguaje

API REST desarrollada con Node.js Express y SQLite para la gestión de destinos turísticos.

Node.js:
    Sirve para la ejecución del código
SQLite:
    Sirve como motor de la base de datos
Express:
    Para conectar el back con localhost

Para ejecutar el proyecto en local se necesita:
    Node.js: Para evitar problemas con SQLite
    Git: Para clonar el repositorio desde Github
    Postman: Para ejecutar las pruebas, y visualizar un posible frontend para el backend

Instalación y puesta en marcha: 
    clonar repositorio: 
        git clone <link-repositorio>
    acceder al directorio:
        cd Reto1_EntornosBasedatos
    instalar las dependencias:
        npm install
    iniciar el servidor:
        npm start
        (en consola nos debería salir el mensaje de: Iniciando el backend en el puerto 8080)

Modelo de datos:
    La tabla lugares que incluye 13 atributos que cubren cadenas de texto, enteros, decimales, fechas y booleanos. 

Listado y detalles:
    get /ciudades:
        devuelve la informacion de los destinos registrados (200 ok)
    get /ciudades/<nombre_ciudad>:
        devuelve la informacion de un destino concreto (200 ok) si es válido y (400 bad request) si no es válido o (404 not found) si no existe
Creacion:
    post /ciudades:
        registra un nuevo destino en SQLite (201 created) si se crea correctamente, (400 bad request) si falta algun campo obligatorio

Actualización:
    put /ciudades/<nombre_ciudad>:
        Modifica los datos de un destino existente, (200) con los datos actualizados, (400 bad request) si los datos son invalidos o (404 not found) si no existe           el nombre de la ciudad

Eliminación: 
    delete /ciudades/<nombre_ciudad>:
        Elimina el destino por su nombre, (204 no content) si se elimina con éxito o (404 not found) si no existe

Pruebas con Postman:
    En la carpeta Postman/ se encuentra la colección de pruebas que hemos realizado para el trabajo. Solo se necesita importarlas en Postman con el servidor            arrancado en el puerto 8080

Autores:
Jose Luis Sierra Gómez
Juan Antonio León Gámiz
