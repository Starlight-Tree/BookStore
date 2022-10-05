<header>
    <div id="Hd">
        <div class="hd-logo">
            <h1><a href="{{ route('index') }}"><img src="{{ asset('image/common/logo.png') }}" alt="" /></a></h1>
        </div>
        <div class="hd-global">
            <nav>
                <ul>
                    <li><a href="{{ route('index') }}">TOP</a></li>
                    <li><a href="{{ route('book.new-release') }}">新刊情報</a></li>
                    <li><a href="{{ route('book.index') }}">書籍情報</a></li>
                    <li><a href="{{ route('news.index') }}">お知らせ</a></li>
                </ul>
            </nav>
        </div>
        <div class="hd-search">
            <form action="{{ route('book.index') }}" method="get">
                <input type="hidden" name="search_menu" value="keyword">
                <input type="hidden" name="tab" value="3">
                <div class="hd-search__box">
                    <input class="hd-search__box--keyword" type="text" name="keyword" value="" id="" placeholder="書籍タイトル・著者名など入力">
                    <input class="hd-search__box--button" type="submit" id="" value="　">
                </div>
            </form>
        </div>
</header>
