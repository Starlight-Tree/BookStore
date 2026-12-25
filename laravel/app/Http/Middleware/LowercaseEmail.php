<?php

namespace App\Http\Middleware;

use Illuminate\Foundation\Http\Middleware\TransformsRequest;
use Illuminate\Support\Str;

/**
 * 送られたメールアドレスを小文字にそろえる。PostgreSQL は大文字と小文字を区別するので、
 * 照合（ログイン・パスワードの再設定）と重複の判定（登録・会員情報の変更）の前に通す。
 */
class LowercaseEmail extends TransformsRequest
{
    protected function transform($key, $value)
    {
        return $key === 'email' && is_string($value) ? Str::lower($value) : $value;
    }
}
