import { useState } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Divider from '@mui/material/Divider';


function BookTest() {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [country, setCountry] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      // 1️⃣ Verificar si ya existe el libro
      const checkResponse = await fetch(`http://localhost:3001/api/books/by-title/${encodeURIComponent(title)}`);
      const existingBook = await checkResponse.json();

      if (checkResponse.ok && existingBook.title) {
        setMessage(`⚠️ Libro "${existingBook.title}" ya ingresado`);
        setLoading(false);
        return; // No seguimos creando
      }

      // 2️⃣ Si no existe, crear el libro
      const response = await fetch('http://localhost:3001/api/books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, author, country }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(`✅ Libro "${data.title}" creado con éxito`);
        setTitle('');
        setAuthor('');
        setCountry('');
      } else {
        setMessage(`❌ Error: ${data.error || 'No se pudo crear el libro'}`);
      }
    } catch (error) {
      console.error(error);
      setMessage('❌ Error de conexión con el servidor');
    } finally {
      setLoading(false);
    }
  };

  const messageSeverity =
  message.startsWith('✅') ? 'success'
  : message.startsWith('⚠️') ? 'warning'
  : message ? 'error'
  : 'info';

  return (
    <Card
      sx={{
        maxWidth: 420,
        mx: 'auto',
        my: 1,
        borderRadius: 1,
        boxShadow: 2,
      }}
      component="section"
    >
      <CardContent sx={{ pb: 0 }}>
        <Typography variant="h5" align="center" sx={{ mb: 1 }}>
          Agregar Libro
        </Typography>
        <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 2 }}>
          Ingresa la Informacion requerida.
        </Typography>
        <Divider />
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2, display: 'grid', gap: 2 }}>
          <TextField
            label="Título"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ej. Don Quijote"
            required
            fullWidth
          />
          <TextField
            label="Autor"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Ej. Cervantes"
            required
            fullWidth
          />
          <TextField
            label="País"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="Ej. España"
            required
            fullWidth
          />

          <CardActions sx={{ px: 0 }}>
            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={loading}
              endIcon={loading ? <CircularProgress size={18} /> : null}
            >
              {loading ? 'Guardando...' : 'Agregar Libro'}
            </Button>
          </CardActions>

          {message && (
            <Alert severity={messageSeverity} sx={{ mt: 1, textAlign: 'center' }}>
              {message}
            </Alert>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}

export default BookTest;
