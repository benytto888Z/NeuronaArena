<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\DeepSeekController;
use Illuminate\Foundation\Http\Middleware\VerifyCsrfToken;

//Route::post('chat', DeepSeekController::class)->withoutMiddleware(VerifyCsrfToken::class);

Route::get('/', function () {
    return view('welcome');
});
