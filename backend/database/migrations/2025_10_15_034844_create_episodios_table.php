<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
    Schema::create('episodios', function (Blueprint $table) {
        $table->id();
        $table->foreignId('anime_id')->constrained()->onDelete('cascade');
        $table->integer('numero'); // número de episodio
        $table->string('video_url'); // enlace al reproductor embed
        $table->timestamps();
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('episodios');
    }
};
