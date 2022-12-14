<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\BookController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\NewsController;
use App\Http\Controllers\TopPageServer;
use App\Http\Controllers\EverigoController;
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

Route::get('book', [BookController::class, 'index'])->name('book.index');
Route::get('book/new-release', [BookController::class, 'newRelease'])->name('book.new-release');
Route::get('book/{book_no}', [BookController::class, 'detail'])->whereNumber('book_no')->name('book.detail');

Route::get('news', [NewsController::class, 'index'])->name('news.index');
Route::get('news/{news_no}', [NewsController::class, 'detail'])->whereNumber('news_no')->name('news.detail');

Route::get('company/recruit', [InfoController::class, 'recruit'])->name('company.recruit');
Route::get('company/privacy', [InfoController::class, 'privacy'])->name('company.privacy');
Route::get('company', [InfoController::class, 'about'])->name('company');
Route::get('company/contact', [ContactController::class, 'contact'])->name('company.contact');
Route::post('company/check', [ContactController::class, 'check'])->name('company.check');
Route::get('company/send', [ContactController::class, 'send'])->name('company.send');

Route::get('blog', [NewsController::class, 'blogIndex'])->name('blog.index');
Route::get('blog/{news_no}', [NewsController::class, 'blogDetail'])->whereNumber('news_no')->name('blog.detail');

Route::get('everigo/index', [EverigoController::class,'index'])->name('everigo.index');
Route::get('everigo/webbasic', [EverigoController::class,'webbasic'])->name('everigo.webbasic');
Route::get('everigo/program', [EverigoController::class,'program'])->name('everigo.program');
Route::get('everigo/feedback', [EverigoController::class, 'feedback'])->name('everigo.feedback');
Route::get('everigo/qa', [EverigoController::class, 'qa'])->name('everigo.qa');

Route::get('store/{any?}', function () {
    return view('store.index');
})->where('any', '.*')->name('store');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});
require __DIR__.'/auth.php';
