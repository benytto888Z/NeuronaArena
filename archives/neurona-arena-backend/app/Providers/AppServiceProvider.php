<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use App\Services\MediaService;
use App\Services\DeepSeekService;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
            $this->app->singleton(MediaService::class, function ($app) {
            return new MediaService();
        });

        $this->app->singleton(DeepSeekService::class, function ($app) {
            return new DeepSeekService();
        });
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        //
    }
}
