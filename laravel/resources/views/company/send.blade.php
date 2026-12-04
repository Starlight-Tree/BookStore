@extends('layouts.main')

@section('title', '送信完了')

@section('content')
<link rel="stylesheet" href="/css/contact.css" />

<article class="contact">
    <h2 class="page-title">お問い合わせフォーム</h2>
    <ol class="contact-steps">
        <li>お問い合わせ内容の入力</li>
        <li>入力内容の確認</li>
        <li class="is-current">送信完了</li>
    </ol>

    <h3 class="page-subtitle">お問い合せを受け付けました</h3>
    <p>受付が完了しました。ありがとうございました。</p>
    <div class="contact-actions">
        <a href="{{ route('index') }}">TOPに戻る</a>
    </div>
</article>
@endsection
