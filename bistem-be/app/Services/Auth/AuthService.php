<?php

namespace App\Services\Auth;

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Tymon\JWTAuth\Facades\JWTAuth;

class AuthService implements AuthServiceInterface
{
    // ----------------------------
    // REGISTER
    // ----------------------------
    public function register(array $data): User
    {
        return User::create([
            'name'     => $data['name'],
            'email'    => $data['email'],
            'password' => Hash::make($data['password']),
            'role'     => $data['role'] ?? 'user',
        ]);
    }

    // ----------------------------
    // LOGIN BIASA
    // ----------------------------
    public function login(array $credentials): string
    {
        if (!$token = JWTAuth::attempt($credentials)) {
            throw new \Exception('Email atau password salah');
        }

        return $token;
    }

    // ----------------------------
    // LOGIN SESUAI ROLE
    // ----------------------------
    public function loginWithRole(array $credentials, string $role): string
    {
        $user = User::where('email', $credentials['email'])
                    ->where('role', $role)
                    ->first();

        if (!$user || !Hash::check($credentials['password'], $user->password)) {
            throw new \Exception("Email atau password salah atau bukan $role");
        }

        // generate JWT token untuk user ini
        return JWTAuth::fromUser($user);
    }

    // ----------------------------
    // LOGOUT
    // ----------------------------
    public function logout(): void
    {
        // Ambil token dari request saat ini dan invalidate
        JWTAuth::parseToken()->invalidate();
    }

    // ----------------------------
    // ME
    // ----------------------------
    public function me(): ?User
    {
        return JWTAuth::parseToken()->authenticate();
    }
}