import React, { useState } from 'react';

export default function ProfileModal({ user, setUser, onClose }) {
  const [formData, setFormData] = useState({ name: user?.name || '', password: user?.password || '' });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSave = () => {
    setUser({ ...formData, logged: true });
    onClose();
  };

  const handleDelete = () => {
    if (window.confirm('Voulez-vous vraiment supprimer votre compte ?')) {
      setUser(null);
      onClose();
    }
  };

  return (
    <div className="modal">
      <div className="profile-modal">
        <h3>Profil</h3>
        <label>Nom<input name="name" value={formData.name} onChange={handleChange} /></label>
        <label>Mot de passe<input type="password" name="password" value={formData.password} onChange={handleChange} /></label>
        <div className="form-actions">
          <button className="primary" onClick={handleSave}>Enregistrer</button>
          <button className="muted" onClick={onClose}>Fermer</button>
          <button className="danger" onClick={handleDelete}>Supprimer le compte</button>
        </div>
      </div>
    </div>
  );
}
