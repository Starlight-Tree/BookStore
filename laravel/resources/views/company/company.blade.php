@extends('layouts.main')

@section('title',$info->name)

@section('content')
@include('components.information-detail', [
    'item' => $info,
    // 会社情報の本文は HTML のまま出す。お知らせ・ブログはエスケープする
    'text' => new \Illuminate\Support\HtmlString($info->value),
])
@endsection
