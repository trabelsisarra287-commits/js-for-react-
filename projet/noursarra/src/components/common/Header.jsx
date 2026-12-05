import React from "react";

export default function Header({ title, page, user }) {
  const roleLabels = { admin: "ADMINISTRATEUR", manager: "GESTIONNAIRE", client: "UTILISATEUR" };
  const initials = (user.name || user.email)
    .split(/[\s@.-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  return (
    <header className="topbar">
      <div>
        <div className="breadcrumb">VOLTRAK / <b>{page.toUpperCase()}</b></div>
        <h1>{title}</h1>
      </div>
      <div className="user-chip">
        <div className="avatar">{initials}</div>
        <div>
          <strong>{user.name || user.email}</strong>
          <small>{roleLabels[user.role]}</small>
        </div>
      </div>
    </header>
  );
}
