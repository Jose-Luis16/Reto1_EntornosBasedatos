import sqlite3 from 'sqlite3';

const sqlite = sqlite3.verbose();

const db = new sqlite.Database('./lugares.sqlite', (err) => {
    if (err) {
        console.error('Error al conectar con SQLite: ', err.message);
    } else {
        console.log('Conectado a la base de datos SQLite');
    }
});

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS lugares (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL,
        pais TEXT NOT NULL,
        continente TEXT NOT NULL,
        descripcion TEXT,
        poblacion INTEGER NOT NULL,
        presupuesto_diario REAL NOT NULL,
        idioma TEXT,
        moneda TEXT,
        clima TEXT,
        mejor_epoca TEXT,
        fecha_alta TEXT NOT NULL,
        requiere_visado INTEGER NOT NULL
    )`);
});

export { db };
