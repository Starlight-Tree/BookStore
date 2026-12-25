<article>
    <div class="information-detail">
        <x-headline title="{{ $item->name }}" />
        <div class="information-detail__header">
            <time>更新日：{{ date('Y.m.d', strtotime($item->update_date)) }}</time>
            <x-sns-share title="{{ $item->name }}" link="{{ url()->current() }}" />
        </div>
        <div class="information-detail__text">
            {{ $text }}
        </div>
@isset($back_url)
        <div class="information-detail__button">
            <ul>
                <li><a href="{{ $back_url }}">{{ $back_label }}</a></li>
            </ul>
        </div>
@endisset
    </div>
</article>
