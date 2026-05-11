import express from 'express';
import cors from "cors"
const app = express();
app.use(cors());
const PORT = 3000;

import api from "./src/server.routes.js";

app.use("/api", api);

app.get('/', (req, res) => {
    res.send("Server funcionando")
});

app.listen(PORT, () => {
    console.log("Server corriendo en http://localhost:"+PORT);
    
})