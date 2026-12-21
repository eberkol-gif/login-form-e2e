import { useState } from 'react';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,12}$/;

export default function Login({ onSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [accepted, setAccepted] = useState(false);
  const emailError = email && !emailPattern.test(email) ? 'Geçerli bir email adresi giriniz.' : '';
  const passwordError = password && !passwordPattern.test(password) ? 'Şifre 8-12 karakter, büyük ve küçük harf ile rakam içermelidir.' : '';
  const valid = emailPattern.test(email) && passwordPattern.test(password) && accepted;

  function submit(event) {
    event.preventDefault();
    if (valid) onSuccess();
  }

  return <main className="card">
    <h1>Giriş Yap</h1>
    <form onSubmit={submit} noValidate>
      <label htmlFor="email">Email</label>
      <input id="email" data-cy="email" type="email" value={email} onChange={event => setEmail(event.target.value)} aria-invalid={Boolean(emailError)} />
      {emailError && <p className="error" data-cy="error">{emailError}</p>}

      <label htmlFor="password">Şifre</label>
      <input id="password" data-cy="password" type="password" value={password} onChange={event => setPassword(event.target.value)} aria-invalid={Boolean(passwordError)} />
      {passwordError && <p className="error" data-cy="error">{passwordError}</p>}

      <label className="terms"><input data-cy="terms" type="checkbox" checked={accepted} onChange={event => setAccepted(event.target.checked)} /> Şartları kabul ediyorum</label>
      <button data-cy="submit" type="submit" disabled={!valid}>Giriş Yap</button>
    </form>
  </main>;
}
