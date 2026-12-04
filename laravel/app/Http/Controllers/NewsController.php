<?php

namespace App\Http\Controllers;

use App\Repositories\NewsRepository;

class NewsController extends Controller
{
    public function __construct(private NewsRepository $news_repository)
    {
    }

    public function index()
    {
        $news_list = $this->news_repository->getNewsList(limit: 15, use_paginate: true);
        return view('news.index', ['news_list' => $news_list]);
    }

    public function detail($news_no)
    {
        $news = $this->news_repository->getNewsDetail($news_no);
        if (is_null($news)) {
            abort(404);
        }
        return view('news.detail', ['news' => $news]);
    }

    public function blogIndex()
    {
        $blog_list = $this->news_repository->getBlogList(limit: 15, use_paginate: true);
        return view('blog.index', ['blog_list' => $blog_list]);
    }

    public function blogDetail($news_no)
    {
        $news = $this->news_repository->getNewsDetail($news_no);
        if (is_null($news)) {
            abort(404);
        }
        return view('blog.detail', ['news' => $news]);
    }
}
