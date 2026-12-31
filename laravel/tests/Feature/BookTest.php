<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use App\Consts\BookConsts;
use App\Models\Author;
use App\Models\Book;
use App\Models\Opus;
use Tests\TestCase;

class BookTest extends TestCase
{
    use RefreshDatabase;
    /**
     * A basic test example.
     *
     * @return void
     */
    public function setUp(): void
    {
        parent::setUp();
        $this->seed();
    }

    public function test_book_index()
    {
        $response = $this->get('/book');
        $response->assertStatus(200);
    }

    public function test_book_detail_exists()
    {
        $book = Book::first();
        $response = $this->get("/book/$book->book_no");
        $response->assertStatus(200);
    }

    public function test_book_detail_not_exists()
    {
        $response = $this->get('/book/-1');
        $response->assertStatus(404);
    }

    public function test_book_new_release()
    {
        $response = $this->get('/book/new-release');
        $response->assertStatus(200);
    }

    public function test_book_index_keeps_search_conditions_across_pages()
    {
        // 価格が同じ本を、書名・著者名のどちらかに語を含む形で 70 冊。対象外の本はシーダーが入れている
        $author = Author::factory()->create(['name' => '星野ページ太郎']);
        $books = Book::factory()->count(70)->create([
            'name' => 'ページ送りの本',
            'price' => 2000,
            'release_date' => now()->subDay(),
        ]);
        foreach ($books as $book) {
            Opus::factory()->create(['book_no' => $book->book_no, 'author_no' => $author->author_no]);
        }

        $conditions = ['keyword' => 'ページ送り 星野', 'order_rule' => 'price_asc', 'limit' => '20'];
        $url = '/book?' . http_build_query($conditions);
        $found = [];
        foreach ([20, 20, 20, 10] as $index => $count) {
            $response = $this->get($url);
            $response->assertStatus(200);
            $list = $response->viewData('books');
            $this->assertSame(70, $list->total());
            $this->assertCount($count, $list);
            $found = array_merge($found, $list->pluck('book_no')->all());

            // 画面に出ている「次の番号」のリンクを、そのまま開く
            $next = $index + 2;
            if ($next <= 4) {
                $this->assertSame(1, preg_match("/<a href=\"([^\"]+)\">$next<\/a>/", $response->getContent(), $link));
                $url = html_entity_decode($link[1]);
                parse_str(parse_url($url, PHP_URL_QUERY), $query);
                $this->assertEquals($conditions + ['page' => $next], $query);
            }
        }
        $this->assertEqualsCanonicalizing($books->pluck('book_no')->all(), $found);
    }

    /**
     * @dataProvider orderRules
     */
    public function test_book_index_shows_each_book_once_when_order_values_tie($order_rule)
    {
        // 名前・価格・発売日がすべて同じ本。並び順は、書籍番号で決まる
        Book::query()->delete();
        Book::factory()->count(300)->create([
            'name' => '同じ名前の本',
            'price' => 2000,
            'release_date' => now()->subDay(),
        ]);

        $found = [];
        for ($page = 1; $page <= 5; $page++) {
            $books = $this->get("/book?order_rule=$order_rule&limit=60&page=$page")->viewData('books');
            $found = array_merge($found, $books->pluck('book_no')->all());
        }
        $this->assertCount(300, array_unique($found));
    }

    public function orderRules()
    {
        return array_map(fn ($key) => [$key], array_keys(BookConsts::ORDER_RULES));
    }

    public function test_book_new_release_shows_each_book_once_when_release_dates_tie()
    {
        // 今月の同じ日に発売する本。並び順は、書籍番号で決まる
        Book::query()->delete();
        Book::factory()->count(100)->create(['release_date' => now()->startOfMonth()]);

        $found = [];
        for ($page = 1; $page <= 20; $page++) {
            $books = $this->get("/book/new-release?page=$page")->viewData('books');
            $found = array_merge($found, $books->pluck('book_no')->all());
        }
        $this->assertCount(100, array_unique($found));
    }

    public function test_book_index_searches_by_keyword_zero()
    {
        Book::query()->delete();
        Book::factory()->create(['name' => '0 から学ぶ本', 'release_date' => now()->subDay()]);
        Book::factory()->create(['name' => 'はじめて学ぶ本', 'release_date' => now()->subDay()]);

        foreach (['0', '0 学ぶ'] as $keyword) {
            $books = $this->get('/book?' . http_build_query(['keyword' => $keyword]))->viewData('books');
            $this->assertSame(['0 から学ぶ本'], $books->pluck('name')->all());
        }
    }

    /**
     * @dataProvider limitQueries
     */
    public function test_book_index_checks_the_radio_button_of_the_current_limit($query, $checked)
    {
        $html = $this->get("/book?$query")->getContent();

        preg_match_all('/<input type="radio" name="limit"[^>]* value="(\d+)"[^>]* checked/', $html, $radios);
        $this->assertSame($checked, $radios[1]);
    }

    public function limitQueries()
    {
        return [
            ['', ['30']],
            ['limit=', ['30']], // 検索フォームは、件数を選んでいないとき、空の limit を送る
            ['limit=30', ['30']],
            ['limit=60', ['60']],
            ['limit=120', ['120']],
            ['limit=45', []],
            ['limit=abc', []],
        ];
    }

    /**
     * @dataProvider unexpectedQueries
     */
    public function test_book_index_ignores_unexpected_query_values($query)
    {
        $all = $this->get('/book')->viewData('books')->total();

        $response = $this->get("/book?$query");

        $response->assertStatus(200);
        $this->assertSame($all, $response->viewData('books')->total());
    }

    public function unexpectedQueries()
    {
        return array_map(fn ($query) => [$query], [
            'series=abc', 'genre=x', 'series=99999999999',
            'keyword[]=a', 'name[]=a', 'author[]=a', 'isbn[]=1', 'series[]=1', 'genre[]=1', 'limit[]=60', 'order_rule[]=a',
            'keyword=%FF', // UTF-8 でないバイト列
        ]);
    }

    public function test_detail_pages_return_404_for_numbers_beyond_integer()
    {
        foreach (['book', 'news', 'blog'] as $path) {
            $this->get("/$path/99999999999")->assertStatus(404);
            $this->get("/$path/2147483648")->assertStatus(404);
        }
    }
}
