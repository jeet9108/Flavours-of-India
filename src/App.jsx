import { useMemo, useState } from 'react';
import { DISHES, REGIONS } from './data/dishes';

export default function App() {
  const [region, setRegion] = useState('All');
  const [dietary, setDietary] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedDish, setSelectedDish] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return DISHES.filter((d) => {
      const matchRegion = region === 'All' || d.region === region;
      const matchDiet = dietary === 'All' || d.dietary === dietary;
      const matchQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.state.toLowerCase().includes(q) ||
        d.ingredients.some((i) => i.toLowerCase().includes(q));
      return matchRegion && matchDiet && matchQuery;
    });
  }, [region, dietary, search]);

  return (
    <div className="page">
      <header className="hero">
        <span className="badge">React.js · Cultural &amp; Culinary Explorer</span>
        <h1>Flavours of India</h1>
        <p className="subtitle">
          Discover India’s regional culinary heritage — from slow-cooked Kashmiri Rogan Josh and
          Mumbai’s iconic Pav Bhaji to fermented Udupi Masala Dosa and Himalayan Thukpa.
        </p>
      </header>

      <section className="controls">
        <div className="tabs">
          {REGIONS.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRegion(r)}
              className={`tab ${region === r ? 'active' : ''}`}
            >
              {r === 'All' ? 'All Regions' : `${r} India`}
            </button>
          ))}
        </div>

        <div className="filters-right">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search dish, state, ingredient..."
            className="input"
          />
          <select
            value={dietary}
            onChange={(e) => setDietary(e.target.value)}
            className="select"
            aria-label="Filter by dietary preference"
          >
            <option value="All">All Dietary</option>
            <option value="Vegan">Vegan</option>
            <option value="Vegetarian">Vegetarian</option>
            <option value="Non-Vegetarian">Non-Vegetarian</option>
          </select>
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className="empty">
          No dishes match your filters. Try clearing the search or switching regions.
        </div>
      ) : (
        <section className="grid">
          {filtered.map((dish) => (
            <article key={dish.id} onClick={() => setSelectedDish(dish)} className="card">
              <div>
                <div className="card-top">
                  <span className="tag">{dish.region} India</span>
                  <span className={`tag ${dish.dietary.toLowerCase()}`}>{dish.dietary}</span>
                </div>
                <h2>{dish.name}</h2>
                <div className="state-label">{dish.state}</div>
                <p className="desc">{dish.shortDesc}</p>
              </div>
              <div className="card-footer">
                <span>
                  {dish.spice} Spice · {dish.prepTime}
                </span>
                <span className="cta">Explore Story →</span>
              </div>
            </article>
          ))}
        </section>
      )}

      {selectedDish && (
        <div className="backdrop" onClick={() => setSelectedDish(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="badge">
                  {selectedDish.region} India · {selectedDish.state}
                </span>
                <h2 style={{ margin: '10px 0 4px' }}>{selectedDish.name}</h2>
              </div>
              <button type="button" className="close-btn" onClick={() => setSelectedDish(null)}>
                Close
              </button>
            </div>

            <p className="desc" style={{ marginTop: 14 }}>
              {selectedDish.story}
            </p>

            <h3 style={{ fontSize: 13, marginTop: 18, marginBottom: 6 }}>Key Ingredients</h3>
            <div className="chips">
              {selectedDish.ingredients.map((ing) => (
                <span key={ing} className="chip">
                  {ing}
                </span>
              ))}
            </div>

            <p className="desc" style={{ marginTop: 16 }}>
              <strong>Traditional Pairing:</strong> {selectedDish.pairing}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
