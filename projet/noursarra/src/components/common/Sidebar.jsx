import React from "react";
import Brand from "./Brand";

export default function Sidebar({ items, page, onNavigate, onLogout }) {
  return (
    <aside className="sidebar">
      <Brand light />
      <div className="workspace-label">ESPACE DE TRAVAIL</div>
      <nav aria-label="Navigation principale">
        {items.map((item) => (
          <button
            key={item.id}
            className={page === item.id ? "active" : ""}
            onClick={() => onNavigate(item.id)}
            aria-current={page === item.id ? "page" : undefined}
          >
            <span>{item.icon}</span>{item.label}
          </button>
        ))}
      </nav>
      <button className="logout-btn" onClick={onLogout}>
        <span>↪</span> Déconnexion
      </button>
    </aside>
  );
}
