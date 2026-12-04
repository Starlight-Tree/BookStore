@extends('layouts.main')

@section('title', '入力内容の確認')

@section('content')
<link rel="stylesheet" href="/css/contact.css" />

<article class="contact">
    <h2 class="page-title">お問い合わせフォーム</h2>
    <ol class="contact-steps">
        <li>お問い合わせ内容の入力</li>
        <li class="is-current">入力内容の確認</li>
        <li>送信完了</li>
    </ol>

    <form action="{{ route('company.send') }}" method="post">
        @csrf
        <input type="hidden" name="name" value="{{ $inputs['name'] }}" />
        <input type="hidden" name="phone" value="{{ $inputs['phone'] }}" />
        <input type="hidden" name="email" value="{{ $inputs['email'] }}" />
        <input type="hidden" name="title" value="{{ $inputs['title'] }}" />
        <input type="hidden" name="text" value="{{ $inputs['text'] }}" />

        <h3 class="page-subtitle">お客様の情報を確認してください</h3>
        <dl class="contact-confirm">
            <dt>お名前</dt>
            <dd>{{ $inputs['name'] }}</dd>
            <dt>電話番号</dt>
            <dd>{{ $inputs['phone'] }}</dd>
            <dt>メールアドレス</dt>
            <dd>{{ $inputs['email'] }}</dd>
        </dl>

        <h3 class="page-subtitle">お問い合わせ内容を確認してください</h3>
        <dl class="contact-confirm">
            <dt>タイトル</dt>
            <dd>{{ $inputs['title'] }}</dd>
            <dt>お問い合せ内容</dt>
            <dd>{!! nl2br(e($inputs['text'])) !!}</dd>
        </dl>

        <div class="contact-actions">
            <input class="button-submit" type="submit" value="入力内容を送信する" />
        </div>
    </form>
</article>
@endsection
