
import {
    lugares,
    findAllCities,
    registerCity,
    modifyCity,
    removeCity,
    findRoutes
} from '../service/ciudadesServiece.js';

//Devuelve el listado de las ciudades
const getCities = ((req, res) => {
    const data = findAllCities();

    return res.status(200).json(data);
});

//Devuelve el listado de una ciudad detallada
const getCity = ((req, res) => {
    const nombre = req.params.ciudad;
    const data = lugares[nombre];

    if (data === undefined) {
        return res.status(404).json({
            error: 'No se ha podido encontrar la ciudad'
        });
    }

    return res.status(200).json(data);
});

//Registra una ciudad nueva
const postCity = ((req, res) => {
    const nombre = req.body.nombre;
    const pais = req.body.pais;
    const habitantes = req.body.habitantes;

    if (!nombre || !pais || habitantes <= 0) {
        return res.status(400).json({
            error: 'Los datos de la ciudad no son correctos'
        });
    }

    if (lugares[nombre] !== undefined) {
        return res.status(400).json({
            error: 'La ciudad ya existe'
        });
    }

    const data = registerCity(nombre, pais, habitantes);

    return res.status(201).json(data);
});

//Eliminar una ciudad
const deleteCity = ((req, res) => {
    const nombre = req.params.ciudad;

    if (lugares[nombre] === undefined) {
        return res.status(404).json({
            error: 'No se ha podido encontrar la ciudad'
        });
    }

    removeCity(nombre);

    return res.status(204).end();
});

//Modificar una ciudad
const putCity = ((req, res) => {
    const nombre = req.params.ciudad;
    const pais = req.body.pais;
    const habitantes = req.body.habitantes;

    if (lugares[nombre] === undefined) {
        return res.status(404).json({
            error: 'No se ha podido encontrar la ciudad'
        });
    }

    if (!pais || habitantes <= 0) {
        return res.status(400).json({
            error: 'Los datos de la ciudad no son correctos'
        });
    }

    const data = modifyCity(nombre, pais, habitantes);

    return res.status(200).json(data);
});

//Validacion de las reservas
const postReservation = ((req, res) => {
    const dias = req.body.dias;

    if (dias === undefined || dias <= 0) {
        return res.status(400).json({
            error: 'Los dias tienen que ser mayores que cero'
        });
    }

    return res.status(200).json({
        mensaje: 'Los dias son correctos'
    });
});

//Devuelve las rutas de una ciudad
const getRoutes = ((req, res) => {
    const nombre = req.params.ciudad;
    const data = findRoutes(nombre);

    if (data === undefined) {
        return res.status(404).json({
            error: 'No se han encontrado rutas para esta ciudad'
        });
    }

    return res.status(200).json(data);
});

export {
    getCities,
    getCity,
    postCity,
    deleteCity,
    putCity,
    postReservation,
    getRoutes
};
