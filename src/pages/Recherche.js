import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import ParfumCard from '../components/ParfumCard';
import parfums from '../data/parfums.json';

const FAMILLES = ['boisée', 'florale', 'orientale', 'fraîche', 'gourmande', 'aquatique', 'ambrée', 'chyprée'];
const GENRES = ['homme', 'femme', 'mixte'];
const SAISONS = ['printemps', 'été', 'automne', 'hiver'];
const RARETES = ['courant', 'niche', 'collector'];
const REGIONS = ['France', 'Orient', 'Italie', 'Amérique du Nord', 'Pays-Bas', 'Amérique du Sud'];
const TRIS = [
  { value: 'pertinence', label: 'Pertinence' },
  { value: 'prix_asc', label: 'Prix ↑' },
  { value: 'prix_desc', label: 'Prix ↓' },
  { value: 'note', label: 'Mieux notés' },
];

export default function Recherche() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [famille, setFamille] = useState(searchParams.get('famille') || '');
  const [genre, setGenre] = useState('');
  const [saison, setSaison] = useState(searchParams.get('saison') || '');
  const [rarete, setRarete] = useState('');
  const [region, setRegion] = useState('');
  const [prixMax, setPrixMax] = useState(400);
  const [tri, setTri] = useState('pertinence');
  const [results, setResults] = useState([]);

  useEffect(() => {
    let filtered = [...parfums];
    if (query) {
      const q = query.toLowerCase();
      filtered = filtered.filter(p =>
        p.nom.toLowerCase().includes(q) ||
        p.marque.toLowerCase().includes(q) ||
        p.famille.toLowerCase().includes(q) ||
        p.notes.tete.some(n => n.toLowerCase().includes(q)) ||
        p.notes.coeur.some(n => n.toLowerCase().includes(q)) ||
        p.notes.fond.some(n => n.toLowerCase().includes(q))
      );
    }
    if (famille) filtered = filtered.filter(p => p.famille === famille);
    if (genre) filtered = filtered.filter(p => p.genre === genre || p.genre === 'mixte');
    if (saison) filtered = filtered.filter(p => p.saison.includes(saison) || p.saison.includes('toutes'));
    if (rarete) filtered = filtered.filter(p => p.rarete === rarete);
    if (region) filtered = filtered.filter(p => p.region === region);
    filtered = filtered.filter(p => Math.min(...p.acheter.map(a => a.prix)) <= prixMax);

    if (tri === 'prix_asc') filtered.sort((a,b) => Math.min(...a.acheter.map(x=>x.prix)) - Math.min(...b.acheter.map(x=>x.prix)));
    if (tri === 'prix_desc') filtered.sort((a,b) => Math.min(...b.acheter.map(x=>x.prix)) - Math.min(...a.acheter.map(x=>x.prix)));
    if (tri === 'note') filtered.sort((a,b) => b.note_moyenne - a.note_moyenne);

    setResults(filtered);
  }, [query, famille, genre, saison, rarete, region, prixMax, tri]);

  const reset = () => {
    setQuery(''); setFamille(''); setGenre(''); setSaison('');
    setRarete(''); setRegion(''); setPrixMax(400); setTri('pertinence');
  };

  const FilterBtn = ({ value, current, onClick, label }) => (
    <span className={`sol-filter-btn ${current === value ? 'active' : ''}`}
      onClick={() => onClick(current === value ? '' : value)}>
      {label || value}
    </span>
  );

  return (
    <div className="sol-page">
      <Container fluid="lg">
        {/* Search bar top */}
        <div style={{marginBottom:28}}>
          <form onSubmit={e => { e.preventDefault(); }}>
            <div className="sol-search-wrap" style={{maxWidth:'100%'}}>
              <input className="sol-search-input"
                placeholder="Rechercher un parfum, une marque, une note olfactive..."
                value={query}
                onChange={e => setQuery(e.target.value)} />
              <button type="submit" className="sol-search-btn">🔍</button>
            </div>
          </form>
        </div>

        <Row>
          {/* ── FILTRES ── */}
          <Col lg={3} md={4} className="mb-4">
            <div className="sol-filter-panel">
              <div className="sol-filter-title">Filtres</div>
              <hr className="gold-divider" />

              {/* Prix */}
              <div className="sol-filter-section">
                <span className="sol-filter-label">Prix max : <strong>{prixMax} €</strong></span>
                <input type="range" className="sol-range" min={50} max={400} step={10}
                  value={prixMax} onChange={e => setPrixMax(+e.target.value)} />
                <div className="sol-range-labels"><span>50 €</span><span>400 €</span></div>
              </div>
              <hr className="gold-divider" />

              {/* Genre */}
              <div className="sol-filter-section">
                <span className="sol-filter-label">Genre</span>
                {GENRES.map(g => <FilterBtn key={g} value={g} current={genre} onClick={setGenre} />)}
              </div>

              {/* Saison */}
              <div className="sol-filter-section">
                <span className="sol-filter-label">Saison</span>
                {SAISONS.map(s => <FilterBtn key={s} value={s} current={saison} onClick={setSaison} />)}
              </div>

              {/* Famille */}
              <div className="sol-filter-section">
                <span className="sol-filter-label">Famille olfactive</span>
                {FAMILLES.map(f => <FilterBtn key={f} value={f} current={famille} onClick={setFamille} />)}
              </div>

              {/* Rareté */}
              <div className="sol-filter-section">
                <span className="sol-filter-label">Rareté</span>
                {RARETES.map(r => <FilterBtn key={r} value={r} current={rarete} onClick={setRarete} />)}
              </div>

              {/* Région */}
              <div className="sol-filter-section">
                <span className="sol-filter-label">Région</span>
                {REGIONS.map(r => <FilterBtn key={r} value={r} current={region} onClick={setRegion} label={r} />)}
              </div>

              <button className="btn-outline-gold w-100 mt-2" onClick={reset}>Réinitialiser</button>
            </div>
          </Col>

          {/* ── RÉSULTATS ── */}
          <Col lg={9} md={8}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16}}>
              <div style={{fontSize:'0.8rem', color:'var(--gray)'}}>
                <strong style={{color:'var(--brown)'}}>{results.length}</strong> parfum{results.length > 1 ? 's' : ''} trouvé{results.length > 1 ? 's' : ''}
              </div>
              <div style={{display:'flex', alignItems:'center', gap:8}}>
                <span style={{fontSize:'0.65rem', letterSpacing:1, color:'var(--gray)'}}>TRIER :</span>
                {TRIS.map(t => (
                  <span key={t.value}
                    className={`sol-filter-btn ${tri === t.value ? 'active' : ''}`}
                    onClick={() => setTri(t.value)}>{t.label}</span>
                ))}
              </div>
            </div>

            {results.length === 0 ? (
              <div style={{textAlign:'center', padding:'60px 20px', color:'var(--gray)'}}>
                <div style={{fontSize:'2rem', marginBottom:12}}>🌿</div>
                <div style={{fontFamily:'Cormorant Garamond, serif', fontSize:'1.4rem', marginBottom:8}}>Aucun parfum trouvé</div>
                <div style={{fontSize:'0.8rem'}}>Essayez d'élargir vos critères de recherche</div>
                <button className="btn-gold mt-3" onClick={reset}>Réinitialiser les filtres</button>
              </div>
            ) : (
              <Row className="g-3">
                {results.map(p => (
                  <Col key={p.id} xs={12} sm={6} xl={4}>
                    <ParfumCard parfum={p} />
                  </Col>
                ))}
              </Row>
            )}
          </Col>
        </Row>
      </Container>
    </div>
  );
}
