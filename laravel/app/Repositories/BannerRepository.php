<?php

namespace App\Repositories;

use App\Library\HondanaImage;
use Illuminate\Support\Facades\DB;

class BannerRepository
{
    public function getBanners($limit)
    {
        return DB::table('banner_big')
            ->select('url', 'name')
            ->selectRaw(...HondanaImage::selectUrl('image'))
            ->where('public_status', 1)
            ->orderBy('u_stamp', 'desc')
            ->limit($limit)
            ->get();
    }
}
