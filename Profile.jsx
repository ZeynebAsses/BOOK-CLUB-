import React, { useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import Header from '../components/Header';

export default function Profile() {
  // Valeur par défaut pour éviter null
  const [user, setUser] = useLocalStorage('user', {
    name: '',
    password: '',
    email: '',
    phone: '',
    address: '',
    logged: true
  });

  // Assurer que formData n'est jamais null
  const [formData, setFormData] = useState(user || {
    name: '',
    password: '',
    email: '',
    phone: '',
    address: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setUser({ ...formData, logged: true });
    alert('Profil mis à jour !');
  };

  const handleDelete = () => {
    if (window.confirm('Voulez-vous vraiment supprimer votre compte ?')) {
      const emptyUser = {
        name: '',
        password: '',
        email: '',
        phone: '',
        address: '',
        logged: false
      };
      setUser(emptyUser);
      setFormData(emptyUser);
      alert('Compte supprimé !');
    }
  };

  const handleCancel = () => {
    setFormData(user || {}); // fallback si user est null
  };

  // Header reçoit un objet sûr
  return (
    <div>
      <Header user={user || {}} setUser={setUser} />
      <main className="container">
        <h2>Mon Profil</h2>

        <label>Nom
          <input name="name" value={formData.name || ''} onChange={handleChange} />
        </label>

        <label>Mot de passe
          <input type="password" name="password" value={formData.password || ''} onChange={handleChange} />
        </label>

        <label>Email
          <input type="email" name="email" value={formData.email || ''} onChange={handleChange} />
        </label>

        <label>Téléphone
          <input type="tel" name="phone" value={formData.phone || ''} onChange={handleChange} />
        </label>

        <label>Adresse
          <input name="address" value={formData.address || ''} onChange={handleChange} />
        </label>

        <div className="form-actions">
          <button className="primary" onClick={handleSave}>Enregistrer</button>
          <button className="muted" onClick={handleCancel}>Annuler</button>
          <button className="danger" onClick={handleDelete}>Supprimer</button>
        </div>
      </main>
    </div>
  );
}

