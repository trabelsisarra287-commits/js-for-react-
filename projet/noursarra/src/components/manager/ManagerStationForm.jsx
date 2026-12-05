import React, { useEffect, useState } from "react";
import { getStationFormError } from "../../utils/helpers";

const emptyStation = {
  name: "",
  gas: "",
  city: "",
  lat: "",
  lng: "",
  availability: "Empty",
  condition: "Functional",
  power: "22 kW",
  ownerEmail: ""
};

const formStyle = {
  marginBottom: "18px",
  padding: "22px",
  background: "#fff",
  border: "1px solid #e8edf0",
  borderRadius: "12px",
  boxShadow: "0 5px 20px rgba(16, 29, 43, 0.04)"
};
const fieldStyle = {
  display: "grid",
  gap: "7px",
  color: "#526371",
  fontSize: "13px",
  fontWeight: 700
};
const inputStyle = {
  width: "100%",
  minHeight: "42px",
  padding: "9px 11px",
  border: "1px solid #dfe6e9",
  borderRadius: "7px",
  background: "#fff",
  color: "#182737",
  font: "14px 'DM Sans', sans-serif"
};
const textButtonStyle = {
  border: 0,
  padding: "7px 9px",
  background: "transparent",
  color: "#527b2e",
  font: "700 12px 'DM Sans', sans-serif",
  cursor: "pointer"
};
const secondaryButtonStyle = {
  border: "1px solid #dfe6e9",
  borderRadius: "7px",
  padding: "10px 14px",
  background: "#fff",
  color: "#526371",
  font: "700 13px 'DM Sans', sans-serif",
  cursor: "pointer"
};
const primaryButtonStyle = {
  ...secondaryButtonStyle,
  borderColor: "#101d2b",
  background: "#101d2b",
  color: "#fff"
};

export default function ManagerStationForm({
  station,
  ownerEmail,
  managers = [],
  allowOwnerChange = false,
  onSave,
  onCancel
}) {
  const [form, setForm] = useState(emptyStation);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(station ? { ...station } : { ...emptyStation, ownerEmail });
    setError("");
  }, [station, ownerEmail]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function submit(event) {
    event.preventDefault();
    const validationError = getStationFormError(form);
    if (validationError) {
      setError(validationError);
      return;
    }

    const saveError = onSave({
      ...form,
      lat: Number(form.lat),
      lng: Number(form.lng),
      ownerEmail: allowOwnerChange ? form.ownerEmail : ownerEmail
    });
    if (saveError) setError(saveError);
  }

  return (
    <form style={formStyle} onSubmit={submit}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
        <h3 style={{ margin: 0, color: "#182737", font: "700 18px 'Manrope', sans-serif" }}>
          {station ? "Modifier la borne" : "Ajouter une borne"}
        </h3>
        <button type="button" style={textButtonStyle} onClick={onCancel}>Fermer</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "16px", margin: "20px 0" }}>
        <label style={fieldStyle}>Nom de la station
          <input style={inputStyle} name="name" value={form.name} onChange={updateField} required />
        </label>
        <label style={fieldStyle}>Opérateur
          <input style={inputStyle} name="gas" value={form.gas} onChange={updateField} required />
        </label>
        <label style={fieldStyle}>Ville et adresse
          <input style={inputStyle} name="city" value={form.city} onChange={updateField} required />
        </label>
        <label style={fieldStyle}>Puissance
          <input style={inputStyle} name="power" value={form.power} onChange={updateField} required />
        </label>
        <label style={fieldStyle}>Latitude
          <input style={inputStyle} name="lat" type="number" min="-90" max="90" step="any" value={form.lat} onChange={updateField} required />
        </label>
        <label style={fieldStyle}>Longitude
          <input style={inputStyle} name="lng" type="number" min="-180" max="180" step="any" value={form.lng} onChange={updateField} required />
        </label>
        <label style={fieldStyle}>Disponibilité
          <select style={inputStyle} name="availability" value={form.availability} onChange={updateField}>
            <option value="Empty">Disponible</option>
            <option value="In use">En utilisation</option>
          </select>
        </label>
        <label style={fieldStyle}>État technique
          <select style={inputStyle} name="condition" value={form.condition} onChange={updateField}>
            <option value="Functional">Fonctionnelle</option>
            <option value="Out of service">Hors service</option>
          </select>
        </label>
        {allowOwnerChange && <label style={fieldStyle}>Gestionnaire
          <select style={inputStyle} name="ownerEmail" value={form.ownerEmail} onChange={updateField} required>
            <option value="">Choisir un gestionnaire</option>
            {managers.map((manager) => (
              <option key={manager.id} value={manager.email}>{manager.name} — {manager.email}</option>
            ))}
          </select>
        </label>}
      </div>
      {error && <p style={{ margin: "8px 0", color: "#b44848", fontSize: "13px" }} role="alert">{error}</p>}
      <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "16px" }}>
        <button type="button" style={secondaryButtonStyle} onClick={onCancel}>Annuler</button>
        <button type="submit" style={primaryButtonStyle}>Enregistrer</button>
      </div>
    </form>
  );
}
