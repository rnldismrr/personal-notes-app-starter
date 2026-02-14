import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { login, putAccessToken } from '../utils/network-data';
import useInput from '../hooks/useInput';
import { LanguageContext } from '../context/LanguageContext';

function LoginPage({ onLoginSuccess }) {
  const { t } = useContext(LanguageContext);
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');

  async function onSubmitHandler(event) {
    event.preventDefault();
    const { error, data } = await login({ email, password });
    if (!error) {
      putAccessToken(data.accessToken);
      onLoginSuccess();
    }
  }

  return (
    <div className="auth-page">
      <h2 className="auth-page__title">{t.loginTitle}</h2>
      <form className="auth-form" onSubmit={onSubmitHandler}>
        <div className="auth-form__group">
          <label htmlFor="email">{t.email}</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={onEmailChange}
            required
          />
        </div>
        <div className="auth-form__group">
          <label htmlFor="password">{t.password}</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={onPasswordChange}
            required
          />
        </div>
        <button type="submit" className="auth-form__btn">
          {t.login}
        </button>
      </form>
      <p className="auth-page__switch">
        {t.noAccount}{' '}
        <Link to="/register">{t.registerHere}</Link>
      </p>
    </div>
  );
}

export default LoginPage;