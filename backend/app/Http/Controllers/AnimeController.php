<?php

namespace App\Http\Controllers;

use App\Models\Anime;
use Illuminate\Http\Request;

class AnimeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Anime::all();
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'titulo' => 'required|string',
            'nombre_original' => 'nullable|string',
            'nombre_alternativo' => 'nullable|string',
            'generos' => 'nullable|array',
            'fecha_emision' => 'nullable|integer',
            'estado' => 'nullable|string',
            'sinopsis' => 'nullable|string',
            'imagen_url' => 'nullable|string',
        ]);

        // Convertir array de géneros a JSON (si viene)
        if (isset($validated['generos'])) {
            $validated['generos'] = json_encode($validated['generos']);
        }

        $anime = Anime::create($validated);

        return response()->json($anime, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        $anime = Anime::with('episodios')->find($id);

        if (!$anime) {
            return response()->json(['error' => 'Anime no encontrado'], 404);
        }

        // Si los géneros están guardados como JSON string, decodificarlos
        if (is_string($anime->generos)) {
            $anime->generos = json_decode($anime->generos);
        }

        return response()->json($anime);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Anime $anime)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        $anime = Anime::findOrFail($id);
        $anime->update($request->all());
        return response()->json($anime);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $anime = Anime::findOrFail($id);
        $anime->delete();
        return response()->json(['message' => 'Anime eliminado']);
    }
}
