import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";

const initialStations = [
  {id:"VT-001",ownerEmail:"owner1@voltrak.tn",name:"TotalEnergies Lac 1",gas:"TotalEnergies",city:"Les Berges du Lac, Tunis",lat:36.8358,lng:10.2462,availability:"Empty",condition:"Functional",power:"22 kW"},
  {id:"VT-002",ownerEmail:"owner2@voltrak.tn",name:"Shell Menzah",gas:"Shell",city:"El Menzah 5, Tunis",lat:36.8437,lng:10.1688,availability:"In use",condition:"Functional",power:"50 kW"},
  {id:"VT-003",ownerEmail:"owner3@voltrak.tn",name:"Agil Sousse Nord",gas:"AGIL",city:"Sousse, Sousse",lat:35.8412,lng:10.6084,availability:"Empty",condition:"Functional",power:"22 kW"},
  {id:"VT-004",ownerEmail:"owner4@voltrak.tn",name:"TotalEnergies Sfax",gas:"TotalEnergies",city:"Route de Tunis, Sfax",lat:34.7552,lng:10.7600,availability:"Empty",condition:"Out of service",power:"22 kW"},
  {id:"VT-005",ownerEmail:"owner5@voltrak.tn",name:"Shell Hammamet",gas:"Shell",city:"Hammamet, Nabeul",lat:36.4000,lng:10.6167,availability:"In use",condition:"Functional",power:"50 kW"},
  {id:"VT-006",ownerEmail:"owner6@voltrak.tn",name:"AGIL Monastir",gas:"AGIL",city:"Monastir, Monastir",lat:35.7643,lng:10.8113,availability:"Empty",condition:"Functional",power:"22 kW"},
  {id:"VT-007",ownerEmail:"owner7@voltrak.tn",name:"TotalEnergies Bizerte",gas:"TotalEnergies",city:"Bizerte, Bizerte",lat:37.2744,lng:9.8739,availability:"Empty",condition:"Functional",power:"22 kW"},
  {id:"VT-008",ownerEmail:"owner8@voltrak.tn",name:"Shell Kairouan",gas:"Shell",city:"Kairouan, Kairouan",lat:35.6781,lng:10.0963,availability:"In use",condition:"Functional",power:"22 kW"},
  {id:"VT-009",ownerEmail:"owner9@voltrak.tn",name:"AGIL Gabès",gas:"AGIL",city:"Gabès, Gabès",lat:33.8815,lng:10.0982,availability:"Empty",condition:"Functional",power:"22 kW"},
  {id:"VT-010",ownerEmail:"owner10@voltrak.tn",name:"TotalEnergies Djerba",gas:"TotalEnergies",city:"Houmt Souk, Djerba",lat:33.8758,lng:10.8575,availability:"Empty",condition:"Functional",power:"50 kW"}
];

function loadStations() {
  try {
    const saved = JSON.parse(localStorage.getItem("voltrakStations"));
    if (Array.isArray(saved) && saved.length) return saved;
  } catch {}
  return initialStations;
}

function Brand({light=false}) {
  return <div className={`brand ${light ? "brand-light" : ""}`}><span className="brand-mark">V</span><span>voltrak<span className="brand-dot">.</span></span></div>;
}

