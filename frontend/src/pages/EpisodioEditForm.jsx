import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import api from '../services/api';

function EpisodioEditForm() {
  const { id, numero } = useParams(); // id = anime_id, numero = numero episodio
  const navigate = useNavigate();
  const [episodio, setEpisodio] = useState(null);
  const [video_url, setVideoUrl] = useState('');

  useEffect(() => {
    api.get('/episodios')
      .then(res => {
        const ep = res.data.find(e => e.anime_id === parseInt(id) && e.numero === parseInt(numero));
        setEpisodio(ep || null);
        setVideoUrl(ep?.video_url || '');
      })
      .catch(err => console.error('Error al cargar episodio:', err));
  }, [id, numero]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/episodios/${episodio.id}`, {
        anime_id: episodio.anime_id,
        numero: episodio.numero,
        video_url,
      });
      alert('Episodio actualizado ✅');
      navigate(`/anime/${id}`);
    } catch (error) {
      console.error('Error al actualizar episodio:', error);
      alert('No se pudo actualizar el episodio ❌');
    }
  };

  if (!episodio) return <p>Cargando episodio...</p>;

  return (
    <div style={{ maxWidth: '600px', margin: 'auto' }}>
      <h1>Editar Episodio {numero}</h1>
      <form onSubmit={handleSubmit}>
        <label>URL del video</label>
        <input
          type="text"
          value={video_url}
          onChange={(e) => setVideoUrl(e.target.value)}
          required
          style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
        />
        <button type="submit">Guardar cambios</button>
      </form>
    </div>
  );
}

export default EpisodioEditForm;
