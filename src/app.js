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
const planificacion = {
    'planificacionMiami' : {
        tresDias : [
            {
                dia: 1,
                plan: 'Comienza la mañana con un recorrido histórico por Little Havana, visitando la ' +
                    'Freedom Tower y el Miami History Museum. Por la tarde, disfruta de un paseo gastronómico ' +
                    'por la Calle Ocho en el mismo barrio. Termina el día con una cena ' +
                    'y ambiente nocturno en Bayside Marketplace'
            },
            {
                dia: 2,
                plan: 'Dedica la mañana a una ruta cultural por los murales de Wynwood Walls y el Pérez Art Museum. ' +
                    'Por la tarde, pasea entre la arquitectura y las tiendas exclusivas del Design District. ' +
                    'Por la noche, ve de compras y cena al aire libre en Lincoln Road.'
            },
            {
                dia: 3,
                plan: 'Realiza una excursión matinal al Everglades National Park. Por la tarde, relájate en ' +
                    'Crandon Park o visita el Fairchild Tropical Botanic Garden. Cierra el viaje con ' +
                    'las últimas compras y una cena en Brickell City Centre.'
            }
        ],
        cincoDias : [
            {
                dia: 1,
                plan: ' Dedica la mañana a pasear por Little Havana y visitar la Freedom Tower. ' +
                    'Al mediodía, disfruta de un almuerzo tradicional en la Calle Ocho. Por la noche, ' +
                    'vive la música en vivo y cena en el corazón de Little Havana.'
            },
            {
                dia: 2,
                plan: ' Visita el Miami History Museum durante la mañana. Por la tarde, ' +
                    'disfruta de compras y ocio en Bayside Marketplace, ' +
                    'terminando con una cena junto a la bahía en el centro.'
            },
            {
                dia: 3,
                plan: 'Explora el arte urbano en Wynwood Walls y las galerías de la zona por la mañana. ' +
                    'Por la tarde, visita el Pérez Art Museum y pasea por el Design District. ' +
                    'Cena por la noche en Brickell City Centre.'
            },
            {
                dia: 4,
                plan: ' Haz una excursión de medio día al Everglades National Park por la mañana y ' +
                    'dedica la tarde a ir de compras en Dolphin Mall, terminando con una cena ligera.'
            },
            {
                dia: 5,
                plan: ' Pasa la mañana rodeado de naturaleza en el Fairchild Tropical Botanic Garden y ' +
                    'disfruta de una tarde de playa y descanso en Crandon Park. ' +
                    'Despide la ciudad recorriendo Lincoln Road en South Beach por la noche.'
            }
        ]
    },
    'planificacionRoma':{
        tresDias : [
            {
                dia: 1,
                plan: 'Empieza la mañana visitando el Coliseo, el Foro Romano y el Monte Palatino. Por la tarde, ' +
                    'pasea por el centro histórico y el mercado de Campo de Fiori. ' +
                    'Cena por la noche en los restaurantes tradicionales de Trastevere.'
            },
            {
                dia: 2,
                plan: ' Dedica la mañana a recorrer los Museos Vaticanos y la Capilla Sixtina. ' +
                    'Por la tarde, visita la Basílica de San Pedro y su plaza, ' +
                    'y termina con una cena y paseo nocturno por el centro.'
            },
            {
                dia: 3,
                plan: 'Realiza una ruta comercial por Via del Corso y Via Condotti durante la mañana. ' +
                    'Por la tarde, visita la Galleria Alberto Sordi y sus alrededores, ' +
                    'cerrando el viaje con una cena italiana de despedida.'
            }
        ],
        cincoDias : [
            {
                dia: 1,
                plan: ' Madruga para entrar al Coliseo y recorrer el Foro Romano. ' +
                    'Por la tarde, sube al Monte Palatino para disfrutar de las vistas ' +
                    'y cena de forma tradicional en el centro histórico.'
            },
            {
                dia: 2,
                plan: 'Dedica toda la mañana a los Museos Vaticanos y la Capilla Sixtina. ' +
                    'Pasa una tarde tranquila en la Basílica de San Pedro ' +
                    'y da un paseo al atardecer por las plazas romanas.'
            },
            {
                dia: 3,
                plan: 'Disfruta del ambiente local y almuerza en Campo de Fiori. ' +
                    'Pasa la tarde callejeando por el barrio de Trastevere y cena en una trattoria clásica de la zona.'
            },
            {
                dia: 4,
                plan: 'Ve de compras por Via del Corso y visita la Galleria Alberto Sordi por la mañana. ' +
                    'Por la tarde, recorre los escaparates de lujo en Via Condotti ' +
                    'y termina con cena y un helado artesanal.'
            },
            {
                dia: 5,
                plan: 'Deja la mañana libre para repetir tu rincón favorito o pasear por los parques de la ciudad. ' +
                    'Dedica la tarde a las últimas compras y cafés en terrazas locales, ' +
                    'y despídete con una gran cena italiana.'
            }
        ]
    },
    'planificacionLondres' : {
        tresDia: [
            {
                dia: 1,
                plan: ' Recorre por la mañana el Big Ben, la Abadía de Westminster y el Buckingham Palace. ' +
                    'Por la tarde, pasea por St. James Park y Hyde Park, y termina con cena y ambiente en Covent Garden.'
            },
            {
                dia: 2,
                plan: 'Visita el British Museum o la National Gallery por la mañana. ' +
                    'Al mediodía come en Borough Market y visita la Tate Modern por la tarde. ' +
                    'Por la noche, disfruta del ambiente alternativo y cena en Camden Market.'
            },
            {
                dia: 3,
                plan: 'Da un paseo matinal por Regents Park, dedica la tarde a las compras por Oxford Street ' +
                    'y Regent Street, y cierra el viaje en Carnaby Street cenando por el Soho.'
            }
        ],
        cincoDias: [
            {
                dia: 1,
                plan: ' Haz la ruta real por la mañana visitando el Big Ben, la Abadía de Westminster y ' +
                    'el Buckingham Palace. Da un paseo relajado por St. James Park por la tarde ' +
                    'y cena en la zona de Westminster.'
            },
            {
                dia: 2,
                plan: ' Dedica la mañana cultural al British Museum, pasa la tarde de compras en Oxford Street ' +
                    'y Carnaby Street, y disfruta de cena y ocio nocturno en Covent Garden.'
            },
            {
                dia: 3,
                plan: 'Visita la National Gallery por la mañana, da un paseo verde por Hyde Park por la tarde ' +
                    'y haz un recorrido comercial por Regent Street al caer la noche.'
            },
            {
                dia: 4,
                plan: 'Empieza con una degustación gastronómica en Borough Market, ' +
                    'explora el arte contemporáneo en la Tate Modern por la tarde y cena paseando junto al Támesis.'
            },
            {
                dia: 5,
                plan: ' Pasa la mañana en Regents Park, dedica la tarde a explorar los puestos ' +
                    'y canales de Camden Market y celebra la cena de despedida en el propio barrio de Camden.'
            }
        ]
    },
    'planificacionEstocolmo' : {
        tresDia: [
            {
                dia: 1,
                plan : 'Recorre Gamla Stan, el Palacio Real y la Catedral de Estocolmo por la mañana. ' +
                    'Disfruta de un almuerzo tradicional sueco en Gamla Stan por la tarde ' +
                    'y pasea junto al agua al atardecer.'
            },
            {
                dia: 2,
                plan: 'Visita la Isla Djurgården por la mañana para conocer el Museo Vasa y el Museo Nórdico. ' +
                    'Pasa la tarde en el Museo ABBA y paseando por la isla, ' +
                    'y termina con una cena gourmet en Östermalms Saluhall.\n',
            },
            {
                dia: 3,
                plan: 'Haz una excursión matinal por el archipiélago de Estocolmo o el Parque Hagaparken. ' +
                    'Por la tarde ve de compras por Drottninggatan, Biblioteksgatan y Gallerian, ' +
                    'y despídete cenando en el centro.'
            }
        ],
        cincoDias: [
            {
                dia: 1,
                plan: 'Haz un recorrido histórico por Gamla Stan y la Catedral de Estocolmo por la mañana. ' +
                    'Por la tarde visita el Palacio Real y el cambio de guardia, ' +
                    'y cena en un restaurante tradicional sueco en Gamla Stan.'
            },
            {
                dia: 2,
                plan: 'Pasa la mañana en la Isla Djurgården visitando el Museo Vasa, ' +
                    'dedica la tarde a explorar el Museo Nórdico y termina con un paseo tranquilo y cena.'
            },
            {
                dia: 3,
                plan: 'Realiza una visita interactiva al Museo ABBA por la mañana, disfruta de una comida ' +
                    'y degustación en el mercado Östermalms Saluhall por la tarde ' +
                    'y ve de compras por la exclusiva calle Biblioteksgatan.'
            },
            {
                dia: 4,
                plan: 'Embárcate en una excursión por el archipiélago de Estocolmo por la mañana, ' +
                    'regresa al centro para pasear por Drottninggatan por la tarde y cena en el centro de la ciudad.'
            },
            {
                dia: 5,
                plan: ' Disfruta de una mañana de naturaleza en el Parque Hagaparken, ' +
                    'realiza las últimas compras en el centro comercial Gallerian por la tarde ' +
                    'y cierra el viaje con una cena escandinava de despedida.'
            }
        ]
    },
    'planificacionMadrid' : {
        tresDia: [
            {
                dia: 1,
                plan: 'Comienza la mañana en la Puerta del Sol, la Plaza Mayor, el Palacio Real ' +
                    'y la Catedral de la Almudena. Al mediodía ve de tapeo al Mercado de San Miguel ' +
                    'y termina la noche con una ruta de bares tradicionales por La Latina.'
            },
            {
                dia: 2,
                plan: 'Dedica la mañana al Museo del Prado, el Museo Reina Sofía y el Museo Thyssen. ' +
                    'Por la tarde pasea por el Jardín Botánico y el Parque del Retiro, ' +
                    'y disfruta del atardecer en Madrid Río.'
            },
            {
                dia: 3,
                plan: ' Pasa la mañana de compras por el Barrio de Salamanca, ' +
                    'recorre por la tarde la Calle Preciados y la Gran Vía, ' +
                    'y disfruta de una cena y vida nocturna por el centro.'
            }
        ],
        cincoDias: [
            {
                dia: 1,
                plan: 'Empieza el viaje en la Puerta del Sol y la Plaza Mayor. ' +
                    'Toma el aperitivo en el Mercado de San Miguel y pasea por el centro por la tarde, ' +
                    'cerrando el día con una ruta de tapas por La Latina.'
            },
            {
                dia: 2,
                plan: 'Visita el Palacio Real y la Catedral de la Almudena por la mañana. ' +
                    'Dedica la tarde a las compras por Calle Preciados y Gran Vía, ' +
                    'y termina con una cena y espectáculo en la propia Gran Vía.'
            },
            {
                dia: 3,
                plan: 'Pasa una mañana de arte en el Museo del Prado, da un paseo relajado por el Jardín Botánico ' +
                    'y el Parque del Retiro por la tarde, y cena por el barrio de las Letras o Retiro.'
            },
            {
                dia: 4,
                plan: 'Visita el Museo Reina Sofía y el Museo Thyssen por la mañana. ' +
                    'Por la tarde da un paseo al atardecer por Madrid Río ' +
                    'y disfruta de una cena informal en las terrazas de la zona.'
            },
            {
                dia: 5,
                plan: 'Dedica la mañana a las compras exclusivas en el Barrio de Salamanca. ' +
                    'Almuerza y pasea con calma por las calles del barrio por la tarde,' +
                    ' y despídete con una cena en el centro de Madrid.'
            }
        ]
    }
}
