<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\ShowController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, "index"]);
Route::post('api/addcategory', [HomeController::class, 'Addcategory']);
Route::post('api/addbike', [HomeController::class, 'Addbike']);
Route::post('api/addpart', [HomeController::class, 'Addpart']);
Route::post('api/addbattery', [HomeController::class, 'addbattery']);
Route::post('api/sale', [HomeController::class, 'sale']);
Route::post('api/register', [AuthController::class, 'Register']);
Route::post('api/login', [AuthController::class, 'Login']);

//========================
Route::get('api/bikes', [ShowController::class, 'showbikes']);
Route::get('api/parts', [ShowController::class, 'parts']);
Route::prefix('api')->controller(ShowController::class)->group(function () {
    Route::get('categories', 'categories');
    Route::get('bikes', 'bikes');
    Route::get('bike/{id}', 'bikeDetails');
});

require __DIR__ . '/auth.php';
