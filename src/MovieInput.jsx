import { useState } from 'react';

const MovieInput = ({ onAddMovie }) => {
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('Action');
  const [rating, setRating] = useState('');
  const [watched, setWatched] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!title.trim()) newErrors.title = 'Title is required.';
    if (!rating) newErrors.rating = 'Rating is required.';
    else if (rating < 1 || rating > 5) newErrors.rating = 'Rating must be between 1 and 5.';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onAddMovie({
      title,
      genre,
      rating: parseFloat(rating),
      watched
    });

    setTitle('');
    setGenre('Action');
    setRating('');
    setWatched(false);
    setErrors({});
  };

  return (
    <section className="movie-form">
      <h2>Add a New Movie</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="title">Title:</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="E.g., Spider-Man: No Way Home"
            aria-label="Movie Title"
            className={errors.title ? 'input-error' : ''}
          />
          {errors.title && <small className="error-text">{errors.title}</small>}
        </div>

        <div className="form-group">
          <label htmlFor="genre">Genre:</label>
          <select
            id="genre"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            aria-label="Movie Genre"
          >
            <option value="Action">Action</option>
            <option value="Sci-Fi">Sci-Fi</option>
            <option value="Adventure">Adventure</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="rating">Rating (1-5):</label>
          <input
            id="rating"
            type="number"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            min="1"
            max="5"
            step="0.1"
            placeholder="4.5"
            aria-label="Movie Rating"
            className={errors.rating ? 'input-error' : ''}
          />
          {errors.rating && <small className="error-text">{errors.rating}</small>}
        </div>

        <div className="form-group checkbox">
          <input
            id="watched"
            type="checkbox"
            checked={watched}
            onChange={(e) => setWatched(e.target.checked)}
            aria-label="Watched Status"
          />
          <label htmlFor="watched">Watched</label>
        </div>

        <button type="submit" className="submit-btn">Add Movie</button>
      </form>
    </section>
  );
};

export default MovieInput;
