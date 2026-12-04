@extends('layouts.main')

@section('title', __('Confirm Password'))
@section('header_simple', true)

@section('content')
<article class="auth-page">
    <h2>{{ __('Confirm Password') }}</h2>

    <p class="auth-page__lead">
        {{ __('This is a secure area of the application. Please confirm your password before continuing.') }}
    </p>

    <form method="POST" action="{{ route('password.confirm') }}">
        @csrf

        <div>
            <x-input-label for="password" :value="__('Password')" />
            <x-text-input id="password" type="password" name="password" required autocomplete="current-password" />
            <x-input-error :messages="$errors->get('password')" />
        </div>

        <div class="auth-page__actions">
            <x-primary-button>{{ __('Confirm') }}</x-primary-button>
        </div>
    </form>
</article>
@endsection
