<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Tymon\JWTAuth\Facades\JWTAuth;

class RoleMiddleware
{
    public function handle(Request $request, Closure $next, $role)
    {
        try {
            $user = JWTAuth::parseToken()->authenticate();
        } catch (\Exception $e) {
            return response()->json(['message' => 'Token tidak valid'], 401);
        }

        if ($user->role !== $role) {
            return response()->json(['message' => 'Akses ditolak'], 403);
        }

        return $next($request);
    }
}