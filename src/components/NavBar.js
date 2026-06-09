import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Navbar, Nav, Container } from 'react-bootstrap';

export default function NavBar() {
  const location = useLocation();
  return (
    <Navbar className="sol-navbar" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/">S · L</Navbar.Brand>
        <Navbar.Toggle aria-controls="sol-nav" />
        <Navbar.Collapse id="sol-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/" className={location.pathname === '/' ? 'active' : ''}>Accueil</Nav.Link>
            <Nav.Link as={Link} to="/recherche" className={location.pathname.startsWith('/recherche') ? 'active' : ''}>Recherche</Nav.Link>
            <Nav.Link as={Link} to="/quiz" className={location.pathname === '/quiz' ? 'active' : ''}>Quiz</Nav.Link>
            <Nav.Link as={Link} to="/top" className={location.pathname === '/top' ? 'active' : ''}>Top Parfums</Nav.Link>
            <Nav.Link as={Link} to="/a-propos" className={location.pathname === '/a-propos' ? 'active' : ''}>À Propos</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
