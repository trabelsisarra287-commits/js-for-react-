export const initialStations = [
  { id: "VT-001", ownerEmail: "owner1@voltrak.tn", name: "TotalEnergies Lac 1", gas: "TotalEnergies", city: "Les Berges du Lac, Tunis", lat: 36.8358, lng: 10.2462, availability: "Empty", condition: "Functional", power: "22 kW" },
  { id: "VT-002", ownerEmail: "owner2@voltrak.tn", name: "Shell Menzah", gas: "Shell", city: "El Menzah 5, Tunis", lat: 36.8437, lng: 10.1688, availability: "In use", condition: "Functional", power: "50 kW" },
  { id: "VT-003", ownerEmail: "owner3@voltrak.tn", name: "Agil Sousse Nord", gas: "AGIL", city: "Sousse, Sousse", lat: 35.8412, lng: 10.6084, availability: "Empty", condition: "Functional", power: "22 kW" },
  { id: "VT-004", ownerEmail: "owner4@voltrak.tn", name: "TotalEnergies Sfax", gas: "TotalEnergies", city: "Route de Tunis, Sfax", lat: 34.7552, lng: 10.76, availability: "Empty", condition: "Out of service", power: "22 kW" },
  { id: "VT-005", ownerEmail: "owner5@voltrak.tn", name: "Shell Hammamet", gas: "Shell", city: "Hammamet, Nabeul", lat: 36.4, lng: 10.6167, availability: "In use", condition: "Functional", power: "50 kW" },
  { id: "VT-006", ownerEmail: "owner6@voltrak.tn", name: "AGIL Monastir", gas: "AGIL", city: "Monastir, Monastir", lat: 35.7643, lng: 10.8113, availability: "Empty", condition: "Functional", power: "22 kW" },
  { id: "VT-007", ownerEmail: "owner7@voltrak.tn", name: "TotalEnergies Bizerte", gas: "TotalEnergies", city: "Bizerte, Bizerte", lat: 37.2744, lng: 9.8739, availability: "Empty", condition: "Functional", power: "22 kW" },
  { id: "VT-008", ownerEmail: "owner8@voltrak.tn", name: "Shell Kairouan", gas: "Shell", city: "Kairouan, Kairouan", lat: 35.6781, lng: 10.0963, availability: "In use", condition: "Functional", power: "22 kW" },
  { id: "VT-009", ownerEmail: "owner9@voltrak.tn", name: "AGIL Gabès", gas: "AGIL", city: "Gabès, Gabès", lat: 33.8815, lng: 10.0982, availability: "Empty", condition: "Functional", power: "22 kW" },
  { id: "VT-010", ownerEmail: "owner10@voltrak.tn", name: "TotalEnergies Djerba", gas: "TotalEnergies", city: "Houmt Souk, Djerba", lat: 33.8758, lng: 10.8575, availability: "Empty", condition: "Functional", power: "50 kW" }
];

export const initialUsers = [
  { id: "USR-001", name: "Client Voltrak", email: "client@voltrak.tn", role: "client" },
  { id: "USR-002", name: "Administrateur", email: "admin@voltrak.tn", role: "admin" },
  ...Array.from({ length: 10 }, (_, index) => ({
    id: `USR-${String(index + 3).padStart(3, "0")}`,
    name: `Gestionnaire ${index + 1}`,
    email: `owner${index + 1}@voltrak.tn`,
    role: "manager"
  }))
];
