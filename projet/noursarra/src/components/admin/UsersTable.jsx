import React, { useState } from "react";

const emptyUser = { name: "", email: "", role: "client" };

export default function UsersTable({ users, stations, filterRole, onSave, onDelete }) {
  const [form, setForm] = useState(emptyUser);
  const [editingId, setEditingId] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");

  function startCreate() {
    setForm(emptyUser);
    setEditingId("");
    setFormOpen(true);
    setError("");
  }

  function startEdit(user) {
    setForm({ name: user.name, email: user.email, role: user.role });
    setEditingId(user.id);
    setFormOpen(true);
    setError("");
  }

  function submit(event) {
    event.preventDefault();
    const saveError = onSave({ ...form, email: form.email.trim().toLowerCase() }, editingId);
    if (saveError) {
      setError(saveError);
      return;
    }
    setFormOpen(false);
    setError("");
  }

  function removeUser(user) {
    if (!window.confirm(`Supprimer le compte « ${user.email} » ?`)) return;
    const deleteError = onDelete(user);
    setActionError(deleteError || "");
  }

  const visibleUsers = users.filter((user) => !filterRole || user.role === filterRole);

  return (
    <section className="admin-users">
      <div className="section-toolbar">
        <div>
          <h3>{filterRole === "manager" ? "Gestionnaires" : "Utilisateurs"}</h3>
          <p>Comptes de démonstration enregistrés dans ce navigateur.</p>
        </div>
        <button className="primary-button" onClick={startCreate}>Ajouter un compte</button>
      </div>
      {formOpen && <form className="management-form user-form" onSubmit={submit}>
        <div className="form-heading">
          <h3>{editingId ? "Modifier le compte" : "Créer un compte"}</h3>
          <button type="button" className="text-button" onClick={() => setFormOpen(false)}>Fermer</button>
        </div>
        <div className="form-grid">
          <label>Nom
            <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
          </label>
          <label>E-mail
            <input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
          </label>
          <label>Rôle
            <select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })}>
              <option value="client">Utilisateur</option>
              <option value="manager">Gestionnaire</option>
              <option value="admin">Administrateur</option>
            </select>
          </label>
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="form-actions">
          <button type="button" className="secondary-button" onClick={() => setFormOpen(false)}>Annuler</button>
          <button className="primary-button" type="submit">Enregistrer</button>
        </div>
      </form>}
      {actionError && <p className="form-error" role="alert">{actionError}</p>}
      <div className="panel table-scroll">
        <table className="data-table">
          <thead><tr><th>Nom</th><th>E-mail</th><th>Rôle</th><th>Bornes gérées</th><th>Actions</th></tr></thead>
          <tbody>
            {visibleUsers.map((user) => {
              const stationCount = stations.filter((station) => station.ownerEmail === user.email).length;
              return <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role === "manager" ? "Gestionnaire" : user.role === "admin" ? "Administrateur" : "Utilisateur"}</td>
                <td>{stationCount}</td>
                <td className="row-actions">
                  <button className="text-button" onClick={() => startEdit(user)}>Modifier</button>
                  <button className="text-button danger-text" onClick={() => removeUser(user)}>Supprimer</button>
                </td>
              </tr>;
            })}
            {visibleUsers.length === 0 && <tr><td colSpan="5">Aucun compte dans cette catégorie.</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  );
}
