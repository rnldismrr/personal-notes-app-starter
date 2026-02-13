import React from 'react';
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="not-found-page">
      <div className="main">
        <div className="cat">
          <div className="cat__body"></div>
          <div className="cat__paws">
            <div className="cat__paw cat__paw--left"></div>
            <div className="cat__paw cat__paw--right"></div>
          </div>
          <div className="cat__tail"></div>
          <div className="cat__head">
            <div className="cat__ear cat__ear--left"></div>
            <div className="cat__ear cat__ear--right"></div>
            <div className="cat__eye cat__eye--left"></div>
            <div className="cat__eye cat__eye--right"></div>
            <div className="cat__nose"></div>
            <div className="cat__mouth"></div>
            <div className="cat__whiskers-l"></div>
            <div className="cat__whiskers-r"></div>
          </div>
        </div>
      </div>
      <h2>404</h2>
      <p>Halaman yang Anda cari tidak ditemukan.</p>
      <Link to="/">Kembali ke Beranda</Link>
    </div>
  );
}

export default NotFoundPage;