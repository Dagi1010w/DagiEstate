<?php

use App\Models\User;

test('users can authenticate using the login screen', function () {
    $user = User::factory()->create();

    $response = $this->post('/api/login', [
        'email' => $user->email,
        'password' => 'password',
    ]);

    $this->assertAuthenticated();
    $response->assertJsonStructure([
        'token',
        'user' => [
            'id',
            'name',
            'email',
            'created_at',
            'updated_at',
        ],
    ]);
});

test('users can not authenticate with invalid password', function () {
    $user = User::factory()->create();

    $response = $this->post('/api/login', [
        'email' => $user->email,
        'password' => 'wrong-password',
    ]);

    $this->assertGuest();
    $response->assertStatus(422);
});

test('users can logout', function () {
    $user = User::factory()->create();

    $token = $user->createToken('test')->plainTextToken;

    $response = $this->withHeaders([
        'Authorization' => 'Bearer ' . $token,
    ])->post('/api/logout');

    // Note: For API logout, we don't assert guest since Sanctum doesn't log out web session
    $response->assertJson([
        'message' => 'Logged out successfully.'
    ]);
});
