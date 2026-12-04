<?php

namespace Database\Seeders;

use App\Consts\NewsConsts;
use App\Models\News;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class NewsTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        // ブログのカテゴリは初期データ（initdb）に無いので、ここで足す。何度流しても 1 件のまま
        DB::table('news_category')->updateOrInsert(
            ['news_category_no' => NewsConsts::BLOG_CATEGORY_NO],
            [
                'publisher_no' => 2,
                'name' => 'ブログ',
                'display' => 1,
                'lft' => 7,
                'rgt' => 8,
                'depth' => 1,
                'c_stamp' => now(),
                'u_stamp' => now(),
            ]
        );

        News::factory(250)->create();
        News::factory(12)->blog()->create();
    }
}
