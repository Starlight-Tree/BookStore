@extends('layouts.main')

@section('title', __('Verify Email Address'))
@section('header_simple', true)

@section('content')
<article class="auth-page">
    <h2>{{ __('Verify Email Address') }}</h2>

    <p class="auth-page__lead">
        {{ __('Thanks for signing up! Before getting started, could you verify your email address by clicking on the link we just emailed to you? If you didn\'t receive the email, we will gladly send you another.') }}
    </p>

    @if (session('status') == 'verification-link-sent')
    <p class="auth-page__status">
        {{ __('A new verification link has been sent to the email address you provided during registration.') }}
    </p>
    @endif

    <div class="auth-page__actions">
        <form method="POST" action="{{ route('verification.send') }}">
            @csrf
            <x-primary-button>{{ __('Resend Verification Email') }}</x-primary-button>
        </form>

        <form method="POST" action="{{ route('logout') }}">
            @csrf
            <button type="submit" class="auth-page__link">{{ __('Log Out') }}</button>
        </form>
    </div>
</article>
@endsection