function Login({onLogin}) {
  const [role,setRole]=useState("client");
  const [email,setEmail]=useState("client@voltrak.tn");
  const [password,setPassword]=useState("voltrak123");
  const [showPassword,setShowPassword]=useState(false);

  function submit(event) {
    event.preventDefault();
    onLogin(role,email.trim().toLowerCase());
  }

  return <main className="login-screen">
    <section className="login-visual">
      <Brand light />
      <div className="visual-copy"><span className="eyebrow"><i className="pulse" /> POWERING THE NEXT MOVE</span><h1>Charge forward.<br/><em>Move smarter.</em></h1><p>Find charging stations, monitor your network and keep every journey moving.</p></div>
      <div className="visual-bottom"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/><div className="bolt">ϟ</div><span>THE FUTURE IS ELECTRIC</span></div>
      <div className="visual-foot"><span>VOLTRAK NETWORK</span><span>TUNISIA · 2026</span></div>
    </section>
    <section className="login-panel">
      <div className="login-form-wrap">
        <span className="eyebrow muted">WELCOME TO VOLTRAK</span>
        <h2>Sign in to your<br/>workspace.</h2>
        <p className="subtext">Enter your details to access your dashboard.</p>
        <form onSubmit={submit}>
          <label>Email address</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/>
          <label>Password</label><div className="password-row"><input type={showPassword?"text":"password"} value={password} onChange={e=>setPassword(e.target.value)} required/><button type="button" onClick={()=>setShowPassword(v=>!v)}>{showPassword?"Hide":"Show"}</button></div>
          <label>Workspace</label><select value={role} onChange={e=>setRole(e.target.value)}><option value="client">Client / EV driver</option><option value="admin">Administrator</option><option value="owner">Station owner</option></select>
          <button className="login-submit" type="submit">Sign in <span>→</span></button>
          <p className="login-note">Owner accounts: owner1@voltrak.tn to owner10@voltrak.tn</p>
        </form>
      </div>
    </section>
  </main>;
}

function Stat({label,value,icon,foot}) {
  return <article className="stat-card"><div className="stat-top"><span>{label}</span><span className="stat-icon">{icon}</span></div><div className="stat-value">{value}</div><div className="stat-foot">{foot}</div></article>;
}

function MapView({stations,selected,setSelected}) {
  const mapRef=useRef(null);
  const mapInstance=useRef(null);
  const markers=useRef([]);
  const [query,setQuery]=useState("");
  const [filter,setFilter]=useState("all");

  const filtered=useMemo(()=>stations.filter(s=>{
    const matches=(s.name+" "+s.city+" "+s.gas).toLowerCase().includes(query.toLowerCase());
    const status=filter==="all"||(filter==="offline"?s.condition!=="Functional":s.availability===filter);
    return matches&&status;
  }),[stations,query,filter]);

  useEffect(()=>{
    if(!window.L||mapInstance.current)return;
    const L=window.L;
    mapInstance.current=L.map(mapRef.current,{scrollWheelZoom:false}).setView([34.5,9.7],6);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{attribution:"&copy; OpenStreetMap contributors"}).addTo(mapInstance.current);
    markers.current=stations.map(s=>{
      const color=s.condition!=="Functional"?"#df6d6d":s.availability==="Empty"?"#82c747":"#e8ad4c";
      const icon=L.divIcon({className:"",html:`<div class="custom-pin" style="background:${color}"></div>`,iconSize:[17,17],iconAnchor:[8,8]});
      const marker=L.marker([s.lat,s.lng],{icon}).addTo(mapInstance.current);
      marker.bindPopup(`<b>${s.name}</b><br>${s.city}`);
      marker.on("click",()=>setSelected(s.id));
      return {id:s.id,marker};
    });
    setTimeout(()=>mapInstance.current?.invalidateSize(),150);
    return ()=>{mapInstance.current?.remove();mapInstance.current=null;markers.current=[];};
  },[]);

  useEffect(()=>{
    if(!mapInstance.current)return;
    markers.current.forEach(({id,marker})=>{
      if(filtered.some(s=>s.id===id)&&!mapInstance.current.hasLayer(marker))marker.addTo(mapInstance.current);
      if(!filtered.some(s=>s.id===id)&&mapInstance.current.hasLayer(marker))mapInstance.current.removeLayer(marker);
    });
  },[filtered]);

  function selectStation(id,pan=false) {
    setSelected(id);
    if(pan&&mapInstance.current){
      const station=stations.find(s=>s.id===id);
      if(station){mapInstance.current.setView([station.lat,station.lng],9);markers.current.find(m=>m.id===id)?.marker.openPopup();}
    }
  }

  const current=stations.find(s=>s.id===selected)||stations[0];
  const available=stations.filter(s=>s.availability==="Empty"&&s.condition==="Functional").length;

  return <>
    <div className="page-heading"><div><h2>Charging network</h2><p>Explore available EV charging points across Tunisia.</p></div><span className="live-badge">● LIVE NETWORK</span></div>
    <div className="stat-grid"><Stat label="Charging locations" value={stations.length} icon="⌖" foot="Across Tunisia"/><Stat label="Available posts" value={available} icon="ϟ" foot="Ready to charge"/><Stat label="Currently in use" value={stations.filter(s=>s.availability==="In use").length} icon="◷" foot="Active sessions"/><Stat label="Out of service" value={stations.filter(s=>s.condition!=="Functional").length} icon="!" foot="Under maintenance"/></div>
    <div className="map-layout">
      <section className="map-card"><div className="map-head"><div><strong>Explore the map</strong><small>Charging points only · Tunisia</small></div><div className="map-tools"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search station..."/><select value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">All statuses</option><option value="Empty">Available</option><option value="In use">In use</option><option value="offline">Out of service</option></select></div></div><div ref={mapRef} className="map"/></section>
      <aside className="station-side"><div className="side-card"><h3>Nearby stations <span>({filtered.length})</span></h3><div className="station-list">{filtered.map(s=><button key={s.id} className={`station-row ${s.id===selected?"selected":""}`} onClick={()=>selectStation(s.id,true)}><div><strong>{s.name}</strong><small>{s.city} · {s.power}</small></div><span className={`status-pill ${s.condition!=="Functional"?"offline":s.availability==="Empty"?"available":"busy"}`}>{s.condition!=="Functional"?"Offline":s.availability}</span></button>)}</div></div>
      {current&&<div className="detail-card"><h3>{current.name}</h3><div className="detail-address">⌖ {current.city}</div><dl><div><dt>Gas station</dt><dd>{current.gas}</dd></div><div><dt>Availability</dt><dd>{current.availability}</dd></div><div><dt>Condition</dt><dd>{current.condition}</dd></div><div><dt>Charging power</dt><dd>{current.power}</dd></div><div><dt>Station ID</dt><dd>{current.id}</dd></div></dl></div>}</aside>
    </div>
  </>;
}

