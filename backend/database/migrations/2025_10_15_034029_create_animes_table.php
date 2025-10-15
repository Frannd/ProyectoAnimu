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
    Schema::create('animes', function (Blueprint $table) {
        $table->id();
        $table->string('titulo');
        $table->string('nombre_original')->nullable();
        $table->string('nombre_alternativo')->nullable();
        $table->json('generos')->nullable();
        $table->integer('fecha_emision')->nullable();
        $table->string('estado')->default('En emisión'); // o 'Finalizado'
        $table->text('sinopsis')->nullable();
        $table->string('imagen_url')->nullable();
        $table->timestamps();
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('animes');
    }
};
