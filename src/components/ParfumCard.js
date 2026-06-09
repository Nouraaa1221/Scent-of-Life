import React from 'react';
import { useNavigate } from 'react-router-dom';

function Stars({ note }) {
  return (
    <span className="stars">
      {[1,2,3,4,5].map(i => (
        <span key={i}>{i <= Math.round(note) ? '★' : '☆'}</span>
      ))}
      <span style={{color:'#9a8f80', fontSize:'0.7rem', marginLeft:4}}>{note}</span>
    </span>
  );
}

export default function ParfumCard({ parfum }) {
  const navigate = useNavigate();
  const prixMin = Math.min(...parfum.acheter.map(a => a.prix));

  return (
    <div className="parfum-card h-100" onClick={() => navigate(`/parfum/${parfum.id}`)}>
      <div className="parfum-card-img-wrap">
        <img src={parfum.image} alt={parfum.nom} className="parfum-card-img" />
        <span className="parfum-card-rarete">{parfum.rarete}</span>
      </div>
      <div className="parfum-card-body">
        <div className="parfum-card-marque">{parfum.marque}</div>
        <div className="parfum-card-nom">{parfum.nom}</div>
        <Stars note={parfum.note_moyenne} />
        <div style={{marginTop:6, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <span className="parfum-card-prix">
            À partir de {prixMin} €
          </span>
          <span style={{fontSize:'0.6rem', color:'#9a8f80'}}>{parfum.genre}</span>
        </div>
        <div className="parfum-card-tags">
          <span className="sol-tag">{parfum.famille}</span>
          {parfum.saison.slice(0,2).map(s => <span key={s} className="sol-tag">{s}</span>)}
        </div>
      </div>
    </div>
  );
}
