<?php
// app/Http/Middleware/IsSuperAdmin.php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class IsSuperAdmin
{
    public function handle(Request $request, Closure $next): Response
    {
        if (!$request->user() || $request->user()->role !== 'superadmin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès refusé. Droits SuperAdmin requis.',
            ], 403);
        }

        return $next($request);
    }
}