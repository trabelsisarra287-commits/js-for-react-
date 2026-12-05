import React, { useState } from "react";
import AdminLayout from "./layouts/AdminLayout";
import ManagerLayout from "./layouts/ManagerLayout";
import MainLayout from "./layouts/MainLayout";
import AdminPage from "./pages/Admin/AdminPage";
import HomePage from "./pages/Home/HomePage";
import ManagerPage from "./pages/Manager/ManagerPage";
import StationsPage from "./pages/Stations/StationsPage";
import useStations from "./hooks/useStations";
import useUsers from "./hooks/useUsers";
import { createStationId } from "./utils/helpers";

const pageTitles = {
  stations: "Trouver une borne",
  overview: "Réseau Voltrak",
  users: "Gestion des utilisateurs",
  managers: "Gestion des gestionnaires",
  payments: "Énergie et paiements",
  profile: "Mon espace gestionnaire"
};

function nextUserId(users) {
  const largestId = users.reduce((largest, user) => {
    const number = Number(user.id.replace(/^USR-/, ""));
    return Number.isInteger(number) ? Math.max(largest, number) : largest;
  }, 0);
  return `USR-${String(largestId + 1).padStart(3, "0")}`;
}

export default function App() {
  const [stations, setStations, stationError] = useStations();
  const [users, setUsers, userError] = useUsers();
  const [session, setSession] = useState(null);
  const [page, setPage] = useState("stations");
  const storageError = stationError || userError;

  function login(role, email) {
    let existingUser = users.find((user) => user.email === email);
    if (!existingUser) {
      existingUser = { id: nextUserId(users), name: email, email, role };
      setUsers((current) => [...current, existingUser]);
    }
    const activeRole = existingUser.role;
    setSession({
      id: existingUser.id,
      name: existingUser.name || email,
      email,
      role: activeRole
    });
    setPage(activeRole === "admin" ? "overview" : "stations");
  }

  function saveStation(station, editingId) {
    const ownerEmail = session.role === "manager" ? session.email : station.ownerEmail;
    if (!ownerEmail || !users.some((user) => user.email === ownerEmail && user.role === "manager")) {
      return "Associez la borne à un compte gestionnaire existant.";
    }

    setStations((current) => {
      if (editingId) {
        return current.map((item) => item.id === editingId
          && (session.role === "admin" || item.ownerEmail === session.email)
          ? { ...station, id: editingId, ownerEmail }
          : item);
      }

      return [...current, { ...station, id: createStationId(current), ownerEmail }];
    });
    return "";
  }

  function deleteStation(station) {
    setStations((current) => current.filter((item) => (
      item.id !== station.id
      || (session.role !== "admin" && item.ownerEmail !== session.email)
    )));
  }

  function saveUser(draft, editingId) {
    const existing = users.find((user) => user.id === editingId);
    const savedDraft = { ...draft, name: draft.name.trim(), email: draft.email.trim().toLowerCase() };
    if (!savedDraft.name) return "Le nom du compte est obligatoire.";
    if (users.some((user) => user.email === savedDraft.email && user.id !== editingId)) {
      return "Cette adresse e-mail est déjà attribuée à un compte.";
    }

    const hasOwnedStations = stations.some((station) => station.ownerEmail === existing?.email);
    if (existing?.role === "manager" && savedDraft.role !== "manager" && hasOwnedStations) {
      return "Réattribuez d’abord les bornes de ce gestionnaire avant de modifier son rôle.";
    }
    if (existing?.role === "admin" && savedDraft.role !== "admin"
      && users.filter((user) => user.role === "admin").length <= 1) {
      return "Le dernier compte administrateur doit conserver son rôle.";
    }

    const savedUser = { ...savedDraft, id: editingId || nextUserId(users) };
    setUsers((current) => editingId
      ? current.map((user) => user.id === editingId ? savedUser : user)
      : [...current, savedUser]);

    if (existing?.role === "manager" && existing.email !== savedUser.email) {
      setStations((current) => current.map((station) => (
        station.ownerEmail === existing.email ? { ...station, ownerEmail: savedUser.email } : station
      )));
    }

    if (editingId && session?.id === editingId) setSession({ ...session, ...savedUser });
    return "";
  }

  function deleteUser(user) {
    if (user.role === "manager" && stations.some((station) => station.ownerEmail === user.email)) {
      return "Ce gestionnaire possède encore des bornes. Réattribuez-les ou supprimez-les avant son compte.";
    }
    if (user.role === "admin" && users.filter((item) => item.role === "admin").length <= 1) {
      return "Le dernier compte administrateur ne peut pas être supprimé.";
    }

    setUsers((current) => current.filter((item) => item.id !== user.id));
    if (session?.id === user.id) setSession(null);
    return "";
  }

  function saveProfile(profile) {
    const name = profile.name.trim();
    const email = profile.email.trim().toLowerCase();
    if (!name) return "Le nom du profil est obligatoire.";
    if (users.some((user) => user.email === email && user.id !== session.id)) {
      return "Cette adresse e-mail est déjà attribuée à un compte.";
    }

    const updatedUser = { ...session, name, email };
    setUsers((current) => current.map((user) => user.id === session.id
      ? { ...user, name: updatedUser.name, email }
      : user));
    setStations((current) => current.map((station) => (
      station.ownerEmail === session.email ? { ...station, ownerEmail: email } : station
    )));
    setSession(updatedUser);
    return "";
  }

  function logout() {
    setSession(null);
    setPage("stations");
  }

  if (!session) return <HomePage onLogin={login} />;

  const title = session.role === "manager"
    ? page === "profile" ? "Mon espace gestionnaire" : "Gestion de mes bornes"
    : session.role === "admin" && page === "stations"
      ? "Gestion des bornes"
      : pageTitles[page] || "Voltrak";
  const sharedProps = {
    user: session,
    page,
    title,
    onNavigate: setPage,
    onLogout: logout,
    storageError
  };

  if (session.role === "admin") {
    return (
      <AdminLayout {...sharedProps}>
        <AdminPage
          page={page}
          users={users}
          stations={stations}
          onSaveUser={saveUser}
          onDeleteUser={deleteUser}
          onSaveStation={saveStation}
          onDeleteStation={deleteStation}
        />
      </AdminLayout>
    );
  }

  if (session.role === "manager") {
    return (
      <ManagerLayout {...sharedProps}>
        <ManagerPage
          page={page}
          user={session}
          stations={stations}
          onSaveStation={saveStation}
          onDeleteStation={deleteStation}
          onSaveProfile={saveProfile}
        />
      </ManagerLayout>
    );
  }

  return (
    <MainLayout
      {...sharedProps}
      items={[{ id: "stations", icon: "⌖", label: "Carte des bornes" }]}
    >
      <StationsPage stations={stations} />
    </MainLayout>
  );
}
