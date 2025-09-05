import { useEffect, useState } from 'react';
import { VehiculesAPI } from '../services/api';

export default function VehiclesPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ immatriculation:'', marque:'', modele:'', annee:'', client_id:'' });
  const [editingId, setEditingId] = useState(null);

  const load = async () => {
    try {
      setLoading(true);
      const data = await VehiculesAPI.list();
      setItems(data);
      setError('');
    } catch (e) {
      setError(e.message || 'Erreur');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, annee: Number(form.annee) || 0, client_id: form.client_id ? Number(form.client_id) : null };
    try {
      if (editingId) {
        await VehiculesAPI.update(editingId, payload);
      } else {
        await VehiculesAPI.create(payload);
      }
      setForm({ immatriculation:'', marque:'', modele:'', annee:'', client_id:'' });
      setEditingId(null);
      load();
    } catch (e) {
      setError(e.message || 'Erreur');
    }
  };

  const onEdit = (it) => {
    setEditingId(it.id);
    setForm({
      immatriculation: it.immatriculation,
      marque: it.marque,
      modele: it.modele,
      annee: String(it.annee),
      client_id: it.client_id ? String(it.client_id) : ''
    });
  };

  const onDelete = async (id) => {
    if (!confirm('Supprimer ce véhicule ?')) return;
    try {
      await VehiculesAPI.remove(id);
      load();
    } catch (e) {
      setError(e.message || 'Erreur');
    }
  };

  return (
    <div className="vehicles">
      <h2>Gestion des véhicules</h2>
      {error && <div className="error">{error}</div>}
      {loading ? <p>Chargement...</p> : (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th><th>Immat.</th><th>Marque</th><th>Modèle</th><th>Année</th><th>Client ID</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map(it => (
              <tr key={it.id}>
                <td>{it.id}</td>
                <td>{it.immatriculation}</td>
                <td>{it.marque}</td>
                <td>{it.modele}</td>
                <td>{it.annee}</td>
                <td>{it.client_id || ''}</td>
                <td>
                  <button onClick={() => onEdit(it)}>Modifier</button>
                  <button onClick={() => onDelete(it.id)}>Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <form className="form" onSubmit={onSubmit}>
        <h3>{editingId ? 'Modifier' : 'Ajouter'} un véhicule</h3>
        <div className="row">
          <label>Immatriculation</label>
          <input value={form.immatriculation} onChange={e=>setForm({...form, immatriculation:e.target.value})} required />
        </div>
        <div className="row">
          <label>Marque</label>
          <input value={form.marque} onChange={e=>setForm({...form, marque:e.target.value})} required />
        </div>
        <div className="row">
          <label>Modèle</label>
          <input value={form.modele} onChange={e=>setForm({...form, modele:e.target.value})} required />
        </div>
        <div className="row">
          <label>Année</label>
          <input type="number" value={form.annee} onChange={e=>setForm({...form, annee:e.target.value})} required />
        </div>
        <div className="row">
          <label>Client ID (optionnel)</label>
          <input type="number" value={form.client_id} onChange={e=>setForm({...form, client_id:e.target.value})} />
        </div>
        <div className="actions">
          <button type="submit">{editingId ? 'Enregistrer' : 'Ajouter'}</button>
          {editingId && <button type="button" onClick={()=>{ setEditingId(null); setForm({ immatriculation:'', marque:'', modele:'', annee:'', client_id:'' }); }}>Annuler</button>}
        </div>
      </form>
    </div>
  );
}
