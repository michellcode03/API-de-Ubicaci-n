
# API de Ubicación

## Descripción

API REST desarrollada con **Node.js** y **Express** que obtiene una dirección legible a partir de unas coordenadas geográficas (latitud y longitud).

El proyecto consume la API pública de **OpenStreetMap Nominatim** para realizar geocodificación inversa (*Reverse Geocoding*), transformando coordenadas GPS en información de ubicación comprensible para el usuario.

Este fue **mi primer proyecto Backend**, por lo que representa el inicio de mi aprendizaje en el desarrollo de APIs con Node.js.

## Características

* Recepción de coordenadas mediante parámetros de consulta (`lat` y `lon`).
* Validación de parámetros de entrada.
* Consumo de una API externa utilizando Axios.
* Conversión de coordenadas en una dirección legible.
* Manejo de errores y respuestas HTTP.
* Respuesta en formato JSON.

## Tecnologías utilizadas

* Node.js
* Express.js
* JavaScript
* Axios
* OpenStreetMap Nominatim API

## Endpoint

### Obtener dirección

```http
GET /?lat={latitud}&lon={longitud}
```

### Ejemplo

```http
GET /?lat=14.0818&lon=-87.2068
```

### Respuesta

```json
{
  "direccion": "Honduras, Francisco Morazán, Tegucigalpa",
  "raw": {
    "...": "Información completa proporcionada por la API"
  }
}
```

## Pruebas

![Página principal](assets/imagen3.jpeg)


## Lo que aprendí

Durante este proyecto aprendí a:

* Crear una API REST con Express.
* Definir rutas y endpoints.
* Consumir servicios externos mediante Axios.
* Trabajar con funciones asíncronas utilizando `async/await`.
* Validar parámetros enviados por el cliente.
* Manejar errores y códigos de estado HTTP.
* Procesar y transformar la información recibida antes de enviarla al cliente.

## Mejoras futuras

* Migrar el proyecto a TypeScript.
* Implementar una arquitectura por capas (Controllers, Services y Routes).
* Agregar documentación con Swagger.
* Incorporar pruebas automatizadas.

## Autor

**Michell Code**
