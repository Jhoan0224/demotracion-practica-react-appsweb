import mysql2 from "mysql2/promise";

const mysqlPool = mysql2.createPool({
    host: 'localhost',
    user: 'root',
    password: 'my20',
    database: 'foro_canciones_db',
    port: 3306,
    waitForConnections: true,
    connectionLimit: 10, // Máximo número de conexiones
    queueLimit: 0 
});

export default mysqlPool;