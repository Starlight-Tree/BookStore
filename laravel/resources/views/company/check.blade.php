@extends('layouts.main')

@section('title', '入力内容の確認')

@section('content')
<link rel="stylesheet" href="/css/contact.css" />

<h3 class="page-title">お問い合わせフォーム</h3>
<div>
  <div>お問い合わせ内容の入力</div>
  <div>入力内容の確認</div>
  <div>送信完了</div>
</div>
<form action="/company/send">
    <input type="hidden" name="name" value="{{ $inputs['name'] }}" />
    <input type="hidden" name="phone" value="{{ $inputs['phone'] }}" />
    <input type="hidden" name="email" value="{{ $inputs['email'] }}" />
    <input type="hidden" name="title" value="{{ $inputs['title'] }}" />
    <input type="hidden" name="text" value="{{ $inputs['text'] }}" />
    <h3 class="page-subtitle">お客様の情報を確認してください</h3>
    <div>お名前 : {{ $inputs['name'] }}</div>
    <div>電話番号 : {{ $inputs['phone'] }}</div>
    <div>メールアドレス : {{ $inputs['email'] }}</div>
    <h3 class="page-subtitle">お問い合わせ内容を確認してください</h3>
    <div>タイトル : {{ $inputs['title'] }}</div>
    <div>お問い合せ内容</div>
    <div>{!! nl2br($inputs['text']) !!}</div>
    <input class="button-submit" type="submit" value="入力内容を送信する" />
</form>

@endsection
