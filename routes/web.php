<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\CashierController;
use App\Http\Controllers\SaleController;
use App\Http\Controllers\DashboardController;

Route::get('/', function () {
    return redirect('/login');
});

Route::get('/dashboard', [DashboardController::class, 'index'])
    ->middleware(['auth', 'verified'])
    ->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::get('/inventory', [ProductController::class, 'index'])
        ->name('inventory.index');

    Route::post('/inventory', [ProductController::class, 'store'])
        ->name('inventory.store');

    Route::put('/inventory/{product}', [ProductController::class, 'update'])
        ->name('inventory.update');

    Route::delete('/inventory/{product}', [ProductController::class, 'destroy'])
        ->name('inventory.destroy');

    Route::get('/cashier', [CashierController::class, 'index'])
        ->name('cashier.index');

    Route::post('/sales', [SaleController::class, 'store'])
        ->name('sales.store');

    Route::get('/sales', [SaleController::class, 'index'])
        ->name('sales.index');
    
    Route::get('/sales/{sale}', [SaleController::class, 'show'])
        ->name('sales.show');
});

require __DIR__ . '/auth.php';
