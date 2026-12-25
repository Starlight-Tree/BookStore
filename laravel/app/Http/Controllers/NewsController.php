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
        return $this->detailView('news.detail', $this->news_repository->getNewsDetail($news_no));
    }

    public function blogIndex()
    {
        $blog_list = $this->news_repository->getBlogList(limit: 15, use_paginate: true);
        return view('blog.index', ['blog_list' => $blog_list]);
    }

    public function blogDetail($news_no)
    {
        return $this->detailView('blog.detail', $this->news_repository->getBlogDetail($news_no));
    }

    private function detailView($view, $news)
    {
        if (is_null($news)) {
            abort(404);
        }
        return view($view, ['news' => $news]);
    }
}
