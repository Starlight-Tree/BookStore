<?php

namespace Tests\Feature;

use App\Models\Contact;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ContactTest extends TestCase
{
    use RefreshDatabase;

    private function inputs(array $override = []): array
    {
        return array_merge([
            'name' => '星野 太郎',
            'phone' => '',
            'email' => 'taro@example.com',
            'email-confirm' => 'taro@example.com',
            'title' => '在庫について',
            'text' => "1行目\n2行目",
        ], $override);
    }

    public function test_contact_form_is_displayed()
    {
        $this->get('/company/contact')->assertStatus(200)->assertSee('お問い合わせフォーム');
    }

    public function test_check_shows_the_inputs()
    {
        $response = $this->post('/company/check', $this->inputs());

        $response->assertStatus(200)->assertSee('在庫について')->assertSee('taro@example.com');
    }

    public function test_check_requires_the_fields_and_a_matching_email()
    {
        $response = $this->post('/company/check', $this->inputs(['name' => '', 'email-confirm' => 'other@example.com']));

        $response->assertStatus(422)->assertSee('お問い合わせフォーム');
        $this->assertSame(['name', 'email-confirm'], $response->viewData('errors')->keys());
    }

    // 本番のセッションは Cookie に入り、ブラウザーは 4096 バイトを超える Cookie を捨てる
    public function test_long_text_and_errors_stay_on_the_screen_with_cookie_sessions()
    {
        config(['session.driver' => 'cookie']);
        $text = str_repeat('星明かりの本', 833) . '本棚'; // 5000 文字

        $response = $this->post('/company/check', $this->inputs(['text' => $text, 'email-confirm' => 'taro@example.con']));

        $this->assertCookiesFitInBrowser($response);
        $response->assertSee('一致しません')
            ->assertSee('value="taro@example.con"', false)
            ->assertSee("name=\"text\">$text</textarea>", false);
    }

    public function test_long_text_is_saved_without_going_into_the_session()
    {
        config(['session.driver' => 'cookie']);
        $text = str_repeat('星明かりの本', 833) . '本棚';

        $check = $this->post('/company/check', $this->inputs(['text' => $text]));
        $check->assertStatus(200)->assertSee($text);
        $this->assertCookiesFitInBrowser($check);

        $send = $this->post('/company/send', $this->inputs(['text' => $text]));
        $send->assertStatus(200)->assertSee('受け付けました');
        $this->assertCookiesFitInBrowser($send);
        $this->assertSame($text, Contact::sole()->text);
    }

    public function test_send_shows_the_form_again_when_the_inputs_are_invalid()
    {
        $response = $this->post('/company/send', $this->inputs(['title' => '', 'text' => ['配列']]));

        $response->assertStatus(422)->assertSee('お問い合わせフォーム')->assertSee('value="星野 太郎"', false);
        $this->assertSame(0, Contact::count());
    }

    private function assertCookiesFitInBrowser($response)
    {
        $cookies = $response->headers->getCookies();
        $this->assertNotEmpty($cookies);
        foreach ($cookies as $cookie) {
            $this->assertLessThanOrEqual(4096, strlen((string) $cookie), $cookie->getName());
        }
    }

    public function test_check_escapes_html_in_the_text()
    {
        $response = $this->post('/company/check', $this->inputs(['text' => '<script>alert(1)</script>']));

        $response->assertStatus(200)->assertDontSee('<script>alert(1)</script>', false);
    }

    public function test_send_saves_the_contact_even_without_a_phone_number()
    {
        $this->post('/company/send', $this->inputs())->assertStatus(200)->assertSee('受け付けました');

        $this->assertDatabaseHas('contacts', ['email' => 'taro@example.com', 'phone' => '']);
        $this->assertSame(1, Contact::count());
    }

    public function test_send_is_post_only()
    {
        $this->get('/company/send')->assertStatus(405);
    }
}
