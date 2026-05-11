import mysqlPool from "./db-mysql.js";

export async function allSongs(req, res) {
    let conn = await mysqlPool.getConnection();

    try {
        const [rows] = await conn.query(`
            SELECT 
                c.id,
                c.nombre,
                c.genero,
                ROUND(c.duracion_seg / 60, 2) AS duracion_min,
                c.lanzamiento_year
            FROM cancion c
            ORDER BY c.nombre ASC
        `);

        return res.status(200).json({
            ok: true,
            songs: rows
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            ok: false,
            message: "Error del servidor"
        });

    } finally {
        conn?.release();
    }
}

export async function songsByBand(req, res) {
    let conn = await mysqlPool.getConnection();

    try {
        const banda = req.params.band;

        const sql = `
            SELECT 
                c.id,
                c.nombre,
                c.genero,
                ROUND(c.duracion_seg / 60, 2) AS duracion_min,
                c.lanzamiento_year,
                b.nombre AS banda
            FROM cancion c
            INNER JOIN cancion_banda cb 
                ON cb.id_cancion = c.id
            INNER JOIN bandas b 
                ON b.id = cb.id_banda
            WHERE b.nombre LIKE ?
            ORDER BY c.nombre ASC
        `;

        const [rows] = await conn.execute(sql, [`%${banda}%`]);

        return res.status(200).json({
            ok: true,
            songs: rows
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            ok: false,
            message: "Error del servidor"
        });

    } finally {
        conn?.release();
    }
}

export async function songsByArtist(req, res) {
    let conn = await mysqlPool.getConnection();

    try {
        const artista = req.params.artist;

        const sql = `
            SELECT 
                c.id,
                c.nombre,
                c.genero,
                ROUND(c.duracion_seg / 60, 2) AS duracion_min,
                c.lanzamiento_year,
                a.nombre AS artista
            FROM cancion c
            INNER JOIN cancion_artista ca 
                ON ca.id_cancion = c.id
            INNER JOIN artistas a 
                ON a.id = ca.id_artista
            WHERE a.nombre LIKE ?
            ORDER BY c.nombre ASC
        `;

        const [rows] = await conn.execute(sql, [`%${artista}%`]);

        return res.status(200).json({
            ok: true,
            songs: rows
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            ok: false,
            message: "Error del servidor"
        });

    } finally {
        conn?.release();
    }
}

export async function commentsBySong(req, res) {
    let conn = await mysqlPool.getConnection();

    try {
        const song = req.params.song;

        const [result] = await conn.execute(`
            SELECT id
            FROM cancion
            WHERE nombre LIKE ?
        `, [`%${song}%`]);

        if (!result.length) {
            return res.status(404).json({
                ok: false,
                comments: []
            });
        }

        const sql = `
            SELECT 
                comentario
            FROM comentario_cancion
            WHERE id_cancion = ?
        `;

        const [rows] = await conn.execute(sql, [result[0].id]);

        return res.status(200).json({
            ok: true,
            comments: rows
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            ok: false,
            message: "Error del servidor"
        });

    } finally {
        conn?.release();
    }
}

export async function addCommentToSong(req, res) {
    let conn = await mysqlPool.getConnection();

    try {
        const comentario = req.body.comentario;
        const id_cancion = req.body.id_cancion;

        if (!comentario || !id_cancion) {
            return res.status(400).json({
                ok: false,
                message: "Faltan datos"
            });
        }

        const sql = `
            INSERT INTO comentario_cancion(comentario, id_cancion)
            VALUES (?, ?)
        `;

        const [rows] = await conn.execute(sql, [
            comentario,
            id_cancion
        ]);

        if (rows.insertId > 0) {
            return res.status(201).json({
                ok: true,
                message: "Comentario agregado"
            });
        }

        return res.status(400).json({
            ok: false,
            message: "No se pudo agregar el comentario"
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            ok: false,
            message: "Error del servidor"
        });

    } finally {
        conn?.release();
    }
}