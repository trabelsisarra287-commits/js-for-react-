import React, { useState } from "react";
import Brand from "../../components/common/Brand";

const demoEmails = {
  client: "client@voltrak.tn",
  manager: "owner1@voltrak.tn",
  admin: "admin@voltrak.tn"
};

export default function HomePage({ onLogin }) {
  const [role, setRole] = useState("client");
  const [email, setEmail] = useState("client@voltrak.tn");

  function submit(event) {
    event.preventDefault();
    onLogin(role, email.trim().toLowerCase());
  }

  return (
    <main className="login-screen">
      <section className="login-visual">
        <Brand light />
        <div className="visual-copy">
          <span className="eyebrow"><i className="pulse" /> LA MOBILITÉ DE DEMAIN</span>
          <h1>Chargez.<br /><em>Partez plus loin.</em></h1>
          <p>Localisez les bornes, consultez leur disponibilité et gérez votre réseau de recharge en Tunisie.</p>
        </div>
        <div className="visual-bottom">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
          <div className="bolt">ϟ</div><span>LE FUTUR EST ÉLECTRIQUE</span>
        </div>
        <div className="visual-foot"><span>RÉSEAU VOLTRAK</span><span>TUNISIE · 2026</span></div>
      </section>
      <section className="login-panel">
        <div className="login-form-wrap">
          <span className="eyebrow muted">BIENVENUE CHEZ VOLTRAK</span>
          <h2>Accédez à votre<br />espace.</h2>
          <p className="subtext">Choisissez un profil de démonstration pour continuer.</p>
          <form onSubmit={submit}>
            <label htmlFor="login-email">Adresse e-mail</label>
            <input id="login-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
            <label htmlFor="login-role">Espace</label>
            <select id="login-role" value={role} onChange={(event) => {
              const nextRole = event.target.value;
              setRole(nextRole);
              setEmail(demoEmails[nextRole]);
            }}>
              <option value="client">Utilisateur / conducteur</option>
              <option value="manager">Gestionnaire de station</option>
              <option value="admin">Administrateur</option>
            </select>
            <button className="login-submit" type="submit">Continuer <span>→</span></button>
            <p className="login-note">Démo locale : aucun mot de passe n’est vérifié. Les comptes sont stockés dans ce navigateur.</p>
          </form>
        </div>
      </section>
    </main>
  );
}
