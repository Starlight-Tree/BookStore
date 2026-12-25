@props(['step'])
<link rel="stylesheet" href="/css/contact.css" />

<article class="contact">
    <h2 class="page-title">お問い合わせフォーム</h2>
    <ol class="contact-steps">
@foreach (['お問い合わせ内容の入力', '入力内容の確認', '送信完了'] as $label)
        <li{!! $loop->iteration === $step ? ' class="is-current"' : '' !!}>{{ $label }}</li>
@endforeach
    </ol>

    {{ $slot }}
</article>
