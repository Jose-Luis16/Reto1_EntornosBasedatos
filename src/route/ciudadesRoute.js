import express from 'express'

const ciudadesRouter = express.Router();

import {
    getCities,
    getCity,
    postCity,
    deleteCity,
    putCity,
    postReservation,
    getRoutes
} from '../controller/ciudadesController.js';

//Devuelve el listado de las ciudades
ciudadesRouter.get('/ciudades', getCities);

//Devuelve una ciudad detallada
ciudadesRouter.get('/ciudades/:ciudad', getCity);

//Registra una ciudad nueva
//cambio de '/ciudad' a '/ciudades'
ciudadesRouter.post('/ciudades', postCity);

//Eliminar una ciudad
ciudadesRouter.delete('/ciudades/:ciudad', deleteCity);

//Modificar una ciudad
ciudadesRouter.put('/ciudades/:ciudad', putCity);

//Validacion de las reservas
ciudadesRouter.post('/reservas', postReservation);

//Devuelve las rutas de una ciudad
ciudadesRouter.get('/rutas/:ciudad', getRoutes);

export {
    ciudadesRouter
};
