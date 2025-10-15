<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AnimeController;
use App\Http\Controllers\EpisodioController;

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});
Route::get('/animes', [AnimeController::class, 'index']);
Route::get('/animes/{id}', [AnimeController::class, 'show']);

Route::get('/episodios', [EpisodioController::class, 'index']);

Route::post('/animes', [AnimeController::class, 'store']);
Route::post('/episodios', [EpisodioController::class, 'store']);

Route::put('/animes/{id}', [AnimeController::class, 'update']);
Route::delete('/animes/{id}', [AnimeController::class, 'destroy']);

Route::put('/episodios/{id}', [EpisodioController::class, 'update']);
Route::delete('/episodios/{id}', [EpisodioController::class, 'destroy']);