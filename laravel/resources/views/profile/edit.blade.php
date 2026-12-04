@extends('layouts.main')

@section('title', __('Profile'))

@section('content')
<article class="auth-page">
    <h2>{{ __('Profile') }}</h2>

    @if (auth()->user()->isDemo())
    <p class="auth-page__lead">デモ用のアカウントです。誰が試しても使えるよう、名前・メールアドレス・パスワードの変更と退会はできません。</p>
    <p class="auth-page__lead">名前：{{ auth()->user()->name }}<br>メールアドレス：{{ auth()->user()->email }}</p>
    @else
    @include('profile.partials.update-profile-information-form')
    @include('profile.partials.update-password-form')
    @include('profile.partials.delete-user-form')
    @endif
</article>
@endsection
