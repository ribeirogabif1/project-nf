import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router";

const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
  },
};

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  if (!query) return;

  
  fetch(`https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}&language=en-US&page=1`, options)
    .then((res) => res.json())
    .then((res) => {
      setResults(res.results || []);
      setLoading(false);
    })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [query]); 

  return (
    <main className="min-h-screen bg-[#181818] text-white p-8">
      <h1 className="text-2xl font-semibold mb-6">
        Results for: <span className="text-[#e50914]">"{query}"</span>
      </h1>

      {loading && <p className="text-gray-400">Searching...</p>}

      {!loading && results.length === 0 && (
        <p className="text-gray-400">No results found for "{query}".</p>
      )}

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {results.map((movie) => (
          <Link to={`/movie/${movie.id}`} key={movie.id}>
            <div className="bg-[#232323] rounded-lg overflow-hidden hover:scale-105 transition">
              {movie.poster_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                  className="w-full h-48 object-cover"
                  alt={movie.title}
                />
              ) : (
                <div className="w-full h-48 bg-[#333333] flex items-center justify-center text-gray-500 text-sm">
                  No image
                </div>
              )}
              <div className="p-2">
                <h3 className="text-sm font-semibold">{movie.title}</h3>
                <span className="text-xs text-gray-400">{movie.release_date?.slice(0, 4)}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
};

export default SearchPage;