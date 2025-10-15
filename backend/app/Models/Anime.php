<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Anime extends Model
{
    use HasFactory;
    protected $fillable = [
        'titulo',
        'nombre_original',
        'nombre_alternativo',
        'generos',
        'fecha_emision',
        'estado',
        'sinopsis',
        'imagen_url',
    ];
    public function episodios()
    {
        return $this->hasMany(Episodio::class);
    }
}
