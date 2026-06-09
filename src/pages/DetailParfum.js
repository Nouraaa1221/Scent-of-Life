import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import ParfumCard from '../components/ParfumCard';
import parfums from '../data/parfums.json';

function Stars({ note, big }) {
  return (
    <span className="stars" style={{ fontSize: big ? '1.1rem' : '0.8rem' }}>
      {[1,2,3,4,5].map(i => <span key={i}>{i <= Math.round(note) ? '★' : '☆'}</span>)}
      <span style={{color:'#9a8f80', fontSize:'0.75rem', marginLeft:6}}>{note} / 5</span>
    </span>
  );
}

const SITE_ICONS = { 'Sephora': '🌸', 'Nocibé': '💜', 'Amazon': '📦', 'Le Labo': '⚗️',
  'Tom Ford Beauty': '🖤', 'MFK': '💎', 'Chanel': '🌟', 'Dior': '👑',
  'Frédéric Malle': '🎨', 'Giorgio Armani': '🏛️' };

export default function DetailParfum() {
  const { id } = useParams();
  const navigate = useNavigate();
  const parfum = parfums.find(p => p.id === parseInt(id));

  if (!parfum) return (
    <div style={{textAlign:'center', padding:80}}>
      <h2>Parfum introuvable</h2>
      <button className="btn-gold mt-3" onClick={() => navigate('/recherche')}>Retour</button>
    </div>
  );

  const similaires = parfums.filter(p => parfum.similaires.includes(p.id));
  const acheterTrie = [...parfum.acheter].sort((a,b) => a.prix - b.prix);
  const prixMin = acheterTrie[0].prix;

  return (
    <div className="sol-page">
      <Container>
        {/* Fil d'ariane */}
        <div className="sol-breadcrumb">
          <Link to="/">Accueil</Link> › <Link to="/recherche">Recherche</Link> › {parfum.marque} › <strong>{parfum.nom}</strong>
        </div>

        <Row className="g-5">
          {/* ── IMAGE ── */}
          <Col md={5}>
            <div style={{position:'relative'}}>
              <img src={parfum.image} alt={parfum.nom} className="sol-detail-img" />
              <div style={{
                position:'absolute', top:16, right:16,
                background:'var(--brown)', color:'var(--gold-light)',
                fontSize:'0.65rem', letterSpacing:2, padding:'4px 12px',
                textTransform:'uppercase', borderRadius:2
              }}>{parfum.rarete}</div>
            </div>
          </Col>

          {/* ── INFOS ── */}
          <Col md={7}>
            <div style={{fontSize:'0.65rem', letterSpacing:3, color:'var(--gold)', textTransform:'uppercase', marginBottom:4}}>
              {parfum.marque}
            </div>
            <h1 style={{fontFamily:'Cormorant Garamond, serif', fontSize:'2.2rem', letterSpacing:2, marginBottom:8}}>
              {parfum.nom}
            </h1>
            <div style={{marginBottom:12}}>
              <Stars note={parfum.note_moyenne} big />
              <span style={{fontSize:'0.7rem', color:'var(--gray)', marginLeft:8}}>({parfum.nb_avis.toLocaleString()} avis)</span>
            </div>

            <div style={{fontSize:'1.8rem', color:'var(--gold-dark)', fontWeight:700, marginBottom:16}}>
              À partir de {prixMin} €
            </div>

            <hr className="gold-divider" />

            {/* Caractéristiques */}
            <div className="sol-info-grid" style={{marginBottom:16}}>
              <div className="sol-info-item"><div className="sol-info-key">Genre</div><div className="sol-info-val">{parfum.genre}</div></div>
              <div className="sol-info-item"><div className="sol-info-key">Famille</div><div className="sol-info-val">{parfum.famille}</div></div>
              <div className="sol-info-item"><div className="sol-info-key">Saison</div><div className="sol-info-val">{parfum.saison.join(', ')}</div></div>
              <div className="sol-info-item"><div className="sol-info-key">Région</div><div className="sol-info-val">{parfum.region}</div></div>
              <div className="sol-info-item"><div className="sol-info-key">Rareté</div><div className="sol-info-val">{parfum.rarete}</div></div>
              <div className="sol-info-item"><div className="sol-info-key">Âge cible</div><div className="sol-info-val">{parfum.age_cible} ans</div></div>
            </div>

            {/* Notes olfactives */}
            <div style={{marginBottom:16}}>
              <div style={{fontSize:'0.65rem', letterSpacing:2, textTransform:'uppercase', color:'var(--gray-dark)', marginBottom:10, fontWeight:600}}>
                Notes olfactives
              </div>
              <Row className="g-2">
                {['tete','coeur','fond'].map(type => (
                  <Col key={type} xs={4}>
                    <div className="sol-notes-col-title">{type === 'tete' ? 'Tête' : type === 'coeur' ? 'Cœur' : 'Fond'}</div>
                    {parfum.notes[type].map(n => <span key={n} className="sol-note-tag">{n}</span>)}
                  </Col>
                ))}
              </Row>
            </div>

            {/* Description */}
            <hr className="gold-divider" />
            <p style={{fontSize:'0.88rem', lineHeight:1.8, color:'var(--gray-dark)', marginBottom:20}}>
              {parfum.description}
            </p>

            <div style={{display:'flex', gap:10}}>
              <button className="btn-gold" onClick={() => document.getElementById('acheter').scrollIntoView({behavior:'smooth'})}>
                Où acheter
              </button>
              <button className="btn-outline-gold" onClick={() => document.getElementById('similaires').scrollIntoView({behavior:'smooth'})}>
                Similaires
              </button>
            </div>
          </Col>
        </Row>

        {/* ── OÙ ACHETER ── */}
        <div id="acheter" style={{marginTop:56}}>
          <div className="sol-section-sub">Meilleurs prix</div>
          <h2 className="sol-section-title" style={{marginBottom:4}}>Où Acheter</h2>
          <div className="text-center" style={{fontSize:'0.7rem', color:'var(--gray)', letterSpacing:1, marginBottom:28}}>
            Prix triés du moins cher au plus cher
          </div>
          <Row className="justify-content-center">
            <Col md={7}>
              {acheterTrie.map((site, i) => (
                <a key={site.site} href={site.url} target="_blank" rel="noopener noreferrer"
                  className="sol-acheter-card" style={{display:'flex'}}>
                  <div style={{display:'flex', alignItems:'center', gap:12}}>
                    <span style={{fontSize:'1.4rem'}}>{SITE_ICONS[site.site] || '🛍️'}</span>
                    <div>
                      <div className="sol-acheter-site">{site.site}</div>
                      {i === 0 && <span className="sol-meilleur-prix">Meilleur prix</span>}
                    </div>
                  </div>
                  <div style={{display:'flex', alignItems:'center', gap:10}}>
                    <span className="sol-acheter-prix">{site.prix} €</span>
                    <span style={{fontSize:'1rem', color:'var(--gold)'}}>→</span>
                  </div>
                </a>
              ))}
            </Col>
          </Row>
        </div>
      </Container>

      {/* ── PARFUMS SIMILAIRES ── */}
      <div id="similaires" className="sol-similar-section">
        <Container>
          <div className="sol-section-sub">Vous aimerez aussi</div>
          <h2 className="sol-section-title" style={{marginBottom:28}}>Parfums Similaires</h2>
          <Row className="g-3">
            {similaires.map(p => (
              <Col key={p.id} xs={12} sm={6} md={4}>
                <ParfumCard parfum={p} />
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </div>
  );
}
