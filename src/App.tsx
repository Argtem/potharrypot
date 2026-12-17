import { useEffect, useMemo, useState } from 'react';
import './App.css';
import type { Character } from './types';

const API_URL = 'https://hp-api.onrender.com/api/characters';

// Резервные данные на случай долгого ответа/сбоя API (как на макете)
const FALLBACK_CHARACTERS: Character[] = [
  {
    id: '1',
    name: 'Hermione Granger',
    species: 'human',
    gender: 'female',
    house: 'Gryffindor',
    actor: 'Emma Watson',
    alive: true,
    image: 'https://ik.imagekit.io/hpapi/hermione.jpg',
    wand: { wood: 'vine', core: 'dragon heartstring', length: 10.75 },
  },
  {
    id: '2',
    name: 'Draco Malfoy',
    species: 'human',
    gender: 'male',
    house: 'Slytherin',
    actor: 'Tom Felton',
    alive: true,
    image: 'https://ik.imagekit.io/hpapi/draco.jpg',
    wand: { wood: 'hawthorn', core: 'unicorn tail-hair', length: 10 },
  },
];

function App() {
  const [characters, setCharacters] = useState<Character[]>(FALLBACK_CHARACTERS);
  const [nameFilter, setNameFilter] = useState('');
  const [schoolFilter, setSchoolFilter] = useState('');

  useEffect(() => {
    let isMounted = true;

    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Network error');
        return res.json();
      })
      .then((data: Character[]) => {
        if (!isMounted) return;
        // Берем персонажей с фото, чтобы карточки выглядели как в макете
        const withImages = data.filter((c) => Boolean(c.image));
        setCharacters(withImages.length ? withImages : data);
      })
      .catch(() => {
        // В случае ошибки остаются FALLBACK_CHARACTERS
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const schools = useMemo(() => {
    const unique = new Set(
      characters.map((c) => c.house).filter((h): h is string => Boolean(h))
    );
    return Array.from(unique).sort();
  }, [characters]);

  const filteredCharacters = useMemo(() => {
    return characters.filter((char) => {
      const matchesName = char.name
        .toLowerCase()
        .includes(nameFilter.trim().toLowerCase());
      const matchesSchool = schoolFilter
        ? char.house === schoolFilter
        : true;
      return matchesName && matchesSchool;
    });
  }, [characters, nameFilter, schoolFilter]);

  return (
    <div className="page">
      <div className="container">
        <header className="header">
          <h1 className="title">Harry Potter</h1>
          <p className="subtitle">
            View all characters from the Harry Potter universe
          </p>

          <div className="filters">
            <div className="filter-group filter-group--name">
              <label className="filter-label" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                type="text"
                className="filter-input"
                placeholder="Hermione"
                value={nameFilter}
                onChange={(e) => setNameFilter(e.target.value)}
              />
            </div>

            <div className="filter-group filter-group--school">
              <label className="filter-label" htmlFor="school">
                School
              </label>
              <div className="select-wrapper">
                <select
                  id="school"
                  className="filter-select"
                  value={schoolFilter}
                  onChange={(e) => setSchoolFilter(e.target.value)}
                >
                  <option value="">Choose one</option>
                  {schools.map((school) => (
                    <option key={school} value={school}>
                      {school}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </header>
      </div>

      <div className="divider" />

      <main className="container">
        <section className="cards-grid">
          {filteredCharacters.map((char) => (
            <article className="card" key={char.id}>
              <div className="card-image-wrapper">
                <img
                  src={char.image}
                  alt={char.name}
                  className="card-image"
                  loading="lazy"
                />
              </div>
              <div className="card-content">
                <h2 className="card-title">{char.name}</h2>
                <p className="card-text">Actor: {char.actor}</p>
                <p className="card-text">Gender: {char.gender}</p>
                <p className="card-text">House: {char.house || '—'}</p>
                <p className="card-text">
                  Wand core: {char.wand?.core || '—'}
                </p>
                <p className="card-text">Alive: {char.alive ? 'yes' : 'no'}</p>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;