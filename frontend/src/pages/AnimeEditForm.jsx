import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

function AnimeEditForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/animes/${id}`)
      .then(res => {
        const anime = res.data;
        setForm({
          titulo: anime.titulo,
          nombre_original: anime.nombre_original || '',
          nombre_alternativo: anime.nombre_alternativo || '',
          generos: (anime.generos || []).join(', '),
          fecha_emision: anime.fecha_emision || '',
          estado: anime.estado || '',
          sinopsis: anime.sinopsis || '',
          imagen_url: anime.imagen_url || '',
        });
        setLoading(false);
      })
      .catch(err => {
        console.error('Error al cargar anime:', err);
        setLoading(false);
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        ...form,
        generos: form.generos.split(',').map(g => g.trim()),
        fecha_emision: parseInt(form.fecha_emision),
      };

      await api.put(`/animes/${id}`, payload);
      alert('Anime actualizado ✅');
      navigate(`/anime/${id}`);
    } catch (error) {
      console.error('Error al actualizar anime:', error);
      alert('Error al actualizar anime ❌');
    }
  };

  if (loading || !form) return <p>Cargando formulario...</p>;

  return (
    <div style={{ maxWidth: '600px', margin: 'auto' }}>
      <h1>Editar Anime</h1>
      <form onSubmit={handleSubmit}>
        {Object.keys(form).map(key => (
          key !== 'sinopsis' ? (
            <input
              key={key}
              type="text"
              name={key}
              placeholder={key}
              value={form[key]}
              onChange={handleChange}
              style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '8px' }}
            />
          ) : (
            <textarea
              key={key}
              name={key}
              placeholder="sinopsis"
              value={form[key]}
              onChange={handleChange}
              style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '8px' }}
            ></textarea>
          )
        ))}

        <button type="submit">Guardar cambios</button>
      </form>
    </div>
  );
}

export default AnimeEditForm;
