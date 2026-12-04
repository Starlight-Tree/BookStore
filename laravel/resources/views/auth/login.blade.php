@extends('layouts.main')

@section('title', __('Log in'))
@section('header_simple', true)

@section('content')
<article class="auth-page">
    <h2>{{ __('Log in') }}</h2>

    <x-auth-session-status :status="session('status')" />

    <form method="POST" action="{{ route('login') }}">
        @csrf

        <div>
            <x-input-label for="email" :value="__('Email')" />
            <x-text-input id="email" type="email" name="email" :value="old('email')" required autofocus autocomplete="username" />
            <x-input-error :messages="$errors->get('email')" />
        </div>

        <div>
            <x-input-label for="password" :value="__('Password')" />
            <x-text-input id="password" type="password" name="password" required autocomplete="current-password" />
            <x-input-error :messages="$errors->get('password')" />
        </div>

        <div>
            <label for="remember_me" class="auth-page__check">
                <input id="remember_me" type="checkbox" name="remember">
                <span>{{ __('Remember me') }}</span>
            </label>
        </div>

        <div class="auth-page__actions">
            <x-primary-button>{{ __('Log in') }}</x-primary-button>
            @if (Route::has('password.request'))
            <a href="{{ route('password.request') }}">{{ __('Forgot your password?') }}</a>
            @endif
        </div>
    </form>
</article>
@endsection
