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
        $this->post('/company/check', $this->inputs(['name' => '', 'email-confirm' => 'other@example.com']))
            ->assertSessionHasErrors(['name', 'email-confirm']);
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
