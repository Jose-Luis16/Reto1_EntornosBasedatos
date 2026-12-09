
import express from 'express';
import cors from 'cors';

import { ciudadesRouter } from './route/ciudadesRoute.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/', ciudadesRouter);

//Iniciar el servidor
app.listen(8080, () => {
    console.log('Iniciando el backend en el puerto 8080');
});
