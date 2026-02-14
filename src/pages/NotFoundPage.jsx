import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '../context/LanguageContext';

function NotFoundPage() {
  const { t } = useContext(LanguageContext);

  return (
    <div className="not-found-page">
      <h2>404</h2>
      <p>{t.notFound}</p>
      <Link to="/">{t.backHome}</Link>
    </div>
  );
}

export default NotFoundPage;