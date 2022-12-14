@extends('layouts.main')

@section('title',$info->name)

@section('content')
<article>
    <div class="information-detail">
        <x-headline title="{{ $info->name }}" />
        <div class="information-detail__header">
            <time>更新日：{{ date('Y.m.d', strtotime($info->update_date)) }}</time>
            <x-sns-share title="{{ $info->name }}" link="{{ url()->current() }}" />
        </div>
        <div class="information-detail__text">
            {!! $info->value !!}
        </div>
    </div>
</article>
@endsection
