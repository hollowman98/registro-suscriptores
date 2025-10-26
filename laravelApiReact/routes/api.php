<?php

use App\Http\Controllers\SuscriberController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

//index - mostrar suscriptores
Route::get('suscribers', [SuscriberController::class, 'index']);

//store - almacenar suscriptor
Route::post('suscribers', [SuscriberController::class, 'store']);


Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');
