import React, { useState, useEffect } from 'react';
import { movieAPI } from './services/api';
import MovieCard from './components/MovieCard';
import MovieCardSkeleton from './components/MovieCardSkeleton';
import './App.css';

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState('');
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingRecommendations, setLoadingRecommendations] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [moviesLoading, setMoviesLoading] = useState(true);

  // Load movies on component mount
  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    setMoviesLoading(true);
    let attempts = 0;
    const maxAttempts = 5;
    
    while (attempts < maxAttempts) {
      try {
        const data = await movieAPI.getMovies();
        setMovies(data.movies || []);
        setError(null);
        break; // Success, exit loop
      } catch (err) {
        attempts++;
        if (attempts >= maxAttempts) {
          setError('Failed to load movies. Please check if the backend is running.');
          console.error('Error loading movies:', err);
        } else {
          // Wait 2 seconds before retrying
          await new Promise(resolve => setTimeout(resolve, 2000));
        }
      }
    }
    setMoviesLoading(false);
  };

  const handleGetRecommendations = async () => {
    if (!selectedMovie) {
      setError('Please select a movie first');
      return;
    }

    try {
      setLoadingRecommendations(true);
      setError(null);
      const data = await movieAPI.getRecommendations(selectedMovie);
      setRecommendations(data.recommendations || []);
    } catch (err) {
      if (err.response?.status === 404) {
        setError('Movie not found. Please select a valid movie.');
      } else {
        setError('Failed to get recommendations. Please try again.');
      }
      console.error('Error getting recommendations:', err);
      setRecommendations([]);
    } finally {
      setLoadingRecommendations(false);
    }
  };

  // Filter movies based on search term
  const filteredMovies = movies.filter(movie =>
    movie.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App">
      <header className="App-header">
        <h1 className='Movie-head' > <img src="../public/logo.png" alt=""  /> Movie Matrix </h1>
        <h1>🎬 Movie Recommender System</h1>
        <p>Discover movies similar to your favorites</p>
      </header>

      <div className="container">
        <div className="search-section">
          <div className="input-group">
            <input
              type="text"
              placeholder="Search movies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
              disabled={moviesLoading}
            />
            <select
              value={selectedMovie}
              onChange={(e) => setSelectedMovie(e.target.value)}
              className="movie-select"
              disabled={moviesLoading || loading}
            >
              <option value="">
                {moviesLoading ? 'Loading movies...' : 'Select a movie'}
              </option>
              {filteredMovies.map((movie, index) => (
                <option key={index} value={movie}>
                  {movie}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleGetRecommendations}
            disabled={loadingRecommendations || !selectedMovie || moviesLoading}
            className="recommend-button"
          >
            {loadingRecommendations ? 'Loading...' : 'Show Recommendations'}
          </button>
        </div>

        {error && (
          <div className="error-message">
            <p>{error}</p>
          </div>
        )}

        {loadingRecommendations && (
          <div className="recommendations-section">
            <h2>Recommended Movies</h2>
            <div className="movie-grid">
              <MovieCardSkeleton count={5} />
            </div>
          </div>
        )}

        {!loadingRecommendations && recommendations.length > 0 && (
          <div className="recommendations-section">
            <h2>Recommended Movies</h2>
            <div className="movie-grid">
              {recommendations.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </div>
        )}

        {!loadingRecommendations && recommendations.length === 0 && !error && selectedMovie && (
          <div className="info-message">
            <p>Select a movie and click "Show Recommendations" to get started</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
