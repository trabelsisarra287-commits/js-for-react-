import React, { useState } from "react";
import AdminDashboard from "../../components/admin/AdminDashboard";
import UsersTable from "../../components/admin/UsersTable";
import ManagerStationForm from "../../components/manager/ManagerStationForm";
import ManagerStationTable from "../../components/manager/ManagerStationTable";
import Stat from "../../components/common/Stat";

export default function AdminPage({
  page,
  users,
  stations,
  onSaveUser,
  onDeleteUser,
  onSaveStation,
  onDeleteStation
}) {
  const [editingStation, setEditingStation] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const managers = users.filter((user) => user.role === "manager");

  function saveStation(station) {
    const result = onSaveStation(station, editingStation?.id);
    if (!result) {
      setEditingStation(null);
      setFormOpen(false);
    }
    return result;
  }

  function removeStation(station) {
    if (window.confirm(`Supprimer la borne « ${station.name} » ?`)) onDeleteStation(station);
  }

  if (page === "stations") {
    return <>
      <div className="page-heading">
        <div><h2>Gestion des bornes</h2><p>Créer, modifier et supprimer les stations du réseau.</p></div>
        <button className="primary-button" onClick={() => { setEditingStation(null); setFormOpen(true); }}>Ajouter une borne</button>
      </div>
      {formOpen && <ManagerStationForm
        station={editingStation}
        managers={managers}
        allowOwnerChange
        onSave={saveStation}
        onCancel={() => { setFormOpen(false); setEditingStation(null); }}
      />}
      <ManagerStationTable
        stations={stations}
        showOwner
        onEdit={(station) => { setEditingStation(station); setFormOpen(true); }}
        onDelete={removeStation}
      />
    </>;
  }

  if (page === "users" || page === "managers") {
    return <UsersTable
      users={users}
      stations={stations}
      filterRole={page === "managers" ? "manager" : ""}
      onSave={onSaveUser}
      onDelete={onDeleteUser}
    />;
  }

  if (page === "payments") {
    return <>
      <div className="page-heading">
        <div><h2>Paiements et énergie</h2><p>Indicateurs illustratifs, non issus de transactions réelles.</p></div>
      </div>
      <div className="stat-grid">
        <Stat label="Revenus (démo)" value="8 540 DT" icon="◈" foot="Transactions fictives" />
        <Stat label="Paiements réussis" value="286" icon="✓" foot="Données de démonstration" />
        <Stat label="Énergie délivrée" value="12 840 kWh" icon="ϟ" foot="Réseau de démonstration" />
        <Stat label="Session moyenne" value="44,9 kWh" icon="◷" foot="Estimation illustrative" />
      </div>
    </>;
  }

  return <AdminDashboard stations={stations} users={users} />;
}
