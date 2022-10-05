<div class="books__bibl">
    <div class="books__bibl--image">
        <p><a href="{{ route('book.detail',$book->book_no) }}"><img src="{{ $book->image }}" alt="{{ $book->name }}"></a></p>
    </div>
    <div class="books__bibl--title">
        <p><a href="{{ route('book.detail',$book->book_no) }}">{{ $book->name }}</a></p>
    </div>
    <div class="books__bibl--attribute">
        <ul>
            <li><span>発売日</span><span>{{ date('Y.m.d', strtotime($book->release_date)) }}</span></li>
            <li><span>価格</span><span>{{ number_format( $book->price * ( 1 + $sales_tax_late )) }}円</span></li>
        </ul>
    </div>
</div>
