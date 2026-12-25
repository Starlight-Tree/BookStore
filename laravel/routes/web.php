<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\BookController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\NewsController;
use App\Http\Controllers\TopPageServer;
use App\Http\Controllers\InfoController;
use App\Http\Controllers\ProfileController;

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

// 番号の列は integer なので、桁を 9 桁までにする（超えると DB のエラーになる。ここで合わなければ 404）
Route::get('book', [BookController::class, 'index'])->name('book.index');
Route::get('book/new-release', [BookController::class, 'newRelease'])->name('book.new-release');
Route::get('book/{book_no}', [BookController::class, 'detail'])->where('book_no', '[0-9]{1,9}')->name('book.detail');

Route::get('news', [NewsController::class, 'index'])->name('news.index');
Route::get('news/{news_no}', [NewsController::class, 'detail'])->where('news_no', '[0-9]{1,9}')->name('news.detail');

Route::get('company/recruit', [InfoController::class, 'recruit'])->name('company.recruit');
Route::get('company/privacy', [InfoController::class, 'privacy'])->name('company.privacy');
Route::get('company', [InfoController::class, 'about'])->name('company');
Route::get('company/contact', [ContactController::class, 'contact'])->name('company.contact');
Route::post('company/check', [ContactController::class, 'check'])->name('company.check');
Route::post('company/send', [ContactController::class, 'send'])->name('company.send');

Route::get('blog', [NewsController::class, 'blogIndex'])->name('blog.index');
Route::get('blog/{news_no}', [NewsController::class, 'blogDetail'])->where('news_no', '[0-9]{1,9}')->name('blog.detail');

Route::get('store/{any?}', function () {
    return view('store.index');
})->where('any', '.*')->name('store');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->middleware(['demo.protect', 'email.lowercase'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->middleware('demo.protect')->name('profile.destroy');
});
require __DIR__.'/auth.php';
