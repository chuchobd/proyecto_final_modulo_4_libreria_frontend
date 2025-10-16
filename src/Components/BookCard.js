import * as React from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';

const API_BASE = 'http://localhost:3001';

export default function BookCard({ id, title, description, image }) {
  const [open, setOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [book, setBook] = React.useState(null);

  const formatDT = (iso) => (iso ? new Date(iso).toLocaleString() : '');

  const handleLeerMas = async () => {
    setOpen(true);
    setLoading(true);
    setError('');
    setBook(null);

    try {
      // Prefiere buscar por ID si viene del backend
      const url = id
        ? `${API_BASE}/api/books/${id}`
        : `${API_BASE}/api/books/by-title/${encodeURIComponent(title)}`;

      const res = await fetch(url);
      const data = await res.json();

      if (!res.ok) setError(data?.error || 'No se pudo obtener el libro');
      else setBook(data);
    } catch (e) {
      console.error(e);
      setError('Error de conexión con el servidor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Card sx={{ width: 345, height: 445, m: 1 }}>
        <CardMedia
          sx={{ height: 240, backgroundPosition: 'top' }}
          image={image}
          title={title}
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {title}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', height: 70 }}>
            {description}
          </Typography>
        </CardContent>
        <CardActions>
          <Button size="small" onClick={handleLeerMas}>Leer más…</Button>
        </CardActions>
      </Card>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Detalles del libro</DialogTitle>
        <DialogContent dividers>
          {loading && (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 3 }}>
              <CircularProgress />
            </Box>
          )}

          {!loading && error && (
            <Alert severity="error">{error}</Alert>
          )}

          {!loading && !error && book && (
            <Box sx={{ display: 'grid', gap: 1.2 }}>
              {image && (
                <Box
                  component="img"
                  src={image}
                  alt={book.title}
                  sx={{ width: 552,
                        height: 414,
                        objectFit: 'cover',
                        objectPosition: 'top',
                        borderRadius: 1.5, 
                        mb: 1,
                        mx: 'auto',
                        display: 'block', 
                      }}
                />
              )}
              <Typography variant="h6">{book.title}</Typography>
              <Typography variant="body2"><b>Autor:</b> {book.author}</Typography>
              <Typography variant="body2"><b>País:</b> {book.country}</Typography>
              <Typography variant="body2"><b>ID:</b> {book._id}</Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                Creado: {formatDT(book.createdAt)} — Actualizado: {formatDT(book.updatedAt)}
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cerrar</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
