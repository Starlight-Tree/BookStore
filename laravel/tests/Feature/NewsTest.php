<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use App\Models\News;
use Tests\TestCase;

class NewsTest extends TestCase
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

    public function test_news_index()
    {
        $response = $this->get('/news');
        $response->assertStatus(200);
    }

    public function test_news_detail_exists()
    {
        $news = News::factory()->create();
        $response = $this->get("/news/$news->news_no");
        $response->assertStatus(200);
    }

    public function test_blog_post_opens_only_under_blog()
    {
        $news = News::factory()->create();
        $blog = News::factory()->blog()->create();

        $this->get("/blog/$blog->news_no")->assertStatus(200);
        $this->get("/news/$blog->news_no")->assertStatus(404);
        $this->get("/blog/$news->news_no")->assertStatus(404);
    }

    public function test_news_detail_not_exists()
    {
        $response = $this->get('/news/-1');
        $response->assertStatus(404);
    }
}
