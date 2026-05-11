import axios from "axios"

export async function getCanciones() {
    try {
        const resp = await axios.get("http://localhost:3000/api/all-songs");
        console.log(resp.data);
        
        return resp.data;
    } catch (error) {
        return false;       
    }

}
