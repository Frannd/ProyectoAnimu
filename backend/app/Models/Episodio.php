<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Episodio extends Model
{
    use HasFactory;
    protected $fillable = [
        'anime_id',
        'numero',
        'video_url',
    ];
    public function anime()
    {
        return $this->belongsTo(Anime::class);
    }
}
