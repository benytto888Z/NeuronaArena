<?php


namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Http\Requests\Auth\RegisterRequest;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    // =========================================================
    // REGISTER
    // =========================================================
    public function register(RegisterRequest $request): JsonResponse
    {
        $user = User::create([
            'name'     => $request->name,
            'email'    => $request->email,
            'password' => Hash::make($request->password),
            'role'     => 'user', // Toujours 'user' à l'inscription
        ]);

        $token = $user->createToken('neurona-arena-token')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Compte créé avec succès !',
            'data'    => [
                'user'  => $this->formatUser($user),
                'token' => $token,
            ],
        ], 201);
    }

    // =========================================================
    // LOGIN
    // =========================================================
    public function login(LoginRequest $request): JsonResponse
    {
        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Email ou mot de passe incorrect.',
            ], 401);
        }

        if (!$user->is_active) {
            return response()->json([
                'success' => false,
                'message' => 'Votre compte a été désactivé. Contactez l\'administrateur.',
            ], 403);
        }

        // Mettre à jour last_login_at
        $user->update(['last_login_at' => now()]);

        // Révoquer les anciens tokens et créer un nouveau
        $user->tokens()->delete();
        $token = $user->createToken('neurona-arena-token')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Connexion réussie !',
            'data'    => [
                'user'  => $this->formatUser($user),
                'token' => $token,
            ],
        ]);
    }

    // =========================================================
    // LOGOUT
    // =========================================================
    public function logout(Request $request): JsonResponse
    {
        $token = $request->bearerToken();

        if ($token) {
            $personalAccessToken = \Laravel\Sanctum\PersonalAccessToken::findToken($token);
            if ($personalAccessToken) {
                $personalAccessToken->delete();
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'Déconnexion réussie.',
        ]);
    }

    // =========================================================
    // PROFIL UTILISATEUR CONNECTÉ
    // =========================================================
    public function user(Request $request): JsonResponse
    {
        $user = $request->user()->load([]);

        return response()->json([
            'success' => true,
            'data'    => [
                'user'  => $this->formatUser($user),
                'stats' => $user->dashboard_stats,
            ],
        ]);
    }

    // =========================================================
    // MISE À JOUR PROFIL
    // =========================================================
    public function updateProfile(Request $request): JsonResponse
    {
        $request->validate([
            'name'     => 'sometimes|string|max:255',
            'password' => 'sometimes|string|min:8|confirmed',
        ]);

        $user = $request->user();
        $data = [];

        if ($request->has('name')) {
            $data['name'] = $request->name;
        }

        if ($request->has('password')) {
            $data['password'] = Hash::make($request->password);
        }

        $user->update($data);

        return response()->json([
            'success' => true,
            'message' => 'Profil mis à jour.',
            'data'    => ['user' => $this->formatUser($user)],
        ]);
    }

    // =========================================================
    // HELPER FORMAT USER
    // =========================================================
    private function formatUser(User $user): array
    {
        return [
            'id'            => $user->id,
            'name'          => $user->name,
            'email'         => $user->email,
            'role'          => $user->role,
            'is_superadmin' => $user->role === 'superadmin',
            'is_active'     => $user->is_active,
            'avatar'        => $user->avatar,
            'last_login_at' => $user->last_login_at?->toIso8601String(),
            'created_at'    => $user->created_at->toIso8601String(),
        ];
    }
}