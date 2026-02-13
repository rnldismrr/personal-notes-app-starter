import React from 'react';
import { Link } from 'react-router-dom';

function Navigation() {
  return (
    <header>
      <Link to="/" className="brand">
        <div className="brand__notebook">
          <div className="brand__notebook-dots">
            <p>..................</p>
          </div>
        </div>
        <span>Aplikasi Catatan</span>
      </Link>
      <nav className="navigation">
        <ul>
          <li>
            <Link to="/">Aktif</Link>
          </li>
          <li>
            <Link to="/archives">Arsip</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navigation;