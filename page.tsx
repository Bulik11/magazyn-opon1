'use client';
import { useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleLogin = async () => {
    if(email === 'admin@magazynopon.pl' && password === 'admin123'){
      setMessage('Zalogowano pomyślnie!');
    } else {
      setMessage('Błędny email lub hasło');
    }
  };

  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', marginTop:'100px' }}>
      <h1>Logowanie do Magazynu Opon</h1>
      <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={{ margin:'10px', padding:'10px', width:'250px' }} />
      <input type="password" placeholder="Hasło" value={password} onChange={e => setPassword(e.target.value)} style={{ margin:'10px', padding:'10px', width:'250px' }} />
      <button onClick={handleLogin} style={{ padding:'10px 20px' }}>Zaloguj</button>
      {message && <p style={{ marginTop:'20px', color:'red' }}>{message}</p>}
    </div>
  );
}
