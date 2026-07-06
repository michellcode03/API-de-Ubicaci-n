const express = require('express')
const axios = require('axios')//peticiones HTTP
const rauterUbica = express.Router()

rauterUbica.get('/', async(req, res)=>{
    //recibe los datos de entrada
    const {lat, lon} = req.query
    //verificamos qu los datos no vayan vacion
    if(!lat || !lon){
        return res.status(400).json({ error: 'Faltan los parámetros lat y lon' });
    }

    //instentamos hacer la busqueda
    try {
        //Aquí construimos la URL del servicio de Nominatim.
        //encodeURIComponent protege los valores para que no rompan la URL si tienen símbolos raros
        const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}`;
        
        //llamamos  http a la api externa
        const response = await axios.get(url, {
            headers: {
                //le pasamos un User-Agent porque Nominatim lo exige (para identificar qué app hace las peticiones
                'User-Agent': 'ubicacion-app/1.0 (scarlethcarbajal19@.com)'
            }
        });

        //pocesamos la respuesta
        //Guardamos los datos en variables.
        //Si por alguna razón address no existe, usamos {} para evitar errores.
        const data = response.data
        const address = data.address || {}

        //armamos una direccion legible
        const direccion = [
        address.country || '',
        address.municipality || address.city || address.town || '',
        address.suburb || address.neighbourhood || address.village || '',
        address.sector || '' // si existe en OSM
        ].filter(Boolean).join(', ');

        res.json({
        direccion, // texto limpio
        raw: data  // toda la info completa por si la necesitás
        });

        
    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ error: 'Error del servidor' });
    }
})



module.exports = rauterUbica

/*

'User-Agent' → string que identifica tu app.
"ubicacion-app/1.0" → nombre y versión de tu app
"(tu-email@ejemplo.com)" → tu email, para que OpenStreetMap pueda contactarte si algo va mal
*/