<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class DemoUserTest extends TestCase
{
    use RefreshDatabase;

    private function demoUser(): User
    {
        return User::factory()->create([
            'name' => 'Demo User',
            'email' => User::DEMO_EMAIL,
        ]);
    }

    public function test_demo_user_is_recognized_by_email()
    {
        $this->assertTrue($this->demoUser()->isDemo());
        $this->assertFalse(User::factory()->create()->isDemo());
    }

    public function test_demo_user_sees_a_notice_instead_of_the_forms()
    {
        $response = $this->actingAs($this->demoUser())->get('/profile');

        $response->assertOk();
        $response->assertSee('デモ用のアカウントです');
        $response->assertDontSee('name="current_password"', false);
        $response->assertDontSee('confirm-user-deletion', false);
    }

    public function test_demo_user_cannot_change_name_or_email()
    {
        $user = $this->demoUser();

        $this->actingAs($user)
            ->patch('/profile', ['name' => 'Changed', 'email' => 'changed@example.com'])
            ->assertForbidden();

        $user->refresh();
        $this->assertSame('Demo User', $user->name);
        $this->assertSame(User::DEMO_EMAIL, $user->email);
    }

    public function test_demo_user_cannot_change_the_password()
    {
        $user = $this->demoUser();

        $this->actingAs($user)
            ->put('/password', [
                'current_password' => 'password',
                'password' => 'new-password',
                'password_confirmation' => 'new-password',
            ])
            ->assertForbidden();

        $this->assertTrue(Hash::check('password', $user->refresh()->password));
    }

    public function test_demo_user_cannot_delete_the_account()
    {
        $user = $this->demoUser();

        $this->actingAs($user)
            ->delete('/profile', ['password' => 'password'])
            ->assertForbidden();

        $this->assertNotNull($user->fresh());
    }

    public function test_demo_user_can_still_log_in_and_out()
    {
        $user = $this->demoUser();

        $this->post('/login', ['email' => $user->email, 'password' => 'password'])
            ->assertRedirect();
        $this->assertAuthenticatedAs($user);

        $this->post('/logout');
        $this->assertGuest();
    }
}
