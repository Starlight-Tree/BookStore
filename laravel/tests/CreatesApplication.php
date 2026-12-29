<?php

namespace Tests;

use Illuminate\Contracts\Console\Kernel;

trait CreatesApplication
{
    /**
     * Creates the application.
     *
     * @return \Illuminate\Foundation\Application
     */
    public function createApplication()
    {
        $app = require __DIR__.'/../bootstrap/app.php';

        $app->make(Kernel::class)->bootstrap();

        // RefreshDatabase は、繋いだ DB の表を全部消して作り直す。開発コンテナからは開発用の DB（postgres）にも届くので、
        // テスト用の DB のほかは、触る前に止める。DATABASE_URL や設定のキャッシュで接続先が替わっても効くよう、決まった後の値を見る
        $host = $app['db']->connection()->getConfig('host');
        if (! in_array($host, ['test-db', '127.0.0.1', 'localhost'], true)) {
            throw new \RuntimeException("テストを止めました。DB のホストが「{$host}」です。test-db・127.0.0.1・localhost のときだけ流します。");
        }

        return $app;
    }
}
