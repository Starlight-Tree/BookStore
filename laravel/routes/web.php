<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\BookController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\NewsController;
use App\Http\Controllers\TopPageServer;


/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/', TopPageServer::class)->name('index');

Route::get('book', [BookController::class, 'index'])->name('book.index');
Route::get('book/new-release', [BookController::class, 'newRelease'])->name('book.new-release');
Route::get('book/{book_no}', [BookController::class, 'detail'])->whereNumber('book_no')->name('book.detail');

Route::get('news', [NewsController::class, 'index'])->name('news.index');
Route::get('news/{news_no}', [NewsController::class, 'detail'])->whereNumber('news_no')->name('news.detail');

Route::get('contact', [ContactController::class, 'contact'])->name('contact.contact');
Route::get('contact/check', [ContactController::class, 'check'])->name('contact.check');
Route::get('contact/send', [ContactController::class, 'send'])->name('contact.send');

Route::get('store/{any?}', function () {
    return view('store.index');
})->where('any', '.*')->name('store');
