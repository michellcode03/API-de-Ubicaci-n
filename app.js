const express = require('express')
const cors = require('cors')
const rauterUbica = require('./src/router/ubicacionRaouter')

const app = express()

// Middleware para JSON
app.use(cors())
app.use(express.json())

// Usar el router
app.use('/ubicacion', rauterUbica)
/*
app.use() se usa para montar un router o middleware completo.
app.get() solo sirve para una ruta individual (una sola función).
*/


module.exports = app