<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

/**
 * デモ用アカウントの名前・メール・パスワードの変更と退会を止める。
 * 見る人が試して壊すと、次の人がログインできなくなるため。
 */
class BlockDemoUserChanges
{
    public function handle(Request $request, Closure $next)
    {
        if ($request->user()?->isDemo()) {
            abort(403, 'デモ用のアカウントは、変更や退会ができません。');
        }

        return $next($request);
    }
}
