import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../utils/network-data';
import useInput from '../hooks/useInput';
import { LanguageContext } from '../context/LanguageContext';

function RegisterPage() {
  const { t } = useContext(LanguageContext);
  const navigate = useNavigate();
  const [name, onNameChange] = useInput('');
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');
  const [confirmPassword, onConfirmPasswordChange] = useInput('');

  async function onSubmitHandler(event) {
    event.preventDefault();
    if (password !== confirmPassword) {
      alert('Password tidak sama!');
      return;
    }
    const { error } = await register({ name, email, password });
    if (!error) {
      navigate('/');
    }
  }

  return (
    <div className="auth-page">
      <h2 className="auth-page__title">{t.registerTitle}</h2>
      <form className="auth-form" onSubmit={onSubmitHandler}>
        <div className="auth-form__group">
          <label htmlFor="name">{t.name}</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={onNameChange}
            required
          />
        </div>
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
        <div className="auth-form__group">
          <label htmlFor="confirmPassword">{t.confirmPassword}</label>
          <input
            type="password"
            id="confirmPassword"
            value={confirmPassword}
            onChange={onConfirmPasswordChange}
            required
          />
        </div>
        <button type="submit" className="auth-form__btn">
          {t.register}
        </button>
      </form>
      <p className="auth-page__switch">
        {t.hasAccount}{' '}
        <Link to="/">{t.loginHere}</Link>
      </p>
    </div>
  );
}

export default RegisterPage;