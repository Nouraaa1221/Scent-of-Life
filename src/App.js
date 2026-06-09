import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/main.css';

import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Recherche from './pages/Recherche';
import DetailParfum from './pages/DetailParfum';
import Quiz from './pages/Quiz';
import Top from './pages/Top';
import APropos from './pages/APropos';

export default function App() {
  return (
    <Router>
      <NavBar />
      <main style={{ minHeight: '80vh' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recherche" element={<Recherche />} />
          <Route path="/parfum/:id" element={<DetailParfum />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/top" element={<Top />} />
          <Route path="/a-propos" element={<APropos />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}
