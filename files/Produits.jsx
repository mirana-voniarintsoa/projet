// src/pages/Produits.jsx
import { useState, useEffect } from "react";
import {
  getProduits,
  createProduit,
  updateProduit,
  deleteProduit,
} from "../services/produitService";

// -------------------------------------------------------
// Valeurs par défaut du formulaire
// -------------------------------------------------------
const FORM_VIDE = {
  nom: "",
  description: "",
  prix: "",
  quantite: "",
  reference: "",
  actif: true,
};

export default function Produits() {
  const [produits, setProduits]       = useState([]);
  const [chargement, setChargement]   = useState(true);
  const [erreur, setErreur]           = useState(null);
  const [recherche, setRecherche]     = useState("");

  // Gestion du formulaire
  const [afficherForm, setAfficherForm] = useState(false);
  const [produitEdite, setProduitEdite] = useState(null); // null = création
  const [form, setForm]                 = useState(FORM_VIDE);
  const [enregistrement, setEnregistrement] = useState(false);

  // -------------------------------------------------------
  // Chargement initial
  // -------------------------------------------------------
  useEffect(() => {
    chargerProduits();
  }, []);

  async function chargerProduits() {
    try {
      setChargement(true);
      setErreur(null);
      const data = await getProduits();
      setProduits(data);
    } catch (e) {
      setErreur(e.message);
    } finally {
      setChargement(false);
    }
  }

  // -------------------------------------------------------
  // Filtrage côté client (recherche par nom/référence)
  // -------------------------------------------------------
  const produitsFiltres = produits.filter((p) => {
    const terme = recherche.toLowerCase();
    return (
      p.nom.toLowerCase().includes(terme) ||
      (p.reference && p.reference.toLowerCase().includes(terme))
    );
  });

  // -------------------------------------------------------
  // Ouvrir le formulaire (ajout ou édition)
  // -------------------------------------------------------
  function ouvrirFormulaire(produit = null) {
    if (produit) {
      // Mode édition : pré-remplir le formulaire
      setProduitEdite(produit);
      setForm({
        nom:         produit.nom,
        description: produit.description || "",
        prix:        produit.prix,
        quantite:    produit.quantite,
        reference:   produit.reference || "",
        actif:       produit.actif,
      });
    } else {
      // Mode création : formulaire vide
      setProduitEdite(null);
      setForm(FORM_VIDE);
    }
    setAfficherForm(true);
  }

  function fermerFormulaire() {
    setAfficherForm(false);
    setProduitEdite(null);
    setForm(FORM_VIDE);
  }

  // -------------------------------------------------------
  // Mise à jour d'un champ du formulaire
  // -------------------------------------------------------
  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  // -------------------------------------------------------
  // Soumission du formulaire (création ou modification)
  // -------------------------------------------------------
  async function handleSubmit(e) {
    e.preventDefault();
    setEnregistrement(true);

    try {
      const payload = {
        ...form,
        prix:     parseFloat(form.prix),
        quantite: parseInt(form.quantite, 10),
      };

      if (produitEdite) {
        // Mise à jour
        const mis_a_jour = await updateProduit(produitEdite.id, payload);
        setProduits((prev) =>
          prev.map((p) => (p.id === mis_a_jour.id ? mis_a_jour : p))
        );
      } else {
        // Création
        const nouveau = await createProduit(payload);
        setProduits((prev) => [nouveau, ...prev]);
      }

      fermerFormulaire();
    } catch (e) {
      alert("Erreur : " + e.message);
    } finally {
      setEnregistrement(false);
    }
  }

  // -------------------------------------------------------
  // Suppression avec confirmation
  // -------------------------------------------------------
  async function handleSupprimer(produit) {
    if (!window.confirm(`Supprimer "${produit.nom}" ?`)) return;

    try {
      await deleteProduit(produit.id);
      setProduits((prev) => prev.filter((p) => p.id !== produit.id));
    } catch (e) {
      alert("Erreur lors de la suppression : " + e.message);
    }
  }

  // -------------------------------------------------------
  // Rendu
  // -------------------------------------------------------
  return (
    <div className="page">

      {/* En-tête de la page */}
      <div className="page-header">
        <h1 className="page-title">Produits</h1>
        <button className="btn btn-primary" onClick={() => ouvrirFormulaire()}>
          + Nouveau produit
        </button>
      </div>

      {/* Barre de recherche */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Rechercher par nom ou référence..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          className="input"
        />
        <span className="search-count">
          {produitsFiltres.length} produit(s)
        </span>
      </div>

      {/* États de chargement / erreur */}
      {chargement && <p className="etat-message">Chargement...</p>}
      {erreur    && <p className="etat-message erreur">{erreur}</p>}

      {/* Tableau des produits */}
      {!chargement && !erreur && (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Référence</th>
                <th>Nom</th>
                <th>Prix</th>
                <th>Quantité</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {produitsFiltres.length === 0 ? (
                <tr>
                  <td colSpan={6} className="table-vide">
                    Aucun produit trouvé.
                  </td>
                </tr>
              ) : (
                produitsFiltres.map((produit) => (
                  <tr key={produit.id}>
                    <td className="ref">{produit.reference || "—"}</td>
                    <td>
                      <div className="produit-nom">{produit.nom}</div>
                      {produit.description && (
                        <div className="produit-desc">{produit.description}</div>
                      )}
                    </td>
                    <td className="prix">
                      {Number(produit.prix).toFixed(2)} €
                    </td>
                    <td className={produit.quantite < 5 ? "quantite alerte" : "quantite"}>
                      {produit.quantite}
                    </td>
                    <td>
                      <span className={`badge ${produit.actif ? "badge-actif" : "badge-inactif"}`}>
                        {produit.actif ? "Actif" : "Inactif"}
                      </span>
                    </td>
                    <td className="actions">
                      <button
                        className="btn btn-sm btn-secondary"
                        onClick={() => ouvrirFormulaire(produit)}
                      >
                        Modifier
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleSupprimer(produit)}
                      >
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal Formulaire */}
      {afficherForm && (
        <div className="modal-overlay" onClick={fermerFormulaire}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{produitEdite ? "Modifier le produit" : "Nouveau produit"}</h2>
              <button className="modal-close" onClick={fermerFormulaire}>✕</button>
            </div>

            <form onSubmit={handleSubmit} className="form">
              <div className="form-group">
                <label>Nom *</label>
                <input
                  name="nom"
                  value={form.nom}
                  onChange={handleChange}
                  required
                  placeholder="Ex: Laptop Dell XPS"
                  className="input"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Prix (€) *</label>
                  <input
                    name="prix"
                    type="number"
                    step="0.01"
                    min="0"
                    value={form.prix}
                    onChange={handleChange}
                    required
                    placeholder="0.00"
                    className="input"
                  />
                </div>
                <div className="form-group">
                  <label>Quantité *</label>
                  <input
                    name="quantite"
                    type="number"
                    min="0"
                    value={form.quantite}
                    onChange={handleChange}
                    required
                    placeholder="0"
                    className="input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Référence</label>
                <input
                  name="reference"
                  value={form.reference}
                  onChange={handleChange}
                  placeholder="Ex: INF-001"
                  className="input"
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Description du produit..."
                  className="input"
                />
              </div>

              <div className="form-group form-check">
                <input
                  type="checkbox"
                  name="actif"
                  id="actif"
                  checked={form.actif}
                  onChange={handleChange}
                />
                <label htmlFor="actif">Produit actif</label>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={fermerFormulaire}
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={enregistrement}
                >
                  {enregistrement
                    ? "Enregistrement..."
                    : produitEdite
                    ? "Mettre à jour"
                    : "Créer le produit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
