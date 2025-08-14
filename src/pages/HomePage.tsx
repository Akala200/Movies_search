import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { searchMovies, getRecent } from "../api/movieApi";
import { MovieSearchItem } from "../types/movie";

export default function HomePage() {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<MovieSearchItem[]>([]);
  const [recent, setRecent] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    const init = async () => {
      await loadRecent();
    };
    init();
  }, []);

  const loadRecent = async () => {
    try {
      const r = await getRecent();
      setRecent(r ?? []);
    } catch (err) {
      console.error(err);
    }
  };

  const doSearch = async (term?: string) => {
    const query = term || q.trim();
    if (!query) return;

    setLoading(true);
    setError(null);

    try {
      const res = await searchMovies(query);
      setResults(res?.Search ?? []);
      await loadRecent();
    } catch (err) {
      console.error(err);
      setError("Failed to fetch search results.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h1>Movie Search</h1>
      <div style={{ marginBottom: 10 }}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search title..."
        />
        <button onClick={() => doSearch()} style={{ marginLeft: 8 }}>
          Search
        </button>
      </div>

      {loading && <div>Loading...</div>}
      {error && <div style={{ color: "red" }}>{error}</div>}

      <div>
        <h3>Results</h3>
        {results
          .filter((r) => !!r.imdbID)
          .map((r) => (
            <div
              key={r.imdbID}
              style={{ cursor: "pointer", marginBottom: 8 }}
              onClick={() => navigate(`/movie/${r.imdbID}`)}
            >
              <img
                src={r.Poster}
                alt={r.Title}
                style={{
                  width: 60,
                  verticalAlign: "middle",
                  marginRight: 8,
                }}
              />
              <strong>{r.Title}</strong> <small>({r.Year})</small>
            </div>
          ))}
      </div>

      <h3 className="text-xl font-semibold mt-6 mb-2">Recent Searches</h3>
      <ul className="space-y-1">
        {recent.map((s, i) => (
          <li
            key={i}
            className="cursor-pointer text-blue-600 hover:underline"
            onClick={() => doSearch(s)}
          >
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}
