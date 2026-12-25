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

    public function test_migrate_lowercases_the_emails_saved_before()
    {
        $this->insertUsers(['Taro@Example.com', 'hanako@example.com']);

        $this->runLowercaseMigration();

        $this->assertSame(['hanako@example.com', 'taro@example.com'], DB::table('users')->orderBy('email')->pluck('email')->all());
    }

    public function test_migrate_changes_nothing_when_lowercased_emails_would_collide()
    {
        $emails = ['Hanako@Example.com', 'Taro@Example.com', 'taro@example.com'];
        $this->insertUsers($emails);

        try {
            $this->runLowercaseMigration();
            $this->fail('重複があるのに、止まらなかった');
        } catch (\RuntimeException $e) {
            $this->assertStringContainsString('2 件', $e->getMessage());
            $this->assertStringNotContainsStringIgnoringCase('example.com', $e->getMessage());
        }

        $this->assertEqualsCanonicalizing($emails, DB::table('users')->pluck('email')->all());
    }

    // 小文字にそろえる前に登録された行。モデルを通すと小文字になるので、直接入れる
    private function insertUsers($emails)
    {
        foreach ($emails as $email) {
            DB::table('users')->insert(['name' => 'test', 'email' => $email, 'password' => 'x']);
        }
    }

    private function runLowercaseMigration()
    {
        DB::table('migrations')->where('migration', 'like', '%_lowercase_user_emails')->delete();
        $this->artisan('migrate', ['--force' => true])->assertSuccessful();
    }
}
