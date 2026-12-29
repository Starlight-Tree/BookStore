<?php

// PHP の内蔵サーバー用のルーター（scripts/dev.sh が使う）。
// Apache の設定（docker/laravel/000-default.conf の Alias と、laravel/public/.htaccess）と同じ振り分けにする。

$public = realpath(__DIR__ . '/../laravel/public');
$images = realpath(__DIR__ . '/../hondana/httpdocs/web/img/uploads');

[$rawPath, $query] = array_pad(explode('?', $_SERVER['REQUEST_URI'], 2), 2, null);
$path = rawurldecode($rawPath);

// $root の中にあるものだけ、実際のパスを返す。無いものと、../ などで $root の外に出るものは null
$find = function (string $root, string $path): ?string {
    $target = realpath($root . $path);

    return $target !== false && str_starts_with($target . '/', $root . '/') ? $target : null;
};
$fail = function (int $status): void {
    http_response_code($status);
    header('Content-Type: text/plain');
    echo $status;
};
// 先頭の / を 1 つにそろえる（//example.com を、別のホストへの転送にしないため）
$redirect = function (string $to) use ($query): void {
    header('Location: /' . ltrim($to, '/') . ($query === null ? '' : '?' . $query), true, 301);
};

// 本・バナーの画像。DB には /web/img/uploads/... の相対パスだけがある（HondanaImage）
$prefix = '/web/img/uploads';
if (str_starts_with($path, $prefix . '/')) {
    $image = $find($images, substr($path, strlen($prefix)));
    if ($image === null || ! is_file($image)) {
        $fail(404);

        return true;
    }
    header('Content-Type: ' . mime_content_type($image));
    header('Content-Length: ' . filesize($image));
    readfile($image);

    return true;
}

// Apache は .htaccess・.htpasswd を見せない
if (str_starts_with(basename($path), '.ht')) {
    $fail(403);

    return true;
}

$target = $find($public, $path);
if ($target !== null && is_file($target)) {
    return false; // 内蔵サーバーが、そのまま配る
}
if ($target !== null && $target !== $public) {
    // フォルダー。/store は /store/ へ送り、index.html を配る。一覧は見せない
    if (! str_ends_with($path, '/')) {
        $redirect($rawPath . '/');

        return true;
    }
    if (is_file($target . '/index.html')) {
        return false;
    }
    $fail(403);

    return true;
}
if ($target === null && str_ends_with($path, '/')) {
    $redirect(rtrim($rawPath, '/'));

    return true;
}

// /store/xxx のように途中までフォルダーがある URL では、内蔵サーバーが SCRIPT_NAME を /store/index.html にする。
// そのままだと Laravel が /store を URL の始まりと見なして 404 にするので、いつも index.php にする
$_SERVER['SCRIPT_NAME'] = $_SERVER['PHP_SELF'] = '/index.php';
$_SERVER['SCRIPT_FILENAME'] = $public . '/index.php';
require $public . '/index.php';
