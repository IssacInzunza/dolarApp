import { useEffect, useState } from 'react';
import './App.css';
import Tarjeta from './components/Tarjeta';
import fetchDolar from './api/dolar';
import Barra from './components/Titulo'; 
import Calculadora from './components/Calculadora';

function App() {
  const [dolarData, setDolarData] = useState();

  const obtenerDatosDolar = async () => {
    try {
      const data = await fetchDolar();
      setDolarData(data);
    } catch (error) {
      console.error('Error al obtener los datos del dólar:', error);
    }
  };

  useEffect(() => {
    obtenerDatosDolar();
  }, []);
  return (

    <div className="App">
      <Barra />
      <Tarjeta
        titulo="Cambio Actual Compra"
        imagen ="https://cdn-icons-png.flaticon.com/512/11328/11328601.png"
        contenido={`Cambio Actual Compra: ${dolarData ? dolarData.compra : 'Cargando...'}`} 
      />

      <Tarjeta
        titulo="Cambio Actual Venta"
        imagen ="https://cdn-icons-png.flaticon.com/512/11328/11328601.png"
        contenido={`Cambio Actual Venta: ${dolarData ? dolarData.venta : 'Cargando...'}`} 
      />

      <Calculadora dolarCompra={dolarData ? dolarData.compra : 20} />
    </div>
  );
}

export default App;
