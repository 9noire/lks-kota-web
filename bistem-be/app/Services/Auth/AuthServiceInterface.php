<?php

namespace App\Services\Auth;

use App\Models\User;

interface AuthServiceInterface
{
    public function register(array $data): User;
    public function login(array $credentials): string;
    public function loginWithRole(array $credentials, string $role): string;
    public function logout(): void;
    public function me(): ?User;
}