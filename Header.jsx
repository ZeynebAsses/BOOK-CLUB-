import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Header({ user, setUser }) {
  const navigate = useNavigate();

  const logout = () => {
    setUser({
      name: '',
      password: '',
      email: '',
      phone: '',
      address: '',
      logged: false
    });
    navigate('/'); // redirige vers l'accueil après déconnexion
  };

  return (
    <header className="header">
      <div className="brand">
        <h2>Book Club</h2>
      </div>

      <div className="header-right">
        <div className="user" onClick={() => navigate('/profile')}>
          <div className="avatar">{(user?.name || 'U').slice(0, 1)}</div>
          <span>{user?.name || 'Invité'}</span>
        </div>
        <button className="link" onClick={logout}>Déconnexion</button>
      </div>
    </header>
  );
}


