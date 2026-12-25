<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Middleware\TrustProxies as Middleware;
use Illuminate\Http\Request;

class TrustProxies extends Middleware
{
    /**
     * The trusted proxies for this application.
     * Cloud Run の手前の経路（TLS を終わらせる）を信頼する。これが無いと url() が http:// になる。
     *
     * @var array|string|null
     */
    protected $proxies = '*';

    /**
     * The headers that should be used to detect proxies.
     *
     * @var int
     */
    protected $headers = Request::HEADER_X_FORWARDED_FOR | Request::HEADER_X_FORWARDED_HOST | Request::HEADER_X_FORWARDED_PORT | Request::HEADER_X_FORWARDED_PROTO | Request::HEADER_X_FORWARDED_AWS_ELB;

    public function handle(Request $request, Closure $next)
    {
        $this->dropUnknownForwardedHost($request);

        return parent::handle($request, $next);
    }

    /**
     * X-Forwarded-Host は、許したホスト名のときだけ使う。Cloud Run の URL には誰でも直接送れるので、
     * そのまま信頼すると、パスワード再設定のメールのリンク先を、送った人が決められてしまう。
     */
    private function dropUnknownForwardedHost(Request $request): void
    {
        $host = strtolower(trim(explode(',', $request->headers->get('X-Forwarded-Host', ''))[0]));

        if (in_array($host, config('app.trusted_forwarded_hosts'), true)) {
            $request->headers->set('X-Forwarded-Host', $host);
        } else {
            $request->headers->remove('X-Forwarded-Host');
        }
    }
}
