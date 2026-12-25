@extends('layouts.main')

@section('title',$news->name)

@section('content')
@include('components.information-detail', [
    'item' => $news,
    'text' => $news->value,
    'back_url' => route('blog.index'),
    'back_label' => 'ブログ一覧へ戻る',
])
@endsection
