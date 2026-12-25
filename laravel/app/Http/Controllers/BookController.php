<?php

namespace App\Http\Controllers;

use Carbon\Carbon;
use App\Library\KeywordsParser;
use App\Repositories\BookRepository;
use Illuminate\Http\Request;

class BookController extends Controller
{
    public function __construct(private BookRepository $book_repository)
    {
    }

    public function index(Request $request)
    {
        $this->dropUnexpectedQuery($request);

        $keywords = KeywordsParser::parseFromString($request->keyword);

        // 1 ページの件数（既定 30、最大 120）
        $limit = max(1, min((int) ($request->limit ?? 30), 120));

        $books = $this->book_repository->getBookSalesInfoList(
            limit: $limit,
            use_paginate: true,
            keywords: $keywords,
            max_release_date: Carbon::now(),
            order_rule: $request->order_rule,
            name: $request->name,
            series_no: $request->series,
            genre_no: $request->genre,
            isbn: $request->isbn,
            author_name: $request->author,
        );

        return view('book.index', [
            'books' => $books->withQueryString(), // ページ送りのリンクに、検索・並び替え・件数の条件を付ける
            'series_list' => $this->book_repository->getSeriesList(),
            'genres' => $this->book_repository->getGenres(),
        ]);
    }

    public function newRelease()
    {
        $books = $this->book_repository->getNewBooks(limit: 5);
        return view('book.new-release', ['books' => $books]);
    }

    public function detail($book_no)
    {
        $book = $this->book_repository->getBookDetail($book_no, series_books_limit: 6);
        if (is_null($book)) {
            abort(404);
        }
        return view('book.detail', ['book' => $book]);
    }

    // URL は自由に書き換えられるので、配列・UTF-8 でない値・数字でないシリーズとジャンルは、指定が無かったことにする。
    // 画面も request()->query() を読むので、リクエストから取り除く
    private function dropUnexpectedQuery(Request $request)
    {
        $request->query->replace(array_filter(
            $request->query(),
            fn ($value, $key) => is_string($value)
                && mb_check_encoding($value, 'UTF-8')
                && (!in_array($key, ['series', 'genre'], true) || preg_match('/\A[0-9]{1,9}\z/', $value)),
            ARRAY_FILTER_USE_BOTH
        ));
    }
}
