@extends('layouts.main')

@section('title','お知らせ')

@section('content')
@include('components.information-detail', [
    'item' => $news,
    'text' => $news->value,
    'back_url' => route('news.index'),
    'back_label' => '一覧へ戻る',
])
@endsection
