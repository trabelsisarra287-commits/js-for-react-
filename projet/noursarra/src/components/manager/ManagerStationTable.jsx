import React from "react";

const panelStyle = {
  overflowX: "auto",
  padding: "18px",
  background: "#fff",
  border: "1px solid #e8edf0",
  borderRadius: "12px"
};
const tableStyle = {
  width: "100%",
  minWidth: "680px",
  borderCollapse: "collapse",
  textAlign: "left"
};
const headerCellStyle = {
  padding: "12px 10px",
  borderBottom: "1px solid #e8edf0",
  color: "#87949d",
  fontSize: "11px",
  fontWeight: 700
};
const cellStyle = {
  padding: "14px 10px",
  borderBottom: "1px solid #f0f2f3",
  color: "#526371",
  fontSize: "13px",
  verticalAlign: "middle"
};
const actionButtonStyle = {
  border: 0,
  padding: "6px 8px",
  background: "transparent",
  color: "#527b2e",
  font: "700 12px 'DM Sans', sans-serif",
  cursor: "pointer"
};

export default function ManagerStationTable({ stations, onEdit, onDelete, showOwner = false, readOnly = false }) {
  if (stations.length === 0) {
    return <div style={panelStyle}><p style={{ margin: 0, color: "#87949d" }}>Aucune borne enregistrée.</p></div>;
  }

  return (
    <div style={panelStyle}>
      <table style={tableStyle}>
        <thead><tr>
          <th style={headerCellStyle}>Station</th>
          <th style={headerCellStyle}>Localisation</th>
          {showOwner && <th style={headerCellStyle}>Gestionnaire</th>}
          <th style={headerCellStyle}>Disponibilité</th>
          <th style={headerCellStyle}>État</th>
          <th style={headerCellStyle}>Puissance</th>
          {!readOnly && <th style={headerCellStyle}>Actions</th>}
        </tr></thead>
        <tbody>
          {stations.map((station) => (
            <tr key={station.id}>
              <td style={cellStyle}>
                <strong style={{ display: "block", color: "#233443" }}>{station.name}</strong>
                <small style={{ display: "block", marginTop: "4px", color: "#9ba7ae" }}>{station.id}</small>
              </td>
              <td style={cellStyle}>{station.city}</td>
              {showOwner && <td style={cellStyle}>{station.ownerEmail}</td>}
              <td style={cellStyle}>{station.availability === "Empty" ? "Disponible" : "En utilisation"}</td>
              <td style={cellStyle}>{station.condition === "Functional" ? "Fonctionnelle" : "Hors service"}</td>
              <td style={cellStyle}>{station.power}</td>
              {!readOnly && <td style={{ ...cellStyle, whiteSpace: "nowrap" }}>
                <button style={actionButtonStyle} onClick={() => onEdit(station)}>Modifier</button>
                <button style={{ ...actionButtonStyle, color: "#c55d5d" }} onClick={() => onDelete(station)}>Supprimer</button>
              </td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
