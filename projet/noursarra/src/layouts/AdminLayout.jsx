import React from "react";
import MainLayout from "./MainLayout";

const items = [
  { id: "overview", icon: "▦", label: "Vue d’ensemble" },
  { id: "stations", icon: "⌖", label: "Bornes" },
  { id: "users", icon: "◎", label: "Utilisateurs" },
  { id: "managers", icon: "ϟ", label: "Gestionnaires" },
  { id: "payments", icon: "↗", label: "Énergie & paiements" }
];

export default function AdminLayout(props) {
  return <MainLayout {...props} items={items} />;
}
