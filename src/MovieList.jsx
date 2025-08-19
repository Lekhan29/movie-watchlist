import MovieItem from './MovieItem';

const MovieList = ({ movies, onToggleWatched }) => {
  return (
    <section className="movie-list">
      <h2>My Watchlist</h2>
      {movies.length === 0 ? (
        <p className="empty">No movies in your watchlist yet!</p>
      ) : (
        <div className="movies-container">
          {movies.map((movie) => (
            <MovieItem 
              key={movie.id} 
              movie={movie} 
              onToggleWatched={onToggleWatched} 
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default MovieList;