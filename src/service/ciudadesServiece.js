
const lugares = {
    'Miami': {
        Nombre: 'Miami',
        Pais: 'Estados Unidos',
        Continente: 'America',
        Descripcion: 'es sinónimo de playas infinitas, sol eterno y sabor latino. ' +
            'Desde el glamour retro de South Beach hasta el arte callejero de Wynwood y la energía de la Pequeña Habana,' +
            ' ofrece la mezcla perfecta entre descanso tropical, cultura vibrante y diversión nocturna.',
        Poblacion: 489812,
        Idioma: 'Ingles',
        Moneda: 'Dolares',
        Clima: 'Tropical',
        MejorEpocaParaVisitarla: 'Entre noviembre y mayo'
    },
    'Roma': {
        Nombre: 'Roma',
        Pais: 'Italia',
        Continente: 'Europa',
        Descripcion: 'Roma, la Ciudad Eterna, es historia viva en cada esquina. ' +
            'Un museo al aire libre único donde ruinas milenarias como el Coliseo se mezclan con el arte del Vaticano, ' +
            'plazas llenas de vida y una gastronomía inolvidable. ' +
            'Calza zapatos cómodos y prepárate para caminar por siglos de historia.',
        Poblacion: 28400000,
        Idioma: 'Italiano',
        Moneda: 'Euro',
        Clima: 'Mediterraneo',
        MejorEpocaParaVisitarla: 'Entre abril y junio o entre septiembre y octubre'
    },
    'Londres': {
        Nombre: 'Londres',
        Pais: 'Reino Unido',
        Continente: 'Europa',
        Descripcion: 'Londres, la capital del Támesis, es contraste puro en cada esquina. ' +
            'Una metrópoli vibrante donde la realeza del Palacio de Buckingham ' +
            'y el Big Ben se mezclan con rascacielos futuristas, ' +
            'museos gratuitos y barrios llenos de personalidad como Camden Town. ' +
            'Sube a un autobús rojo y prepárate para explorar una ciudad donde la historia y la vanguardia van de la mano.',
        Poblacion: 9122909,
        Idioma: 'Inlges',
        Moneda: 'Libras',
        Clima: 'Oceanico',
        MejorEpocaParaVisitarla: 'Entre abril y junio o entre septiembre y octubre'
    },
    'Estocolmo': {
        Nombre: 'Estocolmo',
        Pais: 'Suecia',
        Continente: 'Europa',
        Descripcion: 'Estocolmo, la Venecia del Norte, es elegancia escandinava sobre catorce islas. ' +
            'Una capital vibrante donde las callejuelas medievales de Gamla Stan se mezclan con el diseño moderno, ' +
            'museos fascinantes y el encanto de sus aguas. Abrígate bien y prepárate para navegar por una ciudad de cuento.',
        Poblacion: 9900000,
        Idioma: 'Sueco',
        Moneda: 'Corona sueca',
        Clima: 'Continental humedo',
        MejorEpocaParaVisitarla: 'Entre junio y agosto'
    },
    'Madrid': {
        Nombre: 'Madrid',
        Pais: 'España',
        Continente: 'Europa',
        Descripcion: 'Madrid, capital de España, es una ciudad llena de vida, cultura e historia.' +
            ' Destaca por sus monumentos, como el Palacio Real y la Puerta de Alcalá, sus museos y ' +
            'lugares emblemáticos como la Puerta del Sol y la Plaza Mayor. ' +
            'Además, ofrece una deliciosa gastronomía, numerosos comercios y una animada vida nocturna. ' +
            '¡Un destino perfecto para disfrutar y descubrir!',
        Poblacon: '3506730',
        Idioma: 'Catellano',
        Clima: 'Mediterraneo',
        MejorEpocaParaVisitarla: 'Entre abril junio y septiembre octubre'
    }
};

const rutas = {
    'RutaMiami': {
        RutaHisotrica: 'Little Havana, Freedom Tower y Miami History Museum.',
        RutaCultural: 'Wynwood Walls, Pérez Art Museum y Design District.',
        RutaNatural: 'Everglades National Park, Crandon Park y Fairchild Tropical Botanic Garden.',
        RutaGastronomica: 'Calle Ocho, Little Havana y Bayside Marketplace.',
        RutaComercial: 'Lincoln Road, Dolphin Mall y Brickell City Centre.'
    },
    'RutaRoma': {
        RutaHisotrica: 'Coliseo, Foro Romano y Monte Palatino.',
        RutaCultural: 'Museos Vaticanos, Capilla Sixtina y Basílica de San Pedro.',
        RutaNatural: 'Museos Vaticanos, Capilla Sixtina y Basílica de San Pedro.',
        RutaGastronomica: 'Trastevere, Campo de Fiori y sus tradicionales restaurantes italianos.',
        RutaComercial: 'Via del Corso, Via Condotti y Galleria Alberto Sordi.'
    },
    'RutaLondres': {
        RutaHisotrica: 'Big Ben, Abadía de Westminster y Buckingham Palace.',
        RutaCultural: 'British Museum, National Gallery y Tate Modern.',
        RutaNatural: 'Hyde Park, Regents Park y St. James Park.',
        RutaGastronomica: 'Borough Market, Camden Market y Covent Garden',
        RutaComercial: 'Oxford Street, Regent Street y Carnaby Street.'
    },
    'RutaEstocolmo': {
        RutaHisotrica: 'Gamla Stan, Palacio Real y Catedral de Estocolmo.',
        RutaCultural: 'Museo Vasa, Museo ABBA y Museo Nórdico.',
        RutaNatural: 'Isla Djurgården, Parque Hagaparken y archipiélago de Estocolmo.',
        RutaGastronomica: 'Östermalms Saluhall, Gamla Stan y sus restaurantes tradicionales suecos.',
        RutaComercial: 'Drottninggatan, Biblioteksgatan y centro comercial Gallerian.'
    },
    'RutaMadrid': {
        RutaHisotrica: 'Puerta del Sol, Plaza Mayor, Palacio Real y Catedral de la Almudena.',
        RutaCultural: 'Museo del Prado, Museo Reina Sofía y Museo Thyssen.',
        RutaNatural: 'Parque del Retiro, Jardín Botánico y Madrid Río.',
        RutaGastronomica: 'Mercado de San Miguel, La Latina y sus tradicionales bares de tapas.',
        RutaComercial: 'Gran Vía, Calle Preciados y Barrio de Salamanca.',
    }
};

//Devuelve el listado de las ciudades
const findAllCities = (() => {
    return lugares;
});

//Registra una ciudad nueva
const registerCity = ((nombre, pais, habitantes) => {
    lugares[nombre] = {
        Nombre: nombre,
        Pais: pais,
        Poblacion: habitantes
    };

    return lugares[nombre];
});

//Modifica una ciudad
const modifyCity = ((nombre, pais, habitantes) => {
    lugares[nombre].Pais = pais;
    lugares[nombre].Poblacion = habitantes;

    return lugares[nombre];
});

//Elimina una ciudad
const removeCity = ((nombre) => {
    delete lugares[nombre];
});

//Devuelve las rutas de una ciudad
const findRoutes = ((nombre) => {
    return rutas['Ruta' + nombre];
});

export {
    lugares,
    findAllCities,
    registerCity,
    modifyCity,
    removeCity,
    findRoutes
};
