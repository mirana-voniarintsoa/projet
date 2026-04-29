<?php

use App\Http\Controllers\Api\ProduitController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes — routes/api.php
|--------------------------------------------------------------------------
*/

Route::prefix('v1')->group(function () {

    // CRUD Produits — génère automatiquement les 5 routes
    Route::apiResource('produits', ProduitController::class);

    /*
     * Équivalent à :
     *  GET    /api/v1/produits          → index
     *  POST   /api/v1/produits          → store
     *  GET    /api/v1/produits/{id}     → show
     *  PUT    /api/v1/produits/{id}     → update
     *  DELETE /api/v1/produits/{id}     → destroy
     */
});
