<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\RegisteredUserController;
use App\Http\Controllers\PropertyController;
use Tymon\JWTAuth\Http\Middleware\Authenticate;


Route::middleware('guest')->group(function () {
    Route::post('/signup', [RegisteredUserController::class, 'store'])
    ->middleware('guest')
    ->name('register');

Route::post('/login', [AuthenticatedSessionController::class, 'store'])
    ->middleware('guest')
    ->name('login');
});

Route::middleware(['auth:sanctum'])->group(function () {
    Route::post('/email/verification-notification', [App\Http\Controllers\Auth\EmailVerificationNotificationController::class, 'store'])
        ->middleware(['throttle:6,1'])
        ->name('verification.send');
});

Route::middleware(['jwt.auth'])
->group(function () {
    Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])
    ->name('logout');

    Route::post('/refresh', [AuthenticatedSessionController::class, 'refresh'])
    ->name('refresh');

    Route::get('/user', function (Request $request) {
    return $request->user();
});
});

// Property routes
Route::middleware(['jwt.auth'])->group(function () {
    Route::apiResource('properties', PropertyController::class);
    Route::get('/user/properties', [PropertyController::class, 'userProperties']);
});
