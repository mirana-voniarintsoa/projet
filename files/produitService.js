// src/services/produitService.js
// Centralise tous les appels API vers le backend Laravel

const API_URL = "http://localhost:8000/api/v1";

// Helper : lance la requête et gère les erreurs
async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    ...options,
  });

  const data = await response.json();

  if (!response.ok) {
    // Remonte les erreurs de validation Laravel
    const message =
      data.message || `Erreur ${response.status}`;
    throw new Error(message);
  }

  return data;
}

// -------------------------------------------------------
// GET /produits  — liste tous les produits
// -------------------------------------------------------
export async function getProduits(params = {}) {
  const query = new URLSearchParams(params).toString();
  const res = await request(`/produits${query ? "?" + query : ""}`);
  return res.data; // tableau de produits
}

// -------------------------------------------------------
// POST /produits  — créer un produit
// -------------------------------------------------------
export async function createProduit(produit) {
  const res = await request("/produits", {
    method: "POST",
    body: JSON.stringify(produit),
  });
  return res.data;
}

// -------------------------------------------------------
// PUT /produits/:id  — modifier un produit
// -------------------------------------------------------
export async function updateProduit(id, produit) {
  const res = await request(`/produits/${id}`, {
    method: "PUT",
    body: JSON.stringify(produit),
  });
  return res.data;
}

// -------------------------------------------------------
// DELETE /produits/:id  — supprimer un produit
// -------------------------------------------------------
export async function deleteProduit(id) {
  await request(`/produits/${id}`, { method: "DELETE" });
}
