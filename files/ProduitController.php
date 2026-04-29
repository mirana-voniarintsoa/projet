<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Produit;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Validation\ValidationException;

class ProduitController extends Controller
{
    // -------------------------------------------------------
    // GET /api/produits
    // -------------------------------------------------------
    public function index(Request $request): JsonResponse
    {
        $query = Produit::with('categorie');

        // Recherche optionnelle ?search=laptop
        if ($request->filled('search')) {
            $query->recherche($request->search);
        }

        // Filtre par catégorie ?categorie_id=1
        if ($request->filled('categorie_id')) {
            $query->where('categorie_id', $request->categorie_id);
        }

        $produits = $query->latest()->get();

        return response()->json([
            'success' => true,
            'data'    => $produits,
        ]);
    }

    // -------------------------------------------------------
    // POST /api/produits
    // -------------------------------------------------------
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'nom'          => 'required|string|max:150',
            'description'  => 'nullable|string',
            'prix'         => 'required|numeric|min:0',
            'quantite'     => 'required|integer|min:0',
            'categorie_id' => 'nullable|exists:categories,id',
            'reference'    => 'nullable|string|max:50|unique:produits,reference',
            'actif'        => 'boolean',
        ], [
            'nom.required'      => 'Le nom du produit est obligatoire.',
            'prix.required'     => 'Le prix est obligatoire.',
            'prix.numeric'      => 'Le prix doit être un nombre.',
            'quantite.integer'  => 'La quantité doit être un entier.',
            'reference.unique'  => 'Cette référence existe déjà.',
        ]);

        $produit = Produit::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Produit créé avec succès.',
            'data'    => $produit->load('categorie'),
        ], 201);
    }

    // -------------------------------------------------------
    // GET /api/produits/{id}
    // -------------------------------------------------------
    public function show(Produit $produit): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data'    => $produit->load('categorie'),
        ]);
    }

    // -------------------------------------------------------
    // PUT /api/produits/{id}
    // -------------------------------------------------------
    public function update(Request $request, Produit $produit): JsonResponse
    {
        $validated = $request->validate([
            'nom'          => 'sometimes|required|string|max:150',
            'description'  => 'nullable|string',
            'prix'         => 'sometimes|required|numeric|min:0',
            'quantite'     => 'sometimes|required|integer|min:0',
            'categorie_id' => 'nullable|exists:categories,id',
            'reference'    => 'nullable|string|max:50|unique:produits,reference,' . $produit->id,
            'actif'        => 'boolean',
        ]);

        $produit->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Produit mis à jour avec succès.',
            'data'    => $produit->load('categorie'),
        ]);
    }

    // -------------------------------------------------------
    // DELETE /api/produits/{id}
    // -------------------------------------------------------
    public function destroy(Produit $produit): JsonResponse
    {
        $produit->delete();

        return response()->json([
            'success' => true,
            'message' => 'Produit supprimé avec succès.',
        ]);
    }
}
