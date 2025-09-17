import Card from '@mui/material/Card';

export default function Tarjeta({ titulo, imagen, contenido }) {
  return (
    <Card style={{ border: '10px solid black', padding: '10px', margin: '10px' }}>
      <h2>{titulo}</h2>
      <img src={imagen} alt={titulo} style={{ width: 'auto', height: '100px' }} />
      <p>{contenido}</p>
    </Card>
  );
}
