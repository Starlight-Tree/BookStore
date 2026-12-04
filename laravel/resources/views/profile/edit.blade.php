@extends('layouts.main')

@section('title', __('Profile'))

@section('content')
<article class="auth-page">
    <h2>{{ __('Profile') }}</h2>

    @include('profile.partials.update-profile-information-form')
    @include('profile.partials.update-password-form')
    @include('profile.partials.delete-user-form')
</article>
@endsection
