import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";

const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
  },
};

const CATEGORY_MAP = {
  movies:   { url: "https://api.themoviedb.org/3/discover/movie?language=en-US&sort_by=popularity.desc",                     title: "Movies" },
  tvshows:  { url: "https://api.themoviedb.org/3/discover/tv?language=en-US&sort_by=popularity.desc",                        title: "TV Shows" },
  anime:    { url: "https://api.themoviedb.org/3/discover/tv?with_genres=16&with_origin_country=JP&sort_by=popularity.desc",  title: "Anime" },
  upcoming: { url: "https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1",                                      title: "Upcoming" },
  popular:  { url: "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1",                                       title: "New & Popular" },
};

const CategoryPage = () => {
  const { category } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const config = CATEGORY_MAP[category];

  useEffect(() => {
    if (!config) return;

    fetch(config.url, options)
      .then((res) => res.json())
      .then((res) => {
        setItems(res.results || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [config]);

  if (!config) {
    return (
      <main className="min-h-screen bg-[#181818] text-white flex items-center justify-center">
        <p className="text-gray-400 text-xl">Category not found.</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#181818] text-white p-8">
      <h1 className="text-3xl font-bold mb-8">{config.title}</h1>

      {loading && <p className="text-gray-400">Loading...</p>}

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {items.map((item) => (
          <Link
            to={config.url.includes("/tv") ? "#" : `/movie/${item.id}`}
            key={item.id}
          >
            <div className="bg-[#232323] rounded-lg overflow-hidden hover:scale-105 transition cursor-pointer">
              {item.poster_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w300${item.poster_path}`}
                  alt={item.title || item.name}
                  className="w-full h-64 object-cover"
                />
              ) : (
                <div className="w-full h-64 bg-[#333] flex items-center justify-center text-gray-500 text-sm">
                  No image
                </div>
              )}
              <div className="p-2">
                <h3 className="text-sm font-semibold truncate">{item.title || item.name}</h3>
                <span className="text-xs text-gray-400">
                  {(item.release_date || item.first_air_date)?.slice(0, 4)}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
};

export default CategoryPage;