import Card from '@mui/material/Card';
import { useState, useEffect } from 'react';

export default function Calculadora( dolarCompra ) {
    const [cantidadPesos, setCantidadPesos] = useState(0);
    const [equivalenteDolares, setEquivalenteDolares] = useState(0);

    const convertirADolares = () => {
        const tasaCambio = dolarCompra.compra || 20; 
        setEquivalenteDolares(cantidadPesos / tasaCambio);
    };

    return (
        <>
        <Card style={{ border: '10px solid black', padding: '10px', margin: '10px' }}>
            <div>
                <h2>Calculadora De Compra En Dólares</h2>
                <p>Ingrese la cantidad en Pesos Mexicanos:</p>
                <p>Seleccione Su Operacion :</p>
                <input type="number" placeholder="Cantidad en Pesos" value={cantidadPesos} onChange={(e) => setCantidadPesos(parseFloat(e.target.value))} min="0" />
                <p>Equivalente en Dólares: {equivalenteDolares}</p>
                <button onClick={convertirADolares}>Convertir</button>
            </div>
        </Card>
        </>
    );
}
