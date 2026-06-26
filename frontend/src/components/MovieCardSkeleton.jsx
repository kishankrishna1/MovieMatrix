import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const MovieCardSkeleton = ({ count = 1 }) => {
  return (
    <SkeletonTheme baseColor="#1e293b" highlightColor="#334155">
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
    </SkeletonTheme>
  );
};

export default MovieCardSkeleton;
