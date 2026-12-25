<?php

namespace App\Library;

class HondanaImage
{
    /**
     * 本の画像・バナーの URL の先頭に付けるホスト。DB には /web/img/... だけがあり、空文字なら画面と同じホストから読む。
     */
    public static function host(): string
    {
        return config('app.hondana_url');
    }

    /**
     * 画像の URL を image として取り出す selectRaw の引数（式とバインド）。selectRaw(...HondanaImage::selectUrl('book.image')) と使う。
     * ホストは必ずバインドで渡す。PostgreSQL は型のないバインド値を CONCAT に渡せないので、CAST が要る。
     */
    public static function selectUrl(string $column): array
    {
        return ["CONCAT(CAST(? AS text), $column) as image", [self::host()]];
    }
}
