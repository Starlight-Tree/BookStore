<?php

namespace Tests\Feature;

use App\Models\Book;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class MigrationTest extends TestCase
{
    use RefreshDatabase;

    // ローカルの postgres は、最初の起動で initdb/ の SQL を読み込む。表はあるが、migrations の記録と contacts は無い
    public function test_migrate_adds_contacts_to_a_database_loaded_from_initdb()
    {
        $book = Book::factory()->create();
        Schema::drop('contacts');
        DB::table('migrations')->delete();

        $this->artisan('migrate', ['--force' => true])->assertSuccessful();

        $this->assertTrue(Schema::hasTable('contacts'));
        $this->assertModelExists($book);
    }
}
