import { useEffect, useState } from 'react';
import MovieList from './MovieList';
import MovieInput from './MovieInput';
import FilterButtons from './FilterButtons';
import './App.css';

function App() {
  const initialMovies = [
    { id: 1, title: 'The Avengers', genre: 'Action', rating: 4.8, watched: true },
    { id: 2, title: 'Black Panther', genre: 'Action', rating: 4.7, watched: false },
    { id: 3, title: 'The Dark Knight', genre: 'Action', rating: 4.9, watched: true },
    { id: 4, title: 'Wonder Woman', genre: 'Action', rating: 3.9, watched: false },
  ];

  const [movies, setMovies] = useState(() => {
    const saved = localStorage.getItem('movies');
    return saved ? JSON.parse(saved) : initialMovies;
  });

  const [filter, setFilter] = useState('all');
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    localStorage.setItem('movies', JSON.stringify(movies));
  }, [movies]);

  useEffect(() => {
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const filteredMovies = movies.filter((movie) => {
    if (filter === 'above4') return movie.rating > 4;
    if (filter === 'below4') return movie.rating < 4;
    return true;
  });

  const addMovie = (newMovie) => {
    setMovies([...movies, { ...newMovie, id: movies.length + 1 }]);
  };

  const toggleWatched = (id) => {
    setMovies(
      movies.map((movie) =>
        movie.id === id ? { ...movie, watched: !movie.watched } : movie
      )
    );
  };

  return (
    <div className={`App ${darkMode ? 'dark' : 'light'}`}>
      <header>
        <h1>MARVEL/DC MOVIE WATCHLIST</h1>
        <button
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
          aria-label="Toggle theme"
        >
          {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
      </header>

      <main>
        <MovieInput onAddMovie={addMovie} />
        <FilterButtons setFilter={setFilter} />
        <MovieList movies={filteredMovies} onToggleWatched={toggleWatched} />
      </main>
    </div>
  );
}

export default App;
