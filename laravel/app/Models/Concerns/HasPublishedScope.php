<?php

namespace App\Models\Concerns;

use App\Scopes\ScopePublished;

// 公開中（公開状態が 1 で、公開日時を過ぎた）のものだけを取り出す
trait HasPublishedScope
{
    protected static function bootHasPublishedScope()
    {
        static::addGlobalScope(new ScopePublished);
    }
}
