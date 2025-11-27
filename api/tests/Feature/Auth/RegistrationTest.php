<?php

test('new users can register', function () {
    $response = $this->post('/api/signup', [
        'name' => 'Test User',
        'email' => 'test@example.com',
        'password' => 'password',
        'password_confirmation' => 'password',
    ]);

    $response->assertStatus(201)
             ->assertJsonStructure([
                 'message',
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
