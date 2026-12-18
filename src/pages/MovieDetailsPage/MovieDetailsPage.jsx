import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import MovieDetails from '../../components/MovieDetails/MovieDetails';
import Loader from '../../components/Loader/Loader';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import './MovieDetailsPage.css';

function MovieDetailsPage() {
  const { imdbID } = useParams();
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadMovie() {
      try {
        const apiKey = import.meta.env.VITE_OMDB_API_KEY;
        const url = `https://www.omdbapi.com/?apikey=${apiKey}&i=${imdbID}&plot=full`;
        const response = await fetch(url);
        const data = await response.json();

        if (cancelled) return;

        if (data.Response === 'False') {
          setError(data.Error);
          setMovie(null);
        } else {
          setMovie(data);
        }
      } catch {
        if (!cancelled) {
          setError('Не удалось связаться с сервером');
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    loadMovie();

    return () => {
      cancelled = true;
    };
  }, [imdbID]);

  if (isLoading) {
    return (
      <main className="movie-details-page">
        <div className="container">
          <Loader label="Загружаем фильм…" />
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="movie-details-page">
        <div className="container">
          <ErrorMessage message={error} />
        </div>
      </main>
    );
  }

  return (
    <main className="movie-details-page">
      <div className="container">
        <MovieDetails movie={movie} />
      </div>
    </main>
  );
}

export default MovieDetailsPage;
