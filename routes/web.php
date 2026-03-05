<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Landing');
});

Route::get('/login', function () {
    return Inertia::render('Auth/Login');
})->name('login');

Route::get('/register', function () {
    return Inertia::render('Auth/Register');
})->name('register');

// Admin routes (using mockup data, no auth needed)
Route::prefix('admin')->group(function () {
    Route::get('/dashboard', function () {
        return Inertia::render('Admin/Dashboard');
    })->name('admin.dashboard');

    Route::get('/projects', function () {
        return Inertia::render('Admin/Projects');
    })->name('admin.projects');

    Route::get('/proposals', function () {
        return Inertia::render('Admin/Proposals');
    })->name('admin.proposals');

    Route::get('/schedule', function () {
        return Inertia::render('Admin/Schedule');
    })->name('admin.schedule');

    Route::get('/crew', function () {
        return Inertia::render('Admin/Crew');
    })->name('admin.crew');

    Route::get('/tasks', function () {
        return Inertia::render('Admin/Tasks');
    })->name('admin.tasks');

    Route::get('/map', function () {
        return Inertia::render('Admin/Map');
    })->name('admin.map');

    Route::get('/accounting', function () {
        return Inertia::render('Admin/Accounting');
    })->name('admin.accounting');

    Route::get('/settings', function () {
        return Inertia::render('Admin/Settings');
    })->name('admin.settings');
});
