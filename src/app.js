import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const lugares = {
    'miami':{
        nombre:'Miami',
        pais:'Estados Unidos',
        continente:'America',
        descripcion:'es sinónimo de playas infinitas, sol eterno y sabor latino. ' +
            'Desde el glamour retro de South Beach hasta el arte callejero de Wynwood y la energía de la Pequeña Habana,' +
            ' ofrece la mezcla perfecta entre descanso tropical, cultura vibrante y diversión nocturna.',
        poblacion: 489812,
        idioma: 'Ingles',
        moneda:'Dolares',
        clima: 'Tropical',
        mejorEpocaParaVisitarla: 'Entre noviembre y mayo'
    },
    'roma':{
        nombre:'Roma',
        pais:'Italia',
        continente:'Europa',
        descripcion:'Roma, la Ciudad Eterna, es historia viva en cada esquina. ' +
            'Un museo al aire libre único donde ruinas milenarias como el Coliseo se mezclan con el arte del Vaticano, ' +
            'plazas llenas de vida y una gastronomía inolvidable. ' +
            'Calza zapatos cómodos y prepárate para caminar por siglos de historia.',
        poblacion: 28400000,
        idioma: 'Italiano',
        moneda:'Euro',
        clima: 'Mediterraneo',
        mejorEpocaParaVisitarla: 'Entre abril y junio o entre septiembre y octubre'
    },
    'londres':{
        nombre:'Londres',
        pais:'Reino Unido',
        continente:'Europa',
        descripcion: 'Londres, la capital del Támesis, es contraste puro en cada esquina. ' +
            'Una metrópoli vibrante donde la realeza del Palacio de Buckingham ' +
            'y el Big Ben se mezclan con rascacielos futuristas, ' +
            'museos gratuitos y barrios llenos de personalidad como Camden Town. ' +
            'Sube a un autobús rojo y prepárate para explorar una ciudad donde la historia y la vanguardia van de la mano.',
        poblacion: 9122909,
        idioma: 'Inlges',
        moneda:'Libras',
        clima: 'Oceanico',
        mejorEpocaParaVisitarla: 'Entre abril y junio o entre septiembre y octubre'
    },
    'estocolmo':{
        nombre:'Estocolmo',
        pais:'Suecia',
        continente:'Europa',
        descripcion: 'Estocolmo, la Venecia del Norte, es elegancia escandinava sobre catorce islas. ' +
            'Una capital vibrante donde las callejuelas medievales de Gamla Stan se mezclan con el diseño moderno, ' +
            'museos fascinantes y el encanto de sus aguas. Abrígate bien y prepárate para navegar por una ciudad de cuento.',
        poblacion: 9900000,
        idioma: 'Sueco',
        moneda:'Corona sueca',
        clima: 'Continental humedo',
        mejorEpocaParaVisitarla: 'Entre junio y agosto'
    },
    'madrid':{
        nombre:'Madrid',
        pais:'España',
        continente:'Europa',
        descripcion: 'Madrid, capital de España, es una ciudad llena de vida, cultura e historia.' +
            ' Destaca por sus monumentos, como el Palacio Real y la Puerta de Alcalá, sus museos y ' +
            'lugares emblemáticos como la Puerta del Sol y la Plaza Mayor. ' +
            'Además, ofrece una deliciosa gastronomía, numerosos comercios y una animada vida nocturna. ' +
            '¡Un destino perfecto para disfrutar y descubrir!',
        poblacon:'3506730',
        idioma: 'Catellano',
        clima: 'Mediterraneo',
        mejorEpocaParaVisitarla: 'Entre abril junio y septiembre octubre'
    }
}

 const rutas = {
    'rutaMiami':{
        rutaHisotrica: 'Little Havana, Freedom Tower y Miami History Museum.',
        rutaCultural: 'Wynwood Walls, Pérez Art Museum y Design District.',
        rutaNatural: 'Everglades National Park, Crandon Park y Fairchild Tropical Botanic Garden.',
        rutaGastronomica: 'Calle Ocho, Little Havana y Bayside Marketplace.',
        rutaComercial: 'Lincoln Road, Dolphin Mall y Brickell City Centre.'
    },
    'rutaRoma':{
        rutaHisotrica: 'Coliseo, Foro Romano y Monte Palatino.',
        rutaCultural: 'Museos Vaticanos, Capilla Sixtina y Basílica de San Pedro.',
        rutaNatural: 'Museos Vaticanos, Capilla Sixtina y Basílica de San Pedro.',
        rutaGastronomica: 'Trastevere, Campo de Fiori y sus tradicionales restaurantes italianos.',
        rutaComercial: 'Via del Corso, Via Condotti y Galleria Alberto Sordi.'
     },
    'rutaLondres':{
        rutaHisotrica: 'Big Ben, Abadía de Westminster y Buckingham Palace.',
        rutaCultural: 'British Museum, National Gallery y Tate Modern.',
        rutaNatural: 'Hyde Park, Regents Park y St. James Park.',
        rutaGastronomica: 'Borough Market, Camden Market y Covent Garden',
        rutaComercial: 'Oxford Street, Regent Street y Carnaby Street.'
     },
    'rutaEstocolmo':{
        rutaHisotrica: 'Gamla Stan, Palacio Real y Catedral de Estocolmo.',
        rutaCultural: 'Museo Vasa, Museo ABBA y Museo Nórdico.',
        rutaNatural: 'Isla Djurgården, Parque Hagaparken y archipiélago de Estocolmo.',
        rutaGastronomica: 'Östermalms Saluhall, Gamla Stan y sus restaurantes tradicionales suecos.',
        rutaComercial: 'Drottninggatan, Biblioteksgatan y centro comercial Gallerian.'
     },
    'rutaMadrid':{
        rutaHisotrica:'Puerta del Sol, Plaza Mayor, Palacio Real y Catedral de la Almudena.',
        rutaCultural:'Museo del Prado, Museo Reina Sofía y Museo Thyssen.',
        rutaNatural: 'Parque del Retiro, Jardín Botánico y Madrid Río.',
        rutaGastronomica: 'Mercado de San Miguel, La Latina y sus tradicionales bares de tapas.',
        rutaComercial: 'Gran Vía, Calle Preciados y Barrio de Salamanca.',
    }
 }

 const hoteles = {
    'hotelesMiami': {
        rangoBajo: 'YVE Hotel Miami con un precio por noche entre 100 y 180€, y Freehand Miami con un ' +
            'precio entre 90 y 170 €',
        rangoMedio: 'Hampton Inn & Suites Miami/Brickell-Downtown con un precio por noche entre 150 y 250 €,' +
            ' y The Palms Hotel & Spa con un precio entre 180 y 300 €',
        rangoMedioAlto: 'Loews Miami Beach Hotel con un precio por noche entre 250 y 450€, y ' +
            'Kimpton EPIC Hotel con un precio entre 250 y 400 €',
        rangoAlto: '1 Hotel South Beach con un precio por noche entre 500 y 1000€, y el hotel' +
            'The Setai Miami Beach con un precio entre 700 y mas de 1500€'
    },
    'hotelesRoma' : {
        rangoBajo: 'Hotel Sonya con un precio por noche enter 80 y 140 €, y el hotel' +
            ' Hotel Miami Rome con un precio entre 90 y 160€',
        rangoMedio: 'Hotel Nord Nuova Roma cocn un precio por noche entre 130 y 220€, y el ' +
            'hotel Artemide con un precio entre 160 y 280€ ',
        rangoMedioAlto: 'Chapter Roma con un precio por noche entre 200 y 350€, y el hotel' +
            'NH Collection Roma Palazzo Cinquecento con un precio entre 220 y 400€',
        rangoAlto: 'Hotel de Russie con un precio por noche entre 700 y 1500€, y el hotel' +
            'Hotel Hassler Roma con un precio entre 800 y hasta mas de 2000€'
    },
    'hotelesLondres':{
        rangoBajo: 'Point A Hotel London Kings Cross con un precio por noche entre 90 y 160€, y el' +
            'Z Hotel Holborn con un precio entre 100 y 180€',
        rangoMedio: 'Premier Inn London County Hall con un precio por noche entre 150 y 260€, y el hotel' +
            'ibis London Blackfriars con un precio entre 150 y 250€',
        rangoMedioAlto: 'The Tower Hotel con un precio por noche entre 220 y 380€, y el hotel' +
            'Park Plaza Westminster Bridge London con un precio entre 250 y 400€',
        rangoAlto: 'The Savoy con un precio por noche entre 800 y 2000€, y el hotel' +
            'The Ritz London con un precio entre 900 y hasta mas de 2500€'
        },
    'hotelesEstocolmo':{
        rangoBajo: 'Motel L Hammarby Sjöstad con un precio por noche entre 90 y 150€, y el hotel' +
            'Generator Stockholm con un precio entre 80 y 160€',
        rangoMedio: 'Scandic Klara con un  precio por noche entre 150 y 250€, y el hotel' +
            'Clarion Hotel Stockholm con un precio entre 160 y 280€',
        rangoMedioAlto: 'Hotel Rival con un precio por nocheentre 220 y 380€, y el hotel' +
            'Downtown Camper by Scandic con un precio entre 220 y 350€',
        rangoAlto: 'Grand Hôtel Stockholm con un precio por noche entre 500 y 1200€, y el hotel' +
            'Bank Hotel Stockholm con un precio entre 400 y 850€'
    },
    'hotelesMadrid' : {
        rangoBajo: 'B&B HOTEL Madrid Centro Puerta del Sol con un precio por noche entre 80 y 150€,' +
            'y el hotel ibis budget Madrid Centro Lavapiés con un precio entre 60 y 120€',
        rangoMedio: 'Hotel Regina Madrid con un precio por noche entre 120 y 330€, y ' +
            'el hotel Catalonia Atocha con un precio entre 120 y 220€',
        rangoMedioAlto: 'Hotel Riu Plaza España con un precio por noche entre 180 y 350€, y el hotel' +
            'NH Collection Madrid Palacio de Tepa con un  precio entre 180 y 300€',
        rangoAlto: 'Four Seasons Hotel Madrid con un precio entre 500 y 1200€, y el hotel' +
            'Mandarin Oriental Ritz Madrid con un precio entre 600 y hasta mas de 1500€'
    }
}
