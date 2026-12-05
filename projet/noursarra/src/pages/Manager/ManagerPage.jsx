import React, { useState } from "react";
import ManagerStationForm from "../../components/manager/ManagerStationForm";
import ManagerStationTable from "../../components/manager/ManagerStationTable";

const headingStyle = {
  display: "flex",
  alignItems: "flex-end",
  justifyContent: "space-between",
  gap: "16px",
  marginBottom: "22px"
};
const primaryButtonStyle = {
  border: 0,
  borderRadius: "7px",
  padding: "11px 15px",
  background: "#101d2b",
  color: "#fff",
  font: "700 13px 'DM Sans', sans-serif",
  cursor: "pointer"
};

export default function ManagerPage({ page, user, stations, onSaveStation, onDeleteStation, onSaveProfile }) {
  const [editingStation, setEditingStation] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [profile, setProfile] = useState({ name: user.name, email: user.email });
  const [profileMessage, setProfileMessage] = useState("");
  const ownedStations = stations.filter((station) => station.ownerEmail === user.email);
  const isProfilePage = page === "profile";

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

  function saveProfile(event) {
    event.preventDefault();
    const result = onSaveProfile(profile);
    setProfileMessage(result || "Profil enregistré.");
  }

  return (
    <>
      <div style={headingStyle}>
        <div>
          <h2 style={{ margin: "0 0 5px", font: "700 20px 'Manrope', sans-serif", color: "#182737" }}>
            {isProfilePage ? "Mon profil" : "Mes bornes"}
          </h2>
          <p style={{ margin: 0, color: "#91a0a9", fontSize: "13px" }}>
            {isProfilePage ? "Gérez vos informations de démonstration." : "Ajoutez et gérez les bornes qui vous sont attribuées."}
          </p>
        </div>
        {!isProfilePage && <button
          style={primaryButtonStyle}
          onClick={() => { setEditingStation(null); setFormOpen(true); }}
        >Ajouter une borne</button>}
      </div>
      {!isProfilePage && <>
        {formOpen && <ManagerStationForm
          station={editingStation}
          ownerEmail={user.email}
          onSave={saveStation}
          onCancel={() => { setFormOpen(false); setEditingStation(null); }}
        />}
        <ManagerStationTable
          stations={ownedStations}
          onEdit={(station) => { setEditingStation(station); setFormOpen(true); }}
          onDelete={removeStation}
        />
      </>}
      {isProfilePage && <form
        onSubmit={saveProfile}
        style={{ display: "grid", gap: "16px", maxWidth: "560px", padding: "22px", background: "#fff", border: "1px solid #e8edf0", borderRadius: "12px" }}
      >
        <h3 style={{ margin: 0 }}>Informations du compte</h3>
        <label>Nom
          <input style={profileInputStyle} value={profile.name} onChange={(event) => setProfile({ ...profile, name: event.target.value })} required />
        </label>
        <label>Adresse e-mail
          <input style={profileInputStyle} type="email" value={profile.email} onChange={(event) => setProfile({ ...profile, email: event.target.value })} required />
        </label>
        {profileMessage && <p role={profileMessage === "Profil enregistré." ? "status" : "alert"}>{profileMessage}</p>}
        <button style={{ ...primaryButtonStyle, justifySelf: "start" }} type="submit">Enregistrer le profil</button>
      </form>}
    </>
  );
}

const profileInputStyle = {
  display: "block",
  width: "100%",
  minHeight: "42px",
  marginTop: "7px",
  padding: "9px 11px",
  border: "1px solid #dfe6e9",
  borderRadius: "7px",
  font: "14px 'DM Sans', sans-serif"
};
