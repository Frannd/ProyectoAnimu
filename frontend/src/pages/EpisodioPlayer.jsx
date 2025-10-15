import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import '../styles/EpisodioPlayer.css';

function EpisodioPlayer() {
  const { id, numero } = useParams();
  const [episodio, setEpisodio] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();


  useEffect(() => {
    api.get(`/episodios`) // Obtener todos los episodios
      .then(response => {
        // Buscar el episodio correcto del anime y número
        const encontrado = response.data.find(ep =>
          ep.anime_id === parseInt(id) && ep.numero === parseInt(numero)
        );
        setEpisodio(encontrado || null);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error al cargar episodio:', error);
        setLoading(false);
      });
  }, [id, numero]);

  if (loading) return <p>Cargando episodio...</p>;
  if (!episodio) return <p>Episodio no encontrado.</p>;

  return (
    <div className="episode-container">
  <h1 className="episode-title">Reproduciendo Episodio {episodio.numero}</h1>

  <div className="video-wrapper">
    <iframe
      src={episodio.video_url}
      frameBorder="0"
      allowFullScreen
      title={`Episodio ${episodio.numero}`}
      className="video-iframe"
    ></iframe>
  </div>

  <div className="actions">
    <Link to={`/anime/${id}/episodio/${numero}/editar`} className="btn edit-btn">
      ✏️ Editar episodio
    </Link>

    <button
      className="btn delete-btn"
      onClick={async () => {
        const confirm = window.confirm("¿Eliminar este episodio?");
        if (confirm) {
          try {
            const res = await api.get('/episodios');
            const episodio = res.data.find(e => e.anime_id === parseInt(id) && e.numero === parseInt(numero));
            if (!episodio) throw new Error("Episodio no encontrado");

            await api.delete(`/episodios/${episodio.id}`);
            alert('Episodio eliminado ✅');
            navigate(`/anime/${id}`);
          } catch (error) {
            console.error('Error al eliminar episodio:', error);
            alert('No se pudo eliminar el episodio ❌');
          }
        }
      }}
    >
      🗑️ Eliminar episodio
    </button>
  </div>

  <Link to={`/anime/${id}`} className="back-link">← Volver al anime</Link>
</div>

  );
}

export default EpisodioPlayer;
