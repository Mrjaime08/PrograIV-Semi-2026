let db;

// Función para guardar el archivo de la BD de forma permitida
async function guardarEnMemoria() {
    if (!db) return;
    const data = db.export();
    const idb = await new Promise((resolve) => {
        const req = indexedDB.open("AlmacenamientoSQLite", 1);
        req.onupgradeneeded = e => e.target.result.createObjectStore("archivos");
        req.onsuccess = e => resolve(e.target.result);
    });
    const tx = idb.transaction("archivos", "readwrite");
    tx.objectStore("archivos").put(data, "base_academica.sqlite");
}

// Inicializar SQLite WASM a prueba de fallos
async function iniciarSQLite() {
    const SQL = await initSqlJs({
        locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/${file}`
    });

    // Buscar si ya tenemos la base guardada
    const idb = await new Promise((resolve) => {
        const req = indexedDB.open("AlmacenamientoSQLite", 1);
        req.onupgradeneeded = e => e.target.result.createObjectStore("archivos");
        req.onsuccess = e => resolve(e.target.result);
    });
    
    const dbGuardada = await new Promise((resolve) => {
        const tx = idb.transaction("archivos", "readonly");
        const req = tx.objectStore("archivos").get("base_academica.sqlite");
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
    });

    if (dbGuardada) {
        db = new SQL.Database(dbGuardada);
        console.log("¡Éxito! Base de datos SQLite WASM cargada.");
    } else {
        db = new SQL.Database();
        db.run(`
            CREATE TABLE IF NOT EXISTS alumnos (
                idAlumno INTEGER PRIMARY KEY AUTOINCREMENT,
                codigo TEXT, nombre TEXT, direccion TEXT, municipio TEXT,
                departamento TEXT, email TEXT, telefono TEXT, fechaNac TEXT,
                sexo TEXT, estado TEXT
            );
        `);
        await guardarEnMemoria();
        console.log("¡Éxito! Base de datos nueva creada.");
    }
}

// Función maestra
window.ejecutarSQL = function(sql, parametros = []) {
    if (!db) return [];
    try {
        if (sql.trim().toUpperCase().startsWith("SELECT")) {
            const res = db.exec(sql, parametros);
            if (res.length === 0) return [];
            return res[0].values.map(fila => {
                let obj = {};
                res[0].columns.forEach((col, index) => { obj[col] = fila[index]; });
                return obj;
            });
        } else {
            db.run(sql, parametros);
            guardarEnMemoria(); 
            return true;
        }
    } catch (error) {
        console.error("Error SQL:", error);
        return false;
    }
};

iniciarSQLite();