<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Produit extends Model
{
    use HasFactory;

    protected $table = 'produits';

    // Champs autorisés à l'assignation de masse
    protected $fillable = [
        'nom',
        'description',
        'prix',
        'quantite',
        'categorie_id',
        'reference',
        'actif',
    ];

    // Casts automatiques des types
    protected $casts = [
        'prix'     => 'float',
        'quantite' => 'integer',
        'actif'    => 'boolean',
    ];

    // -------------------------------------------------------
    // Relations
    // -------------------------------------------------------

    /**
     * Un produit appartient à une catégorie
     */
    public function categorie()
    {
        return $this->belongsTo(Categorie::class, 'categorie_id');
    }

    // -------------------------------------------------------
    // Scopes (filtres réutilisables)
    // -------------------------------------------------------

    /**
     * Retourne uniquement les produits actifs
     */
    public function scopeActifs($query)
    {
        return $query->where('actif', true);
    }

    /**
     * Recherche par nom ou référence
     */
    public function scopeRecherche($query, string $terme)
    {
        return $query->where(function ($q) use ($terme) {
            $q->where('nom', 'like', "%{$terme}%")
              ->orWhere('reference', 'like', "%{$terme}%");
        });
    }
}
