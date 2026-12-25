@extends('layouts.main')

@section('title','ブログ')

@section('content')
<article>
    <x-headline title="ブログ" />
    @include('components.news.list', ['news_list' => $blog_list, 'detail_route' => 'blog.detail'])

    {{ $blog_list->links('components.pagenation') }}
</article>
@endsection
