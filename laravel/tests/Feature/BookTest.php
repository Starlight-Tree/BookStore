<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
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

        $url = '/book?' . http_build_query([
            'keyword' => 'ページ送り 星野',
            'order_rule' => 'price_asc',
            'limit' => 30,
        ]);
        $found = [];
        foreach ([30, 30, 10] as $index => $count) {
            $response = $this->get($url);
            $response->assertStatus(200);
            $list = $response->viewData('books');
            $this->assertSame(70, $list->total());
            $this->assertCount($count, $list);
            $found = array_merge($found, $list->pluck('book_no')->all());

            // 画面に出ている「次の番号」のリンクを、そのまま開く
            $next = $index + 2;
            if ($next <= 3) {
                $this->assertSame(1, preg_match("/<a href=\"([^\"]+)\">$next<\/a>/", $response->getContent(), $link));
                $url = html_entity_decode($link[1]);
            }
        }
        $this->assertEqualsCanonicalizing($books->pluck('book_no')->all(), $found);
    }
}
