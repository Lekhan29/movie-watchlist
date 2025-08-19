const MovieItem = ({ movie, onToggleWatched }) => {
    const stars = Array(5).fill(0).map((_, i) => 
      i < Math.floor(movie.rating) ? '★' : '☆'
    );
  
    return (
      <article className="movie-card">
        <div className="movie-header">
          <h3>{movie.title}</h3>
          <span className={`studio ${movie.title.includes('Avengers') || movie.title.includes('Black Panther') ? 'marvel' : 'dc'}`}>
            {movie.title.includes('Avengers') || movie.title.includes('Black Panther') ? 'MARVEL' : 'DC'}
          </span>
        </div>
        
        <p className="movie-genre"><strong>Genre:</strong> {movie.genre}</p>
        
        <div className="movie-rating">
          <span className="stars">{stars.join('')}</span>
          <span className="rating-value">({movie.rating.toFixed(1)})</span>
        </div>
        
        <button 
          className={`watch-btn ${movie.watched ? 'watched' : ''}`}
          onClick={() => onToggleWatched(movie.id)}
        >
          {movie.watched ? '✓ Watched' : 'Mark as Watched'}
        </button>
      </article>
    );
  };
  
  export default MovieItem;