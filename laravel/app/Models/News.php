<?php

namespace App\Models;

use App\Models\Concerns\HasPublishedScope;

class News extends HondanaModelBase
{
    use HasPublishedScope;

    protected $table = 'news';
}
