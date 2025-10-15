import { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';
import '../styles/AnimeForm.css';

function AnimeForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    titulo: '',
    nombre_original: '',
    nombre_alternativo: '',
    generos: '',
    fecha_emision: '',
    estado: '',
    sinopsis: '',
    imagen_url: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        ...form,
        fecha_emision: parseInt(form.fecha_emision),
        generos: form.generos.split(',').map(g => g.trim()),
      };

      await api.post('/animes', payload);
      alert('Anime creado exitosamente ✅');
      navigate('/');
    } catch (error) {
      console.error('Error al crear anime:', error);
      alert('Ocurrió un error al crear el anime ❌');
    }
  };

  return (
 <div className="form-container">
  <h1>Agregar nuevo Anime</h1>
  <form onSubmit={handleSubmit} className="anime-form">
    <input type="text" name="titulo" placeholder="Título" value={form.titulo} onChange={handleChange} required />
    <input type="text" name="nombre_original" placeholder="Nombre original" value={form.nombre_original} onChange={handleChange} />
    <input type="text" name="nombre_alternativo" placeholder="Nombre alternativo" value={form.nombre_alternativo} onChange={handleChange} />
    <input type="text" name="generos" placeholder="Géneros (separados por coma)" value={form.generos} onChange={handleChange} />
    <input type="number" name="fecha_emision" placeholder="Año de emisión" value={form.fecha_emision} onChange={handleChange} />
    <input type="text" name="estado" placeholder="Estado (Ej: Finalizado, En emisión)" value={form.estado} onChange={handleChange} />
    <input type="text" name="imagen_url" placeholder="URL de imagen" value={form.imagen_url} onChange={handleChange} />
    <textarea name="sinopsis" placeholder="Sinopsis" value={form.sinopsis} onChange={handleChange}></textarea>
    <br />
    <button type="submit" className="btn submit-btn">Guardar Anime</button>
  </form>
</div>

  );
}

export default AnimeForm;
