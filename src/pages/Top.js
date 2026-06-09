import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import ParfumCard from '../components/ParfumCard';
import parfums from '../data/parfums.json';

const CATEGORIES = [
  { key: 'note', label: '⭐ Mieux notés', sort: (a,b) => b.note_moyenne - a.note_moyenne },
  { key: 'avis', label: '💬 Plus d\'avis', sort: (a,b) => b.nb_avis - a.nb_avis },
  { key: 'prix_asc', label: '💚 Moins chers', sort: (a,b) => Math.min(...a.acheter.map(x=>x.prix)) - Math.min(...b.acheter.map(x=>x.prix)) },
  { key: 'niche', label: '💎 Parfums Niche', filter: p => p.rarete === 'niche' || p.rarete === 'collector', sort: (a,b) => b.note_moyenne - a.note_moyenne },
];

export default function Top() {
  const [cat, setCat] = useState('note');
  const current = CATEGORIES.find(c => c.key === cat);
  let list = current.filter ? parfums.filter(current.filter) : [...parfums];
  list = list.sort(current.sort);

  return (
    <div className="sol-page">
      <Container>
        <div className="sol-section-sub">Les références</div>
        <h1 className="sol-section-title">Top Parfums</h1>
        <div className="text-center gold-diamond" style={{margin:'12px 0 28px', fontSize:'0.65rem', letterSpacing:4, color:'#9a8f80'}}></div>

        {/* Catégories */}
        <div style={{display:'flex', justifyContent:'center', flexWrap:'wrap', gap:8, marginBottom:36}}>
          {CATEGORIES.map(c => (
            <button key={c.key}
              className={cat === c.key ? 'btn-gold' : 'btn-outline-gold'}
              onClick={() => setCat(c.key)}>{c.label}</button>
          ))}
        </div>

        <Row className="g-3">
          {list.map((p, i) => (
            <Col key={p.id} xs={12} sm={6} md={4}>
              <div style={{position:'relative'}}>
                {i < 3 && (
                  <div style={{
                    position:'absolute', top:-10, left:-6, zIndex:2,
                    background: i===0?'#FFD700': i===1?'#C0C0C0':'#CD7F32',
                    color:'var(--brown)', fontWeight:700, fontSize:'0.75rem',
                    width:30, height:30, display:'flex', alignItems:'center', justifyContent:'center',
                    borderRadius:'50%', boxShadow:'0 2px 8px rgba(0,0,0,0.2)'
                  }}>#{i+1}</div>
                )}
                <ParfumCard parfum={p} />
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}
