<?php

namespace App\Library;

class HondanaImage
{
    /**
     * 本の画像・バナーは HONDANA（hondana/）が配る。DB には相対パスだけがあるので、先頭に付けるホストを返す。
     * SQL には必ずバインドで渡す（selectRaw('CONCAT(?, image) ...', [HondanaImage::host()])）。
     */
    public static function host(): string
    {
        return config('app.hondana_url') ?? url('') . ':81';
    }
}
