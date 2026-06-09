import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import ParfumCard from '../components/ParfumCard';
import parfums from '../data/parfums.json';

const FAMILLES = ['Florale', 'Boisée', 'Orientale', 'Fraîche', 'Gourmande', 'Aquatique'];
const SAISONS = ['🌸 Printemps', '☀️ Été', '🍂 Automne', '❄️ Hiver'];

export default function Home() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const top = parfums.slice(0, 6);
  const meilleurNote = [...parfums].sort((a,b) => b.note_moyenne - a.note_moyenne).slice(0,3);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/recherche?q=${encodeURIComponent(search)}`);
  };

  return (
    <>
      {/* ── HERO ── */}
      <section className="sol-hero">
        <div style={{position:'relative', zIndex:1}}>
          <div className="sol-hero-sl">S · L</div>
          <div className="sol-hero-title">SCENTS OF LIFE</div>
          <div className="sol-hero-sub">Eau de Parfum</div>
          <hr className="gold-divider" style={{maxWidth:120, margin:'16px auto'}} />
          <p style={{color:'rgba(255,255,255,0.7)', fontSize:'0.85rem', letterSpacing:'1px', marginBottom:28}}>
            Trouvez le parfum qui vous ressemble vraiment
          </p>
          <form onSubmit={handleSearch}>
            <div className="sol-search-wrap">
              <input
                className="sol-search-input"
                placeholder="Rechercher un parfum, une marque, une note..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              <button type="submit" className="sol-search-btn">🔍</button>
            </div>
          </form>
          {/* Tags rapides */}
          <div style={{marginTop:16, display:'flex', flexWrap:'wrap', justifyContent:'center', gap:6}}>
            {FAMILLES.map(f => (
              <button key={f} className="sol-tag"
                style={{cursor:'pointer', color:'#ccc', borderColor:'rgba(200,160,48,0.4)', background:'rgba(255,255,255,0.08)'}}
                onClick={() => navigate(`/recherche?famille=${f.toLowerCase()}`)}>{f}</button>
            ))}
            {SAISONS.map(s => (
              <button key={s} className="sol-tag"
                style={{cursor:'pointer', color:'#ccc', borderColor:'rgba(200,160,48,0.4)', background:'rgba(255,255,255,0.08)'}}
                onClick={() => navigate(`/recherche?saison=${s.split(' ')[1].toLowerCase()}`)}>{s}</button>
            ))}
          </div>
        </div>
      </section>

      {/* ── SÉLECTION DU MOMENT ── */}
      <section style={{padding:'60px 0 40px'}}>
        <Container>
          <div className="sol-section-sub">Coup de cœur</div>
          <h2 className="sol-section-title">Sélection du Moment</h2>
          <div className="text-center gold-diamond" style={{margin:'12px 0 32px', fontSize:'0.65rem', letterSpacing:4, color:'#9a8f80'}}></div>
          <Row className="g-3">
            {top.map(p => (
              <Col key={p.id} xs={12} sm={6} md={4}>
                <ParfumCard parfum={p} />
              </Col>
            ))}
          </Row>
          <div className="text-center mt-4">
            <button className="btn-gold" onClick={() => navigate('/recherche')}>
              Voir tous les parfums
            </button>
          </div>
        </Container>
      </section>

      {/* ── CTA QUIZ ── */}
      <section style={{background:'var(--brown)', padding:'60px 0', textAlign:'center'}}>
        <Container>
          <div style={{color:'rgba(255,255,255,0.6)', fontSize:'0.65rem', letterSpacing:4, textTransform:'uppercase', marginBottom:8}}>Personnalisé pour vous</div>
          <h2 style={{fontFamily:'Cormorant Garamond, serif', color:'var(--gold-light)', fontSize:'2rem', letterSpacing:4, marginBottom:12}}>
            Pas sûr(e) de votre choix ?
          </h2>
          <p style={{color:'rgba(255,255,255,0.7)', fontSize:'0.85rem', maxWidth:480, margin:'0 auto 28px', letterSpacing:'0.5px'}}>
            Notre quiz olfactif personnalisé analyse vos préférences et vous propose les parfums qui correspondent exactement à votre personnalité.
          </p>
          <button className="btn-gold" onClick={() => navigate('/quiz')} style={{marginRight:12}}>
            Faire le quiz
          </button>
          <button className="btn-outline-gold" onClick={() => navigate('/top')}>
            Voir le top parfums
          </button>
        </Container>
      </section>

      {/* ── TOP 3 MIEUX NOTÉS ── */}
      <section style={{padding:'60px 0'}}>
        <Container>
          <div className="sol-section-sub">Les meilleures notes</div>
          <h2 className="sol-section-title">Top 3 Parfums</h2>
          <div className="text-center gold-diamond" style={{margin:'12px 0 32px', fontSize:'0.65rem', letterSpacing:4, color:'#9a8f80'}}></div>
          <Row className="g-3">
            {meilleurNote.map((p, i) => (
              <Col key={p.id} xs={12} md={4}>
                <div style={{position:'relative'}}>
                  <div style={{
                    position:'absolute', top:-10, left:-10, zIndex:2,
                    background:'var(--gold)', color:'var(--brown)',
                    fontWeight:700, fontSize:'0.8rem', width:32, height:32,
                    display:'flex', alignItems:'center', justifyContent:'center',
                    borderRadius:'50%', boxShadow:'0 2px 8px rgba(200,160,48,0.4)'
                  }}>#{i+1}</div>
                  <ParfumCard parfum={p} />
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </>
  );
}
