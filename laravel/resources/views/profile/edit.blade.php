@extends('layouts.main')

@section('content')
<article>
    <h2 class="">会員情報</h2>

    <div class="">
        <div class="">
            <div class="">
                <div class="">
                    @include('profile.partials.update-profile-information-form')
                </div>
            </div>

            <div class="">
                <div class="">
                    @include('profile.partials.update-password-form')
                </div>
            </div>

            <div class="">
                <div class="">
                    @include('profile.partials.delete-user-form')
                </div>
            </div>
        </div>
    </div>
</article>
@endsection
