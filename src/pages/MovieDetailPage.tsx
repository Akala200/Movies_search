import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getMovie } from "../api/movieApi";
import { MovieDetailSingle } from "../types/movie";

export default function MovieDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<MovieDetailSingle | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadMovie = async () => {
      if (!id) return;
      setLoading(true);
      setError(null);
      try {
        const d = await getMovie(id);
        setMovie(d);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch movie details.");
      } finally {
        setLoading(false);
      }
    };
    loadMovie();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="text-red-600">{error}</div>;
  if (!movie) return <div>No details available.</div>;

  return (
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <Link to="/" className="text-blue-600 hover:underline">← Back to Search</Link>

      <h2 className="text-2xl font-bold mt-4 mb-2">
        {movie.title} ({movie.year})
      </h2>
      <img
        src={movie.poster}
        alt={movie.title}
        className="w-64 rounded mb-4"
      />
      <p className="mb-4">{movie.plot}</p>
      <p className="font-medium">⭐ IMDB Rating: {movie.imdbRating}</p>

      <div className="mt-4 space-y-1 text-sm text-gray-600">
        <p><span className="font-semibold">Rated:</span> {movie.rated}</p>
        <p><span className="font-semibold">Released:</span> {movie.released}</p>
        <p><span className="font-semibold">Runtime:</span> {movie.runtime}</p>
        <p><span className="font-semibold">Genre:</span> {movie.genre}</p>
        <p><span className="font-semibold">Director:</span> {movie.director}</p>
        <p><span className="font-semibold">Writer:</span> {movie.writer}</p>
        <p><span className="font-semibold">Actors:</span> {movie.actors}</p>
        <p><span className="font-semibold">Language:</span> {movie.language}</p>
        <p><span className="font-semibold">Country:</span> {movie.country}</p>
        <p><span className="font-semibold">Awards:</span> {movie.awards}</p>
        <p><span className="font-semibold">Type:</span> {movie.type}</p>
      </div>
    </div>
  );
}
