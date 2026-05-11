import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { getCanciones } from './api/api.js'


function App() {
  const [canciones, setCanciones] = useState([]);

  useEffect(() => {
    const getCancionesList = async () => {
      const resp = await getCanciones();
      if (resp) {
        console.log(resp);
        
        setCanciones(resp.songs);
      } 
    }
    getCancionesList();
  }, []);


  return (
    <>
      <div className='container'>

        <h2>Canciones</h2>

        <table className='table table-striped'>
          <thead>
            <tr>
              <th>nombre</th>
              <th>Genero</th>
              <th>Duracion</th>
              <th>Lanzamiento</th>
            </tr>
          </thead>
          <tbody>
          {canciones.map((can, index) => (
            <tr key={index}>
              <td>{can.nombre}</td>
              <td>{can.genero}</td>
              <td>{can.duracion_min}</td>
              <td>{can.lanzamiento_year}</td>
            </tr>
          ))
          }

          </tbody>
        </table>

      </div>
    </>
  )
}

export default App
