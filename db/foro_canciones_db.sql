create database foro_canciones_db;

use foro_canciones_db;

create table artistas(
	id int auto_increment primary key,
	nombre varchar(50)
);


create table bandas(
	id int auto_increment primary key,
	nombre varchar(50)
);

create table cancion(
	id int auto_increment primary key,
	nombre varchar(50),
	genero varchar(50),
	duracion_seg int,
	lanzamiento_year int
);


create table cancion_banda(
	id int auto_increment primary key,
	id_banda int,
	id_cancion int,
	constraint fkBanda_CancionBanda foreign key (id_banda) references bandas(id)
		on delete cascade,
	constraint fkCancion_CancionBanda foreign key (id_cancion) references cancion(id)
		on delete cascade
);


create table cancion_artista(
	id int auto_increment primary key,
	id_artista int,
	id_cancion int,
	constraint fkArtista_CancionArtista foreign key (id_artista) references artistas(id)
		on delete cascade,
	constraint fkCancion_CancionArtista foreign key (id_cancion) references cancion(id)
		on delete cascade
);


create table comentario_cancion(
	id int auto_increment primary key,
	comentario varchar(256),
	id_cancion int,
	constraint fkCancion_ComentarioCancion foreign key (id_cancion) references cancion(id)
		on delete cascade
);





USE foro_canciones_db;

-- ARTISTAS
INSERT INTO artistas(nombre) VALUES
('Eminem'),
('Adele'),
('Drake'),
('Taylor Swift'),
('Bad Bunny'),
('Shakira'),
('Ed Sheeran'),
('Billie Eilish'),
('The Weeknd'),
('Bruno Mars');

-- BANDAS
INSERT INTO bandas(nombre) VALUES
('Linkin Park'),
('Coldplay'),
('Imagine Dragons'),
('Maroon 5'),
('Queen'),
('Metallica'),
('Nirvana'),
('Arctic Monkeys'),
('OneRepublic'),
('Green Day');

-- CANCIONES
INSERT INTO cancion(nombre, genero, duracion_seg, lanzamiento_year) VALUES
('Numb', 'Rock', 185, 2003),
('In The End', 'Rock', 216, 2000),
('Yellow', 'Alternative', 269, 2000),
('Viva La Vida', 'Pop Rock', 242, 2008),
('Believer', 'Rock', 204, 2017),
('Radioactive', 'Rock', 186, 2012),
('Sugar', 'Pop', 235, 2014),
('Bohemian Rhapsody', 'Rock', 354, 1975),
('Nothing Else Matters', 'Metal', 388, 1992),
('Smells Like Teen Spirit', 'Grunge', 301, 1991),

('Stan', 'Rap', 404, 2000),
('Hello', 'Pop', 295, 2015),
('Gods Plan', 'Hip Hop', 198, 2018),
('Shake It Off', 'Pop', 242, 2014),
('Tití Me Preguntó', 'Reggaeton', 244, 2022),
('Hips Dont Lie', 'Latin Pop', 218, 2006),
('Shape Of You', 'Pop', 233, 2017),
('Bad Guy', 'Pop', 194, 2019),
('Blinding Lights', 'Synth Pop', 200, 2020),
('Grenade', 'Pop', 223, 2010),

('Do I Wanna Know?', 'Indie Rock', 272, 2013),
('Counting Stars', 'Pop Rock', 257, 2013),
('Boulevard Of Broken Dreams', 'Rock', 260, 2004),
('Enter Sandman', 'Metal', 331, 1991),
('Fix You', 'Alternative', 295, 2005),
('Demons', 'Rock', 177, 2013),
('Animals', 'Pop Rock', 231, 2014),
('Somebody Told Me', 'Rock', 197, 2004),
('Take Me To Church', 'Indie', 241, 2013),
('Lose Yourself', 'Rap', 326, 2002);

-- RELACION CANCION_BANDA
INSERT INTO cancion_banda(id_banda, id_cancion) VALUES
(1,1),
(1,2),
(2,3),
(2,4),
(3,5),
(3,6),
(4,7),
(5,8),
(6,9),
(7,10),
(8,21),
(9,22),
(10,23),
(6,24),
(2,25),
(3,26),
(4,27);

-- RELACION CANCION_ARTISTA
INSERT INTO cancion_artista(id_artista, id_cancion) VALUES
(1,11),
(2,12),
(3,13),
(4,14),
(5,15),
(6,16),
(7,17),
(8,18),
(9,19),
(10,20),
(1,30);

-- COMENTARIOS
INSERT INTO comentario_cancion(comentario, id_cancion) VALUES
('Excelente canción', 1),
('Un clásico del rock', 8),
('Muy emotiva', 12),
('Perfecta para entrenar', 5),
('La mejor de Eminem', 30),
('Gran instrumental', 9),
('Muy pegajosa', 17),
('Obra maestra', 24),
('Nunca pasa de moda', 10),
('Muy relajante', 25),
('Buen ritmo', 19),
('Excelente letra', 21),
('Gran voz', 16),
('Muy energética', 23),
('Temazo', 15);



