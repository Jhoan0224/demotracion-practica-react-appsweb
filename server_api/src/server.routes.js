import express from 'express';
import { addCommentToSong, allSongs, commentsBySong, songsByArtist, songsByBand } from './server.svc.js';

const api = express.Router();
api.use(express.json());

api.get("/all-songs",
    allSongs
);

api.get("/songs-by-band/:band",
    songsByBand
);

api.get("/songs-by-artist/:artist",
    songsByArtist
);

api.get("/comments-by-song/:song",
    commentsBySong
);

api.post("/add-comment",
    addCommentToSong
);





export default api;