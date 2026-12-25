<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Notification;
use Tests\TestCase;

class PasswordResetTest extends TestCase
{
    use RefreshDatabase;

    public function test_reset_password_link_screen_can_be_rendered()
    {
        $response = $this->get('/forgot-password');

        $response->assertStatus(200);
    }

    public function test_reset_password_link_can_be_requested()
    {
        Notification::fake();

        $user = User::factory()->create();

        $this->post('/forgot-password', ['email' => $user->email]);

        Notification::assertSentTo($user, ResetPassword::class);
    }

    public function test_reset_password_screen_can_be_rendered()
    {
        Notification::fake();

        $user = User::factory()->create();

        $this->post('/forgot-password', ['email' => $user->email]);

        Notification::assertSentTo($user, ResetPassword::class, function ($notification) {
            $response = $this->get('/reset-password/'.$notification->token);

            $response->assertStatus(200);

            return true;
        });
    }

    public function test_password_can_be_reset_with_valid_token()
    {
        Notification::fake();

        $user = User::factory()->create();

        $this->post('/forgot-password', ['email' => $user->email]);

        Notification::assertSentTo($user, ResetPassword::class, function ($notification) use ($user) {
            $response = $this->post('/reset-password', [
                'token' => $notification->token,
                'email' => $user->email,
                'password' => 'password',
                'password_confirmation' => 'password',
            ]);

            $response->assertSessionHasNoErrors();

            return true;
        });
    }

    /**
     * @dataProvider publicOrigins
     */
    public function test_screens_and_reset_mail_use_the_origin_the_visitor_opened($request_origin, $headers, $public_origin)
    {
        $response = $this->withHeaders($headers)->get("$request_origin/forgot-password");

        $response->assertStatus(200);
        $response->assertSee("action=\"$public_origin/forgot-password\"", false);
        $this->assertStringContainsString("$public_origin/reset-password/", $this->sentResetMail($request_origin, $headers));
    }

    public function publicOrigins()
    {
        $worker = 'https://bookstore.starlight-tree.workers.dev';
        $cloud_run = 'https://bookstore-mdvhutkdtq-an.a.run.app';

        return [
            'Worker 経由' => [$cloud_run, ['X-Forwarded-Host' => 'bookstore.starlight-tree.workers.dev'], $worker],
            'Cloud Run の URL を直接' => [$cloud_run, [], $cloud_run],
            'ローカル' => ['http://localhost', [], 'http://localhost'],
        ];
    }

    /**
     * @dataProvider forgedHosts
     */
    public function test_reset_mail_ignores_a_forged_forwarded_host($forged_host)
    {
        $cloud_run = 'https://bookstore-mdvhutkdtq-an.a.run.app';

        $mail = $this->sentResetMail($cloud_run, ['X-Forwarded-Host' => $forged_host]);

        $this->assertStringNotContainsString('evil.example', $mail);
        $this->assertStringContainsString("$cloud_run/reset-password/", $mail);
    }

    public function forgedHosts()
    {
        return [
            '別のホスト' => ['evil.example'],
            '許したホストの前に並べる' => ['evil.example, bookstore.starlight-tree.workers.dev'],
            '許したホストで始まる別のホスト' => ['bookstore.starlight-tree.workers.dev.evil.example'],
        ];
    }

    // 再設定を申し込み、実際に送られたメールの本文（テストでは配列にたまる）を返す
    private function sentResetMail($origin, $headers)
    {
        config(['mail.from.address' => 'shop@example.com']); // .env の値に頼らない（空だと、メールを作れず 500 になる）
        $user = User::factory()->create();

        $this->withHeaders($headers)->post("$origin/forgot-password", ['email' => $user->email])
            ->assertRedirect()
            ->assertSessionHasNoErrors();

        return app('mailer')->getSymfonyTransport()->messages()->last()->getOriginalMessage()->getTextBody();
    }
}
