import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AnimeList from './pages/AnimeList';
import AnimeDetail from './pages/AnimeDetail';
import AnimeForm from './pages/AnimeForm';
import EpisodioPlayer from './pages/EpisodioPlayer';
import EpisodioForm from './pages/EpisodioForm';
import AnimeEditForm from './pages/AnimeEditForm';
import EpisodioEditForm from './pages/EpisodioEditForm';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AnimeList />} />
        <Route path="/anime/:id" element={<AnimeDetail />} />
        <Route path="/nuevo" element={<AnimeForm />} />
        <Route path="/anime/:id/episodio/:numero" element={<EpisodioPlayer />} />
        <Route path="/nuevo-episodio" element={<EpisodioForm />} />
        <Route path="/anime/:id/editar" element={<AnimeEditForm />} />
        <Route path="/anime/:id/episodio/:numero/editar" element={<EpisodioEditForm />} />
      </Routes>
    </Router>
  );
}

export default App;
