@props(['status'])

@if ($status)
    <p {{ $attributes->merge(['class' => 'auth-page__status']) }}>{{ $status }}</p>
@endif
