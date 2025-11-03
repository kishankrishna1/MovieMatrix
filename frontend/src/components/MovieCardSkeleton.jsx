import Skeleton from 'react-loading-skeleton';

const MovieCardSkeleton = ({ count = 1 }) => {
  return (
    <>
      {Array(count)
        .fill(0)
        .map((_, index) => (
          <div key={index} className="movie-card">
            <div className="movie-poster">
              <Skeleton height={300} />
            </div>
            <div className="movie-title">
              <Skeleton width={150} />
            </div>
          </div>
        ))}
    </>
  );
};

export default MovieCardSkeleton;
