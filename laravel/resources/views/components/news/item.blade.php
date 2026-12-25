<li @if($news_item->category=='お知らせ') class="information__title--category1" @endif
    @if($news_item->category=='特典情報') class="information__title--category2" @endif
@if($detail_route === 'blog.detail')
    @if($news_item->category=='ブログ') class="information__title--category3" @endif
@endif
    >
    <a href="{{ route($detail_route,['news_no' => $news_item->news_no ])}}">
        <span>{{ $news_item->category }}</span>
        <time>{{ date('Y.m.d', strtotime($news_item->public_date)) }}</time>
        <p>{{ $news_item->name }}</p>
    </a>
</li>
