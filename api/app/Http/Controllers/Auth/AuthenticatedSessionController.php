<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Tymon\JWTAuth\Facades\JWTAuth;
use Tymon\JWTAuth\Exceptions\JWTException;

class AuthenticatedSessionController extends Controller
{
    /**
     * Handle an incoming authentication request.
     */
    public function store(LoginRequest $request): JsonResponse
    {
       try{
        $request->authenticate();

        $user = $request->user();

        // Check if email is verified
        if (!$user->hasVerifiedEmail()) {
            return response()->json([
                'message' => 'Please verify your email address before logging in.',
                'errors' => ['email' => 'Email not verified.']
            ], 403);
        }

        $token = JWTAuth::fromUser($user);

        return response()->json([
            'token' => $token,
            'user' => $user
        ]);

       } catch(\Illuminate\Validation\ValidationException $e){
        return response()->json([
            'message' => 'The provided credentials are incorrect.',
            'errors' => $e->errors()
        ], 422);
       } catch(JWTException $e){
        return response()->json([
            'message' => 'Could not create token.',
            'errors' => [$e->getMessage()]
        ], 500);
       }

    }

    /**
     * Destroy an authenticated session.
     */
    public function destroy(Request $request): JsonResponse
    {
        try {
            JWTAuth::invalidate(JWTAuth::getToken());
            return response()->json([
                'message' => 'Logged out successfully.'
            ]);
        } catch (JWTException $e) {
            return response()->json([
                'message' => 'Failed to logout.',
                'errors' => [$e->getMessage()]
            ], 500);
        }
    }

    /**
     * Refresh a token.
     */
    public function refresh(): JsonResponse
    {
        try {
            $token = JWTAuth::refresh(JWTAuth::getToken());
            return response()->json([
                'token' => $token
            ]);
        } catch (JWTException $e) {
            return response()->json([
                'message' => 'Could not refresh token.',
                'errors' => [$e->getMessage()]
            ], 401);
        }
    }
}
