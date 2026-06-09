import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import ParfumCard from '../components/ParfumCard';
import parfums from '../data/parfums.json';

const QUESTIONS = [
  {
    id: 'genre',
    question: 'Le parfum est pour qui ?',
    options: [
      { icon: '👨', label: 'Homme', value: 'homme' },
      { icon: '👩', label: 'Femme', value: 'femme' },
      { icon: '🧑', label: 'Mixte', value: 'mixte' },
      { icon: '🎁', label: 'C\'est un cadeau', value: 'mixte' },
    ]
  },
  {
    id: 'saison',
    question: 'Quelle saison préférez-vous ?',
    options: [
      { icon: '🌸', label: 'Printemps', value: 'printemps' },
      { icon: '☀️', label: 'Été', value: 'été' },
      { icon: '🍂', label: 'Automne', value: 'automne' },
      { icon: '❄️', label: 'Hiver', value: 'hiver' },
    ]
  },
  {
    id: 'famille',
    question: 'Quelle famille de senteurs vous attire ?',
    options: [
      { icon: '🌹', label: 'Florale', value: 'florale' },
      { icon: '🌲', label: 'Boisée', value: 'boisée' },
      { icon: '🕌', label: 'Orientale', value: 'orientale' },
      { icon: '🌊', label: 'Fraîche', value: 'fraîche' },
    ]
  },
  {
    id: 'rarete',
    question: 'Quel type de parfum recherchez-vous ?',
    options: [
      { icon: '🛍️', label: 'Courant & accessible', value: 'courant' },
      { icon: '💎', label: 'Niche & exclusif', value: 'niche' },
      { icon: '👑', label: 'Collector & rare', value: 'collector' },
      { icon: '🤷', label: 'Peu importe', value: 'all' },
    ]
  },
  {
    id: 'budget',
    question: 'Quel est votre budget ?',
    options: [
      { icon: '💚', label: 'Moins de 100 €', value: '100' },
      { icon: '💛', label: '100 – 200 €', value: '200' },
      { icon: '🧡', label: '200 – 300 €', value: '300' },
      { icon: '❤️', label: 'Plus de 300 €', value: '400' },
    ]
  },
];

function scoreParfum(parfum, reponses) {
  let score = 0;
  const prixMin = Math.min(...parfum.acheter.map(a => a.prix));
  if (reponses.genre && (parfum.genre === reponses.genre || parfum.genre === 'mixte')) score += 25;
  if (reponses.saison && (parfum.saison.includes(reponses.saison) || parfum.saison.includes('toutes'))) score += 20;
  if (reponses.famille && parfum.famille === reponses.famille) score += 25;
  if (reponses.rarete && (reponses.rarete === 'all' || parfum.rarete === reponses.rarete)) score += 15;
  if (reponses.budget) {
    const max = parseInt(reponses.budget);
    if (prixMin <= max) score += 15;
    else score -= 10;
  }
  return Math.max(0, Math.min(100, score));
}

