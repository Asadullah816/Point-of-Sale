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
        Schema::create('bikes', function (Blueprint $table) {
            $table->id();
            $table->string('chassis_no')->required();
            $table->string('name')->required();
            $table->string('type')->default('bike');
            $table->string('image');
            $table->string("engine_no")->required();
            $table->foreignId("category_id")->constrained('bikes_categories')->nullable();
            $table->integer('warranty')->nullable();
            $table->integer('stock')->nullable();
            $table->integer('price')->required();
            $table->integer('sale_price')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bikes');
    }
};
