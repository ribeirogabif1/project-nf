import { useEffect, useState } from 'react';
import Hero from '../components/Hero';
import Card from '../components/Card';
import Footer from '../components/Footer';

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`
  }
};

const Homepage = () => {
  const [sections, setSections] = useState({
    now_playing: [],
    top_rated: [],
    popular: [],
    upcoming: [],
  });

  useEffect(() => {
    const categories = ['now_playing', 'top_rated', 'popular', 'upcoming'];

    Promise.all(
      categories.map(cat =>
        fetch(`https://api.themoviedb.org/3/movie/${cat}?language=en-US&page=1`, options)
          .then(res => res.json())
          .then(res => ({ cat, results: res.results || [] }))
      )
    ).then(allResults => {
      const usedIds = new Set();
      const filtered = {};

      allResults.forEach(({ cat, results }) => {
        // remove filmes já usados em outras seções
        const unique = results.filter(movie => {
          if (usedIds.has(movie.id)) return false;
          usedIds.add(movie.id);
          return true;
        });
        filtered[cat] = unique;
      });

      setSections(filtered);
    });
  }, []);

  return (
    <main>
      <Hero />
      <div className="p-6">
        <Card title="Now Playing" movies={sections.now_playing} />
        <Card title="Top Rated" movies={sections.top_rated} />
        <Card title="Popular" movies={sections.popular} />
        <Card title="Upcoming" movies={sections.upcoming} />
      </div>
      <Footer />
    </main>
  );
};

export default Homepage;