function Admin({stations,page}) {
  const inUse=stations.filter(s=>s.availability==="In use").length;
  if(page==="stations") return <><div className="page-heading"><div><h2>All charging stations</h2><p>Review every registered location.</p></div></div><div className="panel"><table><thead><tr><th>Station</th><th>Location</th><th>Status</th><th>Condition</th><th>Power</th></tr></thead><tbody>{stations.map(s=><tr key={s.id}><td><strong>{s.name}</strong><small>{s.id}</small></td><td>{s.city}</td><td>{s.availability}</td><td>{s.condition}</td><td>{s.power}</td></tr>)}</tbody></table></div></>;
  if(page==="payments") return <><div className="page-heading"><div><h2>Payments & energy</h2><p>Illustrative financial and energy reports.</p></div></div><div className="stat-grid"><Stat label="Total revenue" value="8,540 DT" icon="◈" foot="All payments"/><Stat label="Successful payments" value="286" icon="✓" foot="Demo transactions"/><Stat label="Energy delivered" value="12,840 kWh" icon="ϟ" foot="Across the network"/><Stat label="Average session" value="44.9 kWh" icon="◷" foot="Estimated average"/></div></>;
  return <><div className="page-heading"><div><h2>Network performance</h2><p>Monitor your charging network at a glance.</p></div><span className="live-badge">● SYSTEM OPERATIONAL</span></div><div className="stat-grid"><Stat label="Total stations" value={stations.length} icon="⌖" foot="Registered locations"/><Stat label="Total energy" value="12,840 kWh" icon="ϟ" foot="↗ 12.8% vs last month"/><Stat label="Total payments" value="8,540 DT" icon="◈" foot="↗ 8.4% vs last month"/><Stat label="Active sessions" value={inUse} icon="◷" foot="Active charging sessions"/></div><div className="panel"><h3>Charging station activity</h3><table><thead><tr><th>Station</th><th>Location</th><th>Availability</th><th>Condition</th><th>Power</th></tr></thead><tbody>{stations.slice(0,6).map(s=><tr key={s.id}><td><strong>{s.name}</strong><small>{s.id}</small></td><td>{s.city}</td><td>{s.availability}</td><td>{s.condition}</td><td>{s.power}</td></tr>)}</tbody></table></div></>;
}

