@extends('layouts.main')

@section('title', '送信完了')

@section('content')
<x-contact.frame :step="3">
    <h3 class="page-subtitle">お問い合せを受け付けました</h3>
    <p>受付が完了しました。ありがとうございました。</p>
    <div class="contact-actions">
        <a href="{{ route('index') }}">TOPに戻る</a>
    </div>
</x-contact.frame>
@endsection
