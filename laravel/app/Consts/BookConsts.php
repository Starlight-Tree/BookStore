<?php

namespace App\Consts;

class BookConsts
{
    // 本の一覧の並び順。キーは URL の order_rule の値、並びは画面の選択肢の順
    public const ORDER_RULES = [
        'release_date_desc' => ['label' => '出版年月日の新しい順', 'column' => 'release_date', 'direction' => 'desc'],
        'release_date_asc' => ['label' => '出版年月日の古い順', 'column' => 'release_date', 'direction' => 'asc'],
        'price_asc' => ['label' => '価格の安い順', 'column' => 'price', 'direction' => 'asc'],
        'price_desc' => ['label' => '価格の高い順', 'column' => 'price', 'direction' => 'desc'],
        'name_asc' => ['label' => 'タイトル順', 'column' => 'name', 'direction' => 'asc'],
    ];
    public const DEFAULT_ORDER_RULE = 'release_date_desc';

    // URL から来る値なので、文字列でないもの・知らないキーは既定の並び順にする
    public static function orderRule($key): array
    {
        return self::ORDER_RULES[is_string($key) ? $key : self::DEFAULT_ORDER_RULE]
            ?? self::ORDER_RULES[self::DEFAULT_ORDER_RULE];
    }
}