function Owner({stations,email,setStations}) {
  const owned=stations.filter(s=>s.ownerEmail===email);
  const [drafts,setDrafts]=useState({});
  function setDraft(id,field,value){setDrafts(d=>({...d,[id]:{...d[id],[field]:value}}));}
  function save(station){
    const draft=drafts[station.id]||{};
    setStations(previous=>previous.map(s=>s.id===station.id&&s.ownerEmail===email?{...s,availability:draft.availability??s.availability,condition:draft.condition??s.condition}:s));
  }
  if(!owned.length)return <div className="panel"><h2>My charging posts</h2><p>No charging post is assigned to this account.</p></div>;
  return <><div className="page-heading"><div><h2>Manage your charging posts</h2><p>Update only the posts assigned to your account.</p></div></div><div className="owner-grid">{owned.map(s=>{const draft=drafts[s.id]||{};const availability=draft.availability??s.availability;const condition=draft.condition??s.condition;return <article className="post-card" key={s.id}><h3>{s.name}</h3><p>{s.gas} · {s.city}</p><label>Availability</label><div className="toggle-group"><button className={availability==="Empty"?"active":""} onClick={()=>setDraft(s.id,"availability","Empty")}>Empty</button><button className={availability==="In use"?"active warn":""} onClick={()=>setDraft(s.id,"availability","In use")}>In use</button></div><label>Technical condition</label><div className="toggle-group"><button className={condition==="Functional"?"active":""} onClick={()=>setDraft(s.id,"condition","Functional")}>Functional</button><button className={condition==="Out of service"?"active danger":""} onClick={()=>setDraft(s.id,"condition","Out of service")}>Out of service</button></div><button className="save-btn" onClick={()=>save(s)}>Save changes ✓</button></article>;})}</div></>;
}

function App() {
  const [session,setSession]=useState(null);
  const [stations,setStations]=useState(loadStations);
  const [selected,setSelected]=useState("VT-001");
  const [page,setPage]=useState("map");

  useEffect(()=>localStorage.setItem("voltrakStations",JSON.stringify(stations)),[stations]);

  function login(role,email){setSession({role,email});setPage(role==="client"?"map":role==="admin"?"admin":"owner");}
  if(!session)return <Login onLogin={login}/>;

  const nav=session.role==="client"?[["map","⌖","Charging map"]]:session.role==="admin"?[["admin","▦","Overview"],["stations","⌖","Stations"],["payments","↗","Payments"]]:[["owner","ϟ","My charging posts"]];

  return <div className="app-shell"><aside className="sidebar"><Brand light/><div className="workspace-label">WORKSPACE</div><nav>{nav.map(([id,icon,label])=><button key={id} className={page===id?"active":""} onClick={()=>setPage(id)}><span>{icon}</span>{label}</button>)}</nav><button className="logout-btn" onClick={()=>setSession(null)}><span>↪</span> Sign out</button></aside>
    <main className="main-area"><header className="topbar"><div><div className="breadcrumb">VOLTRAK / <b>{page==="map"?"OVERVIEW":page.toUpperCase()}</b></div><h1>{session.role==="client"?"Find a charging station":session.role==="admin"?"Voltrak network":"My charging posts"}</h1></div><div className="user-chip"><div className="avatar">{session.role==="admin"?"AD":session.role==="owner"?"SO":"CL"}</div><div><strong>{session.email}</strong><small>{session.role.toUpperCase()}</small></div></div></header><section className="page-content">{session.role==="client"&&page==="map"?<MapView stations={stations} selected={selected} setSelected={setSelected}/>:session.role==="admin"?<Admin stations={stations} page={page}/>:<Owner stations={stations} email={session.email} setStations={setStations}/>}</section><footer className="app-footer"><span>© 2026 Voltrak Mobility</span><span>Built for a cleaner way forward</span></footer></main>
  </div>;
}

createRoot(document.getElementById("root")).render(<App/>);
