import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import { LanguageContext } from '../context/LanguageContext';

function Navigation({ user, onLogout }) {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { language, toggleLanguage, t } = useContext(LanguageContext);

  return (
    <header className="header">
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
          {user && (
            <li>
              <Link to="/archives">{t.archived}</Link>
            </li>
          )}
          <li>
            <button className="nav-btn" onClick={toggleLanguage} title="Toggle Language">
              {language === 'id' ? '🇮🇩' : '🇺🇸'}
            </button>
          </li>
          <li>
            <button className="nav-btn" onClick={toggleTheme} title="Toggle Theme">
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
          </li>
          {user && (
            <>
              <li className="nav-user">
                <span>👤 {user.name}</span>
              </li>
              <li>
                <button className="nav-btn nav-btn--logout" onClick={onLogout} title={t.logout}>
                  ⏻
                </button>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}

export default Navigation;