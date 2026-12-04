<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class HeaderTest extends TestCase
{
    use RefreshDatabase;

    public function test_login_and_register_use_the_simple_header()
    {
        foreach (['/login', '/register', '/forgot-password'] as $path) {
            $response = $this->get($path);

            $response->assertOk();
            $response->assertSee('class="hd-simple"', false);
            $response->assertDontSee('hd-global', false);
            $response->assertDontSee('hd-search', false);
        }
    }

    public function test_top_page_keeps_the_full_header_with_the_taglines()
    {
        $this->seed();

        $response = $this->get('/');

        $response->assertOk();
        $response->assertSee('hd-global', false);
        $response->assertSee('本との出会いを、夜空の星のように');
        $response->assertSee('すべてダミーデータです');
        $response->assertDontSee('hd--compact', false);
    }

    public function test_other_pages_use_the_compact_header_and_keep_the_dummy_data_notice()
    {
        $response = $this->get('/company/contact');

        $response->assertOk();
        $response->assertSee('hd--compact', false);
        $response->assertDontSee('本との出会いを、夜空の星のように');
        $response->assertSee('すべてダミーデータです');
    }

    public function test_guest_sees_login_and_register_links()
    {
        $response = $this->get('/company/contact');

        $response->assertSee('ログイン');
        $response->assertSee('会員登録');
        $response->assertDontSee('ログアウト');
    }

    public function test_member_sees_the_name_a_profile_link_and_logout()
    {
        $user = User::factory()->create(['name' => 'Hanako']);

        $response = $this->actingAs($user)->get('/company/contact');

        $response->assertSee('Hanako さん');
        $response->assertSee(route('profile.edit'), false);
        $response->assertSee('ログアウト');
        $response->assertDontSee('会員登録');
    }
}
