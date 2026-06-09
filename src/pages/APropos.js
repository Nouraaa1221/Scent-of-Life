import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function APropos() {
  const navigate = useNavigate();
  return (
    <div className="sol-page">
      <Container>
        <div className="sol-section-sub">Notre histoire</div>
        <h1 className="sol-section-title">À Propos</h1>
        <div className="text-center gold-diamond" style={{margin:'12px 0 40px', fontSize:'0.65rem', letterSpacing:4, color:'#9a8f80'}}></div>

        <Row className="justify-content-center">
          <Col md={8}>
            <div style={{textAlign:'center', marginBottom:40}}>
              <div style={{fontFamily:'Cormorant Garamond, serif', fontSize:'3rem', color:'var(--gold)', letterSpacing:12, marginBottom:8}}>S · L</div>
              <div style={{fontFamily:'Cormorant Garamond, serif', fontSize:'1.1rem', letterSpacing:6, color:'var(--brown)', marginBottom:4}}>SCENTS OF LIFE</div>
              <div style={{fontSize:'0.65rem', letterSpacing:4, color:'var(--gold)'}}>EAU DE PARFUM</div>
            </div>

            <p style={{fontSize:'1rem', lineHeight:1.9, color:'var(--gray-dark)', marginBottom:20, textAlign:'justify'}}>
              <strong>Scents of Life</strong> est né d'une passion pour la parfumerie et d'un constat simple : 
              avec des milliers de références disponibles sur le marché, trouver <em>le</em> parfum qui vous ressemble 
              vraiment est devenu une véritable épreuve.
            </p>
            <p style={{fontSize:'1rem', lineHeight:1.9, color:'var(--gray-dark)', marginBottom:20, textAlign:'justify'}}>
              Notre plateforme combine une base de données soigneusement constituée de parfums issus des plus grandes 
              maisons avec un moteur de recommandation personnalisé. Chaque parfum est documenté avec ses notes olfactives, sa famille,
              sa saison idéale, et ses prix comparés sur les principales enseignes.
            </p>
            <p style={{fontSize:'1rem', lineHeight:1.9, color:'var(--gray-dark)', marginBottom:40, textAlign:'justify'}}>
              Notre mission : vous aider à trouver votre signature olfactive au meilleur prix.
            </p>

            <hr className="gold-divider" />

            <div style={{marginTop:32, marginBottom:32}}>
              <h3 style={{fontFamily:'Cormorant Garamond, serif', fontSize:'1.4rem', letterSpacing:3, marginBottom:20, color:'var(--brown)'}}>
                Fonctionnalités
              </h3>
              <Row className="g-3">
                {[
                  { icon:'🔍', titre:'Recherche avancée', desc:'Filtrez par prix, genre, saison, famille, rareté et région.' },
                  { icon:'🎯', titre:'Quiz personnalisé', desc:'Répondez à 5 questions et trouvez votre parfum idéal.' },
                  { icon:'🔗', titre:'Parfums similaires', desc:'Découvrez des alternatives proches de vos favoris.' },
                  { icon:'💰', titre:'Meilleur prix', desc:'Comparez les prix sur Sephora, Nocibé, Amazon et plus.' },
                  { icon:'⭐', titre:'Top parfums', desc:'Classements par note, popularité, prix et exclusivité.' },
                  { icon:'🗺️', titre:'Exploration mondiale', desc:'Découvrez des parfums selon leur région d\'origine.' },
                ].map(f => (
                  <Col key={f.titre} xs={12} sm={6}>
                    <div style={{display:'flex', gap:12, alignItems:'flex-start', padding:'12px 0', borderBottom:'1px solid #e8e0d0'}}>
                      <span style={{fontSize:'1.4rem'}}>{f.icon}</span>
                      <div>
                        <div style={{fontWeight:600, fontSize:'0.85rem', marginBottom:2, color:'var(--brown)'}}>{f.titre}</div>
                        <div style={{fontSize:'0.78rem', color:'var(--gray)'}}>{f.desc}</div>
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>
            </div>

            <hr className="gold-divider" />

            <div style={{marginTop:32, background:'var(--cream-dark)', border:'1px solid #e0d8cc', borderRadius:3, padding:24}}>
              <h3 style={{fontFamily:'Cormorant Garamond, serif', fontSize:'1.2rem', letterSpacing:2, marginBottom:12, color:'var(--brown)'}}>
                Technologies utilisées
              </h3>
              <div style={{display:'flex', flexWrap:'wrap', gap:8}}>
                {['React', 'JavaScript ES6+', 'Bootstrap 5', 'React Router', 'CSS3', 'JSON', 'Git / GitHub'].map(t => (
                  <span key={t} className="sol-profile-badge">{t}</span>
                ))}
              </div>
              <p style={{fontSize:'0.78rem', color:'var(--gray)', marginTop:12, marginBottom:0}}>
                Projet réalisé dans le cadre du cours Web — ISEP · 2025–2026
              </p>
            </div>

            <div className="text-center mt-4">
              <button className="btn-gold me-3" onClick={() => navigate('/quiz')}>Faire le quiz</button>
              <button className="btn-outline-gold" onClick={() => navigate('/recherche')}>Explorer les parfums</button>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
