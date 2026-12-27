import { useEffect, useState } from 'react';
import './App.css';

const API_URL = 'https://countries-search-data-prod-812920491762.asia-south1.run.app/countries';

function CountryCard({ name, flag }) {
  return (
    <div className="countryCard">
      <img src={flag} alt={`Flag of ${name}`} />
      <h2>{name}</h2>
    </div>
  );
}

function App() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
        return res.json();
      })
      .then((data) => setCountries(data))
      .catch((error) => console.error('Error fetching data:', error));
  }, []);

  const term = search.trim().toLowerCase();
  const filtered = countries.filter((country) => country.common.toLowerCase().includes(term));

  return (
    <div className="app">
      <header className="searchBar">
        <input
          type="text"
          placeholder="Search for countries"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </header>
      <main className="grid">
        {filtered.map((country) => (
          <CountryCard key={country.common} name={country.common} flag={country.png} />
        ))}
      </main>
    </div>
  );
}

export default App;
