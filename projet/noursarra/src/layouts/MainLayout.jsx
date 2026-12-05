import React from "react";
import Footer from "../components/common/Footer";
import Header from "../components/common/Header";
import Sidebar from "../components/common/Sidebar";

export default function MainLayout({
  children,
  title,
  page,
  user,
  items,
  onNavigate,
  onLogout,
  storageError
}) {
  return (
    <div className="app-shell">
      <Sidebar items={items} page={page} onNavigate={onNavigate} onLogout={onLogout} />
      <main className="main-area">
        <Header title={title} page={page} user={user} />
        <section className="page-content">
          {storageError && <p className="storage-warning" role="alert">{storageError}</p>}
          {children}
        </section>
        <Footer />
      </main>
    </div>
  );
}
