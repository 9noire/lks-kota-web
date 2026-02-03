<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Services\Auth\AuthServiceInterface;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;


class AuthController extends Controller
{
    protected AuthServiceInterface $authService;

    public function __construct(AuthServiceInterface $authService)
    {
        $this->authService = $authService;
    }
    
    public function registerUser(Request $request)
    {
        $data = $request->validate([
            'name'     => 'required|string|max:100',
            'email'    => 'required|email|unique:users,email',
            'password' => 'required|min:6'
        ]);

        $data['role'] = 'user';
        $user = $this->authService->register($data);

        return response()->json([
            'message' => 'User registered successfully',
            'data'    => $user
        ], 201);
    }

    public function registerAdmin(Request $request)
    {
        $data = $request->validate([
            'name'     => 'required|string|max:100',
            'email'    => 'required|email|unique:users,email',
            'password' => 'required|min:6'
        ]);

        $data['role'] = 'admin';
        $user = $this->authService->register($data);

        return response()->json([
            'message' => 'Admin registered successfully',
            'data'    => $user
        ], 201);
    }

    public function loginUser(Request $request)
    {
        $credentials = $request->validate([
            'email'    => 'required|email',
            'password' => 'required|string'
        ]);

        return $this->authService->loginWithRole($credentials, 'user');
    }

    public function loginAdmin(Request $request)
    {
        $credentials = $request->validate([
            'email'    => 'required|email',
            'password' => 'required|string'
        ]);

        return $this->authService->loginWithRole($credentials, 'admin');
    }

    public function logout()
    {
        $this->authService->logout();

        return response()->json([
            'message' => 'Logout success'
        ]);
    }

    public function me()
    {
        return response()->json([
            'data' => $this->authService->me()
        ]);
    }
}