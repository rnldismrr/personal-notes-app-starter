import React from 'react';
import { Link } from 'react-router-dom';

function Navigation() {
  return (
    <header>
      <h1>Aplikasi Catatan</h1>
      <nav className="navigation">
        <ul>
          <li><Link to="/">Aktif</Link></li>
          <li><Link to="/archives">Arsip</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Navigation;