export default function Quiz() {
  const navigate = useNavigate();
  const [etape, setEtape] = useState(0);
  const [reponses, setReponses] = useState({});
  const [selected, setSelected] = useState(null);
  const [resultats, setResultats] = useState(null);

  const question = QUESTIONS[etape];
  const progress = ((etape) / QUESTIONS.length) * 100;

  const choisir = (value) => setSelected(value);

  const suivant = () => {
    const nouvelles = { ...reponses, [question.id]: selected };
    setReponses(nouvelles);
    if (etape < QUESTIONS.length - 1) {
      setEtape(etape + 1);
      setSelected(null);
    } else {
      // Calculer résultats
      const scores = parfums.map(p => ({ parfum: p, score: scoreParfum(p, nouvelles) }))
        .sort((a,b) => b.score - a.score);
      setResultats(scores);
    }
  };

  const precedent = () => { setEtape(etape - 1); setSelected(null); };
  const restart = () => { setEtape(0); setReponses({}); setSelected(null); setResultats(null); };

  if (resultats) {
    const top = resultats[0];
    const autres = resultats.slice(1, 4);
    return (
      <div className="sol-page">
        <Container>
          <div className="text-center mb-4">
            <div className="sol-section-sub">Votre profil olfactif</div>
            <h2 className="sol-section-title">Vos Recommandations Personnalisées</h2>
            <div style={{marginTop:16, display:'flex', flexWrap:'wrap', justifyContent:'center', gap:6}}>
              {Object.entries(reponses).map(([k, v]) => (
                <span key={k} className="sol-profile-badge">{v === 'all' ? 'Toute rareté' : v}</span>
              ))}
            </div>
          </div>

          {/* Meilleure correspondance */}
          <div style={{marginBottom:40}}>
            <div style={{fontSize:'0.65rem', letterSpacing:3, color:'var(--gold)', textTransform:'uppercase', textAlign:'center', marginBottom:16}}>
              ✦ Meilleure correspondance ✦
            </div>
            <Row className="justify-content-center">
              <Col md={6}>
                <div style={{border:'2px solid var(--gold)', borderRadius:4, overflow:'hidden', background:'white'}}>
                  <div style={{
                    background:'var(--brown)', padding:'10px 20px',
                    display:'flex', justifyContent:'space-between', alignItems:'center'
                  }}>
                    <span style={{fontFamily:'Cormorant Garamond,serif', fontSize:'1.1rem', color:'var(--gold-light)', letterSpacing:2}}>
                      {top.parfum.nom}
                    </span>
                    <span className="sol-match-score">{top.score}%</span>
                  </div>
                  <ParfumCard parfum={top.parfum} />
                </div>
              </Col>
            </Row>
          </div>

          {/* Autres suggestions */}
          <div style={{marginBottom:32}}>
            <div style={{fontSize:'0.65rem', letterSpacing:3, color:'var(--gray)', textTransform:'uppercase', textAlign:'center', marginBottom:16}}>
              Autres suggestions
            </div>
            <Row className="g-3 justify-content-center">
              {autres.map(({ parfum, score }) => (
                <Col key={parfum.id} xs={12} sm={6} md={4}>
                  <div style={{position:'relative'}}>
                    <div style={{
                      position:'absolute', top:8, right:8, zIndex:2,
                      background:'var(--brown)', padding:'3px 8px',
                      fontSize:'0.6rem', letterSpacing:1, color:'var(--gold-light)',
                      borderRadius:2
                    }}>{score}% match</div>
                    <ParfumCard parfum={parfum} />
                  </div>
                </Col>
              ))}
            </Row>
          </div>

          <div className="text-center" style={{display:'flex', gap:12, justifyContent:'center'}}>
            <button className="btn-outline-gold" onClick={restart}>Refaire le quiz</button>
            <button className="btn-gold" onClick={() => navigate('/recherche')}>Explorer tous les parfums</button>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="sol-page">
      <Container>
        <div className="sol-quiz-wrap">
          {/* Progress */}
          <div style={{marginBottom:8, display:'flex', justifyContent:'space-between', fontSize:'0.7rem', color:'var(--gray)'}}>
            <span>Étape {etape + 1} / {QUESTIONS.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="sol-quiz-progress">
            <div className="sol-quiz-progress-fill" style={{width: `${progress}%`}} />
          </div>

          {/* Question */}
          <div className="sol-quiz-question">{question.question}</div>

          {/* Options */}
          <div className="sol-quiz-options">
            {question.options.map(opt => (
              <div key={opt.value}
                className={`sol-quiz-option ${selected === opt.value ? 'selected' : ''}`}
                onClick={() => choisir(opt.value)}>
                <span className="sol-quiz-option-icon">{opt.icon}</span>
                <span className="sol-quiz-option-label">{opt.label}</span>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div style={{display:'flex', gap:12, marginTop:28}}>
            {etape > 0 && (
              <button className="btn-outline-gold" style={{flex:1}} onClick={precedent}>← Précédent</button>
            )}
            <button className="btn-gold" style={{flex:2}} onClick={suivant} disabled={!selected}>
              {etape < QUESTIONS.length - 1 ? 'Suivant →' : 'Voir mes résultats ✨'}
            </button>
          </div>
        </div>
      </Container>
    </div>
  );
}
