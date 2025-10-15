import { useEffect, useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

function EpisodioForm() {
  const navigate = useNavigate();
  const [animes, setAnimes] = useState([]);
  const [form, setForm] = useState({
    anime_id: '',
    numero: '',
    video_url: '',
  });

  useEffect(() => {
    api.get('/animes')
      .then(response => setAnimes(response.data))
      .catch(error => console.error('Error al cargar animes:', error));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        anime_id: parseInt(form.anime_id),
        numero: parseInt(form.numero),
        video_url: form.video_url,
      };

      await api.post('/episodios', payload);
      alert('Episodio creado exitosamente ✅');
      navigate(`/anime/${form.anime_id}`);
    } catch (error) {
      console.error('Error al crear episodio:', error);
      alert('Ocurrió un error al crear el episodio ❌');
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: 'auto' }}>
      <h1>Agregar nuevo Episodio</h1>
      <form onSubmit={handleSubmit}>
        <label>Anime:</label>
        <select
          name="anime_id"
          value={form.anime_id}
          onChange={handleChange}
          required
          style={{ display: 'block', width: '100%', marginBottom: '10px' }}
        >
          <option value="">-- Selecciona un anime --</option>
          {animes.map(anime => (
            <option key={anime.id} value={anime.id}>
              {anime.titulo}
            </option>
          ))}
        </select>

        <input
          type="number"
          name="numero"
          placeholder="Número del episodio"
          value={form.numero}
          onChange={handleChange}
          required
          style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '8px' }}
        />

        <input
          type="text"
          name="video_url"
          placeholder="URL del reproductor"
          value={form.video_url}
          onChange={handleChange}
          required
          style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '8px' }}
        />

        <button type="submit">Guardar Episodio</button>
      </form>
    </div>
  );
}

export default EpisodioForm;
