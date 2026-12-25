<?php

namespace App\Models;

use App\Models\Concerns\HasPublishedScope;
use Illuminate\Support\Facades\DB;

class Book extends HondanaModelBase
{
    use HasPublishedScope;

    protected $table = 'book';
}
