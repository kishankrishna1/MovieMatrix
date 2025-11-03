import React from 'react';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import './MovieCard.css';

const OptimizedMovieCard = ({ movie }) => {
  return (
    <div className="movie-card">
      <div className="movie-poster">
        <a href={`https://www.themoviedb.org/movie/${movie.id}`} target="_blank" rel="noopener noreferrer">
            {movie.poster ? (
                <LazyLoadImage
                alt={movie.title}
                src={movie.poster}
                effect="blur"
                threshold={100}
                placeholderSrc="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 450'%3E%3Crect fill='%23e0e0e0' width='300' height='450'/%3E%3C/svg%3E"
                wrapperClassName="poster-wrapper"
                />
            ) : (
                <div className="no-poster">No Poster</div>
            )}
        </a>
      </div>
      <div className="movie-title">
        <p>{movie.title}</p>
        {movie.similarity_score && (
          <small>Match: {(movie.similarity_score * 100).toFixed(0)}%</small>
        )}
      </div>
    </div>
  );
};

export default OptimizedMovieCard;