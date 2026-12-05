import React from "react";
import StatisticsPanel from "./StatisticsPanel";
import ManagerStationTable from "../manager/ManagerStationTable";

export default function AdminDashboard({ stations, users }) {
  const managers = users.filter((user) => user.role === "manager").length;

  return (
    <>
      <div className="page-heading">
        <div><h2>Vue d’ensemble</h2><p>Suivi des bornes et des comptes Voltrak.</p></div>
        <span className="live-badge">● MODE DÉMONSTRATION</span>
      </div>
      <StatisticsPanel stations={stations} users={users} />
      <div className="page-heading dashboard-subheading">
        <div><h2>Activité du réseau</h2><p>{managers} gestionnaires · {stations.length} bornes</p></div>
      </div>
      <ManagerStationTable stations={stations.slice(0, 6)} showOwner readOnly />
    </>
  );
}
