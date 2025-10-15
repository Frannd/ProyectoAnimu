<?php

namespace App\Http\Controllers;

use App\Models\Episodio;
use Illuminate\Http\Request;

class EpisodioController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(Episodio::all());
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
            'anime_id' => 'required|exists:animes,id',
            'numero' => 'required|integer',
            'video_url' => 'required|string',
        ]);

        $episodio = Episodio::create($validated);

        return response()->json($episodio, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Episodio $episodio)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Episodio $episodio)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        $episodio = Episodio::findOrFail($id);
        $episodio->update($request->all());
        return response()->json($episodio);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $episodio = Episodio::findOrFail($id);
        $episodio->delete();
        return response()->json(['message' => 'Episodio eliminado']);
    }
}
