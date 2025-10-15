import { useEffect, useState } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';
import '../styles/AnimeList.css';

function AnimeList() {
  const [animes, setAnimes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/animes')
      .then(response => {
        setAnimes(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error al obtener los animes:', error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Cargando animes...</p>;

  return (
    <div className="container">
      <h1>Lista de Animes</h1>
      <ul>
        {animes.map(anime => (
          <li key={anime.id} className="card">
            {anime.imagen_url && (
              <img
                src={anime.imagen_url}
                alt={anime.titulo}
                className="card-image"
              />
            )}
            <Link to={`/anime/${anime.id}`} className="card-title">
              {anime.titulo}
            </Link>
          </li>
        ))}
      </ul>

      <Link to="/nuevo" className="add-new">➕ Agregar nuevo anime</Link>
    </div>
  );
}

export default AnimeList;
