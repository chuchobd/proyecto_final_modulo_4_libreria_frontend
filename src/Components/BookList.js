import * as React from 'react';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import BookCard from './BookCard';

const API_BASE = 'http://localhost:3001';

// Mapa opcional para asignar imágenes por título (simplemente agregar las nuevas imagenes /public)
const imageMap = {
  'Don Quijote': '/DonQuijote.jpg',
  'El Principito': '/El Principito.jpg',      
  'La Odisea': '/Odisea.jpg',
  'Drácula': '/Dracula.png',
  'En Una Silla de Ruedas': '/Enunasilladerueda.png',
  '1984': '/1984.png',
};

export default function BookList() {
  const [items, setItems] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/api/books`);
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || 'No se pudo obtener la lista');

        setItems(data); // [{_id,title,author,country,createdAt,...}, ...]
      } catch (e) {
        console.error(e);
        setError('Error cargando libros');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap' }}>
      {items.map((b) => (
        <BookCard
          key={b._id}
          id={b._id}                         // ✅ para que BookCard consulte por ID
          title={b.title}
          description={`${b.author} — ${b.country}`}
          image={imageMap[b.title] || '/placeholder.jpg'} // remplazo de imagen
        />
      ))}
    </div>
  );
}