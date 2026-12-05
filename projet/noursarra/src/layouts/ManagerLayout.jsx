import React from "react";
import MainLayout from "./MainLayout";

const items = [
  { id: "stations", icon: "⌖", label: "Mes bornes" },
  { id: "profile", icon: "◎", label: "Mon profil" }
];

export default function ManagerLayout(props) {
  return <MainLayout {...props} items={items} />;
}
