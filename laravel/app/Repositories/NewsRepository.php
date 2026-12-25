<?php

namespace App\Repositories;

use App\Consts\NewsConsts;
use App\Models\News;

class NewsRepository
{
    public function getNewsList($limit, $use_paginate = false)
    {
        $query = $this->withoutBlog($this->selectNewsList());

        return $this->getResult($query, $limit, $use_paginate);
    }

    public function getNewsDetail($news_no)
    {
        return $this->withoutBlog($this->selectNewsDetail($news_no))->first();
    }

    public function getBlogList($limit, $use_paginate = false)
    {
        $query = $this->selectNewsList()->where('news.news_category_no', NewsConsts::BLOG_CATEGORY_NO);

        return $this->getResult($query, $limit, $use_paginate);
    }

    public function getBlogDetail($news_no)
    {
        return $this->selectNewsDetail($news_no)
            ->where('news.news_category_no', NewsConsts::BLOG_CATEGORY_NO)
            ->first();
    }

    // ブログ記事は /blog に出すので、お知らせの一覧と詳細には入れない
    private function withoutBlog($query)
    {
        return $query->where(function ($query) {
            $query->whereNull('news.news_category_no')
                ->orWhere('news.news_category_no', '<>', NewsConsts::BLOG_CATEGORY_NO);
        });
    }

    private function selectNewsDetail($news_no)
    {
        return News::select('news.name', 'news.value', 'news.u_stamp as update_date')
            ->where('news.news_no', $news_no);
    }

    private function selectNewsList()
    {
        return News::select('news.news_no', 'news.name', 'news.public_date', 'news_category.name as category')
            ->leftJoin('news_category', 'news.news_category_no', '=', 'news_category.news_category_no')
            ->orderBy('public_date', 'desc')
            ->orderBy('news.news_no');
    }

    private function getResult($query, $limit, $use_paginate)
    {
        return $use_paginate ? $query->paginate($limit) : $query->limit($limit)->get();
    }
}
