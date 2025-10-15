import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import '../styles/AnimeDetail.css';

function AnimeDetail() { 
  const { id } = useParams();
  const [anime, setAnime] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/animes/${id}`)
      .then(response => {
        setAnime(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error al obtener detalles del anime:', error);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Cargando detalles del anime...</p>;
  if (!anime) return <p>Anime no encontrado.</p>;

  return (
<div className="detail-container">
  <h1 className="title">{anime.titulo}</h1>

  {anime.imagen_url && (
    <img
      src={anime.imagen_url}
      alt={anime.titulo}
      className="detail-image"
    />
  )}

  <p><strong>Géneros:</strong> {anime.generos?.join(', ')}</p>
  <p><strong>Estado:</strong> {anime.estado}</p>
  <p><strong>Sinopsis:</strong> {anime.sinopsis}</p>

  <h2>Episodios</h2>
  {anime.episodios.length > 0 ? (
    <ul className="episodes-list">
      {anime.episodios.map((episodio) => (
        <li key={episodio.id} className="episode-item">
          <Link to={`/anime/${anime.id}/episodio/${episodio.numero}`}>
            Episodio {episodio.numero}
          </Link>
        </li>
      ))}
    </ul>
  ) : (
    <p>Este anime aún no tiene episodios.</p>
  )}

  <div className="actions">
    <Link to="/nuevo-episodio" className="btn add-episode">➕ Agregar nuevo episodio</Link>
    <Link to={`/anime/${anime.id}/editar`} className="btn edit-anime">✏️ Editar anime</Link>
    <button
      className="btn delete-anime"
      onClick={async () => {
        const confirm = window.confirm("¿Estás seguro de eliminar este anime?");
        if (confirm) {
          try {
            await api.delete(`/animes/${anime.id}`);
            alert('Anime eliminado ✅');
            navigate('/');
          } catch (error) {
            console.error('Error al eliminar:', error);
            alert('Error al eliminar ❌');
          }
        }
      }}
    >
      🗑️ Eliminar anime
    </button>
  </div>

  <Link to="/" className="back-link">← Volver a la lista</Link>
</div>

  );
}

export default AnimeDetail;
