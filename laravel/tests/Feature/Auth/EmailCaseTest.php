<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Notification;
use Tests\TestCase;

// メールアドレスの大文字と小文字だけが違っても、同じ会員として扱う
class EmailCaseTest extends TestCase
{
    use RefreshDatabase;

    private function register($email)
    {
        return $this->post('/register', [
            'name' => 'Taro',
            'email' => $email,
            'password' => 'password',
            'password_confirmation' => 'password',
        ]);
    }

    public function test_registered_email_is_saved_in_lowercase_and_can_sign_in_with_any_case()
    {
        $this->register('Taro@Example.com')->assertSessionHasNoErrors();
        $this->assertDatabaseHas('users', ['email' => 'taro@example.com']);

        foreach (['taro@example.com', 'TARO@example.com'] as $email) {
            $this->post('/logout');
            $this->post('/login', ['email' => $email, 'password' => 'password'])->assertSessionHasNoErrors();
            $this->assertAuthenticated();
        }
    }

    public function test_the_same_email_in_another_case_can_not_register_twice()
    {
        User::factory()->create(['email' => 'taro@example.com']);

        $this->register('Taro@Example.com')->assertSessionHasErrors('email');

        $this->assertSame(1, User::count());
    }

    public function test_password_can_be_reset_with_any_case()
    {
        Notification::fake();
        $user = User::factory()->create(['email' => 'taro@example.com']);

        $this->post('/forgot-password', ['email' => 'Taro@Example.com'])->assertSessionHasNoErrors();

        $token = Notification::sent($user, ResetPassword::class)->sole()->token;
        $this->post('/reset-password', [
            'token' => $token,
            'email' => 'TARO@example.com',
            'password' => 'new-password',
            'password_confirmation' => 'new-password',
        ])->assertSessionHasNoErrors();
        $this->assertTrue(Hash::check('new-password', $user->fresh()->password));
    }

    public function test_profile_email_is_saved_in_lowercase_and_checked_for_duplicates()
    {
        User::factory()->create(['email' => 'hanako@example.com']);
        $user = User::factory()->create(['email' => 'taro@example.com']);

        $this->actingAs($user)->patch('/profile', ['name' => 'Taro', 'email' => 'Hanako@Example.com'])
            ->assertSessionHasErrors('email');

        // 表記を変えただけなら、確認済みのまま
        $this->patch('/profile', ['name' => 'Taro', 'email' => 'Taro@Example.com'])->assertSessionHasNoErrors();
        $this->assertSame('taro@example.com', $user->fresh()->email);
        $this->assertNotNull($user->fresh()->email_verified_at);

        $this->patch('/profile', ['name' => 'Taro', 'email' => 'Jiro@Example.com'])->assertSessionHasNoErrors();
        $this->assertSame('jiro@example.com', $user->fresh()->email);
    }
}
