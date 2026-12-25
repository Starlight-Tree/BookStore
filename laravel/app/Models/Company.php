<?php

namespace App\Models;

use App\Models\Concerns\HasPublishedScope;

class Company extends HondanaModelBase
{
    use HasPublishedScope;

    protected $table = 'company';
}
